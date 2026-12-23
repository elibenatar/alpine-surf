var Au=s=>{throw TypeError(s)};var Es=(s,t,e)=>t.has(s)?Au("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(s):t.set(s,e);function Pu(s,t){for(var e=0;e<t.length;e++){const i=t[e];if(typeof i!="string"&&!Array.isArray(i)){for(const n in i)if(n!=="default"&&!(n in s)){const r=Object.getOwnPropertyDescriptor(i,n);r&&Object.defineProperty(s,n,r.get?r:{enumerable:!0,get:()=>i[n]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fc="170",Lu=0,qc=1,Iu=2,Wh=1,Xh=2,Oi=3,dn=0,ze=1,xe=2,Ie=0,on=1,fs=2,Zc=3,Kc=4,Yh=5,mi=100,Du=101,ku=102,Nu=103,Uu=104,zs=200,Ou=201,Fu=202,zu=203,uo=204,fo=205,po=206,Bu=207,mo=208,Gu=209,Hu=210,Vu=211,Wu=212,Xu=213,Yu=214,go=0,_o=1,vo=2,ps=3,xo=4,Mo=5,yo=6,So=7,$h=0,$u=1,ju=2,cn=0,jh=1,qh=2,Zh=3,pc=4,qu=5,Kh=6,Jh=7,Qh=300,ms=301,gs=302,bo=303,To=304,la=306,ke=1e3,zi=1001,wo=1002,We=1003,Zu=1004,sr=1005,wi=1006,ma=1007,Cn=1008,Ei=1009,td=1010,ed=1011,qs=1012,mc=1013,Rn=1014,Bi=1015,_i=1016,gc=1017,_c=1018,An=1020,id=35902,nd=1021,sd=1022,si=1023,rd=1024,ad=1025,ls=1026,Pn=1027,od=1028,vc=1029,cd=1030,xc=1031,Mc=1033,Hr=33776,Vr=33777,Wr=33778,Xr=33779,Eo=35840,Co=35841,Ro=35842,Ao=35843,Po=36196,Lo=37492,Io=37496,Do=37808,ko=37809,No=37810,Uo=37811,Oo=37812,Fo=37813,zo=37814,Bo=37815,Go=37816,Ho=37817,Vo=37818,Wo=37819,Xo=37820,Yo=37821,Yr=36492,$o=36494,jo=36495,ld=36283,qo=36284,Zo=36285,Ko=36286,Ku=3200,Ju=3201,yc=0,Qu=1,Fi="",Ce="srgb",ys="srgb-linear",ha="linear",ce="srgb",On=7680,Jc=519,tf=512,ef=513,nf=514,hd=515,sf=516,rf=517,af=518,of=519,Jo=35044,Qc="300 es",Gi=2e3,ea=2001;class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tl=1234567;const hs=Math.PI/180,Zs=180/Math.PI;function Hi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function Ne(s,t,e){return Math.max(t,Math.min(e,s))}function Sc(s,t){return(s%t+t)%t}function cf(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function lf(s,t,e){return s!==t?(e-s)/(t-s):0}function Vs(s,t,e){return(1-e)*s+e*t}function hf(s,t,e,i){return Vs(s,t,1-Math.exp(-e*i))}function df(s,t=1){return t-Math.abs(Sc(s,t*2)-t)}function uf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ff(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function pf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function mf(s,t){return s+Math.random()*(t-s)}function gf(s){return s*(.5-Math.random())}function _f(s){s!==void 0&&(tl=s);let t=tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vf(s){return s*hs}function xf(s){return s*Zs}function Mf(s){return(s&s-1)===0&&s!==0}function yf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bf(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),d=a((t+i)/2),h=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*d,c*h,c*u,o*l);break;case"YZY":s.set(c*u,o*d,c*h,o*l);break;case"ZXZ":s.set(c*h,c*u,o*d,o*l);break;case"XZX":s.set(o*d,c*p,c*f,o*l);break;case"YXY":s.set(c*f,o*d,c*p,o*l);break;case"ZYZ":s.set(c*p,c*f,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function gi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function le(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const dd={DEG2RAD:hs,RAD2DEG:Zs,generateUUID:Hi,clamp:Ne,euclideanModulo:Sc,mapLinear:cf,inverseLerp:lf,lerp:Vs,damp:hf,pingpong:df,smoothstep:uf,smootherstep:ff,randInt:pf,randFloat:mf,randFloatSpread:gf,seededRandom:_f,degToRad:vf,radToDeg:xf,isPowerOfTwo:Mf,ceilPowerOfTwo:yf,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:bf,normalize:le,denormalize:gi};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,i,n,r,a,o,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){const d=this.elements;return d[0]=t,d[1]=n,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],p=i[8],_=n[0],g=n[3],m=n[6],M=n[1],v=n[4],x=n[7],w=n[2],b=n[5],T=n[8];return r[0]=a*_+o*M+c*w,r[3]=a*g+o*v+c*b,r[6]=a*m+o*x+c*T,r[1]=l*_+d*M+h*w,r[4]=l*g+d*v+h*b,r[7]=l*m+d*x+h*T,r[2]=u*_+f*M+p*w,r[5]=u*g+f*v+p*b,r[8]=u*m+f*x+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-i*r*d+i*o*c+n*r*l-n*a*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],h=d*a-o*l,u=o*c-d*r,f=l*r-a*c,p=e*h+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=h*_,t[1]=(n*l-d*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(d*e-n*c)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ga.makeScale(t,e)),this}rotate(t){return this.premultiply(ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ga=new $t;function ud(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ia(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tf(){const s=ia("canvas");return s.style.display="block",s}const el={};function Bs(s){s in el||(el[s]=!0,console.warn(s))}function wf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ef(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cf(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ha:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const il=[.64,.33,.3,.6,.15,.06],nl=[.2126,.7152,.0722],sl=[.3127,.329],rl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),al=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[ys]:{primaries:il,whitePoint:sl,transfer:ha,toXYZ:rl,fromXYZ:al,luminanceCoefficients:nl,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:il,whitePoint:sl,transfer:ce,toXYZ:rl,fromXYZ:al,luminanceCoefficients:nl,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let Fn;class Rf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fn===void 0&&(Fn=ia("canvas")),Fn.width=t.width,Fn.height=t.height;const i=Fn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ia("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Af=0;class fd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(_a(n[a].image)):r.push(_a(n[a]))}else r=_a(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function _a(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Rf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pf=0;class Be extends Ss{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,i=zi,n=zi,r=wi,a=Cn,o=si,c=Ei,l=Be.DEFAULT_ANISOTROPY,d=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Hi(),this.name="",this.source=new fd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ke:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ke:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Qh;Be.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,i=0,n=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,x=(f+1)/2,w=(m+1)/2,b=(d+u)/4,T=(h+_)/4,C=(p+g)/4;return v>x&&v>w?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=b/i,r=T/i):x>w?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=b/n,r=C/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=T/r,n=C/r),this.set(i,n,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(h-_)/M,this.z=(u-d)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lf extends Ss{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Be(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Lf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class pd extends Be{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class If extends Be{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],d=i[n+2],h=i[n+3];const u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=_;return}if(h!==_||c!==u||l!==f||d!==p){let g=1-o;const m=c*u+l*f+d*p+h*_,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const w=Math.sqrt(v),b=Math.atan2(w,m*M);g=Math.sin(g*b)/w,o=Math.sin(o*b)/w}const x=o*M;if(c=c*g+u*x,l=l*g+f*x,d=d*g+p*x,h=h*g+_*x,g===1-o){const w=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=w,l*=w,d*=w,h*=w}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],c=i[n+1],l=i[n+2],d=i[n+3],h=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+d*h+c*f-l*u,t[e+1]=c*p+d*u+l*h-o*f,t[e+2]=l*p+d*f+o*u-c*h,t[e+3]=d*p-o*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(n/2),h=o(r/2),u=c(i/2),f=c(n/2),p=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h-u*f*p;break;case"YXZ":this._x=u*d*h+l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h+u*f*p;break;case"ZXY":this._x=u*d*h-l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h-u*f*p;break;case"ZYX":this._x=u*d*h-l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h+u*f*p;break;case"YZX":this._x=u*d*h+l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h-u*f*p;break;case"XZY":this._x=u*d*h-l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=i+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-n)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-n)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+a*o+n*l-r*c,this._y=n*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-n*o,this._w=a*d-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=n*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),d=2*(o*e-r*n),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*d,this.y=i+c*d+o*l-r*h,this.z=n+c*h+r*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const va=new I,ol=new Yi;class Qs{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rr.copy(i.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),ar.subVectors(this.max,Cs),zn.subVectors(t.a,Cs),Bn.subVectors(t.b,Cs),Gn.subVectors(t.c,Cs),Ji.subVectors(Bn,zn),Qi.subVectors(Gn,Bn),pn.subVectors(zn,Gn);let e=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-pn.z,pn.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,pn.z,0,-pn.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-pn.y,pn.x,0];return!xa(e,zn,Bn,Gn,ar)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,zn,Bn,Gn,ar))?!1:(or.crossVectors(Ji,Qi),e=[or.x,or.y,or.z],xa(e,zn,Bn,Gn,ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ai=[new I,new I,new I,new I,new I,new I,new I,new I],ci=new I,rr=new Qs,zn=new I,Bn=new I,Gn=new I,Ji=new I,Qi=new I,pn=new I,Cs=new I,ar=new I,or=new I,mn=new I;function xa(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){mn.fromArray(s,r);const o=n.x*Math.abs(mn.x)+n.y*Math.abs(mn.y)+n.z*Math.abs(mn.z),c=t.dot(mn),l=e.dot(mn),d=i.dot(mn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Df=new Qs,Rs=new I,Ma=new I;class tr{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Df.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);const e=Rs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Rs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(Ma)),this.expandByPoint(Rs.copy(t.center).sub(Ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new I,ya=new I,cr=new I,tn=new I,Sa=new I,lr=new I,ba=new I;class bc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ya.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),tn.copy(this.origin).sub(ya);const r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=tn.dot(this.direction),c=-tn.dot(cr),l=tn.lengthSq(),d=Math.abs(1-a*a);let h,u,f,p;if(d>0)if(h=a*c-o,u=a*o-c,p=r*d,h>=0)if(u>=-p)if(u<=p){const _=1/d;h*=_,u*=_,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ya).addScaledVector(cr,u),f}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const i=Pi.dot(this.direction),n=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,n,r){Sa.subVectors(e,t),lr.subVectors(i,t),ba.crossVectors(Sa,lr);let a=this.direction.dot(ba),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tn.subVectors(this.origin,t);const c=o*this.direction.dot(lr.crossVectors(tn,lr));if(c<0)return null;const l=o*this.direction.dot(Sa.cross(tn));if(l<0||c+l>a)return null;const d=-o*tn.dot(ba);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,n,r,a,o,c,l,d,h,u,f,p,_,g){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,d,h,u,f,p,_,g)}set(t,e,i,n,r,a,o,c,l,d,h,u,f,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Hn.setFromMatrixColumn(t,0).length(),r=1/Hn.setFromMatrixColumn(t,1).length(),a=1/Hn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=a*d,f=a*h,p=o*d,_=o*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+p*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,p=l*d,_=l*h;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,p=l*d,_=l*h;e[0]=u-_*o,e[4]=-a*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*d,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*d,f=a*h,p=o*d,_=o*h;e[0]=c*d,e[4]=p*l-f,e[8]=u*l+_,e[1]=c*h,e[5]=_*l+u,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,p=o*c,_=o*l;e[0]=c*d,e[4]=_-u*h,e[8]=p*h+f,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=f*h+p,e[10]=u-_*h}else if(t.order==="XZY"){const u=a*c,f=a*l,p=o*c,_=o*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+_,e[5]=a*d,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kf,t,Nf)}lookAt(t,e,i){const n=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),en.crossVectors(i,Ke),en.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),en.crossVectors(i,Ke)),en.normalize(),hr.crossVectors(Ke,en),n[0]=en.x,n[4]=hr.x,n[8]=Ke.x,n[1]=en.y,n[5]=hr.y,n[9]=Ke.y,n[2]=en.z,n[6]=hr.z,n[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],M=i[3],v=i[7],x=i[11],w=i[15],b=n[0],T=n[4],C=n[8],S=n[12],y=n[1],E=n[5],A=n[9],L=n[13],D=n[2],N=n[6],O=n[10],F=n[14],z=n[3],j=n[7],nt=n[11],at=n[15];return r[0]=a*b+o*y+c*D+l*z,r[4]=a*T+o*E+c*N+l*j,r[8]=a*C+o*A+c*O+l*nt,r[12]=a*S+o*L+c*F+l*at,r[1]=d*b+h*y+u*D+f*z,r[5]=d*T+h*E+u*N+f*j,r[9]=d*C+h*A+u*O+f*nt,r[13]=d*S+h*L+u*F+f*at,r[2]=p*b+_*y+g*D+m*z,r[6]=p*T+_*E+g*N+m*j,r[10]=p*C+_*A+g*O+m*nt,r[14]=p*S+_*L+g*F+m*at,r[3]=M*b+v*y+x*D+w*z,r[7]=M*T+v*E+x*N+w*j,r[11]=M*C+v*A+x*O+w*nt,r[15]=M*S+v*L+x*F+w*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+r*c*h-n*l*h-r*o*u+i*l*u+n*o*f-i*c*f)+_*(+e*c*f-e*l*u+r*a*u-n*a*f+n*l*d-r*c*d)+g*(+e*l*h-e*o*f-r*a*h+i*a*f+r*o*d-i*l*d)+m*(-n*o*d-e*c*h+e*o*u+n*a*h-i*a*u+i*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],M=h*g*l-_*u*l+_*c*f-o*g*f-h*c*m+o*u*m,v=p*u*l-d*g*l-p*c*f+a*g*f+d*c*m-a*u*m,x=d*_*l-p*h*l+p*o*f-a*_*f-d*o*m+a*h*m,w=p*h*c-d*_*c-p*o*u+a*_*u+d*o*g-a*h*g,b=e*M+i*v+n*x+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=M*T,t[1]=(_*u*r-h*g*r-_*n*f+i*g*f+h*n*m-i*u*m)*T,t[2]=(o*g*r-_*c*r+_*n*l-i*g*l-o*n*m+i*c*m)*T,t[3]=(h*c*r-o*u*r-h*n*l+i*u*l+o*n*f-i*c*f)*T,t[4]=v*T,t[5]=(d*g*r-p*u*r+p*n*f-e*g*f-d*n*m+e*u*m)*T,t[6]=(p*c*r-a*g*r-p*n*l+e*g*l+a*n*m-e*c*m)*T,t[7]=(a*u*r-d*c*r+d*n*l-e*u*l-a*n*f+e*c*f)*T,t[8]=x*T,t[9]=(p*h*r-d*_*r-p*i*f+e*_*f+d*i*m-e*h*m)*T,t[10]=(a*_*r-p*o*r+p*i*l-e*_*l-a*i*m+e*o*m)*T,t[11]=(d*o*r-a*h*r-d*i*l+e*h*l+a*i*f-e*o*f)*T,t[12]=w*T,t[13]=(d*_*n-p*h*n+p*i*u-e*_*u-d*i*g+e*h*g)*T,t[14]=(p*o*n-a*_*n-p*i*c+e*_*c+a*i*g-e*o*g)*T,t[15]=(a*h*n-d*o*n+d*i*c-e*h*c-a*i*u+e*o*u)*T,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+i,d*c-n*a,0,l*c-n*o,d*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,d=a+a,h=o+o,u=r*l,f=r*d,p=r*h,_=a*d,g=a*h,m=o*h,M=c*l,v=c*d,x=c*h,w=i.x,b=i.y,T=i.z;return n[0]=(1-(_+m))*w,n[1]=(f+x)*w,n[2]=(p-v)*w,n[3]=0,n[4]=(f-x)*b,n[5]=(1-(u+m))*b,n[6]=(g+M)*b,n[7]=0,n[8]=(p+v)*T,n[9]=(g-M)*T,n[10]=(1-(u+_))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=Hn.set(n[0],n[1],n[2]).length();const a=Hn.set(n[4],n[5],n[6]).length(),o=Hn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],li.copy(this);const l=1/r,d=1/a,h=1/o;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,e.setFromRotationMatrix(li),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Gi){const c=this.elements,l=2*r/(e-t),d=2*r/(i-n),h=(e+t)/(e-t),u=(i+n)/(i-n);let f,p;if(o===Gi)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===ea)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Gi){const c=this.elements,l=1/(e-t),d=1/(i-n),h=1/(a-r),u=(e+t)*l,f=(i+n)*d;let p,_;if(o===Gi)p=(a+r)*h,_=-2*h;else if(o===ea)p=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Hn=new I,li=new oe,kf=new I(0,0,0),Nf=new I(1,1,1),en=new I,hr=new I,Ke=new I,cl=new oe,ll=new Yi;class Ci{constructor(t=0,e=0,i=0,n=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],d=n[9],h=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ll.setFromEuler(this),this.setFromQuaternion(ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class md{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Uf=0;const hl=new I,Vn=new Yi,Li=new oe,dr=new I,As=new I,Of=new I,Ff=new Yi,dl=new I(1,0,0),ul=new I(0,1,0),fl=new I(0,0,1),pl={type:"added"},zf={type:"removed"},Wn={type:"childadded",child:null},Ta={type:"childremoved",child:null};class we extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new I,e=new Ci,i=new Yi,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new $t}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vn.setFromAxisAngle(t,e),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(t,e){return Vn.setFromAxisAngle(t,e),this.quaternion.premultiply(Vn),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(ul,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(ul,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dr.copy(t):dr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(As,dr,this.up):Li.lookAt(dr,As,this.up),this.quaternion.setFromRotationMatrix(Li),n&&(Li.extractRotation(n.matrixWorld),Vn.setFromRotationMatrix(Li),this.quaternion.premultiply(Vn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),Wn.child=t,this.dispatchEvent(Wn),Wn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),Wn.child=t,this.dispatchEvent(Wn),Wn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}we.DEFAULT_UP=new I(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new I,Ii=new I,wa=new I,Di=new I,Xn=new I,Yn=new I,ml=new I,Ea=new I,Ca=new I,Ra=new I,Aa=new Me,Pa=new Me,La=new Me;class Qe{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),hi.subVectors(t,e),n.cross(hi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){hi.subVectors(n,e),Ii.subVectors(i,e),wa.subVectors(t,e);const a=hi.dot(hi),o=hi.dot(Ii),c=hi.dot(wa),l=Ii.dot(Ii),d=Ii.dot(wa),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,p=(a*d-o*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Aa.setScalar(0),Pa.setScalar(0),La.setScalar(0),Aa.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,i),La.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(La,r.z),a}static isFrontFacing(t,e,i,n){return hi.subVectors(i,e),Ii.subVectors(t,e),hi.cross(Ii).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),hi.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Qe.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;Xn.subVectors(n,i),Yn.subVectors(r,i),Ea.subVectors(t,i);const c=Xn.dot(Ea),l=Yn.dot(Ea);if(c<=0&&l<=0)return e.copy(i);Ca.subVectors(t,n);const d=Xn.dot(Ca),h=Yn.dot(Ca);if(d>=0&&h<=d)return e.copy(n);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Xn,a);Ra.subVectors(t,r);const f=Xn.dot(Ra),p=Yn.dot(Ra);if(p>=0&&f<=p)return e.copy(r);const _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Yn,o);const g=d*p-f*h;if(g<=0&&h-d>=0&&f-p>=0)return ml.subVectors(r,n),o=(h-d)/(h-d+(f-p)),e.copy(n).addScaledVector(ml,o);const m=1/(g+_+u);return a=_*m,o=u*m,e.copy(i).addScaledVector(Xn,a).addScaledVector(Yn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ia(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class dt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Jt.workingColorSpace){if(t=Sc(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ia(a,r,t+1/3),this.g=Ia(a,r,t),this.b=Ia(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ce){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const i=gd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Jt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ne(Oe.r*255,0,255))*65536+Math.round(Ne(Oe.g*255,0,255))*256+Math.round(Ne(Oe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Oe.copy(this),e);const i=Oe.r,n=Oe.g,r=Oe.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case i:c=(n-r)/h+(n<r?6:0);break;case n:c=(r-i)/h+2;break;case r:c=(i-n)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ce){Jt.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,i=Oe.g,n=Oe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(nn),this.setHSL(nn.h+t,nn.s+e,nn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(nn),t.getHSL(ur);const i=Vs(nn.h,ur.h,e),n=Vs(nn.s,ur.s,e),r=Vs(nn.l,ur.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new dt;dt.NAMES=gd;let Bf=0;class $i extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Hi(),this.name="",this.blending=on,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=On,this.stencilZFail=On,this.stencilZPass=On,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==on&&(i.blending=this.blending),this.side!==dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uo&&(i.blendSrc=this.blendSrc),this.blendDst!==fo&&(i.blendDst=this.blendDst),this.blendEquation!==mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==On&&(i.stencilFail=this.stencilFail),this.stencilZFail!==On&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==On&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class De extends $i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new I,fr=new gt;class ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jo,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jo&&(t.usage=this.usage),t}}class _d extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class vd extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Vt extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Gf=0;const ii=new oe,Da=new we,$n=new I,Je=new Qs,Ps=new Qs,Pe=new I;class ie extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?vd:_d)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Da.lookAt(t),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{for(let i=0,n=e.count;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Je.min,Ps.min),Je.expandByPoint(Pe),Pe.addVectors(Je.max,Ps.max),Je.expandByPoint(Pe)):(Je.expandByPoint(Ps.min),Je.expandByPoint(Ps.max))}Je.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Pe.fromBufferAttribute(o,l),c&&($n.fromBufferAttribute(t,l),Pe.add($n)),n=Math.max(n,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new I,c[C]=new I;const l=new I,d=new I,h=new I,u=new gt,f=new gt,p=new gt,_=new I,g=new I;function m(C,S,y){l.fromBufferAttribute(i,C),d.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,y),d.sub(l),h.sub(l),f.sub(u),p.sub(u);const E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(_.copy(d).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(E),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-p.x).multiplyScalar(E),o[C].add(_),o[S].add(_),o[y].add(_),c[C].add(g),c[S].add(g),c[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const y=M[C],E=y.start,A=y.count;for(let L=E,D=E+A;L<D;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const v=new I,x=new I,w=new I,b=new I;function T(C){w.fromBufferAttribute(n,C),b.copy(w);const S=o[C];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),x.crossVectors(b,S);const E=x.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,E)}for(let C=0,S=M.length;C<S;++C){const y=M[C],E=y.start,A=y.count;for(let L=E,D=E+A;L<D;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new I,r=new I,a=new I,o=new I,c=new I,l=new I,d=new I,h=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),d.subVectors(a,r),h.subVectors(n,r),d.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),h.subVectors(n,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*d;for(let m=0;m<d;m++)u[p++]=l[f++]}return new ve(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ie,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(n[c]=d,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const l in n){const d=n[l];this.setAttribute(l,d.clone(e))}const r=t.morphAttributes;for(const l in r){const d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gl=new oe,gn=new bc,pr=new tr,_l=new I,mr=new I,gr=new I,_r=new I,ka=new I,vr=new I,vl=new I,xr=new I;class Q extends we{constructor(t=new ie,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],h=r[c];d!==0&&(ka.fromBufferAttribute(h,t),a?vr.addScaledVector(ka,d):vr.addScaledVector(ka.sub(e),d))}e.add(vr)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(r),gn.copy(t.ray).recast(t.near),!(pr.containsPoint(gn.origin)===!1&&(gn.intersectSphere(pr,_l)===null||gn.origin.distanceToSquared(_l)>(t.far-t.near)**2))&&(gl.copy(r).invert(),gn.copy(t.ray).applyMatrix4(gl),!(i.boundingBox!==null&&gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gn)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const g=u[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,w=v;x<w;x+=3){const b=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);n=Mr(this,m,t,i,l,d,h,b,T,C),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const M=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);n=Mr(this,a,t,i,l,d,h,M,v,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){const g=u[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,w=v;x<w;x+=3){const b=x,T=x+1,C=x+2;n=Mr(this,m,t,i,l,d,h,b,T,C),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const M=g,v=g+1,x=g+2;n=Mr(this,a,t,i,l,d,h,M,v,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Hf(s,t,e,i,n,r,a,o){let c;if(t.side===ze?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===dn,o),c===null)return null;xr.copy(o),xr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(xr);return l<e.near||l>e.far?null:{distance:l,point:xr.clone(),object:s}}function Mr(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,mr),s.getVertexPosition(c,gr),s.getVertexPosition(l,_r);const d=Hf(s,t,e,i,mr,gr,_r,vl);if(d){const h=new I;Qe.getBarycoord(vl,mr,gr,_r,h),n&&(d.uv=Qe.getInterpolatedAttribute(n,o,c,l,h,new gt)),r&&(d.uv1=Qe.getInterpolatedAttribute(r,o,c,l,h,new gt)),a&&(d.normal=Qe.getInterpolatedAttribute(a,o,c,l,h,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};Qe.getNormal(mr,gr,_r,u.normal),d.face=u,d.barycoord=h}return d}class Gt extends ie{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],h=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(h,2));function p(_,g,m,M,v,x,w,b,T,C,S){const y=x/T,E=w/C,A=x/2,L=w/2,D=b/2,N=T+1,O=C+1;let F=0,z=0;const j=new I;for(let nt=0;nt<O;nt++){const at=nt*E-L;for(let q=0;q<N;q++){const xt=q*y-A;j[_]=xt*M,j[g]=at*v,j[m]=D,l.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[m]=b>0?1:-1,d.push(j.x,j.y,j.z),h.push(q/T),h.push(1-nt/C),F+=1}}for(let nt=0;nt<C;nt++)for(let at=0;at<T;at++){const q=u+at+N*nt,xt=u+at+N*(nt+1),V=u+(at+1)+N*(nt+1),et=u+(at+1)+N*nt;c.push(q,xt,et),c.push(xt,V,et),z+=6}o.addGroup(f,z,S),f+=z,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _s(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const i=_s(s[e]);for(const n in i)t[n]=i[n]}return t}function Vf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Si={clone:_s,merge:Ve};var Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class de extends $i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Md extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sn=new I,xl=new gt,Ml=new gt;class ni extends Md{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){sn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sn.x,sn.y).multiplyScalar(-t/sn.z),sn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sn.x,sn.y).multiplyScalar(-t/sn.z)}getViewSize(t,e){return this.getViewBounds(t,xl,Ml),e.subVectors(Ml,xl)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const jn=-90,qn=1;class Yf extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ni(jn,qn,t,e);n.layers=this.layers,this.add(n);const r=new ni(jn,qn,t,e);r.layers=this.layers,this.add(r);const a=new ni(jn,qn,t,e);a.layers=this.layers,this.add(a);const o=new ni(jn,qn,t,e);o.layers=this.layers,this.add(o);const c=new ni(jn,qn,t,e);c.layers=this.layers,this.add(c);const l=new ni(jn,qn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class yd extends Be{constructor(t,e,i,n,r,a,o,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,i,n,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $f extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new yd(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gt(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:Ie});r.uniforms.tEquirect.value=e;const a=new Q(n,r),o=e.minFilter;return e.minFilter===Cn&&(e.minFilter=wi),new Yf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const Na=new I,jf=new I,qf=new $t;class bn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Na.subVectors(i,e).cross(jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Na),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qf.getNormalMatrix(t),n=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _n=new tr,yr=new I;class Tc{constructor(t=new bn,e=new bn,i=new bn,n=new bn,r=new bn,a=new bn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi){const i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],c=n[3],l=n[4],d=n[5],h=n[6],u=n[7],f=n[8],p=n[9],_=n[10],g=n[11],m=n[12],M=n[13],v=n[14],x=n[15];if(i[0].setComponents(c-r,u-l,g-f,x-m).normalize(),i[1].setComponents(c+r,u+l,g+f,x+m).normalize(),i[2].setComponents(c+a,u+d,g+p,x+M).normalize(),i[3].setComponents(c-a,u-d,g-p,x-M).normalize(),i[4].setComponents(c-o,u-h,g-_,x-v).normalize(),e===Gi)i[5].setComponents(c+o,u+h,g+_,x+v).normalize();else if(e===ea)i[5].setComponents(o,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(t){return _n.center.set(0,0,0),_n.radius=.7071067811865476,_n.applyMatrix4(t.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(yr.x=n.normal.x>0?t.max.x:t.min.x,yr.y=n.normal.y>0?t.max.y:t.min.y,yr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Sd(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zf(s){const t=new WeakMap;function e(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,d);else{h.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<h.length;f++){const p=h[u],_=h[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,p=h.length;f<p;f++){const _=h[f];s.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}class Wi extends ie{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,d=c+1,h=t/o,u=e/c,f=[],p=[],_=[],g=[];for(let m=0;m<d;m++){const M=m*u-a;for(let v=0;v<l;v++){const x=v*h-r;p.push(x,-M,0),_.push(0,0,1),g.push(v/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const v=M+l*m,x=M+l*(m+1),w=M+1+l*(m+1),b=M+1+l*m;f.push(v,x,b),f.push(x,w,b)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,qp=`struct PhysicalMaterial {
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
}`,Zp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,r0=`#define DISTANCE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,d0=`uniform vec3 diffuse;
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
}`,u0=`#define LAMBERT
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define MATCAP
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
}`,m0=`#define MATCAP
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
}`,g0=`#define NORMAL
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
}`,_0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,M0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,S0=`#define TOON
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
}`,b0=`#define TOON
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
}`,T0=`uniform float size;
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
}`,w0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,C0=`uniform vec3 color;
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
}`,R0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Kf,alphahash_pars_fragment:Jf,alphamap_fragment:Qf,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:ip,aomap_fragment:np,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:cp,bsdfs:lp,iridescence_fragment:hp,bumpmap_pars_fragment:dp,clipping_planes_fragment:up,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:_p,color_pars_vertex:vp,color_vertex:xp,common:Mp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:bp,displacementmap_vertex:Tp,emissivemap_fragment:wp,emissivemap_pars_fragment:Ep,colorspace_fragment:Cp,colorspace_pars_fragment:Rp,envmap_fragment:Ap,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Vp,envmap_vertex:Dp,fog_vertex:kp,fog_pars_vertex:Np,fog_fragment:Up,fog_pars_fragment:Op,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:zp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:Yp,lights_phong_pars_fragment:$p,lights_physical_fragment:jp,lights_physical_pars_fragment:qp,lights_fragment_begin:Zp,lights_fragment_maps:Kp,lights_fragment_end:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:im,map_fragment:nm,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:cm,morphinstance_vertex:lm,morphcolor_vertex:hm,morphnormal_vertex:dm,morphtarget_pars_vertex:um,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:_m,normal_vertex:vm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:bm,opaque_fragment:Tm,packing:wm,premultiplied_alpha_fragment:Em,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Am,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Dm,shadowmap_vertex:km,shadowmask_pars_fragment:Nm,skinbase_vertex:Um,skinning_pars_vertex:Om,skinning_vertex:Fm,skinnormal_vertex:zm,specularmap_fragment:Bm,specularmap_pars_fragment:Gm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Vm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:Ym,uv_pars_vertex:$m,uv_vertex:jm,worldpos_vertex:qm,background_vert:Zm,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:Qm,cube_vert:t0,cube_frag:e0,depth_vert:i0,depth_frag:n0,distanceRGBA_vert:s0,distanceRGBA_frag:r0,equirect_vert:a0,equirect_frag:o0,linedashed_vert:c0,linedashed_frag:l0,meshbasic_vert:h0,meshbasic_frag:d0,meshlambert_vert:u0,meshlambert_frag:f0,meshmatcap_vert:p0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:_0,meshphong_vert:v0,meshphong_frag:x0,meshphysical_vert:M0,meshphysical_frag:y0,meshtoon_vert:S0,meshtoon_frag:b0,points_vert:T0,points_frag:w0,shadow_vert:E0,shadow_frag:C0,sprite_vert:R0,sprite_frag:A0},_t={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},yi={basic:{uniforms:Ve([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ve([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new dt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ve([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ve([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ve([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new dt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ve([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ve([_t.points,_t.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ve([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ve([_t.common,_t.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ve([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ve([_t.sprite,_t.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ve([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ve([_t.lights,_t.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};yi.physical={uniforms:Ve([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Sr={r:0,b:0,g:0},vn=new Ci,P0=new oe;function L0(s,t,e,i,n,r,a){const o=new dt(0);let c=r===!0?0:1,l,d,h=null,u=0,f=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const x=p(M);x===null?m(o,c):x&&x.isColor&&(m(x,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){const x=p(v);x&&(x.isCubeTexture||x.mapping===la)?(d===void 0&&(d=new Q(new Gt(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:_s(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),vn.copy(v.backgroundRotation),vn.x*=-1,vn.y*=-1,vn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vn.y*=-1,vn.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(vn)),d.material.toneMapped=Jt.getTransfer(x.colorSpace)!==ce,(h!==x||u!==x.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Q(new Wi(2,2),new de({name:"BackgroundMaterial",uniforms:_s(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(Sr,xd(s)),i.buffers.color.setClear(Sr.r,Sr.g,Sr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),c=v,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(o,c)},render:_,addToRenderList:g}}function I0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,a=!1;function o(y,E,A,L,D){let N=!1;const O=h(L,A,E);r!==O&&(r=O,l(r.object)),N=f(y,L,A,D),N&&p(y,L,A,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(y,E,A,L),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function d(y){return s.deleteVertexArray(y)}function h(y,E,A){const L=A.wireframe===!0;let D=i[y.id];D===void 0&&(D={},i[y.id]=D);let N=D[E.id];N===void 0&&(N={},D[E.id]=N);let O=N[L];return O===void 0&&(O=u(c()),N[L]=O),O}function u(y){const E=[],A=[],L=[];for(let D=0;D<e;D++)E[D]=0,A[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:A,attributeDivisors:L,object:y,attributes:{},index:null}}function f(y,E,A,L){const D=r.attributes,N=E.attributes;let O=0;const F=A.getAttributes();for(const z in F)if(F[z].location>=0){const nt=D[z];let at=N[z];if(at===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),nt===void 0||nt.attribute!==at||at&&nt.data!==at.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function p(y,E,A,L){const D={},N=E.attributes;let O=0;const F=A.getAttributes();for(const z in F)if(F[z].location>=0){let nt=N[z];nt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const at={};at.attribute=nt,nt&&nt.data&&(at.data=nt.data),D[z]=at,O++}r.attributes=D,r.attributesNum=O,r.index=L}function _(){const y=r.newAttributes;for(let E=0,A=y.length;E<A;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){const A=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;A[y]=1,L[y]===0&&(s.enableVertexAttribArray(y),L[y]=1),D[y]!==E&&(s.vertexAttribDivisor(y,E),D[y]=E)}function M(){const y=r.newAttributes,E=r.enabledAttributes;for(let A=0,L=E.length;A<L;A++)E[A]!==y[A]&&(s.disableVertexAttribArray(A),E[A]=0)}function v(y,E,A,L,D,N,O){O===!0?s.vertexAttribIPointer(y,E,A,D,N):s.vertexAttribPointer(y,E,A,L,D,N)}function x(y,E,A,L){_();const D=L.attributes,N=A.getAttributes(),O=E.defaultAttributeValues;for(const F in N){const z=N[F];if(z.location>=0){let j=D[F];if(j===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){const nt=j.normalized,at=j.itemSize,q=t.get(j);if(q===void 0)continue;const xt=q.buffer,V=q.type,et=q.bytesPerElement,ut=V===s.INT||V===s.UNSIGNED_INT||j.gpuType===mc;if(j.isInterleavedBufferAttribute){const st=j.data,Et=st.stride,Pt=j.offset;if(st.isInstancedInterleavedBuffer){for(let Ot=0;Ot<z.locationSize;Ot++)m(z.location+Ot,st.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ot=0;Ot<z.locationSize;Ot++)g(z.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let Ot=0;Ot<z.locationSize;Ot++)v(z.location+Ot,at/z.locationSize,V,nt,Et*et,(Pt+at/z.locationSize*Ot)*et,ut)}else{if(j.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)m(z.location+st,j.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let st=0;st<z.locationSize;st++)g(z.location+st);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let st=0;st<z.locationSize;st++)v(z.location+st,at/z.locationSize,V,nt,at*et,at/z.locationSize*st*et,ut)}}else if(O!==void 0){const nt=O[F];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(z.location,nt);break;case 3:s.vertexAttrib3fv(z.location,nt);break;case 4:s.vertexAttrib4fv(z.location,nt);break;default:s.vertexAttrib1fv(z.location,nt)}}}}M()}function w(){C();for(const y in i){const E=i[y];for(const A in E){const L=E[A];for(const D in L)d(L[D].object),delete L[D];delete E[A]}delete i[y]}}function b(y){if(i[y.id]===void 0)return;const E=i[y.id];for(const A in E){const L=E[A];for(const D in L)d(L[D].object),delete L[D];delete E[A]}delete i[y.id]}function T(y){for(const E in i){const A=i[E];if(A[y.id]===void 0)continue;const L=A[y.id];for(const D in L)d(L[D].object),delete L[D];delete A[y.id]}}function C(){S(),a=!0,r!==n&&(r=n,l(r.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function D0(s,t,e){let i;function n(l){i=l}function r(l,d){s.drawArrays(i,l,d),e.update(d,i,1)}function a(l,d,h){h!==0&&(s.drawArraysInstanced(i,l,d,h),e.update(d,i,h))}function o(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,h);let f=0;for(let p=0;p<h;p++)f+=d[p];e.update(f,i,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)a(l[p],d[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,d,0,u,0,h);let p=0;for(let _=0;_<h;_++)p+=d[_]*u[_];e.update(p,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function k0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==si&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ei&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bi&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:w,maxSamples:b}}function N0(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new bn,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!n||p===null||p.length===0||r&&!g)r?d(null):l();else{const M=r?0:i,v=M*4;let x=m.clippingState||null;c.value=x,x=d(p,u,v,f);for(let w=0;w!==v;++w)x[w]=e[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,p){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,x=f;v!==_;++v,x+=4)a.copy(h[v]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function U0(s){let t=new WeakMap;function e(a,o){return o===bo?a.mapping=ms:o===To&&(a.mapping=gs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===bo||o===To)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new $f(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",n),e(l.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class wc extends Md{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cs=4,yl=[.125,.215,.35,.446,.526,.582],wn=20,Ua=new wc,Sl=new dt;let Oa=null,Fa=0,za=0,Ba=!1;const Tn=(1+Math.sqrt(5))/2,Zn=1/Tn,bl=[new I(-Tn,Zn,0),new I(Tn,Zn,0),new I(-Zn,0,Tn),new I(Zn,0,Tn),new I(0,Tn,-Zn),new I(0,Tn,Zn),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Qo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Oa=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,Fa,za),this._renderer.xr.enabled=Ba,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:_i,format:si,colorSpace:ys,depthBuffer:!1},n=Tl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O0(r)),this._blurMaterial=F0(r,t,e)}return n}_compileMaterial(t){const e=new Q(this._lodPlanes[0],t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,i,n){const o=new ni(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Sl),d.toneMapping=cn,d.autoClear=!1;const f=new De({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),p=new Q(new Gt,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Sl),_=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):M===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const v=this._cubeSize;br(n,M*v,m>2?v:0,v,v),d.setRenderTarget(n),_&&d.render(p,o),d.render(t,o)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===ms||t.mapping===gs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wl());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new Q(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;br(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Ua)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bl[(n-r-1)%bl.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Q(this._lodPlanes[n],l),u=l.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*wn-1),_=r/p,g=isFinite(r)?1+Math.floor(d*_):wn;g>wn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wn}`);const m=[];let M=0;for(let T=0;T<wn;++T){const C=T/_,S=Math.exp(-C*C/2);m.push(S),T===0?M+=S:T<g&&(M+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;const x=this._sizeLods[n],w=3*x*(n>v-cs?n-v+cs:0),b=4*(this._cubeSize-x);br(e,w,b,3*x,2*x),c.setRenderTarget(e),c.render(h,Ua)}}function O0(s){const t=[],e=[],i=[];let n=s;const r=s-cs+1+yl.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let c=1/o;a>s-cs?c=yl[a-s+cs-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,p=6,_=3,g=2,m=1,M=new Float32Array(_*p*f),v=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,C=b>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(S,_*p*b),v.set(u,g*p*b);const y=[b,b,b,b,b,b];x.set(y,m*p*b)}const w=new ie;w.setAttribute("position",new ve(M,_)),w.setAttribute("uv",new ve(v,g)),w.setAttribute("faceIndex",new ve(x,m)),t.push(w),n>cs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Tl(s,t,e){const i=new ti(s,t,e);return i.texture.mapping=la,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function br(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function F0(s,t,e){const i=new Float32Array(wn),n=new I(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:wn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Ie,depthTest:!1,depthWrite:!1})}function wl(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Ie,depthTest:!1,depthWrite:!1})}function El(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ie,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function z0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===bo||c===To,d=c===ms||c===gs;if(l||d){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Qo(s)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&n(f)?(e===null&&(e=new Qo(s)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function n(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function B0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Bs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function G0(s,t,e,i){const n={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);for(const p in u.morphAttributes){const _=u.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}u.removeEventListener("dispose",a),delete n[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const p in u)t.update(u[p],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const p in f){const _=f[p];for(let g=0,m=_.length;g<m;g++)t.update(_[g],s.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,p=h.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){const w=M[v+0],b=M[v+1],T=M[v+2];u.push(w,b,b,T,T,w)}}else if(p!==void 0){const M=p.array;_=p.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const w=v+0,b=v+1,T=v+2;u.push(w,b,b,T,T,w)}}else return;const g=new(ud(u)?vd:_d)(u,1);g.version=_;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function H0(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function l(u,f,p){p!==0&&(s.drawElementsInstanced(i,f,r,u*a,p),e.update(f,i,p))}function d(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,i,1)}function h(u,f,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/a,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*_[M];e.update(m,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function V0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function W0(s,t,e){const i=new WeakMap,n=new Me;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let y=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let w=o.attributes.position.count*x,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*b*4*h),C=new pd(T,w,b,h);C.type=Bi,C.needsUpdate=!0;const S=x*4;for(let E=0;E<h;E++){const A=m[E],L=M[E],D=v[E],N=w*b*4*E;for(let O=0;O<A.count;O++){const F=O*S;p===!0&&(n.fromBufferAttribute(A,O),T[N+F+0]=n.x,T[N+F+1]=n.y,T[N+F+2]=n.z,T[N+F+3]=0),_===!0&&(n.fromBufferAttribute(L,O),T[N+F+4]=n.x,T[N+F+5]=n.y,T[N+F+6]=n.z,T[N+F+7]=0),g===!0&&(n.fromBufferAttribute(D,O),T[N+F+8]=n.x,T[N+F+9]=n.y,T[N+F+10]=n.z,T[N+F+11]=D.itemSize===4?n.w:1)}}u={count:h,texture:C,size:new gt(w,b)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function X0(s,t,e,i){let n=new WeakMap;function r(c){const l=i.render.frame,d=c.geometry,h=t.get(c,d);if(n.get(h)!==l&&(t.update(h),n.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;n.get(u)!==l&&(u.update(),n.set(u,l))}return h}function a(){n=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Cc extends Be{constructor(t,e,i,n,r,a,o,c,l,d=ls){if(d!==ls&&d!==Pn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===ls&&(i=Rn),i===void 0&&d===Pn&&(i=An),super(null,n,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=c!==void 0?c:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bd=new Be,Cl=new Cc(1,1),Td=new pd,wd=new If,Ed=new yd,Rl=[],Al=[],Pl=new Float32Array(16),Ll=new Float32Array(9),Il=new Float32Array(4);function bs(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=Rl[n];if(r===void 0&&(r=new Float32Array(n),Rl[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function da(s,t){let e=Al[t];e===void 0&&(e=new Int32Array(t),Al[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Y0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function Z0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Re(e,i))return;Il.set(i),s.uniformMatrix2fv(this.addr,!1,Il),Ae(e,i)}}function K0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Re(e,i))return;Ll.set(i),s.uniformMatrix3fv(this.addr,!1,Ll),Ae(e,i)}}function J0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Re(e,i))return;Pl.set(i),s.uniformMatrix4fv(this.addr,!1,Pl),Ae(e,i)}}function Q0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function ig(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function ng(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function rg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function ag(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function og(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Cl.compareFunction=hd,r=Cl):r=bd,e.setTexture2D(t||r,n)}function cg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||wd,n)}function lg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ed,n)}function hg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Td,n)}function dg(s){switch(s){case 5126:return Y0;case 35664:return $0;case 35665:return j0;case 35666:return q0;case 35674:return Z0;case 35675:return K0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ig;case 5125:return ng;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return hg}}function ug(s,t){s.uniform1fv(this.addr,t)}function fg(s,t){const e=bs(t,this.size,2);s.uniform2fv(this.addr,e)}function pg(s,t){const e=bs(t,this.size,3);s.uniform3fv(this.addr,e)}function mg(s,t){const e=bs(t,this.size,4);s.uniform4fv(this.addr,e)}function gg(s,t){const e=bs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _g(s,t){const e=bs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function vg(s,t){const e=bs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xg(s,t){s.uniform1iv(this.addr,t)}function Mg(s,t){s.uniform2iv(this.addr,t)}function yg(s,t){s.uniform3iv(this.addr,t)}function Sg(s,t){s.uniform4iv(this.addr,t)}function bg(s,t){s.uniform1uiv(this.addr,t)}function Tg(s,t){s.uniform2uiv(this.addr,t)}function wg(s,t){s.uniform3uiv(this.addr,t)}function Eg(s,t){s.uniform4uiv(this.addr,t)}function Cg(s,t,e){const i=this.cache,n=t.length,r=da(e,n);Re(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||bd,r[a])}function Rg(s,t,e){const i=this.cache,n=t.length,r=da(e,n);Re(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||wd,r[a])}function Ag(s,t,e){const i=this.cache,n=t.length,r=da(e,n);Re(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Ed,r[a])}function Pg(s,t,e){const i=this.cache,n=t.length,r=da(e,n);Re(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Td,r[a])}function Lg(s){switch(s){case 5126:return ug;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return Mg;case 35668:case 35672:return yg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Tg;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Pg}}class Ig{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}}class Dg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}}class kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function Dl(s,t){s.seq.push(t),s.map[t.id]=t}function Ng(s,t,e){const i=s.name,n=i.length;for(Ga.lastIndex=0;;){const r=Ga.exec(i),a=Ga.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Dl(e,l===void 0?new Ig(o,s,t):new Dg(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new kg(o),Dl(e,h)),e=h}}}class $r{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Ng(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function kl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Ug=37297;let Og=0;function Fg(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Nl=new $t;function zg(s){Jt._getMatrix(Nl,Jt.workingColorSpace,s);const t=`mat3( ${Nl.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case ha:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ul(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Fg(s.getShaderSource(t),a)}else return n}function Bg(s,t){const e=zg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gg(s,t){let e;switch(t){case jh:e="Linear";break;case qh:e="Reinhard";break;case Zh:e="Cineon";break;case pc:e="ACESFilmic";break;case Kh:e="AgX";break;case Jh:e="Neutral";break;case qu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new I;function Hg(){Jt.getLuminanceCoefficients(Tr);const s=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Wg(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Xg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Gs(s){return s!==""}function Ol(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(s){return s.replace(Yg,jg)}const $g=new Map;function jg(s,t){let e=jt[t];if(e===void 0){const i=$g.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}const qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zl(s){return s.replace(qg,Zg)}function Zg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Bl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Kg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function t_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function e_(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function i_(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Kg(e),l=Jg(e),d=Qg(e),h=t_(e),u=e_(e),f=Vg(e),p=Wg(r),_=n.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Gs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Gs).join(`
`),m.length>0&&(m+=`
`)):(g=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cn?"#define TONE_MAPPING":"",e.toneMapping!==cn?jt.tonemapping_pars_fragment:"",e.toneMapping!==cn?Gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=tc(a),a=Ol(a,e),a=Fl(a,e),o=tc(o),o=Ol(o,e),o=Fl(o,e),a=zl(a),o=zl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+g+a,x=M+m+o,w=kl(n,n.VERTEX_SHADER,v),b=kl(n,n.FRAGMENT_SHADER,x);n.attachShader(_,w),n.attachShader(_,b),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function T(E){if(s.debug.checkShaderErrors){const A=n.getProgramInfoLog(_).trim(),L=n.getShaderInfoLog(w).trim(),D=n.getShaderInfoLog(b).trim();let N=!0,O=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,w,b);else{const F=Ul(n,w,"vertex"),z=Ul(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+F+`
`+z)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(L===""||D==="")&&(O=!1);O&&(E.diagnostics={runnable:N,programLog:A,vertexShader:{log:L,prefix:g},fragmentShader:{log:D,prefix:m}})}n.deleteShader(w),n.deleteShader(b),C=new $r(n,_),S=Xg(n,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(_,Ug)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Og++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=b,this}let n_=0;class s_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new r_(t),e.set(t,i)),i}}class r_{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}}function a_(s,t,e,i,n,r,a){const o=new md,c=new s_,l=new Set,d=[],h=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,y,E,A,L){const D=A.fog,N=L.geometry,O=S.isMeshStandardMaterial?A.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),z=F&&F.mapping===la?F.image.height:null,j=p[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,at=nt!==void 0?nt.length:0;let q=0;N.morphAttributes.position!==void 0&&(q=1),N.morphAttributes.normal!==void 0&&(q=2),N.morphAttributes.color!==void 0&&(q=3);let xt,V,et,ut;if(j){const Zt=yi[j];xt=Zt.vertexShader,V=Zt.fragmentShader}else xt=S.vertexShader,V=S.fragmentShader,c.update(S),et=c.getVertexShaderID(S),ut=c.getFragmentShaderID(S);const st=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,Ot=L.isBatchedMesh===!0,Qt=!!S.map,Ft=!!S.matcap,ee=!!F,B=!!S.aoMap,pe=!!S.lightMap,zt=!!S.bumpMap,Bt=!!S.normalMap,Lt=!!S.displacementMap,Kt=!!S.emissiveMap,Rt=!!S.metalnessMap,k=!!S.roughnessMap,R=S.anisotropy>0,X=S.clearcoat>0,K=S.dispersion>0,it=S.iridescence>0,Z=S.sheen>0,wt=S.transmission>0,mt=R&&!!S.anisotropyMap,yt=X&&!!S.clearcoatMap,Wt=X&&!!S.clearcoatNormalMap,rt=X&&!!S.clearcoatRoughnessMap,bt=it&&!!S.iridescenceMap,pt=it&&!!S.iridescenceThicknessMap,ft=Z&&!!S.sheenColorMap,ot=Z&&!!S.sheenRoughnessMap,Tt=!!S.specularMap,Mt=!!S.specularColorMap,Ct=!!S.specularIntensityMap,U=wt&&!!S.transmissionMap,tt=wt&&!!S.thicknessMap,W=!!S.gradientMap,J=!!S.alphaMap,ct=S.alphaTest>0,lt=!!S.alphaHash,Ut=!!S.extensions;let ne=cn;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ne=s.toneMapping);const me={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:xt,fragmentShader:V,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ys,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:Ft,envMap:ee,envMapMode:ee&&F.mapping,envMapCubeUVHeight:z,aoMap:B,lightMap:pe,bumpMap:zt,normalMap:Bt,displacementMap:u&&Lt,emissiveMap:Kt,normalMapObjectSpace:Bt&&S.normalMapType===Qu,normalMapTangentSpace:Bt&&S.normalMapType===yc,metalnessMap:Rt,roughnessMap:k,anisotropy:R,anisotropyMap:mt,clearcoat:X,clearcoatMap:yt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:rt,dispersion:K,iridescence:it,iridescenceMap:bt,iridescenceThicknessMap:pt,sheen:Z,sheenColorMap:ft,sheenRoughnessMap:ot,specularMap:Tt,specularColorMap:Mt,specularIntensityMap:Ct,transmission:wt,transmissionMap:U,thicknessMap:tt,gradientMap:W,opaque:S.transparent===!1&&S.blending===on&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:ct,alphaHash:lt,combine:S.combine,mapUv:Qt&&_(S.map.channel),aoMapUv:B&&_(S.aoMap.channel),lightMapUv:pe&&_(S.lightMap.channel),bumpMapUv:zt&&_(S.bumpMap.channel),normalMapUv:Bt&&_(S.normalMap.channel),displacementMapUv:Lt&&_(S.displacementMap.channel),emissiveMapUv:Kt&&_(S.emissiveMap.channel),metalnessMapUv:Rt&&_(S.metalnessMap.channel),roughnessMapUv:k&&_(S.roughnessMap.channel),anisotropyMapUv:mt&&_(S.anisotropyMap.channel),clearcoatMapUv:yt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ot&&_(S.sheenRoughnessMap.channel),specularMapUv:Tt&&_(S.specularMap.channel),specularColorMapUv:Mt&&_(S.specularColorMap.channel),specularIntensityMapUv:Ct&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:tt&&_(S.thicknessMap.channel),alphaMapUv:J&&_(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Bt||R),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Qt||J),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Et,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===ce,decodeVideoTextureEmissive:Kt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===xe,flipSided:S.side===ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function m(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)y.push(E),y.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const y=p[S.type];let E;if(y){const A=yi[y];E=Si.clone(A.uniforms)}else E=S.uniforms;return E}function w(S,y){let E;for(let A=0,L=d.length;A<L;A++){const D=d[A];if(D.cacheKey===y){E=D,++E.usedTimes;break}}return E===void 0&&(E=new i_(s,y,S,r),d.push(E)),E}function b(S){if(--S.usedTimes===0){const y=d.indexOf(S);d[y]=d[d.length-1],d.pop(),S.destroy()}}function T(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:d,dispose:C}}function o_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function c_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Gl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hl(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(h,u,f,p,_,g){let m=s[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:p,renderOrder:h.renderOrder,z:_,group:g},s[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=_,m.group=g),t++,m}function o(h,u,f,p,_,g){const m=a(h,u,f,p,_,g);f.transmission>0?i.push(m):f.transparent===!0?n.push(m):e.push(m)}function c(h,u,f,p,_,g){const m=a(h,u,f,p,_,g);f.transmission>0?i.unshift(m):f.transparent===!0?n.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||c_),i.length>1&&i.sort(u||Gl),n.length>1&&n.sort(u||Gl)}function d(){for(let h=t,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:c,finish:d,sort:l}}function l_(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new Hl,s.set(i,[a])):n>=r.length?(a=new Hl,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function h_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new dt};break;case"SpotLight":e={position:new I,direction:new I,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function d_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let u_=0;function f_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function p_(s){const t=new h_,e=d_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const n=new I,r=new oe,a=new oe;function o(l){let d=0,h=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,M=0,v=0,x=0,w=0,b=0,T=0;l.sort(f_);for(let S=0,y=l.length;S<y;S++){const E=l[S],A=E.color,L=E.intensity,D=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=A.r*L,h+=A.g*L,u+=A.b*L;else if(E.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(E.sh.coefficients[O],L);T++}else if(E.isDirectionalLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const F=E.shadow,z=e.get(E);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=E.shadow.matrix,M++}i.directional[f]=O,f++}else if(E.isSpotLight){const O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(A).multiplyScalar(L),O.distance=D,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,i.spot[_]=O;const F=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,F.updateMatrices(E),E.castShadow&&b++),i.spotLightMatrix[_]=F.matrix,E.castShadow){const z=e.get(E);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=N,x++}_++}else if(E.isRectAreaLight){const O=t.get(E);O.color.copy(A).multiplyScalar(L),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=O,g++}else if(E.isPointLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){const F=E.shadow,z=e.get(E);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=N,i.pointShadowMatrix[p]=E.shadow.matrix,v++}i.point[p]=O,p++}else if(E.isHemisphereLight){const O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(L),O.groundColor.copy(E.groundColor).multiplyScalar(L),i.hemi[m]=O,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const C=i.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+w-b,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,C.directionalLength=f,C.pointLength=p,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=T,i.version=u_++)}function c(l,d){let h=0,u=0,f=0,p=0,_=0;const g=d.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),h++}else if(v.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),f++}else if(v.isRectAreaLight){const x=i.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){const x=i.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:i}}function Vl(s){const t=new p_(s),e=[],i=[];function n(d){l.camera=d,e.length=0,i.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function o(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function m_(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new Vl(s),t.set(n,[o])):r>=a.length?(o=new Vl(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class g_ extends $i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class __ extends $i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function M_(s,t,e){let i=new Tc;const n=new gt,r=new gt,a=new Me,o=new g_({depthPacking:Ju}),c=new __,l={},d=e.maxTextureSize,h={[dn]:ze,[ze]:dn,[xe]:xe},u=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:v_,fragmentShader:x_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new ie;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Q(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let m=this.type;this.render=function(b,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),A=s.state;A.setBlending(Ie),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const L=m!==Oi&&this.type===Oi,D=m===Oi&&this.type!==Oi;for(let N=0,O=b.length;N<O;N++){const F=b[N],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);const j=z.getFrameExtents();if(n.multiply(j),r.copy(z.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/j.x),n.x=r.x*j.x,z.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/j.y),n.y=r.y*j.y,z.mapSize.y=r.y)),z.map===null||L===!0||D===!0){const at=this.type!==Oi?{minFilter:We,magFilter:We}:{};z.map!==null&&z.map.dispose(),z.map=new ti(n.x,n.y,at),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const nt=z.getViewportCount();for(let at=0;at<nt;at++){const q=z.getViewport(at);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),A.viewport(a),z.updateMatrices(F,at),i=z.getFrustum(),x(T,C,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===Oi&&M(z,C),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,y,E)};function M(b,T){const C=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,C,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,C,f,_,null)}function v(b,T,C,S){let y=null;const E=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)y=E;else if(y=C.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const A=y.uuid,L=T.uuid;let D=l[A];D===void 0&&(D={},l[A]=D);let N=D[L];N===void 0&&(N=y.clone(),D[L]=N,T.addEventListener("dispose",w)),y=N}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Oi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const A=s.properties.get(y);A.light=C}return y}function x(b,T,C,S,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Oi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const L=t.update(b),D=b.material;if(Array.isArray(D)){const N=L.groups;for(let O=0,F=N.length;O<F;O++){const z=N[O],j=D[z.materialIndex];if(j&&j.visible){const nt=v(b,j,S,y);b.onBeforeShadow(s,b,T,C,L,nt,z),s.renderBufferDirect(C,null,L,nt,b,z),b.onAfterShadow(s,b,T,C,L,nt,z)}}}else if(D.visible){const N=v(b,D,S,y);b.onBeforeShadow(s,b,T,C,L,N,null),s.renderBufferDirect(C,null,L,N,b,null),b.onAfterShadow(s,b,T,C,L,N,null)}}const A=b.children;for(let L=0,D=A.length;L<D;L++)x(A[L],T,C,S,y)}function w(b){b.target.removeEventListener("dispose",w);for(const C in l){const S=l[C],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const y_={[go]:_o,[vo]:yo,[xo]:So,[ps]:Mo,[_o]:go,[yo]:vo,[So]:xo,[Mo]:ps};function S_(s,t){function e(){let U=!1;const tt=new Me;let W=null;const J=new Me(0,0,0,0);return{setMask:function(ct){W!==ct&&!U&&(s.colorMask(ct,ct,ct,ct),W=ct)},setLocked:function(ct){U=ct},setClear:function(ct,lt,Ut,ne,me){me===!0&&(ct*=ne,lt*=ne,Ut*=ne),tt.set(ct,lt,Ut,ne),J.equals(tt)===!1&&(s.clearColor(ct,lt,Ut,ne),J.copy(tt))},reset:function(){U=!1,W=null,J.set(-1,0,0,0)}}}function i(){let U=!1,tt=!1,W=null,J=null,ct=null;return{setReversed:function(lt){if(tt!==lt){const Ut=t.get("EXT_clip_control");tt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const ne=ct;ct=null,this.setClear(ne)}tt=lt},getReversed:function(){return tt},setTest:function(lt){lt?st(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(lt){W!==lt&&!U&&(s.depthMask(lt),W=lt)},setFunc:function(lt){if(tt&&(lt=y_[lt]),J!==lt){switch(lt){case go:s.depthFunc(s.NEVER);break;case _o:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case ps:s.depthFunc(s.LEQUAL);break;case xo:s.depthFunc(s.EQUAL);break;case Mo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case So:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=lt}},setLocked:function(lt){U=lt},setClear:function(lt){ct!==lt&&(tt&&(lt=1-lt),s.clearDepth(lt),ct=lt)},reset:function(){U=!1,W=null,J=null,ct=null,tt=!1}}}function n(){let U=!1,tt=null,W=null,J=null,ct=null,lt=null,Ut=null,ne=null,me=null;return{setTest:function(Zt){U||(Zt?st(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(Zt){tt!==Zt&&!U&&(s.stencilMask(Zt),tt=Zt)},setFunc:function(Zt,Ee,ye){(W!==Zt||J!==Ee||ct!==ye)&&(s.stencilFunc(Zt,Ee,ye),W=Zt,J=Ee,ct=ye)},setOp:function(Zt,Ee,ye){(lt!==Zt||Ut!==Ee||ne!==ye)&&(s.stencilOp(Zt,Ee,ye),lt=Zt,Ut=Ee,ne=ye)},setLocked:function(Zt){U=Zt},setClear:function(Zt){me!==Zt&&(s.clearStencil(Zt),me=Zt)},reset:function(){U=!1,tt=null,W=null,J=null,ct=null,lt=null,Ut=null,ne=null,me=null}}}const r=new e,a=new i,o=new n,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],p=null,_=!1,g=null,m=null,M=null,v=null,x=null,w=null,b=null,T=new dt(0,0,0),C=0,S=!1,y=null,E=null,A=null,L=null,D=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,F=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=F>=2);let j=null,nt={};const at=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),xt=new Me().fromArray(at),V=new Me().fromArray(q);function et(U,tt,W,J){const ct=new Uint8Array(4),lt=s.createTexture();s.bindTexture(U,lt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<W;Ut++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(tt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return lt}const ut={};ut[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(ps),zt(!1),Bt(qc),st(s.CULL_FACE),B(Ie);function st(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function Et(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Pt(U,tt){return h[U]!==tt?(s.bindFramebuffer(U,tt),h[U]=tt,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=tt),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ot(U,tt){let W=f,J=!1;if(U){W=u.get(tt),W===void 0&&(W=[],u.set(tt,W));const ct=U.textures;if(W.length!==ct.length||W[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Ut=ct.length;lt<Ut;lt++)W[lt]=s.COLOR_ATTACHMENT0+lt;W.length=ct.length,J=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,J=!0);J&&s.drawBuffers(W)}function Qt(U){return p!==U?(s.useProgram(U),p=U,!0):!1}const Ft={[mi]:s.FUNC_ADD,[Du]:s.FUNC_SUBTRACT,[ku]:s.FUNC_REVERSE_SUBTRACT};Ft[Nu]=s.MIN,Ft[Uu]=s.MAX;const ee={[zs]:s.ZERO,[Ou]:s.ONE,[Fu]:s.SRC_COLOR,[uo]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[mo]:s.DST_COLOR,[po]:s.DST_ALPHA,[zu]:s.ONE_MINUS_SRC_COLOR,[fo]:s.ONE_MINUS_SRC_ALPHA,[Gu]:s.ONE_MINUS_DST_COLOR,[Bu]:s.ONE_MINUS_DST_ALPHA,[Vu]:s.CONSTANT_COLOR,[Wu]:s.ONE_MINUS_CONSTANT_COLOR,[Xu]:s.CONSTANT_ALPHA,[Yu]:s.ONE_MINUS_CONSTANT_ALPHA};function B(U,tt,W,J,ct,lt,Ut,ne,me,Zt){if(U===Ie){_===!0&&(Et(s.BLEND),_=!1);return}if(_===!1&&(st(s.BLEND),_=!0),U!==Yh){if(U!==g||Zt!==S){if((m!==mi||x!==mi)&&(s.blendEquation(s.FUNC_ADD),m=mi,x=mi),Zt)switch(U){case on:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fs:s.blendFunc(s.ONE,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case on:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,v=null,w=null,b=null,T.set(0,0,0),C=0,g=U,S=Zt}return}ct=ct||tt,lt=lt||W,Ut=Ut||J,(tt!==m||ct!==x)&&(s.blendEquationSeparate(Ft[tt],Ft[ct]),m=tt,x=ct),(W!==M||J!==v||lt!==w||Ut!==b)&&(s.blendFuncSeparate(ee[W],ee[J],ee[lt],ee[Ut]),M=W,v=J,w=lt,b=Ut),(ne.equals(T)===!1||me!==C)&&(s.blendColor(ne.r,ne.g,ne.b,me),T.copy(ne),C=me),g=U,S=!1}function pe(U,tt){U.side===xe?Et(s.CULL_FACE):st(s.CULL_FACE);let W=U.side===ze;tt&&(W=!W),zt(W),U.blending===on&&U.transparent===!1?B(Ie):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function Bt(U){U!==Lu?(st(s.CULL_FACE),U!==E&&(U===qc?s.cullFace(s.BACK):U===Iu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),E=U}function Lt(U){U!==A&&(O&&s.lineWidth(U),A=U)}function Kt(U,tt,W){U?(st(s.POLYGON_OFFSET_FILL),(L!==tt||D!==W)&&(s.polygonOffset(tt,W),L=tt,D=W)):Et(s.POLYGON_OFFSET_FILL)}function Rt(U){U?st(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function k(U){U===void 0&&(U=s.TEXTURE0+N-1),j!==U&&(s.activeTexture(U),j=U)}function R(U,tt,W){W===void 0&&(j===null?W=s.TEXTURE0+N-1:W=j);let J=nt[W];J===void 0&&(J={type:void 0,texture:void 0},nt[W]=J),(J.type!==U||J.texture!==tt)&&(j!==W&&(s.activeTexture(W),j=W),s.bindTexture(U,tt||ut[U]),J.type=U,J.texture=tt)}function X(){const U=nt[j];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(U){xt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),xt.copy(U))}function ot(U){V.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),V.copy(U))}function Tt(U,tt){let W=l.get(tt);W===void 0&&(W=new WeakMap,l.set(tt,W));let J=W.get(U);J===void 0&&(J=s.getUniformBlockIndex(tt,U.name),W.set(U,J))}function Mt(U,tt){const J=l.get(tt).get(U);c.get(tt)!==J&&(s.uniformBlockBinding(tt,J,U.__bindingPointIndex),c.set(tt,J))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},j=null,nt={},h={},u=new WeakMap,f=[],p=null,_=!1,g=null,m=null,M=null,v=null,x=null,w=null,b=null,T=new dt(0,0,0),C=0,S=!1,y=null,E=null,A=null,L=null,D=null,xt.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Et,bindFramebuffer:Pt,drawBuffers:Ot,useProgram:Qt,setBlending:B,setMaterial:pe,setFlipSided:zt,setCullFace:Bt,setLineWidth:Lt,setPolygonOffset:Kt,setScissorTest:Rt,activeTexture:k,bindTexture:R,unbindTexture:X,compressedTexImage2D:K,compressedTexImage3D:it,texImage2D:bt,texImage3D:pt,updateUBOMapping:Tt,uniformBlockBinding:Mt,texStorage2D:Wt,texStorage3D:rt,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:mt,compressedTexSubImage3D:yt,scissor:ft,viewport:ot,reset:Ct}}function Wl(s,t,e,i){const n=b_(i);switch(e){case nd:return s*t;case rd:return s*t;case ad:return s*t*2;case od:return s*t/n.components*n.byteLength;case vc:return s*t/n.components*n.byteLength;case cd:return s*t*2/n.components*n.byteLength;case xc:return s*t*2/n.components*n.byteLength;case sd:return s*t*3/n.components*n.byteLength;case si:return s*t*4/n.components*n.byteLength;case Mc:return s*t*4/n.components*n.byteLength;case Hr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:case Ao:return Math.max(s,16)*Math.max(t,8)/4;case Eo:case Ro:return Math.max(s,8)*Math.max(t,8)/2;case Po:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yr:case $o:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ld:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zo:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b_(s){switch(s){case Ei:case td:return{byteLength:1,components:1};case qs:case ed:case _i:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case Rn:case mc:case Bi:return{byteLength:4,components:1};case id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function T_(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,R){return f?new OffscreenCanvas(k,R):ia("canvas")}function _(k,R,X){let K=1;const it=Rt(k);if((it.width>X||it.height>X)&&(K=X/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Z=Math.floor(K*it.width),wt=Math.floor(K*it.height);h===void 0&&(h=p(Z,wt));const mt=R?p(Z,wt):h;return mt.width=Z,mt.height=wt,mt.getContext("2d").drawImage(k,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+wt+")."),mt}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),k;return k}function g(k){return k.generateMipmaps}function m(k){s.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(k,R,X,K,it=!1){if(k!==null){if(s[k]!==void 0)return s[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Z=R;if(R===s.RED&&(X===s.FLOAT&&(Z=s.R32F),X===s.HALF_FLOAT&&(Z=s.R16F),X===s.UNSIGNED_BYTE&&(Z=s.R8)),R===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.R8UI),X===s.UNSIGNED_SHORT&&(Z=s.R16UI),X===s.UNSIGNED_INT&&(Z=s.R32UI),X===s.BYTE&&(Z=s.R8I),X===s.SHORT&&(Z=s.R16I),X===s.INT&&(Z=s.R32I)),R===s.RG&&(X===s.FLOAT&&(Z=s.RG32F),X===s.HALF_FLOAT&&(Z=s.RG16F),X===s.UNSIGNED_BYTE&&(Z=s.RG8)),R===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RG8UI),X===s.UNSIGNED_SHORT&&(Z=s.RG16UI),X===s.UNSIGNED_INT&&(Z=s.RG32UI),X===s.BYTE&&(Z=s.RG8I),X===s.SHORT&&(Z=s.RG16I),X===s.INT&&(Z=s.RG32I)),R===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),X===s.UNSIGNED_INT&&(Z=s.RGB32UI),X===s.BYTE&&(Z=s.RGB8I),X===s.SHORT&&(Z=s.RGB16I),X===s.INT&&(Z=s.RGB32I)),R===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),X===s.UNSIGNED_INT&&(Z=s.RGBA32UI),X===s.BYTE&&(Z=s.RGBA8I),X===s.SHORT&&(Z=s.RGBA16I),X===s.INT&&(Z=s.RGBA32I)),R===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),R===s.RGBA){const wt=it?ha:Jt.getTransfer(K);X===s.FLOAT&&(Z=s.RGBA32F),X===s.HALF_FLOAT&&(Z=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Z=wt===ce?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(k,R){let X;return k?R===null||R===Rn||R===An?X=s.DEPTH24_STENCIL8:R===Bi?X=s.DEPTH32F_STENCIL8:R===qs&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Rn||R===An?X=s.DEPTH_COMPONENT24:R===Bi?X=s.DEPTH_COMPONENT32F:R===qs&&(X=s.DEPTH_COMPONENT16),X}function w(k,R){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==We&&k.minFilter!==wi?Math.log2(Math.max(R.width,R.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?R.mipmaps.length:1}function b(k){const R=k.target;R.removeEventListener("dispose",b),C(R),R.isVideoTexture&&d.delete(R)}function T(k){const R=k.target;R.removeEventListener("dispose",T),y(R)}function C(k){const R=i.get(k);if(R.__webglInit===void 0)return;const X=k.source,K=u.get(X);if(K){const it=K[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(k),Object.keys(K).length===0&&u.delete(X)}i.remove(k)}function S(k){const R=i.get(k);s.deleteTexture(R.__webglTexture);const X=k.source,K=u.get(X);delete K[R.__cacheKey],a.memory.textures--}function y(k){const R=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(R.__webglFramebuffer[K]))for(let it=0;it<R.__webglFramebuffer[K].length;it++)s.deleteFramebuffer(R.__webglFramebuffer[K][it]);else s.deleteFramebuffer(R.__webglFramebuffer[K]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[K])}else{if(Array.isArray(R.__webglFramebuffer))for(let K=0;K<R.__webglFramebuffer.length;K++)s.deleteFramebuffer(R.__webglFramebuffer[K]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let K=0;K<R.__webglColorRenderbuffer.length;K++)R.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[K]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=k.textures;for(let K=0,it=X.length;K<it;K++){const Z=i.get(X[K]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(X[K])}i.remove(k)}let E=0;function A(){E=0}function L(){const k=E;return k>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+n.maxTextures),E+=1,k}function D(k){const R=[];return R.push(k.wrapS),R.push(k.wrapT),R.push(k.wrapR||0),R.push(k.magFilter),R.push(k.minFilter),R.push(k.anisotropy),R.push(k.internalFormat),R.push(k.format),R.push(k.type),R.push(k.generateMipmaps),R.push(k.premultiplyAlpha),R.push(k.flipY),R.push(k.unpackAlignment),R.push(k.colorSpace),R.join()}function N(k,R){const X=i.get(k);if(k.isVideoTexture&&Lt(k),k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){const K=k.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(X,k,R);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+R)}function O(k,R){const X=i.get(k);if(k.version>0&&X.__version!==k.version){V(X,k,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+R)}function F(k,R){const X=i.get(k);if(k.version>0&&X.__version!==k.version){V(X,k,R);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+R)}function z(k,R){const X=i.get(k);if(k.version>0&&X.__version!==k.version){et(X,k,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+R)}const j={[ke]:s.REPEAT,[zi]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},nt={[We]:s.NEAREST,[Zu]:s.NEAREST_MIPMAP_NEAREST,[sr]:s.NEAREST_MIPMAP_LINEAR,[wi]:s.LINEAR,[ma]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},at={[tf]:s.NEVER,[of]:s.ALWAYS,[ef]:s.LESS,[hd]:s.LEQUAL,[nf]:s.EQUAL,[af]:s.GEQUAL,[sf]:s.GREATER,[rf]:s.NOTEQUAL};function q(k,R){if(R.type===Bi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===wi||R.magFilter===ma||R.magFilter===sr||R.magFilter===Cn||R.minFilter===wi||R.minFilter===ma||R.minFilter===sr||R.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,j[R.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,j[R.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,j[R.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,nt[R.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,nt[R.minFilter]),R.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,at[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===We||R.minFilter!==sr&&R.minFilter!==Cn||R.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(k,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function xt(k,R){let X=!1;k.__webglInit===void 0&&(k.__webglInit=!0,R.addEventListener("dispose",b));const K=R.source;let it=u.get(K);it===void 0&&(it={},u.set(K,it));const Z=D(R);if(Z!==k.__cacheKey){it[Z]===void 0&&(it[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[Z].usedTimes++;const wt=it[k.__cacheKey];wt!==void 0&&(it[k.__cacheKey].usedTimes--,wt.usedTimes===0&&S(R)),k.__cacheKey=Z,k.__webglTexture=it[Z].texture}return X}function V(k,R,X){let K=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(K=s.TEXTURE_3D);const it=xt(k,R),Z=R.source;e.bindTexture(K,k.__webglTexture,s.TEXTURE0+X);const wt=i.get(Z);if(Z.version!==wt.__version||it===!0){e.activeTexture(s.TEXTURE0+X);const mt=Jt.getPrimaries(Jt.workingColorSpace),yt=R.colorSpace===Fi?null:Jt.getPrimaries(R.colorSpace),Wt=R.colorSpace===Fi||mt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let rt=_(R.image,!1,n.maxTextureSize);rt=Kt(R,rt);const bt=r.convert(R.format,R.colorSpace),pt=r.convert(R.type);let ft=v(R.internalFormat,bt,pt,R.colorSpace,R.isVideoTexture);q(K,R);let ot;const Tt=R.mipmaps,Mt=R.isVideoTexture!==!0,Ct=wt.__version===void 0||it===!0,U=Z.dataReady,tt=w(R,rt);if(R.isDepthTexture)ft=x(R.format===Pn,R.type),Ct&&(Mt?e.texStorage2D(s.TEXTURE_2D,1,ft,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,ft,rt.width,rt.height,0,bt,pt,null));else if(R.isDataTexture)if(Tt.length>0){Mt&&Ct&&e.texStorage2D(s.TEXTURE_2D,tt,ft,Tt[0].width,Tt[0].height);for(let W=0,J=Tt.length;W<J;W++)ot=Tt[W],Mt?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ot.width,ot.height,bt,pt,ot.data):e.texImage2D(s.TEXTURE_2D,W,ft,ot.width,ot.height,0,bt,pt,ot.data);R.generateMipmaps=!1}else Mt?(Ct&&e.texStorage2D(s.TEXTURE_2D,tt,ft,rt.width,rt.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,bt,pt,rt.data)):e.texImage2D(s.TEXTURE_2D,0,ft,rt.width,rt.height,0,bt,pt,rt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Mt&&Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,tt,ft,Tt[0].width,Tt[0].height,rt.depth);for(let W=0,J=Tt.length;W<J;W++)if(ot=Tt[W],R.format!==si)if(bt!==null)if(Mt){if(U)if(R.layerUpdates.size>0){const ct=Wl(ot.width,ot.height,R.format,R.type);for(const lt of R.layerUpdates){const Ut=ot.data.subarray(lt*ct/ot.data.BYTES_PER_ELEMENT,(lt+1)*ct/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,lt,ot.width,ot.height,1,bt,Ut)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ot.width,ot.height,rt.depth,bt,ot.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,ft,ot.width,ot.height,rt.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,ot.width,ot.height,rt.depth,bt,pt,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,ft,ot.width,ot.height,rt.depth,0,bt,pt,ot.data)}else{Mt&&Ct&&e.texStorage2D(s.TEXTURE_2D,tt,ft,Tt[0].width,Tt[0].height);for(let W=0,J=Tt.length;W<J;W++)ot=Tt[W],R.format!==si?bt!==null?Mt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,ot.width,ot.height,bt,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,W,ft,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ot.width,ot.height,bt,pt,ot.data):e.texImage2D(s.TEXTURE_2D,W,ft,ot.width,ot.height,0,bt,pt,ot.data)}else if(R.isDataArrayTexture)if(Mt){if(Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,tt,ft,rt.width,rt.height,rt.depth),U)if(R.layerUpdates.size>0){const W=Wl(rt.width,rt.height,R.format,R.type);for(const J of R.layerUpdates){const ct=rt.data.subarray(J*W/rt.data.BYTES_PER_ELEMENT,(J+1)*W/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,rt.width,rt.height,1,bt,pt,ct)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,pt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ft,rt.width,rt.height,rt.depth,0,bt,pt,rt.data);else if(R.isData3DTexture)Mt?(Ct&&e.texStorage3D(s.TEXTURE_3D,tt,ft,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,pt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,ft,rt.width,rt.height,rt.depth,0,bt,pt,rt.data);else if(R.isFramebufferTexture){if(Ct)if(Mt)e.texStorage2D(s.TEXTURE_2D,tt,ft,rt.width,rt.height);else{let W=rt.width,J=rt.height;for(let ct=0;ct<tt;ct++)e.texImage2D(s.TEXTURE_2D,ct,ft,W,J,0,bt,pt,null),W>>=1,J>>=1}}else if(Tt.length>0){if(Mt&&Ct){const W=Rt(Tt[0]);e.texStorage2D(s.TEXTURE_2D,tt,ft,W.width,W.height)}for(let W=0,J=Tt.length;W<J;W++)ot=Tt[W],Mt?U&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,bt,pt,ot):e.texImage2D(s.TEXTURE_2D,W,ft,bt,pt,ot);R.generateMipmaps=!1}else if(Mt){if(Ct){const W=Rt(rt);e.texStorage2D(s.TEXTURE_2D,tt,ft,W.width,W.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,pt,rt)}else e.texImage2D(s.TEXTURE_2D,0,ft,bt,pt,rt);g(R)&&m(K),wt.__version=Z.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function et(k,R,X){if(R.image.length!==6)return;const K=xt(k,R),it=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+X);const Z=i.get(it);if(it.version!==Z.__version||K===!0){e.activeTexture(s.TEXTURE0+X);const wt=Jt.getPrimaries(Jt.workingColorSpace),mt=R.colorSpace===Fi?null:Jt.getPrimaries(R.colorSpace),yt=R.colorSpace===Fi||wt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Wt=R.isCompressedTexture||R.image[0].isCompressedTexture,rt=R.image[0]&&R.image[0].isDataTexture,bt=[];for(let J=0;J<6;J++)!Wt&&!rt?bt[J]=_(R.image[J],!0,n.maxCubemapSize):bt[J]=rt?R.image[J].image:R.image[J],bt[J]=Kt(R,bt[J]);const pt=bt[0],ft=r.convert(R.format,R.colorSpace),ot=r.convert(R.type),Tt=v(R.internalFormat,ft,ot,R.colorSpace),Mt=R.isVideoTexture!==!0,Ct=Z.__version===void 0||K===!0,U=it.dataReady;let tt=w(R,pt);q(s.TEXTURE_CUBE_MAP,R);let W;if(Wt){Mt&&Ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,tt,Tt,pt.width,pt.height);for(let J=0;J<6;J++){W=bt[J].mipmaps;for(let ct=0;ct<W.length;ct++){const lt=W[ct];R.format!==si?ft!==null?Mt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct,0,0,lt.width,lt.height,ft,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct,Tt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct,0,0,lt.width,lt.height,ft,ot,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct,Tt,lt.width,lt.height,0,ft,ot,lt.data)}}}else{if(W=R.mipmaps,Mt&&Ct){W.length>0&&tt++;const J=Rt(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,tt,Tt,J.width,J.height)}for(let J=0;J<6;J++)if(rt){Mt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,bt[J].width,bt[J].height,ft,ot,bt[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Tt,bt[J].width,bt[J].height,0,ft,ot,bt[J].data);for(let ct=0;ct<W.length;ct++){const Ut=W[ct].image[J].image;Mt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct+1,0,0,Ut.width,Ut.height,ft,ot,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct+1,Tt,Ut.width,Ut.height,0,ft,ot,Ut.data)}}else{Mt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ft,ot,bt[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Tt,ft,ot,bt[J]);for(let ct=0;ct<W.length;ct++){const lt=W[ct];Mt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct+1,0,0,ft,ot,lt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct+1,Tt,ft,ot,lt.image[J])}}}g(R)&&m(s.TEXTURE_CUBE_MAP),Z.__version=it.version,R.onUpdate&&R.onUpdate(R)}k.__version=R.version}function ut(k,R,X,K,it,Z){const wt=r.convert(X.format,X.colorSpace),mt=r.convert(X.type),yt=v(X.internalFormat,wt,mt,X.colorSpace),Wt=i.get(R),rt=i.get(X);if(rt.__renderTarget=R,!Wt.__hasExternalTextures){const bt=Math.max(1,R.width>>Z),pt=Math.max(1,R.height>>Z);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,yt,bt,pt,R.depth,0,wt,mt,null):e.texImage2D(it,Z,yt,bt,pt,0,wt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,k),Bt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,it,rt.__webglTexture,0,zt(R)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,it,rt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(k,R,X){if(s.bindRenderbuffer(s.RENDERBUFFER,k),R.depthBuffer){const K=R.depthTexture,it=K&&K.isDepthTexture?K.type:null,Z=x(R.stencilBuffer,it),wt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=zt(R);Bt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,Z,R.width,R.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Z,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Z,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,k)}else{const K=R.textures;for(let it=0;it<K.length;it++){const Z=K[it],wt=r.convert(Z.format,Z.colorSpace),mt=r.convert(Z.type),yt=v(Z.internalFormat,wt,mt,Z.colorSpace),Wt=zt(R);X&&Bt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,yt,R.width,R.height):Bt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt,yt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,yt,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(k,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,k),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(R.depthTexture);K.__renderTarget=R,(!K.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);const it=K.__webglTexture,Z=zt(R);if(R.depthTexture.format===ls)Bt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(R.depthTexture.format===Pn)Bt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Pt(k){const R=i.get(k),X=k.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==k.depthTexture){const K=k.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),K){const it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=K}if(k.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Et(R.__webglFramebuffer,k)}else if(X){R.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[K]),R.__webglDepthbuffer[K]===void 0)R.__webglDepthbuffer[K]=s.createRenderbuffer(),st(R.__webglDepthbuffer[K],k,!1);else{const it=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=R.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),st(R.__webglDepthbuffer,k,!1);else{const K=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(k,R,X){const K=i.get(k);R!==void 0&&ut(K.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Pt(k)}function Qt(k){const R=k.texture,X=i.get(k),K=i.get(R);k.addEventListener("dispose",T);const it=k.textures,Z=k.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=R.version,a.memory.textures++),Z){X.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[mt]=[];for(let yt=0;yt<R.mipmaps.length;yt++)X.__webglFramebuffer[mt][yt]=s.createFramebuffer()}else X.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let mt=0;mt<R.mipmaps.length;mt++)X.__webglFramebuffer[mt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(wt)for(let mt=0,yt=it.length;mt<yt;mt++){const Wt=i.get(it[mt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),a.memory.textures++)}if(k.samples>0&&Bt(k)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const yt=it[mt];X.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[mt]);const Wt=r.convert(yt.format,yt.colorSpace),rt=r.convert(yt.type),bt=v(yt.internalFormat,Wt,rt,yt.colorSpace,k.isXRRenderTarget===!0),pt=zt(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,bt,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,X.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),st(X.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),q(s.TEXTURE_CUBE_MAP,R);for(let mt=0;mt<6;mt++)if(R.mipmaps&&R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)ut(X.__webglFramebuffer[mt][yt],k,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,yt);else ut(X.__webglFramebuffer[mt],k,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(R)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let mt=0,yt=it.length;mt<yt;mt++){const Wt=it[mt],rt=i.get(Wt);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),q(s.TEXTURE_2D,Wt),ut(X.__webglFramebuffer,k,Wt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),g(Wt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(mt=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),q(mt,R),R.mipmaps&&R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)ut(X.__webglFramebuffer[yt],k,R,s.COLOR_ATTACHMENT0,mt,yt);else ut(X.__webglFramebuffer,k,R,s.COLOR_ATTACHMENT0,mt,0);g(R)&&m(mt),e.unbindTexture()}k.depthBuffer&&Pt(k)}function Ft(k){const R=k.textures;for(let X=0,K=R.length;X<K;X++){const it=R[X];if(g(it)){const Z=M(k),wt=i.get(it).__webglTexture;e.bindTexture(Z,wt),m(Z),e.unbindTexture()}}}const ee=[],B=[];function pe(k){if(k.samples>0){if(Bt(k)===!1){const R=k.textures,X=k.width,K=k.height;let it=s.COLOR_BUFFER_BIT;const Z=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=i.get(k),mt=R.length>1;if(mt)for(let yt=0;yt<R.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let yt=0;yt<R.length;yt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[yt]);const Wt=i.get(R[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,X,K,0,0,X,K,it,s.NEAREST),c===!0&&(ee.length=0,B.length=0,ee.push(s.COLOR_ATTACHMENT0+yt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ee.push(Z),B.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let yt=0;yt<R.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[yt]);const Wt=i.get(R[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const R=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function zt(k){return Math.min(n.maxSamples,k.samples)}function Bt(k){const R=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Lt(k){const R=a.render.frame;d.get(k)!==R&&(d.set(k,R),k.update())}function Kt(k,R){const X=k.colorSpace,K=k.format,it=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||X!==ys&&X!==Fi&&(Jt.getTransfer(X)===ce?(K!==si||it!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function Rt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=A,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=Ot,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Bt}function w_(s,t){function e(i,n=Fi){let r;const a=Jt.getTransfer(n);if(i===Ei)return s.UNSIGNED_BYTE;if(i===gc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return s.UNSIGNED_SHORT_5_5_5_1;if(i===id)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===td)return s.BYTE;if(i===ed)return s.SHORT;if(i===qs)return s.UNSIGNED_SHORT;if(i===mc)return s.INT;if(i===Rn)return s.UNSIGNED_INT;if(i===Bi)return s.FLOAT;if(i===_i)return s.HALF_FLOAT;if(i===nd)return s.ALPHA;if(i===sd)return s.RGB;if(i===si)return s.RGBA;if(i===rd)return s.LUMINANCE;if(i===ad)return s.LUMINANCE_ALPHA;if(i===ls)return s.DEPTH_COMPONENT;if(i===Pn)return s.DEPTH_STENCIL;if(i===od)return s.RED;if(i===vc)return s.RED_INTEGER;if(i===cd)return s.RG;if(i===xc)return s.RG_INTEGER;if(i===Mc)return s.RGBA_INTEGER;if(i===Hr||i===Vr||i===Wr||i===Xr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===Co||i===Ro||i===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Po||i===Lo||i===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Po||i===Lo)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Io)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Do||i===ko||i===No||i===Uo||i===Oo||i===Fo||i===zo||i===Bo||i===Go||i===Ho||i===Vo||i===Wo||i===Xo||i===Yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Do)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ko)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===No)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Go)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ho)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yr||i===$o||i===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yr)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ld||i===qo||i===Zo||i===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===An?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class E_ extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C_={type:"move"};class Ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`;class P_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Be,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new de({vertexShader:R_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L_ extends Ss{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,p=null;const _=new P_,g=e.getContextAttributes();let m=null,M=null;const v=[],x=[],w=new gt;let b=null;const T=new ni;T.viewport=new Me;const C=new ni;C.viewport=new Me;const S=[T,C],y=new E_;let E=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let et=v[V];return et===void 0&&(et=new Ha,v[V]=et),et.getTargetRaySpace()},this.getControllerGrip=function(V){let et=v[V];return et===void 0&&(et=new Ha,v[V]=et),et.getGripSpace()},this.getHand=function(V){let et=v[V];return et===void 0&&(et=new Ha,v[V]=et),et.getHandSpace()};function L(V){const et=x.indexOf(V.inputSource);if(et===-1)return;const ut=v[et];ut!==void 0&&(ut.update(V.inputSource,V.frame,l||a),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function D(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",D),n.removeEventListener("inputsourceschange",N);for(let V=0;V<v.length;V++){const et=x[V];et!==null&&(x[V]=null,v[V].disconnect(et))}E=null,A=null,_.reset(),t.setRenderTarget(m),f=null,u=null,h=null,n=null,M=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",D),n.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(w),n.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ti(f.framebufferWidth,f.framebufferHeight,{format:si,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,ut=null,st=null;g.depth&&(st=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Pn:ls,ut=g.stencil?An:Rn);const Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};h=new XRWebGLBinding(n,e),u=h.createProjectionLayer(Et),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ti(u.textureWidth,u.textureHeight,{format:si,type:Ei,depthTexture:new Cc(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),xt.setContext(n),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(V){for(let et=0;et<V.removed.length;et++){const ut=V.removed[et],st=x.indexOf(ut);st>=0&&(x[st]=null,v[st].disconnect(ut))}for(let et=0;et<V.added.length;et++){const ut=V.added[et];let st=x.indexOf(ut);if(st===-1){for(let Pt=0;Pt<v.length;Pt++)if(Pt>=x.length){x.push(ut),st=Pt;break}else if(x[Pt]===null){x[Pt]=ut,st=Pt;break}if(st===-1)break}const Et=v[st];Et&&Et.connect(ut)}}const O=new I,F=new I;function z(V,et,ut){O.setFromMatrixPosition(et.matrixWorld),F.setFromMatrixPosition(ut.matrixWorld);const st=O.distanceTo(F),Et=et.projectionMatrix.elements,Pt=ut.projectionMatrix.elements,Ot=Et[14]/(Et[10]-1),Qt=Et[14]/(Et[10]+1),Ft=(Et[9]+1)/Et[5],ee=(Et[9]-1)/Et[5],B=(Et[8]-1)/Et[0],pe=(Pt[8]+1)/Pt[0],zt=Ot*B,Bt=Ot*pe,Lt=st/(-B+pe),Kt=Lt*-B;if(et.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Kt),V.translateZ(Lt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Et[10]===-1)V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Rt=Ot+Lt,k=Qt+Lt,R=zt-Kt,X=Bt+(st-Kt),K=Ft*Qt/k*Rt,it=ee*Qt/k*Rt;V.projectionMatrix.makePerspective(R,X,K,it,Rt,k),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function j(V,et){et===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(et.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let et=V.near,ut=V.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),y.near=C.near=T.near=et,y.far=C.far=T.far=ut,(E!==y.near||A!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,A=y.far),T.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,y.layers.mask=T.layers.mask|C.layers.mask;const st=V.parent,Et=y.cameras;j(y,st);for(let Pt=0;Pt<Et.length;Pt++)j(Et[Pt],st);Et.length===2?z(y,T,C):y.projectionMatrix.copy(T.projectionMatrix),nt(V,y,st)};function nt(V,et,ut){ut===null?V.matrix.copy(et.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(et.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Zs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let at=null;function q(V,et){if(d=et.getViewerPose(l||a),p=et,d!==null){const ut=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let st=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Pt=0;Pt<ut.length;Pt++){const Ot=ut[Pt];let Qt=null;if(f!==null)Qt=f.getViewport(Ot);else{const ee=h.getViewSubImage(u,Ot);Qt=ee.viewport,Pt===0&&(t.setRenderTargetTextures(M,ee.colorTexture,u.ignoreDepthValues?void 0:ee.depthStencilTexture),t.setRenderTarget(M))}let Ft=S[Pt];Ft===void 0&&(Ft=new ni,Ft.layers.enable(Pt),Ft.viewport=new Me,S[Pt]=Ft),Ft.matrix.fromArray(Ot.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Ot.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Pt===0&&(y.matrix.copy(Ft.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Ft)}const Et=n.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Pt=h.getDepthInformation(ut[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,n.renderState)}}for(let ut=0;ut<v.length;ut++){const st=x[ut],Et=v[ut];st!==null&&Et!==void 0&&Et.update(st,et,l||a)}at&&at(V,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}const xt=new Sd;xt.setAnimationLoop(q),this.setAnimationLoop=function(V){at=V},this.dispose=function(){}}}const xn=new Ci,I_=new oe;function D_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,xd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,M,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,x=M.envMapRotation;v&&(g.envMap.value=v,xn.copy(x),xn.x*=-1,xn.y*=-1,xn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xn.y*=-1,xn.z*=-1),g.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(xn)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function k_(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const x=v.program;i.uniformBlockBinding(M,x)}function l(M,v){let x=n[M.id];x===void 0&&(p(M),x=d(M),n[M.id]=x,M.addEventListener("dispose",g));const w=v.program;i.updateUBOMapping(M,w);const b=t.render.frame;r[M.id]!==b&&(u(M),r[M.id]=b)}function d(M){const v=h();M.__bindingPointIndex=v;const x=s.createBuffer(),w=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=n[M.id],x=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,T=x.length;b<T;b++){const C=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,y=C.length;S<y;S++){const E=C[S];if(f(E,b,S,w)===!0){const A=E.__offset,L=Array.isArray(E.value)?E.value:[E.value];let D=0;for(let N=0;N<L.length;N++){const O=L[N],F=_(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,A+D,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,D),D+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,A,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,v,x,w){const b=M.value,T=v+"_"+x;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{const C=w[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return w[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(M){const v=M.uniforms;let x=0;const w=16;for(let T=0,C=v.length;T<C;T++){const S=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,E=S.length;y<E;y++){const A=S[y],L=Array.isArray(A.value)?A.value:[A.value];for(let D=0,N=L.length;D<N;D++){const O=L[D],F=_(O),z=x%w,j=z%F.boundary,nt=z+j;x+=j,nt!==0&&w-nt<F.storage&&(x+=w-nt),A.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=x,x+=F.storage}}}const b=x%w;return b>0&&(x+=w-b),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){const v=M.target;v.removeEventListener("dispose",g);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function m(){for(const M in n)s.deleteBuffer(n[M]);a=[],n={},r={}}return{bind:c,update:l,dispose:m}}class N_{constructor(t={}){const{canvas:e=Tf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=cn,this.toneMappingExposure=1;const x=this;let w=!1,b=0,T=0,C=null,S=-1,y=null;const E=new Me,A=new Me;let L=null;const D=new dt(0);let N=0,O=e.width,F=e.height,z=1,j=null,nt=null;const at=new Me(0,0,O,F),q=new Me(0,0,O,F);let xt=!1;const V=new Tc;let et=!1,ut=!1;const st=new oe,Et=new oe,Pt=new I,Ot=new Me,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function ee(){return C===null?z:1}let B=i;function pe(P,G){return e.getContext(P,G)}try{const P={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",lt,!1),B===null){const G="webgl2";if(B=pe(G,P),B===null)throw pe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let zt,Bt,Lt,Kt,Rt,k,R,X,K,it,Z,wt,mt,yt,Wt,rt,bt,pt,ft,ot,Tt,Mt,Ct,U;function tt(){zt=new B0(B),zt.init(),Mt=new w_(B,zt),Bt=new k0(B,zt,t,Mt),Lt=new S_(B,zt),Bt.reverseDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),Kt=new V0(B),Rt=new o_,k=new T_(B,zt,Lt,Rt,Bt,Mt,Kt),R=new U0(x),X=new z0(x),K=new Zf(B),Ct=new I0(B,K),it=new G0(B,K,Kt,Ct),Z=new X0(B,it,K,Kt),ft=new W0(B,Bt,k),rt=new N0(Rt),wt=new a_(x,R,X,zt,Bt,Ct,rt),mt=new D_(x,Rt),yt=new l_,Wt=new m_(zt),pt=new L0(x,R,X,Lt,Z,f,c),bt=new M_(x,Z,Bt),U=new k_(B,Kt,Bt,Lt),ot=new D0(B,zt,Kt),Tt=new H0(B,zt,Kt),Kt.programs=wt.programs,x.capabilities=Bt,x.extensions=zt,x.properties=Rt,x.renderLists=yt,x.shadowMap=bt,x.state=Lt,x.info=Kt}tt();const W=new L_(x,B);this.xr=W,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const P=zt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=zt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(O,F,!1))},this.getSize=function(P){return P.set(O,F)},this.setSize=function(P,G,Y=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,F=G,e.width=Math.floor(P*z),e.height=Math.floor(G*z),Y===!0&&(e.style.width=P+"px",e.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(O*z,F*z).floor()},this.setDrawingBufferSize=function(P,G,Y){O=P,F=G,z=Y,e.width=Math.floor(P*Y),e.height=Math.floor(G*Y),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(at)},this.setViewport=function(P,G,Y,$){P.isVector4?at.set(P.x,P.y,P.z,P.w):at.set(P,G,Y,$),Lt.viewport(E.copy(at).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(q)},this.setScissor=function(P,G,Y,$){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,G,Y,$),Lt.scissor(A.copy(q).multiplyScalar(z).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(P){Lt.setScissorTest(xt=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(P=!0,G=!0,Y=!0){let $=0;if(P){let H=!1;if(C!==null){const ht=C.texture.format;H=ht===Mc||ht===xc||ht===vc}if(H){const ht=C.texture.type,St=ht===Ei||ht===Rn||ht===qs||ht===An||ht===gc||ht===_c,It=pt.getClearColor(),Dt=pt.getClearAlpha(),Ht=It.r,Xt=It.g,kt=It.b;St?(p[0]=Ht,p[1]=Xt,p[2]=kt,p[3]=Dt,B.clearBufferuiv(B.COLOR,0,p)):(_[0]=Ht,_[1]=Xt,_[2]=kt,_[3]=Dt,B.clearBufferiv(B.COLOR,0,_))}else $|=B.COLOR_BUFFER_BIT}G&&($|=B.DEPTH_BUFFER_BIT),Y&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),yt.dispose(),Wt.dispose(),Rt.dispose(),R.dispose(),X.dispose(),Z.dispose(),Ct.dispose(),U.dispose(),wt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ye),W.removeEventListener("sessionend",Hc),fn.stop()};function J(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const P=Kt.autoReset,G=bt.enabled,Y=bt.autoUpdate,$=bt.needsUpdate,H=bt.type;tt(),Kt.autoReset=P,bt.enabled=G,bt.autoUpdate=Y,bt.needsUpdate=$,bt.type=H}function lt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ut(P){const G=P.target;G.removeEventListener("dispose",Ut),ne(G)}function ne(P){me(P),Rt.remove(P)}function me(P){const G=Rt.get(P).programs;G!==void 0&&(G.forEach(function(Y){wt.releaseProgram(Y)}),P.isShaderMaterial&&wt.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Y,$,H,ht){G===null&&(G=Qt);const St=H.isMesh&&H.matrixWorld.determinant()<0,It=Eu(P,G,Y,$,H);Lt.setMaterial($,St);let Dt=Y.index,Ht=1;if($.wireframe===!0){if(Dt=it.getWireframeAttribute(Y),Dt===void 0)return;Ht=2}const Xt=Y.drawRange,kt=Y.attributes.position;let te=Xt.start*Ht,he=(Xt.start+Xt.count)*Ht;ht!==null&&(te=Math.max(te,ht.start*Ht),he=Math.min(he,(ht.start+ht.count)*Ht)),Dt!==null?(te=Math.max(te,0),he=Math.min(he,Dt.count)):kt!=null&&(te=Math.max(te,0),he=Math.min(he,kt.count));const ue=he-te;if(ue<0||ue===1/0)return;Ct.setup(H,$,It,Y,Dt);let $e,se=ot;if(Dt!==null&&($e=K.get(Dt),se=Tt,se.setIndex($e)),H.isMesh)$.wireframe===!0?(Lt.setLineWidth($.wireframeLinewidth*ee()),se.setMode(B.LINES)):se.setMode(B.TRIANGLES);else if(H.isLine){let Nt=$.linewidth;Nt===void 0&&(Nt=1),Lt.setLineWidth(Nt*ee()),H.isLineSegments?se.setMode(B.LINES):H.isLineLoop?se.setMode(B.LINE_LOOP):se.setMode(B.LINE_STRIP)}else H.isPoints?se.setMode(B.POINTS):H.isSprite&&se.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)se.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))se.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Nt=H._multiDrawStarts,Ri=H._multiDrawCounts,re=H._multiDrawCount,oi=Dt?K.get(Dt).bytesPerElement:1,Un=Rt.get($).currentProgram.getUniforms();for(let Ze=0;Ze<re;Ze++)Un.setValue(B,"_gl_DrawID",Ze),se.render(Nt[Ze]/oi,Ri[Ze])}else if(H.isInstancedMesh)se.renderInstances(te,ue,H.count);else if(Y.isInstancedBufferGeometry){const Nt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ri=Math.min(Y.instanceCount,Nt);se.renderInstances(te,ue,Ri)}else se.render(te,ue)};function Zt(P,G,Y){P.transparent===!0&&P.side===xe&&P.forceSinglePass===!1?(P.side=ze,P.needsUpdate=!0,nr(P,G,Y),P.side=dn,P.needsUpdate=!0,nr(P,G,Y),P.side=xe):nr(P,G,Y)}this.compile=function(P,G,Y=null){Y===null&&(Y=P),m=Wt.get(Y),m.init(G),v.push(m),Y.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),P!==Y&&P.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const $=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ht=H.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){const It=ht[St];Zt(It,Y,H),$.add(It)}else Zt(ht,Y,H),$.add(ht)}),v.pop(),m=null,$},this.compileAsync=function(P,G,Y=null){const $=this.compile(P,G,Y);return new Promise(H=>{function ht(){if($.forEach(function(St){Rt.get(St).currentProgram.isReady()&&$.delete(St)}),$.size===0){H(P);return}setTimeout(ht,10)}zt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ee=null;function ye(P){Ee&&Ee(P)}function Ye(){fn.stop()}function Hc(){fn.start()}const fn=new Sd;fn.setAnimationLoop(ye),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(P){Ee=P,W.setAnimationLoop(P),P===null?fn.stop():fn.start()},W.addEventListener("sessionstart",Ye),W.addEventListener("sessionend",Hc),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(G),G=W.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,G,C),m=Wt.get(P,v.length),m.init(G),v.push(m),Et.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V.setFromProjectionMatrix(Et),ut=this.localClippingEnabled,et=rt.init(this.clippingPlanes,ut),g=yt.get(P,M.length),g.init(),M.push(g),W.enabled===!0&&W.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&pa(ht,G,-1/0,x.sortObjects)}pa(P,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(j,nt),Ft=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Ft&&pt.addToRenderList(g,P),this.info.render.frame++,et===!0&&rt.beginShadows();const Y=m.state.shadowsArray;bt.render(Y,P,G),et===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,H=g.transmissive;if(m.setupLights(),G.isArrayCamera){const ht=G.cameras;if(H.length>0)for(let St=0,It=ht.length;St<It;St++){const Dt=ht[St];Wc($,H,P,Dt)}Ft&&pt.render(P);for(let St=0,It=ht.length;St<It;St++){const Dt=ht[St];Vc(g,P,Dt,Dt.viewport)}}else H.length>0&&Wc($,H,P,G),Ft&&pt.render(P),Vc(g,P,G);C!==null&&(k.updateMultisampleRenderTarget(C),k.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(x,P,G),Ct.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],et===!0&&rt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function pa(P,G,Y,$){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||V.intersectsSprite(P)){$&&Ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);const St=Z.update(P),It=P.material;It.visible&&g.push(P,St,It,Y,Ot.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||V.intersectsObject(P))){const St=Z.update(P),It=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ot.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ot.copy(St.boundingSphere.center)),Ot.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(It)){const Dt=St.groups;for(let Ht=0,Xt=Dt.length;Ht<Xt;Ht++){const kt=Dt[Ht],te=It[kt.materialIndex];te&&te.visible&&g.push(P,St,te,Y,Ot.z,kt)}}else It.visible&&g.push(P,St,It,Y,Ot.z,null)}}const ht=P.children;for(let St=0,It=ht.length;St<It;St++)pa(ht[St],G,Y,$)}function Vc(P,G,Y,$){const H=P.opaque,ht=P.transmissive,St=P.transparent;m.setupLightsView(Y),et===!0&&rt.setGlobalState(x.clippingPlanes,Y),$&&Lt.viewport(E.copy($)),H.length>0&&ir(H,G,Y),ht.length>0&&ir(ht,G,Y),St.length>0&&ir(St,G,Y),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Wc(P,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new ti(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?_i:Ei,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ht=m.state.transmissionRenderTarget[$.id],St=$.viewport||E;ht.setSize(St.z,St.w);const It=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(D),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),Ft&&pt.render(Y);const Dt=x.toneMapping;x.toneMapping=cn;const Ht=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),et===!0&&rt.setGlobalState(x.clippingPlanes,$),ir(P,Y,$),k.updateMultisampleRenderTarget(ht),k.updateRenderTargetMipmap(ht),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let kt=0,te=G.length;kt<te;kt++){const he=G[kt],ue=he.object,$e=he.geometry,se=he.material,Nt=he.group;if(se.side===xe&&ue.layers.test($.layers)){const Ri=se.side;se.side=ze,se.needsUpdate=!0,Xc(ue,Y,$,$e,se,Nt),se.side=Ri,se.needsUpdate=!0,Xt=!0}}Xt===!0&&(k.updateMultisampleRenderTarget(ht),k.updateRenderTargetMipmap(ht))}x.setRenderTarget(It),x.setClearColor(D,N),Ht!==void 0&&($.viewport=Ht),x.toneMapping=Dt}function ir(P,G,Y){const $=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ht=P.length;H<ht;H++){const St=P[H],It=St.object,Dt=St.geometry,Ht=$===null?St.material:$,Xt=St.group;It.layers.test(Y.layers)&&Xc(It,G,Y,Dt,Ht,Xt)}}function Xc(P,G,Y,$,H,ht){P.onBeforeRender(x,G,Y,$,H,ht),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(x,G,Y,$,P,ht),H.transparent===!0&&H.side===xe&&H.forceSinglePass===!1?(H.side=ze,H.needsUpdate=!0,x.renderBufferDirect(Y,G,$,H,P,ht),H.side=dn,H.needsUpdate=!0,x.renderBufferDirect(Y,G,$,H,P,ht),H.side=xe):x.renderBufferDirect(Y,G,$,H,P,ht),P.onAfterRender(x,G,Y,$,H,ht)}function nr(P,G,Y){G.isScene!==!0&&(G=Qt);const $=Rt.get(P),H=m.state.lights,ht=m.state.shadowsArray,St=H.state.version,It=wt.getParameters(P,H.state,ht,G,Y),Dt=wt.getProgramCacheKey(It);let Ht=$.programs;$.environment=P.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(P.isMeshStandardMaterial?X:R).get(P.envMap||$.environment),$.envMapRotation=$.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",Ut),Ht=new Map,$.programs=Ht);let Xt=Ht.get(Dt);if(Xt!==void 0){if($.currentProgram===Xt&&$.lightsStateVersion===St)return $c(P,It),Xt}else It.uniforms=wt.getUniforms(P),P.onBeforeCompile(It,x),Xt=wt.acquireProgram(It,Dt),Ht.set(Dt,Xt),$.uniforms=It.uniforms;const kt=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=rt.uniform),$c(P,It),$.needsLights=Ru(P),$.lightsStateVersion=St,$.needsLights&&(kt.ambientLightColor.value=H.state.ambient,kt.lightProbe.value=H.state.probe,kt.directionalLights.value=H.state.directional,kt.directionalLightShadows.value=H.state.directionalShadow,kt.spotLights.value=H.state.spot,kt.spotLightShadows.value=H.state.spotShadow,kt.rectAreaLights.value=H.state.rectArea,kt.ltc_1.value=H.state.rectAreaLTC1,kt.ltc_2.value=H.state.rectAreaLTC2,kt.pointLights.value=H.state.point,kt.pointLightShadows.value=H.state.pointShadow,kt.hemisphereLights.value=H.state.hemi,kt.directionalShadowMap.value=H.state.directionalShadowMap,kt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,kt.spotShadowMap.value=H.state.spotShadowMap,kt.spotLightMatrix.value=H.state.spotLightMatrix,kt.spotLightMap.value=H.state.spotLightMap,kt.pointShadowMap.value=H.state.pointShadowMap,kt.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Xt,$.uniformsList=null,Xt}function Yc(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=$r.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function $c(P,G){const Y=Rt.get(P);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Eu(P,G,Y,$,H){G.isScene!==!0&&(G=Qt),k.resetTextureUnits();const ht=G.fog,St=$.isMeshStandardMaterial?G.environment:null,It=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ys,Dt=($.isMeshStandardMaterial?X:R).get($.envMap||St),Ht=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),kt=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,he=!!Y.morphAttributes.color;let ue=cn;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ue=x.toneMapping);const $e=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,se=$e!==void 0?$e.length:0,Nt=Rt.get($),Ri=m.state.lights;if(et===!0&&(ut===!0||P!==y)){const ei=P===y&&$.id===S;rt.setState($,P,ei)}let re=!1;$.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ri.state.version||Nt.outputColorSpace!==It||H.isBatchedMesh&&Nt.batching===!1||!H.isBatchedMesh&&Nt.batching===!0||H.isBatchedMesh&&Nt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Nt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Nt.instancing===!1||!H.isInstancedMesh&&Nt.instancing===!0||H.isSkinnedMesh&&Nt.skinning===!1||!H.isSkinnedMesh&&Nt.skinning===!0||H.isInstancedMesh&&Nt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Nt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Nt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Nt.instancingMorph===!1&&H.morphTexture!==null||Nt.envMap!==Dt||$.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==rt.numPlanes||Nt.numIntersection!==rt.numIntersection)||Nt.vertexAlphas!==Ht||Nt.vertexTangents!==Xt||Nt.morphTargets!==kt||Nt.morphNormals!==te||Nt.morphColors!==he||Nt.toneMapping!==ue||Nt.morphTargetsCount!==se)&&(re=!0):(re=!0,Nt.__version=$.version);let oi=Nt.currentProgram;re===!0&&(oi=nr($,G,H));let Un=!1,Ze=!1,Ts=!1;const fe=oi.getUniforms(),xi=Nt.uniforms;if(Lt.useProgram(oi.program)&&(Un=!0,Ze=!0,Ts=!0),$.id!==S&&(S=$.id,Ze=!0),Un||y!==P){Lt.buffers.depth.getReversed()?(st.copy(P.projectionMatrix),Ef(st),Cf(st),fe.setValue(B,"projectionMatrix",st)):fe.setValue(B,"projectionMatrix",P.projectionMatrix),fe.setValue(B,"viewMatrix",P.matrixWorldInverse);const Zi=fe.map.cameraPosition;Zi!==void 0&&Zi.setValue(B,Pt.setFromMatrixPosition(P.matrixWorld)),Bt.logarithmicDepthBuffer&&fe.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&fe.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,Ze=!0,Ts=!0)}if(H.isSkinnedMesh){fe.setOptional(B,H,"bindMatrix"),fe.setOptional(B,H,"bindMatrixInverse");const ei=H.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),fe.setValue(B,"boneTexture",ei.boneTexture,k))}H.isBatchedMesh&&(fe.setOptional(B,H,"batchingTexture"),fe.setValue(B,"batchingTexture",H._matricesTexture,k),fe.setOptional(B,H,"batchingIdTexture"),fe.setValue(B,"batchingIdTexture",H._indirectTexture,k),fe.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&fe.setValue(B,"batchingColorTexture",H._colorsTexture,k));const ws=Y.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&ft.update(H,Y,oi),(Ze||Nt.receiveShadow!==H.receiveShadow)&&(Nt.receiveShadow=H.receiveShadow,fe.setValue(B,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(xi.envMap.value=Dt,xi.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(xi.envMapIntensity.value=G.environmentIntensity),Ze&&(fe.setValue(B,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&Cu(xi,Ts),ht&&$.fog===!0&&mt.refreshFogUniforms(xi,ht),mt.refreshMaterialUniforms(xi,$,z,F,m.state.transmissionRenderTarget[P.id]),$r.upload(B,Yc(Nt),xi,k)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&($r.upload(B,Yc(Nt),xi,k),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&fe.setValue(B,"center",H.center),fe.setValue(B,"modelViewMatrix",H.modelViewMatrix),fe.setValue(B,"normalMatrix",H.normalMatrix),fe.setValue(B,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const ei=$.uniformsGroups;for(let Zi=0,Ki=ei.length;Zi<Ki;Zi++){const jc=ei[Zi];U.update(jc,oi),U.bind(jc,oi)}}return oi}function Cu(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function Ru(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,G,Y){Rt.get(P.texture).__webglTexture=G,Rt.get(P.depthTexture).__webglTexture=Y;const $=Rt.get(P);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,G){const Y=Rt.get(P);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,Y=0){C=P,b=G,T=Y;let $=!0,H=null,ht=!1,St=!1;if(P){const Dt=Rt.get(P);if(Dt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(B.FRAMEBUFFER,null),$=!1;else if(Dt.__webglFramebuffer===void 0)k.setupRenderTarget(P);else if(Dt.__hasExternalTextures)k.rebindTextures(P,Rt.get(P.texture).__webglTexture,Rt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const kt=P.depthTexture;if(Dt.__boundDepthTexture!==kt){if(kt!==null&&Rt.has(kt)&&(P.width!==kt.image.width||P.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(P)}}const Ht=P.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(St=!0);const Xt=Rt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[G])?H=Xt[G][Y]:H=Xt[G],ht=!0):P.samples>0&&k.useMultisampledRTT(P)===!1?H=Rt.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?H=Xt[Y]:H=Xt,E.copy(P.viewport),A.copy(P.scissor),L=P.scissorTest}else E.copy(at).multiplyScalar(z).floor(),A.copy(q).multiplyScalar(z).floor(),L=xt;if(Lt.bindFramebuffer(B.FRAMEBUFFER,H)&&$&&Lt.drawBuffers(P,H),Lt.viewport(E),Lt.scissor(A),Lt.setScissorTest(L),ht){const Dt=Rt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Dt.__webglTexture,Y)}else if(St){const Dt=Rt.get(P.texture),Ht=G||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.__webglTexture,Y||0,Ht)}S=-1},this.readRenderTargetPixels=function(P,G,Y,$,H,ht,St){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){Lt.bindFramebuffer(B.FRAMEBUFFER,It);try{const Dt=P.texture,Ht=Dt.format,Xt=Dt.type;if(!Bt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-$&&Y>=0&&Y<=P.height-H&&B.readPixels(G,Y,$,H,Mt.convert(Ht),Mt.convert(Xt),ht)}finally{const Dt=C!==null?Rt.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(P,G,Y,$,H,ht,St){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){const Dt=P.texture,Ht=Dt.format,Xt=Dt.type;if(!Bt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=P.width-$&&Y>=0&&Y<=P.height-H){Lt.bindFramebuffer(B.FRAMEBUFFER,It);const kt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,kt),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(G,Y,$,H,Mt.convert(Ht),Mt.convert(Xt),0);const te=C!==null?Rt.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,te);const he=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wf(B,he,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,kt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.deleteBuffer(kt),B.deleteSync(he),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,G=null,Y=0){P.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,P=arguments[1]);const $=Math.pow(2,-Y),H=Math.floor(P.image.width*$),ht=Math.floor(P.image.height*$),St=G!==null?G.x:0,It=G!==null?G.y:0;k.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,St,It,H,ht),Lt.unbindTexture()},this.copyTextureToTexture=function(P,G,Y=null,$=null,H=0){P.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,P=arguments[1],G=arguments[2],H=arguments[3]||0,Y=null);let ht,St,It,Dt,Ht,Xt,kt,te,he;const ue=P.isCompressedTexture?P.mipmaps[H]:P.image;Y!==null?(ht=Y.max.x-Y.min.x,St=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,Dt=Y.min.x,Ht=Y.min.y,Xt=Y.isBox3?Y.min.z:0):(ht=ue.width,St=ue.height,It=ue.depth||1,Dt=0,Ht=0,Xt=0),$!==null?(kt=$.x,te=$.y,he=$.z):(kt=0,te=0,he=0);const $e=Mt.convert(G.format),se=Mt.convert(G.type);let Nt;G.isData3DTexture?(k.setTexture3D(G,0),Nt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(k.setTexture2DArray(G,0),Nt=B.TEXTURE_2D_ARRAY):(k.setTexture2D(G,0),Nt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);const Ri=B.getParameter(B.UNPACK_ROW_LENGTH),re=B.getParameter(B.UNPACK_IMAGE_HEIGHT),oi=B.getParameter(B.UNPACK_SKIP_PIXELS),Un=B.getParameter(B.UNPACK_SKIP_ROWS),Ze=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Dt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ht),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xt);const Ts=P.isDataArrayTexture||P.isData3DTexture,fe=G.isDataArrayTexture||G.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const xi=Rt.get(P),ws=Rt.get(G),ei=Rt.get(xi.__renderTarget),Zi=Rt.get(ws.__renderTarget);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,ei.__webglFramebuffer),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let Ki=0;Ki<It;Ki++)Ts&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.get(P).__webglTexture,H,Xt+Ki),P.isDepthTexture?(fe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.get(G).__webglTexture,H,he+Ki),B.blitFramebuffer(Dt,Ht,ht,St,kt,te,ht,St,B.DEPTH_BUFFER_BIT,B.NEAREST)):fe?B.copyTexSubImage3D(Nt,H,kt,te,he+Ki,Dt,Ht,ht,St):B.copyTexSubImage2D(Nt,H,kt,te,he+Ki,Dt,Ht,ht,St);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else fe?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Nt,H,kt,te,he,ht,St,It,$e,se,ue.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,H,kt,te,he,ht,St,It,$e,ue.data):B.texSubImage3D(Nt,H,kt,te,he,ht,St,It,$e,se,ue):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,H,kt,te,ht,St,$e,se,ue.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,H,kt,te,ue.width,ue.height,$e,ue.data):B.texSubImage2D(B.TEXTURE_2D,H,kt,te,ht,St,$e,se,ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ri),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,re),B.pixelStorei(B.UNPACK_SKIP_PIXELS,oi),B.pixelStorei(B.UNPACK_SKIP_ROWS,Un),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze),H===0&&G.generateMipmaps&&B.generateMipmap(Nt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(P,G,Y=null,$=null,H=0){return P.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,P=arguments[2],G=arguments[3],H=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,G,Y,$,H)},this.initRenderTarget=function(P){Rt.get(P).__webglFramebuffer===void 0&&k.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?k.setTextureCube(P,0):P.isData3DTexture?k.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?k.setTexture2DArray(P,0):k.setTexture2D(P,0),Lt.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,Lt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Rc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(t),this.density=e}clone(){return new Rc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cd extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class U_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jo,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new I;class na{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new na(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rd extends $i{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Kn;const Ls=new I,Jn=new I,Qn=new I,ts=new gt,Is=new gt,Ad=new oe,wr=new I,Ds=new I,Er=new I,Xl=new gt,Va=new gt,Yl=new gt;class O_ extends we{constructor(t=new Rd){if(super(),this.isSprite=!0,this.type="Sprite",Kn===void 0){Kn=new ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new U_(e,5);Kn.setIndex([0,1,2,0,2,3]),Kn.setAttribute("position",new na(i,3,0,!1)),Kn.setAttribute("uv",new na(i,2,3,!1))}this.geometry=Kn,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jn.setFromMatrixScale(this.matrixWorld),Ad.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jn.multiplyScalar(-Qn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;Cr(wr.set(-.5,-.5,0),Qn,a,Jn,n,r),Cr(Ds.set(.5,-.5,0),Qn,a,Jn,n,r),Cr(Er.set(.5,.5,0),Qn,a,Jn,n,r),Xl.set(0,0),Va.set(1,0),Yl.set(1,1);let o=t.ray.intersectTriangle(wr,Ds,Er,!1,Ls);if(o===null&&(Cr(Ds.set(-.5,.5,0),Qn,a,Jn,n,r),Va.set(0,1),o=t.ray.intersectTriangle(wr,Er,Ds,!1,Ls),o===null))return;const c=t.ray.origin.distanceTo(Ls);c<t.near||c>t.far||e.push({distance:c,point:Ls.clone(),uv:Qe.getInterpolation(Ls,wr,Ds,Er,Xl,Va,Yl,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Cr(s,t,e,i,n,r){ts.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Is.x=r*ts.x-n*ts.y,Is.y=n*ts.x+r*ts.y):Is.copy(ts),s.copy(t),s.x+=Is.x,s.y+=Is.y,s.applyMatrix4(Ad)}class Pd extends Be{constructor(t=null,e=1,i=1,n,r,a,o,c,l=We,d=We,h,u){super(null,a,o,c,l,d,n,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ac extends $i{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const sa=new I,ra=new I,$l=new oe,ks=new bc,Rr=new tr,Wa=new I,jl=new I;class Ld extends we{constructor(t=new ie,e=new Ac){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)sa.fromBufferAttribute(e,n-1),ra.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(n),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;$l.copy(n).invert(),ks.copy(t.ray).applyMatrix4($l);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=l){const m=d.getX(_),M=d.getX(_+1),v=Ar(this,t,ks,c,m,M);v&&e.push(v)}if(this.isLineLoop){const _=d.getX(p-1),g=d.getX(f),m=Ar(this,t,ks,c,_,g);m&&e.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=l){const m=Ar(this,t,ks,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){const _=Ar(this,t,ks,c,p-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ar(s,t,e,i,n,r){const a=s.geometry.attributes.position;if(sa.fromBufferAttribute(a,n),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,Wa,jl)>i)return;Wa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Wa);if(!(c<t.near||c>t.far))return{distance:c,point:jl.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const ql=new I,Zl=new I;class F_ extends Ld{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)ql.fromBufferAttribute(e,n),Zl.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+ql.distanceTo(Zl);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jr extends $i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kl=new oe,ec=new bc,Pr=new tr,Lr=new I;class Xa extends we{constructor(t=new ie,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(n),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;Kl.copy(n).invert(),ec.copy(t.ray).applyMatrix4(Kl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=u,_=f;p<_;p++){const g=l.getX(p);Lr.fromBufferAttribute(h,g),Jl(Lr,g,c,n,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=u,_=f;p<_;p++)Lr.fromBufferAttribute(h,p),Jl(Lr,p,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Jl(s,t,e,i,n,r,a){const o=ec.distanceSqToPoint(s);if(o<e){const c=new I;ec.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ri extends Be{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(r-1);const d=i[n],u=i[n+1]-d,f=(a-d)/u;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),c=e||(a.isVector2?new gt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new I,n=[],r=[],a=[],o=new I,c=new oe;for(let f=0;f<=t;f++){const p=f/t;n[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const d=Math.abs(n[0].x),h=Math.abs(n[0].y),u=Math.abs(n[0].z);d<=l&&(l=d,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Ne(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Id extends ji{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new gt){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class z_ extends Id{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let s=0,t=0,e=0,i=0;function n(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,h){let u=(a-r)/l-(o-r)/(l+d)+(o-a)/d,f=(o-a)/d-(c-a)/(d+h)+(c-o)/h;u*=d,f*=d,n(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const Ir=new I,Ya=new Pc,$a=new Pc,ja=new Pc;class di extends ji{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=n[(o-1)%r]:(Ir.subVectors(n[0],n[1]).add(n[0]),l=Ir);const h=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?d=n[(o+2)%r]:(Ir.subVectors(n[r-1],n[r-2]).add(n[r-1]),d=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ya.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,p,_,g),$a.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,p,_,g),ja.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,p,_,g)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),$a.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),ja.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return i.set(Ya.calc(c),$a.calc(c),ja.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ql(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,c=s*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*s+e}function B_(s,t){const e=1-s;return e*e*t}function G_(s,t){return 2*(1-s)*s*t}function H_(s,t){return s*s*t}function Ws(s,t,e,i){return B_(s,t)+G_(s,e)+H_(s,i)}function V_(s,t){const e=1-s;return e*e*e*t}function W_(s,t){const e=1-s;return 3*e*e*s*t}function X_(s,t){return 3*(1-s)*s*s*t}function Y_(s,t){return s*s*s*t}function Xs(s,t,e,i,n){return V_(s,t)+W_(s,e)+X_(s,i)+Y_(s,n)}class $_ extends ji{constructor(t=new gt,e=new gt,i=new gt,n=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new gt){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xs(t,n.x,r.x,a.x,o.x),Xs(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class j_ extends ji{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xs(t,n.x,r.x,a.x,o.x),Xs(t,n.y,r.y,a.y,o.y),Xs(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class q_ extends ji{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Z_ extends ji{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class K_ extends ji{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ws(t,n.x,r.x,a.x),Ws(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends ji{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ws(t,n.x,r.x,a.x),Ws(t,n.y,r.y,a.y),Ws(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class J_ extends ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],d=n[a>n.length-2?n.length-1:a+1],h=n[a>n.length-3?n.length-1:a+2];return i.set(Ql(o,c.x,l.x,d.x,h.x),Ql(o,c.y,l.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new gt().fromArray(n))}return this}}var Q_=Object.freeze({__proto__:null,ArcCurve:z_,CatmullRomCurve3:di,CubicBezierCurve:$_,CubicBezierCurve3:j_,EllipseCurve:Id,LineCurve:q_,LineCurve3:Z_,QuadraticBezierCurve:K_,QuadraticBezierCurve3:Dd,SplineCurve:J_});class Lc extends ie{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new I,d=new gt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qe extends ie{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;n=Math.floor(n),r=Math.floor(r);const d=[],h=[],u=[],f=[];let p=0;const _=[],g=i/2;let m=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function M(){const x=new I,w=new I;let b=0;const T=(e-t)/i;for(let C=0;C<=r;C++){const S=[],y=C/r,E=y*(e-t)+t;for(let A=0;A<=n;A++){const L=A/n,D=L*c+o,N=Math.sin(D),O=Math.cos(D);w.x=E*N,w.y=-y*i+g,w.z=E*O,h.push(w.x,w.y,w.z),x.set(N,T,O).normalize(),u.push(x.x,x.y,x.z),f.push(L,1-y),S.push(p++)}_.push(S)}for(let C=0;C<n;C++)for(let S=0;S<r;S++){const y=_[S][C],E=_[S+1][C],A=_[S+1][C+1],L=_[S][C+1];(t>0||S!==0)&&(d.push(y,E,L),b+=3),(e>0||S!==r-1)&&(d.push(E,A,L),b+=3)}l.addGroup(m,b,0),m+=b}function v(x){const w=p,b=new gt,T=new I;let C=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let A=1;A<=n;A++)h.push(0,g*y,0),u.push(0,y,0),f.push(.5,.5),p++;const E=p;for(let A=0;A<=n;A++){const D=A/n*c+o,N=Math.cos(D),O=Math.sin(D);T.x=S*O,T.y=g*y,T.z=S*N,h.push(T.x,T.y,T.z),u.push(0,y,0),b.x=N*.5+.5,b.y=O*.5*y+.5,f.push(b.x,b.y),p++}for(let A=0;A<n;A++){const L=w+A,D=E+A;x===!0?d.push(D,D+1,L):d.push(D+1,D,L),C+=3}l.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bi extends qe{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new bi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class er extends ie{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),l(i),d(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new I,x=new I,w=new I;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],x),f(e[b+2],w),c(v,x,w,M)}function c(M,v,x,w){const b=w+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const S=M.clone().lerp(x,C/b),y=v.clone().lerp(x,C/b),E=b-C;for(let A=0;A<=E;A++)A===0&&C===b?T[C][A]=S:T[C][A]=S.clone().lerp(y,A/E)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const y=Math.floor(S/2);S%2===0?(u(T[C][y+1]),u(T[C+1][y]),u(T[C][y])):(u(T[C][y+1]),u(T[C+1][y+1]),u(T[C+1][y]))}}function l(M){const v=new I;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function d(){const M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=g(M)/2/Math.PI+.5,w=m(M)/Math.PI+.5;a.push(x,1-w)}p(),h()}function h(){for(let M=0;M<a.length;M+=6){const v=a[M+0],x=a[M+2],w=a[M+4],b=Math.max(v,x,w),T=Math.min(v,x,w);b>.9&&T<.1&&(v<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,v){const x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function p(){const M=new I,v=new I,x=new I,w=new I,b=new gt,T=new gt,C=new gt;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),b.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),w.copy(M).add(v).add(x).divideScalar(3);const E=g(w);_(b,y+0,M,E),_(T,y+2,v,E),_(C,y+4,x,E)}}function _(M,v,x,w){w<0&&M.x===1&&(a[v]=M.x-1),x.x===0&&x.z===0&&(a[v]=w/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.vertices,t.indices,t.radius,t.details)}}class vs extends er{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vs(t.radius,t.detail)}}const Dr=new I,kr=new I,qa=new I,Nr=new Qe;class tv extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const n=Math.pow(10,4),r=Math.cos(hs*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],d=["a","b","c"],h=new Array(3),u={},f=[];for(let p=0;p<c;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:_,b:g,c:m}=Nr;if(_.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),Nr.getNormal(qa),h[0]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,h[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,h[2]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){const v=(M+1)%3,x=h[M],w=h[v],b=Nr[d[M]],T=Nr[d[v]],C=`${x}_${w}`,S=`${w}_${x}`;S in u&&u[S]?(qa.dot(u[S].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(T.x,T.y,T.z)),u[S]=null):C in u||(u[C]={index0:l[M],index1:l[v],normal:qa.clone()})}}for(const p in u)if(u[p]){const{index0:_,index1:g}=u[p];Dr.fromBufferAttribute(o,_),kr.fromBufferAttribute(o,g),f.push(Dr.x,Dr.y,Dr.z),f.push(kr.x,kr.y,kr.z)}this.setAttribute("position",new Vt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class xs extends er{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xs(t.radius,t.detail)}}class Ic extends er{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ic(t.radius,t.detail)}}class Ks extends ie{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],c=[],l=[],d=[];let h=t;const u=(e-t)/n,f=new I,p=new gt;for(let _=0;_<=n;_++){for(let g=0;g<=i;g++){const m=r+g/i*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,d.push(p.x,p.y)}h+=u}for(let _=0;_<n;_++){const g=_*(i+1);for(let m=0;m<i;m++){const M=m+g,v=M,x=M+i+1,w=M+i+2,b=M+1;o.push(v,x,b),o.push(x,w,b)}}this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xi extends ie{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const d=[],h=new I,u=new I,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){const M=[],v=m/i;let x=0;m===0&&a===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const b=w/e;h.x=-t*Math.cos(n+b*r)*Math.sin(a+v*o),h.y=t*Math.cos(a+v*o),h.z=t*Math.sin(n+b*r)*Math.sin(a+v*o),p.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),g.push(b+x,1-v),M.push(l++)}d.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const v=d[m][M+1],x=d[m][M],w=d[m+1][M],b=d[m+1][M+1];(m!==0||a>0)&&f.push(v,x,b),(m!==i-1||c<Math.PI)&&f.push(x,w,b)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dc extends ie{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],c=[],l=[],d=new I,h=new I,u=new I;for(let f=0;f<=i;f++)for(let p=0;p<=n;p++){const _=p/n*r,g=f/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(p/n),l.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=n;p++){const _=(n+1)*f+p-1,g=(n+1)*(f-1)+p-1,m=(n+1)*(f-1)+p,M=(n+1)*f+p;a.push(_,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ui extends ie{constructor(t=new Dd(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new I,c=new I,l=new gt;let d=new I;const h=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),M(),m()}function g(v){d=t.getPointAt(v/e,d);const x=a.normals[v],w=a.binormals[v];for(let b=0;b<=n;b++){const T=b/n*Math.PI*2,C=Math.sin(T),S=-Math.cos(T);c.x=S*x.x+C*w.x,c.y=S*x.y+C*w.y,c.z=S*x.z+C*w.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=d.x+i*c.x,o.y=d.y+i*c.y,o.z=d.z+i*c.z,h.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=n;x++){const w=(n+1)*(v-1)+(x-1),b=(n+1)*v+(x-1),T=(n+1)*v+x,C=(n+1)*(v-1)+x;p.push(w,b,C),p.push(b,T,C)}}function M(){for(let v=0;v<=e;v++)for(let x=0;x<=n;x++)l.x=v/e,l.y=x/n,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ui(new Q_[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ev extends de{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class vt extends $i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class iv extends $i{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class kd extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nv extends kd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Za=new oe,th=new I,eh=new I;class sv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class rv extends sv{constructor(){super(new wc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class av extends kd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new rv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ov{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ih(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ih();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ih(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);const Ys={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class In{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cv=new wc(-1,1,1,-1,0,1);class lv extends ie{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const hv=new lv;class ua{constructor(t){this._mesh=new Q(hv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Nd extends In{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Si.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ua(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class nh extends In{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class dv extends In{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class uv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new gt);this._width=i.width,this._height=i.height,e=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_i}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nd(Ys),this.copyPass.material.blending=Ie,this.clock=new ov}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}nh!==void 0&&(a instanceof nh?i=!0:a instanceof dv&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class fv extends In{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const Ur={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new gt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new oe},cameraProjectionMatrixInverse:{value:new oe},cameraWorldMatrix:{value:new oe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Or={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ka={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function pv(s=5){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=mv(t),i=e.length,n=new Uint8Array(i*4);for(let a=0;a<i;++a){const o=e[a],c=2*Math.PI*o/i,l=new I(Math.cos(c),Math.sin(c),0).normalize();n[a*4]=(l.x*.5+.5)*255,n[a*4+1]=(l.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}const r=new Pd(n,t,t);return r.wrapS=ke,r.wrapT=ke,r.needsUpdate=!0,r}function mv(s){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,i=Array(e).fill(0);let n=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(n===-1&&r===t?(r=t-2,n=0):(r===t&&(r=0),n<0&&(n=t-1)),i[n*t+r]!==0){r-=2,n++;continue}else i[n*t+r]=a++;r++,n--}return i}const Fr={defines:{SAMPLES:16,SAMPLE_VECTORS:Ud(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new gt},cameraProjectionMatrixInverse:{value:new oe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Ud(s,t,e){const i=gv(s,t,e);let n="vec3[SAMPLES](";for(let r=0;r<s;r++){const a=i[r];n+=`vec3(${a.x}, ${a.y}, ${a.z})${r<s-1?",":")"}`}return n}function gv(s,t,e){const i=[];for(let n=0;n<s;n++){const r=2*Math.PI*t*n/s,a=Math.pow(n/(s-1),e);i.push(new I(Math.cos(r),Math.sin(r),a))}return i}class _v{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}dot4(t,e,i,n,r){return t[0]*e+t[1]*i+t[2]*n+t[3]*r}noise(t,e){let i,n,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,c=Math.floor(t+o),l=Math.floor(e+o),d=(3-Math.sqrt(3))/6,h=(c+l)*d,u=c-h,f=l-h,p=t-u,_=e-f;let g,m;p>_?(g=1,m=0):(g=0,m=1);const M=p-g+d,v=_-m+d,x=p-1+2*d,w=_-1+2*d,b=c&255,T=l&255,C=this.perm[b+this.perm[T]]%12,S=this.perm[b+g+this.perm[T+m]]%12,y=this.perm[b+1+this.perm[T+1]]%12;let E=.5-p*p-_*_;E<0?i=0:(E*=E,i=E*E*this.dot(this.grad3[C],p,_));let A=.5-M*M-v*v;A<0?n=0:(A*=A,n=A*A*this.dot(this.grad3[S],M,v));let L=.5-x*x-w*w;return L<0?r=0:(L*=L,r=L*L*this.dot(this.grad3[y],x,w)),70*(i+n+r)}noise3d(t,e,i){let n,r,a,o;const l=(t+e+i)*.3333333333333333,d=Math.floor(t+l),h=Math.floor(e+l),u=Math.floor(i+l),f=1/6,p=(d+h+u)*f,_=d-p,g=h-p,m=u-p,M=t-_,v=e-g,x=i-m;let w,b,T,C,S,y;M>=v?v>=x?(w=1,b=0,T=0,C=1,S=1,y=0):M>=x?(w=1,b=0,T=0,C=1,S=0,y=1):(w=0,b=0,T=1,C=1,S=0,y=1):v<x?(w=0,b=0,T=1,C=0,S=1,y=1):M<x?(w=0,b=1,T=0,C=0,S=1,y=1):(w=0,b=1,T=0,C=1,S=1,y=0);const E=M-w+f,A=v-b+f,L=x-T+f,D=M-C+2*f,N=v-S+2*f,O=x-y+2*f,F=M-1+3*f,z=v-1+3*f,j=x-1+3*f,nt=d&255,at=h&255,q=u&255,xt=this.perm[nt+this.perm[at+this.perm[q]]]%12,V=this.perm[nt+w+this.perm[at+b+this.perm[q+T]]]%12,et=this.perm[nt+C+this.perm[at+S+this.perm[q+y]]]%12,ut=this.perm[nt+1+this.perm[at+1+this.perm[q+1]]]%12;let st=.6-M*M-v*v-x*x;st<0?n=0:(st*=st,n=st*st*this.dot3(this.grad3[xt],M,v,x));let Et=.6-E*E-A*A-L*L;Et<0?r=0:(Et*=Et,r=Et*Et*this.dot3(this.grad3[V],E,A,L));let Pt=.6-D*D-N*N-O*O;Pt<0?a=0:(Pt*=Pt,a=Pt*Pt*this.dot3(this.grad3[et],D,N,O));let Ot=.6-F*F-z*z-j*j;return Ot<0?o=0:(Ot*=Ot,o=Ot*Ot*this.dot3(this.grad3[ut],F,z,j)),32*(n+r+a+o)}noise4d(t,e,i,n){const r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let d,h,u,f,p;const _=(t+e+i+n)*c,g=Math.floor(t+_),m=Math.floor(e+_),M=Math.floor(i+_),v=Math.floor(n+_),x=(g+m+M+v)*l,w=g-x,b=m-x,T=M-x,C=v-x,S=t-w,y=e-b,E=i-T,A=n-C,L=S>y?32:0,D=S>E?16:0,N=y>E?8:0,O=S>A?4:0,F=y>A?2:0,z=E>A?1:0,j=L+D+N+O+F+z,nt=a[j][0]>=3?1:0,at=a[j][1]>=3?1:0,q=a[j][2]>=3?1:0,xt=a[j][3]>=3?1:0,V=a[j][0]>=2?1:0,et=a[j][1]>=2?1:0,ut=a[j][2]>=2?1:0,st=a[j][3]>=2?1:0,Et=a[j][0]>=1?1:0,Pt=a[j][1]>=1?1:0,Ot=a[j][2]>=1?1:0,Qt=a[j][3]>=1?1:0,Ft=S-nt+l,ee=y-at+l,B=E-q+l,pe=A-xt+l,zt=S-V+2*l,Bt=y-et+2*l,Lt=E-ut+2*l,Kt=A-st+2*l,Rt=S-Et+3*l,k=y-Pt+3*l,R=E-Ot+3*l,X=A-Qt+3*l,K=S-1+4*l,it=y-1+4*l,Z=E-1+4*l,wt=A-1+4*l,mt=g&255,yt=m&255,Wt=M&255,rt=v&255,bt=o[mt+o[yt+o[Wt+o[rt]]]]%32,pt=o[mt+nt+o[yt+at+o[Wt+q+o[rt+xt]]]]%32,ft=o[mt+V+o[yt+et+o[Wt+ut+o[rt+st]]]]%32,ot=o[mt+Et+o[yt+Pt+o[Wt+Ot+o[rt+Qt]]]]%32,Tt=o[mt+1+o[yt+1+o[Wt+1+o[rt+1]]]]%32;let Mt=.6-S*S-y*y-E*E-A*A;Mt<0?d=0:(Mt*=Mt,d=Mt*Mt*this.dot4(r[bt],S,y,E,A));let Ct=.6-Ft*Ft-ee*ee-B*B-pe*pe;Ct<0?h=0:(Ct*=Ct,h=Ct*Ct*this.dot4(r[pt],Ft,ee,B,pe));let U=.6-zt*zt-Bt*Bt-Lt*Lt-Kt*Kt;U<0?u=0:(U*=U,u=U*U*this.dot4(r[ft],zt,Bt,Lt,Kt));let tt=.6-Rt*Rt-k*k-R*R-X*X;tt<0?f=0:(tt*=tt,f=tt*tt*this.dot4(r[ot],Rt,k,R,X));let W=.6-K*K-it*it-Z*Z-wt*wt;return W<0?p=0:(W*=W,p=W*W*this.dot4(r[Tt],K,it,Z,wt)),27*(d+h+u+f+p)}}class pi extends In{constructor(t,e,i,n,r,a,o){super(),this.width=i!==void 0?i:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=pv(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new ti(this.width,this.height,{type:_i}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new de({defines:Object.assign({},Ur.defines),uniforms:Si.clone(Ur.uniforms),vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,blending:Ie,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new iv,this.normalMaterial.blending=Ie,this.pdMaterial=new de({defines:Object.assign({},Fr.defines),uniforms:Si.clone(Fr.uniforms),vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new de({defines:Object.assign({},Or.defines),uniforms:Si.clone(Or.uniforms),vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,blending:Ie}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new de({uniforms:Si.clone(Ys.uniforms),vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:mo,blendDst:zs,blendEquation:mi,blendSrcAlpha:po,blendDstAlpha:zs,blendEquationAlpha:mi}),this.blendMaterial=new de({uniforms:Si.clone(Ka.uniforms),vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Yh,blendSrc:mo,blendDst:zs,blendEquation:mi,blendSrcAlpha:po,blendDstAlpha:zs,blendEquationAlpha:mi}),this.fsQuad=new ua(null),this.originalClearColor=new dt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Cc,this.depthTexture.format=Pn,this.depthTexture.type=An,this.normalRenderTarget=new ti(this.width,this.height,{minFilter:We,magFilter:We,type:_i,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ud(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case pi.OUTPUT.Off:break;case pi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case pi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case pi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case pi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case pi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case pi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,n,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,i,n,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,r=e.clearAlpha||r,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){const n=e.get(i);i.visible=n}),e.clear()}generateNoise(t=64){const e=new _v,i=t*t*4,n=new Uint8Array(i);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const c=a,l=o;n[(a*t+o)*4]=(e.noise(c,l)*.5+.5)*255,n[(a*t+o)*4+1]=(e.noise(c+t,l)*.5+.5)*255,n[(a*t+o)*4+2]=(e.noise(c,l+t)*.5+.5)*255,n[(a*t+o)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}const r=new Pd(n,t,t,si,Ei);return r.wrapS=ke,r.wrapT=ke,r.needsUpdate=!0,r}}pi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const vv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ms extends In{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(r,a,{type:_i}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ti(r,a,{type:_i});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new ti(r,a,{type:_i});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=vv;this.highPassUniforms=Si.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new gt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Ys;this.copyUniforms=Si.clone(d.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new dt,this.oldClearAlpha=1,this.basic=new De,this.fsQuad=new ua(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new gt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ms.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ms.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new de({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ms.BlurDirectionX=new gt(1,0);Ms.BlurDirectionY=new gt(0,1);const xv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Mv extends In{constructor(){super();const t=xv;this.uniforms=Si.clone(t.uniforms),this.material=new ev({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ua(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ns=new I,sh=new I,Ja=new I,rh=new I,ah=new Yi,Qa=new dt,oh=new dt,yv=new I(0,1,0),ch=new dt(13492983);function rn(s,t,e){return s<t?t:s>e?e:s}function lh(s,t,e){const i=rn((e-s)/(t-s),0,1);return i*i*(3-2*i)}function Sv(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const bv={uniforms:{tDiffuse:{value:null},uSunScreen:{value:new gt(.5,.72)},uSunColor:{value:new dt(16770749)},uIntensity:{value:.28},uTime:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreen;
    uniform vec3 uSunColor;
    uniform float uIntensity;
    uniform float uTime;

    varying vec2 vUv;

    #define NUM_SAMPLES 9

    // Interleaved gradient noise (static spatially -> zero banding, zero flicker)
    float interleavedGradientNoise(vec2 px) {
      return fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715))));
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);

      if (uIntensity <= 0.0005 || uSunScreen.y < -0.32) {
        gl_FragColor = base;
        return;
      }

      // Early-exit on very dark ground / void pixels
      float baseLuma = dot(base.rgb, vec3(0.2126, 0.7152, 0.0722));
      if (baseLuma < 0.025) {
        gl_FragColor = base;
        return;
      }

      vec2 toSun = uSunScreen - vUv;
      float sunDist = length(toSun * vec2(1.12, 1.0));
      float radialFalloff = smoothstep(1.38, 0.04, sunDist);

      if (radialFalloff <= 0.001) {
        gl_FragColor = base;
        return;
      }

      // Cap ray span slightly for crisp dramatic streaks without edge smear
      float rayLen = length(toSun);
      vec2 stepVec = (rayLen > 0.0001)
        ? (toSun / rayLen) * (min(rayLen, 0.88) / float(NUM_SAMPLES))
        : vec2(0.0);

      float dither = interleavedGradientNoise(gl_FragCoord.xy) - 0.5;
      vec2 sampleUv = vUv + stepVec * (dither * 1.25);

      float illuminationDecay = 1.0;
      float decay = 0.86;
      float weightSum = 0.0;
      vec3 acc = vec3(0.0);

      for (int i = 0; i < NUM_SAMPLES; i++) {
        sampleUv += stepVec;

        float inBounds =
          step(0.0, sampleUv.x) * step(sampleUv.x, 1.0) *
          step(0.0, sampleUv.y) * step(sampleUv.y, 1.0);

        vec2 clampedUv = clamp(sampleUv, vec2(0.002), vec2(0.998));
        vec3 col = texture2D(tDiffuse, clampedUv).rgb;

        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        // Clean sky-only threshold so snowy ground never washes out
        float skyMask = smoothstep(0.66, 0.98, luma);

        float w = illuminationDecay * inBounds;
        acc += mix(col, uSunColor, 0.58) * (skyMask * w);
        weightSum += w;
        illuminationDecay *= decay;
      }

      acc /= max(weightSum, 1.0);

      // Delicate slow angular shimmer across ridge-occluded shafts
      float angle = atan(toSun.y, toSun.x);
      float shimmer = 0.92 + 0.08 * sin(angle * 9.0 + uTime * 0.34) * cos(angle * 5.0 - uTime * 0.21);

      vec3 rays = acc * (uIntensity * radialFalloff * shimmer * 1.65);

      // Soft highlight clamp so whites & snow stay crisp and high-contrast
      rays = min(rays, vec3(0.36));
      float headroom = 1.0 - smoothstep(0.72, 1.38, baseLuma) * 0.55;

      gl_FragColor = vec4(base.rgb + rays * headroom, base.a);
    }
  `};function Tv(){const s=new Nd(bv);return s.renderToScreen=!1,s}function wv(s,t,e,i,n,r){if(!s||!s.uniforms)return;const a=s.uniforms;if(a.uTime.value=typeof r=="number"?r:0,!t||!e||!n||n<=5e-4){a.uIntensity.value=0;return}if(Ns.copy(e),Ns.lengthSq()<1e-6){a.uIntensity.value=0;return}Ns.normalize(),t.getWorldDirection(rh);const o=rh.dot(Ns);if(o<=.02){a.uIntensity.value=0;return}const c=lh(.02,.38,o);sh.copy(t.position).addScaledVector(Ns,600),Ja.copy(sh).project(t);const l=Ja.x*.5+.5,d=Ja.y*.5+.5,h=Math.max(0,Math.abs(l-.5)-.46),u=Math.max(0,Math.abs(d-.5)-.46),f=Math.hypot(h,u),p=1-lh(0,.58,f);a.uSunScreen.value.set(rn(l,-.35,1.35),rn(d,-.35,1.35)),i!=null&&(i.isColor?a.uSunColor.value.copy(i):a.uSunColor.value.set(i));const _=rn(n,0,.38)*c*p;a.uIntensity.value=_}const Ev=`
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vCamDist;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec3 toCam = cameraPosition - worldPos.xyz;
    vCamDist = length(toCam);
    vViewDir = toCam / max(vCamDist, 0.001);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Cv=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uPhase;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vCamDist;

  void main() {
    // Soft Fresnel edge fade eliminates all hard cone silhouettes
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float edgeFade = pow(ndv, 1.9);

    // Silky vertical fade top and bottom
    float vFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.56, vUv.y);

    // Gentle internal streak modulation for atmospheric dust feel
    float streakA = 0.78 + 0.22 * sin(vUv.x * 18.84955 + uPhase * 2.1);
    float streakB = 0.85 + 0.15 * sin(vUv.y * 7.5 - uTime * 0.42 + uPhase * 3.7);
    float dustPulse = 0.90 + 0.10 * sin(uTime * 0.6 + uPhase * 6.2831);

    // Never clip harshly near camera; melt gently into distant fog
    float nearFade = smoothstep(18.0, 56.0, vCamDist);
    float farFade = 1.0 - smoothstep(260.0, 460.0, vCamDist);

    float alpha = edgeFade * vFade * streakA * streakB * dustPulse * nearFade * farFade * uOpacity;
    if (alpha <= 0.001) discard;

    gl_FragColor = vec4(uColor * alpha, alpha);
  }
`,Rv=`
  varying vec2 vUv;
  varying float vCamDist;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vCamDist = length(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Av=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uPhase;

  varying vec2 vUv;
  varying float vCamDist;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    v += amp * valueNoise(p);
    p = p * 2.03 + vec2(17.1, 31.7);
    amp *= 0.5;
    v += amp * valueNoise(p);
    p = p * 2.05 + vec2(9.2, 13.4);
    amp *= 0.5;
    v += amp * valueNoise(p);
    return v;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float radial = smoothstep(0.50, 0.14, length(centered));
    if (radial <= 0.001) discard;

    vec2 drift = vec2(uTime * 0.032 + uPhase * 5.0, -uTime * 0.018 + uPhase * 3.1);
    float n = fbm3(vUv * 3.6 + drift);
    float wisps = smoothstep(0.28, 0.82, n);

    float nearFade = smoothstep(20.0, 62.0, vCamDist);
    float farFade = 1.0 - smoothstep(260.0, 500.0, vCamDist);

    float alpha = radial * wisps * nearFade * farFade * uOpacity;
    if (alpha <= 0.001) discard;

    gl_FragColor = vec4(uColor, alpha);
  }
`,Pv=7,Lv=5,hh=.17;class Iv{constructor(t){this.scene=t,this.group=new Yt,this.group.name="VolumetricAtmosphere",this.shaftGroup=new Yt,this.shaftGroup.name="VolumetricSunShafts",this.mistGroup=new Yt,this.mistGroup.name="AlpineMistLayers",this.group.add(this.shaftGroup),this.group.add(this.mistGroup),this.scene.add(this.group),this._enabled=!0,this._time=0,this._hasMoodSnap=!1,this._initializedPool=!1,this._lastPlayerZ=0,this._rng=Sv(20261223),this._curSunDir=new I(.46,.36,-.81).normalize(),this._targetSunDir=this._curSunDir.clone(),this._curShaftColor=new dt(16770749),this._targetShaftColor=this._curShaftColor.clone(),this._curMistColor=new dt(13492983),this._targetMistColor=this._curMistColor.clone(),this._curIntensity=1,this._targetIntensity=1,this._shaftGeo=new qe(.28,1,1,14,1,!0),this._mistGeo=new Wi(1,1,1,1),this._shafts=[],this._mists=[],this._buildShaftPool(),this._buildMistPool(),this._updateShaftOrientations()}_buildShaftPool(){for(let t=0;t<Pv;t++){const e=new de({uniforms:{uColor:{value:this._curShaftColor.clone()},uOpacity:{value:.065},uTime:{value:0},uPhase:{value:this._rng()*Math.PI*2}},vertexShader:Ev,fragmentShader:Cv,transparent:!0,depthWrite:!1,blending:fs,side:xe}),i=new Q(this._shaftGeo,e);i.frustumCulled=!1,i.renderOrder=8;const n=.052+this._rng()*.036,r=11+this._rng()*14,a=115+this._rng()*75;i.scale.set(r,a,r),this.shaftGroup.add(i),this._shafts.push({mesh:i,mat:e,baseOpacity:n,radius:r,length:a,relYOffset:16+this._rng()*24,fadeIn:1,driftPhase:this._rng()*Math.PI*2})}}_buildMistPool(){for(let t=0;t<Lv;t++){const e=new de({uniforms:{uColor:{value:this._curMistColor.clone()},uOpacity:{value:.14},uTime:{value:0},uPhase:{value:this._rng()}},vertexShader:Rv,fragmentShader:Av,transparent:!0,depthWrite:!1,blending:on,side:xe}),i=new Q(this._mistGeo,e);i.frustumCulled=!1,i.renderOrder=7;const n=95+this._rng()*75,r=65+this._rng()*55;i.scale.set(n,r,1);const a=t%3,o=a===2?.14+this._rng()*.06:.1+this._rng()*.06;this.mistGroup.add(i),this._mists.push({mesh:i,mat:e,lane:a,baseOpacity:o,driftSpeed:(.8+this._rng()*1.4)*(this._rng()<.5?-1:1),baseX:0,relYOffset:a===2?-(10+this._rng()*14):-(1.5+this._rng()*6.5),fadeIn:1,tiltZ:(this._rng()-.5)*.08,phase:this._rng()*Math.PI*2})}}_placeShaft(t,e,i,n,r,a){const o=this._rng,c=e.z-(i+o()*(n-i)),l=c-e.z,d=r%2===0?-1:1,h=e.x+d*(16+o()*56),u=e.y+l*hh+t.relYOffset;t.mesh.position.set(h,u,c),t.radius=11+o()*14,t.length=115+o()*75,t.mesh.scale.set(t.radius,t.length,t.radius),t.fadeIn=a?1:0}_placeMist(t,e,i,n,r){const a=this._rng,o=e.z-(i+a()*(n-i)),c=o-e.z;let l;t.lane===0?l=-(26+a()*54):t.lane===1?l=26+a()*54:l=(a()-.5)*44,t.baseX=e.x+l;const d=e.y+c*hh+t.relYOffset;t.mesh.position.set(t.baseX,d,o),t.mesh.rotation.set(-Math.PI/2+.14,0,t.tiltZ),t.fadeIn=r?1:0}_seedPoolAround(t){for(let e=0;e<this._shafts.length;e++){const i=20+e/this._shafts.length*340,n=i+42;this._placeShaft(this._shafts[e],t,i,n,e,!0)}for(let e=0;e<this._mists.length;e++){const i=18+e/this._mists.length*360,n=i+52;this._placeMist(this._mists[e],t,i,n,!0)}this._initializedPool=!0,this._lastPlayerZ=t.z}_updateShaftOrientations(){ah.setFromUnitVectors(yv,this._curSunDir);for(let t=0;t<this._shafts.length;t++)this._shafts[t].mesh.quaternion.copy(ah)}setGraphicsMode(t){this._enabled=t!=="classic",this.group.visible=this._enabled}setMood({sunDir:t,sunColor:e,fogColor:i,intensity:n=1}={}){t&&t.lengthSq&&t.lengthSq()>1e-6&&this._targetSunDir.copy(t).normalize(),e!=null&&(e.isColor?this._targetShaftColor.copy(e):this._targetShaftColor.set(e)),i!=null?(i.isColor?Qa.copy(i):Qa.set(i),this._targetMistColor.copy(ch).lerp(Qa,.62).lerp(this._targetShaftColor,.14)):this._targetMistColor.copy(ch).lerp(this._targetShaftColor,.16),this._targetIntensity=rn(typeof n=="number"?n:1,0,1.5),this._hasMoodSnap||(this._curSunDir.copy(this._targetSunDir),this._curShaftColor.copy(this._targetShaftColor),this._curMistColor.copy(this._targetMistColor),this._curIntensity=this._targetIntensity,this._updateShaftOrientations(),this._hasMoodSnap=!0)}update(t,e){if(!this._enabled||!t)return;const i=rn(typeof e=="number"&&e>0?e:.016,0,.05);this._time+=i,(!this._initializedPool||Math.abs(t.z-this._lastPlayerZ)>120)&&this._seedPoolAround(t),this._lastPlayerZ=t.z;const n=1-Math.exp(-i*2.2);this._curSunDir.lerp(this._targetSunDir,n).normalize(),this._curShaftColor.lerp(this._targetShaftColor,n),this._curMistColor.lerp(this._targetMistColor,n),this._curIntensity+=(this._targetIntensity-this._curIntensity)*n,this._updateShaftOrientations();const r=rn(this._curIntensity,0,1.5),a=rn(.35+this._curIntensity*.65,.25,1.25);for(let o=0;o<this._shafts.length;o++){const c=this._shafts[o];c.mesh.position.z>t.z+36&&this._placeShaft(c,t,290,410,o,!1),c.fadeIn<1&&(c.fadeIn=Math.min(1,c.fadeIn+i*.72)),c.mat.uniforms.uColor.value.copy(this._curShaftColor),c.mat.uniforms.uOpacity.value=c.baseOpacity*r*c.fadeIn,c.mat.uniforms.uTime.value=this._time}oh.copy(this._curMistColor);for(let o=0;o<this._mists.length;o++){const c=this._mists[o];c.mesh.position.z>t.z+44&&this._placeMist(c,t,300,430,!1),c.fadeIn<1&&(c.fadeIn=Math.min(1,c.fadeIn+i*.65)),c.mesh.position.x=c.baseX+Math.sin(this._time*.14+c.phase)*9*Math.sign(c.driftSpeed),c.mat.uniforms.uColor.value.copy(oh),c.mat.uniforms.uOpacity.value=c.baseOpacity*a*c.fadeIn,c.mat.uniforms.uTime.value=this._time}}dispose(){for(let t=0;t<this._shafts.length;t++)this._shafts[t].mat.dispose();this._shafts.length=0;for(let t=0;t<this._mists.length;t++)this._mists[t].mat.dispose();this._mists.length=0,this._shaftGeo&&(this._shaftGeo.dispose(),this._shaftGeo=null),this._mistGeo&&(this._mistGeo.dispose(),this._mistGeo=null),this.group&&this.group.parent&&this.group.parent.remove(this.group)}}const ae={SLOPE_GRADE:.215,CANYON_HALF_WIDTH:70,CHUNK_LENGTH:140,CHUNKS_AHEAD:6,CHUNKS_BEHIND:1,GRAVITY:33.5,UPS_SCALE:20},ge={glacier:{id:"glacier",name:"GLACIER PEAK",tier:"TIER 1 · FLOW",icon:"🏔️",accent:"#38e8ff",desc:"Sunlit alpine valley with wide cyan surf wedges, twin half-pipes & pine freeride.",slopeGrade:.215,valleyAmp1:24,valleyAmp2:16,rollerScale:1,treeDensity:4,obstacleTheme:"alpine",sky:{top:1461388,mid:8045035,horizon:16769474,bg:8963050,fog:10408176,fogDensity:.0022},lights:{hemiSky:14414079,hemiGround:6061219,hemiInt:.95,sun:16773596,sunInt:1.85},terrainColors:{bright:16054783,shadow:13492983,track:12380415,rock:4939125,peakSnow:15660799,peakTint:16768964},rampColors:{grad0:"#0f5580",grad1:"#279cd6",grad2:"#82ebff",chevron:"rgba(225,252,255,0.44)",rail:"#c3fcff",emissive:803428,edge:6484735,edgeEmissive:2545919,base:6066099},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:["wedge_chain","halfpipe_corridor","slalom_weave","powder_park","step_down_surf","ring_tunnel","curved_spiral_surf","bridge_overpass"]},cyber:{id:"cyber",name:"NEON CITADEL",tier:"TIER 2 · PURE SURF",icon:"🌆",accent:"#ff4fd8",desc:"Kitsune-inspired twilight neon ramps, chained wall-rides & crystal monoliths.",slopeGrade:.222,valleyAmp1:28,valleyAmp2:20,rollerScale:.72,treeDensity:3,obstacleTheme:"crystal",sky:{top:526111,mid:2233421,horizon:9382264,bg:1510966,fog:2757965,fogDensity:.0023},lights:{hemiSky:8566783,hemiGround:4528727,hemiInt:.9,sun:16749794,sunInt:1.55},terrainColors:{bright:3488622,shadow:2171978,track:2770298,rock:1446958,peakSnow:6114460,peakTint:16735940},rampColors:{grad0:"#2d0c59",grad1:"#7e1fa2",grad2:"#ff4fd8",chevron:"rgba(80,245,255,0.62)",rail:"#4cf4ff",emissive:3672670,edge:5043455,edgeEmissive:2483455,base:2365770},ringColor:5043455,ringEmissive:1892607,snowColor:16759024,aurora:!1,patterns:["slalom_weave","sky_bridge","halfpipe_corridor","step_down_surf","curved_spiral_surf","gap_transfer_chain","double_decker_surf","ring_tunnel"]},canyon:{id:"canyon",name:"SUNSET CANYON",tier:"TIER 3 · BIG AIR",icon:"🌋",accent:"#ff9638",desc:"Steeper alpenglow gorge packed with monster kickers, canyon walls & gold spines.",slopeGrade:.236,valleyAmp1:22,valleyAmp2:14,rollerScale:1.25,treeDensity:4,obstacleTheme:"canyon",sky:{top:2759495,mid:12078162,horizon:16760427,bg:10898258,fog:14253410,fogDensity:.0021},lights:{hemiSky:16765352,hemiGround:6042432,hemiInt:.95,sun:16756306,sunInt:2},terrainColors:{bright:16771545,shadow:14264220,track:16764840,rock:5190968,peakSnow:16768708,peakTint:16747586},rampColors:{grad0:"#78290f",grad1:"#d96b1f",grad2:"#ffd166",chevron:"rgba(255,248,220,0.52)",rail:"#fff0b3",emissive:5841416,edge:16765286,edgeEmissive:16750868,base:6896949},ringColor:3729663,ringEmissive:1556479,snowColor:16770252,aurora:!1,patterns:["powder_park","canyon_mega_kickers","halfpipe_corridor","bridge_overpass","sky_bridge","step_down_surf","curved_spiral_surf"]},aurora:{id:"aurora",name:"AURORA SUMMIT",tier:"TIER 4 · EXPERT",icon:"🌌",accent:"#4dffb8",desc:"Northern lights arctic night with sweeping S-curves, high/low splits & emerald ice.",slopeGrade:.23,valleyAmp1:35,valleyAmp2:24,rollerScale:1.05,treeDensity:5,obstacleTheme:"arctic",sky:{top:266783,mid:667197,horizon:1928038,bg:599091,fog:998215,fogDensity:.0022},lights:{hemiSky:10092511,hemiGround:1916756,hemiInt:.92,sun:8323028,sunInt:1.5},terrainColors:{bright:14283511,shadow:9024452,track:10217692,rock:1848647,peakSnow:12775659,peakTint:5111736},rampColors:{grad0:"#084c45",grad1:"#149e82",grad2:"#6bffcc",chevron:"rgba(220,255,245,0.52)",rail:"#b5ffea",emissive:541239,edge:5111736,edgeEmissive:2025114,base:2116951},ringColor:16764736,ringEmissive:16755200,snowColor:13434864,aurora:!0,patterns:["slalom_weave","sky_bridge","step_down_surf","ring_tunnel","curved_spiral_surf","gap_transfer_chain","double_decker_surf","bridge_overpass"]},gauntlet:{id:"gauntlet",name:"ALPINE GAUNTLET",tier:"STAGE RUN",icon:"🏁",accent:"#ffbe3b",desc:"Alternating stages: dodge trees & slalom gates downhill, then launch into pure CS-surf chasms!",mode:"staged",slopeGrade:.222,valleyAmp1:26,valleyAmp2:18,rollerScale:1,treeDensity:6,obstacleTheme:"alpine",sky:{top:1129075,mid:6072806,horizon:16770232,bg:7255786,fog:9751022,fogDensity:.0021},lights:{hemiSky:14939391,hemiGround:5140118,hemiInt:.98,sun:16773332,sunInt:1.9},terrainColors:{bright:16251903,shadow:12967413,track:11724543,rock:4413038,peakSnow:15792383,peakTint:16766374},rampColors:{grad0:"#0b4f7d",grad1:"#1d9ae0",grad2:"#75eeff",chevron:"rgba(255,255,255,0.52)",rail:"#d4fcff",emissive:738409,edge:3729663,edgeEmissive:1823999,base:4947875},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:[]}},dh=["gauntlet","glacier","cyber","canyon","aurora"],qt={STANDABLE_NORMAL_Y:.7,SV_AIRACCELERATE:185,AIR_WISH_SPEED:16.5,AIR_SPEED_CAP:1.6,AIR_DRAG_THRESHOLD:46,AIR_HIGH_SPEED_DRAG:.0085,MAX_VELOCITY:78,TURN_BIND_YAWSPEED:1.55,MOUSE_SENSITIVITY:.0022,SNOW_BASE_DRAG:.0082,SNOW_CARVE_GRIP:10.5,SNOW_STEER_ACCEL:33,TUCK_BOOST:11.2,BRAKE_DRAG:4.5,MAX_SNOW_SPEED:42,GROUND_STICK_DIST:1.55,GROOVE_SPEED:38,LOW_END_SNOW_BOOST:16.5,LOW_END_SURF_BOOST:20,LOW_END_AIR_BONUS:1.35,SURF_LIP_LAUNCH_BOOST:2,SURF_OVERBOUNCE:1,SURF_RAMP_DRAG:.032,JUMP_COYOTE_TIME:.14,JUMP_BUFFER_TIME:.14},to={snowboard:{id:"snowboard",name:"SNOWBOARD",carveGrip:.98,tuckBonus:.94,jumpImpulse:13.4,airAccelScale:1.08,spinRate:5.4,flipRate:7.8,trickMultiplier:1.15,grabs:["INDY GRAB","MUTE GRAB","TAIL GRAB","METHOD AIR","MELON GRAB"]},skier:{id:"skier",name:"SKIER",carveGrip:1.24,tuckBonus:1.22,jumpImpulse:12.6,airAccelScale:1.16,spinRate:5,flipRate:7.3,trickMultiplier:1,grabs:["MUTE GRAB","SAFETY GRAB","JAPAN AIR","SPREAD EAGLE","TAIL GRAB"]}},fi={downhill:[{idx:0,id:"timberline",name:"TIMBERLINE GLADES",icon:"🌲",desc:"Dense pines, flagged trail & side-path logs"},{idx:1,id:"terrain_park",name:"TERRAIN PARK",icon:"🏂",desc:"All rail shapes, twin combos & kickers"},{idx:2,id:"boulder_run",name:"BOULDER RUN",icon:"🪨",desc:"Avalanche boulders & split dual lines"},{idx:3,id:"powder_bowl",name:"POWDER BOWL",icon:"🏔️",desc:"Open powder kickers & steel jibs"},{idx:4,id:"chute_slalom",name:"CHUTE SLALOM",icon:"❄️",desc:"Tight pine speed chute & slalom gates"},{idx:5,id:"halfpipe_canyon",name:"HALFPIPE CANYON",icon:"🛹",desc:"Banked canyon walls, flow kickers & side boxes"},{idx:6,id:"rail_yard",name:"RAIL YARD",icon:"🛠️",desc:"Pro street park stacked with all 8 rail shapes"},{idx:7,id:"glacier_moguls",name:"GLACIER MOGULS",icon:"🧊",desc:"Fast icy rollers, mini-kickers & side logs"},{idx:8,id:"mega_airline",name:"MEGA AIRLINE",icon:"🚀",desc:"Championship big-air jump line & stacked rings"},{idx:9,id:"birch_run",name:"BIRCH RUN",icon:"🍂",desc:"Dual-fork scenic glades & island carving"},{idx:10,id:"night_slalom",name:"NIGHT SLALOM",icon:"🌙",desc:"Floodlit alpine race chute & rhythm gates"}],surf:[{idx:0,id:"cloud_chasm",name:"CLOUD CHASM",icon:"☁️",desc:"Floating surf walls over clouds"},{idx:1,id:"neon_void",name:"NEON VOID",icon:"🟣",desc:"Curved spiral arcs over plasma abyss"},{idx:2,id:"lava_rift",name:"LAVA RIFT",icon:"🔥",desc:"Double-decker walls over magma"},{idx:3,id:"aurora_abyss",name:"AURORA ABYSS",icon:"🌌",desc:"Emerald surf canyon under northern lights"},{idx:4,id:"sky_bridge",name:"SKY BRIDGE",icon:"🌉",desc:"High-altitude spine wedges over golden clouds"},{idx:5,id:"crystal_canyon",name:"CRYSTAL CANYON",icon:"💎",desc:"Twin-wall prismatic surf corridor"},{idx:6,id:"storm_abyss",name:"STORM ABYSS",icon:"⛈️",desc:"Split high/low storm walls & lightning skies"},{idx:7,id:"golden_spiral",name:"GOLDEN SPIRAL",icon:"🌀",desc:"Giant sweeping S-curve sunset surf arcs"},{idx:8,id:"zero_g_rings",name:"ZERO-G RINGS",icon:"🪐",desc:"Cosmic nebula step-downs & ring tunnels"}]};function zr(s,t,e,i,n){const r=(s%e+e)%e,a=(t%i+i)%i;let o=Math.imul(r,374761393)+Math.imul(a,668265263)+Math.imul(n,1442695041);return o=o^o>>>13|0,o=Math.imul(o,1274126177)|0,((o^o>>>16)>>>0)/4294967295}function uh(s){return s*s*s*(s*(s*6-15)+10)}function eo(s,t,e){return s+(t-s)*e}function ai(s){return s<0?0:s>1?1:s}function kc(s){let t=s>>>0;return function(){t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Ln(s,t,e,i,n){const r=s*e,a=t*i,o=Math.floor(r),c=Math.floor(a),l=uh(r-o),d=uh(a-c),h=zr(o,c,e,i,n),u=zr(o+1,c,e,i,n),f=zr(o,c+1,e,i,n),p=zr(o+1,c+1,e,i,n);return eo(eo(h,u,l),eo(f,p,l),d)}function ln(s,t,e,i,n,r){let a=0,o=.5,c=0,l=e,d=i;for(let h=0;h<n;h++)a+=o*Ln(s,t,l,d,r+h*31),c+=o,o*=.5,l*=2,d*=2;return a/c}function fh(s,t,e){const i=kc(e),n=new Float32Array(s*t*2);for(let r=0;r<t;r++)for(let a=0;a<s;a++){const o=(r*s+a)*2;n[o]=a+.14+i()*.72,n[o+1]=r+.14+i()*.72}return n}function ph(s,t,e,i,n){const r=s*e,a=t*i,o=Math.floor(r),c=Math.floor(a);let l=1e9,d=1e9,h=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const p=((o+f)%e+e)%e,_=((c+u)%i+i)%i,g=(_*e+p)*2,m=n[g]-p+o+f,M=n[g+1]-_+c+u,v=r-m,x=a-M,w=v*v+x*x;w<l?(d=l,l=w,h=_*e+p):w<d&&(d=w)}return{edge:Math.sqrt(d)-Math.sqrt(l),d1:Math.sqrt(l),cellId:h}}function vi(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function un(s,t=!1){const e=new ri(s);return e.wrapS=ke,e.wrapT=ke,e.anisotropy=4,e.colorSpace=t?Ce:Fi,e.needsUpdate=!0,e}function Nc(s){const t=new ri(s);return t.wrapS=zi,t.wrapT=zi,t.colorSpace=Ce,t.needsUpdate=!0,t}function Dv(){const t=vi(256,256),e=vi(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,c=a.data,l=kc(104729);for(let d=0;d<256;d++){const h=d/256;for(let u=0;u<256;u++){const f=u/256,p=(d*256+u)*4,_=ln(f,h,3,3,3,11)*.22,g=.5+.5*Math.sin((f*4+h*2+_*3)*Math.PI*2),m=.5+.5*Math.sin((f*2-h*3+_*2)*Math.PI*2),M=Math.pow(g,1.35)*.7+m*.3,v=ln(f,h,6,3,4,47),x=Ln(f,h,48,48,89),w=l(),b=w>.992?1:w>.96?.38:0,T=ai(M*.48+v*.38+x*.14+b*.08),C=ai(.76-M*.1+(1-x)*.1-b*.54),S=T*255|0,y=C*255|0;o[p]=S,o[p+1]=S,o[p+2]=S,o[p+3]=255,c[p]=y,c[p+1]=y,c[p+2]=y,c[p+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:un(t,!1),roughnessMap:un(e,!1)}}function kv(){const t=vi(256,256),e=vi(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,c=a.data,l=fh(5,5,2203),d=fh(11,11,4919);for(let h=0;h<256;h++){const u=h/256;for(let f=0;f<256;f++){const p=f/256,_=(h*256+f)*4,g=(ln(p,u,4,4,3,17)-.5)*.08,m=(ln(p,u,4,4,3,73)-.5)*.08,M=(p+g+1)%1,v=(u+m+1)%1,x=ph(M,v,5,5,l),w=ph(M,v,11,11,d),b=ai(x.edge/.11),T=ai(w.edge/.16),C=x.cellId*17%11/10,S=ln(p,u,16,16,3,131),y=Ln(p,u,64,64,211),E=y>.86?.25:0,A=ai((.32+C*.26+S*.26+y*.16)*(.18+.82*b)*(.68+.32*T)),L=ai(.92-b*.14-S*.08-E),D=A*255|0,N=L*255|0;o[_]=D,o[_+1]=D,o[_+2]=D,o[_+3]=255,c[_]=N,c[_+1]=N,c[_+2]=N,c[_+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:un(t,!1),roughnessMap:un(e,!1)}}function Nv(){const t=vi(256,256),e=vi(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,c=a.data;for(let l=0;l<256;l++){const d=l/256;for(let h=0;h<256;h++){const u=h/256,f=(l*256+h)*4,p=(ln(u,d,3,2,2,307)-.5)*.06,_=(u+p+1)%1,g=ln(_,d,14,3,4,419),m=Math.pow(ai(Math.abs(g*2-1)*1.15),.72),M=Ln(_,d,10,12,521),v=ai(Math.abs(M-.5)*6),x=Ln(_,d,64,8,617),w=ai((m*.72+x*.28)*(.65+.35*v)),b=ai(.96-w*.22),T=w*255|0,C=b*255|0;o[f]=T,o[f+1]=T,o[f+2]=T,o[f+3]=255,c[f]=C,c[f+1]=C,c[f+2]=C,c[f+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:un(t,!1),roughnessMap:un(e,!1)}}function Uv(){const t=vi(256,256),e=vi(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,c=a.data,l=kc(8191),d=new Float32Array(256),h=new Float32Array(256);for(let u=0;u<256;u++)d[u]=l(),h[u]=.5+.5*Math.sin(u/256*Math.PI*2*6);for(let u=0;u<256;u++){const f=u/256,p=d[u],_=h[u];for(let g=0;g<256;g++){const m=g/256,M=(u*256+g)*4,v=Ln(m,f,2,64,709),x=Ln(m,f,4,128,823),w=ln(m,f,3,4,2,919),b=ai(.28+p*.16+v*.34+x*.22),T=ai(.2+(1-v)*.14+_*.05+w*.09),C=b*255|0,S=T*255|0;o[M]=C,o[M+1]=C,o[M+2]=C,o[M+3]=255,c[M]=S,c[M+1]=S,c[M+2]=S,c[M+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:un(t,!1),roughnessMap:un(e,!1)}}function Ov(){const t=vi(128,128),e=t.getContext("2d"),i=128*.5;e.clearRect(0,0,128,128);const n=e.createRadialGradient(i,i,128*.04,i,i,128*.48);return n.addColorStop(0,"rgba(20, 42, 78, 0.58)"),n.addColorStop(.32,"rgba(28, 54, 94, 0.40)"),n.addColorStop(.62,"rgba(42, 74, 118, 0.16)"),n.addColorStop(.84,"rgba(54, 88, 134, 0.04)"),n.addColorStop(1,"rgba(54, 88, 134, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128),Nc(t)}function Fv(){const t=vi(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const i=[{x:32,y:32,r:22,a:.72},{x:23,y:30,r:15,a:.52},{x:41,y:33,r:16,a:.54},{x:30,y:22,r:14,a:.46},{x:35,y:41,r:13,a:.4},{x:25,y:40,r:11,a:.32},{x:42,y:24,r:11,a:.3}];for(let n=0;n<i.length;n++){const r=i[n],a=e.createRadialGradient(r.x,r.y,r.r*.08,r.x,r.y,r.r);a.addColorStop(0,`rgba(255, 255, 255, ${r.a})`),a.addColorStop(.45,`rgba(236, 248, 255, ${(r.a*.62).toFixed(3)})`),a.addColorStop(.8,`rgba(205, 234, 255, ${(r.a*.16).toFixed(3)})`),a.addColorStop(1,"rgba(205, 234, 255, 0.0)"),e.fillStyle=a,e.beginPath(),e.arc(r.x,r.y,r.r,0,Math.PI*2),e.fill()}return Nc(t)}function zv(){const t=vi(64,64),e=t.getContext("2d"),i=64*.5;e.clearRect(0,0,64,64);const n=e.createRadialGradient(i,i,0,i,i,30);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.16,"rgba(255, 248, 214, 0.92)"),n.addColorStop(.42,"rgba(255, 200, 110, 0.34)"),n.addColorStop(.75,"rgba(255, 140, 48, 0.08)"),n.addColorStop(1,"rgba(255, 120, 32, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.save(),e.translate(i,i);for(let a=0;a<4;a++){e.save(),e.rotate(a*Math.PI/2);const o=e.createLinearGradient(0,0,29,0);o.addColorStop(0,"rgba(255, 255, 255, 0.95)"),o.addColorStop(.45,"rgba(255, 232, 168, 0.48)"),o.addColorStop(1,"rgba(255, 200, 120, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-2.1),e.lineTo(29,0),e.lineTo(0,2.1),e.closePath(),e.fill(),e.restore()}for(let a=0;a<4;a++){e.save(),e.rotate(Math.PI/4+a*Math.PI/2);const o=e.createLinearGradient(0,0,16,0);o.addColorStop(0,"rgba(255, 255, 255, 0.65)"),o.addColorStop(1,"rgba(255, 225, 160, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-1.2),e.lineTo(16,0),e.lineTo(0,1.2),e.closePath(),e.fill(),e.restore()}e.restore();const r=e.createRadialGradient(i,i,0,i,i,5.5);return r.addColorStop(0,"rgba(255, 255, 255, 1.0)"),r.addColorStop(.65,"rgba(255, 252, 238, 0.85)"),r.addColorStop(1,"rgba(255, 240, 190, 0.0)"),e.fillStyle=r,e.beginPath(),e.arc(i,i,5.5,0,Math.PI*2),e.fill(),Nc(t)}function Bv(s,{top:t=1461388,mid:e=8045035,horizon:i=16769474,sun:n=16773596}={}){const r=new Qo(s),a=new Cd,o=new Xi(12,24,16),c=new dt(t),l=new dt(e),d=new dt(i),h=new dt(n),u=d.clone().lerp(l,.55).multiplyScalar(.72),f=new de({side:ze,depthWrite:!1,uniforms:{uTop:{value:c},uMid:{value:l},uHorizon:{value:d},uGround:{value:u},uSun:{value:h},uSunDir:{value:new I(.42,.56,-.71).normalize()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSun;
      uniform vec3 uSunDir;
      varying vec3 vDir;

      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col;
        if (h >= 0.0) {
          float tMid = smoothstep(0.0, 0.34, h);
          float tTop = smoothstep(0.28, 0.92, h);
          col = mix(uHorizon, uMid, tMid);
          col = mix(col, uTop, tTop);
        } else {
          float tG = smoothstep(0.0, 0.55, -h);
          col = mix(uHorizon, uGround, tG);
        }
        float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
        float halo = pow(max(sunDot, 0.0001), 10.0) * 0.45;
        float core = pow(max(sunDot, 0.0001), 96.0) * 1.45;
        col += uSun * (halo + core);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),p=new Q(o,f);a.add(p);const _=r.fromScene(a,.04);return a.remove(p),o.dispose(),f.dispose(),r.dispose(),_.texture}const Gv=`
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,qi=`
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm4(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.02 + vec2(11.3, 7.1);
      a *= 0.5;
    }
    return v;
  }
`,Hv=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  float cloudHeight(vec2 p, float t) {
    vec2 drift1 = vec2(t * 0.14, -t * 0.09);
    vec2 drift2 = vec2(-t * 0.08, -t * 0.16);
    float base = fbm4(p + drift1);
    float puffs = fbm4(p * 1.85 + drift2 + base * 0.65);
    return clamp(mix(base, puffs, 0.52), 0.0, 1.0);
  }

  void main() {
    vec2 p = vWorldPos.xz * 0.015;
    float t = uTime;

    float h = cloudHeight(p, t);
    float hx = cloudHeight(p + vec2(0.18, 0.0), t);
    float hz = cloudHeight(p + vec2(0.0, 0.18), t);
    vec3 n = normalize(vec3((h - hx) * 4.5, 1.0, (h - hz) * 4.5));
    vec3 sunDir = normalize(vec3(0.45, 0.72, -0.52));
    float ndl = clamp(dot(n, sunDir), 0.0, 1.0);

    float billow = smoothstep(0.22, 0.80, h);
    vec3 troughCol = vec3(0.28, 0.44, 0.66);
    vec3 midCol = vec3(0.66, 0.80, 0.94);
    vec3 crestCol = vec3(1.0, 0.96, 0.90);

    vec3 col = mix(troughCol, midCol, billow);
    col = mix(col, crestCol, smoothstep(0.32, 0.95, billow * 0.68 + ndl * 0.52));

    // Soft silver-gold sunlit rim peeking across cloud tops
    float rim = pow(max(billow * ndl, 0.0001), 3.0) * 0.18;
    col += vec3(1.0, 0.92, 0.76) * rim;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.66, 0.82, 0.95), fogT);

    gl_FragColor = vec4(col, 1.0);
  }
`,Vv=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  float gridLine(vec2 coord, float width) {
    vec2 g = abs(fract(coord - 0.5) - 0.5);
    float line = min(g.x, g.y);
    return 1.0 - smoothstep(0.0, width, line);
  }

  void main() {
    float t = uTime;
    vec2 worldXZ = vWorldPos.xz;
    float dist = length(vWorldPos - cameraPosition);

    // Subtle plasma nebula beneath the grid
    float plasma = fbm4(worldXZ * 0.012 + vec2(0.0, -t * 0.18));
    vec3 baseCol = mix(vec3(0.03, 0.02, 0.10), vec3(0.16, 0.04, 0.28), plasma);

    // Scrolling primary & fine energy grids (width scales softly with distance to avoid aliasing)
    float wScale = clamp(0.028 + dist * 0.00022, 0.028, 0.12);
    vec2 uvMain = worldXZ * 0.055 + vec2(0.0, -t * 0.95);
    vec2 uvSub = worldXZ * 0.22 + vec2(0.0, -t * 3.8);

    float gMain = gridLine(uvMain, wScale);
    float gMainGlow = gridLine(uvMain, clamp(wScale * 3.2, 0.05, 0.28));
    float gSub = gridLine(uvSub, clamp(wScale * 1.1, 0.03, 0.15)) * (1.0 - smoothstep(90.0, 260.0, dist));

    // Traveling glowing pulse wave sweeping across the chasm
    float wavePos = sin(worldXZ.y * 0.035 - t * 2.1 + sin(worldXZ.x * 0.025) * 1.4);
    float pulse = smoothstep(0.68, 0.98, wavePos);
    float laneGlow = exp(-abs(worldXZ.x) * 0.018);

    vec3 cyan = vec3(0.14, 0.95, 1.0);
    vec3 magenta = vec3(1.0, 0.20, 0.80);

    vec3 gridCol = mix(magenta, cyan, smoothstep(-0.2, 0.8, sin(worldXZ.y * 0.018 - t * 0.7) * 0.5 + 0.5));
    vec3 col = baseCol;
    col += cyan * gSub * 0.22;
    col += mix(magenta, cyan, laneGlow) * gMainGlow * 0.45;
    col += mix(gridCol, vec3(0.92, 0.98, 1.0), 0.35) * gMain * 1.25;
    col += magenta * pulse * (0.28 + gMain * 0.85);
    col += mix(magenta, cyan, 0.45) * laneGlow * 0.16;

    // Horizon energy haze
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.28, 0.07, 0.36), fogT);

    gl_FragColor = vec4(col, 1.0);
  }
`,Wv=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.032;

    // Domain-warped flow for crust plates and glowing molten rivers
    vec2 flow = vec2(t * 0.08, -t * 0.22);
    float w1 = fbm4(p * 0.9 + flow * 0.65);
    float w2 = fbm4(p * 1.5 - flow * 0.45 + vec2(w1 * 1.35, -w1 * 0.95));

    // Ridge function forms sharp branching magma fissures separating cooled crust
    float ridge1 = 1.0 - abs(fbm4(p * 1.15 + vec2(w1, w2) * 0.85 + flow * 0.3) * 2.0 - 1.0);
    float ridge2 = 1.0 - abs(fbm4(p * 2.35 - vec2(w2, w1) * 0.70 + flow * 0.55) * 2.0 - 1.0);

    float fissure = clamp(max(pow(max(ridge1, 0.0001), 5.0), pow(max(ridge2, 0.0001), 6.2) * 0.82), 0.0, 1.0);
    float river = smoothstep(0.56, 0.92, w2) * 0.55;
    float heat = clamp(max(fissure, river), 0.0, 1.0);

    // Breathing molten pulse
    float pulse = 0.86 + 0.14 * sin(t * 2.2 + p.x * 2.4 - p.y * 1.7 + w1 * 5.0);
    float magma = clamp(heat * pulse, 0.0, 1.0);

    // Cooled dark basalt crust with faint rocky grain
    float crustGrain = fbm4(p * 4.2 + vec2(3.1, 8.7));
    vec3 basalt = mix(vec3(0.06, 0.045, 0.05), vec3(0.16, 0.10, 0.09), crustGrain);
    vec3 ember = vec3(0.88, 0.18, 0.02);
    vec3 molten = vec3(1.0, 0.58, 0.08);
    vec3 whiteHot = vec3(1.0, 0.95, 0.62);

    vec3 col = mix(basalt, ember, smoothstep(0.08, 0.42, magma));
    col = mix(col, molten, smoothstep(0.36, 0.74, magma));
    col = mix(col, whiteHot, smoothstep(0.72, 0.98, magma));

    // Subtle ember glow radiating onto nearby basalt edges
    col += vec3(0.55, 0.12, 0.02) * smoothstep(0.0, 0.30, heat) * 0.45;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.32, 0.09, 0.06), fogT);

    gl_FragColor = vec4(col, 1.0);
  }
`,Xv=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.016;

    // Deep arctic abyss backdrop
    float deepNoise = fbm4(p * 0.8 + vec2(t * 0.04, -t * 0.07));
    vec3 abyss = mix(vec3(0.01, 0.04, 0.10), vec3(0.03, 0.11, 0.22), deepNoise);

    // Sweeping sinuous ribbon currents
    float warp = fbm4(p * 1.15 + vec2(t * 0.09, -t * 0.14)) * 2.4;
    float s1 = sin(p.x * 2.3 + p.y * 0.55 + warp + t * 0.65);
    float s2 = sin(p.x * 1.65 - p.y * 0.85 - warp * 0.9 + t * 0.48 + 1.8);
    float s3 = sin(p.x * 3.1 + p.y * 1.1 + warp * 0.7 - t * 0.82 + 3.7);

    float band1 = pow(max(1.0 - abs(s1), 0.0001), 4.2);
    float band2 = pow(max(1.0 - abs(s2), 0.0001), 3.6);
    float band3 = pow(max(1.0 - abs(s3), 0.0001), 5.0);

    // Delicate shimmering curtain rays along each band
    float shimmer = 0.68 + 0.32 * sin(p.y * 14.0 - t * 3.2 + warp * 4.0);
    float fineRay = 0.75 + 0.25 * fbm4(vec2(p.x * 6.0, p.y * 2.2 - t * 0.45));

    vec3 cobalt = vec3(0.06, 0.30, 0.85);
    vec3 teal = vec3(0.08, 0.82, 0.78);
    vec3 emerald = vec3(0.22, 1.0, 0.68);
    vec3 violet = vec3(0.46, 0.30, 0.95);

    vec3 col = abyss;
    col += mix(cobalt, teal, smoothstep(-1.0, 1.0, sin(p.y * 0.9 + t * 0.3))) * band1 * shimmer * 1.15;
    col += mix(teal, emerald, fineRay) * band2 * (0.65 + 0.35 * shimmer) * 0.95;
    col += mix(emerald, violet, smoothstep(0.35, 0.9, deepNoise)) * band3 * 0.65;

    // Soft icy star-glint reflections inside the abyss troughs
    float starRoll = hash21(floor(vWorldPos.xz * 0.25));
    float twinkle = 0.5 + 0.5 * sin(t * 2.8 + starRoll * 30.0);
    float stars = step(0.986, starRoll) * twinkle * 0.55;
    col += vec3(0.75, 0.95, 1.0) * stars;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.04, 0.19, 0.25), fogT);

    gl_FragColor = vec4(col, 1.0);
  }
`,Yv=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  float skyH(vec2 p, float t) {
    float a = fbm4(p + vec2(t * 0.10, -t * 0.06));
    float b = fbm4(p * 1.9 + vec2(-t * 0.07, t * 0.12) + a * 0.7);
    return clamp(mix(a, b, 0.5), 0.0, 1.0);
  }

  void main() {
    vec2 p = vWorldPos.xz * 0.013;
    float t = uTime;
    float h = skyH(p, t);
    float hx = skyH(p + vec2(0.16, 0.0), t);
    float hz = skyH(p + vec2(0.0, 0.16), t);
    vec3 n = normalize(vec3((h - hx) * 4.5, 1.0, (h - hz) * 4.5));
    vec3 sunDir = normalize(vec3(0.3, 0.45, -0.85));
    float ndl = clamp(dot(n, sunDir), 0.0, 1.0);

    float billow = smoothstep(0.2, 0.82, h);
    vec3 trough = vec3(0.50, 0.55, 0.86);
    vec3 mid = vec3(1.0, 0.76, 0.64);
    vec3 crest = vec3(1.0, 0.90, 0.62);
    vec3 col = mix(trough, mid, billow);
    col = mix(col, crest, smoothstep(0.35, 0.95, billow * 0.65 + ndl * 0.55));
    col += vec3(1.0, 0.82, 0.5) * pow(max(billow * ndl, 0.0001), 3.0) * 0.25;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(1.0, 0.84, 0.70), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`,$v=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  vec2 hash22(vec2 p) {
    return vec2(hash21(p + 1.7), hash21(p + 41.3));
  }

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.05;
    vec2 ip = floor(p);
    vec2 fp = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    vec2 cell = vec2(0.0);
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(ip + g);
        o = 0.5 + 0.4 * sin(t * 0.5 + 6.2831 * o);
        float d = length(g + o - fp);
        if (d < d1) { d2 = d1; d1 = d; cell = ip + g; }
        else if (d < d2) { d2 = d; }
      }
    }
    float id = hash21(cell);
    float edge = 1.0 - smoothstep(0.0, 0.09, d2 - d1);

    vec3 magenta = vec3(0.95, 0.22, 0.80);
    vec3 cyan = vec3(0.18, 0.88, 0.98);
    vec3 violet = vec3(0.45, 0.28, 0.95);
    vec3 col = mix(violet, magenta, smoothstep(0.0, 0.5, id));
    col = mix(col, cyan, smoothstep(0.5, 1.0, id));
    col *= 0.35 + 0.55 * (1.0 - d1);
    float glint = pow(max(0.0, sin(t * 1.6 + id * 40.0)), 12.0);
    col += vec3(1.0) * glint * 0.35;
    col += vec3(0.8, 0.95, 1.0) * edge * 0.7;
    col += vec3(0.05, 0.02, 0.12);

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.20, 0.12, 0.38), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`,jv=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.014;
    float a = fbm4(p + vec2(t * 0.12, -t * 0.05));
    float b = fbm4(p * 1.8 + vec2(-t * 0.09, t * 0.1) + a);
    float h = mix(a, b, 0.55);
    vec3 dark = vec3(0.06, 0.07, 0.15);
    vec3 light = vec3(0.30, 0.34, 0.54);
    vec3 col = mix(dark, light, smoothstep(0.2, 0.85, h));

    // Lightning veins along ridged noise
    float w = fbm4(p * 2.6 + vec2(t * 0.05, 0.0));
    float vein = pow(max(1.0 - abs(w - 0.5) * 7.0, 0.0001), 6.0);
    float pulse = pow(max(0.0, sin(t * 1.9 + floor(vWorldPos.x * 0.004) * 3.0)), 10.0);
    pulse = 0.18 + 0.82 * pulse;
    col += vec3(0.30, 0.90, 1.0) * vein * pulse * 0.8;
    col += vec3(0.15, 0.35, 0.55) * pulse * smoothstep(0.5, 0.9, h) * 0.12;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.12, 0.14, 0.26), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`,qv=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.016;
    float warp = fbm4(p * 1.1 + vec2(t * 0.06, -t * 0.09)) * 2.6;
    float w1 = 0.5 + 0.5 * sin(p.x * 2.2 + p.y * 0.9 + warp + t * 0.5);
    float w2 = 0.5 + 0.5 * sin(p.x * 1.4 - p.y * 1.3 - warp * 0.8 - t * 0.35 + 2.0);
    float mist = fbm4(p * 0.9 + vec2(-t * 0.05, t * 0.04));

    vec3 terracotta = vec3(0.55, 0.20, 0.14);
    vec3 amber = vec3(0.98, 0.58, 0.16);
    vec3 gold = vec3(1.0, 0.86, 0.40);
    vec3 col = mix(terracotta, amber, w1);
    col = mix(col, gold, pow(w2, 3.0) * 0.8);
    col = mix(col, col * 1.15 + vec3(0.12, 0.05, 0.02), mist * 0.5);
    col += gold * pow(w1 * w2, 4.0) * 0.3;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.95, 0.55, 0.30), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`,Zv=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${qi}

  void main() {
    float t = uTime;
    vec2 p = vWorldPos.xz * 0.011;
    float n1 = fbm4(p + vec2(t * 0.02, t * 0.015));
    float n2 = fbm4(p * 1.7 + vec2(-t * 0.025, t * 0.02) + n1 * 1.2);
    vec3 col = vec3(0.01, 0.01, 0.05);
    col += vec3(0.16, 0.10, 0.52) * smoothstep(0.30, 0.80, n1) * 0.9;
    col += vec3(0.04, 0.50, 0.55) * smoothstep(0.35, 0.85, n2) * 0.7;
    col += vec3(0.45, 0.18, 0.70) * pow(smoothstep(0.4, 0.9, n1 * n2 * 1.8), 2.0) * 0.6;

    // Twinkling stars at two scales
    vec2 sp = vWorldPos.xz * 0.35;
    float r1 = hash21(floor(sp));
    float tw1 = 0.5 + 0.5 * sin(t * 3.0 + r1 * 60.0);
    col += vec3(0.85, 0.92, 1.0) * step(0.985, r1) * tw1;
    vec2 sp2 = vWorldPos.xz * 0.9;
    float r2 = hash21(floor(sp2) + 17.0);
    float tw2 = 0.5 + 0.5 * sin(t * 4.5 + r2 * 90.0);
    col += vec3(1.0, 0.9, 0.8) * step(0.993, r2) * tw2 * 0.8;

    float dist = length(vWorldPos - cameraPosition);
    float fogT = smoothstep(130.0, 440.0, dist);
    col = mix(col, vec3(0.04, 0.04, 0.16), fogT);
    gl_FragColor = vec4(col, 1.0);
  }
`,mh=[Hv,Vv,Wv,Xv,Yv,$v,jv,qv,Zv];function ki(s=0){const t=Number.isInteger(s)&&s>=0&&s<mh.length?s:0;return new de({uniforms:{uTime:{value:0}},vertexShader:Gv,fragmentShader:mh[t],side:xe,depthWrite:!0})}class Kv{constructor(t){this.scene=t,this.map=ge.glacier,this.chunkProvider=null,this.chunks=new Map,this.peakGroups=new Map,this.chunkLength=ae.CHUNK_LENGTH,this.width=ae.CANYON_HALF_WIDTH*2+120,this.segX=40,this.segZ=28,this.graphicsMode="enhanced",this.runSeed=0,this.classicTerrainMat=new vt({vertexColors:!0,roughness:.72,metalness:.05,flatShading:!0}),this.classicPeakMat=new vt({vertexColors:!0,roughness:.85,metalness:.04,flatShading:!0}),this.snowMaps=Dv(),this.enhancedTerrainMat=new vt({vertexColors:!0,roughness:.62,metalness:.08,flatShading:!1,bumpMap:this.snowMaps.bumpMap,bumpScale:.28,roughnessMap:this.snowMaps.roughnessMap}),this._applySnowSparkleShader(this.enhancedTerrainMat),this.enhancedPeakMat=new vt({vertexColors:!0,roughness:.78,metalness:.05,flatShading:!0}),this.terrainMat=this.enhancedTerrainMat,this.peakMat=this.enhancedPeakMat}_applySnowSparkleShader(t){t.customProgramCacheKey=()=>"alpine-terrain-sparkle-v1",t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSparkleWorldPos;
varying vec3 vSparkleWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vec4 spkWp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  spkWp = instanceMatrix * spkWp;
#endif
spkWp = modelMatrix * spkWp;
vSparkleWorldPos = spkWp.xyz;
vSparkleWorldNormal = normalize( mat3( modelMatrix ) * normal );`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSparkleWorldPos;
varying vec3 vSparkleWorldNormal;

float _spkHash13( vec3 p3 ) {
  p3 = fract( p3 * 0.1031 );
  p3 += dot( p3, p3.zyx + 31.32 );
  return fract( ( p3.x + p3.y ) * p3.z );
}

vec3 _spkHash33( vec3 p3 ) {
  p3 = fract( p3 * vec3( 0.1031, 0.1030, 0.0973 ) );
  p3 += dot( p3, p3.yxz + 33.33 );
  return fract( ( p3.xxy + p3.yxx ) * p3.zyx );
}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  vec3 spkToCam = cameraPosition - vSparkleWorldPos;
  float spkDist = length( spkToCam );
  float spkDistFade = smoothstep( 84.0, 14.0, spkDist );
  float spkLuma = dot( diffuseColor.rgb, vec3( 0.299, 0.587, 0.114 ) );
  float spkSnowMask = smoothstep( 0.30, 0.62, spkLuma ) * smoothstep( 0.56, 0.88, normalize( vSparkleWorldNormal ).y );
  float spkMask = spkDistFade * spkSnowMask;
  if ( spkMask > 0.004 ) {
    vec3 spkV = spkToCam / max( spkDist, 0.001 );

    // Octave 1: delicate sunlit snow crystal glints
    vec3 spkP1 = vSparkleWorldPos * 2.35;
    vec3 spkCell1 = floor( spkP1 );
    vec3 spkF1 = fract( spkP1 );
    vec3 spkRnd1 = _spkHash33( spkCell1 );
    float spkPick1 = _spkHash13( spkCell1 + 11.3 );
    float spkDot1 = 1.0 - smoothstep( 0.05, 0.23, length( spkF1 - ( 0.24 + spkRnd1 * 0.52 ) ) );
    vec3 spkNrm1 = normalize( vec3( ( spkRnd1.x - 0.5 ) * 1.15, 0.68 + spkRnd1.y * 0.52, ( spkRnd1.z - 0.5 ) * 1.15 ) );
    float spkSpec1 = pow( max( dot( spkV, spkNrm1 ), 0.0 ), 34.0 ) * step( 0.72, spkPick1 ) * spkDot1;

    // Octave 2: tighter fine diamond micro-glints near the rider
    vec3 spkP2 = vSparkleWorldPos * 5.1;
    vec3 spkCell2 = floor( spkP2 );
    vec3 spkF2 = fract( spkP2 );
    vec3 spkRnd2 = _spkHash33( spkCell2 + 19.7 );
    float spkPick2 = _spkHash13( spkCell2 + 3.41 );
    float spkDot2 = 1.0 - smoothstep( 0.05, 0.24, length( spkF2 - ( 0.22 + spkRnd2 * 0.56 ) ) );
    vec3 spkNrm2 = normalize( vec3( ( spkRnd2.x - 0.5 ) * 1.35, 0.6 + spkRnd2.y * 0.6, ( spkRnd2.z - 0.5 ) * 1.35 ) );
    float spkNear = smoothstep( 46.0, 8.0, spkDist );
    float spkSpec2 = pow( max( dot( spkV, spkNrm2 ), 0.0 ), 46.0 ) * step( 0.76, spkPick2 ) * spkDot2 * spkNear;

    float spkGlint = ( spkSpec1 * 0.75 + spkSpec2 * 0.95 ) * spkMask;
    totalEmissiveRadiance += vec3( 0.86, 0.96, 1.0 ) * ( spkGlint * 0.24 );
  }
}`)}}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,this.terrainMat=e==="enhanced"?this.enhancedTerrainMat:this.classicTerrainMat,this.peakMat=e==="enhanced"?this.enhancedPeakMat:this.classicPeakMat;for(const i of this.chunks.values())i.material=this.terrainMat;for(const i of this.peakGroups.values())i.traverse(n=>{n.isMesh&&(n.material=this.peakMat)})}setMap(t){this.map=t||ge.glacier,this.reset()}setChunkProvider(t){this.chunkProvider=t}setSeed(t){const e=Number.isFinite(t)?t:0;e!==this.runSeed&&(this.runSeed=e,this.reset())}_sp(){return(this.runSeed%1e3+1e3)%1e3*.137}getValleyCenterX(t){const e=this.map.valleyAmp1??24,i=this.map.valleyAmp2??16,n=this._sp(),r=t+Math.sin(t*.0021+n*1.7)*55;let a=Math.sin(r*.0042+n)*e*.62+Math.sin(r*.0017+1.3+n*.7)*i*.9+Math.sin(r*.0095+n*2.3)*7;const o=1-Math.exp(-Math.pow(t/70,2));return a*=o,Math.max(-48,Math.min(48,a))}getValleySlopeX(t){return this.getValleyCenterX(t+.5)-this.getValleyCenterX(t-.5)}_chunkSculpt(t,e,i,n){const r=i.downhillThemeIdx;if(r==null||i.kind==="surf")return null;const a=i.zStart-e,o=e-i.zEnd,c=Math.max(0,Math.min(1,Math.min(a,o)/28)),l=c*c*(3-2*c);if(l<=0)return null;const d=Math.abs(t),h=(_,g,m)=>{const M=Math.max(0,Math.min(1,(m-_)/(g-_)));return M*M*(3-2*M)},u=ae.CANYON_HALF_WIDTH;let f=0,p=1;if(r===1||r===6)p=1-.7*h(16,6,d),f=h(14,26,d)*2.4*h(u,22,d);else if(r===5){const _=Math.min(1.3,d/22);f=(_*_*5.5-3.2)*h(u*.95,8,d)-.4*Math.cos(e*.02),p=.35}else r===7?(f=Math.sin(e*.19)*Math.sin(t*.23+Math.sin(e*.05)*1.6)*1.5*h(u,10,d),p=.5):r===4||r===10?(f=h(18,u-4,d)*5.5,p=.6):r===3||r===8?(f=-h(u*.9,0,d)*3.2,p=.7):(f=Math.sin(e*.031+t*.03)*1.3+Math.sin(t*.06-e*.017)*.7,p=1.25);return{add:f*l,rollMul:1+(p-1)*l}}getHeight(t,e){const i=this.map.slopeGrade??ae.SLOPE_GRADE,n=e*i,r=this.getValleyCenterX(e),a=t-r,o=Math.abs(a),c=this.map.rollerScale??1,l=this._sp(),d=a+Math.sin(e*.011+l)*6+Math.sin(a*.03+e*.006)*3,h=e+Math.cos(a*.021+l*1.3)*9+Math.sin(e*.008+a*.012)*5,u=(Math.sin(h*.018+d*.014)*1.05+Math.cos(d*.05+h*.012)*.8+Math.sin(d*.1-h*.025)*.28)*c,f=a/ae.CANYON_HALF_WIDTH,p=f*f*7.5;let _=0;const g=ae.CANYON_HALF_WIDTH-10+Math.sin(e*.013+l*.9)*4+Math.sin(e*.037+l)*1.8;if(o>g){const b=o-g;_=Math.pow(b,1.52)*.42+Math.sin(e*.045+t*.08)*Math.min(b*.15,4.5)}const m=Math.exp(-Math.pow(e/30,2));let M=u*(1-m*.75),v=0,x=null;if(this.map.mode==="staged"&&this.chunkProvider&&e<-20&&(x=this.chunkProvider(e),x&&x.kind!=="surf")){const b=this._chunkSculpt(a,e,x,u);b&&(v=b.add,M*=b.rollMul)}let w=0;if(x&&x.kind==="surf"){const b=x.zStart-e,T=e-x.zEnd;if(b>2&&T>6){const C=Math.min(1,(b-2)/12),S=Math.min(1,(T-6)/16),y=Math.min(C,S),E=y*y*(3-2*y),A=Math.max(0,1-Math.pow(a/(ae.CANYON_HALF_WIDTH*1.15),4));w=-72*E*A}}return n+M+p+_+w+v}getNormal(t,e,i=new I){const r=this.getHeight(t-.65,e),a=this.getHeight(t+.65,e),o=this.getHeight(t,e-.65),c=this.getHeight(t,e+.65);return i.set(r-a,2*.65,o-c).normalize(),i}update(t){const e=Math.floor(-t/this.chunkLength),i=e-ae.CHUNKS_BEHIND,n=e+ae.CHUNKS_AHEAD;for(const[r,a]of this.chunks.entries())if(r<i||r>n){this.scene.remove(a),a.geometry.dispose(),this.chunks.delete(r);const o=this.peakGroups.get(r);o&&(this.scene.remove(o),o.traverse(c=>{c.geometry&&c.geometry.dispose()}),this.peakGroups.delete(r))}for(let r=i;r<=n;r++)this.chunks.has(r)||this._createChunk(r)}_createChunk(t){const e=-t*this.chunkLength,i=e-this.chunkLength,n=(e+i)*.5,r=this.getValleyCenterX(n),a=new ie,o=this.segX+1,c=this.segZ+1,l=o*c,d=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),f=this.map.terrainColors,p=new dt(f.bright),_=new dt(f.shadow),g=new dt(f.track),m=new dt(f.rock),M=new dt(2045524),v=new dt(1641267),x=new dt(7018508),w=new dt(604985),b=[M,v,x,w,new dt(2771576),new dt(3811950),new dt(855859),new dt(7227920),new dt(1380423)],T=new dt,C=this.map.slopeGrade??ae.SLOPE_GRADE,S=this.map.mode==="staged";let y=0;for(let F=0;F<c;F++){const z=F/this.segZ,j=e-z*this.chunkLength,nt=this.getValleyCenterX(j);for(let at=0;at<o;at++){const xt=(at/this.segX-.5)*this.width,V=nt+xt,et=this.getHeight(V,j);d[y*3]=V,d[y*3+1]=et,d[y*3+2]=j,u[y*2]=xt/22,u[y*2+1]=j/22,y++}}y=0;const E=this.segX,A=this.segZ;for(let F=0;F<c;F++){const z=F>0?F-1:0,j=F<A?F+1:A,nt=F/this.segZ,at=e-nt*this.chunkLength,q=at*C,xt=S&&this.chunkProvider?this.chunkProvider(at):null,V=xt&&xt.surfThemeIdx!==void 0?xt.surfThemeIdx:0,et=b[Math.max(0,Math.min(8,V|0))];for(let ut=0;ut<o;ut++){const st=y*3,Et=d[st],Pt=d[st+1],Qt=(ut/this.segX-.5)*this.width,Ft=Math.abs(Qt),ee=Math.sin(Et*.17+at*.19)*.5+.5,B=q-Pt;if(S&&B>10){const R=Math.min(1,(B-10)/36);T.copy(m).lerp(et,R)}else if(Ft>ae.CANYON_HALF_WIDTH+6){const R=Math.min(1,(Ft-(ae.CANYON_HALF_WIDTH+6))/24);T.copy(_).lerp(m,R*(.55+ee*.35))}else Ft<14?T.copy(p).lerp(g,.2+ee*.14):T.copy(p).lerp(_,ee*.38);const pe=ut>0?ut-1:0,zt=ut<E?ut+1:E,Bt=(d[(F*o+pe)*3+1]+d[(F*o+zt)*3+1]+d[(z*o+ut)*3+1]+d[(j*o+ut)*3+1])*.25,Lt=Math.max(0,Bt-Pt),Kt=S&&B>4?.13:.11,Rt=Math.max(.72,Math.min(1,1-Lt*Kt)),k=1-Rt;T.r*=Rt*(1-k*.22),T.g*=Rt*(1-k*.08),T.b*=Rt*(1+k*.1),h[st]=T.r,h[st+1]=T.g,h[st+2]=T.b,y++}}const L=new Uint16Array(this.segZ*this.segX*6);let D=0;for(let F=0;F<this.segZ;F++)for(let z=0;z<this.segX;z++){const j=F*o+z,nt=j+1,at=(F+1)*o+z,q=at+1;L[D++]=j,L[D++]=nt,L[D++]=at,L[D++]=nt,L[D++]=q,L[D++]=at}a.setAttribute("position",new ve(d,3)),a.setAttribute("color",new ve(h,3)),a.setAttribute("uv",new ve(u,2)),a.setIndex(new ve(L,1)),a.computeVertexNormals();const N=new Q(a,this.terrainMat);N.receiveShadow=!0,N.updateMatrix(),N.matrixAutoUpdate=!1,this.scene.add(N),this.chunks.set(t,N);const O=this._createFlankPeaks(t,n,r);this.scene.add(O),this.peakGroups.set(t,O)}_createFlankPeaks(t,e){const i=new Yt,n=Math.abs(t*73856093+19349663),r=this.map.slopeGrade??ae.SLOPE_GRADE,a=this.map.terrainColors,o=c=>{const l=Math.sin(n+c*127.1)*43758.5453;return l-Math.floor(l)};for(let c=-1;c<=1;c+=2)for(let l=0;l<2;l++){const d=e+(o(c*10+l*3)-.5)*this.chunkLength,h=ae.CANYON_HALF_WIDTH+95+o(c*20+l*7)*90,u=this.getValleyCenterX(d)+c*h,f=d*r-15,p=58+o(c*30+l*5)*48,_=115+o(c*40+l*11)*110,g=new bi(p,_,6,3),m=g.attributes.position,M=new Float32Array(m.count*3),v=new dt(a.peakSnow),x=new dt(a.peakTint),w=new dt(a.rock),b=new dt;for(let C=0;C<m.count;C++){const S=m.getX(C),y=m.getY(C),E=m.getZ(C),A=(y+_*.5)/_;if(A<.96&&A>.05){const L=Math.sin(S*.13+E*.17+l)*.12*p*(1-A);m.setX(C,S+L),m.setZ(C,E-L*.7)}A>.58?b.copy(v).lerp(x,(A-.58)*.75):b.copy(w).lerp(v,Math.max(0,(A-.32)/.26)),M[C*3]=b.r,M[C*3+1]=b.g,M[C*3+2]=b.b}g.setAttribute("color",new ve(M,3)),g.computeVertexNormals();const T=new Q(g,this.peakMat);T.position.set(u,f+_*.42,d),T.rotation.y=o(c*50+l)*Math.PI,T.updateMatrix(),T.matrixAutoUpdate=!1,i.add(T)}return i.updateMatrix(),i.matrixAutoUpdate=!1,i}reset(){for(const t of this.chunks.values())this.scene.remove(t),t.geometry.dispose();this.chunks.clear();for(const t of this.peakGroups.values())this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose()});this.peakGroups.clear()}}const Br=["gold","cyan","magenta","mint"];function es(s,t,e,i,n,r=0){const a=s.rand(901+r)*Math.PI*2,o=s.rand(947+r)*Math.PI*2;return c=>t*Math.sin(c/i+a)+e*Math.sin(c/n+o)}function Mn(s,t,e,{step:i,gateHalf:n,swingBase:r,swingVar:a,offset:o=0,gates:c=!0,flip:l=!1,sway:d=null,offsetFn:h=null}){const{zStart:u}=t,{rand:f,playLen:p,safeStart:_}=e;let g=l?-e.curSide:e.curSide;const m=[];for(let M=_;M<=p-22;M+=i){const v=u-M,x=s.terrain.getValleyCenterX(v),w=d?d(M):0,b=h?h(M):o,T=x+b+w+g*(r+f(M+o)*a);m.push({x:T,z:v,halfWidth:n}),c&&s._addSlalomGate(T,v,g>0,n),g*=-1}return m}function Ni(s,t){return-s.terrain.getValleySlopeX(t-12)*.72}function Jv(){const s=[];return{list:s,free(t,e,i,n,r=0,a=0){for(const o of s)if(t+r>o.endZ&&e-r<o.startZ&&Math.abs(i-o.x)<n+o.halfW+a)return!1;return!0},add(t,e,i,n){s.push({startZ:t,endZ:e,x:i,halfW:n})}}}function Qv(s,t,e,i={}){const{length:n=20,halfWidth:r=7,peakHeight:a=5.6,rot:o=0,rings:c=1,ringY:l=9.6}=i;s._addRamp({type:"kicker",x:t,z:e,length:n,halfWidth:r,peakHeight:a,elevOffset:-.3,rotY:o,lipLift:0});const d=e-n-6;for(let h=0;h<c;h++){const u=d-h*7;s._addRing(t,s.terrain.getHeight(t,u)+l+h*3.4,u)}}function tx(s,t){return s+6+Math.max(0,t-1)*7+4}function is(s,t,e,i,n,r=95){const a=n.length||20,o=n.rings||1,c=n.halfWidth||7,l=i-tx(a,o);return t.free(i,l,e,c,r)?(Qv(s,e,i,n),t.add(i,l,e,c),!0):!1}function io(s,t,e,i,n=95){const r=e.z-e.length;return t.free(e.z,r,e.x,i,n)?(s._addRail(e),t.add(e.z,r,e.x,i),!0):!1}function gh(s,t,e,i,n,r,a,o=130){const{zStart:c}=t,{rand:l,playLen:d,trailCorridors:h}=e;for(let u=0;u<n;u++){let f=Math.round(Math.max(90,Math.min(d-200,d*r[u%r.length])));const p=(u+(l(71)>.5?1:0))%2===0?1:-1,_=[18,24,30][Math.floor(l(f+9)*3)],g=s._sampleTrailX(i,c-f)+p*30;let m=!1;for(let v=0;v<8;v++){const x=c-f;if(a.free(x+40,x-_-70,g,12,o*.4)){m=!0;break}if(f+=45,f>d-160)break}if(!m)continue;const M=c-f;a.add(M+40,M-_-70,g,12),s._addForestSideRailPath(i,M,p,{type:"log",shape:l(f+5)>.5?"c_rail":"straight",curveDir:l(f+19)>.5?1:-1,length:_,height:1.05},h)}}function ns(s,t,e,i){s._scatterTerrainStage(t.zStart-(t.index===0?30:14),e.zPlayEnd,e.trailCorridors,{mode:i,stageIdx:t.stageIdx,diff:t.diff})}function ex(s,t,e){const i=s.slice();for(let n=i.length-1;n>0;n--){const r=Math.floor(t(e+n*13.7)*(n+1));[i[n],i[r]]=[i[r],i[n]]}return i}function ix(s,t,e){const{zStart:i,stageIdx:n,diff:r,downhillThemeIdx:a}=t,{rand:o,playLen:c,trailCorridors:l}=e,d=s.terrain,h=Jv();switch(a){case 5:{const u=es(e,16,7,150,62,5),f=Mn(s,t,e,{step:90,gateHalf:8.5,swingBase:5,swingVar:6,sway:u});s._addTrailRibbon(f),l.push(f);let p=0,_=o(55)>.5?1:-1;for(let g=90;g<=c-90;g+=125+Math.floor(o(g+3)*20)){const m=i-g,M=d.getValleyCenterX(m),v=p%4;if(v===0||v===2){_*=-1;const x=40+Math.floor(o(g+7)*14),w=M+_*30,b=m-x;h.free(m,b,w,9,95)&&(s._addRamp({type:_<0?"left_ramp":"right_ramp",x:w,z:m,length:x,halfWidth:9,peakHeight:7+o(g+11)*2.5,elevOffset:-.3,rotY:Ni(s,m),lipLift:0}),h.add(m,b,w,9))}else if(v===1){const x=s._sampleTrailX(f,m),w=o(g+17);is(s,h,x,m,{length:Math.round(20+w*8),halfWidth:7+w*2,peakHeight:+(5.8+w*2.2).toFixed(1),rot:Ni(s,m),rings:1,ringY:10.5})}else{const x=-_;io(s,h,{type:"steel",shape:(p>>2)%2?"rainbow":"box",colorVariant:Br[(p+n)%4],curveDir:x,x:M+x*36,z:m,length:30,height:1.2+(o(g+5)>.6?.5:0),rotY:Ni(s,m)},4)}p++}return ns(s,t,e,"powder_bowl"),!0}case 6:{const u=es(e,14,6,140,58,6),f=Mn(s,t,e,{step:85,gateHalf:8,swingBase:4,swingVar:5,sway:u});s._addTrailRibbon(f),l.push(f);const p=ex(["s_rail","dfd","battleship","double_barrel","rainbow","c_rail","box","straight"],o,600),_={s_rail:36,dfd:34,battleship:32,double_barrel:30,rainbow:28,c_rail:30,box:22,straight:34};let g=0,m=0;for(let M=85;M<=c-90;M+=120+Math.floor(o(M)*11)){const v=i-M,x=s._sampleTrailX(f,v),w=Ni(s,v);if(m%3===2)is(s,h,x,v,{length:20,halfWidth:7,peakHeight:5.6,rot:w});else{const b=p[g%8],T=Br[(g+n)%4];if(b==="c_rail"&&g%2===0)h.free(v,v-30,x,11,95)&&(s._addRail({type:"steel",shape:b,colorVariant:T,curveDir:1,x:x-7,z:v,length:30,height:1.25,rotY:w}),s._addRail({type:"steel",shape:b,colorVariant:Br[(g+1)%4],curveDir:-1,x:x+7,z:v,length:30,height:1.25,rotY:w}),h.add(v,v-30,x,11));else if(b==="double_barrel"){const C=v-28-22;h.free(v,C,x,17,95)&&(s._addRail({type:"steel",shape:b,colorVariant:T,curveDir:1,x:x-11,z:v,length:_[b],height:1.3,rotY:w}),s._addRail({type:"steel",shape:"box",colorVariant:Br[(g+2)%4],curveDir:1,x:x+11,z:v-28,length:22,height:1.1,rotY:w}),h.add(v,C,x,17))}else io(s,h,{type:"steel",shape:b,colorVariant:T,curveDir:o(M+23)>.5?1:-1,x,z:v,length:_[b],height:1.25,rotY:w},5);g++}m++}return ns(s,t,e,"powder_bowl"),!0}case 7:{const u=es(e,14,8,120,48,7),f=Math.max(6.4,8.4-r*1.6),p=Mn(s,t,e,{step:52,gateHalf:f,swingBase:7,swingVar:9,sway:u});p.forEach((_,g)=>{_.halfWidth=f+Math.sin(g*.7+e.rand(31)*6)*1.2}),s._addTrailRibbon(p),l.push(p);for(let _=170;_<=c-120;_+=220+Math.floor(o(_)*30)){const g=i-_,m=(Math.floor(_/220)%2?1:-1)*(5+o(_+2)*3),M=s._sampleTrailX(p,g)+m;is(s,h,M,g,{length:18,halfWidth:6,peakHeight:5+o(_+4),rot:Ni(s,g),rings:2,ringY:9.4},130)}return gh(s,t,e,p,c>800?2:1,[.3,.7],h,130),ns(s,t,e,"boulder_field"),!0}case 8:{const u=es(e,20,6,170,70,8),f=Mn(s,t,e,{step:100,gateHalf:9,swingBase:4,swingVar:6,sway:u});s._addTrailRibbon(f),l.push(f);let p=0;for(let _=130;_<=c-150;_+=170+p%3*14){const g=i-_,m=s._sampleTrailX(f,g),M=Math.min(1,p/4);is(s,h,m,g,{length:Math.round(22+M*4),halfWidth:7.5+M*1.5,peakHeight:+(6.4+M*1).toFixed(1),rot:Ni(s,g),rings:2+(M>.7?1:0),ringY:12},100),p++}return ns(s,t,e,"powder_bowl"),!0}case 9:{const u=o(913)*Math.PI*2,f=es(e,10,5,140,60,9),p=x=>Math.sin(Math.max(0,Math.min(1,x/c))*Math.PI),_=x=>-(8+24*p(x))+f(x)*.6+Math.sin(x/95+u)*4,g=x=>8+24*p(x)+f(x)*.6+Math.sin(x/80+u+1.7)*4,m=Mn(s,t,e,{step:46,gateHalf:6.2,swingBase:2.5,swingVar:4,offsetFn:_}),M=Mn(s,t,e,{step:70,gateHalf:8.2,swingBase:2.5,swingVar:5,offsetFn:g,flip:!0,offset:1});s._addTrailRibbon(m),s._addTrailRibbon(M),l.push(m,M);let v=0;for(let x=190;x<=c-120;x+=240){const w=i-x,b=v%2?M:m,T=s._sampleTrailX(b,w);is(s,h,T,w,{length:19,halfWidth:6,peakHeight:5.2,rot:Ni(s,w)},130),v++}return gh(s,t,e,M,c>800?2:1,[.35,.72],h,130),ns(s,t,e,"dense_timber"),!0}case 10:{const u=es(e,12,8,110,38,10),f=Math.round(36-r*6),p=Mn(s,t,e,{step:f,gateHalf:Math.max(4.6,6.4-r*1.6),swingBase:6,swingVar:6,sway:u});p.forEach((g,m)=>{m%7===5&&(g.x+=m%2?6:-6)}),s._addTrailRibbon(p),l.push(p),[.33,.7].forEach(g=>{const m=i-Math.round(c*g),M=s._sampleTrailX(p,m);is(s,h,M,m,{length:20,halfWidth:6.4,peakHeight:5.4,rot:Ni(s,m)},100)});let _=0;for(let g=230;g<=c-150;g+=260){const m=i-g,M=_%2?1:-1;io(s,h,{type:"steel",shape:_%2?"rainbow":"straight",colorVariant:_%2?"mint":"cyan",curveDir:M,x:d.getValleyCenterX(m)+M*42,z:m,length:28,height:1.2,rotY:Ni(s,m)},4,60),_++}return ns(s,t,e,"chute_slalom"),!0}default:return!1}}function nx(s,t,e){const i=t.surfThemeIdx;if(i<4||i>8)return null;const{diff:n}=t,{rand:r,nomY:a,rampHalfW:o,rampPeakH:c,gapScale:l,sideSpread:d,zStopFilling:h}=e;let{zCur:u,side:f}=e;const p=s.terrain,_=b=>p.getValleyCenterX(b),g=b=>-p.getValleySlopeX(b)*.72,m=u-h,M=(b,T,C)=>s._addRing(b,a(T)+C,T),v=Math.min(35,Math.max(21,l)),x=(b,T,C,S,y,E,A,L,D)=>s._addRamp({type:b,x:T,z:C,length:S,halfWidth:y,peakHeight:E,elevOffset:A,floating:!0,rotY:L,lipLift:D}),w=(b,T,C)=>Math.max(T,Math.min(C,b));if(i===4){const b=Math.round(42+r(40)*20-n*4),T=Math.max(30,Math.min(w(b,42,62),Math.max(30,m))),C=u-T*.5,S=(6+r(41)*6)*f,y=-5.2-r(42)*1.4,E=Math.max(6.4,o-2.4),A=g(C)-f*(.06+r(43)*.06);x("wedge",_(C)+S,u,T,E,E*1.15,y,A,1.3);const L=u-T*.5;M(_(L)+S,L,7.4);const D=u-T-v*.5;M(_(D)+S*.3,D,7.2),u-=T+v,f*=-1}else if(i===5){const b=Math.min(Math.round(72-n*8),Math.max(44,m)),T=u-b*.5,C=Math.sin(r(51)*6.283+b*.1),S=Math.max(8,o-1.2),y=Math.max(S+2.8,d*.65+3)+(C*.5+.5)*3.8,E=g(T),A=f*(.05+r(52)*.05);x("left_ramp",_(T)+y,u,b,S,c,-6,E+A,1.2),x("right_ramp",_(T)-y,u,b,S,c,-6,E+A,1.2);for(const L of[.25,.55,.85]){const D=u-b*L;M(_(D)+Math.sin(L*6+r(53)*6.283)*2,D,8)}u-=b+v,f*=-1}else if(i===6){const b=Math.min(Math.round(66-n*8),Math.max(44,m)),T=u-b*.5,C=g(T),S=Math.max(7.2,o-2),y=Math.min(14,o+1),E=_(T)+f*(d+3);let A=_(T)-f*8.5;const L=Math.max(18,S+y+2);Math.abs(E-A)<L&&(A=E-f*L),x(f>0?"left_ramp":"right_ramp",E,u,b,S,c+1.5,-4.6,C+f*.03,1.4);for(const N of[.35,.7]){const O=u-b*N;M(E-f*2,O,10),M(E+f*1,O-3,10.4)}const D=Math.max(40,b-8);x("wedge",A,u-4,D,y,Math.min(16,y*1.1),-6.6,C,1.1),u-=b+v,f*=-1}else if(i===7){const T=3+Math.floor(r(71)*2.999),C=Math.max(1,Math.floor((m-v)/38)),S=Math.min(T,C),y=.08+r(72)*.06+n*.03;let E=_(u)+f*9,A=u,L=g(A);for(let N=0;N<S;N++){x(f>0?"left_ramp":"right_ramp",E,A,40,o,c,-5.8,L,N===S-1?1.3:.4),(N===1||N===S-1)&&M(E-Math.sin(L)*40*.5-f*Math.cos(L)*4.5,A-Math.cos(L)*40*.5+f*Math.sin(L)*4.5,7.2),E-=Math.sin(L)*38,A-=Math.cos(L)*38;const O=g(A)+w((_(A)-E)*.012,-.35,.35)-f*y*(N+1)*.5;L+=w(O-L,-.2,.2)}const D=A-v*.5;M(E-Math.sin(L)*v*.5,D,7.4),u=Math.min(A-v,u-20),f*=-1}else{const b=Math.min(Math.round(46-n*4),Math.max(38,m)),T=u-b*.5,C=g(T)+f*(.1+r(81)*.1),S=_(T)+f*(5+r(82)*3);x("wedge",S,u,b,o,c,-5.8,C,1.4);const y=n>.5?3:2,E=u-b,A=S-Math.sin(C)*b*.5;for(let L=1;L<=y;L++){const D=L/(y+1),N=E-v*D,O=A-Math.sin(C)*v*D;M(O,N,7.4+Math.sin(D*Math.PI)*1.2-L*.2)}u-=b+v,f*=-1}return{zCur:u,side:f}}function Se(s){const t=Math.sin(s*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function Ti(s,t){const e=s.attributes.position;for(let i=0;i<e.count;i++){const n=e.getX(i),r=e.getY(i),a=e.getZ(i),o=t(n,r,a,i);o&&e.setXYZ(i,o[0],o[1],o[2])}return e.needsUpdate=!0,s.computeVertexNormals(),s}function _e(s,t,e,i,n={}){const{lobes:r=7,scallop:a=.22,droop:o=.32,twist:c=.18,asymX:l=.06,asymZ:d=.05,seed:h=1,topFlatten:u=0,bottomPinch:f=1}=n,p=new bi(s,t,e,i,!1),_=t*.5;return Ti(p,(g,m,M)=>{const v=dd.clamp((m+_)/Math.max(1e-4,t),0,1),x=Math.hypot(g,M),w=Math.atan2(M,g);if(x<1e-4){const N=v>.5?-u*t:0;return[g,m+N,M]}const b=Math.pow(1-v,1.15),T=Math.sin(w*r+h*3.1+v*c*Math.PI*2),C=Math.cos(w*(r+3)-h*5.7+v*2.1),S=Math.sin(g*1.9+m*1.3+M*2.1+h*7.3),y=1+b*(a*T+a*.35*C+.07*S)-(1-v)*(1-f)*.18,E=-b*o*(.55+.45*Math.max(0,T))+.06*S*(1-v),A=l*Math.sin(v*Math.PI*.7+h)*t*v,L=d*Math.cos(v*Math.PI*.6+h*1.7)*t*v,D=v>.72?-(v-.72)*u*t:0;return[g*y+A,m+E+D,M*y+L]})}function Ui(s,t,e,i,n,r,a=0,o=.22){const c=new xs(s,t);return Ti(c,(l,d,h)=>{const u=Math.sin(l*1.35+r*2.7)*Math.cos(h*1.28-r*1.9),f=Math.sin(d*1.75-l*.92+r*4.3),p=Math.cos(h*2.25+d*1.45+r*6.1),g=1+(Math.abs(u)*-o*.55+f*o*.65+p*.1);let m=l*g*e,M=d*g*i,v=h*g*n;if(a>0&&M>s*i*.35){const x=s*i*.35;M=x+(M-x)*(1-a)}if(M<-s*i*.55){const x=-s*i*.55;M=x+(M-x)*.58}return[m,M,v]})}function yn(s,t,e,i,n,r=.22){const a=new Xi(s,10,6,0,Math.PI*2,0,Math.PI*.62);return Ti(a,(o,c,l)=>{const d=Math.atan2(l,o),h=Math.hypot(o,l)/Math.max(1e-4,s),u=Math.sin(d*5+n*2.9)*.13+Math.cos(d*3-n*4.1)*.08,f=Math.sin(o*2.1+l*1.8+n)*.06,p=1+h*u,_=-Math.pow(h,1.8)*r*s*(.65+.35*Math.sin(d*4+n));return[o*p*t,c*e+_+f*s*e,l*p*i]})}function Us(s,t,e,i,n,r){const a=new xs(s,t);return Ti(a,(o,c,l)=>{const d=Math.sin(o*1.8+c*1.2+r*3.1),h=Math.cos(l*1.9-c*1.4+r*5.7),u=Math.sin(o*2.7-l*2.3+r*1.9),f=1+d*.14+h*.1+u*.06,p=c<0?.72:1;return[o*f*e,c*f*i*p,l*f*n]})}function no(s,t,e,i=10,n=7,r=1){const a=new di(s),o=new ui(a,i,1,n,!1),c=o.attributes.position,l=new I,d=new I,h=n+1;for(let u=0;u<=i;u++){const f=u/i;a.getPointAt(f,l);const p=f<.28?Math.pow(1-f/.28,1.7)*.42:0,_=dd.lerp(t,e,f)*(1+p);for(let g=0;g<h;g++){const m=u*h+g;d.fromBufferAttribute(c,m).sub(l);const M=1+Math.sin(g*2.1+f*8+r*3.7)*.06;d.multiplyScalar(_*M).add(l),c.setXYZ(m,d.x,d.y,d.z)}}return c.needsUpdate=!0,o.computeVertexNormals(),o}function Sn(s,t,e,i=6,n=.18,r=1){const a=new qe(t,s,e,i,4,!1);return a.translate(0,e*.5,0),Ti(a,(o,c,l)=>{const d=c/Math.max(1e-4,e),h=Math.sin(d*Math.PI*1.15+r)*n*e*d,u=Math.cos(d*Math.PI*.9-r*1.7)*n*.45*e*d;return[o+h,c,l+u]})}function sx(){if(typeof document>"u")return null;const s=128,t=256,e=document.createElement("canvas");e.width=s,e.height=t;const i=e.getContext("2d");if(!i)return null;const n=i.createLinearGradient(0,0,s,0);n.addColorStop(0,"#d9d1c2"),n.addColorStop(.28,"#f1ece2"),n.addColorStop(.62,"#ebe4d6"),n.addColorStop(1,"#d6cebe"),i.fillStyle=n,i.fillRect(0,0,s,t);for(let o=0;o<65;o++){const c=Se(o*3.1+1.4)*s,l=.03+Se(o*7.2)*.05;i.fillStyle=o%2===0?`rgba(120,108,92,${l})`:`rgba(255,252,244,${l+.02})`,i.fillRect(c,0,1+Se(o*2.3)*2.5,t)}for(let o=0;o<95;o++){const c=Se(o*11.3+2.1)*s,l=Se(o*5.7+9.4)*t,d=6+Se(o*13.7)*24,h=1.2+Se(o*4.9)*2.4,u=Math.floor(38+Se(o*8.1)*34);i.fillStyle=`rgba(${u},${u-4},${u-10},${.55+Se(o*6.3)*.35})`,i.beginPath(),i.ellipse(c,l,d*.5,h*.5,(Se(o*2.9)-.5)*.08,0,Math.PI*2),i.fill()}for(let o=0;o<9;o++){const c=12+Se(o*19.1+4.2)*(s-24),l=18+Se(o*17.3+1.8)*(t-36),d=8+Se(o*3.7)*12,h=5+Se(o*5.1)*8;i.fillStyle="rgba(42,35,30,0.82)",i.beginPath(),i.ellipse(c,l,d*.5,h*.5,(Se(o)-.5)*.25,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(92,78,64,0.45)",i.lineWidth=1.5,i.beginPath(),i.ellipse(c,l,d*.65,h*.68,0,0,Math.PI*2),i.stroke()}for(let o=0;o<24;o++){const c=Se(o*23.1+8.3)*s,l=Se(o*14.9+5.1)*t,d=2+Se(o*6.7)*5;i.fillStyle=`rgba(116,132,102,${.18+Se(o*9.2)*.2})`,i.beginPath(),i.arc(c,l,d,0,Math.PI*2),i.fill()}const r=i.createLinearGradient(0,t*.78,0,t);r.addColorStop(0,"rgba(48,40,34,0)"),r.addColorStop(1,"rgba(44,36,30,0.58)"),i.fillStyle=r,i.fillRect(0,t*.78,s,t*.22);const a=new ri(e);return a.wrapS=ke,a.wrapT=ke,a.colorSpace=Ce,a.needsUpdate=!0,a}function rx(){if(typeof document>"u")return null;const s=64,t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d");if(!e)return null;const i=s*.5,n=s*.5;e.fillStyle="#c9a374",e.fillRect(0,0,s,s);const r=9;for(let o=r;o>=1;o--){const c=o/r*(s*.49);e.fillStyle=o%2===0?"#c49867":"#d5b286",e.beginPath(),e.arc(i,n,c,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(116,78,44,0.38)",e.lineWidth=1,e.stroke()}e.strokeStyle="#4e3727",e.lineWidth=4,e.beginPath(),e.arc(i,n,s*.47,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(72,48,28,0.45)",e.lineWidth=1.2,e.beginPath(),e.moveTo(i,n),e.lineTo(i+s*.34,n-s*.14),e.stroke();const a=new ri(t);return a.colorSpace=Ce,a.needsUpdate=!0,a}class ax{constructor(t={}){this.sharedMats=t||{},this.graphicsMode="enhanced",this._sharedGeos=new Set,this._internalMats=new Set,this._internalTex=new Set,this._buildMaterials(),this._buildGeometries()}_regGeo(t){return this._sharedGeos.add(t),t}_regMat(t){return this._internalMats.add(t),t}_regTex(t){return t&&this._internalTex.add(t),t}_buildMaterials(){const t=this.sharedMats;this.trunkMat=t.trunkMat||this._regMat(new vt({color:4928550,roughness:.9})),this.pineMat=t.pineMat||this._regMat(new vt({color:1920318,roughness:.82,flatShading:!0})),this.pineMatAlt=t.pineMatAlt||this._regMat(new vt({color:1391921,roughness:.85,flatShading:!0})),this.pineSnowMat=t.pineSnowMat||this._regMat(new vt({color:15661055,roughness:.72,flatShading:!0})),this.rockMat=t.rockMat||this._regMat(new vt({color:6056828,roughness:.88,flatShading:!0})),this.iceCrystalMat=t.iceCrystalMat||this._regMat(new vt({color:10542335,roughness:.18,metalness:.1,flatShading:!0})),this.contactShadowMat=t.contactShadowMat||this._regMat(new De({color:1782608,transparent:!0,opacity:.24,depthWrite:!1})),this._birchTex=this._regTex(sx()),this.birchBarkMat=this._regMat(new vt({color:16052454,map:this._birchTex||null,roughness:.84,metalness:0})),this.birchLeafMats=[this._regMat(new vt({color:14256683,roughness:.82,flatShading:!0})),this._regMat(new vt({color:15382843,roughness:.78,flatShading:!0})),this._regMat(new vt({color:12081700,roughness:.84,flatShading:!0}))],this.spruceMat=this._regMat(new vt({color:1787712,roughness:.84,flatShading:!0})),this.spruceMatDark=this._regMat(new vt({color:1325106,roughness:.88,flatShading:!0})),this.firMat=this._regMat(new vt({color:2970692,roughness:.86,flatShading:!0})),this.firMatDark=this._regMat(new vt({color:2179124,roughness:.89,flatShading:!0})),this.hemlockMat=this._regMat(new vt({color:1586221,roughness:.88,flatShading:!0})),this.juniperMat=this._regMat(new vt({color:3494970,roughness:.9,flatShading:!0})),this.snagBarkMat=this._regMat(new vt({color:7564130,roughness:.94,metalness:0,flatShading:!0})),this._woodRingTex=this._regTex(rx()),this.stumpTopMat=this._regMat(new vt({color:14663830,map:this._woodRingTex||null,roughness:.86,metalness:0})),this.slateMat=this._regMat(new vt({color:4542558,roughness:.62,metalness:.08,flatShading:!0})),this.graniteAltMat=this._regMat(new vt({color:6779003,roughness:.86,metalness:.02,flatShading:!0})),this.erraticMat=this._regMat(new vt({color:8694468,roughness:.34,metalness:.14,flatShading:!0})),this.snowCrustMat=this._regMat(new vt({color:16054524,roughness:.68,metalness:0,emissive:1715524,emissiveIntensity:.16,flatShading:!0})),this.iceShardMat=this._regMat(new vt({color:11461631,roughness:.15,metalness:.08,transparent:!0,opacity:.78,emissive:3899048,emissiveIntensity:.24,flatShading:!0}))}_buildGeometries(){if(this.sharedMats.shadowDiscGeo)this.shadowDiscGeo=this.sharedMats.shadowDiscGeo;else{const t=new Wi(1,1);t.rotateX(-Math.PI/2),this.shadowDiscGeo=this._regGeo(t)}this.spruceTrunkGeo=this._regGeo(Sn(.46,.22,8.6,7,.025,1.3)),this.spruceTrunkGeo.translate(0,-1.65,0),this.firTrunkGeo=this._regGeo(Sn(.56,.28,6.2,7,.02,2.7)),this.firTrunkGeo.translate(0,-1.55,0),this.birchTrunkGeo=this._regGeo(no([new I(0,-1.6,0),new I(.08,.7,.04),new I(-.14,2.9,.12),new I(.22,4.9,-.05),new I(.36,6.3,-.1)],.3,.1,7,5,1.9)),this.birchTwinGeo=this._regGeo(no([new I(-.12,-1.55,.05),new I(-.36,.65,.18),new I(-.78,2.4,.32),new I(-1.05,4.2,.22),new I(-1.12,5.15,.1)],.22,.08,6,5,4.1)),this.birchBranchGeo=this._regGeo(Sn(.09,.035,1.85,5,.16,3.2)),this.snagTrunkGeo=this._regGeo(no([new I(0,-1.65,0),new I(.14,.8,-.06),new I(-.22,2.9,.18),new I(.16,5.1,.08),new I(-.12,7.1,-.18),new I(-.28,8.2,-.22)],.44,.11,8,5,5.8)),this.snagBranchLongGeo=this._regGeo(Sn(.13,.03,2.45,5,.24,6.1)),this.snagBranchShortGeo=this._regGeo(Sn(.1,.025,1.45,4,.28,8.4)),this.snagTwigGeo=this._regGeo(Sn(.05,.015,.82,4,.3,10.2)),this.stumpBodyGeo=this._regGeo(Ti(new qe(.76,1.08,2.75,7,3,!1),(t,e,i)=>{const n=(e+1.375)/2.75,r=Math.atan2(i,t),a=n<.45?Math.pow(1-n/.45,1.5)*.28:0,o=Math.sin(r*5+1.2)*(.09+a*.7)+Math.cos(r*3-.6)*.06;return[t*(1+o),e,i*(1+o)]})),this.stumpBodyGeo.translate(0,-.075,0),this.stumpTopGeo=this._regGeo(new qe(.74,.74,.09,7)),this.stumpSplinterGeo=this._regGeo(Sn(.24,.04,.85,5,.14,11.7)),this.spruceTiers=[this._regGeo(_e(2.38,3.6,8,2,{lobes:7,scallop:.24,droop:.36,seed:1.1})),this._regGeo(_e(2.04,3.35,8,2,{lobes:7,scallop:.23,droop:.34,seed:2.3})),this._regGeo(_e(1.66,3.05,7,2,{lobes:6,scallop:.22,droop:.3,seed:3.7})),this._regGeo(_e(1.26,2.75,7,2,{lobes:6,scallop:.2,droop:.24,seed:5.1})),this._regGeo(_e(.86,2.45,6,2,{lobes:5,scallop:.16,droop:.18,seed:6.4}))],this.spruceCaps=[this._regGeo(_e(1.92,1.55,7,2,{lobes:7,scallop:.24,droop:.3,topFlatten:.08,seed:1.9})),this._regGeo(_e(1.52,1.45,7,2,{lobes:6,scallop:.22,droop:.28,topFlatten:.06,seed:3.3})),this._regGeo(_e(1.12,1.38,6,2,{lobes:6,scallop:.2,droop:.24,seed:4.9})),this._regGeo(_e(.76,1.75,6,2,{lobes:5,scallop:.16,droop:.16,seed:6.7}))],this.firTiers=[this._regGeo(_e(3.25,2.75,9,2,{lobes:8,scallop:.26,droop:.48,seed:2.1})),this._regGeo(_e(2.68,2.65,8,2,{lobes:7,scallop:.25,droop:.44,seed:3.9})),this._regGeo(_e(2.04,2.45,7,2,{lobes:6,scallop:.22,droop:.38,seed:5.5})),this._regGeo(_e(1.36,2.25,6,2,{lobes:5,scallop:.18,droop:.28,seed:7.2}))],this.firTopSnowGeo=this._regGeo(_e(1.32,1.9,7,2,{lobes:6,scallop:.22,droop:.36,topFlatten:.14,seed:8.1})),this.firPillowGeo=this._regGeo(yn(1.15,1.25,.52,1.05,3.4,.28)),this.hemlockTiers=[this._regGeo(_e(2.72,2.4,8,2,{lobes:7,scallop:.24,droop:.42,seed:4.1})),this._regGeo(_e(2.18,2.2,8,2,{lobes:7,scallop:.23,droop:.38,seed:5.6})),this._regGeo(_e(1.62,2,7,2,{lobes:6,scallop:.21,droop:.32,seed:6.9})),this._regGeo(_e(1.06,1.85,6,2,{lobes:5,scallop:.18,droop:.24,seed:8.2}))],this.hemlockSnowTiers=[this._regGeo(_e(2.62,1.55,8,2,{lobes:7,scallop:.26,droop:.42,topFlatten:.12,seed:4.4})),this._regGeo(_e(2.14,1.48,8,2,{lobes:7,scallop:.25,droop:.4,topFlatten:.1,seed:5.9})),this._regGeo(_e(1.62,1.42,7,2,{lobes:6,scallop:.23,droop:.34,topFlatten:.08,seed:7.2})),this._regGeo(_e(1.16,1.65,6,2,{lobes:5,scallop:.2,droop:.28,seed:8.6}))],this.birchPuffLargeGeo=this._regGeo(Us(1.52,1,1.12,.96,1.04,2.4)),this.birchPuffMedGeo=this._regGeo(Us(1.18,1,1.05,.92,1.12,5.1)),this.birchPuffSmallGeo=this._regGeo(Us(.86,1,1.08,.85,.98,7.8)),this.juniperPuffMainGeo=this._regGeo(Us(1.28,1,1.24,.72,1.16,3.3)),this.juniperPuffSideGeo=this._regGeo(Us(.95,1,1.18,.65,1.12,6.2)),this.juniperSnowGeo=this._regGeo(yn(.95,1.15,.38,1.02,5.4,.22)),this.graniteHeroGeo=this._regGeo(Ui(2.05,1,1.16,.98,1.02,1.7,.34,.22)),this.graniteCapGeo=this._regGeo(yn(1.88,1.12,.44,.96,2.2,.26)),this.slateSlabGeo=this._regGeo(Ui(2.25,1,1.48,.56,.88,4.3,.62,.28)),this.slateSnowRidgeGeo=this._regGeo(yn(1.72,1.42,.24,.58,4.9,.16)),this.spireBaseGeo=this._regGeo(Ui(1.55,1,1.18,.68,1.08,7.1,.38,.26)),this.spireShaftGeo=this._regGeo(Ti(new qe(.42,1.16,6.4,7,5,!1),(t,e,i)=>{const n=(e+3.2)/6.4,r=Math.atan2(i,t),a=Math.sin(r*4+n*5.2+2.1)*.22+Math.cos(r*3-n*3.7)*.15,o=n>.44&&n<.62?.8:1,c=Math.sin(n*Math.PI*.85)*.48+n*.24,l=Math.cos(n*Math.PI*.7)*.22;return[t*(1+a)*o+c,e,i*(1+a)*o+l]})),this.spireNotchSnowGeo=this._regGeo(yn(.84,1.06,.38,.92,9.2,.24)),this.clusterRockAGeo=this._regGeo(Ui(1.18,1,1.08,.86,.96,8.3,.25,.24)),this.clusterRockBGeo=this._regGeo(Ui(.92,0,1.24,.76,.94,11.4,.35,.26)),this.clusterPebbleGeo=this._regGeo(Ui(.62,0,1.15,.68,.98,13.7,.2,.22)),this.erraticGeo=this._regGeo(Ui(1.88,0,1.14,1.24,.92,6.4,.18,.32)),this.erraticSnowGeo=this._regGeo(yn(1.36,1.04,.36,.84,7.6,.2)),this.driftMoundGeo=this._regGeo(Ti(new Xi(2.4,10,6,0,Math.PI*2,0,Math.PI*.62),(t,e,i)=>{const n=Math.atan2(i,t),r=1+Math.sin(n*2+.8)*.16+Math.cos(t*.9+i*.7)*.08;return[t*r*1.25,e*.82,i*r*1.02]})),this.driftFaceRockGeo=this._regGeo(Ui(1.52,1,1.12,.94,.72,14.2,.22,.28)),this.powderDriftGeo=this._regGeo(Ti(new Xi(1.65,10,6,0,Math.PI*2,0,Math.PI*.56),(t,e,i)=>{const n=Math.cos(i*1.5)*.12+Math.sin(t*.85+1.1)*.09,r=1-Math.min(.45,Math.abs(t)*.18);return[t*1.85,Math.max(-.28,e*.44*r+n*.35),i*.76]})),this.iceShardGeo=this._regGeo(Ti(new bi(.44,2.35,5,2,!1),(t,e,i)=>{const n=(e+1.175)/2.35,r=n<.2?.82+n:1;return[t*1.18*r,e,i*.68*r]})),this.iceShardGeo.translate(0,.82,0),this.cairnStoneGeo=this._regGeo(Ui(.56,0,1.32,.46,1.12,16.5,.68,.16)),this.cairnTuftGeo=this._regGeo(yn(.32,1.1,.46,.98,17.9,.12))}isSharedGeo(t){return this._sharedGeos.has(t)}setGraphicsMode(t){this.graphicsMode=t==="enhanced"?"enhanced":"classic";const e=this.graphicsMode==="enhanced";this.slateMat.roughness=e?.56:.76,this.erraticMat.roughness=e?.3:.52,this.snowCrustMat.emissiveIntensity=e?.16:.08,this.iceShardMat.opacity=e?.78:.66}_addContactShadow(t,e,i,n){const r=new Q(this.shadowDiscGeo,this.contactShadowMat);return r.position.y=.06/Math.max(.25,i),r.scale.set(e,1,e),r.castShadow=!1,r.receiveShadow=!1,r.userData.isContactShadow=!0,r.visible=!!n,t.add(r),r}_makeMesh(t,e,{cast:i=!1,receive:n=!1,enhancedOnly:r=!1,isEnhanced:a=!0}={}){const o=new Q(t,e);return o.castShadow=i,o.receiveShadow=n,r&&(o.userData.enhancedOnly=!0,o.visible=!!a),o}_freezeChildMatrices(t){for(let e=0;e<t.children.length;e++){const i=t.children[e];i.updateMatrix(),i.matrixAutoUpdate=!1}}createTree(t="tall_spruce",e=1,i=.5,n=.5,r=!0){const a=new Yt,o=!!r,c=Math.max(.2,e);let l=.52,d=2.7,h=10.5;switch(t){case"tall_spruce":{l=.52,d=2.7,h=13;const u=this._makeMesh(this.spruceTrunkGeo,this.trunkMat,{cast:!0});a.add(u);const f=[2.6,4.9,7.1,9.2,11.2],p=(i-.5)*.06,_=(n-.5)*.06;for(let m=0;m<this.spruceTiers.length;m++){const M=m%2===0?this.spruceMat:this.spruceMatDark,v=m===0,x=this._makeMesh(this.spruceTiers[m],M,{cast:m===1,enhancedOnly:v,isEnhanced:o});x.position.set(p*(m+1)*1.4,f[m],_*(m+1)*1.4),x.rotation.y=i*Math.PI*2+m*.88,x.rotation.x=_*.4,x.rotation.z=-p*.4,a.add(x)}const g=[5.95,8.05,10.05,12.15];for(let m=0;m<this.spruceCaps.length;m++){const M=this._makeMesh(this.spruceCaps[m],this.snowCrustMat,{enhancedOnly:m<2,isEnhanced:o});M.position.set(p*(m+2.2)*1.4,g[m],_*(m+2.2)*1.4),M.rotation.y=i*Math.PI*2+(m+1)*.88+.14,a.add(M)}this._addContactShadow(a,5.4,c,o);break}case"broad_fir":{l=.6,d=3.4,h=9;const u=this._makeMesh(this.firTrunkGeo,this.trunkMat,{cast:!0});a.add(u);const f=[2.25,4.1,5.85,7.55];for(let m=0;m<this.firTiers.length;m++){const M=m%2===0?this.firMat:this.firMatDark,v=this._makeMesh(this.firTiers[m],M,{cast:m===1,enhancedOnly:m===0,isEnhanced:o}),x=Math.sin(i*6.28+m*2.1)*(.22-m*.04),w=Math.cos(n*6.28+m*1.9)*(.22-m*.04);v.position.set(x,f[m],w),v.rotation.y=n*Math.PI*2+m*1.05,v.rotation.x=Math.sin(m+i*5)*.065,v.rotation.z=Math.cos(m+n*5)*.065,a.add(v)}const p=this._makeMesh(this.firTopSnowGeo,this.snowCrustMat);p.position.set((i-.5)*.16,8.25,(n-.5)*.16),p.rotation.y=i*Math.PI*2,a.add(p);const _=this._makeMesh(this.firPillowGeo,this.snowCrustMat,{enhancedOnly:!0,isEnhanced:o});_.position.set(1.05,5.05,.45),_.rotation.set(.18,i*3.1,-.22),a.add(_);const g=this._makeMesh(this.firPillowGeo,this.snowCrustMat,{enhancedOnly:!0,isEnhanced:o});g.position.set(-1.15,3.25,-.62),g.scale.setScalar(1.08),g.rotation.set(-.2,n*3.4,.24),a.add(g),this._addContactShadow(a,6.8,c,o);break}case"snow_hemlock":{l=.56,d=2.95,h=8.9;const u=this._makeMesh(this.firTrunkGeo,this.trunkMat,{cast:!0});u.scale.set(.84,1.06,.84),a.add(u);const f=(i-.5)*.08,p=[2.15,3.95,5.75,7.45];for(let _=0;_<this.hemlockTiers.length;_++){const g=this._makeMesh(this.hemlockTiers[_],this.hemlockMat,{cast:_===1,enhancedOnly:_===0,isEnhanced:o});g.position.set(f*(_+1),p[_],0),g.rotation.y=i*Math.PI*2+_*.92,a.add(g);const m=this._makeMesh(this.hemlockSnowTiers[_],this.snowCrustMat,{enhancedOnly:_===0,isEnhanced:o});m.position.set(f*(_+1),p[_]+.58,0),m.rotation.y=i*Math.PI*2+_*.92+.1,a.add(m)}this._addContactShadow(a,5.9,c,o);break}case"alpine_birch":{const u=i>.44;l=u?.64:.46,d=u?2.8:2.3,h=9;const f=Math.min(2,Math.floor(n*3)),p=this.birchLeafMats[f],_=this.birchLeafMats[(f+1)%3],g=this._makeMesh(this.birchTrunkGeo,this.birchBarkMat,{cast:!0});a.add(g);const m=this._makeMesh(this.birchBranchGeo,this.birchBarkMat);m.position.set(.08,4.35,-.02),m.rotation.set(.28,i*2.2,-.68),a.add(m);const M=this._makeMesh(this.birchBranchGeo,this.birchBarkMat,{enhancedOnly:!0,isEnhanced:o});M.position.set(.24,5.1,-.06),M.scale.setScalar(.78),M.rotation.set(-.32,n*3.1,.58),a.add(M);const v=[{geo:this.birchPuffLargeGeo,mat:p,pos:[.35,6.75,-.08],rot:[.1,i*4,.08]},{geo:this.birchPuffMedGeo,mat:_,pos:[1.18,5.72,.25],rot:[.15,n*5,-.14]},{geo:this.birchPuffMedGeo,mat:p,pos:[-.42,6.1,-.45],rot:[-.1,i*2,.12]},{geo:this.birchPuffSmallGeo,mat:_,pos:[.55,8.05,-.15],rot:[.2,n*3,-.1],enhOnly:!0},{geo:this.birchPuffSmallGeo,mat:p,pos:[.1,5.3,.65],rot:[-.12,i*6,.18],enhOnly:!0}];for(const x of v){const w=this._makeMesh(x.geo,x.mat,{enhancedOnly:!!x.enhOnly,isEnhanced:o});w.position.set(x.pos[0],x.pos[1],x.pos[2]),w.rotation.set(x.rot[0],x.rot[1],x.rot[2]),a.add(w)}if(u){const x=this._makeMesh(this.birchTwinGeo,this.birchBarkMat);a.add(x);const w=this._makeMesh(this.birchPuffMedGeo,_);w.position.set(-1.12,5.45,.12),w.rotation.set(.08,n*4.5,.16),a.add(w);const b=this._makeMesh(this.birchPuffSmallGeo,p,{enhancedOnly:!0,isEnhanced:o});b.position.set(-1.62,4.75,.42),b.rotation.set(-.14,i*5.2,.22),a.add(b)}this._addContactShadow(a,u?5.6:4.6,c,o);break}case"dead_snag":{l=.44,d=1.7,h=8.25;const u=this._makeMesh(this.snagTrunkGeo,this.snagBarkMat,{cast:!0});a.add(u);const f=[{geo:this.snagBranchLongGeo,pos:[-.14,2.75,.14],rot:[.22,.4+i*.8,.78]},{geo:this.snagBranchLongGeo,pos:[.1,4.35,.08],rot:[-.18,2.9+n*.7,-.72]},{geo:this.snagBranchShortGeo,pos:[.06,5.55,.04],rot:[.35,1.8+i*1.1,.65]},{geo:this.snagBranchShortGeo,pos:[-.1,6.75,-.14],rot:[-.28,4.6+n*.9,-.58]},{geo:this.snagTwigGeo,pos:[-.85,3.65,.35],rot:[.15,.6,.42],enhOnly:!0}];for(const _ of f){const g=this._makeMesh(_.geo,this.snagBarkMat,{enhancedOnly:!!_.enhOnly,isEnhanced:o});g.position.set(_.pos[0],_.pos[1],_.pos[2]),g.rotation.set(_.rot[0],_.rot[1],_.rot[2]),a.add(g)}const p=this._makeMesh(this.cairnTuftGeo,this.snowCrustMat,{cast:!1,enhancedOnly:!0,isEnhanced:o});p.position.set(-.34,2.98,.18),p.scale.set(1.25,.75,1),a.add(p),this._addContactShadow(a,3.4,c,o);break}case"mountain_juniper":{l=.68,d=2.2,h=1.25;const u=this._makeMesh(this.juniperPuffMainGeo,this.juniperMat);u.position.set(0,.12,0),u.rotation.y=i*Math.PI*2,a.add(u);const f=this._makeMesh(this.juniperPuffSideGeo,this.firMatDark);f.position.set(.95,-.05,.48),f.rotation.y=n*Math.PI*2,a.add(f);const p=this._makeMesh(this.juniperPuffSideGeo,this.juniperMat);p.position.set(-.88,-.1,-.36),p.scale.set(1.06,.92,1.04),p.rotation.y=(i+n)*Math.PI,a.add(p);const _=this._makeMesh(this.stumpBodyGeo,this.firMatDark,{cast:!1});_.position.set(0,-.45,0),_.scale.set(.9,.72,.9),a.add(_);const g=this._makeMesh(this.juniperSnowGeo,this.snowCrustMat,{cast:!1});g.position.set(.08,.86,-.04),g.rotation.y=i*4.2,a.add(g);const m=this._makeMesh(this.juniperSnowGeo,this.snowCrustMat,{cast:!1,enhancedOnly:!0,isEnhanced:o});m.position.set(.92,.56,.45),m.scale.setScalar(.72),m.rotation.y=n*5,a.add(m),this._addContactShadow(a,4.4,c,o);break}case"pine_stump":{l=.72,d=1.5,h=1.8;const u=this._makeMesh(this.stumpBodyGeo,this.trunkMat);u.rotation.y=i*Math.PI*2,a.add(u);const f=this._makeMesh(this.stumpTopGeo,this.stumpTopMat);f.position.y=1.29,f.rotation.set(.06,n*Math.PI*2,-.04),a.add(f);const p=this._makeMesh(this.stumpSplinterGeo,this.trunkMat,{enhancedOnly:!0,isEnhanced:o});p.position.set(-.56,.92,.16),p.rotation.set(.08,i*2,.2),a.add(p);const _=this._makeMesh(this.cairnTuftGeo,this.snowCrustMat,{cast:!1});_.position.set(.24,1.38,-.08),_.scale.set(1.75,1.15,1.55),_.rotation.y=n*3.1,a.add(_),this._addContactShadow(a,3,c,o);break}default:return this.createTree("tall_spruce",e,i,n,r)}return this._freezeChildMatrices(a),a.scale.setScalar(c),{mesh:a,radius:l*c,shadowRadius:d*c,height:h*c,type:"tree",groundOffset:0}}createRock(t="granite_boulder",e=1,i=.5,n=.5,r=!0){const a=new Yt,o=!!r,c=Math.max(.2,e);let l=1.42,d=2.24,h=1,u=2.6;switch(t){case"granite_boulder":{h=.8,l=1.42,d=2.8*h,u=2.5;const p=i>.5?this.rockMat:this.graniteAltMat,_=this._makeMesh(this.graniteHeroGeo,p,{cast:!0,receive:!0});_.position.y=.16,_.rotation.set((i-.5)*.16,n*Math.PI*2,(n-.5)*.14),a.add(_);const g=this._makeMesh(this.graniteCapGeo,this.snowCrustMat);g.position.set((i-.5)*.15,1.36,(n-.5)*.15),g.rotation.set(.06,n*Math.PI*2+.18,-.05),a.add(g);const m=this._makeMesh(this.clusterPebbleGeo,this.slateMat,{cast:!1,enhancedOnly:!0,isEnhanced:o});m.position.set(1.85,-.18,.95),m.rotation.set(.2,i*4,.3),a.add(m),this._addContactShadow(a,5.6,c*h,o);break}case"slate_slab":{h=.72,l=1.44,d=3.4*h,u=2.9;const p=this._makeMesh(this.slateSlabGeo,this.slateMat,{cast:!0,receive:!0});p.position.y=.32,p.rotation.set(.32+(i-.5)*.12,n*Math.PI*2,-.18),a.add(p);const _=this._makeMesh(this.clusterRockAGeo,this.slateMat,{cast:!1});_.position.set(0,-.58,0),_.scale.set(1.5,.85,1.05),a.add(_);const g=this._makeMesh(this.slateSnowRidgeGeo,this.snowCrustMat,{cast:!1});g.position.set(0,1.14,-.25),g.rotation.set(.32,n*Math.PI*2,-.18),a.add(g),this._addContactShadow(a,6.8,c*h,o);break}case"jagged_spire":{h=.9,l=1.12,d=2.2*h,u=5.35;const p=this._makeMesh(this.spireBaseGeo,this.slateMat);p.position.y=-.55,p.rotation.y=i*Math.PI*2,a.add(p);const _=this._makeMesh(this.spireShaftGeo,this.rockMat,{cast:!0,receive:!0});_.position.y=2.05,_.rotation.set((i-.5)*.12,n*Math.PI*2,(n-.5)*.16),a.add(_);const g=this._makeMesh(this.spireNotchSnowGeo,this.snowCrustMat,{cast:!1});g.position.set(.28,2.75,.08),g.rotation.set(.18,i*4.5,-.24),a.add(g),this._addContactShadow(a,4.4,c*h,o);break}case"boulder_cluster":{h=.82,l=1.5,d=3.2*h,u=2.25;const p=this._makeMesh(this.graniteHeroGeo,this.rockMat,{cast:!0,receive:!0});p.position.set(-.22,.35,-.12),p.scale.setScalar(.92),p.rotation.y=i*Math.PI*2,a.add(p);const _=this._makeMesh(this.graniteCapGeo,this.snowCrustMat);_.position.set(-.22,1.46,-.12),_.scale.setScalar(.9),_.rotation.y=i*Math.PI*2,a.add(_);const g=this._makeMesh(this.clusterRockAGeo,this.graniteAltMat);g.position.set(1.75,-.1,.72),g.rotation.set(.22,n*Math.PI*2,-.28),a.add(g);const m=this._makeMesh(this.clusterRockBGeo,this.slateMat);m.position.set(-1.55,-.22,1.28),m.rotation.set(-.18,i*4.2,.32),a.add(m);const M=this._makeMesh(this.clusterPebbleGeo,this.rockMat,{cast:!1,enhancedOnly:!0,isEnhanced:o});M.position.set(.92,-.32,-1.65),M.rotation.set(.3,n*5.1,.14),a.add(M),this._addContactShadow(a,6.4,c*h,o);break}case"glacial_erratic":{h=.92,l=1.24,d=2.6*h,u=3.25;const p=this._makeMesh(this.erraticGeo,this.erraticMat,{cast:!0,receive:!0});p.position.y=.55,p.rotation.set(.14+(i-.5)*.18,n*Math.PI*2,-.16),a.add(p);const _=this._makeMesh(this.erraticSnowGeo,this.snowCrustMat,{cast:!1});_.position.set(.1,2.28,-.05),_.rotation.set(.18,n*Math.PI*2+.35,-.2),a.add(_),this._addContactShadow(a,5.2,c*h,o);break}case"snow_drift_rock":{h=.68,l=1.5,d=3.1*h,u=1.9;const p=this._makeMesh(this.driftMoundGeo,this.snowCrustMat);p.position.set(-.28,-.18,0),p.rotation.y=i*Math.PI*2,a.add(p);const _=this._makeMesh(this.driftMoundGeo,this.snowCrustMat,{cast:!1});_.position.set(-.28,-1.25,0),_.scale.set(.94,.72,.94),a.add(_);const g=this._makeMesh(this.driftFaceRockGeo,this.slateMat,{cast:!0,receive:!0});g.position.set(.95,.18,.32),g.rotation.set(.12,.6+i*Math.PI*.4,-.26),a.add(g),this._addContactShadow(a,6.2,c*h,o);break}default:return this.createRock("granite_boulder",e,i,n,r)}const f=c*h;return this._freezeChildMatrices(a),a.scale.setScalar(f),{mesh:a,radius:l*c,shadowRadius:d*c,height:u*f,type:"rock",groundOffset:0}}createAmbientProp(t="powder_drift",e=1,i=.5,n=.5){const r=new Yt,a=Math.max(.2,e);switch(t){case"powder_drift":{const o=this._makeMesh(this.powderDriftGeo,this.snowCrustMat,{cast:!1,receive:!1});o.position.y=-.16,o.rotation.y=i*Math.PI*2,r.add(o);break}case"ice_shard_cluster":{const o=n>.4?this.iceShardMat:this.iceCrystalMat,c=this._makeMesh(this.iceShardGeo,o,{cast:!1,receive:!1});c.position.set(0,-.32,0),c.scale.set(1.05,1.15,1.05),c.rotation.set(.14,i*Math.PI*2,-.16),r.add(c);const l=this._makeMesh(this.iceShardGeo,this.iceShardMat,{cast:!1,receive:!1});l.position.set(.42,-.36,.24),l.scale.set(.76,.8,.78),l.rotation.set(.32,i*Math.PI*2+1.8,-.38),r.add(l);const d=this._makeMesh(this.iceShardGeo,o,{cast:!1,receive:!1});d.position.set(-.36,-.4,-.18),d.scale.set(.66,.62,.7),d.rotation.set(-.28,n*Math.PI*2+.9,.34),r.add(d);const h=this._makeMesh(this.cairnTuftGeo,this.snowCrustMat,{cast:!1,receive:!1});h.position.set(0,-.04,0),h.scale.set(2,.55,1.8),r.add(h);break}case"trail_marker_cairn":{const o=[{y:-.05,sx:1.15,sy:.98,sz:1.05,mat:this.slateMat},{y:.42,sx:.88,sy:.9,sz:.86,mat:this.graniteAltMat},{y:.82,sx:.64,sy:.85,sz:.64,mat:this.rockMat},{y:1.16,sx:.44,sy:.8,sz:.46,mat:this.slateMat}];for(let l=0;l<o.length;l++){const d=o[l],h=this._makeMesh(this.cairnStoneGeo,d.mat,{cast:!1,receive:!1});h.position.set(Math.sin(i*6.28+l*2.1)*.05,d.y,Math.cos(n*6.28+l*1.7)*.05),h.scale.set(d.sx,d.sy,d.sz),h.rotation.set((Se(i*10+l)-.5)*.08,(i+n)*Math.PI+l*1.1,(Se(n*10+l)-.5)*.08),r.add(h)}const c=this._makeMesh(this.cairnTuftGeo,this.snowCrustMat,{cast:!1,receive:!1});c.position.set(.02,1.38,-.02),c.scale.set(.76,.72,.72),r.add(c);break}default:return this.createAmbientProp("powder_drift",e,i,n)}return this._freezeChildMatrices(r),r.scale.setScalar(a),r}dispose(){for(const t of this._sharedGeos)t.dispose();this._sharedGeos.clear();for(const t of this._internalMats)t.dispose();this._internalMats.clear();for(const t of this._internalTex)t.dispose();this._internalTex.clear()}}class ox{constructor(t,e){this.scene=t,this.terrain=e,this.map=ge.glacier,this.startPlatform=null,this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.chunkLock=null,this._weatherState="clear",this._weatherHoldLeft=1,this.nextSpawnZ=-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.random()*1e4,this.forcedSeed=null,this.raceConfig=null,this.finishZ=null,this._finishArchBuilt=!1,this.graphicsMode="enhanced",this._upVec=new I(0,1,0),this._tmpNormal=new I,this._tmpQuat=new Yi,this._initMaterials(),this._initSharedGeometries(),this._initProps(),this._applyMapMaterials(),this.terrain&&typeof this.terrain.setChunkProvider=="function"&&this.terrain.setChunkProvider(i=>this.getChunkAtZ(i))}setMap(t){this.map=t||ge.glacier,this._applyMapMaterials(),this.reset()}setChunkLock(t){this.chunkLock=t||null}setForcedSeed(t){this.forcedSeed=typeof t=="number"&&Number.isFinite(t)?t:null}setRaceConfig(t){this.raceConfig=t?{...t}:null,this.setForcedSeed(t&&typeof t.seed=="number"?t.seed:null),this.finishZ=null,this._finishArchBuilt=!1}getFinishZ(){return this.finishZ}getRaceRespawnPoint(t){const e=this.getChunkAtZ(t);if(e&&e.kind==="surf"){let o=null,c=1/0;for(let f=0;f<this.ramps.length;f++){const p=this.ramps[f];if(p.type!=="kicker"&&p.z>=t-45&&p.endZ<=t+45){const _=(p.z+p.endZ)*.5,g=Math.abs(_-t);g<c&&(c=g,o=p)}}if(o){const f=o,p=Math.min(6,f.length*.25),_=f.type==="left_ramp"?-f.halfWidth*.35:f.type==="right_ramp"?f.halfWidth*.35:0,g=f.x+_*f.cosY-p*f.sinY,m=f.z-6,M=Math.max(f.y+Math.max(4,f.peakHeight*.72)+1.8,this._evalRampSurfaceY(f,_,p)+1.8);return new I(g,M,m)}const l=(e.zStart+e.zEnd)*.5,d=t>=l?Math.min(0,e.zStart+8):e.zEnd-12,h=this.terrain.getValleyCenterX(d),u=this.terrain.getHeight(h,d)+2.2;return new I(h,u,d)}let i=t,n=this.terrain.getValleyCenterX(i),r=this.terrain.getHeight(n,i)+2.2;const a=new I(n,r,i);for(let o=0;o<12&&this.checkObstacleCollision(a,1.4);o++){i-=10;const c=this.getChunkAtZ(i);if(c&&c.kind==="surf")break;n=this.terrain.getValleyCenterX(i),r=this.terrain.getHeight(n,i)+2.2,a.set(n,r,i)}return a}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e;const i=e==="enhanced";this._applyGraphicsModeMaterials(),this._updatePineAltColor(),this.props&&this.props.setGraphicsMode(e);for(let n=0;n<this.decorations.length;n++)this.decorations[n].mesh.traverse(a=>{if(a.userData&&typeof a.userData.abyssThemeIdx=="number"){const o=a.userData.abyssThemeIdx;o===0&&(a.visible=i),a.material=i?this._chasmShaderMats[o]:this._chasmClassicMats[o]}a.userData&&a.userData.isContactShadow&&(a.visible=i)});for(let n=0;n<this.obstacles.length;n++)this.obstacles[n].mesh.traverse(a=>{a.userData&&(a.userData.isContactShadow||a.userData.enhancedOnly)&&(a.visible=i)})}_buildSurfTexture(t){const e=document.createElement("canvas");e.width=256,e.height=512;const i=e.getContext("2d"),n=i.createLinearGradient(0,0,256,0);n.addColorStop(0,t.grad0),n.addColorStop(.5,t.grad1),n.addColorStop(1,t.grad2),i.fillStyle=n,i.fillRect(0,0,256,512),i.strokeStyle=t.chevron,i.lineWidth=6;for(let a=32;a<512;a+=64)i.beginPath(),i.moveTo(28,a+22),i.lineTo(128,a-14),i.lineTo(228,a+22),i.stroke();i.fillStyle=t.rail,i.fillRect(0,0,12,512),i.fillRect(244,0,12,512);const r=new ri(e);return r.wrapS=ke,r.wrapT=ke,r.repeat.set(1,3),r}_initMaterials(){this.surfTex=null,this.surfIceMat=new vt({roughness:.15,metalness:.2,emissive:new dt(803428),emissiveIntensity:.48}),this.surfEdgeMat=new vt({color:6484735,emissive:2545919,emissiveIntensity:.9,roughness:.2}),this.surfBaseMat=new vt({color:6066099,roughness:.65,metalness:.08,flatShading:!0,side:xe}),this.deckMat=new vt({color:14479103,roughness:.35,metalness:.15}),this.deckFrameMat=new vt({color:1979727,roughness:.55,metalness:.35}),this.kickerMat=new vt({color:15661055,roughness:.55,flatShading:!0,side:xe}),this.kickerLipMat=new vt({color:16747563,emissive:16736768,emissiveIntensity:.45,roughness:.35}),this.ringMat=new vt({color:16764736,emissive:16751872,emissiveIntensity:.85,roughness:.2,metalness:.4}),this.ringHitMat=new vt({color:5111736,emissive:2293674,emissiveIntensity:1,roughness:.2}),this._basePineHex=1920318,this.trunkMat=new vt({color:4928550,roughness:.9}),this.pineMat=new vt({color:1920318,roughness:.82,flatShading:!0}),this.pineMatAlt=new vt({color:1391921,roughness:.85,flatShading:!0}),this.pineSnowMat=new vt({color:15661055,roughness:.72,flatShading:!0}),this.rockMat=new vt({color:6056828,roughness:.88,flatShading:!0}),this.crystalMat=new vt({color:16732120,emissive:8132008,emissiveIntensity:.55,roughness:.18,metalness:.35,flatShading:!0}),this.iceCrystalMat=new vt({color:5636048,emissive:1014376,emissiveIntensity:.48,roughness:.18,metalness:.3,flatShading:!0}),this.cloudMat=new vt({color:16054783,emissive:9222368,emissiveIntensity:.28,roughness:.9,flatShading:!0,transparent:!0,opacity:.88}),this.neonVoidMat=new vt({color:2362186,emissive:12066815,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.82}),this.lavaMat=new vt({color:16729344,emissive:16726784,emissiveIntensity:.92,roughness:.35}),this.auroraVoidMat=new vt({color:736570,emissive:2025114,emissiveIntensity:.58,roughness:.25,transparent:!0,opacity:.82}),this.trailRibbonMat=new De({color:6484735,transparent:!0,opacity:.28,side:xe,depthWrite:!1}),this.floatingHullMat=new vt({color:1452866,emissive:863045,emissiveIntensity:.35,roughness:.4,metalness:.45,flatShading:!0,side:xe}),this.steelRailMat=new vt({color:16762939,emissive:16747520,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.steelRailCyanMat=new vt({color:6222591,emissive:1755391,emissiveIntensity:.65,roughness:.22,metalness:.72}),this.steelRailMagentaMat=new vt({color:16735960,emissive:13115048,emissiveIntensity:.6,roughness:.22,metalness:.72}),this.steelRailMintMat=new vt({color:5111736,emissive:1489020,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.boxDeckMat=new vt({color:1846338,roughness:.28,metalness:.35}),this.steelPostMat=new vt({color:2043458,roughness:.55,metalness:.6}),this.logBarkMat=new vt({color:7030574,roughness:.88,flatShading:!0}),this._rockMaps=kv(),this._barkMaps=Nv(),this._metalMaps=Uv(),this.contactShadowTex=Ov(),this.contactShadowMat=new De({map:this.contactShadowTex,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.cloudShaderMat=ki(0),this.neonShaderMat=ki(1),this.lavaShaderMat=ki(2),this.auroraShaderMat=ki(3),this.skyBridgeShaderMat=ki(4),this.crystalCanyonShaderMat=ki(5),this.stormAbyssShaderMat=ki(6),this.goldenSpiralShaderMat=ki(7),this.zeroGRingsShaderMat=ki(8),this._chasmShaderMats=[this.cloudShaderMat,this.neonShaderMat,this.lavaShaderMat,this.auroraShaderMat,this.skyBridgeShaderMat,this.crystalCanyonShaderMat,this.stormAbyssShaderMat,this.goldenSpiralShaderMat,this.zeroGRingsShaderMat],this._chasmClassicMats=[this.cloudMat,this.neonVoidMat,this.lavaMat,this.auroraVoidMat,this.cloudMat,this.neonVoidMat,this.auroraVoidMat,this.lavaMat,this.neonVoidMat],this._enhancedMatConfigs=[{mat:this.steelRailMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailCyanMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMagentaMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMintMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelPostMat,maps:this._metalMaps,classic:{roughness:.55,metalness:.6},enhanced:{roughness:1,metalness:.7,bumpScale:.06}},{mat:this.boxDeckMat,maps:this._metalMaps,classic:{roughness:.28,metalness:.35},enhanced:{roughness:.95,metalness:.45,bumpScale:.06}},{mat:this.logBarkMat,maps:this._barkMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.trunkMat,maps:this._barkMaps,classic:{roughness:.9,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.rockMat,maps:this._rockMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.18}}],this._applyGraphicsModeMaterials()}_applyGraphicsModeMaterials(){const t=this.graphicsMode==="enhanced";for(const e of this._enhancedMatConfigs){const i=e.mat;t?(i.bumpMap=e.maps.bumpMap,i.roughnessMap=e.maps.roughnessMap,i.bumpScale=e.enhanced.bumpScale,i.roughness=e.enhanced.roughness,i.metalness=e.enhanced.metalness):(i.bumpMap=null,i.roughnessMap=null,i.bumpScale=0,i.roughness=e.classic.roughness,i.metalness=e.classic.metalness),i.needsUpdate=!0}}_updatePineAltColor(){this.pineMatAlt.color.setHex(this._basePineHex),this.graphicsMode==="enhanced"&&this.pineMatAlt.color.multiplyScalar(.8)}_applyMapMaterials(){const t=this.map.rampColors;this.surfTex&&this.surfTex.dispose(),this.surfTex=this._buildSurfTexture(t),this.surfIceMat.map=this.surfTex,this.surfIceMat.emissive.setHex(t.emissive),this.surfIceMat.needsUpdate=!0,this.surfEdgeMat.color.setHex(t.edge),this.surfEdgeMat.emissive.setHex(t.edgeEmissive),this.surfBaseMat.color.setHex(t.base),this.ringMat.color.setHex(this.map.ringColor),this.ringMat.emissive.setHex(this.map.ringEmissive),this.kickerMat.color.setHex(this.map.terrainColors.bright),this.deckMat.color.setHex(this.map.terrainColors.bright),this.rockMat.color.setHex(this.map.terrainColors.rock),this.pineSnowMat.color.setHex(this.map.terrainColors.bright),this.map.obstacleTheme==="canyon"?(this._basePineHex=3820078,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16765286),this.kickerLipMat.emissive.setHex(16746496)):this.map.obstacleTheme==="arctic"?(this._basePineHex=1262154,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(5111736),this.kickerLipMat.emissive.setHex(1489020)):this.map.obstacleTheme==="crystal"?(this._basePineHex=2955860,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16732120),this.kickerLipMat.emissive.setHex(13115048)):(this._basePineHex=1920318,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16747563),this.kickerLipMat.emissive.setHex(16736768)),this._updatePineAltColor()}_initSharedGeometries(){this.ringGeo=new Dc(4.6,.32,10,28),this.trunkGeo=new qe(.32,.62,5.4,6),this.cone0Geo=new bi(3.05,3.7,8),this.cone1Geo=new bi(2.6,4.4,7),this.cone2Geo=new bi(2.05,3.8,7),this.cone3Geo=new bi(1.35,3,7),this.rockGeo=new vs(1,0),this.spireGeo=new bi(1.4,9.5,5),this.cloudGeo=new vs(1,1),this.shadowDiscGeo=new Wi(1,1),this.shadowDiscGeo.rotateX(-Math.PI/2)}_initProps(){this.props=new ax({trunkMat:this.trunkMat,pineMat:this.pineMat,pineMatAlt:this.pineMatAlt,pineSnowMat:this.pineSnowMat,rockMat:this.rockMat,crystalMat:this.crystalMat,iceCrystalMat:this.iceCrystalMat,contactShadowMat:this.contactShadowMat,shadowDiscGeo:this.shadowDiscGeo})}reset(){this.startPlatform&&(this.scene.remove(this.startPlatform.mesh),this.startPlatform.mesh.traverse(e=>{e.geometry&&!this._isSharedGeo(e.geometry)&&e.geometry.dispose()}),this.startPlatform=null);for(const e of this.ramps)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rails)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rings)this.scene.remove(e.mesh);for(const e of this.obstacles)this.scene.remove(e.mesh);for(const e of this.decorations)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.nextSpawnZ=this.map.mode==="staged"?0:-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=this.forcedSeed!==null?this.forcedSeed:Math.floor(Math.random()*1e5),this.finishZ=null,this._finishArchBuilt=!1,this.terrain&&typeof this.terrain.setSeed=="function"&&this.terrain.setSeed(this.runSeed);const t=Math.abs(Math.sin(this.runSeed*.37));if(this._weatherState=t>.55?"light":"clear",this._weatherHoldLeft=1,this.map.mode==="staged")if(this.chunkLock&&this.chunkLock.kind==="surf"){this.nextTimelineZ=-48,this._ensureTimelineToZ(-3400);const e=this.terrain.getValleyCenterX(-34);this._addRamp({type:"kicker",x:e,z:-20,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:-this.terrain.getValleySlopeX(-34)*.72,lipLift:0}),this._addStagePortal(this.terrain.getValleyCenterX(-48),-48,"surf")}else{if(this._ensureTimelineToZ(this.raceConfig?-7500:-3400),this.raceConfig){const e=this.raceConfig.totalStages*2-1;for(;this.chunkTimeline.length<=e;)this._ensureTimelineToZ(this.nextTimelineZ-2200);this.finishZ=this.chunkTimeline[e].zEnd-28}this._addStagePortal(this.terrain.getValleyCenterX(-6),-6,"downhill")}else this._buildStartPlatform()}_isSharedGeo(t){return this.props&&this.props.isSharedGeo(t)?!0:t===this.ringGeo||t===this.trunkGeo||t===this.cone0Geo||t===this.cone1Geo||t===this.cone2Geo||t===this.cone3Geo||t===this.rockGeo||t===this.spireGeo||t===this.cloudGeo||t===this.shadowDiscGeo}_buildStartPlatform(){const t=this.terrain.getValleyCenterX(0),e=6,i=-15,n=e-i,r=6.2,o=this.terrain.getHeight(t,0)+10.6,c=-.12,l=b=>o+(e-b)*c,d=new Yt,h=l((e+i)*.5),u=Math.atan(-c),f=new Q(new Gt(r*2,.75,n),this.deckMat);f.position.set(t,h-.375,(e+i)*.5),f.rotation.x=-u,f.receiveShadow=!0,f.castShadow=!0,d.add(f);for(const b of[-1,1]){const T=new Q(new Gt(.24,.35,n),this.surfEdgeMat);T.position.set(t+b*(r-.12),h+.16,(e+i)*.5),T.rotation.x=-u,d.add(T)}const p=l(i),_=new Q(new Gt(r*2,.25,.5),this.surfEdgeMat);_.position.set(t,p+.04,i+.1),d.add(_);const g=new Gt(.95,24,.95);for(const b of[e-2.5,i+2.5]){const T=l(b);for(const C of[-1,1]){const S=t+C*(r-1),y=new Q(g,this.deckFrameMat);y.position.set(S,T-12.2,b),y.castShadow=!0,d.add(y)}}const m=i+1.5,M=l(m),v=new Gt(.42,5.2,.42);for(const b of[-1,1]){const T=new Q(v,this.deckFrameMat);T.position.set(t+b*(r-.2),M+2.5,m),d.add(T)}const x=new Q(new Gt(r*2,.45,.45),this.surfEdgeMat);x.position.set(t,M+5.1,m),d.add(x),this.scene.add(d);const w=new I(0,1,c).normalize();this.startPlatform={x:t,zStart:e,zEnd:i,halfWidth:r,yStart:o,slope:c,normal:w,evalY:l,mesh:d}}getSpawnPoint(){if(this.map.mode==="staged"){const i=this.terrain.getValleyCenterX(0),n=this.terrain.getHeight(i,0)+.92;return new I(i,n,2)}this.startPlatform||this._buildStartPlatform();const t=this.startPlatform,e=1.5;return new I(t.x,t.evalY(e)+.92,e)}_ensureTimelineToZ(t){if(this.map.mode!=="staged")return;const e=fi.downhill,i=fi.surf,n=["clear","light","medium"];for(;this.nextTimelineZ>t;){const r=this.nextChunkIdx++,a=this.chunkLock?this.chunkLock.kind==="downhill":r%2===0,o=Math.floor(r/2),c=o+1,l=Math.sin(this.runSeed+r*71.3+19.1)*43758.5453,d=l-Math.floor(l),h=Math.sin(this.runSeed+r*113.7+41.9)*43758.5453,u=h-Math.floor(h),f=Math.round(a?630+d*490:490+d*420),p=this.nextTimelineZ,_=p-f;if(this.nextTimelineZ=_,this._weatherHoldLeft<=0){const v=n.indexOf(this._weatherState),x=n.filter((w,b)=>b!==v);this._weatherState=x[u>.5?1:0],this._weatherHoldLeft=d>.45?2:1}this._weatherHoldLeft--;const g=Math.min(1.25,o*.16),m=this.chunkLock&&this.chunkLock.kind==="downhill"?this.chunkLock.themeIdx%e.length:o%e.length,M=this.chunkLock&&this.chunkLock.kind==="surf"?this.chunkLock.themeIdx%i.length:o%i.length;this.chunkTimeline.push({index:r,stageIdx:o,stageNum:c,kind:a?"downhill":"surf",zStart:p,zEnd:_,length:f,diff:g,downhillThemeIdx:m,downhillTheme:e[m].name,surfThemeIdx:M,surfTheme:i[M].name,weather:this._weatherState})}}getChunkAtZ(t){if(this.map.mode!=="staged")return null;if(this.raceConfig&&this.finishZ!==null&&t<this.finishZ+28){const e=this.raceConfig.totalStages*2-1,i=this.chunkTimeline[e];return{index:e+1,stageIdx:this.raceConfig.totalStages,stageNum:this.raceConfig.totalStages,kind:"downhill",zStart:this.finishZ+28,zEnd:this.finishZ-2e3,length:2028,diff:i?i.diff:.5,downhillThemeIdx:0,downhillTheme:"FINISH FLAT",surfThemeIdx:0,surfTheme:"FINISH FLAT",weather:"clear"}}if(t>0)return this._ensureTimelineToZ(-2400),this.chunkTimeline[0]&&t<=this.chunkTimeline[0].zStart?this.chunkTimeline[0]:null;if(this._ensureTimelineToZ(t-2200),this.chunkTimeline[0]&&t>this.chunkTimeline[0].zStart)return null;for(let e=0;e<this.chunkTimeline.length;e++){const i=this.chunkTimeline[e];if(t<=i.zStart&&t>i.zEnd)return i}return this.chunkTimeline[this.chunkTimeline.length-1]||null}getWeatherAtZ(t){if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.weather:"light"}const e=Math.floor(Math.max(0,-t)/900)%3;return["clear","light","medium"][e]}getDifficultyAtZ(t){const e=Math.max(0,-t);if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.diff:0}return Math.min(1.25,e/700*.18)}getCurrentStageInfo(t){const e=Math.max(0,-t);if(this.map.mode!=="staged")return{staged:!1,stageNum:Math.floor(e/700)+1,zone:"endless",weather:this.getWeatherAtZ(t),diffPct:Math.round(Math.min(100,this.getDifficultyAtZ(t)/1*100))};const i=this.getChunkAtZ(t);return i?{staged:!0,stageNum:i.stageNum,zone:i.kind,downhillTheme:i.downhillTheme,surfTheme:i.surfTheme,weather:i.weather,diffPct:Math.round(Math.min(100,i.diff/1*100))}:null}getAbyssKillInfo(t){if(this.map.mode!=="staged")return null;const e=this.getChunkAtZ(t.z);if(!e||e.kind!=="surf")return null;const i=e.zStart-t.z,n=t.z-e.zEnd;if(i<=10||n<=16)return null;const r=this.map.slopeGrade??ae.SLOPE_GRADE;return{killY:t.z*r-19.5,reason:["LOST IN THE CLOUDS","FELL INTO THE NEON VOID","FELL INTO THE LAVA RIFT","FELL INTO THE AURORA ABYSS"][e.surfThemeIdx%4]}}checkSlalomGates(t){for(let e=0;e<this.slalomGates.length;e++){const i=this.slalomGates[e];if(i.passed||i.missed||t.z>i.z)continue;const n=[i];for(let a=e+1;a<this.slalomGates.length;a++){const o=this.slalomGates[a];!o.passed&&!o.missed&&Math.abs(o.z-i.z)<4&&n.push(o)}let r=null;for(const a of n)if(Math.abs(t.x-a.x)<=a.halfWidth+1.35){r=a;break}if(r){for(const a of n)a.passed=!0;for(const a of r.meshes)a.material=this.ringHitMat;return{hit:!0,gate:r}}else{for(const a of n)a.missed=!0;return{hit:!1,gate:i}}}return null}checkStageTransition(t){for(const e of this.stagePortals)if(!e.passed&&t<=e.z)return e.passed=!0,e;return null}queryStartPlatform(t,e=.9){const i=this.startPlatform;if(!i||t.z>i.zStart+.5||t.z<i.zEnd-.2||Math.abs(t.x-i.x)>i.halfWidth+.4)return null;const n=i.evalY(t.z),r=t.y-n;return r<=e&&r>=-2.2?{surfY:n,normal:i.normal}:null}update(t,e){const i=t-900;if(this.map.mode==="staged"){for(this._ensureTimelineToZ(t-3200);this.nextSpawnChunkIdx<this.chunkTimeline.length&&this.chunkTimeline[this.nextSpawnChunkIdx].zStart>i&&!(this.raceConfig&&this.nextSpawnChunkIdx>=this.raceConfig.totalStages*2);){const o=this.chunkTimeline[this.nextSpawnChunkIdx++];o.kind==="downhill"?this._buildDownhillChunk(o):this._buildSurfChunk(o)}this.raceConfig&&this.finishZ!==null&&!this._finishArchBuilt&&this.finishZ>i&&(this._finishArchBuilt=!0,this._buildFinishArch(this.finishZ))}else for(;this.nextSpawnZ>i;)this._spawnNextSetpiece();for(const o of this.rings)o.mesh.rotation.z+=e*(o.collected?6.5:1.5),o.collected&&o.mesh.scale.multiplyScalar(1+e*2.8);if(this.graphicsMode==="enhanced"&&this._chasmShaderMats)for(let o=0;o<this._chasmShaderMats.length;o++){const c=this._chasmShaderMats[o];c&&c.uniforms&&c.uniforms.uTime&&(c.uniforms.uTime.value+=e)}const n=t+55,r=t+24,a=t-380;this.ramps=this.ramps.filter(o=>o.endZ>n?(this.scene.remove(o.mesh),o.mesh.traverse(c=>{c.geometry&&!this._isSharedGeo(c.geometry)&&c.geometry.dispose()}),!1):!0),this.rails=this.rails.filter(o=>o.endZ>n?(this.scene.remove(o.mesh),o.mesh.traverse(c=>{c.geometry&&!this._isSharedGeo(c.geometry)&&c.geometry.dispose()}),!1):!0),this.rings=this.rings.filter(o=>o.z>n||o.collected&&o.mesh.scale.x>2.2?(this.scene.remove(o.mesh),!1):!0),this.obstacles=this.obstacles.filter(o=>o.z>n?(this.scene.remove(o.mesh),!1):(o.mesh.visible=o.z<=r&&o.z>=a,!0)),this.decorations=this.decorations.filter(o=>o.z>n?(this.scene.remove(o.mesh),o.mesh.traverse(c=>{c.geometry&&!this._isSharedGeo(c.geometry)&&c.geometry.dispose()}),!1):(o.isAmbientProp&&(o.mesh.visible=o.z<=r&&o.z>=a),!0)),this.stagePortals=this.stagePortals.filter(o=>o.z<=n),this.slalomGates=this.slalomGates.filter(o=>o.z<=n)}_buildDownhillChunk(t){const{zStart:e,zEnd:i,length:n,stageIdx:r,stageNum:a,diff:o,downhillThemeIdx:c}=t,l=x=>{const w=Math.sin(this.runSeed+t.index*131.7+x*47.9)*43758.5453;return w-Math.floor(w)},d=n-34,h=e-d,u=t.index===0?36:22;let f=l(1)>.5?1:-1;const p=[];if(!(c>=5&&ix(this,t,{rand:l,playLen:d,zPlayEnd:h,safeStart:u,curSide:f,trailCorridors:p})))if(c===0){const x=[],w=Math.round(44-o*10),b=Math.max(4.8,7.6-o*2.2),T=7.5+o*8,C=this._makeSwing(l,3,6+o*5,.012);for(let E=u;E<=d-22;E+=w+Math.round((l(E+61)-.5)*w*.4)){const A=e-E,L=this.terrain.getValleyCenterX(A),D=this._canyonClampX(L+f*(T+l(E)*(7+o*7))+C(E),A);x.push({x:D,z:A,halfWidth:b}),this._addSlalomGate(D,A,f>0,b),f*=-1}this._addTrailRibbon(x),p.push(x);const S=n>=880?3:2,y=[];for(let E=0;E<S;E++){const A=S===2?E===0?.24:.68:E===0?.18:E===1?.48:.78,L=Math.round(Math.max(70,Math.min(d-200,d*A))),D=(E+Math.floor(l(71)*2))%2===0?1:-1,N=[15,22,32],O=N[Math.floor(l(L+5)*N.length)],F=l(L+13)>.5;this._addForestSideRailPath(x,e-L,D,{type:"log",shape:F?"c_rail":"straight",curveDir:l(L+19)>.5?1:-1,length:O,height:1.05},p),y.push({start:L-20,end:L+42+O+55})}for(let E=160;E<=d-110;E+=320){if(y.some(N=>E>=N.start-95&&E<=N.end+95))continue;const A=e-E,L=this._sampleTrailX(x,A),D=-this.terrain.getValleySlopeX(A-10)*.72;this._addRamp({type:"kicker",x:L,z:A,length:19,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.2,elevOffset:-.3,rotY:D,lipLift:0}),this._addRing(L,this.terrain.getHeight(L,A-25)+9.2,A-25)}this._scatterTerrainStage(e-(t.index===0?30:14),h,p,{mode:"dense_timber",stageIdx:r,diff:o})}else if(c===1){const x=[],w=Math.max(5.5,7.8-o*1.6),b=this._makeSwing(l,7,7+o*4,.01);for(let A=u;A<=d-26;A+=76+Math.round((l(A+61)-.5)*26)){const L=e-A,D=this.terrain.getValleyCenterX(L),N=this._canyonClampX(D+f*(6+l(A)*7)+b(A),L);x.push({x:N,z:L,halfWidth:w}),this._addSlalomGate(N,L,f>0,w),f*=-1}this._addTrailRibbon(x),p.push(x);const T=["gold","cyan","magenta","mint"],S=[{shape:"rainbow",minL:24,maxL:32,h:1.15},{shape:"dfd",minL:30,maxL:38,h:1.25},{shape:"c_rail",minL:26,maxL:34,h:1.25},{shape:"s_rail",minL:32,maxL:40,h:1.25},{shape:"battleship",minL:28,maxL:36,h:1.1},{shape:"double_barrel",minL:24,maxL:34,h:1.3},{shape:"box",minL:18,maxL:26,h:1.1},{shape:"straight",minL:18,maxL:40,h:1.3}].map((A,L)=>({spec:A,key:l(L*17+31)})).sort((A,L)=>A.key-L.key).map(A=>A.spec);let y=0,E=0;for(let A=80;A<=d-90;A+=125){const L=e-A,D=this._sampleTrailX(x,L),N=-this.terrain.getValleySlopeX(L-14)*.72,O=y%3;if(O===0){const F=S[E%S.length],z=Math.round(F.minL+l(A+7)*(F.maxL-F.minL)),j=T[(E+r)%T.length];this._addRail({type:"steel",shape:F.shape,colorVariant:j,curveDir:l(A+23)>.5?1:-1,x:D,z:L,length:z,height:F.h,rotY:N}),E++}else if(O===1)this._addRamp({type:"kicker",x:D,z:L,length:20,halfWidth:7,peakHeight:5.8,elevOffset:-.3,rotY:N,lipLift:0}),this._addRing(D,this.terrain.getHeight(D,L-27)+10.2,L-27);else{const F=Math.floor(l(A+41)*4),z=T[(y+1)%T.length],j=T[(y+2)%T.length];if(F===0)this._addRail({type:"steel",shape:"box",colorVariant:z,x:D-5.2,z:L,length:20+Math.round(l(A+3)*6),height:1.05,rotY:N}),this._addRail({type:"steel",shape:"straight",colorVariant:j,x:D+5.4,z:L-3,length:30+Math.round(l(A+9)*8),height:1.4,rotY:N});else if(F===1){const nt=28+Math.round(l(A+11)*6);this._addRail({type:"steel",shape:"c_rail",curveDir:-1,colorVariant:z,x:D-4.2,z:L,length:nt,height:1.25,rotY:N}),this._addRail({type:"steel",shape:"c_rail",curveDir:1,colorVariant:j,x:D+4.2,z:L,length:nt,height:1.25,rotY:N})}else F===2?(this._addRail({type:"steel",shape:"double_barrel",colorVariant:z,x:D-5.2,z:L,length:26+Math.round(l(A+15)*6),height:1.25,rotY:N}),this._addRail({type:"steel",shape:"rainbow",colorVariant:j,x:D+5.2,z:L-2,length:26+Math.round(l(A+17)*6),height:1.15,rotY:N})):(this._addRail({type:"steel",shape:"battleship",colorVariant:z,x:D-5.6,z:L,length:30,height:1.1,rotY:N}),this._addRail({type:"steel",shape:"dfd",colorVariant:j,x:D+5.6,z:L-3,length:34,height:1.25,rotY:N}))}y++}this._scatterTerrainStage(e-16,h,p,{mode:"powder_bowl",stageIdx:r,diff:o})}else if(c===2){const x=[],w=[],b=Math.round(46-o*8),T=Math.max(4.8,7-o*1.8),C=Math.max(5.2,7.6-o*1.9),S=this._makeSwing(l,11,5+o*4,.009);for(let E=u;E<=d-24;E+=b+Math.round((l(E+61)-.5)*b*.35)){const A=e-E,L=this.terrain.getValleyCenterX(A),N=11+Math.sin((E-u)/Math.max(1,d-24-u)*Math.PI)*(11+o*6),O=S(E),F=this._canyonClampX(L-N+O+(l(E+2)-.5)*4,A),z=this._canyonClampX(L+N+O+(l(E+7)-.5)*4,A);x.push({x:F,z:A,halfWidth:T}),w.push({x:z,z:A,halfWidth:C}),this._addSlalomGate(F,A,!0,T),this._addSlalomGate(z,A,!1,C)}this._addTrailRibbon(x),this._addTrailRibbon(w),p.push(x,w);let y=0;for(let E=140;E<=d-95;E+=185){const A=e-E,L=-this.terrain.getValleySlopeX(A)*.72;if(y%2===0){const D=this._sampleTrailX(x,A);this._addRamp({type:"kicker",x:D,z:A,length:18,halfWidth:Math.max(5.2,6.6-o*1.2),peakHeight:5.4,elevOffset:-.3,rotY:L,lipLift:0}),this._addRing(D,this.terrain.getHeight(D,A-24)+9.5,A-24)}else{const D=this._sampleTrailX(w,A),N=l(E+29);N>.68?this._addRail({type:"steel",shape:N>.84?"battleship":"rainbow",colorVariant:N>.84?"mint":"magenta",x:D,z:A,length:26+Math.round(l(E+13)*8),height:1.15,rotY:L}):this._addRail({type:"log",shape:N>.34?"c_rail":"straight",curveDir:l(E+19)>.5?1:-1,x:D,z:A,length:16+Math.round(l(E+5)*14),height:1.05,rotY:L})}y++}this._scatterTerrainStage(e-16,h,p,{mode:"boulder_field",stageIdx:r,diff:o})}else if(c===3){const x=[],w=Math.max(5.4,7.8-o*1.9),b=this._makeSwing(l,13,6+o*5,.013);for(let y=u;y<=d-26;y+=48+Math.round((l(y+61)-.5)*18)){const E=e-y,A=this.terrain.getValleyCenterX(E),L=this._canyonClampX(A+f*(7+o*5+l(y)*8)+b(y),E);x.push({x:L,z:E,halfWidth:w}),this._addSlalomGate(L,E,f>0,w),f*=-1}this._addTrailRibbon(x),p.push(x);const T=["box","rainbow","double_barrel","c_rail","s_rail"],C=["cyan","gold","magenta","mint"];let S=0;for(let y=95;y<=d-85;y+=140){const E=e-y,A=this._sampleTrailX(x,E),L=-this.terrain.getValleySlopeX(E)*.72;if(S%3===2){const D=T[Math.floor(l(y+31)*T.length)],N=C[S%C.length];this._addRail({type:"steel",shape:D,colorVariant:N,curveDir:l(y+17)>.5?1:-1,x:A,z:E,length:20+Math.round(l(y+7)*16),height:D==="box"?1.05:1.25,rotY:L})}else this._addRamp({type:"kicker",x:A,z:E,length:20,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.8,elevOffset:-.3,rotY:L,lipLift:0}),this._addRing(A,this.terrain.getHeight(A,E-26)+10.2,E-26);S++}this._scatterTerrainStage(e-16,h,p,{mode:"powder_bowl",stageIdx:r,diff:o})}else{const x=[],w=Math.max(24,Math.round(32-o*6)),b=Math.max(4.6,6.4-o*1.5),T=this._makeSwing(l,17,5+o*4,.016);for(let S=u;S<=d-22;S+=w+Math.round((l(S+61)-.5)*10)){const y=e-S,E=this.terrain.getValleyCenterX(y),A=this._canyonClampX(E+f*(6+o*5+l(S)*7)+T(S),y);x.push({x:A,z:y,halfWidth:b}),this._addSlalomGate(A,y,f>0,b),f*=-1}this._addTrailRibbon(x),p.push(x);const C=n>=840?2:1;for(let S=0;S<C;S++){const y=C===1?.45:S===0?.28:.68,E=Math.round(Math.max(70,Math.min(d-200,d*y))),A=(S+Math.floor(l(89)*2))%2===0?1:-1;this._addForestSideRailPath(x,e-E,A,{type:"log",shape:l(E+11)>.5?"c_rail":"straight",curveDir:l(E+23)>.5?1:-1,length:16+Math.round(l(E+5)*12),height:1},p)}this._scatterTerrainStage(e-16,h,p,{mode:"chute_slalom",stageIdx:r,diff:o})}const _=i+28,g=this.terrain.getValleyCenterX(_-14),m=-this.terrain.getValleySlopeX(_-14)*.72;this._addRamp({type:"kicker",x:g,z:_,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:m,lipLift:0});const M=this.chunkTimeline[t.index+1],v=i;this._addStagePortal(this.terrain.getValleyCenterX(v),v,"surf"),this.stagePortals.push({z:v,stageNum:a,zone:"surf",surfTheme:M?M.surfTheme:"CLOUD CHASM",passed:!1})}_buildSurfChunk(t){const{zStart:e,zEnd:i,stageNum:n,diff:r,surfThemeIdx:a}=t,o=L=>{const D=Math.sin(this.runSeed+t.index*97.3+L*37.1)*43758.5453;return D-Math.floor(D)},c=this.map.slopeGrade??ae.SLOPE_GRADE,l=L=>L*c,d=e-4,h=this.terrain.getValleyCenterX(d);this._addRing(h,l(d)+9.2,d),this._addAbyssBackdrop(e-3,i+6,a,c);const u=Math.max(9.2,13.8-r*3.4),f=u*1.18,p=21+r*11,_=9.5+r*6.5,g=this.ramps.length;let m=e-11,M=o(17)>.5?1:-1;const v=Math.round(76-r*10),x=this.terrain.getValleyCenterX(m-v*.4)+M*4.5;this._addRamp({type:"wedge",x,z:m,length:v,halfWidth:Math.min(14,u+.6),peakHeight:Math.min(16.2,(u+.6)*1.16),elevOffset:-5.4,floating:!0,rotY:-this.terrain.getValleySlopeX(m-v*.5)*.72,lipLift:1.2});const w=m-v-p*.5,b=this.terrain.getValleyCenterX(w)-M*5;this._addRing(b,l(w)+7.2,w),m-=v+p,M*=-1;const T=i+112;let C=0;for(;m>T;){const L=m-T;if(a>=4){const D=nx(this,t,{rand:o,nomY:l,rampHalfW:u,rampPeakH:f,gapScale:p,sideSpread:_,zCur:m,side:M,zStopFilling:T});if(D){m=D.zCur,M=D.side,C++;continue}}if(a===0){const D=Math.min(Math.round(66-r*8),Math.max(44,L)),N=this.terrain.getValleyCenterX(m-D*.5),O=-this.terrain.getValleySlopeX(m-D*.5)*.72;this._addRamp({type:M>0?"left_ramp":"right_ramp",x:N+M*_,z:m,length:D,halfWidth:u,peakHeight:f,elevOffset:-6,floating:!0,rotY:O+M*(.03+r*.04),lipLift:1.15});const F=m-D-p*.5;this._addRing(this.terrain.getValleyCenterX(F),l(F)+7.4,F),m-=D+p,M*=-1}else if(a===1&&L>=120&&C%2===0){let D=this.terrain.getValleyCenterX(m)+M*(11.5+r*4),N=m,O=-this.terrain.getValleySlopeX(N)*.7;const F=46,z=.13+r*.06;for(let nt=0;nt<3;nt++)this._addRamp({type:M>0?"left_ramp":"right_ramp",x:D,z:N,length:F,halfWidth:u,peakHeight:f,elevOffset:-5.8,floating:!0,allowOverlap:!0,rotY:O,lipLift:nt===2?1.3:0}),nt===1&&this._addRing(D-M*5,l(N-F*.5)+7,N-F*.5),D-=Math.sin(O)*(F-2),N-=Math.cos(O)*(F-2),O-=M*z;const j=N-p*.5;this._addRing(this.terrain.getValleyCenterX(j),l(j)+7.4,j),m=N-p,M*=-1}else if(a===2&&L>=88&&C%2===0){const D=Math.min(92,L),N=this.terrain.getValleyCenterX(m-D*.5),O=-this.terrain.getValleySlopeX(m-D*.5)*.72;this._addRamp({type:M>0?"left_ramp":"right_ramp",x:N+M*(13+r*3),z:m,length:D,halfWidth:u+.4,peakHeight:(u+.4)*1.18,elevOffset:-6.8,floating:!0,rotY:O,lipLift:1.1}),this._addRamp({type:M>0?"left_ramp":"right_ramp",x:N+M*(17+r*3),z:m-6,length:D-12,halfWidth:Math.max(7.6,u-2.2),peakHeight:Math.max(9,(u-2.2)*1.18),elevOffset:1.6,floating:!0,rotY:O,lipLift:1.2});for(const F of[.3,.75]){const z=m-D*F;this._addRing(N+M*12,l(z)+9.2,z)}m-=D+p,M*=-1}else{const D=Math.min(52,Math.max(40,L)),N=Math.max(18,p-3),O=this.terrain.getValleyCenterX(m-D*.5)+M*(10.5+r*5);this._addRamp({type:"wedge",x:O,z:m,length:D,halfWidth:u,peakHeight:f,elevOffset:-5.8,floating:!0,rotY:-this.terrain.getValleySlopeX(m-D*.5)*.72,lipLift:1.15});const F=m-D-N*.5;this._addRing(this.terrain.getValleyCenterX(F),l(F)+7.2,F),m-=D+N,M*=-1}C++}let S=m+p;for(let L=g;L<this.ramps.length;L++){const D=this.ramps[L];D.floating&&D.endZ<S&&(S=D.endZ)}const y=S-16-(i+18);if(y>=24){const L=y>=38?Math.min(68,y):y,D=Math.max(S-16,Math.min(S-28,i+18+L)),N=this.terrain.getValleyCenterX(D-L*.5);this._addRamp({type:"wedge",x:N,z:D,length:L,halfWidth:Math.max(10.4,u+.5),peakHeight:Math.max(12.2,(u+.5)*1.18),elevOffset:-4.8,floating:!0,rotY:-this.terrain.getValleySlopeX(D-L*.5)*.72,lipLift:1.7})}const E=this.chunkTimeline[t.index+1],A=i+4;this._addStagePortal(this.terrain.getValleyCenterX(A),A,"downhill"),this.stagePortals.push({z:A,stageNum:n+1,zone:"downhill",downhillTheme:E?E.downhillTheme:"TIMBERLINE GLADES",passed:!1})}_addRail(t){const{type:e="steel",shape:i="straight",colorVariant:n="gold",x:r,z:a,length:o=24,height:c=1.25,rotY:l=0,curveDir:d=1}=t,h={straight:{label:e==="log"?"TIMBER LOG":"RAIL GRIND",mult:1,width:e==="log"?.56:.34,latCapture:1.4},box:{label:"FUNBOX",mult:.95,width:1.5,latCapture:1.75},rainbow:{label:"RAINBOW RAIL",mult:1.4,width:.36,latCapture:1.45},dfd:{label:"DOWN-FLAT-DOWN",mult:1.5,width:.34,latCapture:1.45},battleship:{label:"BATTLESHIP",mult:1.35,width:.88,latCapture:1.55},c_rail:{label:e==="log"?"CURVED LOG":"C-RAIL",mult:1.45,width:e==="log"?.56:.36,latCapture:1.5},s_rail:{label:"S-RAIL",mult:1.65,width:.36,latCapture:1.55},double_barrel:{label:"DOUBLE BARREL",mult:1.3,width:.84,latCapture:1.55}},u={...h[i]||h.straight};e==="log"&&(u.latCapture=Math.max(u.latCapture,1.95));const f=Math.cos(l),p=Math.sin(l),_=i==="straight"||i==="box"||i==="double_barrel"?10:i==="dfd"||i==="battleship"?24:22,g=this.terrain.getHeight(r,a),m=r-p*o,M=a-f*o,v=this.terrain.getHeight(m,M),x=r-p*(o*.5),w=a-f*(o*.5),b=this.terrain.getHeight(x,w),T=(g+v)*.5,C=Math.max(0,b-T),S=[];let y=1/0,E=-1/0,A=1/0,L=-1/0;for(let pt=0;pt<=_;pt++){const ft=pt/_,ot=ft*o;let Tt=0;i==="c_rail"?Tt=d*Math.sin(ft*Math.PI)*(o*.17+1.4):i==="s_rail"&&(Tt=d*Math.sin(ft*Math.PI*2)*(o*.1+1.1));const Mt=r+Tt*f-ot*p,Ct=a-Tt*p-ot*f,U=g+(v-g)*ft+C,tt=this.terrain.getHeight(Mt,Ct);let W=c;if(i==="rainbow"){const ct=Math.min(3.8,2.2+o*.045);W=c*.9+Math.sin(ft*Math.PI)*ct}else if(i==="dfd"){const ct=Math.max(0,g-v),lt=.16*ct;let Ut=0;ft<.34?Ut=-(ft/.34)*lt:ft<=.66?Ut=(ft-.5)*ct:Ut=(1-ft)/.34*lt,W=c+.65+Ut}else if(i==="battleship"){const ct=Math.min(3.5,Math.max(2.2,Math.abs(v-g)*.35+.8));let lt=0;ft<.28?lt=ft/.28*ct:ft<=.72?lt=ct:lt=(1-ft)/.28*ct,W=c*.85+lt}else i==="box"&&(W=Math.max(.75,c*.72));const J=Math.max(U+W,tt+.62);S.push(new I(Mt,J,Ct)),Mt<y&&(y=Mt),Mt>E&&(E=Mt),Ct<A&&(A=Ct),Ct>L&&(L=Ct)}const D=new Yt,N=new di(S),O=Math.max(14,_*2),F=e==="log"?this.logBarkMat:n==="cyan"?this.steelRailCyanMat:n==="magenta"?this.steelRailMagentaMat:n==="mint"?this.steelRailMintMat:this.steelRailMat;if(e==="log"){const ft=S.map(tt=>new I(tt.x,tt.y-.52,tt.z)),ot=new di(ft),Tt=new Q(new ui(ot,O,.52,8,!1),this.logBarkMat);Tt.castShadow=!0,Tt.receiveShadow=!0,D.add(Tt);const Mt=S.map(tt=>new I(tt.x,tt.y-.05,tt.z)),Ct=new di(Mt),U=new Q(new ui(Ct,O,.16,5,!1),this.steelRailMat);D.add(U)}else if(i==="box"||i==="battleship"){const pt=u.width*.5,ft=i==="battleship"?.55:.48,ot=[],Tt=[],Mt=[];for(let tt=0;tt<S.length;tt++){const W=S[tt],J=S[Math.max(0,tt-1)],ct=S[Math.min(S.length-1,tt+1)],lt=ct.x-J.x,Ut=ct.z-J.z,ne=Math.hypot(lt,Ut)||1,me=-Ut/ne,Zt=lt/ne,Ee=tt/Math.max(1,S.length-1)*(o/4);if(ot.push(W.x-me*pt,W.y,W.z-Zt*pt),ot.push(W.x+me*pt,W.y,W.z+Zt*pt),ot.push(W.x-me*pt,W.y-ft,W.z-Zt*pt),ot.push(W.x+me*pt,W.y-ft,W.z+Zt*pt),Tt.push(0,Ee,1,Ee,0,Ee,1,Ee),tt>0){const ye=(tt-1)*4,Ye=tt*4;Mt.push(ye,ye+1,Ye,ye+1,Ye+1,Ye),Mt.push(ye+2,ye,Ye+2,ye,Ye,Ye+2),Mt.push(ye+1,ye+3,Ye+1,ye+3,Ye+3,Ye+1)}}const Ct=new ie;Ct.setAttribute("position",new Vt(ot,3)),Ct.setAttribute("uv",new Vt(Tt,2)),Ct.setIndex(Mt),Ct.computeVertexNormals();const U=new Q(Ct,this.boxDeckMat);U.castShadow=!0,U.receiveShadow=!0,D.add(U);for(const tt of[-1,1]){const W=S.map((ct,lt)=>{const Ut=S[Math.max(0,lt-1)],ne=S[Math.min(S.length-1,lt+1)],me=ne.x-Ut.x,Zt=ne.z-Ut.z,Ee=Math.hypot(me,Zt)||1,ye=-Zt/Ee,Ye=me/Ee;return new I(ct.x+ye*tt*pt,ct.y-.05,ct.z+Ye*tt*pt)}),J=new di(W);D.add(new Q(new ui(J,O,.09,6,!1),F))}}else if(i==="double_barrel")for(const ft of[-1,1]){const ot=S.map((Ct,U)=>{const tt=S[Math.max(0,U-1)],W=S[Math.min(S.length-1,U+1)],J=W.x-tt.x,ct=W.z-tt.z,lt=Math.hypot(J,ct)||1,Ut=-ct/lt,ne=J/lt;return new I(Ct.x+Ut*ft*.34,Ct.y-.14,Ct.z+ne*ft*.34)}),Tt=new di(ot),Mt=new Q(new ui(Tt,O,.14,7,!1),F);Mt.castShadow=!0,D.add(Mt)}else{const ft=S.map(U=>new I(U.x,U.y-.16,U.z)),ot=new di(ft),Tt=new Q(new ui(ot,O,.16,7,!1),F);Tt.castShadow=!0,D.add(Tt);const Mt=S.map(U=>new I(U.x,U.y-.02,U.z)),Ct=new di(Mt);D.add(new Q(new ui(Ct,O,.06,5,!1),this.deckMat))}if(e!=="log"){const pt=Math.max(3,Math.floor(o/7));for(let ft=0;ft<=pt;ft++){const ot=Math.round(ft/pt*(S.length-1)),Tt=S[ot],Mt=this.terrain.getHeight(Tt.x,Tt.z)-.7,Ct=Tt.y-(i==="box"||i==="battleship"?.35:.18),U=Math.max(.5,Ct-Mt),tt=new Q(new qe(.08,.11,U,6),this.steelPostMat);tt.position.set(Tt.x,Mt+U*.5,Tt.z),D.add(tt)}}const z=S[0],j=S[Math.min(1,S.length-1)],nt=j.x-z.x,at=j.z-z.z,q=Math.hypot(nt,at)||1,xt=nt/q,V=at/q,et=Math.atan2(-xt,-V),ut=e==="log",st=ut?9:4.4,Et=z.x-xt*(st*.48),Pt=z.z-V*(st*.48),Ot=this.terrain.getHeight(Et,Pt),Qt=z.y-.03,Ft=i==="box"||i==="battleship"?u.width+.5:ut?3.8:1.8,ee=Math.max(ut?.85:.42,(Qt-Ot)*.72),B=new Q(new Gt(Ft,ee,st),this.kickerMat);if(B.position.set(Et,(Ot+Qt)*.5-(ut?.18:.25),Pt),B.rotation.order="YXZ",B.rotation.y=et,B.rotation.x=Math.atan2(Math.max(ut?.65:.28,Qt-Ot),st),B.castShadow=ut,B.receiveShadow=!0,D.add(B),ut){const pt=new Q(new Gt(Ft+.12,.22,.55),this.kickerLipMat);pt.position.set(z.x,z.y-.06,z.z),pt.rotation.y=et,D.add(pt);const ft=-V,ot=xt;for(const Tt of[-1,1]){const Mt=z.x+ft*Tt*(Ft*.54),Ct=z.z+ot*Tt*(Ft*.54),U=this.terrain.getHeight(Mt,Ct),tt=new Q(new qe(.11,.13,2.5,6),this.steelRailMat);tt.position.set(Mt,U+1.15,Ct),D.add(tt);const W=new Q(new Gt(.65,.42,.08),this.kickerLipMat);W.position.set(Mt-ft*Tt*.3,U+2.15,Ct-ot*Tt*.3),W.rotation.y=et,D.add(W)}}this.scene.add(D);const pe=[];for(let pt=0;pt<S.length-1;pt++){const ft=S[pt],ot=S[pt+1],Tt=new I().subVectors(ot,ft),Mt=Tt.length()||1,Ct=Tt.clone().divideScalar(Mt),U=Math.atan2(-Ct.x,-Ct.z),tt=new I(Math.cos(U),0,-Math.sin(U)),W=new I().crossVectors(tt,Ct).normalize();W.y<0&&W.negate(),pe.push({a:ft,b:ot,tangent:Ct,normal:W,rotY:U})}const zt=pe[0],Bt=pe[pe.length-1],Lt=Math.hypot(zt.tangent.x,zt.tangent.z)||1,Kt=zt.tangent.x/Lt,Rt=zt.tangent.z/Lt,k=Math.hypot(Bt.tangent.x,Bt.tangent.z)||1,R=Bt.tangent.x/k,X=Bt.tangent.z/k,K=S[0],it=S[S.length-1],Z=48,wt=18,mt=Math.min(y,it.x+R*Z,K.x-Kt*wt)-13,yt=Math.max(E,it.x+R*Z,K.x-Kt*wt)+13,Wt=Math.min(A,it.z+X*Z,K.z-Rt*wt)-13,rt=Math.max(L,it.z+X*Z,K.z-Rt*wt)+13,bt={type:e,shape:i,label:u.label,pointsMult:u.mult,latCapture:u.latCapture,x:r,z:a,minX:y-2.5,maxX:E+2.5,endZ:A,maxZ:L,clearMinX:mt,clearMaxX:yt,clearMinZ:Wt,clearMaxZ:rt,entryPt:K,entryDirX:Kt,entryDirZ:Rt,entryRunwayLen:wt,exitPt:it,exitDirX:R,exitDirZ:X,exitRunwayLen:Z,length:o,rotY:l,cosY:f,sinY:p,points:S,segData:pe,curve:N,mesh:D};return this.rails.push(bt),bt}queryRailContact(t,e=null){let i=null,n=1/0;for(let r=0;r<this.rails.length;r++){const a=this.rails[r];if(t.z>a.maxZ+2.5||t.z<a.endZ-2.5||t.x<a.minX||t.x>a.maxX||(t.x-a.exitPt.x)*a.exitDirX+(t.z-a.exitPt.z)*a.exitDirZ>=-.05||(t.x-a.entryPt.x)*a.entryDirX+(t.z-a.entryPt.z)*a.entryDirZ<(a.type==="log"?-1.2:-.45))continue;const l=e===a?a.latCapture+.5:a.latCapture,d=l*l;a.segData.length-1;const h=Math.max(1,a.segData.length);for(let u=0;u<a.segData.length;u++){const f=a.segData[u],p=f.b.x-f.a.x,_=f.b.z-f.a.z,g=p*p+_*_;if(g<1e-6)continue;let m=((t.x-f.a.x)*p+(t.z-f.a.z)*_)/g;m<0?m=0:m>1&&(m=1);const M=f.a.x+p*m,v=f.a.z+_*m,x=t.x-M,w=t.z-v,b=x*x+w*w;if(b>d)continue;const T=f.a.y+(f.b.y-f.a.y)*m,C=t.y-T;C>1.6||C<-.78||b<n&&(n=b,i={rail:a,type:a.type,shape:a.shape,label:a.label,pointsMult:a.pointsMult,progress:Math.max(0,Math.min(1,(u+m)/h)),railTopY:T,centerX:M,centerZ:v,tangent:f.tangent,normal:f.normal,rotY:f.rotY})}}return i}_buildAbyssFloorMesh(t,e,i,n,r,a,o=-1){const l=[],d=[],h=[],u=Math.max(1,t-e),f=u/(r*2);for(let g=0;g<=32;g++){const m=g/32,M=t-m*u,v=this.terrain.getValleyCenterX(M),x=M*i-n;if(l.push(v-r,x,M),l.push(v+r,x,M),d.push(0,m*f),d.push(1,m*f),g>0){const w=(g-1)*2,b=w+1,T=w+2,C=w+3;h.push(w,b,T,b,C,T)}}const p=new ie;p.setAttribute("position",new Vt(l,3)),p.setAttribute("uv",new Vt(d,2)),p.setIndex(h),p.computeVertexNormals();const _=new Q(p,a);return o>=0&&(_.userData.abyssThemeIdx=o),_}_addAbyssBackdrop(t,e,i,n){const r=new Yt,a=t-e,o=this.graphicsMode==="enhanced";if(i===0){const c=this._buildAbyssFloorMesh(t+10,e-10,n,48,88,o?this.cloudShaderMat:this.cloudMat,0);c.visible=o,r.add(c);for(let l=0;l<24;l++){const d=Math.sin(this.runSeed+l*37.1)*43758.5453,h=d-Math.floor(d),u=Math.sin(this.runSeed+l*91.3)*43758.5453,f=u-Math.floor(u),p=t-l/24*a,_=this.terrain.getValleyCenterX(p)+(h-.5)*115,g=p*n-34-f*16,m=new Q(this.cloudGeo,this.cloudMat);m.position.set(_,g,p),m.scale.set(16+h*18,5+f*4.5,14+f*16),r.add(m)}}else if(i===1){r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.neonShaderMat:this.neonVoidMat,1));for(let c=0;c<16;c++){const l=Math.sin(this.runSeed+c*53.7)*43758.5453,d=l-Math.floor(l),h=t-c/16*a,u=c%2===0?1:-1,f=this.terrain.getValleyCenterX(h)+u*(32+d*28),p=h*n-38-d*10,_=new Q(this.spireGeo,this.crystalMat);_.position.set(f,p,h),_.scale.set(2.4,2.8,2.4),_.rotation.set(d*.3,d*3,u*.2),r.add(_)}}else if(i===2){r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.lavaShaderMat:this.lavaMat,2));for(let c=0;c<14;c++){const l=Math.sin(this.runSeed+c*73.1)*43758.5453,d=l-Math.floor(l),h=t-c/14*a,u=c%2===0?1:-1,f=this.terrain.getValleyCenterX(h)+u*(32+d*26),p=h*n-40,_=new Q(this.spireGeo,this.rockMat);_.position.set(f,p,h),_.scale.set(3.2,3,3.2),r.add(_)}}else if(i>=4){const c=this._chasmShaderMats[i]||this.auroraShaderMat,l=this._chasmClassicMats[i]||this.auroraVoidMat;r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,84,o?c:l,i));const d=i===4||i===7?20:16;for(let h=0;h<d;h++){const u=Math.sin(this.runSeed+h*59.3+i*17.7)*43758.5453,f=u-Math.floor(u),p=Math.sin(this.runSeed+h*97.1+i*29.3)*43758.5453,_=p-Math.floor(p),g=t-h/d*a,m=h%2===0?1:-1,M=this.terrain.getValleyCenterX(g)+m*(30+f*34),v=g*n-36-_*12;if(i===4||i===7){const x=new Q(this.cloudGeo,this.cloudMat);x.position.set(M,v,g),x.scale.set(16+f*18,4.5+_*4.5,14+_*16),r.add(x)}else if(i===5){const x=new Q(this.spireGeo,h%2===0?this.crystalMat:this.iceCrystalMat);x.position.set(M,v,g),x.scale.set(2.5,3.3,2.5),x.rotation.set(f*.28,f*3.1,m*.18),r.add(x)}else if(i===6){const x=new Q(this.spireGeo,this.rockMat);x.position.set(M,v-3,g),x.scale.set(3,3.6,3),x.rotation.y=_*Math.PI,r.add(x)}else{const x=new Q(this.spireGeo,h%2===0?this.steelRailCyanMat:this.steelRailMagentaMat);x.position.set(M,v+4+_*10,g),x.scale.set(1.6,2.4,1.6),x.rotation.set(f*1.4,_*3.1,f*1.2),r.add(x)}}}else{r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.auroraShaderMat:this.auroraVoidMat,3));for(let c=0;c<18;c++){const l=Math.sin(this.runSeed+c*61.9)*43758.5453,d=l-Math.floor(l),h=t-c/18*a,u=c%2===0?1:-1,f=this.terrain.getValleyCenterX(h)+u*(32+d*28),p=h*n-38-d*10,_=new Q(this.spireGeo,this.iceCrystalMat);_.position.set(f,p,h),_.scale.set(2.3,3.1,2.3),_.rotation.set(d*.25,d*3.1,u*.18),r.add(_)}}this.scene.add(r),this.decorations.push({z:e,mesh:r})}_addStagePortal(t,e,i){const n=this.terrain.getHeight(t,e),r=new Yt,a=16,o=13.5,c=i==="surf"?this.surfEdgeMat:this.kickerLipMat,l=new Gt(.95,o+6,.95);for(const h of[-1,1]){const u=new Q(l,this.deckFrameMat);u.position.set(t+h*a,n+o*.5-2,e),r.add(u);const f=new Q(new Gt(.35,o,1.05),c);f.position.set(t+h*(a-.35),n+o*.5,e),r.add(f)}const d=new Q(new Gt(a*2+1.2,1.1,1.1),c);d.position.set(t,n+o,e),r.add(d),this.scene.add(r),this.decorations.push({z:e,mesh:r})}_buildFinishArch(t){const e=this.terrain.getValleyCenterX(t),i=this.terrain.getHeight(e,t),n=new Yt,r=22,a=15.5,o=document.createElement("canvas");o.width=1024,o.height=192;const c=o.getContext("2d"),l=32;for(let O=0;O<o.height;O+=l)for(let F=0;F<o.width;F+=l){const z=(F/l+O/l&1)===0;c.fillStyle=z?"#0b111a":"#f8fafc",c.fillRect(F,O,l,l)}c.fillStyle="rgba(11, 17, 26, 0.86)",c.fillRect(282,42,460,108),c.strokeStyle="#ffcf40",c.lineWidth=6,c.strokeRect(282,42,460,108),c.fillStyle="#ffcf40",c.font="900 84px system-ui, -apple-system, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("FINISH",512,99);const d=new ri(o),h=new De({map:d}),u=document.createElement("canvas");u.width=256,u.height=256;const f=u.getContext("2d");for(let O=0;O<256;O+=32)for(let F=0;F<256;F+=32)f.fillStyle=(F/32+O/32&1)===0?"#0b111a":"#f8fafc",f.fillRect(F,O,32,32);const p=new ri(u);p.wrapS=ke,p.wrapT=ke,p.repeat.set(1,3);const _=new vt({map:p,roughness:.45,metalness:.1}),g=new vt({color:16765516,emissive:16754688,emissiveIntensity:.95,roughness:.2,metalness:.55}),m=new Gt(1.45,a+7,1.45);for(const O of[-1,1]){const F=e+O*r,z=this.terrain.getHeight(F,t),j=new Q(m,this.deckFrameMat);j.position.set(F,z+a*.5-2,t),n.add(j);const nt=new Q(new Gt(.45,a+2,1.6),g);nt.position.set(F-O*.55,z+a*.5,t),n.add(nt);const at=new Q(new Gt(.28,7.5,2.2),_);at.position.set(F-O*1.4,z+a-5.2,t),n.add(at);const q=new Q(new Ic(1.3,0),g);q.position.set(F,z+a+2.4,t),n.add(q)}const M=r*2+2.2,v=new Q(new Gt(M,3.6,1.4),this.deckFrameMat);v.position.set(e,i+a-.2,t),n.add(v);const x=new Wi(M-1,3.2),w=new Q(x,h);w.position.set(e,i+a-.2,t+.74),n.add(w);const b=new Q(x,h);b.position.set(e,i+a-.2,t-.74),b.rotation.y=Math.PI,n.add(b);for(const O of[-1.95,1.55]){const F=new Q(new Gt(M+.8,.48,1.65),g);F.position.set(e,i+a+O,t),n.add(F)}const T=new ri(u);T.wrapS=ke,T.wrapT=ke,T.repeat.set(12,1);const C=new De({map:T,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),S=24,y=3.2,E=[],A=[],L=[];for(let O=0;O<=S;O++){const F=O/S,z=e-r+F*r*2,j=this.terrain.getHeight(z,t+y*.5)+.16,nt=this.terrain.getHeight(z,t-y*.5)+.16;E.push(z,j,t+y*.5),E.push(z,nt,t-y*.5),A.push(F,0,F,1)}for(let O=0;O<S;O++){const F=O*2,z=F+1,j=F+2,nt=F+3;L.push(F,j,z,z,j,nt)}const D=new ie;D.setAttribute("position",new Vt(E,3)),D.setAttribute("uv",new Vt(A,2)),D.setIndex(L),D.computeVertexNormals();const N=new Q(D,C);n.add(N),this.scene.add(n),this.decorations.push({z:t,mesh:n})}_addSlalomGate(t,e,i,n=6.2,r=!0){const a=new Yt,o=r?i?this.kickerLipMat:this.surfEdgeMat:this.steelRailMat,c=[];for(const l of[-1,1]){const d=t+l*n,h=this.terrain.getHeight(d,e),u=new Q(new qe(.12,.12,4.4,6),o);u.position.set(d,h+2,e),a.add(u),c.push(u);const f=new Q(new Gt(1.25,.82,.09),o);f.position.set(d-l*.62,h+3.6,e),a.add(f),c.push(f)}this.scene.add(a),this.decorations.push({z:e,mesh:a}),r&&this.slalomGates.push({x:t,z:e,halfWidth:n,passed:!1,missed:!1,meshes:c})}_addTrailRibbon(t){if(!t||t.length<2)return;const e=[],i=[],n=3.2;let r=0;for(let c=0;c<t.length-1;c++){const l=t[c],d=t[c+1],h=6;for(let u=0;u<=h;u++){if(c>0&&u===0)continue;const f=u/h,p=l.x+(d.x-l.x)*f,_=l.z+(d.z-l.z)*f,g=this.terrain.getHeight(p-n,_)+.14,m=this.terrain.getHeight(p+n,_)+.14;e.push(p-n,g,_),e.push(p+n,m,_),r>=2&&i.push(r-2,r-1,r,r-1,r+1,r),r+=2}}const a=new ie;a.setAttribute("position",new Vt(e,3)),a.setIndex(i);const o=new Q(a,this.trailRibbonMat);this.scene.add(o),this.decorations.push({z:t[t.length-1].z,mesh:o})}_addForestSideRailPath(t,e,i,n,r){const a=n.length||22,c=e-42,l=c-a,d=l-52,h=this._sampleTrailX(t,e),u=this._sampleTrailX(t,(c+l)*.5),f=this._sampleTrailX(t,d),p=i*(16+Math.min(4,Math.max(0,(30-a)*.15))),_=Math.max(8,ae.CANYON_HALF_WIDTH-14),g=this.terrain.getValleyCenterX(c-a*.5),m=E=>Math.max(g-_,Math.min(g+_,E)),M=E=>this.ramps.some(A=>A.type==="kicker"&&!A.floating&&c+a+24>A.endZ&&c-a-24<A.z&&Math.abs(E-A.x)<A.halfWidth+9);let v=m(u+p);if(M(v)){const E=m(u-p);M(E)||(v=E)}const x=v-u,b=-this.terrain.getValleySlopeX(c-a*.5)*.72;this._addRail({...n,x:v,z:c,rotY:b});const T=v-Math.sin(b)*a,C=[{x:h,z:e,halfWidth:6.5},{x:h+x*.55,z:e-20,halfWidth:6.8},{x:v,z:c,halfWidth:7.4},{x:(v+T)*.5,z:(c+l)*.5,halfWidth:7.4},{x:T,z:l,halfWidth:8.4},{x:T-x*.35,z:l-24,halfWidth:8.2},{x:f,z:d,halfWidth:6.8}];this._addTrailRibbon(C),r.push(C);const S=h+x*.42,y=e-12;this._addSlalomGate(S,y,i>0,5.2,!1)}_canyonClampX(t,e,i=14){const n=this.terrain.getValleyCenterX(e),r=Math.max(8,ae.CANYON_HALF_WIDTH-i);return Math.max(n-r,Math.min(n+r,t))}_makeSwing(t,e,i,n){const r=t(e)*Math.PI*2,a=n*(.8+t(e+1)*.5),o=i*(.75+t(e+2)*.5),c=t(e+3)*Math.PI*2;return l=>o*Math.sin(l*a+r)+o*.35*Math.sin(l*a*2.3+c)}_minDistToTrail(t,e,i){if(!t||t.length===0)return 1/0;if(t.length===1)return Math.hypot(e-t[0].x,i-t[0].z);let n=1/0,r=0;for(let c=0;c<t.length-1;c++){const l=t[c],d=t[c+1],h=d.x-l.x,u=d.z-l.z,f=h*h+u*u||1;let p=((e-l.x)*h+(i-l.z)*u)/f;p=p<0?0:p>1?1:p;const _=Math.hypot(e-(l.x+h*p),i-(l.z+u*p));_<n&&(n=_,r=c)}const a=c=>{const l=Math.max(0,Math.min(t.length-2,c)),d=t[l],h=t[l+1];return(h.x-d.x)/Math.max(.01,d.z-h.z)},o=Math.abs(a(r+1)-a(r-1));return n-Math.min(2.6,o*3.2)}_makeSpacingGrid(){const e=new Map,i=(r,a)=>r==="rock"&&a==="rock"?5.4:r==="rock"||a==="rock"?4.8:4.4,n=(r,a)=>r*100003+a;return{canPlace(r,a,o,c=0){const l=Math.floor(r/10),d=Math.floor(a/10);for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){const f=e.get(n(l+h,d+u));if(f)for(const p of f){const _=Math.min(2.8,(c+(p.radius||0))*.22),g=i(o,p.kind)+_,m=p.x-r,M=p.z-a;if(m*m+M*M<g*g)return!1}}return!0},add(r,a,o,c=0){const l=n(Math.floor(r/10),Math.floor(a/10));let d=e.get(l);d||e.set(l,d=[]),d.push({x:r,z:a,kind:o,radius:c})}}}_pickWeighted(t,e){let i=0;for(let n=0;n<e.length;n++)if(i+=e[n][1],t<=i)return e[n][0];return e[e.length-1][0]}_rollTreeScale(t,e){return e==="pine_stump"||e==="mountain_juniper"?.8+t*.65:t<.24?.55+t/.24*.3:t<.78?.95+(t-.24)/.54*.5:1.75+(t-.78)/.22*.7}_rollRockScale(t,e){return e?t<.3?.72+t/.3*.58:t<.76?1.3+(t-.3)/.46*.7:2+(t-.76)/.24*.65:t<.42?.65+t/.42*.55:t<.86?1.2+(t-.42)/.44*.75:1.95+(t-.86)/.14*.6}_getBiomeScatterProfile(t,e){return e===9?{rockChance:.2,isBoulderField:!1,trees:[["alpine_birch",.625],["snow_hemlock",.14],["tall_spruce",.11],["dead_snag",.065],["pine_stump",.06]],rocks:[["boulder_cluster",.4],["granite_boulder",.35],["slate_slab",.25]],ambient:[["trail_marker_cairn",.24],["powder_drift",.46],["mountain_juniper",.3]]}:e===2||t==="boulder_field"?{rockChance:.74,isBoulderField:!0,trees:[["dead_snag",.46],["snow_hemlock",.38],["mountain_juniper",.16]],rocks:[["boulder_cluster",.26],["slate_slab",.22],["jagged_spire",.2],["granite_boulder",.18],["snow_drift_rock",.14]],ambient:[["trail_marker_cairn",.4],["powder_drift",.44],["mountain_juniper",.16]]}:e===7?{rockChance:.56,isBoulderField:!0,trees:[["snow_hemlock",.56],["tall_spruce",.44]],rocks:[["glacial_erratic",.38],["jagged_spire",.3],["snow_drift_rock",.32]],ambient:[["ice_shard_cluster",.52],["powder_drift",.48]]}:e===4||e===10||t==="chute_slalom"?{rockChance:.18,isBoulderField:!1,trees:[["tall_spruce",.38],["broad_fir",.26],["snow_hemlock",.26],["dead_snag",.1]],rocks:[["jagged_spire",.52],["slate_slab",.48]],ambient:[["powder_drift",.58],["mountain_juniper",.24],["trail_marker_cairn",.18]]}:e===3||e===1||e===5||e===6||e===8||t==="powder_bowl"?{rockChance:.26,isBoulderField:!1,trees:[["tall_spruce",.28],["broad_fir",.26],["snow_hemlock",.28],["alpine_birch",.18]],rocks:[["boulder_cluster",.36],["jagged_spire",.34],["glacial_erratic",.3]],ambient:[["powder_drift",.62],["ice_shard_cluster",.18],["mountain_juniper",.2]]}:{rockChance:.16,isBoulderField:!1,trees:[["tall_spruce",.29],["broad_fir",.24],["snow_hemlock",.21],["alpine_birch",.08],["dead_snag",.07],["mountain_juniper",.06],["pine_stump",.05]],rocks:[["granite_boulder",.3],["boulder_cluster",.28],["slate_slab",.22],["snow_drift_rock",.2]],ambient:[["powder_drift",.44],["mountain_juniper",.36],["trail_marker_cairn",.2]]}}_sampleTrailX(t,e){if(!t||t.length===0)return this.terrain.getValleyCenterX(e);if(e>=t[0].z)return t[0].x;for(let i=0;i<t.length-1;i++){const n=t[i],r=t[i+1];if(e<=n.z&&e>=r.z){const a=(n.z-e)/Math.max(.01,n.z-r.z);return n.x+(r.x-n.x)*a}}return t[t.length-1].x}_scatterTerrainStage(t,e,i,n){const{mode:r,stageIdx:a,diff:o=0}=n,c=this.getChunkAtZ?this.getChunkAtZ((t+e)*.5):null,l=typeof n.themeIdx=="number"?n.themeIdx:c&&typeof c.downhillThemeIdx=="number"?c.downhillThemeIdx:typeof a=="number"?a%fi.downhill.length:-1,d=this._getBiomeScatterProfile(r,l),h=this.graphicsMode==="enhanced",u=r==="dense_timber"||r==="chute_slalom"||l===9||l===10?Math.max(7.2,10.2-o*3):Math.max(7.8,10.5-o*2.7),f=r==="dense_timber"||l===9?Math.min(14,Math.round(9+o*5)):r==="chute_slalom"||l===10?Math.min(13,Math.round(9+o*4)):r==="boulder_field"||l===2||l===7?Math.min(12,Math.round(9+o*3)):Math.min(11,Math.round(9+o*2)),p=r==="boulder_field"||l===7||l===9?2:1,_=this._makeSpacingGrid(),g=(M,v,x)=>{const w=Math.sin(this.runSeed+M*17.31+v*83.7+x*41.9)*43758.5453;return w-Math.floor(w)},m=(M,v,x)=>{for(const w of i)if(!(v>w[0].z+8||v<w[w.length-1].z-10)&&this._minDistToTrail(w,M,v)<x)return!0;return!1};for(let M=t;M>e;M-=u){const v=this.terrain.getValleyCenterX(M),x=r==="boulder_field"||l===2,T=Math.max(x?8:6.6,(x?10.4:r==="chute_slalom"?8.2:r==="dense_timber"?9.4:9.6)-o*2.4);for(let C=0;C<f;C++){const S=g(M,C,1),y=g(M,C,2),E=g(M,C,3),A=g(M,C,4),L=g(M,C,5);let D=(S-.5)*(ae.CANYON_HALF_WIDTH*1.92);r==="powder_bowl"&&(D=(S>.5?1:-1)*(Math.max(15,25-o*8)+y*(ae.CANYON_HALF_WIDTH-16)));const N=v+D,O=M+(y-.5)*u*.92,F=E<d.rockChance,z=F?this._pickWeighted(A,d.rocks):this._pickWeighted(A,d.trees),j=F?this._rollRockScale(L,d.isBoulderField):this._rollTreeScale(L,z),nt=F?j*.85:Math.min(2,.75+j*.32),at=Math.min(2.6,Math.max(0,nt-1.1)*.9);if(m(N,O,T+at)||this._isNearAnyRamp(N,O,10)||!_.canPlace(N,O,F?"rock":"tree",nt))continue;const q=this.terrain.getHeight(N,O),xt=g(M,C,6)*Math.PI*2;if(F){const V=this.props.createRock(z,j,S,y,h);if(m(N,O,T+V.radius+1.4)||this._isNearAnyRamp(N,O,9.5+V.radius)||!_.canPlace(N,O,"rock",V.radius))continue;V.mesh.position.set(N,q,O),V.mesh.rotation.y=xt,V.mesh.updateMatrix(),V.mesh.matrixAutoUpdate=!1,this.scene.add(V.mesh),_.add(N,O,"rock",V.radius),this.obstacles.push({type:"rock",x:N,y:q,z:O,radius:V.radius,height:V.height,mesh:V.mesh})}else{const V=this.props.createTree(z,j,S,y,h);if(m(N,O,T+V.radius+1.4)||this._isNearAnyRamp(N,O,9.5+V.radius)||!_.canPlace(N,O,"tree",V.radius))continue;V.mesh.position.set(N,q,O),V.mesh.rotation.order="YXZ",V.mesh.rotation.y=xt;const et=z==="pine_stump"||z==="mountain_juniper"?.35:1;V.mesh.rotation.x=(g(M,C,7)-.5)*.11*et,V.mesh.rotation.z=(g(M,C,8)-.5)*.11*et,V.mesh.updateMatrix(),V.mesh.matrixAutoUpdate=!1,this.scene.add(V.mesh),_.add(N,O,"tree",V.radius),this.obstacles.push({type:"tree",x:N,y:q,z:O,radius:V.radius,height:V.height,mesh:V.mesh})}}for(let C=0;C<p;C++){const S=g(M,C,21),y=g(M,C,22),E=g(M,C,23),A=g(M,C,24),L=(S-.5)*(ae.CANYON_HALF_WIDTH*1.85),D=v+L,N=M+(y-.5)*u;if(m(D,N,T+.5)||this._isNearAnyRamp(D,N,10.5))continue;const O=this._pickWeighted(E,d.ambient),F=this.terrain.getHeight(D,N);let z;if(O==="mountain_juniper")z=this.props.createTree("mountain_juniper",.42+A*.28,S,y,h).mesh;else{const j=O==="powder_drift"?.9+A*1.15:O==="ice_shard_cluster"?.8+A*.95:.85+A*.55;z=this.props.createAmbientProp(O,j,S,y)}z.position.set(D,F,N),z.rotation.y=A*Math.PI*2,z.updateMatrix(),z.matrixAutoUpdate=!1,this.scene.add(z),this.decorations.push({z:N,mesh:z,isAmbientProp:!0})}}}_nextPatternName(t){if(t===0)return"opening_drop";if(this.patternBag.length===0){this.patternBag=[...this.map.patterns];for(let e=this.patternBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this.patternBag[e],this.patternBag[i]]=[this.patternBag[i],this.patternBag[e]]}}return this.patternBag.pop()}_spawnNextSetpiece(){const t=this.patternIndex++,e=this.nextSpawnZ,i=this.terrain.getValleyCenterX(e),n=c=>{const l=Math.sin(this.runSeed+t*91.7+c*41.3)*43758.5453;return l-Math.floor(l)},r=this._nextPatternName(t),a=n(9)>.5?1:-1;let o=130;if(r==="opening_drop"||r==="wedge_chain"){const c=r==="opening_drop",l=c?78:66+Math.round(n(1)*16),d=c?i+4.8:i+(n(2)-.5)*16;this._addRamp({type:"wedge",x:d,z:e,length:l,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(e-l*.5)*.72,lipLift:.95});const h=c?-1:a,u=e-l-17,f=this.terrain.getValleyCenterX(u)+h*6.5;this._addRing(f,this.terrain.getHeight(f,u)+8.8,u);const p=e-l-33,_=68+Math.round(n(3)*14),g=this.terrain.getValleyCenterX(p-_*.4)+h*12.5;this._addRamp({type:"wedge",x:g,z:p,length:_,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(p-_*.5)*.72,lipLift:1.05}),this._scatterForest(e-15,p-_-12),o=l+33+_+30}else if(r==="halfpipe_corridor"){const c=76+Math.round(n(1)*16),l=this.terrain.getValleyCenterX(e-c*.5),d=-this.terrain.getValleySlopeX(e-c*.5)*.72;this._addRamp({type:"right_ramp",x:l-21,z:e,length:c,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:d,lipLift:1.05}),this._addRamp({type:"left_ramp",x:l+21,z:e-8,length:c,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:d,lipLift:1.05});const h=e-26,u=this.terrain.getValleyCenterX(h);this._addRamp({type:"kicker",x:u,z:h,length:20,halfWidth:6,peakHeight:5.4,elevOffset:-.3,rotY:d,lipLift:0});const f=h-32,p=this.terrain.getValleyCenterX(f);this._addRing(p,this.terrain.getHeight(p,f)+9.4,f),this._scatterForest(e+5,e-c-22),o=c+38}else if(r==="slalom_weave"){let c=e,l=a;const d=this.map.id==="aurora"||this.map.id==="cyber"?4:3;for(let h=0;h<d;h++){const u=54+Math.round(n(h+2)*12),f=this.terrain.getValleyCenterX(c-u*.5),p=-this.terrain.getValleySlopeX(c-u*.5)*.7,_=f+l*(11.5+n(h+6)*3.5);if(this._addRamp({type:l>0?"left_ramp":"right_ramp",x:_,z:c,length:u,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:p+l*.06,lipLift:.95}),h<d-1){const g=c-u-14,m=this.terrain.getValleyCenterX(g);this._addRing(m,this.terrain.getHeight(m,g)+8.4,g)}c-=u+28,l*=-1}this._scatterForest(e+5,c-10),o=e-c+22}else if(r==="step_down_surf"){let c=e,l=a;const d=[3.6,1.4,-.4];for(let h=0;h<3;h++){const u=52+h*8,f=this.terrain.getValleyCenterX(c-u*.5),p=-this.terrain.getValleySlopeX(c-u*.5)*.72,_=h===2?"wedge":l>0?"left_ramp":"right_ramp",g=h===2?f:f+l*12;this._addRamp({type:_,x:g,z:c,length:u,halfWidth:10.2,peakHeight:12,elevOffset:d[h],rotY:p,lipLift:h===2?1.2:.75});const m=c-u-13,M=this.terrain.getValleyCenterX(m)-l*4;this._addRing(M,this.terrain.getHeight(M,m)+9.2+d[h]*.5,m),c-=u+26,l*=-1}this._scatterForest(e+5,c-10),o=e-c+20}else if(r==="sky_bridge"){const l=this.terrain.getValleyCenterX(e-23),d=-this.terrain.getValleySlopeX(e-46*.5)*.72;this._addRamp({type:"kicker",x:l,z:e,length:20,halfWidth:6.5,peakHeight:5.8,elevOffset:-.2,rotY:d,lipLift:0});const h=e-34,u=86,f=this.terrain.getValleyCenterX(h-u*.5),p=-this.terrain.getValleySlopeX(h-u*.5)*.72;this._addRamp({type:"wedge",x:f,z:h,length:u,halfWidth:9.6,peakHeight:11.4,elevOffset:3.4,rotY:p,lipLift:1.2});for(const m of[.35,.85]){const M=h-u*m,v=this.terrain.getValleyCenterX(M);this._addRing(v,this.terrain.getHeight(v,M)+14.5,M)}const _=h-32,g=this.terrain.getValleyCenterX(_)+a*22;this._addRamp({type:"kicker",x:g,z:_,length:19,halfWidth:6,peakHeight:5.5,elevOffset:-.3,rotY:p,lipLift:0}),this._scatterForest(e+5,h-u-18),o=34+u+36}else if(r==="ring_tunnel"){const l=a,d=this.terrain.getValleyCenterX(e-96*.5),h=-this.terrain.getValleySlopeX(e-96*.5)*.72;this._addRamp({type:l>0?"left_ramp":"right_ramp",x:d+l*12,z:e,length:96,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:h,lipLift:1.15});for(const u of[.22,.52,.82]){const f=96*u,p=e-f*Math.cos(h),_=d+l*12-l*4.5-f*Math.sin(h);this._addRing(_,this.terrain.getHeight(_,p)+7.2,p)}this._scatterForest(e+5,e-96-18),o=130}else if(r==="curved_spiral_surf"){const c=a;let l=this.terrain.getValleyCenterX(e)+c*14,d=e,h=-this.terrain.getValleySlopeX(d)*.7;const u=46;for(let f=0;f<3;f++){if(this._addRamp({type:c>0?"left_ramp":"right_ramp",x:l,z:d,length:u,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:h,lipLift:f===2?1.25:0}),f===1){const p=d-u*.5,_=l-c*4.8;this._addRing(_,this.terrain.getHeight(_,p)+8.5,p)}l-=Math.sin(h)*(u-2),d-=Math.cos(h)*(u-2),h-=c*.16}this._scatterForest(e+5,d-16),o=e-d+32}else if(r==="bridge_overpass"){const l=this.terrain.getValleyCenterX(e-42),d=-this.terrain.getValleySlopeX(e-84*.5)*.72;this._addRamp({type:"wedge",x:l,z:e-10,length:74,halfWidth:9.2,peakHeight:11,elevOffset:4.4,rotY:d,lipLift:1.2}),this._addRing(l,this.terrain.getHeight(l,e-48)+16.5,e-48),this._addRamp({type:"right_ramp",x:l-22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:d,lipLift:1}),this._addRamp({type:"left_ramp",x:l+22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:d,lipLift:1}),this._addRing(l,this.terrain.getHeight(l,e-78)+7.2,e-78),this._scatterForest(e+5,e-84-18),o=120}else if(r==="gap_transfer_chain"){let c=e,l=a;for(let d=0;d<4;d++){const u=this.terrain.getValleyCenterX(c-23);if(this._addRamp({type:"wedge",x:u+l*14,z:c,length:46,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:-this.terrain.getValleySlopeX(c-46*.5)*.72,lipLift:1.1}),d<3){const f=c-46-11,p=this.terrain.getValleyCenterX(f);this._addRing(p,this.terrain.getHeight(p,f)+8.8,f)}c-=68,l*=-1}this._scatterForest(e+5,c-14),o=e-c+22}else if(r==="double_decker_surf"){const l=a,d=this.terrain.getValleyCenterX(e-88*.5),h=-this.terrain.getValleySlopeX(e-88*.5)*.72;this._addRamp({type:l>0?"left_ramp":"right_ramp",x:d+l*14,z:e,length:88,halfWidth:11.4,peakHeight:13.6,elevOffset:-.5,rotY:h,lipLift:1.05}),this._addRamp({type:l>0?"left_ramp":"right_ramp",x:d+l*18,z:e-6,length:76,halfWidth:9,peakHeight:10.6,elevOffset:6.2,rotY:h,lipLift:1.2});for(const u of[.3,.72]){const f=e-88*u,p=d+l*12;this._addRing(p,this.terrain.getHeight(p,f)+14.5,f)}this._scatterForest(e+5,e-88-18),o=122}else if(r==="canyon_mega_kickers"){const c=-this.terrain.getValleySlopeX(e-35)*.72;for(let u=0;u<3;u++){const f=e-u*34,p=this.terrain.getValleyCenterX(f)+(u-1)*14*a;this._addRamp({type:"kicker",x:p,z:f,length:21,halfWidth:6.4,peakHeight:6,elevOffset:-.3,rotY:c,lipLift:0});const _=f-24,g=this.terrain.getValleyCenterX(_)+(u-1)*13*a;this._addRing(g,this.terrain.getHeight(g,_)+10.6,_)}const l=e-102,d=72,h=this.terrain.getValleyCenterX(l-d*.5);this._addRamp({type:"wedge",x:h,z:l,length:d,halfWidth:10.8,peakHeight:12.8,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(l-d*.5)*.72,lipLift:1.1}),this._scatterForest(e+5,l-d-15),o=102+d+34}else{const c=e,l=this.terrain.getValleyCenterX(c),d=-this.terrain.getValleySlopeX(c-20)*.72;this._addRamp({type:"kicker",x:l-15,z:c,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:d,lipLift:0}),this._addRamp({type:"kicker",x:l+15,z:c-10,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:d,lipLift:0});const h=c-46,u=90,f=this.terrain.getValleyCenterX(h-u*.5);this._addRamp({type:"wedge",x:f,z:h,length:u,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(h-u*.5)*.72,lipLift:1.25});const p=h-u-20,_=this.terrain.getValleyCenterX(p);this._addRing(_,this.terrain.getHeight(_,p)+9.8,p),this._scatterForest(e+5,p-15),o=46+u+42}this.nextSpawnZ-=o}_addRing(t,e,i){const n=new Q(this.ringGeo,this.ringMat);n.position.set(t,e,i),this.scene.add(n),this.rings.push({x:t,y:e,z:i,radius:5.4,collected:!1,mesh:n})}_addRamp(t){const{type:e,x:i,z:n,length:r,halfWidth:a,peakHeight:o,elevOffset:c=-.5,rotY:l=0,lipLift:d=1,floating:h=!1,allowOverlap:u=!1}=t,f=i-Math.sin(l)*r,p=n-Math.cos(l)*r,_=this.map.slopeGrade??ae.SLOPE_GRADE,g=h?n*_+c:this.terrain.getHeight(i,n)+c;if(h&&!u&&e!=="kicker"&&this._wouldRampOverlap(i,n,f,p,r,a,g,o,h))return null;const M=((h?p*_+c:this.terrain.getHeight(f,p)+c)-g)/r,v={type:e,x:i,y:g,z:n,endZ:Math.min(n,p),length:r,halfWidth:a,peakHeight:o,rotY:l,cosY:Math.cos(l),sinY:Math.sin(l),slopePerM:M,lipLift:d,floating:h,minLx:e==="right_ramp"?0:-a,maxLx:e==="left_ramp"?0:a,mesh:null};return v.mesh=this._buildRampMesh(v),this.scene.add(v.mesh),this.ramps.push(v),v}_wouldRampOverlap(t,e,i,n,r,a,o,c,l){if(!l)return!1;const d=Math.min(e,n),h=Math.max(.01,r),u=(i-t)/h,f=(n-e)/h,p=-f,_=u;for(let g=0;g<this.ramps.length;g++){const m=this.ramps[g];if(!m.floating||m.type==="kicker"||d>m.z-2||e<m.endZ+2||Math.abs(o-m.y)>=5.5)continue;const M=a+.5;for(let v=2;v<=h-2;v+=4)for(let x=-1;x<=1;x++){const w=t+u*v+p*M*x,b=e+f*v+_*M*x,T=w-m.x,C=b-m.z,S=T*m.cosY-C*m.sinY,y=-(T*m.sinY+C*m.cosY);if(y>2&&y<m.length-2&&S>m.minLx-.5&&S<m.maxLx+.5)return!0}}return!1}_evalRampSurfaceY(t,e,i){const n=Math.max(0,Math.min(1,i/t.length)),r=t.y+i*t.slopePerM;if(t.type==="kicker")return r+t.peakHeight*Math.pow(n,1.65);let a=0;if(n>.82&&t.lipLift>0){const l=(n-.82)/.18;a=t.lipLift*l*l}const o=Math.min(1,Math.abs(e)/t.halfWidth),c=t.peakHeight*(1-o);return r+c+a}_buildRampMesh(t){const e=new Yt,i=20,n=t.type==="kicker",r=(c,l,d)=>{const h=n?4:3,u=[],f=[],p=[];for(let M=0;M<=i;M++){const v=M/i*t.length;for(let x=0;x<=h;x++){const w=c+x/h*(l-c),b=this._evalRampSurfaceY(t,w,v),T=t.x+w*t.cosY-v*t.sinY,C=t.z-w*t.sinY-v*t.cosY;u.push(T,b,C),f.push(x/h,v/16)}}const _=h+1;for(let M=0;M<i;M++)for(let v=0;v<h;v++){const x=M*_+v,w=x+1,b=(M+1)*_+v,T=b+1;p.push(x,w,b,w,T,b)}const g=new ie;g.setAttribute("position",new Vt(u,3)),g.setAttribute("uv",new Vt(f,2)),g.setIndex(p),g.computeVertexNormals();const m=new Q(g,d);return m.castShadow=!0,m.receiveShadow=!0,m},a=(c,l)=>{const d=[],h=[];for(let f=0;f<=i;f++){const p=f/i*t.length,_=this._evalRampSurfaceY(t,c,p),g=_-l,m=t.x+c*t.cosY-p*t.sinY,M=t.z-c*t.sinY-p*t.cosY;d.push(m,_,M),d.push(m,g,M)}for(let f=0;f<i;f++){const p=f*2,_=p+1,g=p+2,m=p+3;h.push(p,_,g,_,m,g)}const u=new ie;return u.setAttribute("position",new Vt(d,3)),u.setIndex(h),u.computeVertexNormals(),new Q(u,n?this.kickerMat:this.surfBaseMat)},o=c=>{const l=t.type==="wedge"?[-t.halfWidth,0,t.halfWidth]:t.type==="right_ramp"?[0,t.halfWidth]:[-t.halfWidth,0],d=[],h=[],u=t.y+c*t.slopePerM-(t.floating?1.4:4);for(let p=0;p<l.length;p++){const _=l[p],g=this._evalRampSurfaceY(t,_,c),m=t.x+_*t.cosY-c*t.sinY,M=t.z-_*t.sinY-c*t.cosY;d.push(m,g,M),d.push(m,u,M)}for(let p=0;p<l.length-1;p++){const _=p*2,g=_+1,m=_+2,M=_+3;h.push(_,g,m,g,M,m)}const f=new ie;return f.setAttribute("position",new Vt(d,3)),f.setIndex(h),f.computeVertexNormals(),new Q(f,t.floating?this.floatingHullMat:this.surfBaseMat)};if(n){e.add(r(-t.halfWidth,t.halfWidth,this.kickerMat)),e.add(a(-t.halfWidth,9)),e.add(a(t.halfWidth,9));const c=t.length,l=this._evalRampSurfaceY(t,0,c),d=t.x-c*t.sinY,h=t.z-c*t.cosY,u=new Q(new Gt(t.halfWidth*2,.35,.9),this.kickerLipMat);u.position.set(d,l-.1,h),u.rotation.y=t.rotY,e.add(u);for(const f of[-1,1]){const p=t.x+f*(t.halfWidth+.3)*t.cosY-c*t.sinY,_=t.z-f*(t.halfWidth+.3)*t.sinY-c*t.cosY,g=new Q(new qe(.08,.08,3.2,6),this.kickerLipMat);g.position.set(p,l+1.4,_),e.add(g)}}else{const c=t.floating?1.5:6;if((t.type==="wedge"||t.type==="right_ramp")&&(e.add(r(0,t.halfWidth,this.surfIceMat)),e.add(a(t.halfWidth,c))),(t.type==="wedge"||t.type==="left_ramp")&&(e.add(r(-t.halfWidth,0,this.surfIceMat)),e.add(a(-t.halfWidth,c))),t.type!=="wedge"&&e.add(a(0,t.floating?t.peakHeight+1.4:t.peakHeight+6)),e.add(o(0)),e.add(o(t.length)),t.floating){const u=[];for(let p=0;p<=i;p++){const _=p/i*t.length,g=t.y+_*t.slopePerM-1.3,m=t.x-_*t.sinY,M=t.z-_*t.cosY;u.push(new I(m,g,M))}const f=new Q(new ui(new di(u),16,.24,6,!1),this.surfEdgeMat);e.add(f)}const l=[];for(let u=0;u<=i;u++){const f=u/i*t.length,p=this._evalRampSurfaceY(t,0,f)+.08,_=t.x-f*t.sinY,g=t.z-f*t.cosY;l.push(new I(_,p,g))}const d=new di(l),h=new Q(new ui(d,22,.2,6,!1),this.surfEdgeMat);e.add(h)}return e}queryRampContact(t,e=.9){let i=null,n=1/0;for(let r=0;r<this.ramps.length;r++){const a=this.ramps[r];if(t.z>a.z+6||t.z<a.endZ-6)continue;const o=t.x-a.x,c=t.z-a.z,l=o*a.cosY-c*a.sinY,d=-(o*a.sinY+c*a.cosY);if(d<-.5||d>(a.type==="kicker"?a.length:a.length+.4)||l<a.minLx-.5||l>a.maxLx+.5)continue;const h=Math.max(0,Math.min(a.length,d)),u=Math.max(a.minLx,Math.min(a.maxLx,l)),f=this._evalRampSurfaceY(a,u,h),p=.25;let _=u,g=u;a.type==="wedge"?u>=0?(_=Math.max(0,u-p),g=Math.min(a.maxLx,u+p)):(_=Math.max(a.minLx,u-p),g=Math.min(0,u+p)):(_=Math.max(a.minLx,u-p),g=Math.min(a.maxLx,u+p));const m=Math.max(.01,g-_),M=(this._evalRampSurfaceY(a,g,h)-this._evalRampSurfaceY(a,_,h))/m,v=Math.max(0,h-p),x=Math.min(a.length,h+p),w=Math.max(.01,x-v),b=(this._evalRampSurfaceY(a,u,x)-this._evalRampSurfaceY(a,u,v))/w,T=a.cosY,C=M,S=-a.sinY,y=-a.sinY,E=b,A=-a.cosY,L=E*S-A*C,D=A*T-y*S,N=y*C-E*T,O=Math.hypot(L,D,N)||1,F=new I(L/O,D/O,N/O);F.y<0&&F.negate();const j=(t.y-f)*F.y;if(j<=e&&j>=-2.4){const nt=Math.abs(j);if(nt<n){n=nt;let at=0;a.type!=="kicker"&&(a.type==="right_ramp"?at=1:a.type==="left_ramp"?at=-1:at=u>=0?1:-1),i={ramp:a,normal:F,surfY:f,signedDist:j,penetration:e-j,u:h,lx:u,faceSide:at,isKicker:a.type==="kicker",nearExit:h>a.length*.88}}}}return i}checkRings(t){let e=null;for(const i of this.rings){if(i.collected)continue;if((t.x-i.x)**2+(t.y-i.y)**2+(t.z-i.z)**2<i.radius*i.radius){i.collected=!0,i.mesh.material=this.ringHitMat,e=i;break}}return e}checkObstacleCollision(t,e=.65){for(let i=0;i<this.obstacles.length;i++){const n=this.obstacles[i];if(Math.abs(t.z-n.z)>n.radius+e+1.5||t.y>n.y+n.height)continue;const r=t.x-n.x,a=t.z-n.z,o=n.radius+e;if(r*r+a*a<o*o)return n}return null}_scatterForest(t,e){const i=this.getDifficultyAtZ((t+e)*.5),n=Math.max(7.6,13.5-i*4.5),r=this.map.treeDensity??4,a=Math.min(14,Math.round(Math.max(3,r)+i*6)),o=this.map.obstacleTheme||"alpine",c=Math.max(9.5,14-i*3.5),l=this._makeSpacingGrid(),d=this.graphicsMode==="enhanced",h=o==="canyon"?[["jagged_spire",.34],["slate_slab",.34],["boulder_cluster",.32]]:o==="arctic"?[["glacial_erratic",.4],["jagged_spire",.25],["snow_drift_rock",.35]]:[["granite_boulder",.3],["boulder_cluster",.28],["slate_slab",.22],["snow_drift_rock",.2]],u=o==="canyon"?[["tall_spruce",.26],["dead_snag",.26],["broad_fir",.24],["pine_stump",.12],["mountain_juniper",.12]]:o==="arctic"?[["snow_hemlock",.44],["tall_spruce",.36],["dead_snag",.2]]:[["tall_spruce",.3],["broad_fir",.24],["snow_hemlock",.22],["alpine_birch",.1],["dead_snag",.07],["pine_stump",.07]];for(let f=t;f>e;f-=n){const p=this.terrain.getValleyCenterX(f);for(let _=0;_<a;_++){const g=Math.sin(this.runSeed+f*13.37+_*71.1)*43758.5453,m=g-Math.floor(g),M=Math.sin(this.runSeed+f*29.73+_*113.9)*43758.5453,v=M-Math.floor(M),x=Math.sin(this.runSeed+f*41.29+_*149.7)*43758.5453,w=x-Math.floor(x),b=Math.sin(this.runSeed+f*53.17+_*197.3)*43758.5453,T=b-Math.floor(b),C=(m-.5)*(ae.CANYON_HALF_WIDTH*1.9),S=p+C,y=f+(v-.5)*10;if(y>-65&&Math.abs(C)<26||this._isNearAnyRamp(S,y,c))continue;const E=v>.76;if(!l.canPlace(S,y,E?"rock":"tree"))continue;const A=this.terrain.getHeight(S,y);if(o==="crystal"&&!E){const L=.9+m*.95,D=1.05*L;if(y>-65&&Math.abs(C)<26+D||this._isNearAnyRamp(S,y,Math.max(c,9.5+D))||!l.canPlace(S,y,"tree",D))continue;const N=new Q(this.spireGeo,this.crystalMat);N.position.set(S,A+3.2*L,y),N.scale.set(L,L*1.15,L),N.rotation.y=v*Math.PI,N.castShadow=!0,N.updateMatrix(),N.matrixAutoUpdate=!1,this.scene.add(N),l.add(S,y,"tree",D),this.obstacles.push({type:"crystal",x:S,y:A,z:y,radius:D,height:8.5*L,mesh:N})}else if(o==="arctic"&&v>.55&&!E){const L=.85+m*.8,D=1*L;if(y>-65&&Math.abs(C)<26+D||this._isNearAnyRamp(S,y,Math.max(c,9.5+D))||!l.canPlace(S,y,"tree",D))continue;const N=new Q(this.spireGeo,this.iceCrystalMat);N.position.set(S,A+3*L,y),N.scale.set(L,L,L),N.rotation.y=v*Math.PI,N.castShadow=!0,N.updateMatrix(),N.matrixAutoUpdate=!1,this.scene.add(N),l.add(S,y,"tree",D),this.obstacles.push({type:"crystal",x:S,y:A,z:y,radius:D,height:8*L,mesh:N})}else if(E){const L=this._pickWeighted(w,h),D=this._rollRockScale(T,o==="canyon"),N=this.props.createRock(L,D,m,v,d);if(y>-65&&Math.abs(C)<26+N.radius||this._isNearAnyRamp(S,y,Math.max(c,9.5+N.radius))||!l.canPlace(S,y,"rock",N.radius))continue;N.mesh.position.set(S,A,y),N.mesh.rotation.y=w*Math.PI*2,N.mesh.updateMatrix(),N.mesh.matrixAutoUpdate=!1,this.scene.add(N.mesh),l.add(S,y,"rock",N.radius),this.obstacles.push({type:"rock",x:S,y:A,z:y,radius:N.radius,height:N.height,mesh:N.mesh})}else{const L=this._pickWeighted(w,u),D=this._rollTreeScale(T,L),N=this.props.createTree(L,D,m,v,d);if(y>-65&&Math.abs(C)<26+N.radius||this._isNearAnyRamp(S,y,Math.max(c,9.5+N.radius))||!l.canPlace(S,y,"tree",N.radius))continue;N.mesh.position.set(S,A,y),N.mesh.rotation.order="YXZ",N.mesh.rotation.y=w*Math.PI*2;const O=L==="pine_stump"||L==="mountain_juniper"?.35:1;N.mesh.rotation.x=(m-.5)*.11*O,N.mesh.rotation.z=(T-.5)*.11*O,N.mesh.updateMatrix(),N.mesh.matrixAutoUpdate=!1,this.scene.add(N.mesh),l.add(S,y,"tree",N.radius),this.obstacles.push({type:"tree",x:S,y:A,z:y,radius:N.radius,height:N.height,mesh:N.mesh})}}}}_isNearAnyRamp(t,e,i){for(let r=0;r<this.ramps.length;r++){const a=this.ramps[r];if(e>a.z+i+14||e<a.endZ-i-18)continue;const o=t-a.x,c=e-a.z,l=o*a.cosY-c*a.sinY,d=-(o*a.sinY+c*a.cosY);if(d>-i-12&&d<a.length+i+18&&l>a.minLx-i&&l<a.maxLx+i)return!0}const n=Math.max(0,i-9.5);for(let r=0;r<this.rails.length;r++){const a=this.rails[r];if(t<a.clearMinX-n||t>a.clearMaxX+n||e<a.clearMinZ-n||e>a.clearMaxZ+n)continue;const o=t-a.exitPt.x,c=e-a.exitPt.z,l=o*a.exitDirX+c*a.exitDirZ;if(l>=-2-n&&l<=a.exitRunwayLen+n){const _=Math.abs(-o*a.exitDirZ+c*a.exitDirX),g=7+Math.max(0,Math.min(a.exitRunwayLen,l))/a.exitRunwayLen*4.5;if(_<=g+n)return!0}const d=t-a.entryPt.x,h=e-a.entryPt.z,u=-(d*a.entryDirX+h*a.entryDirZ);if(u>=-2-n&&u<=a.entryRunwayLen+n&&Math.abs(-d*a.entryDirZ+h*a.entryDirX)<=6.5+n)return!0;const f=6.2+n,p=f*f;for(let _=0;_<a.segData.length;_++){const g=a.segData[_],m=g.b.x-g.a.x,M=g.b.z-g.a.z,v=m*m+M*M||1;let x=((t-g.a.x)*m+(e-g.a.z)*M)/v;x<0?x=0:x>1&&(x=1);const w=t-(g.a.x+m*x),b=e-(g.a.z+M*x);if(w*w+b*b<p)return!0}}return!1}_computeSlopeQuat(t,e){const n=this.terrain.getHeight(t-1.2,e),r=this.terrain.getHeight(t+1.2,e),a=this.terrain.getHeight(t,e-1.2),o=this.terrain.getHeight(t,e+1.2);return this._tmpNormal.set(n-r,1.2*2,a-o).normalize(),this._tmpQuat.setFromUnitVectors(this._upVec,this._tmpNormal)}_addContactShadow(t,e,i,n){const r=new Q(this.shadowDiscGeo,this.contactShadowMat);r.position.set(t,e+.08,i),r.quaternion.copy(this._computeSlopeQuat(t,i));const a=n*2;return r.scale.set(a,1,a),r.userData.isContactShadow=!0,r.visible=this.graphicsMode==="enhanced",this.scene.add(r),this.decorations.push({z:i,mesh:r}),r}_createPineTree(t,e=null,i=null){const n=new Yt,r=this.graphicsMode==="enhanced",a=new Q(this.trunkGeo,this.trunkMat);a.position.y=.7,a.castShadow=!0,n.add(a);const o=new Q(this.cone0Geo,this.pineMatAlt);o.position.set(.06,2.65,-.05),o.rotation.y=.42,o.castShadow=!1,o.receiveShadow=!1,o.userData.enhancedOnly=!0,o.visible=r,n.add(o);const c=new Q(this.cone1Geo,this.pineMat);c.position.y=4,c.castShadow=!0,c.receiveShadow=!1,n.add(c);const l=new Q(this.cone2Geo,this.pineMatAlt);l.position.y=6.2,l.rotation.y=.78,l.castShadow=!1,l.receiveShadow=!1,n.add(l);const d=new Q(this.cone3Geo,this.pineSnowMat);d.position.y=8.1,d.rotation.y=.25,d.castShadow=!1,d.receiveShadow=!1,n.add(d);const h=new Q(this.shadowDiscGeo,this.contactShadowMat);h.position.y=1.22/Math.max(.25,t),e!==null&&i!==null&&h.quaternion.copy(this._computeSlopeQuat(e,i)),h.scale.set(6,1,6),h.userData.isContactShadow=!0,h.visible=r,n.add(h);for(let u=0;u<n.children.length;u++){const f=n.children[u];f.updateMatrix(),f.matrixAutoUpdate=!1}return n.scale.setScalar(t),n}}class cx{constructor(t,e){this.terrain=t,this.course=e,this.profile=to.snowboard,this.pos=new I,this.vel=new I,this.surfaceNormal=new I(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.railYaw=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.grindSide=1,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.onStartDeck=!0,this.strafeSync=0,this.speed=0,this.horizSpeed=0,this.speedGainRate=0,this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason="",this.respawnInvuln=0,this.boostTimer=0,this.boostStrength=0,this.spinoutTimer=0,this.shielded=!1,this.onEvent=null,this.reset("snowboard")}setProfile(t){this.profile=to[t]||to.snowboard}reset(t){t&&this.setProfile(t);const e=this.course.getSpawnPoint();this.pos.copy(e),this.vel.set(0,-1.6,-17.5),this.surfaceNormal.set(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.onStartDeck=!!this.course.startPlatform,this.strafeSync=0,this.speedGainRate=0,this._resetAirTricks(),this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason="",this.respawnInvuln=0,this.boostTimer=0,this.boostStrength=0,this.spinoutTimer=0,this.shielded=!1}respawnAt(t){this.crashed=!1,this.crashReason="",this.pos.copy(t),this.vel.set(0,-1,-20),this.surfaceNormal.set(0,1,0),this.yaw=0,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.railCooldown=0,this.grindTime=0,this.grindPoints=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.trickSpinAccum=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.state="AIRBORNE",this.prevState="AIRBORNE",this.airTime=0,this.surfTime=0,this.respawnInvuln=2.2,this.boostTimer=0,this.boostStrength=0,this.spinoutTimer=0,this.coyoteTimer=.2,this.prevOnKicker=!1,this.kickerCooldown=.15,this.onStartDeck=!1,this.speed=this.vel.length(),this.horizSpeed=Math.hypot(this.vel.x,this.vel.z)}_resetAirTricks(){this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[]}_emit(t,e={}){this.onEvent&&this.onEvent(t,e)}applyTurboBoost(t=2,e=16){this.boostTimer=Math.max(this.boostTimer,t),this.boostStrength=Math.max(this.boostStrength,e);const i=e*.45,n=Math.hypot(this.vel.x,this.vel.z);n>.5?(this.vel.x+=this.vel.x/n*i,this.vel.z+=this.vel.z/n*i):(this.vel.x+=-Math.sin(this.yaw)*i,this.vel.z+=-Math.cos(this.yaw)*i)}applySpinout(t=.95){this.spinoutTimer=t,this.vel.x*=.58,this.vel.z*=.58,this.state==="GROUND"&&(this.vel.y=Math.max(this.vel.y,0)+2.8),this._emit("spinout",{duration:t})}applyDraftBoost(t,e=1){if(this.crashed||t<=0)return;const i=qt.MAX_VELOCITY+6;if(Math.hypot(this.vel.x,this.vel.z)>=i)return;const r=-Math.sin(this.yaw),a=-Math.cos(this.yaw),o=12.5*e*t;this.vel.x+=r*o,this.vel.z+=a*o;const c=Math.hypot(this.vel.x,this.vel.z);if(c>i){const l=i/c;this.vel.x*=l,this.vel.z*=l}}setShielded(t){this.shielded=!!t}step(t,e){if(this.crashed){this.vel.y-=ae.GRAVITY*t,this.pos.addScaledVector(this.vel,t);const q=this.terrain.getHeight(this.pos.x,this.pos.z)+.65;this.pos.y<q&&(this.pos.y=q,this.vel.y=Math.max(0,-this.vel.y*.25),this.vel.x*=Math.max(0,1-4*t),this.vel.z*=Math.max(0,1-4*t)),this.speed=this.vel.length();return}this.prevState=this.state;const i=this.vel.length();this.difficulty=this.course.getDifficultyAtZ(this.pos.z),e.jumpPressed?this.jumpBuffer=qt.JUMP_BUFFER_TIME:this.jumpBuffer>0&&(this.jumpBuffer=Math.max(0,this.jumpBuffer-t)),this.railCooldown>0&&(this.railCooldown=Math.max(0,this.railCooldown-t)),this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-t)),this.respawnInvuln>0&&(this.respawnInvuln=Math.max(0,this.respawnInvuln-t));const n=this.boostTimer>0?this.boostStrength:0;if(this.boostTimer>0){const q=n*1.15*t,xt=Math.hypot(this.vel.x,this.vel.z);xt>.5?(this.vel.x+=this.vel.x/xt*q,this.vel.z+=this.vel.z/xt*q):(this.vel.x+=-Math.sin(this.yaw)*q,this.vel.z+=-Math.cos(this.yaw)*q),this.boostTimer=Math.max(0,this.boostTimer-t),this.boostTimer<=0&&(this.boostStrength=0)}const r=this.spinoutTimer>0;r&&(this.spinoutTimer=Math.max(0,this.spinoutTimer-t));const a=this.yaw;let o=0;e.mouseDeltaX!==0&&(o-=e.mouseDeltaX*qt.MOUSE_SENSITIVITY);const c=(e.turnLeft?1:0)-(e.turnRight?1:0);c!==0&&(o+=c*qt.TURN_BIND_YAWSPEED*t);let l=(e.right?1:0)-(e.left?1:0);e.touchActive&&Math.abs(e.touchX)>.08&&(l=e.touchX);const d=e.pointerLocked||e.mouseDrag||c!==0;if(!d&&Math.abs(l)>.05&&this.state!=="SURFING"&&this.state!=="GRINDING"){const q=this.state==="AIRBORNE"?e.touchActive?1.45:1.05:1.25;o-=l*q*t}r&&(o*=.45,l*=.35),this.yaw+=o,this.state!=="AIRBORNE"&&(this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)),this.yaw=Math.max(-1.42,Math.min(1.42,this.yaw)));const h=(this.yaw-a)/t,u=-Math.sin(this.yaw),f=-Math.cos(this.yaw),p=Math.cos(this.yaw),_=-Math.sin(this.yaw),g=this.railCooldown<=0?this.course.queryRailContact(this.pos,this.activeRail):null,m=g?null:this.course.queryStartPlatform(this.pos,.94),M=g||m?null:this.course.queryRampContact(this.pos,.94),v=this.terrain.getHeight(this.pos.x,this.pos.z),x=this.terrain.getNormal(this.pos.x,this.pos.z);let w=!1,b=!1,T=!1,C=!1;this.onStartDeck=!1;const S=this.state==="GRINDING"?14:5.5;if(g&&this.vel.y<=S){w=!0,this.activeRail=g.rail,this.railType=g.type,this.railShape=g.shape||"straight",this.railLabel=g.label||(g.type==="log"?"TIMBER LOG":"RAIL GRIND"),this.railPointsMult=g.pointsMult||1,this.railProgress=g.progress??0,this.railYaw=g.rotY;const q=Math.min(1,t*24);this.pos.x+=(g.centerX-this.pos.x)*q,this.pos.z+=(g.centerZ-this.pos.z)*q;const xt=g.railTopY+.88;this.state==="GRINDING"?this.pos.y=xt:this.pos.y+=(xt-this.pos.y)*Math.min(1,t*32),this.surfaceNormal.copy(g.normal)}else if(m&&this.vel.y<=6)C=!0,this.onStartDeck=!0,this.pos.y=m.surfY+.88,this.surfaceNormal.copy(m.normal);else if(M){const q=this.vel.dot(M.normal);M.isKicker&&this.kickerCooldown<=0?(q<8.5||this.prevOnKicker)&&(T=!0,C=!0,this.surfaceNormal.copy(M.normal),this.pos.y=M.surfY+.86,this._clipVelocity(M.normal,1)):!M.isKicker&&q<6.5&&(M.normal.y>=qt.STANDABLE_NORMAL_Y?(C=!0,this.surfaceNormal.copy(M.normal),this.pos.y=Math.max(this.pos.y,M.surfY+.86)):(b=!0,this.surfaceNormal.copy(M.normal),this.surfFaceSide=M.faceSide,M.penetration>0&&this.pos.addScaledVector(M.normal,M.penetration)))}if(!w&&!b&&!C){const q=this.prevState==="GROUND"&&!this.onStartDeck&&this.vel.y<3.2,xt=q?qt.GROUND_STICK_DIST:.96;if(this.pos.y<=v+xt&&this.vel.y<=6.5){C=!0,this.pos.y=v+.88,this.surfaceNormal.copy(x);const V=this.vel.dot(x);q&&V>0&&this.vel.addScaledVector(x,-V*.85)}}if(w){if(this.state==="AIRBORNE"&&this._handleLanding(!1,null),this.state!=="GRINDING"){this.grindTime=0,this.grindPoints=0,this.crouchBounce=Math.max(this.crouchBounce,.45);const q=this.pos.x-g.centerX;this.grindSide=q<0?-1:1,this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=4.5;const xt=Math.max(26,this.vel.length()+3);this.vel.copy(g.tangent).multiplyScalar(xt),this._emit("rail_start",{type:g.type})}this.surfaceNormal.copy(g.normal),this.state="GRINDING",this.coyoteTimer=qt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0,this.grindTime+=t}else if(b)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!0,M),this.state="SURFING",this.coyoteTimer=qt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime+=t;else if(C)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!1,M),this.state="GROUND",this.coyoteTimer=qt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0;else{if(this.state==="GRINDING"&&this._finishGrind(!0),this.prevOnKicker&&this.kickerCooldown<=0){const q=Math.hypot(this.vel.x,this.vel.z);this.vel.y=Math.min(Math.max(this.vel.y+1.8,q*.27),14.5),this.kickerCooldown=.18}if(this.state==="SURFING"&&this.surfTime>.14){const q=Math.hypot(this.vel.x,this.vel.z);this.vel.y>-2.5&&q>20&&(this.vel.y=Math.min(this.vel.y+qt.SURF_LIP_LAUNCH_BOOST,11.5),this._emit("surf_launch",{speed:q}))}this.state="AIRBORNE",this.airTime+=t,this.surfTime=0,this.coyoteTimer=Math.max(0,this.coyoteTimer-t)}if(this.state==="GRINDING"&&g){const q=Math.min(qt.MAX_SNOW_SPEED+10+this.difficulty*8+n*.7,Math.max(26,this.vel.length()+6.5*t));this.vel.copy(g.tangent).multiplyScalar(q),this.pos.addScaledVector(this.vel,t),d||(this.yaw+=(this.railYaw-this.yaw)*Math.min(1,t*8)),this.grindPoints+=340*this.profile.trickMultiplier*this.railPointsMult*t,this.comboDecayTimer=4.5,this.strafeSync=Math.min(1,this.strafeSync+t*4),this.carveLean+=(l*.75-this.carveLean)*Math.min(1,t*10),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*10)}else if(this.state==="GROUND")this._stepGround(t,e,l,u,f,p,_,T),this.pos.addScaledVector(this.vel,t);else{this.vel.y-=.5*ae.GRAVITY*t,this._sourceAirAccelerate(t,l,h,p,_,b),b&&this._clipVelocity(this.surfaceNormal,qt.SURF_OVERBOUNCE),this.pos.addScaledVector(this.vel,t);const q=this.course.queryRampContact(this.pos,.94);if(q&&!q.isKicker&&q.normal.y<qt.STANDABLE_NORMAL_Y&&(q.penetration>0&&this.pos.addScaledVector(q.normal,q.penetration),this._clipVelocity(q.normal,qt.SURF_OVERBOUNCE),this.surfaceNormal.copy(q.normal),this.surfFaceSide=q.faceSide),this.vel.y-=.5*ae.GRAVITY*t,b||q&&!q.isKicker){const Et=q&&!q.isKicker?q.normal:this.surfaceNormal;this._clipVelocity(Et,qt.SURF_OVERBOUNCE),this.strafeSync>.35&&(this.comboDecayTimer=Math.max(this.comboDecayTimer,3.5));const Pt=-this.surfFaceSide*.85;this.carveLean+=(Pt-this.carveLean)*Math.min(1,t*11),this.tuckAmount+=(.25-this.tuckAmount)*Math.min(1,t*8)}else this._stepAirTricks(t,e,l,h);const xt=n*.7,V=qt.AIR_DRAG_THRESHOLD-3+this.difficulty*9+xt,et=qt.MAX_VELOCITY-4+this.difficulty*14+xt,ut=this.vel.length();if(ut>V){const Et=ut-V,Pt=b?qt.SURF_RAMP_DRAG*t:qt.AIR_HIGH_SPEED_DRAG*Et*t;this.vel.multiplyScalar(Math.max(.5,1-Pt))}const st=this.vel.length();st>et&&this.vel.multiplyScalar(et/st),this.vel.y>18.5&&(this.vel.y=18.5)}this.jumpBuffer>0&&this.coyoteTimer>0&&this._executeJump(T);const y=this.terrain.getValleyCenterX(this.pos.z),E=ae.CANYON_HALF_WIDTH+18,A=this.pos.x-y;Math.abs(A)>E&&(this.pos.x=y+Math.sign(A)*E,this.vel.x=-Math.sign(A)*Math.max(6,Math.abs(this.vel.x)*.55));const L=this.terrain.getHeight(this.pos.x,this.pos.z);if(!this.onStartDeck&&this.pos.y<L+.86&&(this.pos.y=L+.86,this.vel.y<0)){const q=this.terrain.getNormal(this.pos.x,this.pos.z);this._clipVelocity(q,1)}const D=this.course.checkStageTransition(this.pos.z);if(D){const q=D.zone==="downhill",V=Math.round((q?1200:500)*(1+this.difficulty*.85));this.score+=V,this.comboMultiplier=Math.min(8,this.comboMultiplier+(q?.5:.25)),this.comboDecayTimer=5.5,this._emit("stage_transition",{...D,bonus:V})}else if(this.course.map.mode!=="staged"){const q=Math.floor(this.distance/700)+1;if(q>this.lastEndlessZone){this.lastEndlessZone=q;const xt=Math.round(400*q);this.score+=xt,this._emit("zone_level_up",{level:q,bonus:xt})}}const N=this.course.checkRings(this.pos);if(N){const xt=this.vel.clone().normalize();this.vel.addScaledVector(xt,6.8),this.vel.y=Math.min(Math.max(this.vel.y+1.8,4.4),12),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5;const V=Math.round(400*this.comboMultiplier);this.score+=V,this._emit("ring",{points:V,pos:N})}const O=this.course.checkSlalomGates(this.pos);if(O)if(O.hit){this.trailStreak++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.15),this.comboDecayTimer=4.5;const q=140+Math.min(this.trailStreak,8)*45,xt=Math.round(q*this.comboMultiplier);this.score+=xt;const V=this.vel.length();if(V>4&&V<qt.MAX_SNOW_SPEED+6){const et=this.vel.clone().normalize();this.vel.addScaledVector(et,2.2)}this._emit("trail_gate",{streak:this.trailStreak,points:xt})}else this.trailStreak=0;const F=this.course.getAbyssKillInfo(this.pos);if(F&&this.pos.y<F.killY){this._triggerCrash(F.reason);return}if(this.respawnInvuln<=0){const q=this.course.checkObstacleCollision(this.pos,.62);if(q)if(this.shielded){this.shielded=!1,this.respawnInvuln=1.6;const xt=this.pos.x-(q.x??this.pos.x),V=this.pos.z-(q.z??this.pos.z),et=Math.hypot(xt,V);et>.05?(this.vel.x+=xt/et*6.5,this.vel.z+=V/et*2.5):this.vel.x=-this.vel.x*.4,this.vel.y=Math.max(this.vel.y,4.2),this._emit("shield_break",{obstacleType:q.type})}else{const xt=q.type==="tree"?"CLIPPED A PINE TREE":q.type==="crystal"?"SHATTERED A CRYSTAL SPIRE":"SMASHED A BOULDER";this._triggerCrash(xt);return}}r&&(this.carveLean=Math.sin(this.spinoutTimer*28)*.95),this.speed=this.vel.length(),this.horizSpeed=Math.hypot(this.vel.x,this.vel.z);const z=(this.speed-i)/t*ae.UPS_SCALE;this.speedGainRate+=(z-this.speedGainRate)*Math.min(1,t*8);const j=this.speed*3.6;j>this.topSpeedKmh&&(this.topSpeedKmh=j);const nt=Math.max(this.distance,-this.pos.z),at=nt-this.distance;if(this.distance=nt,at>0){const q=this.state==="SURFING"?2.6:1;this.score+=at*1.6*this.comboMultiplier*q}this.comboDecayTimer>0&&(this.comboDecayTimer-=t,this.comboDecayTimer<=0&&this.state==="GROUND"&&(this.comboMultiplier=Math.max(1,this.comboMultiplier-.35*t))),this.prevOnKicker=T,this.crouchBounce=Math.max(0,this.crouchBounce-t*3.8)}_sourceAirAccelerate(t,e,i,n,r,a){let o=!1;if(Math.abs(e)>.06){const c=Math.sign(e),l=Math.min(1,Math.abs(e));if(a){const d=l>.2?1:l/.2,h=n*c,u=r*c,f=qt.AIR_WISH_SPEED*d,p=Math.min(f,qt.AIR_SPEED_CAP),_=this.vel.x*h+this.vel.z*u,g=p-_;if(c===-this.surfFaceSide&&d>.45){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.5);const m=this.vel.length();if(m<qt.GROOVE_SPEED){const M=1-m/qt.GROOVE_SPEED,v=(.35+.65*M)*M*qt.LOW_END_SURF_BOOST;let x=this.vel.x,w=this.vel.y,b=this.vel.z;m<6&&(x=0,w=-.25,b=-1);const T=Math.hypot(x,w,b)||1;this.vel.x+=x/T*v*t,this.vel.y+=w/T*v*t,this.vel.z+=b/T*v*t}}if(g>0){let M=qt.SV_AIRACCELERATE*this.profile.airAccelScale*f*t;M>g&&(M=g),this.vel.x+=M*h,this.vel.z+=M*u}}else{const d=Math.hypot(this.vel.x,this.vel.z);if(d<8){const h=n*e,u=r*e;this.vel.x+=h*22*t,this.vel.z+=u*22*t}else{const h=c<0&&i>.06||c>0&&i<-.06,u=Math.abs(i),p=(.95+(h?Math.min(u,2.2)*.55:0))*this.profile.airAccelScale*l,_=-c*p*t,g=Math.cos(_),m=Math.sin(_),M=this.vel.x*g+this.vel.z*m,v=-this.vel.x*m+this.vel.z*g;if(this.vel.x=M,this.vel.z=v,h){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.2);const x=Math.min(1,u/.85)*(u>4.5?.5:1),T=6.4*(1+Math.max(0,1-d/qt.GROOVE_SPEED)*qt.LOW_END_AIR_BONUS)*x*l*this.profile.airAccelScale*t,C=1/d;this.vel.x+=this.vel.x*C*T,this.vel.z+=this.vel.z*C*T}}}}o||(this.strafeSync=Math.max(0,this.strafeSync-t*3))}_stepAirTricks(t,e,i,n){if(this.airTime>.08){this.trickSpinAccum+=Math.abs(n)*t;const a=(e.forward?1:0)-(e.back?1:0);if(a!==0)this.trickFlipDir=a,this.trickFlipAngle+=a*this.profile.flipRate*t;else{const c=Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle));Math.abs(c)<1.05&&(this.trickFlipAngle-=c*Math.min(1,t*9.5))}const o=Math.floor((Math.abs(this.trickFlipAngle)+.55)/(Math.PI*2));if(o>this.trickFlipsDone){this.trickFlipsDone=o;const c=this.trickFlipDir>0?"FRONTFLIP":"BACKFLIP";this.pendingTrickLabels.push(o>1?`${o}x ${c}`:c),this.pendingTrickPoints+=Math.round(450*this.profile.trickMultiplier),this._emit("trick_pop",{label:c})}if(e.grab){if(!this.isGrabbing){this.isGrabbing=!0;const c=this.profile.grabs,l=Math.floor(Math.abs(this.pos.z*.13+this.airTime*7))%c.length;this.activeGrabName=c[l],this.pendingTrickLabels.includes(this.activeGrabName)||this.pendingTrickLabels.push(this.activeGrabName),this._emit("trick_pop",{label:this.activeGrabName})}this.grabDuration+=t,this.pendingTrickPoints+=260*this.profile.trickMultiplier*t}else this.isGrabbing=!1}const r=i*.55;this.carveLean+=(r-this.carveLean)*Math.min(1,t*7),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*6)}_stepGround(t,e,i,n,r,a,o,c){const l=this.surfaceNormal;this.vel.y-=ae.GRAVITY*t,this._clipVelocity(l,1);const d=qt.SNOW_CARVE_GRIP*this.profile.carveGrip,h=qt.SNOW_STEER_ACCEL*this.profile.carveGrip;i!==0&&(this.vel.x+=a*i*h*t,this.vel.z+=o*i*h*t);const u=Math.hypot(this.vel.x,this.vel.z);if(u>2){const v=n*u,x=r*u,w=Math.min(1,d*.28*t);this.vel.x+=(v-this.vel.x)*w,this.vel.z+=(x-this.vel.z)*w}const f=qt.GROOVE_SPEED-2+this.difficulty*7,p=qt.MAX_SNOW_SPEED-3+this.difficulty*10+(this.boostTimer>0?this.boostStrength*.7:0),_=this.vel.length();if(!this.onStartDeck&&!e.back&&_<f){const v=1-_/f,x=qt.LOW_END_SNOW_BOOST*Math.pow(v,.85);this.vel.x+=n*x*t,this.vel.z+=r*x*t}if(this.onStartDeck)this.vel.z-=7*t,this.vel.z<-23&&(this.vel.z=-23);else if(e.forward){const v=qt.TUCK_BOOST*this.profile.tuckBonus;this.vel.x+=n*v*t,this.vel.z+=r*v*t}else if(e.back&&!c){const v=Math.max(0,1-qt.BRAKE_DRAG*t);this.vel.x*=v,this.vel.z*=v}this.vel.z>-16&&(this.vel.z-=20*t),c&&(this.vel.x+=n*6.5*t,this.vel.z+=r*6.5*t),this._clipVelocity(l,1);const g=this.vel.length();if(g>18){const v=Math.min(1,(g-18)/18),x=qt.SNOW_BASE_DRAG*g*v*t;this.vel.multiplyScalar(Math.max(0,1-x))}g>p&&!c&&this.vel.multiplyScalar(1-1.15*t),this.strafeSync=Math.max(0,this.strafeSync-t*4);const m=i*.78;this.carveLean+=(m-this.carveLean)*Math.min(1,t*11);const M=e.forward?1:e.back?-.35:0;this.tuckAmount+=(M-this.tuckAmount)*Math.min(1,t*9)}_finishGrind(t){const e=this.railShape==="rainbow"||this.railShape==="battleship";if(this.grindPoints>35){const i=Math.round(this.grindPoints*this.comboMultiplier);this.score+=i,i>this.bestCombo&&(this.bestCombo=i);const n=this.railLabel||(this.railType==="log"?"LOG SLIDE":"RAIL GRIND");this._emit("rail_end",{points:i,label:n,type:this.railType})}t&&this.grindTime>.12&&(this.vel.y=e?Math.max(this.vel.y+4,5.8):Math.max(this.vel.y+3.2,4.5)),this.railCooldown=Math.max(this.railCooldown,.24),this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0}_executeJump(t){this.jumpBuffer=0,this.coyoteTimer=0;const e=this.profile.jumpImpulse;if(this.state==="GRINDING"){const i=this.railProgress,n=this.railPointsMult||1;if(this._finishGrind(!1),this.railCooldown=.3,i>=.7){this.vel.y=Math.min(Math.max(this.vel.y+e*1.15,e*1.32),17.8);const r=Math.hypot(this.vel.x,this.vel.z);r>1&&(this.vel.x+=this.vel.x/r*4.2,this.vel.z+=this.vel.z/r*4.2),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5.5;const a=Math.round(600*this.comboMultiplier*n);this.score+=a,a>this.bestCombo&&(this.bestCombo=a),this._emit("rail_pop_bonus",{tier:"perfect",points:a})}else if(i>=.45){this.vel.y=Math.min(Math.max(this.vel.y+e*.96,e*1.12),15.8);const r=Math.round(250*this.comboMultiplier*n);this.score+=r,this._emit("rail_pop_bonus",{tier:"good",points:r})}else this.vel.y=Math.min(Math.max(this.vel.y+e*.85,e*.95),14.5)}else this.state==="SURFING"?(this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e*.8),14.8),this.vel.x+=this.surfaceNormal.x*3.5,this.vel.z+=this.surfaceNormal.z*1.6):t?(this.kickerCooldown=.24,this.prevOnKicker=!1,this.vel.y=Math.min(Math.max(this.vel.y+e*.62,e*1.02),16)):this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e),14);this.state="AIRBORNE",this.crouchBounce=.7,this._emit("jump",{speed:this.vel.length()})}_handleLanding(t,e){const i=this.airTime;this.crouchBounce=Math.min(1,.35+i*.45);const n=Math.abs(Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle)));if(i>.35&&n>1.22){this._triggerCrash("LANDED UPSIDE DOWN");return}const r=this.trickSpinAccum*180/Math.PI,a=Math.floor((r+40)/180)*180;if(a>=180&&i>.32&&(this.pendingTrickLabels.unshift(`${a}° SPIN`),this.pendingTrickPoints+=Math.round(a*1.35*this.profile.trickMultiplier)),t&&i>.24){const o=Math.abs(this.vel.dot(this.surfaceNormal)),c=this.vel.length();this._clipVelocity(this.surfaceNormal,qt.SURF_OVERBOUNCE);const l=this.vel.length();if(l>1&&o<c*.72){const d=Math.min(qt.MAX_VELOCITY,c*.985+1.8);if(d>l&&this.vel.multiplyScalar(d/l),e&&e.ramp!==this.lastRampId){this.lastRampId=e.ramp,this.surfChainCount++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.35),this.comboDecayTimer=5;const u=Math.round(250*this.comboMultiplier);this.pendingTrickPoints+=u,this.pendingTrickLabels.push(this.surfChainCount>1?`SURF CHAIN x${this.surfChainCount}`:"CLEAN SURF BOARD"),this._emit("surf_catch",{chain:this.surfChainCount,points:u})}}}else t||(this._clipVelocity(this.surfaceNormal,1),this.surfChainCount=0,this.lastRampId=null);if(this.pendingTrickPoints>25){const o=Math.round(this.pendingTrickPoints*this.comboMultiplier);this.score+=o,o>this.bestCombo&&(this.bestCombo=o),this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=5.5,this._emit("trick_banked",{points:o,labels:[...this.pendingTrickLabels],multiplier:this.comboMultiplier})}else i>.45&&this._emit("land_soft",{airDuration:i});if(Math.abs(this.trickSpinAccum)>1.8){const o=Math.atan2(-this.vel.x,-this.vel.z);this.yaw=Math.max(-1.2,Math.min(1.2,o))}this._resetAirTricks()}_triggerCrash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.vel.y=Math.max(this.vel.y,7.5),this.vel.x*=.45,this.vel.z*=.45,this._emit("crash",{reason:t}))}_clipVelocity(t,e=1){const i=this.vel.dot(t)*e;i<0&&(this.vel.x-=t.x*i,this.vel.y-=t.y*i,this.vel.z-=t.z*i);const n=this.vel.dot(t);n<0&&(this.vel.x-=t.x*n,this.vel.y-=t.y*n,this.vel.z-=t.z*n)}getLiveTrickSummary(){if(this.state!=="AIRBORNE"||this.airTime<.2)return null;const t=[...this.pendingTrickLabels];let e=this.pendingTrickPoints;const i=this.trickSpinAccum*180/Math.PI,n=Math.floor((i+40)/180)*180;return n>=180&&(t.unshift(`${n}° SPIN`),e+=Math.round(n*1.35*this.profile.trickMultiplier)),e<20&&t.length===0?null:{points:Math.round(e*this.comboMultiplier),labels:t}}}class Od{constructor(t){this.scene=t,this.root=new Yt,this.tiltGroup=new Yt,this.spinGroup=new Yt,this.flipGroup=new Yt,this.flourishGroup=new Yt,this.root.add(this.tiltGroup),this.tiltGroup.add(this.spinGroup),this.spinGroup.add(this.flipGroup),this.flipGroup.add(this.flourishGroup),this.scene.add(this.root),this.riderType="snowboard",this.parts={},this._currentUp=new I(0,1,0),this._targetQuat=new Yi,this._worldUp=new I(0,1,0),this._crashTumble=new I,this.ringTrick=null,this._trickBag=[],this._grindYaw=0,this._grindTime=0,this.setRiderType("snowboard")}triggerRingTrick(){if(this._trickBag.length===0){this._trickBag=[{id:"cork360",name:"CORK 360",duration:.48},{id:"barrelRoll",name:"BARREL ROLL",duration:.46},{id:"tailWhip",name:"TAIL WHIP",duration:.48},{id:"superman",name:"SUPERMAN",duration:.5},{id:"heli720",name:"HELI 720",duration:.52},{id:"mistyFlip",name:"MISTY FLIP",duration:.52}];for(let e=this._trickBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this._trickBag[e],this._trickBag[i]]=[this._trickBag[i],this._trickBag[e]]}}const t=this._trickBag.pop();return this.ringTrick={...t,elapsed:0,dir:Math.random()>.5?1:-1},t.name}clearRingTrick(){this.ringTrick=null,this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0)}setRiderType(t){for(this.riderType=t,this._grindYaw=0,this._grindTime=0,this.clearRingTrick();this.flourishGroup.children.length>0;){const e=this.flourishGroup.children[0];this.flourishGroup.remove(e)}t==="skier"?this._buildSkier():this._buildSnowboarder()}_buildSnowboarder(){const t=new Yt,e=new vt({color:1055789,roughness:.25,metalness:.3}),i=new vt({color:3729663,emissive:2017535,emissiveIntensity:.7,roughness:.2}),n=new vt({color:16730460,roughness:.55,flatShading:!0}),r=new vt({color:1977405,roughness:.75}),a=new vt({color:16054524,roughness:.3}),o=new vt({color:3729663,emissive:1681112,emissiveIntensity:.45,roughness:.1,metalness:.6}),c=new vt({color:1318185,roughness:.7}),l=new Yt,d=new Q(new Gt(.46,.08,1.95),e);d.position.y=.06,d.castShadow=!0,l.add(d);const h=new Q(new Gt(.05,.09,1.92),i);h.position.set(-.23,.06,0),l.add(h);const u=new Q(new Gt(.05,.09,1.92),i);u.position.set(.23,.06,0),l.add(u);const f=new Q(new Gt(.44,.07,.34),i);f.position.set(0,.12,-1.08),f.rotation.x=.34,l.add(f);const p=new Q(new Gt(.44,.07,.34),i);p.position.set(0,.12,1.08),p.rotation.x=-.34,l.add(p),t.add(l);const _=new Yt;_.rotation.y=1.08,t.add(_);const g=new Gt(.22,.62,.22),m=new Q(g,r);m.position.set(-.22,.4,0),m.rotation.z=.12,m.castShadow=!0,_.add(m);const M=new Q(g,r);M.position.set(.22,.4,0),M.rotation.z=-.12,M.castShadow=!0,_.add(M);const v=new Yt;v.position.set(0,.72,0),_.add(v);const x=new Q(new Gt(.54,.62,.32),n);x.position.y=.32,x.castShadow=!0,v.add(x);const w=new Q(new Gt(.36,.44,.18),r);w.position.set(0,.34,.22),v.add(w);const b=new Yt;b.position.set(0,.78,0),b.rotation.y=-.82,v.add(b);const T=new Q(new vs(.24,1),a);T.castShadow=!0,b.add(T);const C=new Q(new Gt(.32,.12,.14),o);C.position.set(0,.02,-.18),b.add(C);const S=new Gt(.16,.54,.16),y=new Yt;y.position.set(-.34,.52,0);const E=new Q(S,n);E.position.y=-.22,E.castShadow=!0;const A=new Q(new Gt(.16,.14,.16),c);A.position.y=-.5,y.add(E,A),v.add(y);const L=new Yt;L.position.set(.34,.52,0);const D=new Q(S,n);D.position.y=-.22,D.castShadow=!0;const N=new Q(new Gt(.16,.14,.16),c);N.position.y=-.5,L.add(D,N),v.add(L),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,boardGroup:l,body:_,torsoGroup:v,armL:y,armR:L,headGroup:b}}_buildSkier(){const t=new Yt,e=new vt({color:926781,roughness:.25,metalness:.35}),i=new vt({color:16760379,emissive:16751872,emissiveIntensity:.5,roughness:.25}),n=new vt({color:1745919,roughness:.45,flatShading:!0}),r=new vt({color:1450544,roughness:.72}),a=new vt({color:1318187,roughness:.3}),o=new vt({color:16754470,emissive:16740096,emissiveIntensity:.55,roughness:.12,metalness:.5}),c=new vt({color:14411765,metalness:.6,roughness:.3}),l=S=>{const y=new Yt;y.position.set(S,.05,0);const E=new Q(new Gt(.15,.06,2.05),e);E.castShadow=!0,y.add(E);const A=new Q(new Gt(.15,.05,.3),i);A.position.set(0,.06,-1.12),A.rotation.x=.38,y.add(A);const L=new Q(new Gt(.15,.05,.24),i);return L.position.set(0,.05,1.08),L.rotation.x=-.32,y.add(L),y},d=l(-.22),h=l(.22);t.add(d,h);const u=new Yt;t.add(u);const f=new Gt(.2,.64,.22),p=new Q(f,r);p.position.set(-.2,.4,.04),p.rotation.x=-.18,p.castShadow=!0,u.add(p);const _=new Q(f,r);_.position.set(.2,.4,.04),_.rotation.x=-.18,_.castShadow=!0,u.add(_);const g=new Yt;g.position.set(0,.72,0),u.add(g);const m=new Q(new Gt(.52,.6,.32),n);m.position.y=.32,m.castShadow=!0,g.add(m);const M=new Q(new Gt(.54,.1,.34),i);M.position.y=.42,g.add(M);const v=new Yt;v.position.set(0,.76,-.04),g.add(v);const x=new Q(new vs(.23,1),a);x.castShadow=!0,v.add(x);const w=new Q(new Gt(.32,.12,.14),o);w.position.set(0,.02,-.18),v.add(w);const b=S=>{const y=new Yt;y.position.set(S*.33,.52,0);const E=new Q(new Gt(.15,.52,.15),n);E.position.y=-.22,E.castShadow=!0,y.add(E);const A=new Q(new qe(.018,.014,1.35,5),c);return A.position.set(0,-.45,.48),A.rotation.x=1.25,y.add(A),y},T=b(-1),C=b(1);g.add(T,C),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,skiL:d,skiR:h,body:u,torsoGroup:g,armL:T,armR:C,headGroup:v}}update(t,e){this.root.position.copy(t.pos);const i=t.state==="AIRBORNE"?this._worldUp:t.surfaceNormal,n=t.state==="GRINDING"?22:t.state==="SURFING"?14:9;this._currentUp.lerp(i,Math.min(1,e*n)).normalize(),this._targetQuat.setFromUnitVectors(this._worldUp,this._currentUp),this.tiltGroup.quaternion.copy(this._targetQuat);const r=t.state==="GRINDING";if(r)this._grindTime+=e,this._wasGrinding=!0,this._lastRailYaw=t.railYaw,this._railExitOffset=0;else{if(this._wasGrinding){const T=(this._lastRailYaw||0)-t.yaw;this._railExitOffset=Math.atan2(Math.sin(T),Math.cos(T)),this._wasGrinding=!1}this._railExitOffset&&(this._railExitOffset*=Math.exp(-12*e),Math.abs(this._railExitOffset)<.002&&(this._railExitOffset=0)),this._grindTime=0}const a=t.grindSide||1,o=r?this.riderType==="skier"?a*1.42:-1.36:0;this._grindYaw+=(o-this._grindYaw)*Math.min(1,e*(r?18:14));const c=r?t.railYaw:t.yaw;if(this.spinGroup.rotation.y=c+(this._railExitOffset||0)+this._grindYaw,t.crashed){this._grindYaw=0,this._wasGrinding=!1,this._railExitOffset=0,this.clearRingTrick(),this._crashTumble.x+=e*7.5,this._crashTumble.z+=e*5.2,this.flipGroup.rotation.set(this._crashTumble.x,0,this._crashTumble.z);return}else this._crashTumble.set(0,0,0);const l=t.state==="AIRBORNE"?-t.trickFlipAngle:0,d=r?0:-t.carveLean*.42;this.flipGroup.rotation.set(l,0,d);const{body:h,torsoGroup:u,armL:f,armR:p,skiL:_,skiR:g,boardGroup:m,headGroup:M}=this.parts,v=r?.18+Math.sin(this._grindTime*11)*.025:0,x=t.crouchBounce*.22+(t.isGrabbing?.26:0)+v;h.position.y=-x;const w=r?Math.sin(this._grindTime*9.5)*.13-t.carveLean*.26:0,b=-t.tuckAmount*(this.riderType==="skier"?.68:.35);if(r&&this.riderType==="skier"?(u.rotation.x=-.14+w*.85,u.rotation.z=a*.08+Math.sin(this._grindTime*7.5)*.07):(u.rotation.x=b-(t.isGrabbing?.45:0)-(r?.16:0),u.rotation.z=w),M)if(r){const T=this.riderType==="snowboard"?-(1.08+this._grindYaw):-this._grindYaw;M.rotation.y=Math.max(-1.45,Math.min(1.45,T))}else M.rotation.y=this.riderType==="snowboard"?-.82:0;if(this.riderType==="snowboard")if(m.rotation.set(0,0,0),r)f.rotation.set(.18+w*.5,0,-1.32+w*1.1),p.rotation.set(-.18-w*.5,0,1.32+w*1.1);else if(t.isGrabbing)f.rotation.set(.7,0,-.35),p.rotation.set(.9,0,.45),m.rotation.z=.28;else if(t.state==="SURFING")f.rotation.set(.15,0,-1.05),p.rotation.set(-.15,0,1.05);else{const T=t.carveLean*.45;f.rotation.set(0,0,-.55-T),p.rotation.set(0,0,.55-T)}else if(r)_.rotation.set(0,0,0),g.rotation.set(0,0,0),f.rotation.set(.14+w*.55,0,-1.28+w*1.1),p.rotation.set(-.14-w*.55,0,1.28+w*1.1);else if(t.isGrabbing)t.activeGrabName==="SPREAD EAGLE"?(f.rotation.set(0,0,-1.45),p.rotation.set(0,0,1.45),_.rotation.set(0,.28,-.35),g.rotation.set(0,-.28,.35)):(f.rotation.set(.85,0,-.2),p.rotation.set(.85,0,.2),_.rotation.set(.25,-.38,.15),g.rotation.set(-.15,.38,-.15));else{const T=Math.max(0,t.tuckAmount);f.rotation.set(.4+T*.5,0,-.35+T*.25),p.rotation.set(.4+T*.5,0,.35-T*.25);const C=-t.carveLean*.25;_.rotation.set(0,0,C),g.rotation.set(0,0,C)}this._applyRingTrickFlourish(e)}_applyRingTrickFlourish(t){if(!this.ringTrick){this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0);return}this.ringTrick.elapsed+=t;const e=this.ringTrick.elapsed/this.ringTrick.duration;if(e>=1){this.clearRingTrick();return}const i=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,n=Math.sin(e*Math.PI),r=this.ringTrick.dir,a=this.ringTrick.id,{body:o,torsoGroup:c,armL:l,armR:d,skiL:h,skiR:u,boardGroup:f}=this.parts;this.flourishGroup.position.set(0,n*.45,0),this.flourishGroup.rotation.set(0,0,0),a==="cork360"?(this.flourishGroup.rotation.set(n*.48,r*i*Math.PI*2,r*n*.55),l.rotation.set(.9*n,0,-.85*n),d.rotation.set(.9*n,0,.85*n),o.position.y-=n*.16):a==="barrelRoll"?(this.flourishGroup.rotation.set(0,0,r*i*Math.PI*2),o.position.y-=n*.22,l.rotation.set(.6,0,-.2),d.rotation.set(.6,0,.2)):a==="tailWhip"?(this.flourishGroup.rotation.set(0,0,r*n*.16),l.rotation.set(0,0,-1.35*n),d.rotation.set(0,0,1.35*n),o.position.y+=n*.12,this.riderType==="snowboard"&&f?(f.rotation.y=r*i*Math.PI*2,f.rotation.z=n*.22):h&&u&&(h.rotation.y=r*i*Math.PI*2,u.rotation.y=-r*i*Math.PI*2)):a==="superman"?(this.flourishGroup.rotation.set(-n*.92,0,0),c.rotation.x-=n*.55,l.rotation.set(-2.65*n,0,.18*n),d.rotation.set(-2.65*n,0,-.18*n),this.riderType==="snowboard"&&f?f.rotation.x=n*.55:h&&u&&(h.rotation.x=n*.65,u.rotation.x=n*.65)):a==="heli720"?(this.flourishGroup.rotation.set(0,r*i*Math.PI*4,0),l.rotation.set(-.3,0,1.4*n),d.rotation.set(-.3,0,-1.4*n),h&&u&&(h.rotation.z=-.35*n,u.rotation.z=.35*n)):a==="mistyFlip"&&(this.flourishGroup.rotation.set(-i*Math.PI*2,r*i*Math.PI*2,r*n*.42),o.position.y-=n*.25,l.rotation.set(-1.1*n,0,.4),d.rotation.set(-1.1*n,0,-.4))}}class lx{constructor(t){this.scene=t,this.graphicsMode="enhanced",this.maxParticles=420,this.particles=[],this.cursor=0,this.activeParticles=0;const e=new Float32Array(this.maxParticles*3),i=new Float32Array(this.maxParticles*3);for(let a=0;a<this.maxParticles;a++)this.particles.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),e[a*3+1]=-9999;this.geo=new ie,this.geo.setAttribute("position",new ve(e,3)),this.geo.setAttribute("color",new ve(i,3)),this.classicSpriteTex=this._createSoftCircleTexture(),this.powderSpriteTex=Fv(),this.sparkSpriteTex=zv(),this.spriteTex=this.classicSpriteTex,this.mat=new jr({size:1.35,map:this.powderSpriteTex,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,alphaTest:.02,blending:on}),this.points=new Xa(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.maxSparks=220,this.sparks=[],this.sparkCursor=0,this.activeSparks=0;const n=new Float32Array(this.maxSparks*3),r=new Float32Array(this.maxSparks*3);for(let a=0;a<this.maxSparks;a++)this.sparks.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),n[a*3+1]=-9999;this.sparkGeo=new ie,this.sparkGeo.setAttribute("position",new ve(n,3)),this.sparkGeo.setAttribute("color",new ve(r,3)),this.sparkMat=new jr({size:1.25,map:this.sparkSpriteTex,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:fs}),this.sparkPoints=new Xa(this.sparkGeo,this.sparkMat),this.sparkPoints.frustumCulled=!1,this.sparkPoints.visible=!0,this.scene.add(this.sparkPoints),this._initSnowfall(),this.targetWeatherIntensity=0,this.weatherIntensity=0,this._initTrail(),this.surfSparkColor=3729663}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,e==="enhanced"?(this.mat.map=this.powderSpriteTex,this.mat.size=1.35,this.mat.needsUpdate=!0,this.sparkPoints.visible=!0,this.activeSnowCap=this.snowCount):(this.mat.map=this.classicSpriteTex,this.mat.size=1.05,this.mat.needsUpdate=!0,this.sparkPoints.visible=!1,this.activeSnowCap=this.classicSnowCount),this._lastSnowFlakes=-1}setWeather(t){t==="clear"?this.targetWeatherIntensity=0:t==="light"?this.targetWeatherIntensity=.42:this.targetWeatherIntensity=1}setMapTheme(t){t&&(this.surfSparkColor=t.rampColors.edge,this.snowMat&&this.snowMat.color.setHex(t.snowColor??16777215))}_initSnowfall(){this.snowCount=650,this.classicSnowCount=420,this.activeSnowCap=this.snowCount,this._lastSnowFlakes=-1;const t=new Float32Array(this.snowCount*3);for(let e=0;e<this.snowCount;e++)t[e*3]=(Math.random()-.5)*115,t[e*3+1]=(Math.random()-.5)*62,t[e*3+2]=(Math.random()-.5)*115;this.snowGeo=new ie,this.snowGeo.setAttribute("position",new ve(t,3)),this.snowGeo.setDrawRange(0,0),this.snowMat=new jr({color:16777215,map:this.spriteTex,size:.58,transparent:!0,opacity:0,depthWrite:!1,alphaTest:.02}),this.snowPoints=new Xa(this.snowGeo,this.snowMat),this.snowPoints.frustumCulled=!1,this.scene.add(this.snowPoints)}_createSoftCircleTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.45,"rgba(240,250,255,0.75)"),i.addColorStop(1,"rgba(220,245,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),new ri(t)}_initTrail(){this.trailMax=90,this.trailPts=new Array(this.trailMax);for(let e=0;e<this.trailMax;e++)this.trailPts[e]={x:0,y:0,z:0};this.trailHead=0,this.trailCount=0;const t=new Float32Array(this.trailMax*3);this.trailGeo=new ie,this.trailGeo.setAttribute("position",new ve(t,3)),this.trailMat=new Ac({color:7139071,transparent:!0,opacity:.55}),this.trailLine=new Ld(this.trailGeo,this.trailMat),this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this._trailTimer=0}reset(){const t=this.geo.attributes.position.array;for(let i=0;i<this.maxParticles;i++)this.particles[i].active=!1,t[i*3+1]=-9999;this.geo.attributes.position.needsUpdate=!0;const e=this.sparkGeo.attributes.position.array;for(let i=0;i<this.maxSparks;i++)this.sparks[i].active=!1,e[i*3+1]=-9999;this.sparkGeo.attributes.position.needsUpdate=!0,this.cursor=0,this.sparkCursor=0,this.activeParticles=0,this.activeSparks=0,this._lastSnowFlakes=-1,this.trailHead=0,this.trailCount=0,this._trailTimer=0,this.trailGeo.setDrawRange(0,0)}spawn(t,e,i,n,r,a,o,c){const l=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active||(l.active=!0,this.activeParticles++),l.x=t,l.y=e,l.z=i,l.vx=n,l.vy=r,l.vz=a,l.life=o,l.maxLife=o,l.r=(c>>16&255)/255,l.g=(c>>8&255)/255,l.b=(c&255)/255}spawnSpark(t,e,i,n,r,a,o,c){const l=this.sparks[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%this.maxSparks,l.active||(l.active=!0,this.activeSparks++),l.x=t,l.y=e,l.z=i,l.vx=n,l.vy=r,l.vz=a,l.life=o,l.maxLife=o,l.r=(c>>16&255)/255,l.g=(c>>8&255)/255,l.b=(c&255)/255}burstSparks(t,e,i,n=12){if(this.graphicsMode==="enhanced")for(let r=0;r<e;r++){const a=Math.random()*Math.PI*2,o=.2+Math.random()*.95,c=(.45+Math.random()*.9)*n;this.spawnSpark(t.x+(Math.random()-.5)*.65,t.y+(Math.random()-.5)*.45,t.z+(Math.random()-.5)*.65,Math.cos(a)*c,o*c,Math.sin(a)*c,.28+Math.random()*.36,r%3===0?16777215:i)}}burst(t,e,i,n=10){for(let r=0;r<e;r++){const a=Math.random()*Math.PI*2,o=.25+Math.random()*.9,c=(.35+Math.random()*.85)*n;this.spawn(t.x+(Math.random()-.5)*.8,t.y+(Math.random()-.5)*.5,t.z+(Math.random()-.5)*.8,Math.cos(a)*c,o*c,Math.sin(a)*c,.45+Math.random()*.55,i)}if(this.graphicsMode==="enhanced"&&i!==16777215&&i!==15661311){const r=Math.min(26,Math.max(8,Math.round(e*.65)));this.burstSparks(t,r,i,n*1.18)}}update(t,e){const i=t.pos,n=t.speed,r=this.graphicsMode==="enhanced";if(!t.crashed&&n>10){if(t.state==="GRINDING"){const o=t.railType==="log",c=o?14264179:16760379,l=o?16054783:16774064;for(let d=0;d<4;d++)this.spawn(i.x+(Math.random()-.5)*.25,i.y-.85,i.z+(Math.random()-.5)*.25,(Math.random()-.5)*7.5,2.2+Math.random()*4.2,t.vel.z*.15+3+Math.random()*4,.28+Math.random()*.24,d%2===0?c:l);if(r){const d=o?16757844:16764736,h=o?16771266:16775382;for(let u=0;u<4;u++)this.spawnSpark(i.x+(Math.random()-.5)*.22,i.y-.86,i.z+(Math.random()-.5)*.22,(Math.random()-.5)*10.5,3+Math.random()*5.8,t.vel.z*.2+4.5+Math.random()*6.5,.2+Math.random()*.22,u%2===0?d:h)}}else if(t.state==="SURFING"){const o=t.strafeSync>.35?4:2;for(let c=0;c<o;c++){const l=c%2===0?this.surfSparkColor:14088959;this.spawn(i.x+(Math.random()-.5)*.5,i.y-.65,i.z+.3,t.vel.x*.2+t.surfaceNormal.x*(3+Math.random()*4)+(Math.random()-.5)*3,t.surfaceNormal.y*(2+Math.random()*3.5),t.vel.z*.2+3+Math.random()*4,.35+Math.random()*.3,l)}if(r){const c=t.strafeSync>.35?3:2;for(let l=0;l<c;l++)this.spawnSpark(i.x+(Math.random()-.5)*.45,i.y-.66,i.z+.35,t.vel.x*.24+t.surfaceNormal.x*(4+Math.random()*4.5)+(Math.random()-.5)*3.5,t.surfaceNormal.y*(2.6+Math.random()*3.8),t.vel.z*.28+5+Math.random()*5.5,.24+Math.random()*.22,l%2===0?this.surfSparkColor:15006975)}}else if(t.state==="GROUND"){const o=Math.abs(t.carveLean),c=o>.35?3:1;for(let l=0;l<c;l++){const d=-Math.sign(t.carveLean||Math.random()-.5);this.spawn(i.x+(Math.random()-.5)*.7,i.y-.72,i.z+.4,t.vel.x*.15+d*(2.5+o*5.5)+(Math.random()-.5)*2,1.8+Math.random()*3,t.vel.z*.15+2.5+Math.random()*3,.35+Math.random()*.35,15661311)}}}if(this.activeParticles>0){const o=this.geo.attributes.position.array,c=this.geo.attributes.color.array;let l=this.activeParticles;for(let d=0;d<this.maxParticles;d++){const h=this.particles[d];if(!h.active)continue;if(l--,h.life-=e,h.life<=0){if(h.active=!1,this.activeParticles--,o[d*3+1]=-9999,l===0)break;continue}h.vy-=14*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;const u=h.life/h.maxLife;if(o[d*3]=h.x,o[d*3+1]=h.y,o[d*3+2]=h.z,c[d*3]=h.r*u,c[d*3+1]=h.g*u,c[d*3+2]=h.b*u,l===0)break}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}if(r&&this.activeSparks>0){const o=this.sparkGeo.attributes.position.array,c=this.sparkGeo.attributes.color.array,l=Math.max(0,1-1.8*e);let d=this.activeSparks;for(let h=0;h<this.maxSparks;h++){const u=this.sparks[h];if(!u.active)continue;if(d--,u.life-=e,u.life<=0){if(u.active=!1,this.activeSparks--,o[h*3+1]=-9999,d===0)break;continue}u.vx*=l,u.vz*=l,u.vy=u.vy*l-12.5*e,u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e;const f=u.life/u.maxLife,p=f*(.75+.55*f);if(o[h*3]=u.x,o[h*3+1]=u.y,o[h*3+2]=u.z,c[h*3]=u.r*p,c[h*3+1]=u.g*p,c[h*3+2]=u.b*p,d===0)break}this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0}this.weatherIntensity!==this.targetWeatherIntensity&&(this.weatherIntensity+=(this.targetWeatherIntensity-this.weatherIntensity)*Math.min(1,e*.85),Math.abs(this.targetWeatherIntensity-this.weatherIntensity)<.002&&(this.weatherIntensity=this.targetWeatherIntensity));const a=Math.round(this.weatherIntensity*this.activeSnowCap);if(a!==this._lastSnowFlakes&&(this._lastSnowFlakes=a,this.snowGeo.setDrawRange(0,a)),(a>0||this.snowMat.opacity>0)&&(this.snowMat.opacity=Math.min(.85,this.weatherIntensity*.9),this.snowMat.size=.48+this.weatherIntensity*.24),a>0){const o=this.snowGeo.attributes.position.array,c=1.6+this.weatherIntensity*5.2,l=1+this.weatherIntensity*.85;for(let d=0;d<a;d++){let h=o[d*3],u=o[d*3+1],f=o[d*3+2];u-=(4.4+d%5*.65)*l*e,h+=(Math.sin(u*.25+d)*1.4-c)*e,h-i.x>57?h-=114:h-i.x<-57&&(h+=114),u-i.y>31?u-=62:u-i.y<-31&&(u+=62),f-i.z>57?f-=114:f-i.z<-57&&(f+=114),o[d*3]=h,o[d*3+1]=u,o[d*3+2]=f}this.snowGeo.attributes.position.needsUpdate=!0}if(this._trailTimer+=e,this._trailTimer>=.024&&!t.crashed){this._trailTimer=0;const o=this.trailPts[this.trailHead];o.x=i.x,o.y=i.y-.72,o.z=i.z,this.trailHead=(this.trailHead+1)%this.trailMax,this.trailCount<this.trailMax&&this.trailCount++;const c=this.trailGeo.attributes.position.array,l=this.trailCount<this.trailMax?0:this.trailHead;for(let d=0;d<this.trailCount;d++){const h=this.trailPts[(l+d)%this.trailMax];c[d*3]=h.x,c[d*3+1]=h.y,c[d*3+2]=h.z}this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.setDrawRange(0,this.trailCount),t.state==="GRINDING"?(this.trailMat.color.setHex(t.railType==="log"?14264179:16760379),this.trailMat.opacity=.88):t.state==="SURFING"?(this.trailMat.color.setHex(this.surfSparkColor),this.trailMat.opacity=.85):t.state==="AIRBORNE"&&t.strafeSync>.3?(this.trailMat.color.setHex(5111736),this.trailMat.opacity=.72):(this.trailMat.color.setHex(14085887),this.trailMat.opacity=.38)}}}class hx{constructor(){this.ctx=null,this.enabled=!0,this.initialized=!1,this.windGain=null,this.windFilter=null,this.carveGain=null,this.carveFilter=null,this.surfGain=null,this.surfOsc1=null,this.surfOsc2=null}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.5:0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let c=0;c<e;c++)n[c]=Math.random()*2-1;const r=this.ctx.createBufferSource();r.buffer=i,r.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=320,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,r.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),r.start();const a=this.ctx.createBufferSource();a.buffer=i,a.loop=!0,this.carveFilter=this.ctx.createBiquadFilter(),this.carveFilter.type="bandpass",this.carveFilter.frequency.value=1300,this.carveFilter.Q.value=1.4,this.carveGain=this.ctx.createGain(),this.carveGain.gain.value=0,a.connect(this.carveFilter),this.carveFilter.connect(this.carveGain),this.carveGain.connect(this.masterGain),a.start(),this.surfOsc1=this.ctx.createOscillator(),this.surfOsc2=this.ctx.createOscillator(),this.surfOsc1.type="triangle",this.surfOsc2.type="sine",this.surfOsc1.frequency.value=220,this.surfOsc2.frequency.value=330;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=950,this.surfGain=this.ctx.createGain(),this.surfGain.gain.value=0,this.surfOsc1.connect(o),this.surfOsc2.connect(o),o.connect(this.surfGain),this.surfGain.connect(this.masterGain),this.surfOsc1.start(),this.surfOsc2.start(),this.initialized=!0}setEnabled(t){this.enabled=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.05)}updateContinuous(t,e){if(!this.initialized||!this.ctx)return;const i=this.ctx.currentTime;if(!e||t.crashed){this.windGain.gain.setTargetAtTime(0,i,.12),this.carveGain.gain.setTargetAtTime(0,i,.08),this.surfGain.gain.setTargetAtTime(0,i,.08);return}const n=Math.min(1,t.speed/82);if(this.windGain.gain.setTargetAtTime(.03+n*.24,i,.08),this.windFilter.frequency.setTargetAtTime(240+n*1650,i,.08),t.state==="GRINDING"){const r=t.railType==="log";this.carveGain.gain.setTargetAtTime(.16,i,.04),this.carveFilter.frequency.setTargetAtTime(r?750:3200,i,.04);const a=r?145+n*60:410+n*190;this.surfOsc1.frequency.setTargetAtTime(a,i,.05),this.surfOsc2.frequency.setTargetAtTime(a*(r?1.2:1.5),i,.05),this.surfGain.gain.setTargetAtTime(r?.07:.11,i,.05)}else if(t.state==="GROUND"){const r=.2+Math.abs(t.carveLean)*.8;this.carveGain.gain.setTargetAtTime(n*r*.18,i,.05),this.carveFilter.frequency.setTargetAtTime(900+r*1400,i,.05),this.surfGain.gain.setTargetAtTime(0,i,.08)}else if(t.state==="SURFING"){const r=.45+t.strafeSync*.55;this.carveGain.gain.setTargetAtTime(n*.11,i,.05),this.carveFilter.frequency.setTargetAtTime(2400+n*1400,i,.05);const a=185+n*240+t.strafeSync*65;this.surfOsc1.frequency.setTargetAtTime(a,i,.06),this.surfOsc2.frequency.setTargetAtTime(a*1.498,i,.06),this.surfGain.gain.setTargetAtTime(.05+r*.12,i,.06)}else if(this.carveGain.gain.setTargetAtTime(0,i,.06),t.strafeSync>.25){const r=320+n*220;this.surfOsc1.frequency.setTargetAtTime(r,i,.06),this.surfOsc2.frequency.setTargetAtTime(r*1.25,i,.06),this.surfGain.gain.setTargetAtTime(t.strafeSync*.06,i,.08)}else this.surfGain.gain.setTargetAtTime(0,i,.08)}_playTone(t,e,i,n="sine",r=.16,a=0){if(!this.initialized||!this.enabled||!this.ctx)return;const o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+i),l.gain.setValueAtTime(.001,o),l.gain.linearRampToValueAtTime(r,o+.015),l.gain.exponentialRampToValueAtTime(.001,o+i),c.connect(l),l.connect(this.masterGain),c.start(o),c.stop(o+i+.02)}playJump(){this._playTone(150,320,.14,"triangle",.15)}playSurfCatch(t=1){const e=360*Math.pow(1.08,Math.min(t,6));this._playTone(e,e*1.25,.18,"sine",.16,0),this._playTone(e*1.5,e*1.5,.22,"triangle",.12,.05)}playRingBoost(){this._playTone(523.25,587.33,.14,"sine",.18,0),this._playTone(659.25,783.99,.18,"sine",.16,.05),this._playTone(1046.5,1174.6,.28,"triangle",.14,.1)}playTrickPop(){this._playTone(440,660,.11,"sine",.11)}playRailLock(t="steel"){t==="log"?this._playTone(170,120,.11,"triangle",.18,0):(this._playTone(620,880,.09,"triangle",.16,0),this._playTone(1240,960,.11,"sine",.1,.02))}playTrailGate(t=1){const e=[523.25,587.33,659.25,783.99,880,1046.5,1174.66],i=e[Math.min(t-1,e.length-1)];this._playTone(i,i*1.06,.14,"triangle",.14,0),this._playTone(i*1.5,i*1.5,.16,"sine",.08,.04)}playTrickBanked(t=1){const e=[392,493.88,587.33,783.99],i=Math.min(1.4,.95+t*.08);e.forEach((n,r)=>{this._playTone(n*i,n*i,.2,"triangle",.13,r*.045)})}playCrash(){this._playTone(140,36,.38,"sawtooth",.25),this._playTone(90,28,.45,"triangle",.22,.04)}}const _h="alpine_surf_records_v1";class dx{constructor(){this.currentMapId="glacier",this.graphicsMode="enhanced",this.el={hud:document.getElementById("hud"),menuOverlay:document.getElementById("menu-overlay"),pauseOverlay:document.getElementById("pause-overlay"),crashOverlay:document.getElementById("crash-overlay"),mpLobbyOverlay:document.getElementById("mp-lobby-overlay"),mpFinishOverlay:document.getElementById("mp-finish-overlay"),speedVignette:document.getElementById("speed-vignette"),speedLines:document.getElementById("speed-lines"),raceProgressWrap:document.getElementById("race-progress-wrap"),racePlaceBadge:document.getElementById("race-place-badge"),raceProgressBar:document.getElementById("race-progress-bar"),raceCountdown:document.getElementById("race-countdown"),raceRespawnPill:document.getElementById("race-respawn-pill"),raceDraftPill:document.getElementById("race-draft-pill"),raceItemSlot:document.getElementById("race-item-slot"),raceItemIcon:document.getElementById("race-item-icon"),raceItemName:document.getElementById("race-item-name"),raceItemCharges:document.getElementById("race-item-charges"),raceItemKey:document.getElementById("race-item-key"),mpJoinView:document.getElementById("mp-join-view"),mpRoomView:document.getElementById("mp-room-view"),mpRoomCode:document.getElementById("mp-room-code"),mpPlayerList:document.getElementById("mp-player-list"),mpPlayerCount:document.getElementById("mp-player-count"),mpRoomStages:document.getElementById("mp-room-stages"),btnMpStart:document.getElementById("btn-mp-start"),mpWaitHost:document.getElementById("mp-wait-host"),mpStatus:document.getElementById("mp-status"),mpFinishHeadline:document.getElementById("mp-finish-headline"),mpFinishSub:document.getElementById("mp-finish-sub"),mpFinishList:document.getElementById("mp-finish-list"),btnMpRematch:document.getElementById("btn-mp-rematch"),score:document.getElementById("hud-score"),best:document.getElementById("hud-best"),distance:document.getElementById("hud-distance"),mult:document.getElementById("hud-mult"),mapTag:document.getElementById("hud-map-tag"),riderTag:document.getElementById("hud-rider-tag"),surfBadge:document.getElementById("surf-badge"),surfBadgeText:document.getElementById("surf-badge-text"),stagePill:document.getElementById("stage-pill"),trickBanner:document.getElementById("trick-banner"),trickPoints:document.getElementById("trick-points"),trickNames:document.getElementById("trick-names"),railPopMeter:document.getElementById("rail-pop-meter"),railPopKey:document.getElementById("rail-pop-key"),railPopStatus:document.getElementById("rail-pop-status"),railPopFill:document.getElementById("rail-pop-fill"),railPopMarker:document.getElementById("rail-pop-marker"),eventFeed:document.getElementById("event-feed"),speedKmh:document.getElementById("hud-speed-kmh"),speedUps:document.getElementById("hud-speed-ups"),speedBar:document.getElementById("hud-speed-bar"),syncLabel:document.getElementById("hud-sync-label"),syncFill:document.getElementById("hud-sync-fill"),kvQ:document.getElementById("kv-q"),kvA:document.getElementById("kv-a"),kvW:document.getElementById("kv-w"),kvS:document.getElementById("kv-s"),kvD:document.getElementById("kv-d"),kvE:document.getElementById("kv-e"),kvSp:document.getElementById("kv-sp"),mouseLockHint:document.getElementById("mouse-lock-hint"),controlsMini:document.getElementById("controls-mini"),menuBestScore:document.getElementById("menu-best-score"),menuTopSpeed:document.getElementById("menu-top-speed"),btnRiderSnowboard:document.getElementById("btn-rider-snowboard"),btnRiderSkier:document.getElementById("btn-rider-skier"),btnGraphicsToggle:document.getElementById("btn-graphics-toggle"),btnSoundToggle:document.getElementById("btn-sound-toggle"),crashReason:document.getElementById("crash-reason"),crashHeadline:document.getElementById("crash-headline"),crashScore:document.getElementById("crash-score"),crashDistance:document.getElementById("crash-distance"),crashSpeed:document.getElementById("crash-speed"),crashCombo:document.getElementById("crash-combo"),newRecordBadge:document.getElementById("new-record-badge")},this.records=this._loadRecords(),this._progressDots=new Map,this._lastCountdownKey=null,this.syncMenuRecords()}_loadRecords(){const t={bestScore:0,topSpeedKmh:0,maps:{}};try{const e=localStorage.getItem(_h);if(e){const i=JSON.parse(e);t.bestScore=i.bestScore||0,t.topSpeedKmh=i.topSpeedKmh||0,t.maps=i.maps||{},!t.maps.glacier&&t.bestScore>0&&(t.maps.glacier={bestScore:t.bestScore,topSpeedKmh:t.topSpeedKmh})}}catch{}for(const e of dh)t.maps[e]||(t.maps[e]={bestScore:0,topSpeedKmh:0});return t}_saveRecords(){try{localStorage.setItem(_h,JSON.stringify(this.records))}catch{}}getMapRecord(t=this.currentMapId){return this.records.maps[t]||(this.records.maps[t]={bestScore:0,topSpeedKmh:0}),this.records.maps[t]}setSelectedMap(t){this.currentMapId=t;const e=ge[t]||ge.glacier;this.el.mapTag&&(this.el.mapTag.textContent=e.name),document.querySelectorAll(".map-card").forEach(i=>{i.classList.toggle("active",i.dataset.map===t)}),this.syncMenuRecords()}syncMenuRecords(){const t=this.getMapRecord(this.currentMapId);this.el.menuBestScore.textContent=Math.floor(t.bestScore).toLocaleString(),this.el.menuTopSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.best.textContent=Math.floor(t.bestScore).toLocaleString();for(const e of dh){const i=document.querySelector(`[data-map-best="${e}"]`);i&&(i.textContent=Math.floor(this.getMapRecord(e).bestScore).toLocaleString())}}setSelectedRider(t){this.el.btnRiderSnowboard.classList.toggle("active",t==="snowboard"),this.el.btnRiderSkier.classList.toggle("active",t==="skier"),this.el.riderTag.textContent=t==="skier"?"SKIER":"SNOWBOARD"}setSoundButton(t){this.el.btnSoundToggle.textContent=t?"🔊 AUDIO ON":"🔇 AUDIO OFF"}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced",i=e==="enhanced";this.graphicsMode=e,this.el.btnGraphicsToggle&&(this.el.btnGraphicsToggle.textContent=i?"✨ ENHANCED GFX":"🧱 CLASSIC GFX",this.el.btnGraphicsToggle.classList.toggle("is-enhanced",i)),this.el.speedLines&&(this.el.speedLines.classList.toggle("enhanced",i),i||(this.el.speedLines.style.opacity="0")),this.el.hud&&(this.el.hud.classList.toggle("gfx-enhanced",i),this.el.hud.classList.toggle("gfx-classic",!i)),document.body.classList.toggle("gfx-enhanced",i),document.body.classList.toggle("gfx-classic",!i)}showScreen(t){this.el.menuOverlay.classList.toggle("hidden",t!=="menu"),this.el.pauseOverlay.classList.toggle("hidden",t!=="paused"),this.el.crashOverlay.classList.toggle("hidden",t!=="crashed"),this.el.mpLobbyOverlay&&this.el.mpLobbyOverlay.classList.toggle("hidden",t!=="mp_lobby"),this.el.mpFinishOverlay&&this.el.mpFinishOverlay.classList.toggle("hidden",t!=="mp_finish");const e=t==="menu"||t==="mp_lobby";this.el.hud.classList.toggle("hidden",e),e&&(this.syncMenuRecords(),this.el.speedVignette.style.opacity="0",this.el.speedLines&&(this.el.speedLines.style.opacity="0"))}formatOrdinal(t){const e=t%100;if(e>=11&&e<=13)return`${t}TH`;switch(t%10){case 1:return`${t}ST`;case 2:return`${t}ND`;case 3:return`${t}RD`;default:return`${t}TH`}}formatRaceTime(t){const e=Math.max(0,Math.round(t||0)),i=Math.floor(e/6e4),n=Math.floor(e%6e4/1e3),r=e%1e3;return`${String(i).padStart(2,"0")}:${String(n).padStart(2,"0")}.${String(r).padStart(3,"0")}`}setRaceHudVisible(t){this.el.raceProgressWrap&&this.el.raceProgressWrap.classList.toggle("hidden",!t),this.el.raceItemSlot&&this.el.raceItemSlot.classList.toggle("hidden",!t),t||(this.updateRaceCountdown(null),this.setRaceRespawning(!1),this.setRaceDrafting(!1,0),this.setRaceItem(null,!1),this._progressDots.forEach(e=>e.remove()),this._progressDots.clear())}setRaceItem(t,e=!1){const i=this.el.raceItemSlot;if(!i)return;const n=!!(t&&t.id);if(i.classList.toggle("has-item",n),i.classList.toggle("is-empty",!n),this.el.raceItemIcon&&(this.el.raceItemIcon.textContent=n?t.icon||"🎁":"?"),this.el.raceItemName&&(this.el.raceItemName.textContent=n?t.name||"ITEM":"NO ITEM"),this.el.raceItemCharges){const r=t&&typeof t.charges=="number"?t.charges:0,a=n&&r>1;this.el.raceItemCharges.classList.toggle("hidden",!a),a&&(this.el.raceItemCharges.textContent=`×${r}`)}this.el.raceItemKey&&(this.el.raceItemKey.textContent=e?"TAP":"C")}setRaceDrafting(t,e=0){const i=this.el.raceDraftPill;if(!i)return;const n=!!t;if(i.classList.toggle("hidden",!n),n){const r=Math.max(0,Math.min(1,e||0));i.style.opacity=(.72+r*.28).toFixed(2)}}updateRaceCountdown(t,e=t){const i=this.el.raceCountdown;if(i){if(!t){i.classList.add("hidden"),this._lastCountdownKey=null;return}i.classList.remove("hidden"),i.classList.toggle("is-go",t==="GO!"),this._lastCountdownKey!==e&&(this._lastCountdownKey=e,i.textContent=t,i.style.animation="none",i.offsetWidth,i.style.animation="")}}setRaceRespawning(t){this.el.raceRespawnPill&&this.el.raceRespawnPill.classList.toggle("hidden",!t)}updateRaceProgress(t,e){if(!this.el.raceProgressWrap||!this.el.raceProgressBar||!this.el.racePlaceBadge)return;const i=Math.max(1,t.length),n=t.findIndex(o=>o.id===e),r=n>=0?n+1:1;this.el.racePlaceBadge.textContent=`${this.formatOrdinal(r)} / ${i}`;const a=new Set;for(const o of t){a.add(o.id);let c=this._progressDots.get(o.id);c||(c=document.createElement("div"),c.className="race-progress-dot",c.title=o.name||"RIDER",this.el.raceProgressBar.appendChild(c),this._progressDots.set(o.id,c));const l=Math.max(0,Math.min(100,(o.finished?1:o.progress||0)*100));c.style.left=`${l.toFixed(1)}%`,c.style.setProperty("--dot-color",o.color||"#38e8ff"),c.classList.toggle("is-self",o.id===e),c.classList.toggle("is-finished",!!o.finished)}for(const[o,c]of this._progressDots.entries())a.has(o)||(c.remove(),this._progressDots.delete(o))}setMpStatus(t,e=!1){this.el.mpStatus&&(this.el.mpStatus.textContent=t||"",this.el.mpStatus.classList.toggle("is-error",!!e))}renderMpLobby({inRoom:t,roomCode:e,isHost:i,totalStages:n,players:r=[],selfId:a=null}){if(this.el.mpJoinView&&this.el.mpJoinView.classList.toggle("hidden",!!t),this.el.mpRoomView&&this.el.mpRoomView.classList.toggle("hidden",!t),!!t&&(this.el.mpRoomCode&&(this.el.mpRoomCode.textContent=e||"----"),this.el.mpPlayerCount&&(this.el.mpPlayerCount.textContent=`${r.length} ONLINE`),this.el.mpRoomStages&&this.el.mpRoomStages.querySelectorAll(".mp-stage-btn").forEach(o=>{o.classList.toggle("active",Number(o.dataset.stages)===Number(n)),o.disabled=!i}),this.el.btnMpStart&&this.el.btnMpStart.classList.toggle("hidden",!i),this.el.mpWaitHost&&this.el.mpWaitHost.classList.toggle("hidden",!!i),this.el.mpPlayerList)){this.el.mpPlayerList.innerHTML="";for(const o of r){const c=document.createElement("div");c.className=`mp-player-row${o.id===a?" is-self":""}`;const l=document.createElement("span");l.className="mp-color-dot",l.style.setProperty("--dot-color",o.color||"#38e8ff");const d=document.createElement("span");d.className="mp-player-name",d.textContent=o.name||"RIDER";const h=document.createElement("span");if(h.className="mp-tag",h.textContent=o.rider==="skier"?"SKIER":"BOARD",c.appendChild(l),c.appendChild(d),c.appendChild(h),o.isHost){const u=document.createElement("span");u.className="mp-tag host",u.textContent="HOST",c.appendChild(u)}if(o.id===a){const u=document.createElement("span");u.className="mp-tag you",u.textContent="YOU",c.appendChild(u)}this.el.mpPlayerList.appendChild(c)}}}renderMpFinish({rankings:t=[],selfId:e=null,isHost:i=!1}){if(!this.el.mpFinishList)return;const n=t.findIndex(o=>o.id===e),r=n>=0?n+1:1,a=t.filter(o=>o.finished).length;this.el.mpFinishHeadline&&(this.el.mpFinishHeadline.textContent=`${this.formatOrdinal(r)} PLACE!`),this.el.mpFinishSub&&(this.el.mpFinishSub.textContent=`${a} / ${Math.max(1,t.length)} FINISHED`),this.el.btnMpRematch&&this.el.btnMpRematch.classList.toggle("hidden",!i),this.el.mpFinishList.innerHTML="",t.forEach((o,c)=>{const l=document.createElement("div");l.className="mp-finish-row",c===0&&o.finished&&l.classList.add("is-first"),o.id===e&&l.classList.add("is-self");const d=document.createElement("span");d.className="mp-finish-rank mono",d.textContent=this.formatOrdinal(c+1);const h=document.createElement("span");h.className="mp-color-dot",h.style.setProperty("--dot-color",o.color||"#38e8ff");const u=document.createElement("span");u.className="mp-finish-name",u.textContent=`${o.name||"RIDER"}${o.id===e?" (YOU)":""}`;const f=document.createElement("span");f.className=`mp-finish-time mono${o.finished?"":" is-racing"}`,f.textContent=o.finished?this.formatRaceTime(o.finishTimeMs):"RACING...",l.appendChild(d),l.appendChild(h),l.appendChild(u),l.appendChild(f),this.el.mpFinishList.appendChild(l)})}setPointerLocked(t){this.el.mouseLockHint.classList.toggle("locked",t),this.el.mouseLockHint.textContent=t?"Mouse Surf LOCKED (ESC to release)":"Click canvas for Mouse Surf"}toggleControlsHint(){this.el.controlsMini.classList.toggle("hidden")}pushToast(t,e="cyan"){const i=document.createElement("div");for(i.className=`event-toast ${e}`,i.textContent=t,this.el.eventFeed.appendChild(i);this.el.eventFeed.children.length>4;)this.el.eventFeed.removeChild(this.el.eventFeed.firstChild);setTimeout(()=>{i.remove()},1400)}showCrashSummary(t){const e=Math.floor(t.score),i=this.getMapRecord(this.currentMapId),n=e>i.bestScore&&e>0;e>i.bestScore&&(i.bestScore=e),t.topSpeedKmh>i.topSpeedKmh&&(i.topSpeedKmh=t.topSpeedKmh),e>this.records.bestScore&&(this.records.bestScore=e),t.topSpeedKmh>this.records.topSpeedKmh&&(this.records.topSpeedKmh=t.topSpeedKmh),this._saveRecords();const r=(ge[this.currentMapId]||ge.glacier).name,a=["YARD SALE!","POWDER NAP!","TOMAHAWKED!","EDGE CAUGHT!"];this.el.crashReason.textContent=`${r} · ${t.crashReason||"WIPEOUT"}`,this.el.crashHeadline.textContent=a[e%a.length],this.el.crashScore.textContent=e.toLocaleString(),this.el.crashDistance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.crashSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.crashCombo.textContent=t.bestCombo.toLocaleString(),this.el.newRecordBadge.classList.toggle("hidden",!n),this.showScreen("crashed")}update(t,e,i=null){const n=Math.floor(t.score),r=this.getMapRecord(this.currentMapId);if(this.el.score.textContent=n.toLocaleString(),this.el.best.textContent=Math.max(n,Math.floor(r.bestScore)).toLocaleString(),this.el.distance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.mult.textContent=`${t.comboMultiplier.toFixed(1)}x`,this.el.stagePill)if(i){this.el.stagePill.classList.remove("hidden");const h=i.weather==="medium"?" · ❄️ SNOWFALL":i.weather==="light"?" · 🌨️ FLURRIES":"";if(i.staged){const u=i.zone==="surf";if(this.el.stagePill.classList.toggle("is-surf",u),u){const f=i.surfTheme==="LAVA RIFT"?"🔥":i.surfTheme==="NEON VOID"?"⚡":i.surfTheme==="AURORA ABYSS"?"🌌":"☁️";this.el.stagePill.textContent=`${f} LV.${i.stageNum} · ${i.surfTheme}${h}`}else{const f=i.downhillTheme||"DOWNHILL",p=f==="TERRAIN PARK"?"🏂":f==="BOULDER RUN"?"🪨":f==="POWDER BOWL"?"🏔️":f==="CHUTE SLALOM"?"❄️":"🌲";this.el.stagePill.textContent=`${p} LV.${i.stageNum} · ${f}${h}`}}else this.el.stagePill.classList.toggle("is-surf",i.stageNum>=3),this.el.stagePill.textContent=`⛰️ ZONE LV.${i.stageNum}${h}`}else this.el.stagePill.classList.add("hidden");const a=Math.round(t.speed*3.6),o=Math.round(t.speed*ae.UPS_SCALE);this.el.speedKmh.textContent=a,this.el.speedUps.textContent=o;const c=Math.min(100,t.speed/76*100);this.el.speedBar.style.width=`${c}%`;const l=Math.max(0,Math.min(1,(t.speed-36)/38));if(this.el.speedVignette.style.opacity=l.toFixed(2),this.el.speedLines)if(this.graphicsMode==="enhanced"&&a>54){const h=Math.max(0,Math.min(.55,(a-54)/210));this.el.speedLines.style.opacity=h.toFixed(2)}else this.el.speedLines.style.opacity="0";if(t.state==="GRINDING"){if(this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent=`${t.railType==="log"?"🪵":"⚡"} ${t.railLabel||"RAIL GRIND"} · POP TO EXIT`,this.el.railPopMeter){const h=Math.max(0,Math.min(1,t.railProgress||0)),u=(h*100).toFixed(1),f=h>=.7,p=h>=.45&&!f;this.el.railPopMeter.classList.remove("hidden"),this.el.railPopMeter.classList.toggle("in-perfect",f),this.el.railPopMeter.classList.toggle("in-good",p),this.el.railPopKey.textContent=e.isMobile?"POP":"SPACE",this.el.railPopStatus.textContent=f?"★ PERFECT!":p?"GOOD!":"WAIT...",this.el.railPopFill.style.width=`${u}%`,this.el.railPopMarker.style.left=`${u}%`}}else if(t.state==="SURFING"){this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden");const h=e.isMobile?t.surfFaceSide>0?"HOLD LEFT ◀":"HOLD RIGHT ▶":t.surfFaceSide>0?"HOLD A ◀":"HOLD D ▶";this.el.surfBadgeText.textContent=t.strafeSync>.45?`SURF LOCKED · ${h}`:`SURF RAMP · ${h}`}else t.state==="AIRBORNE"&&t.strafeSync>.45?(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent="AIR-STRAFE BOOST"):(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.add("hidden"));if(t.state==="GRINDING"&&t.grindPoints>15){this.el.trickBanner.classList.remove("hidden");const h=Math.round(t.grindPoints*t.comboMultiplier);this.el.trickPoints.textContent=`+${h.toLocaleString()}`,this.el.trickNames.textContent=t.railLabel||(t.railType==="log"?"FOREST LOG SLIDE":"PARK RAIL GRIND")}else{const h=t.getLiveTrickSummary();h?(this.el.trickBanner.classList.remove("hidden"),this.el.trickPoints.textContent=`+${h.points.toLocaleString()}`,this.el.trickNames.textContent=h.labels.slice(-3).join(" · ")):this.el.trickBanner.classList.add("hidden")}const d=Math.round(t.strafeSync*100);this.el.syncFill.style.width=`${d}%`,t.state==="GRINDING"?this.el.syncLabel.textContent=t.railType==="log"?"LOG GRIND":"RAIL GRIND":t.state==="SURFING"?this.el.syncLabel.textContent=d>50?"RAMP LOCK":"STRAFE IN":t.state==="AIRBORNE"?this.el.syncLabel.textContent=d>35?`AIR SYNC ${d}%`:"AIRBORNE":this.el.syncLabel.textContent=t.tuckAmount>.5?"TUCKING":"CARVING",this.el.kvQ.classList.toggle("active",e.turnLeft),this.el.kvA.classList.toggle("active",e.left),this.el.kvW.classList.toggle("active",e.forward),this.el.kvS.classList.toggle("active",e.back),this.el.kvD.classList.toggle("active",e.right),this.el.kvE.classList.toggle("active",e.turnRight),this.el.kvSp.classList.toggle("active",e.jump)}}class ux{constructor(t,e){this.canvas=t,this.onModeChange=e,this.isMobile=this._detectMobile(),this.enabled=!1,this.stickTouchId=null,this.anchorX=0,this.anchorY=0,this.axisX=0,this.axisY=0,this.hasTouchedOnce=!1,this.lastTapTime=0,this.jumpQueued=!1,this.popHeld=!1,this.grabHeld=!1,this.maxRadius=56,this.deadzone=8,this.appEl=document.getElementById("app")||document.body,this.padEl=document.getElementById("touch-pad-visual"),this.knobEl=document.getElementById("touch-knob"),this.actionBtnsEl=document.getElementById("mobile-action-btns"),this.hintEl=document.getElementById("mobile-touch-hint"),this.btnPop=document.getElementById("btn-touch-pop"),this.btnGrab=document.getElementById("btn-touch-grab"),this._applyBodyClass(),this._bindEvents()}_detectMobile(){const t=window.matchMedia&&(window.matchMedia("(any-pointer: coarse)").matches||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches),e=!!(navigator.userAgentData&&navigator.userAgentData.mobile),i=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window,n=/Android|Pixel|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent||"");return!!(t||e||n||i&&Math.min(window.innerWidth,window.innerHeight)<=1024)}_applyBodyClass(){document.body.classList.toggle("is-mobile",this.isMobile),document.body.classList.toggle("force-desktop",!this.isMobile)}setMobileMode(t){this.isMobile!==t&&(this.isMobile=t,this._applyBodyClass(),this.setPlaying(this.enabled),this.onModeChange&&this.onModeChange(this.isMobile))}_activateMobileMode(){this.isMobile||this.setMobileMode(!0)}setPlaying(t){this.enabled=t,t||this.resetStick();const e=t&&this.isMobile;this.actionBtnsEl&&this.actionBtnsEl.classList.toggle("hidden",!e),this.hintEl&&this.hintEl.classList.toggle("hidden",!e||this.hasTouchedOnce)}resetStick(){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.popHeld=!1,this.grabHeld=!1,this.jumpQueued=!1,this.padEl&&this.padEl.classList.add("hidden"),this.btnPop&&this.btnPop.classList.remove("pressed"),this.btnGrab&&this.btnGrab.classList.remove("pressed")}_isInteractiveTarget(t){return!t||typeof t.closest!="function"?!1:!!t.closest("button, .overlay, .mobile-hud-actions, .mobile-action-btns")}_bindEvents(){window.addEventListener("touchstart",()=>this._activateMobileMode(),{passive:!0}),window.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&this._activateMobileMode()},{passive:!0}),this.appEl.addEventListener("touchstart",e=>{if(this._activateMobileMode(),!this.enabled||this._isInteractiveTarget(e.target))return;e.preventDefault(),this.hasTouchedOnce||(this.hasTouchedOnce=!0,this.hintEl&&this.hintEl.classList.add("hidden"));const i=performance.now();if(e.changedTouches.length>0&&this.stickTouchId===null){const n=e.changedTouches[0];this.stickTouchId=n.identifier,this.anchorX=n.clientX,this.anchorY=n.clientY,this.axisX=0,this.axisY=0,this._updateVisual(0,0),this.padEl&&this.padEl.classList.remove("hidden"),i-this.lastTapTime<260?(this.jumpQueued=!0,this.lastTapTime=0):this.lastTapTime=i}},{passive:!1}),this.appEl.addEventListener("touchmove",e=>{if(!(!this.enabled||this.stickTouchId===null)){e.preventDefault();for(let i=0;i<e.changedTouches.length;i++){const n=e.changedTouches[i];if(n.identifier!==this.stickTouchId)continue;let r=n.clientX-this.anchorX,a=n.clientY-this.anchorY;const o=Math.hypot(r,a);if(o>this.maxRadius){const l=o-this.maxRadius;this.anchorX+=r/o*l,this.anchorY+=a/o*l,r=n.clientX-this.anchorX,a=n.clientY-this.anchorY}const c=Math.min(o,this.maxRadius);if(c<=this.deadzone)this.axisX=0,this.axisY=0;else{const l=(c-this.deadzone)/(this.maxRadius-this.deadzone),d=r/(c||1),h=a/(c||1);this.axisX=Math.max(-1,Math.min(1,d*l)),this.axisY=Math.max(-1,Math.min(1,-h*l))}this._updateVisual(r,a);break}}},{passive:!1});const t=e=>{if(this.stickTouchId!==null){for(let i=0;i<e.changedTouches.length;i++)if(e.changedTouches[i].identifier===this.stickTouchId){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.padEl&&this.padEl.classList.add("hidden");break}}};if(window.addEventListener("touchend",t,{passive:!0}),window.addEventListener("touchcancel",t,{passive:!0}),this.btnPop){this.btnPop.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.popHeld=!0,this.jumpQueued=!0,this.btnPop.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.popHeld=!1,this.btnPop.classList.remove("pressed")};this.btnPop.addEventListener("touchend",e,{passive:!0}),this.btnPop.addEventListener("touchcancel",e,{passive:!0})}if(this.btnGrab){this.btnGrab.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.grabHeld=!0,this.btnGrab.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.grabHeld=!1,this.btnGrab.classList.remove("pressed")};this.btnGrab.addEventListener("touchend",e,{passive:!0}),this.btnGrab.addEventListener("touchcancel",e,{passive:!0})}}_updateVisual(t,e){!this.padEl||!this.knobEl||(this.padEl.style.left=`${this.anchorX}px`,this.padEl.style.top=`${this.anchorY}px`,this.knobEl.style.transform=`translate(${t}px, ${e}px)`)}consumeJump(){const t=this.jumpQueued;return this.jumpQueued=!1,t}}class fx{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return px(t).buffer}}function px(s){let t=0;for(const n of s)t+=n.byteLength;const e=new Uint8Array(t);let i=0;for(const n of s){const r=new Uint8Array(n.buffer,n.byteOffset,n.byteLength);e.set(r,i),i+=n.byteLength}return e}function Fd(s){return new mx(s).unpack()}function zd(s){const t=new gx,e=t.pack(s);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class mx{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let i=0,n="",r,a;for(;i<t;)r=e[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|e[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(e[i+1]&63)<<6|e[i+2]&63,i+=3):(a=(r&7)<<18|(e[i+1]&63)<<12|(e[i+2]&63)<<6|e[i+3]&63,i+=4),n+=String.fromCodePoint(a);return this.index+=t,n}unpack_array(t){const e=new Array(t);for(let i=0;i<t;i++)e[i]=this.unpack();return e}unpack_map(t){const e={};for(let i=0;i<t;i++){const n=this.unpack();e[n]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,i=(t>>23&255)-127,n=t&8388607|8388608;return(e===0?1:-1)*n*2**(i-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),i=t>>31,n=(t>>20&2047)-1023,a=(t&1048575|1048576)*2**(n-20)+e*2**(n-52);return(i===0?1:-1)*a}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class gx{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const i=this.pack_array(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const i=t;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const i=this.pack_object(t);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),i=e.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const i=n=>{if(n<e){const r=this.pack(t[n]);return r instanceof Promise?r.then(()=>i(n+1)):i(n+1)}};return i(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const i=Math.floor(Math.log(t)/Math.LN2),n=t/2**i-1,r=Math.floor(n*2**52),a=2**32,o=e<<31|i+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),i=e.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");const n=r=>{if(r<e.length){const a=e[r];if(t.hasOwnProperty(a)){this.pack(a);const o=this.pack(t[a]);if(o instanceof Promise)return o.then(()=>n(r+1))}return n(r+1)}};return n(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),i=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new fx,this._textEncoder=new TextEncoder}}let Bd=!0,Gd=!0;function Hs(s,t,e){const i=s.match(t);return i&&i.length>=e&&parseFloat(i[e],10)}function Dn(s,t,e){if(!s.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Uc("Unable to polyfill events");return}const n=s.RTCPeerConnection.prototype,r=n.addEventListener;n.addEventListener=function(o,c){if(o!==t)return r.apply(this,arguments);const l=d=>{const h=e(d);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[o,l])};const a=n.removeEventListener;n.removeEventListener=function(o,c){if(o!==t||!this._eventMap||!this._eventMap[t])return a.apply(this,arguments);if(!this._eventMap[t].has(c))return a.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(n,"on"+t,{get(){return this["_on"+t]},set(o){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),o&&this.addEventListener(t,this["_on"+t]=o)},enumerable:!0,configurable:!0})}function _x(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(Bd=s,s?"adapter.js logging disabled":"adapter.js logging enabled")}function vx(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(Gd=!s,"adapter.js deprecation warnings "+(s?"disabled":"enabled"))}function Uc(){if(typeof window=="object"){if(Bd)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Oc(s,t){Gd&&console.warn(s+" is deprecated, please use "+t+" instead.")}function xx(s){const t={browser:null,version:null};if(typeof s>"u"||!s.navigator||!s.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=s;if(e.userAgentData&&e.userAgentData.brands){const i=e.userAgentData.brands.find(n=>n.brand==="Chromium");if(i){const n=parseInt(i.version,10);if(n>=90)return{browser:"chrome",version:n}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Hs(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||s.isSecureContext===!1&&s.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Hs(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(s.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Hs(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=s.RTCRtpTransceiver&&"currentDirection"in s.RTCRtpTransceiver.prototype,t._safariVersion=Hs(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function vh(s){return Object.prototype.toString.call(s)==="[object Object]"}function Hd(s){return vh(s)?Object.keys(s).reduce(function(t,e){const i=vh(s[e]),n=i?Hd(s[e]):s[e],r=i&&!Object.keys(n).length;return n===void 0||r?t:Object.assign(t,{[e]:n})},{}):s}function ic(s,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(i=>{i.endsWith("Id")?ic(s,s.get(t[i]),e):i.endsWith("Ids")&&t[i].forEach(n=>{ic(s,s.get(n),e)})}))}function xh(s,t,e){const i=e?"outbound-rtp":"inbound-rtp",n=new Map;if(t===null)return n;const r=[];return s.forEach(a=>{a.type==="track"&&a.trackIdentifier===t.id&&r.push(a)}),r.forEach(a=>{s.forEach(o=>{o.type===i&&o.trackId===a.id&&ic(s,o,n)})}),n}const Mh=Uc;function Vd(s,t){if(t.version>=64)return;const e=s&&s.navigator;if(!e.mediaDevices)return;const i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;const c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const d=typeof o[l]=="object"?o[l]:{ideal:o[l]};d.exact!==void 0&&typeof d.exact=="number"&&(d.min=d.max=d.exact);const h=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(d.ideal!==void 0){c.optional=c.optional||[];let u={};typeof d.ideal=="number"?(u[h("min",l)]=d.ideal,c.optional.push(u),u={},u[h("max",l)]=d.ideal,c.optional.push(u)):(u[h("",l)]=d.ideal,c.optional.push(u))}d.exact!==void 0&&typeof d.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=d.exact):["min","max"].forEach(u=>{d[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(u,l)]=d[u])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},n=function(o,c){if(t.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){const l=function(d,h,u){h in d&&!(u in d)&&(d[u]=d[h],delete d[h])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const d=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!d)){delete o.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return e.mediaDevices.enumerateDevices().then(u=>{u=u.filter(p=>p.kind==="videoinput");let f=u.find(p=>h.some(_=>p.label.toLowerCase().includes(_)));return!f&&u.length&&h.includes("back")&&(f=u[u.length-1]),f&&(o.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),o.video=i(o.video),Mh("chrome: "+JSON.stringify(o)),c(o)})}o.video=i(o.video)}return Mh("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return t.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){n(o,d=>{e.webkitGetUserMedia(d,c,h=>{l&&l(r(h))})})};if(e.getUserMedia=a.bind(e),e.mediaDevices.getUserMedia){const o=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return n(c,l=>o(l).then(d=>{if(l.audio&&!d.getAudioTracks().length||l.video&&!d.getVideoTracks().length)throw d.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return d},d=>Promise.reject(r(d))))}}}function Wd(s){s.MediaStream=s.MediaStream||s.webkitMediaStream}function Xd(s,t){if(!(t.version>102))if(typeof s=="object"&&s.RTCPeerConnection&&!("ontrack"in s.RTCPeerConnection.prototype)){Object.defineProperty(s.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});const e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=n=>{n.stream.addEventListener("addtrack",r=>{let a;s.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};const o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[n.stream],this.dispatchEvent(o)}),n.stream.getTracks().forEach(r=>{let a;s.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};const o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[n.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Dn(s,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Yd(s){if(typeof s=="object"&&s.RTCPeerConnection&&!("getSenders"in s.RTCPeerConnection.prototype)&&"createDTMFSender"in s.RTCPeerConnection.prototype){const t=function(n,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=n.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:n}};if(!s.RTCPeerConnection.prototype.getSenders){s.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const n=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(o,c){let l=n.apply(this,arguments);return l||(l=t(this,o),this._senders.push(l)),l};const r=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);const c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}const e=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(t(this,a))})};const i=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{const o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof s=="object"&&s.RTCPeerConnection&&"getSenders"in s.RTCPeerConnection.prototype&&"createDTMFSender"in s.RTCPeerConnection.prototype&&s.RTCRtpSender&&!("dtmf"in s.RTCRtpSender.prototype)){const t=s.RTCPeerConnection.prototype.getSenders;s.RTCPeerConnection.prototype.getSenders=function(){const i=t.apply(this,[]);return i.forEach(n=>n._pc=this),i},Object.defineProperty(s.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function $d(s,t){if(t.version>=67||!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender&&s.RTCRtpReceiver))return;if(!("getStats"in s.RTCRtpSender.prototype)){const i=s.RTCPeerConnection.prototype.getSenders;i&&(s.RTCPeerConnection.prototype.getSenders=function(){const a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});const n=s.RTCPeerConnection.prototype.addTrack;n&&(s.RTCPeerConnection.prototype.addTrack=function(){const a=n.apply(this,arguments);return a._pc=this,a}),s.RTCRtpSender.prototype.getStats=function(){const a=this;return this._pc.getStats().then(o=>xh(o,a.track,!0))}}if(!("getStats"in s.RTCRtpReceiver.prototype)){const i=s.RTCPeerConnection.prototype.getReceivers;i&&(s.RTCPeerConnection.prototype.getReceivers=function(){const r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Dn(s,"track",n=>(n.receiver._pc=n.srcElement,n)),s.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(a=>xh(a,r.track,!1))}}if(!("getStats"in s.RTCRtpSender.prototype&&"getStats"in s.RTCRtpReceiver.prototype))return;const e=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof s.MediaStreamTrack){const n=arguments[0];let r,a,o;return this.getSenders().forEach(c=>{c.track===n&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===n&&(a?o=!0:a=c),c.track===n)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function jd(s){s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};const t=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};const e=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const o=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};const i=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};const n=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{const c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),n.apply(this,arguments)}}function qd(s,t){if(!s.RTCPeerConnection)return;if(s.RTCPeerConnection.prototype.addTrack&&t.version>=65)return jd(s);const e=s.RTCPeerConnection.prototype.getLocalStreams;s.RTCPeerConnection.prototype.getLocalStreams=function(){const d=e.apply(this);return this._reverseStreams=this._reverseStreams||{},d.map(h=>this._reverseStreams[h.id])};const i=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(d){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},d.getTracks().forEach(h=>{if(this.getSenders().find(f=>f.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[d.id]){const h=new s.MediaStream(d.getTracks());this._streams[d.id]=h,this._reverseStreams[h.id]=d,d=h}i.apply(this,[d])};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(d){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},n.apply(this,[this._streams[d.id]||d]),delete this._reverseStreams[this._streams[d.id]?this._streams[d.id].id:d.id],delete this._streams[d.id]},s.RTCPeerConnection.prototype.addTrack=function(d,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(_=>_===d))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===d))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const p=this._streams[h.id];if(p)p.addTrack(d),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new s.MediaStream([d]);this._streams[h.id]=_,this._reverseStreams[_.id]=h,this.addStream(_)}return this.getSenders().find(_=>_.track===d)};function r(l,d){let h=d.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],p=l._streams[f.id];h=h.replace(new RegExp(p.id,"g"),f.id)}),new RTCSessionDescription({type:d.type,sdp:h})}function a(l,d){let h=d.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],p=l._streams[f.id];h=h.replace(new RegExp(f.id,"g"),p.id)}),new RTCSessionDescription({type:d.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){const d=s.RTCPeerConnection.prototype[l],h={[l](){const u=arguments;return arguments.length&&typeof arguments[0]=="function"?d.apply(this,[p=>{const _=r(this,p);u[0].apply(null,[_])},p=>{u[1]&&u[1].apply(null,p)},arguments[2]]):d.apply(this,arguments).then(p=>r(this,p))}};s.RTCPeerConnection.prototype[l]=h[l]});const o=s.RTCPeerConnection.prototype.setLocalDescription;s.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(s.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(s.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),s.RTCPeerConnection.prototype.removeTrack=function(d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!d._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(d._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>d.track===_)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(d.track),this.dispatchEvent(new Event("negotiationneeded")))}}function nc(s,t){!s.RTCPeerConnection&&s.webkitRTCPeerConnection&&(s.RTCPeerConnection=s.webkitRTCPeerConnection),s.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const i=s.RTCPeerConnection.prototype[e],n={[e](){return arguments[0]=new(e==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};s.RTCPeerConnection.prototype[e]=n[e]})}function Zd(s,t){t.version>102||Dn(s,"negotiationneeded",e=>{const i=e.target;if(!((t.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return e})}const yh=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Zd,shimAddTrackRemoveTrack:qd,shimAddTrackRemoveTrackWithNative:jd,shimGetSendersWithDtmf:Yd,shimGetUserMedia:Vd,shimMediaStream:Wd,shimOnTrack:Xd,shimPeerConnection:nc,shimSenderReceiverGetStats:$d},Symbol.toStringTag,{value:"Module"}));function Kd(s,t){const e=s&&s.navigator;if(!e.mediaDevices)return;const i=s&&s.MediaStreamTrack;if(e.getUserMedia=function(n,r,a){Oc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(n).then(r,a)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const n=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),n(a.audio,"autoGainControl","mozAutoGainControl"),n(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){const a=i.prototype.getSettings;i.prototype.getSettings=function(){const o=a.apply(this,arguments);return n(o,"mozAutoGainControl","autoGainControl"),n(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){const a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),n(o,"autoGainControl","mozAutoGainControl"),n(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function Mx(s,t){s.navigator.mediaDevices&&(s.navigator.mediaDevices&&"getDisplayMedia"in s.navigator.mediaDevices||(s.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){const n=new DOMException("getDisplayMedia without video constraints is undefined");return n.name="NotFoundError",n.code=8,Promise.reject(n)}return i.video===!0?i.video={mediaSource:t}:i.video.mediaSource=t,s.navigator.mediaDevices.getUserMedia(i)}))}function Jd(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function sc(s,t){typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||(!s.RTCPeerConnection&&s.mozRTCPeerConnection&&(s.RTCPeerConnection=s.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const i=s.RTCPeerConnection.prototype[e],n={[e](){return arguments[0]=new(e==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};s.RTCPeerConnection.prototype[e]=n[e]}))}function Qd(s,t){if(typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){const[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(t.version<53&&!a)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((d,h)=>{c.set(h,Object.assign({},d,{type:e[d.type]||d.type}))})}return c}).then(a,o)}}function tu(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpSender.prototype)return;const t=s.RTCPeerConnection.prototype.getSenders;t&&(s.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(r=>r._pc=this),n});const e=s.RTCPeerConnection.prototype.addTrack;e&&(s.RTCPeerConnection.prototype.addTrack=function(){const n=e.apply(this,arguments);return n._pc=this,n}),s.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function eu(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpReceiver.prototype)return;const t=s.RTCPeerConnection.prototype.getReceivers;t&&(s.RTCPeerConnection.prototype.getReceivers=function(){const i=t.apply(this,[]);return i.forEach(n=>n._pc=this),i}),Dn(s,"track",e=>(e.receiver._pc=e.srcElement,e)),s.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function iu(s){!s.RTCPeerConnection||"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(e){Oc("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&e.getTracks().includes(i.track)&&this.removeTrack(i)})})}function nu(s){s.DataChannel&&!s.RTCDataChannel&&(s.RTCDataChannel=s.DataChannel)}function su(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.addTransceiver;e&&(s.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let n=arguments[1]&&arguments[1].sendEncodings;n===void 0&&(n=[]),n=[...n];const r=n.length>0;r&&n.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const a=e.apply(this,arguments);if(r){const{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=n,o.sendEncodings=n,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function ru(s,t){if(!(typeof s=="object"&&s.RTCRtpSender)||t.version>=110)return;const e=s.RTCRtpSender.prototype.getParameters;e&&(s.RTCRtpSender.prototype.getParameters=function(){const n=e.apply(this,arguments);return"encodings"in n||(n.encodings=[].concat(this.sendEncodings||[{}])),n})}function au(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function ou(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.createAnswer;s.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const Sh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:su,shimCreateAnswer:ou,shimCreateOffer:au,shimGetDisplayMedia:Mx,shimGetParameters:ru,shimGetStats:Qd,shimGetUserMedia:Kd,shimOnTrack:Jd,shimPeerConnection:sc,shimRTCDataChannel:nu,shimReceiverGetStats:eu,shimRemoveStream:iu,shimSenderGetStats:tu},Symbol.toStringTag,{value:"Module"}));function cu(s){if(!(typeof s!="object"||!s.RTCPeerConnection)){if("getLocalStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in s.RTCPeerConnection.prototype)){const t=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(n=>t.call(this,n,i)),i.getVideoTracks().forEach(n=>t.call(this,n,i))},s.RTCPeerConnection.prototype.addTrack=function(i,...n){return n&&n.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const i=this._localStreams.indexOf(e);if(i===-1)return;this._localStreams.splice(i,1);const n=e.getTracks();this.getSenders().forEach(r=>{n.includes(r.track)&&this.removeTrack(r)})})}}function lu(s){if(!(typeof s!="object"||!s.RTCPeerConnection)&&("getRemoteStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in s.RTCPeerConnection.prototype))){Object.defineProperty(s.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(n=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(n))return;this._remoteStreams.push(n);const r=new Event("addstream");r.stream=n,this.dispatchEvent(r)})})}});const t=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){const i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(n){n.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);const a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),t.apply(i,arguments)}}}function hu(s){if(typeof s!="object"||!s.RTCPeerConnection)return;const t=s.RTCPeerConnection.prototype,e=t.createOffer,i=t.createAnswer,n=t.setLocalDescription,r=t.setRemoteDescription,a=t.addIceCandidate;t.createOffer=function(l,d){const h=arguments.length>=2?arguments[2]:arguments[0],u=e.apply(this,[h]);return d?(u.then(l,d),Promise.resolve()):u},t.createAnswer=function(l,d){const h=arguments.length>=2?arguments[2]:arguments[0],u=i.apply(this,[h]);return d?(u.then(l,d),Promise.resolve()):u};let o=function(c,l,d){const h=n.apply(this,[c]);return d?(h.then(l,d),Promise.resolve()):h};t.setLocalDescription=o,o=function(c,l,d){const h=r.apply(this,[c]);return d?(h.then(l,d),Promise.resolve()):h},t.setRemoteDescription=o,o=function(c,l,d){const h=a.apply(this,[c]);return d?(h.then(l,d),Promise.resolve()):h},t.addIceCandidate=o}function du(s){const t=s&&s.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,i=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=n=>i(uu(n))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=(function(i,n,r){t.mediaDevices.getUserMedia(i).then(n,r)}).bind(t))}function uu(s){return s&&s.video!==void 0?Object.assign({},s,{video:Hd(s.video)}):s}function fu(s){if(!s.RTCPeerConnection)return;const t=s.RTCPeerConnection;s.RTCPeerConnection=function(i,n){if(i&&i.iceServers){const r=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(Oc("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(i.iceServers[a])}i.iceServers=r}return new t(i,n)},s.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(s.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function pu(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function mu(s){const t=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);const n=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&n?n.direction==="sendrecv"?n.setDirection?n.setDirection("sendonly"):n.direction="sendonly":n.direction==="recvonly"&&(n.setDirection?n.setDirection("inactive"):n.direction="inactive"):i.offerToReceiveAudio===!0&&!n&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);const r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function gu(s){typeof s!="object"||s.AudioContext||(s.AudioContext=s.webkitAudioContext)}const bh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:gu,shimCallbacksAPI:hu,shimConstraints:uu,shimCreateOfferLegacy:mu,shimGetUserMedia:du,shimLocalStreamsAPI:cu,shimRTCIceServerUrls:fu,shimRemoteStreamsAPI:lu,shimTrackEventTransceiver:pu},Symbol.toStringTag,{value:"Module"}));function yx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var so={exports:{}},Th;function Sx(){return Th||(Th=1,(function(s){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
`).map(i=>i.trim())},t.splitSections=function(e){return e.split(`
m=`).map((n,r)=>(r>0?"m="+n:n).trim()+`\r
`)},t.getDescription=function(e){const i=t.splitSections(e);return i&&i[0]},t.getMediaSections=function(e){const i=t.splitSections(e);return i.shift(),i},t.matchPrefix=function(e,i){return t.splitLines(e).filter(n=>n.indexOf(i)===0)},t.parseCandidate=function(e){let i;e.indexOf("a=candidate:")===0?i=e.substring(12).split(" "):i=e.substring(10).split(" ");const n={foundation:i[0],component:{1:"rtp",2:"rtcp"}[i[1]]||i[1],protocol:i[2].toLowerCase(),priority:parseInt(i[3],10),ip:i[4],address:i[4],port:parseInt(i[5],10),type:i[7]};for(let r=8;r<i.length;r+=2)switch(i[r]){case"raddr":n.relatedAddress=i[r+1];break;case"rport":n.relatedPort=parseInt(i[r+1],10);break;case"tcptype":n.tcpType=i[r+1];break;case"ufrag":n.ufrag=i[r+1],n.usernameFragment=i[r+1];break;default:n[i[r]]===void 0&&(n[i[r]]=i[r+1]);break}return n},t.writeCandidate=function(e){const i=[];i.push(e.foundation);const n=e.component;n==="rtp"?i.push(1):n==="rtcp"?i.push(2):i.push(n),i.push(e.protocol.toUpperCase()),i.push(e.priority),i.push(e.address||e.ip),i.push(e.port);const r=e.type;return i.push("typ"),i.push(r),r!=="host"&&e.relatedAddress&&e.relatedPort!==void 0&&(i.push("raddr"),i.push(e.relatedAddress),i.push("rport"),i.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()==="tcp"&&(i.push("tcptype"),i.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(i.push("ufrag"),i.push(e.usernameFragment||e.ufrag)),"candidate:"+i.join(" ")},t.parseIceOptions=function(e){return e.substring(14).split(" ")},t.parseRtpMap=function(e){let i=e.substring(9).split(" ");const n={payloadType:parseInt(i.shift(),10)};return i=i[0].split("/"),n.name=i[0],n.clockRate=parseInt(i[1],10),n.channels=i.length===3?parseInt(i[2],10):1,n.numChannels=n.channels,n},t.writeRtpMap=function(e){let i=e.payloadType;e.preferredPayloadType!==void 0&&(i=e.preferredPayloadType);const n=e.channels||e.numChannels||1;return"a=rtpmap:"+i+" "+e.name+"/"+e.clockRate+(n!==1?"/"+n:"")+`\r
`},t.parseExtmap=function(e){const i=e.substring(9).split(" ");return{id:parseInt(i[0],10),direction:i[0].indexOf("/")>0?i[0].split("/")[1]:"sendrecv",uri:i[1],attributes:i.slice(2).join(" ")}},t.writeExtmap=function(e){return"a=extmap:"+(e.id||e.preferredId)+(e.direction&&e.direction!=="sendrecv"?"/"+e.direction:"")+" "+e.uri+(e.attributes?" "+e.attributes:"")+`\r
`},t.parseFmtp=function(e){const i={},n=e.substring(e.indexOf(" ")+1).split(";");for(let r=0;r<n.length;r++){const[a,...o]=n[r].trim().split("=");i[a.trim()]=o.length?o.join("="):void 0}return i},t.writeFmtp=function(e){let i="",n=e.payloadType;if(e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){const r=[];Object.keys(e.parameters).forEach(a=>{e.parameters[a]!==void 0?r.push(a+"="+e.parameters[a]):r.push(a)}),i+="a=fmtp:"+n+" "+r.join(";")+`\r
`}return i},t.parseRtcpFb=function(e){const i=e.substring(e.indexOf(" ")+1).split(" ");return{type:i.shift(),parameter:i.join(" ")}},t.writeRtcpFb=function(e){let i="",n=e.payloadType;return e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(r=>{i+="a=rtcp-fb:"+n+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),i},t.parseSsrcMedia=function(e){const i=e.indexOf(" "),n={ssrc:parseInt(e.substring(7,i),10)},r=e.indexOf(":",i);return r>-1?(n.attribute=e.substring(i+1,r),n.value=e.substring(r+1)):n.attribute=e.substring(i+1),n},t.parseSsrcGroup=function(e){const i=e.substring(13).split(" ");return{semantics:i.shift(),ssrcs:i.map(n=>parseInt(n,10))}},t.getMid=function(e){const i=t.matchPrefix(e,"a=mid:")[0];if(i)return i.substring(6)},t.parseFingerprint=function(e){const i=e.substring(14).split(" ");return{algorithm:i[0].toLowerCase(),value:i[1].toUpperCase()}},t.getDtlsParameters=function(e,i){return{role:"auto",fingerprints:t.matchPrefix(e+i,"a=fingerprint:").map(t.parseFingerprint)}},t.writeDtlsParameters=function(e,i){let n="a=setup:"+i+`\r
`;return e.fingerprints.forEach(r=>{n+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),n},t.parseCryptoLine=function(e){const i=e.substring(9).split(" ");return{tag:parseInt(i[0],10),cryptoSuite:i[1],keyParams:i[2],sessionParams:i.slice(3)}},t.writeCryptoLine=function(e){return"a=crypto:"+e.tag+" "+e.cryptoSuite+" "+(typeof e.keyParams=="object"?t.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?" "+e.sessionParams.join(" "):"")+`\r
`},t.parseCryptoKeyParams=function(e){if(e.indexOf("inline:")!==0)return null;const i=e.substring(7).split("|");return{keyMethod:"inline",keySalt:i[0],lifeTime:i[1],mkiValue:i[2]?i[2].split(":")[0]:void 0,mkiLength:i[2]?i[2].split(":")[1]:void 0}},t.writeCryptoKeyParams=function(e){return e.keyMethod+":"+e.keySalt+(e.lifeTime?"|"+e.lifeTime:"")+(e.mkiValue&&e.mkiLength?"|"+e.mkiValue+":"+e.mkiLength:"")},t.getCryptoParameters=function(e,i){return t.matchPrefix(e+i,"a=crypto:").map(t.parseCryptoLine)},t.getIceParameters=function(e,i){const n=t.matchPrefix(e+i,"a=ice-ufrag:")[0],r=t.matchPrefix(e+i,"a=ice-pwd:")[0];return n&&r?{usernameFragment:n.substring(12),password:r.substring(10)}:null},t.writeIceParameters=function(e){let i="a=ice-ufrag:"+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(i+=`a=ice-lite\r
`),i},t.parseRtpParameters=function(e){const i={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=t.splitLines(e)[0].split(" ");i.profile=r[2];for(let o=3;o<r.length;o++){const c=r[o],l=t.matchPrefix(e,"a=rtpmap:"+c+" ")[0];if(l){const d=t.parseRtpMap(l),h=t.matchPrefix(e,"a=fmtp:"+c+" ");switch(d.parameters=h.length?t.parseFmtp(h[0]):{},d.rtcpFeedback=t.matchPrefix(e,"a=rtcp-fb:"+c+" ").map(t.parseRtcpFb),i.codecs.push(d),d.name.toUpperCase()){case"RED":case"ULPFEC":i.fecMechanisms.push(d.name.toUpperCase());break}}}t.matchPrefix(e,"a=extmap:").forEach(o=>{i.headerExtensions.push(t.parseExtmap(o))});const a=t.matchPrefix(e,"a=rtcp-fb:* ").map(t.parseRtcpFb);return i.codecs.forEach(o=>{a.forEach(c=>{o.rtcpFeedback.find(d=>d.type===c.type&&d.parameter===c.parameter)||o.rtcpFeedback.push(c)})}),i},t.writeRtpDescription=function(e,i){let n="";n+="m="+e+" ",n+=i.codecs.length>0?"9":"0",n+=" "+(i.profile||"UDP/TLS/RTP/SAVPF")+" ",n+=i.codecs.map(a=>a.preferredPayloadType!==void 0?a.preferredPayloadType:a.payloadType).join(" ")+`\r
`,n+=`c=IN IP4 0.0.0.0\r
`,n+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,i.codecs.forEach(a=>{n+=t.writeRtpMap(a),n+=t.writeFmtp(a),n+=t.writeRtcpFb(a)});let r=0;return i.codecs.forEach(a=>{a.maxptime>r&&(r=a.maxptime)}),r>0&&(n+="a=maxptime:"+r+`\r
`),i.headerExtensions&&i.headerExtensions.forEach(a=>{n+=t.writeExtmap(a)}),n},t.parseRtpEncodingParameters=function(e){const i=[],n=t.parseRtpParameters(e),r=n.fecMechanisms.indexOf("RED")!==-1,a=n.fecMechanisms.indexOf("ULPFEC")!==-1,o=t.matchPrefix(e,"a=ssrc:").map(u=>t.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),c=o.length>0&&o[0].ssrc;let l;const d=t.matchPrefix(e,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(p=>parseInt(p,10)));d.length>0&&d[0].length>1&&d[0][0]===c&&(l=d[0][1]),n.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(u.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),i.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:a?"red+ulpfec":"red"},i.push(f))}}),i.length===0&&c&&i.push({ssrc:c});let h=t.matchPrefix(e,"b=");return h.length&&(h[0].indexOf("b=TIAS:")===0?h=parseInt(h[0].substring(7),10):h[0].indexOf("b=AS:")===0?h=parseInt(h[0].substring(5),10)*1e3*.95-2e3*8:h=void 0,i.forEach(u=>{u.maxBitrate=h})),i},t.parseRtcpParameters=function(e){const i={},n=t.matchPrefix(e,"a=ssrc:").map(o=>t.parseSsrcMedia(o)).filter(o=>o.attribute==="cname")[0];n&&(i.cname=n.value,i.ssrc=n.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");i.reducedSize=r.length>0,i.compound=r.length===0;const a=t.matchPrefix(e,"a=rtcp-mux");return i.mux=a.length>0,i},t.writeRtcpParameters=function(e){let i="";return e.reducedSize&&(i+=`a=rtcp-rsize\r
`),e.mux&&(i+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(i+="a=ssrc:"+e.ssrc+" cname:"+e.cname+`\r
`),i},t.parseMsid=function(e){let i;const n=t.matchPrefix(e,"a=msid:");if(n.length===1)return i=n[0].substring(7).split(" "),{stream:i[0],track:i[1]};const r=t.matchPrefix(e,"a=ssrc:").map(a=>t.parseSsrcMedia(a)).filter(a=>a.attribute==="msid");if(r.length>0)return i=r[0].value.split(" "),{stream:i[0],track:i[1]}},t.parseSctpDescription=function(e){const i=t.parseMLine(e),n=t.matchPrefix(e,"a=max-message-size:");let r;n.length>0&&(r=parseInt(n[0].substring(19),10)),isNaN(r)&&(r=65536);const a=t.matchPrefix(e,"a=sctp-port:");if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:i.fmt,maxMessageSize:r};const o=t.matchPrefix(e,"a=sctpmap:");if(o.length>0){const c=o[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},t.writeSctpDescription=function(e,i){let n=[];return e.protocol!=="DTLS/SCTP"?n=["m="+e.kind+" 9 "+e.protocol+" "+i.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+i.port+`\r
`]:n=["m="+e.kind+" 9 "+e.protocol+" "+i.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+i.port+" "+i.protocol+` 65535\r
`],i.maxMessageSize!==void 0&&n.push("a=max-message-size:"+i.maxMessageSize+`\r
`),n.join("")},t.generateSessionId=function(){return Math.random().toString().substr(2,22)},t.writeSessionBoilerplate=function(e,i,n){let r;const a=i!==void 0?i:2;return e?r=e:r=t.generateSessionId(),`v=0\r
o=`+(n||"thisisadapterortc")+" "+r+" "+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},t.getDirection=function(e,i){const n=t.splitLines(e);for(let r=0;r<n.length;r++)switch(n[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return n[r].substring(2)}return i?t.getDirection(i):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const n=t.splitLines(e)[0].substring(2).split(" ");return{kind:n[0],port:parseInt(n[1],10),protocol:n[2],fmt:n.slice(3).join(" ")}},t.parseOLine=function(e){const n=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:n[0],sessionId:n[1],sessionVersion:parseInt(n[2],10),netType:n[3],addressType:n[4],address:n[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const i=t.splitLines(e);for(let n=0;n<i.length;n++)if(i[n].length<2||i[n].charAt(1)!=="=")return!1;return!0},s.exports=t})(so)),so.exports}var _u=Sx();const us=yx(_u),bx=Pu({__proto__:null,default:us},[_u]);function qr(s){if(!s.RTCIceCandidate||s.RTCIceCandidate&&"foundation"in s.RTCIceCandidate.prototype)return;const t=s.RTCIceCandidate;s.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){const n=new t(i),r=us.parseCandidate(i.candidate);for(const a in r)a in n||Object.defineProperty(n,a,{value:r[a]});return n.toJSON=function(){return{candidate:n.candidate,sdpMid:n.sdpMid,sdpMLineIndex:n.sdpMLineIndex,usernameFragment:n.usernameFragment}},n}return new t(i)},s.RTCIceCandidate.prototype=t.prototype,Dn(s,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new s.RTCIceCandidate(e.candidate),writable:"false"}),e))}function rc(s){!s.RTCIceCandidate||s.RTCIceCandidate&&"relayProtocol"in s.RTCIceCandidate.prototype||Dn(s,"icecandidate",t=>{if(t.candidate){const e=us.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Zr(s,t){if(!s.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in s.RTCPeerConnection.prototype||Object.defineProperty(s.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(o){if(!o||!o.sdp)return!1;const c=us.splitSections(o.sdp);return c.shift(),c.some(l=>{const d=us.parseMLine(l);return d&&d.kind==="application"&&d.protocol.indexOf("SCTP")!==-1})},i=function(o){const c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},n=function(o){let c=65536;return t.browser==="firefox"&&(t.version<57?o===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const d=us.matchPrefix(o.sdp,"a=max-message-size:");return d.length>0?l=parseInt(d[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=i(arguments[0]),l=n(c),d=r(arguments[0],c);let h;l===0&&d===0?h=Number.POSITIVE_INFINITY:l===0||d===0?h=Math.max(l,d):h=Math.min(l,d);const u={};Object.defineProperty(u,"maxMessageSize",{get(){return h}}),this._sctp=u}return a.apply(this,arguments)}}function Kr(s,t){if(!(s.RTCPeerConnection&&"createDataChannel"in s.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(n,r){const a=n.send;n.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(n.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(n,arguments)}}const i=s.RTCPeerConnection.prototype.createDataChannel;s.RTCPeerConnection.prototype.createDataChannel=function(){const r=i.apply(this,arguments);return e(r,this),r},Dn(s,"datachannel",n=>(e(n.channel,n.target),n))}function ac(s){if(!s.RTCPeerConnection||"connectionState"in s.RTCPeerConnection.prototype)return;const t=s.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const i=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=n=>{const r=n.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const a=new Event("connectionstatechange",n);r.dispatchEvent(a)}return n},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function oc(s,t){if(!s.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(n){if(n&&n.sdp&&n.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=n.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);s.RTCSessionDescription&&n instanceof s.RTCSessionDescription?arguments[0]=new s.RTCSessionDescription({type:n.type,sdp:r}):n.sdp=r}return e.apply(this,arguments)}}function Jr(s,t){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const e=s.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(s.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Qr(s,t){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const e=s.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(s.RTCPeerConnection.prototype.setLocalDescription=function(){let n=arguments[0]||{};if(typeof n!="object"||n.type&&n.sdp)return e.apply(this,arguments);if(n={type:n.type,sdp:n.sdp},!n.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":n.type="offer";break;default:n.type="answer";break}return n.sdp||n.type!=="offer"&&n.type!=="answer"?e.apply(this,[n]):(n.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>e.apply(this,[a]))})}const Tx=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:oc,shimAddIceCandidateNullOrEmpty:Jr,shimConnectionState:ac,shimMaxMessageSize:Zr,shimParameterlessSetLocalDescription:Qr,shimRTCIceCandidate:qr,shimRTCIceCandidateRelayProtocol:rc,shimSendThrowTypeError:Kr},Symbol.toStringTag,{value:"Module"}));function wx({window:s}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=Uc,i=xx(s),n={browserDetails:i,commonShim:Tx,extractVersion:Hs,disableLog:_x,disableWarnings:vx,sdp:bx};switch(i.browser){case"chrome":if(!yh||!nc||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),n;if(i.version===null)return e("Chrome shim can not determine version, not shimming."),n;e("adapter.js shimming chrome."),n.browserShim=yh,Jr(s,i),Qr(s),Vd(s,i),Wd(s),nc(s,i),Xd(s,i),qd(s,i),Yd(s),$d(s,i),Zd(s,i),qr(s),rc(s),ac(s),Zr(s,i),Kr(s,i),oc(s,i);break;case"firefox":if(!Sh||!sc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),n;e("adapter.js shimming firefox."),n.browserShim=Sh,Jr(s,i),Qr(s),Kd(s,i),sc(s,i),Qd(s,i),Jd(s),iu(s),tu(s),eu(s),nu(s),su(s,i),ru(s,i),au(s,i),ou(s,i),qr(s),ac(s),Zr(s,i),Kr(s,i);break;case"safari":if(!bh||!t.shimSafari)return e("Safari shim is not included in this adapter release."),n;e("adapter.js shimming safari."),n.browserShim=bh,Jr(s,i),Qr(s),fu(s),mu(s),hu(s),cu(s),lu(s),pu(s),du(s),gu(s),qr(s),rc(s),Zr(s,i),Kr(s,i),oc(s,i);break;default:e("Unsupported browser!");break}return n}const wh=wx({window:typeof window>"u"?void 0:window});function kn(s,t,e,i){Object.defineProperty(s,t,{get:e,set:i,enumerable:!0,configurable:!0})}class vu{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],i=t.byteLength,n=Math.ceil(i/this.chunkedMTU);let r=0,a=0;for(;a<i;){const o=Math.min(i,a+this.chunkedMTU),c=t.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:n};e.push(l),a=o,r++}return this._dataCount++,e}}}function Ex(s){let t=0;for(const n of s)t+=n.byteLength;const e=new Uint8Array(t);let i=0;for(const n of s)e.set(n,i),i+=n.byteLength;return e}const ro=wh.default||wh,Os=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const s=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(s)?s==="chrome"?t>=this.minChromeVersion:s==="firefox"?t>=this.minFirefoxVersion:s==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return ro.browserDetails.browser}getVersion(){return ro.browserDetails.version||0}isUnifiedPlanSupported(){const s=this.getBrowser(),t=ro.browserDetails.version||0;if(s==="chrome"&&t<this.minChromeVersion)return!1;if(s==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,i=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),i=!0}catch{}finally{e&&e.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Cx=s=>!s||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(s),xu=()=>Math.random().toString(36).slice(2),Eh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class Rx extends vu{noop(){}blobToArrayBuffer(t,e){const i=new FileReader;return i.onload=function(n){n.target&&e(n.target.result)},i.readAsArrayBuffer(t),i}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Eh,this.browser=Os.getBrowser(),this.browserVersion=Os.getVersion(),this.pack=zd,this.unpack=Fd,this.supports=(function(){const e={browser:Os.isBrowserSupported(),webRTC:Os.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let i;try{i=new RTCPeerConnection(Eh),e.audioVideo=!0;let n;try{n=i.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!n.ordered;try{n.binaryType="blob",e.binaryBlob=!Os.isIOS}catch{}}catch{}finally{n&&n.close()}}catch{}finally{i&&i.close()}return e})(),this.validateId=Cx,this.randomToken=xu}}const je=new Rx,Ax="PeerJS: ";class Px{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const i=[Ax,...e];for(const n in i)i[n]instanceof Error&&(i[n]="("+i[n].name+") "+i[n].message);t>=3?console.log(...i):t>=2?console.warn("WARNING",...i):t>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}}var At=new Px,Fc={},Lx=Object.prototype.hasOwnProperty,Xe="~";function Js(){}Object.create&&(Js.prototype=Object.create(null),new Js().__proto__||(Xe=!1));function Ix(s,t,e){this.fn=s,this.context=t,this.once=e||!1}function Mu(s,t,e,i,n){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new Ix(e,i||s,n),a=Xe?Xe+t:t;return s._events[a]?s._events[a].fn?s._events[a]=[s._events[a],r]:s._events[a].push(r):(s._events[a]=r,s._eventsCount++),s}function ta(s,t){--s._eventsCount===0?s._events=new Js:delete s._events[t]}function Ge(){this._events=new Js,this._eventsCount=0}Ge.prototype.eventNames=function(){var t=[],e,i;if(this._eventsCount===0)return t;for(i in e=this._events)Lx.call(e,i)&&t.push(Xe?i.slice(1):i);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};Ge.prototype.listeners=function(t){var e=Xe?Xe+t:t,i=this._events[e];if(!i)return[];if(i.fn)return[i.fn];for(var n=0,r=i.length,a=new Array(r);n<r;n++)a[n]=i[n].fn;return a};Ge.prototype.listenerCount=function(t){var e=Xe?Xe+t:t,i=this._events[e];return i?i.fn?1:i.length:0};Ge.prototype.emit=function(t,e,i,n,r,a){var o=Xe?Xe+t:t;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,d,h;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,i),!0;case 4:return c.fn.call(c.context,e,i,n),!0;case 5:return c.fn.call(c.context,e,i,n,r),!0;case 6:return c.fn.call(c.context,e,i,n,r,a),!0}for(h=1,d=new Array(l-1);h<l;h++)d[h-1]=arguments[h];c.fn.apply(c.context,d)}else{var u=c.length,f;for(h=0;h<u;h++)switch(c[h].once&&this.removeListener(t,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,e);break;case 3:c[h].fn.call(c[h].context,e,i);break;case 4:c[h].fn.call(c[h].context,e,i,n);break;default:if(!d)for(f=1,d=new Array(l-1);f<l;f++)d[f-1]=arguments[f];c[h].fn.apply(c[h].context,d)}}return!0};Ge.prototype.on=function(t,e,i){return Mu(this,t,e,i,!1)};Ge.prototype.once=function(t,e,i){return Mu(this,t,e,i,!0)};Ge.prototype.removeListener=function(t,e,i,n){var r=Xe?Xe+t:t;if(!this._events[r])return this;if(!e)return ta(this,r),this;var a=this._events[r];if(a.fn)a.fn===e&&(!n||a.once)&&(!i||a.context===i)&&ta(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==e||n&&!a[o].once||i&&a[o].context!==i)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:ta(this,r)}return this};Ge.prototype.removeAllListeners=function(t){var e;return t?(e=Xe?Xe+t:t,this._events[e]&&ta(this,e)):(this._events=new Js,this._eventsCount=0),this};Ge.prototype.off=Ge.prototype.removeListener;Ge.prototype.addListener=Ge.prototype.on;Ge.prefixed=Xe;Ge.EventEmitter=Ge;Fc=Ge;var Nn={};kn(Nn,"ConnectionType",()=>hn);kn(Nn,"PeerErrorType",()=>Te);kn(Nn,"BaseConnectionErrorType",()=>cc);kn(Nn,"DataConnectionErrorType",()=>zc);kn(Nn,"SerializationType",()=>fa);kn(Nn,"SocketEventType",()=>an);kn(Nn,"ServerMessageType",()=>Fe);var hn=(function(s){return s.Data="data",s.Media="media",s})({}),Te=(function(s){return s.BrowserIncompatible="browser-incompatible",s.Disconnected="disconnected",s.InvalidID="invalid-id",s.InvalidKey="invalid-key",s.Network="network",s.PeerUnavailable="peer-unavailable",s.SslUnavailable="ssl-unavailable",s.ServerError="server-error",s.SocketError="socket-error",s.SocketClosed="socket-closed",s.UnavailableID="unavailable-id",s.WebRTC="webrtc",s})({}),cc=(function(s){return s.NegotiationFailed="negotiation-failed",s.ConnectionClosed="connection-closed",s})({}),zc=(function(s){return s.NotOpenYet="not-open-yet",s.MessageToBig="message-too-big",s})({}),fa=(function(s){return s.Binary="binary",s.BinaryUTF8="binary-utf8",s.JSON="json",s.None="raw",s})({}),an=(function(s){return s.Message="message",s.Disconnected="disconnected",s.Error="error",s.Close="close",s})({}),Fe=(function(s){return s.Heartbeat="HEARTBEAT",s.Candidate="CANDIDATE",s.Offer="OFFER",s.Answer="ANSWER",s.Open="OPEN",s.Error="ERROR",s.IdTaken="ID-TAKEN",s.InvalidKey="INVALID-KEY",s.Leave="LEAVE",s.Expire="EXPIRE",s})({});const yu="1.5.5";class Dx extends Fc.EventEmitter{constructor(t,e,i,n,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];const o=t?"wss://":"ws://";this._baseUrl=o+e+":"+i+n+"peerjs?key="+r}start(t,e){this._id=t;const i=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+yu),this._disconnected=!1,this._socket.onmessage=n=>{let r;try{r=JSON.parse(n.data),At.log("Server message received:",r)}catch{At.log("Invalid server message",n.data);return}this.emit(an.Message,r)},this._socket.onclose=n=>{this._disconnected||(At.log("Socket closed.",n),this._cleanup(),this._disconnected=!0,this.emit(an.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),At.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){At.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:Fe.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(an.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Su{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===hn.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const i=this.connection,n={ordered:!!t.reliable},r=e.createDataChannel(i.label,n);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){At.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,i=this.connection.connectionId,n=this.connection.type,r=this.connection.provider;At.log("Listening for ICE candidates."),t.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(At.log(`Received ICE candidates for ${e}:`,a.candidate),r.socket.send({type:Fe.Candidate,payload:{candidate:a.candidate,type:n,connectionId:i},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":At.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(cc.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":At.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(cc.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":At.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},At.log("Listening for data channel"),t.ondatachannel=a=>{At.log("Received data channel");const o=a.channel;r.getConnection(e,i)._initializeDataChannel(o)},At.log("Listening for remote stream"),t.ontrack=a=>{At.log("Received remote stream");const o=a.streams[0],c=r.getConnection(e,i);if(c.type===hn.Media){const l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){At.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let i=!1;const n=this.connection.dataChannel;n&&(i=!!n.readyState&&n.readyState!=="closed"),(e||i)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const i=await t.createOffer(this.connection.options.constraints);At.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),At.log("Set localDescription:",i,`for:${this.connection.peer}`);let n={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===hn.Data){const r=this.connection;n={...n,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:Fe.Offer,payload:n,dst:this.connection.peer})}catch(n){n!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Te.WebRTC,n),At.log("Failed to setLocalDescription, ",n))}}catch(i){e.emitError(Te.WebRTC,i),At.log("Failed to createOffer, ",i)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const i=await t.createAnswer();At.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await t.setLocalDescription(i),At.log("Set localDescription:",i,`for:${this.connection.peer}`),e.socket.send({type:Fe.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(n){e.emitError(Te.WebRTC,n),At.log("Failed to setLocalDescription, ",n)}}catch(i){e.emitError(Te.WebRTC,i),At.log("Failed to create answer, ",i)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const i=this.connection.peerConnection,n=this.connection.provider;At.log("Setting remote description",e);const r=this;try{await i.setRemoteDescription(e),At.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(a){n.emitError(Te.WebRTC,a),At.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(t){At.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),At.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Te.WebRTC,e),At.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(At.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return At.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(i=>{e.addTrack(i,t)})}_addStreamToMediaConnection(t,e){At.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class bu extends Fc.EventEmitter{emitError(t,e){At.error("Error:",e),this.emit("error",new kx(`${t}`,e))}}class kx extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Tu extends bu{get open(){return this._open}constructor(t,e,i){super(),this.peer=t,this.provider=e,this.options=i,this._open=!1,this.metadata=i.metadata}}var lc;const $s=class $s extends Tu{get type(){return hn.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,i){super(t,e,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||$s.ID_PREFIX+je.randomToken(),this._negotiator=new Su(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{At.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{At.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){At.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,i=t.payload;switch(t.type){case Fe.Answer:this._negotiator.handleSDP(e,i.sdp),this._open=!0;break;case Fe.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:At.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){At.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const i=this.provider._getMessages(this.connectionId);for(const n of i)this.handleMessage(n);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};lc=new WeakMap,Es($s,lc,$s.ID_PREFIX="mc_");let aa=$s;class Nx{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:i,port:n,path:r,key:a}=this._options,o=new URL(`${e}://${i}:${n}${r}${a}/${t}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",yu),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){At.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==je.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===je.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw At.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}var hc,dc;const En=class En extends Tu{get type(){return hn.Data}constructor(t,e,i){super(t,e,i),this.connectionId=this.options.connectionId||En.ID_PREFIX+xu(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Su(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{At.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{At.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{At.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(zc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case Fe.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case Fe.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:At.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};hc=new WeakMap,dc=new WeakMap,Es(En,hc,En.ID_PREFIX="dc_"),Es(En,dc,En.MAX_BUFFERED_AMOUNT=8388608);let oa=En;class Bc extends oa{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>oa.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return At.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class ao extends Bc{close(t){super.close(t),this._chunkedData={}}constructor(t,e,i){super(t,e,i),this.chunker=new vu,this.serialization=fa.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=Fd(t),i=e.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,i=this._chunkedData[e]||{data:[],count:0,total:t.total};if(i.data[t.n]=new Uint8Array(t.data),i.count++,this._chunkedData[e]=i,i.total===i.count){delete this._chunkedData[e];const n=Ex(i.data);this._handleDataMessage({data:n})}}_send(t,e){const i=zd(t);if(i instanceof Promise)return this._send_blob(i);if(!e&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);At.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const i of e)this.send(i,!0)}}class Ux extends Bc{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=fa.None}}class Ox extends Bc{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),i=e.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const i=this.encoder.encode(this.stringify(t));if(i.byteLength>=je.chunkedMTU){this.emitError(zc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...t){super(...t),this.serialization=fa.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var uc;const js=class js extends bu{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,i]of this._connections)t[e]=i;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:Ux,json:Ox,binary:ao,"binary-utf8":ao,default:ao},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(t&&t.constructor==Object?e=t:t&&(i=t.toString()),e={debug:0,host:je.CLOUD_HOST,port:je.CLOUD_PORT,path:"/",key:js.DEFAULT_KEY,token:je.randomToken(),config:je.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==je.CLOUD_HOST?this._options.secure=je.isSecure():this._options.host==je.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&At.setLogFunction(this._options.logFunction),At.logLevel=this._options.debug||0,this._api=new Nx(e),this._socket=this._createServerConnection(),!je.supports.audioVideo&&!je.supports.data){this._delayedAbort(Te.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!je.validateId(i)){this._delayedAbort(Te.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(n=>this._initialize(n)).catch(n=>this._abort(Te.ServerError,n))}_createServerConnection(){const t=new Dx(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(an.Message,e=>{this._handleMessage(e)}),t.on(an.Error,e=>{this._abort(Te.SocketError,e)}),t.on(an.Disconnected,()=>{this.disconnected||(this.emitError(Te.Network,"Lost connection to server."),this.disconnect())}),t.on(an.Close,()=>{this.disconnected||this._abort(Te.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,i=t.payload,n=t.src;switch(e){case Fe.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Fe.Error:this._abort(Te.ServerError,i.msg);break;case Fe.IdTaken:this._abort(Te.UnavailableID,`ID "${this.id}" is taken`);break;case Fe.InvalidKey:this._abort(Te.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Fe.Leave:At.log(`Received leave message from ${n}`),this._cleanupPeer(n),this._connections.delete(n);break;case Fe.Expire:this.emitError(Te.PeerUnavailable,`Could not connect to peer ${n}`);break;case Fe.Offer:{const r=i.connectionId;let a=this.getConnection(n,r);if(a&&(a.close(),At.warn(`Offer received for existing Connection ID:${r}`)),i.type===hn.Media){const c=new aa(n,this,{connectionId:r,_payload:i,metadata:i.metadata});a=c,this._addConnection(n,a),this.emit("call",c)}else if(i.type===hn.Data){const c=new this._serializers[i.serialization](n,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=c,this._addConnection(n,a),this.emit("connection",c)}else{At.warn(`Received malformed connection type:${i.type}`);return}const o=this._getMessages(r);for(const c of o)a.handleMessage(c);break}default:{if(!i){At.warn(`You received a malformed message from ${n} of type ${e}`);return}const r=i.connectionId,a=this.getConnection(n,r);a&&a.peerConnection?a.handleMessage(t):r?this._storeMessage(r,t):At.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){At.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Te.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const i=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,i),i}call(t,e,i={}){if(this.disconnected){At.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Te.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){At.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const n=new aa(t,this,{...i,_stream:e});return this._addConnection(t,n),n}_addConnection(t,e){At.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const i=e.indexOf(t);i!==-1&&e.splice(i,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const i=this._connections.get(t);if(!i)return null;for(const n of i)if(n.connectionId===e)return n;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){At.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(At.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const i of e)i.close()}disconnect(){if(this.disconnected)return;const t=this.id;At.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)At.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)At.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Te.ServerError,e))}};uc=new WeakMap,Es(js,uc,js.DEFAULT_KEY="peerjs");let ca=js;const Ch="alpine-surf-room-",Rh="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Gc=4,Fx=12e3,zx=48,Bx=35,Gx=new Set([2,3,4]),Ah={config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:stun2.l.google.com:19302"}]}};function Hx(){let s="";for(let t=0;t<Gc;t++)s+=Rh[Math.floor(Math.random()*Rh.length)];return s}function Vx(s){return String(s??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,Gc)}function Gr(s,t=3){const e=Number(s);return Gx.has(e)?e:t}function rs(s){return String(s??"").trim().slice(0,18)||"RIDER"}function as(s){return s==="skier"?"skier":"snowboard"}function os(s){const t=String(s??"").trim();return/^#[0-9a-fA-F]{6}$/.test(t)||/^#[0-9a-fA-F]{3}$/.test(t)?t:"#38e8ff"}function Le(s,t=0){return typeof s=="number"&&Number.isFinite(s)?s:t}function oo(s,t){return{x:Le(s==null?void 0:s.x),y:Le(s==null?void 0:s.y),z:Le(s==null?void 0:s.z),vx:Le(s==null?void 0:s.vx),vy:Le(s==null?void 0:s.vy),vz:Le(s==null?void 0:s.vz),yaw:Le(s==null?void 0:s.yaw),railYaw:Le(s==null?void 0:s.railYaw),state:typeof(s==null?void 0:s.state)=="string"?s.state:"RIDING",carveLean:Le(s==null?void 0:s.carveLean),tuckAmount:Le(s==null?void 0:s.tuckAmount),flipAngle:Le(s==null?void 0:s.flipAngle),isGrabbing:!!(s!=null&&s.isGrabbing),rider:as((s==null?void 0:s.rider)??(t==null?void 0:t.rider)),color:os((s==null?void 0:s.color)??(t==null?void 0:t.color)),name:rs((s==null?void 0:s.name)??(t==null?void 0:t.name)),crashed:!!(s!=null&&s.crashed),progress:Math.max(0,Math.min(1,Le(s==null?void 0:s.progress,(t==null?void 0:t.progress)??0))),distance:Math.max(0,Le(s==null?void 0:s.distance,(t==null?void 0:t.distance)??0)),finished:!!((s==null?void 0:s.finished)??(t==null?void 0:t.finished)),finishTimeMs:(s==null?void 0:s.finishTimeMs)!=null&&Number.isFinite(Number(s.finishTimeMs))?Math.max(0,Math.round(Number(s.finishTimeMs))):(t==null?void 0:t.finishTimeMs)??null}}function co(s){return{id:s.id,name:s.name,rider:s.rider,color:s.color,isHost:!!s.isHost,finished:!!s.finished,finishTimeMs:s.finishTimeMs??null,progress:Le(s.progress,0),distance:Le(s.distance,0)}}class Wx{constructor(t={}){this.callbacks=t,this.roomCode=null,this.isHost=!1,this.inRoom=!1,this.selfId=null,this.players=new Map,this.totalStages=3,this.seed=null,this.racing=!1,this.peer=null,this.connections=new Map,this.hostConn=null,this._localProfile={name:"RIDER",rider:"snowboard",color:"#38e8ff"},this._lastSendMs=0,this._lastRelayMs=new Map,this._joinTimer=null,this._leaving=!1}_emitStatus(t,e=!1){var i,n;(n=(i=this.callbacks).onStatus)==null||n.call(i,t,!!e)}_getPlayersArray(){return Array.from(this.players.values(),co)}_getMeta(){return{roomCode:this.roomCode,isHost:this.isHost,totalStages:this.totalStages,seed:this.seed,racing:this.racing}}_emitLobby(){var t,e;(e=(t=this.callbacks).onLobbyUpdate)==null||e.call(t,this._getPlayersArray(),this._getMeta())}_broadcast(t,e=null){if(this.isHost){for(const[i,n]of this.connections)if(!(e&&i===e)&&n&&n.open)try{n.send(t)}catch{}}}_broadcastLobby(){this.isHost&&this._broadcast({type:"lobby",players:this._getPlayersArray(),meta:this._getMeta()})}_sendToHost(t){if(this.hostConn&&this.hostConn.open)try{return this.hostConn.send(t),!0}catch{return!1}return!1}_makePlayer(t,e,i=!1){return{id:t,name:rs(e==null?void 0:e.name),rider:as(e==null?void 0:e.rider),color:os(e==null?void 0:e.color),isHost:!!i,finished:!1,finishTimeMs:null,progress:0,distance:0}}async hostRoom({name:t,rider:e,color:i,totalStages:n=3}={}){this.leave(),this._localProfile={name:rs(t),rider:as(e),color:os(i)},this.totalStages=Gr(n,3),this._emitStatus("Creating room...");const r=a=>new Promise((o,c)=>{const l=Hx(),d=`${Ch}${l}`;let h=!1,u;try{u=new ca(d,Ah)}catch(f){c(new Error(`Failed to initialize WebRTC: ${(f==null?void 0:f.message)||f}`));return}this.peer=u,u.on("open",f=>{h||(h=!0,this.selfId=f,this.roomCode=l,this.isHost=!0,this.inRoom=!0,this.seed=null,this.racing=!1,this.players.clear(),this.players.set(f,this._makePlayer(f,this._localProfile,!0)),this._attachHostListeners(u),this._emitStatus(`Room ${l} ready`),this._emitLobby(),o(l))}),u.on("error",f=>{if(!h){h=!0;try{u.destroy()}catch{}if(this.peer===u&&(this.peer=null),(f==null?void 0:f.type)==="unavailable-id"&&a===0){this._emitStatus("Room code taken, retrying..."),o(r(1));return}const p=(f==null?void 0:f.type)==="unavailable-id"?"Could not reserve a unique room code. Try again.":`Host error: ${(f==null?void 0:f.message)||(f==null?void 0:f.type)||"WebRTC failed"}`;this._emitStatus(p,!0),c(new Error(p));return}this._leaving||this._emitStatus(`Network error: ${(f==null?void 0:f.message)||(f==null?void 0:f.type)||"unknown"}`,!0)})});return r(0)}_attachHostListeners(t){t.on("connection",e=>{if(!this.inRoom||!this.isHost){try{e.close()}catch{}return}const i=e.peer;this.connections.set(i,e),e.on("open",()=>{if(e.open)try{e.send({type:"lobby",players:this._getPlayersArray(),meta:this._getMeta()})}catch{}}),e.on("data",r=>{this._handleHostData(i,e,r)});const n=()=>{var a,o;if(this.connections.get(i)!==e)return;this.connections.delete(i),this._lastRelayMs.delete(i);const r=this.players.get(i);r&&(this.players.delete(i),this._broadcast({type:"player_left",id:i,name:r.name}),this._broadcastLobby(),(o=(a=this.callbacks).onPlayerLeft)==null||o.call(a,i,r.name),this._emitLobby())};e.on("close",n),e.on("error",n)}),t.on("disconnected",()=>{if(!(this._leaving||!this.inRoom||t.destroyed)){this._emitStatus("Signaling disconnected, reconnecting...");try{t.reconnect()}catch{}}})}_handleHostData(t,e,i){var n,r,a,o,c,l,d,h;if(!(!i||typeof i!="object"||!this.inRoom))switch(i.type){case"hello":{const u=this._makePlayer(t,i,!1);this.players.set(t,u),this._emitStatus(`${u.name} joined room ${this.roomCode}`),this._broadcastLobby(),this._emitLobby();break}case"profile":{const u=this.players.get(t);if(!u)return;u.name=rs(i.name??u.name),u.rider=as(i.rider??u.rider),u.color=os(i.color??u.color),this._broadcastLobby(),this._emitLobby();break}case"state":{const u=this.players.get(t);if(!u||!i.snapshot)return;const f=performance.now(),p=this._lastRelayMs.get(t)??0;if(f-p<Bx)return;this._lastRelayMs.set(t,f);const _=oo(i.snapshot,u);u.progress=_.progress,u.distance=_.distance,u.name=_.name,u.rider=_.rider,u.color=_.color,(r=(n=this.callbacks).onRemoteState)==null||r.call(n,t,_),this._broadcast({type:"state",id:t,snapshot:_},t);break}case"finished":{const u=this.players.get(t);if(!u||u.finished)return;const f=Math.max(0,Math.round(Le(i.finishTimeMs,0)));u.finished=!0,u.finishTimeMs=f,u.progress=1;const p={type:"finished",id:t,name:u.name,color:u.color,finishTimeMs:f};this._broadcast(p),this._broadcastLobby(),(o=(a=this.callbacks).onPlayerFinished)==null||o.call(a,t,{name:u.name,color:u.color,finishTimeMs:f}),this._emitLobby();break}case"item_event":{const u=i.fromId||t,f=i.payload??null;this._broadcast({type:"item_event",fromId:u,payload:f},t),(l=(c=this.callbacks).onItemEvent)==null||l.call(c,u,f);break}case"item_hit":{const u=i.fromId||t,f=i.payload??null,p=i.targetId;if(p===this.selfId)(h=(d=this.callbacks).onItemHit)==null||h.call(d,u,f);else{const _={type:"item_hit",fromId:u,targetId:p,payload:f},g=p?this.connections.get(p):null;if(g&&g.open)try{g.send(_)}catch{}else this._broadcast(_,t)}break}}}async joinRoom(t,{name:e,rider:i,color:n}={}){const r=Vx(t);if(r.length!==Gc){const a="Enter a valid 4-character room code.";throw this._emitStatus(a,!0),new Error(a)}return this.leave(),this._localProfile={name:rs(e),rider:as(i),color:os(n)},this._emitStatus(`Joining room ${r}...`),new Promise((a,o)=>{let c=!1;const l=h=>{c||(c=!0,this._joinTimer&&(clearTimeout(this._joinTimer),this._joinTimer=null),this._emitStatus(h,!0),this.leave(),o(new Error(h)))};this._joinTimer=setTimeout(()=>{l(`Timed out connecting to room ${r}. Check the code or firewall/NAT settings.`)},Fx);let d;try{d=new ca(Ah)}catch(h){l(`Failed to initialize WebRTC: ${(h==null?void 0:h.message)||h}`);return}this.peer=d,d.on("open",h=>{if(c)return;this.selfId=h;const u=d.connect(`${Ch}${r}`,{reliable:!0,serialization:"json"});this.hostConn=u,u.on("open",()=>{c||(c=!0,this._joinTimer&&(clearTimeout(this._joinTimer),this._joinTimer=null),this.roomCode=r,this.isHost=!1,this.inRoom=!0,this.players.clear(),this.players.set(h,this._makePlayer(h,this._localProfile,!1)),this._sendToHost({type:"hello",name:this._localProfile.name,rider:this._localProfile.rider,color:this._localProfile.color}),this._emitStatus(`Connected to room ${r}`),this._emitLobby(),a(r))}),u.on("data",f=>{this._handleGuestData(f)}),u.on("close",()=>{if(!c){l(`Connection to room ${r} was closed before joining.`);return}if(!this._leaving&&this.inRoom){this._emitStatus("Host left the room.",!0);const f=this.callbacks.onHostLeft;this.leave(),f==null||f()}}),u.on("error",f=>{if(!c){l(`Could not connect to room ${r}: ${(f==null?void 0:f.message)||(f==null?void 0:f.type)||"NAT error"}`);return}this._leaving||this._emitStatus(`Connection error: ${(f==null?void 0:f.message)||(f==null?void 0:f.type)||"unknown"}`,!0)})}),d.on("error",h=>{if(!c){(h==null?void 0:h.type)==="peer-unavailable"?l(`Room ${r} not found. Verify the code and confirm the host is online.`):l(`Join failed: ${(h==null?void 0:h.message)||(h==null?void 0:h.type)||"WebRTC error"}`);return}this._leaving||this._emitStatus(`Network error: ${(h==null?void 0:h.message)||(h==null?void 0:h.type)||"unknown"}`,!0)}),d.on("disconnected",()=>{if(!(this._leaving||!this.inRoom||d.destroyed)){this._emitStatus("Signaling disconnected, reconnecting...");try{d.reconnect()}catch{}}})})}_handleGuestData(t){var e,i,n,r,a,o,c,l,d,h,u,f;if(!(!t||typeof t!="object"))switch(t.type){case"lobby":{if(Array.isArray(t.players)){this.players.clear();for(const p of t.players)p&&p.id&&this.players.set(p.id,co(p))}t.meta&&(t.meta.roomCode&&(this.roomCode=t.meta.roomCode),t.meta.totalStages!=null&&(this.totalStages=Gr(t.meta.totalStages,this.totalStages)),this.seed=t.meta.seed??this.seed,this.racing=!!t.meta.racing),this._emitLobby();break}case"race_start":{if(this.seed=t.seed,this.totalStages=Gr(t.totalStages,this.totalStages),this.racing=!0,Array.isArray(t.players)){this.players.clear();for(const p of t.players)p&&p.id&&this.players.set(p.id,co(p))}(i=(e=this.callbacks).onRaceStart)==null||i.call(e,{seed:t.seed,totalStages:this.totalStages,startAtMs:t.startAtMs,players:this._getPlayersArray()}),this._emitLobby();break}case"state":{if(!t.id||t.id===this.selfId||!t.snapshot)return;const p=this.players.get(t.id),_=oo(t.snapshot,p);p&&(p.progress=_.progress,p.distance=_.distance,p.name=_.name,p.rider=_.rider,p.color=_.color),(r=(n=this.callbacks).onRemoteState)==null||r.call(n,t.id,_);break}case"finished":{if(!t.id)return;const p=this.players.get(t.id),_=!!(p!=null&&p.finished),g=Math.max(0,Math.round(Le(t.finishTimeMs,0)));p&&(p.finished=!0,p.finishTimeMs=g,p.progress=1),_||(o=(a=this.callbacks).onPlayerFinished)==null||o.call(a,t.id,{name:t.name??(p==null?void 0:p.name)??"RIDER",color:t.color??(p==null?void 0:p.color)??"#38e8ff",finishTimeMs:g}),this._emitLobby();break}case"player_left":{if(!t.id)return;const p=this.players.get(t.id),_=t.name??(p==null?void 0:p.name)??"RIDER";this.players.delete(t.id),(l=(c=this.callbacks).onPlayerLeft)==null||l.call(c,t.id,_),this._emitLobby();break}case"host_left":{if(!this._leaving&&this.inRoom){this._emitStatus("Host left the room.",!0);const p=this.callbacks.onHostLeft;this.leave(),p==null||p()}break}case"item_event":{if(t.fromId&&t.fromId===this.selfId)return;(h=(d=this.callbacks).onItemEvent)==null||h.call(d,t.fromId,t.payload??null);break}case"item_hit":{if(t.targetId&&t.targetId!==this.selfId)return;(f=(u=this.callbacks).onItemHit)==null||f.call(u,t.fromId,t.payload??null);break}}}setLocalProfile({name:t,rider:e,color:i}={}){if(this._localProfile={name:rs(t??this._localProfile.name),rider:as(e??this._localProfile.rider),color:os(i??this._localProfile.color)},!this.inRoom)return;const n=this.players.get(this.selfId);n&&(n.name=this._localProfile.name,n.rider=this._localProfile.rider,n.color=this._localProfile.color),this.isHost?(this._broadcastLobby(),this._emitLobby()):this._sendToHost({type:"profile",name:this._localProfile.name,rider:this._localProfile.rider,color:this._localProfile.color})}setTotalStages(t){!this.inRoom||!this.isHost||(this.totalStages=Gr(t,this.totalStages),this._broadcastLobby(),this._emitLobby())}startRace(){var n,r;if(!this.inRoom||!this.isHost)return;const t=Math.floor(Math.random()*1e6),e=Date.now()+3400;this.seed=t,this.racing=!0;for(const a of this.players.values())a.finished=!1,a.finishTimeMs=null,a.progress=0,a.distance=0;const i=this._getPlayersArray();this._broadcast({type:"race_start",seed:t,totalStages:this.totalStages,startAtMs:e,players:i}),this._broadcastLobby(),this._emitLobby(),(r=(n=this.callbacks).onRaceStart)==null||r.call(n,{seed:t,totalStages:this.totalStages,startAtMs:e,players:i})}sendState(t){if(!this.inRoom||!t)return;const e=performance.now();if(e-this._lastSendMs<zx)return;this._lastSendMs=e;const i=this.players.get(this.selfId),n=oo(t,i??this._localProfile);i&&(i.progress=n.progress,i.distance=n.distance,i.name=n.name,i.rider=n.rider,i.color=n.color);const r={type:"state",id:this.selfId,snapshot:n};this.isHost?this._broadcast(r):this._sendToHost(r)}sendFinished(t){var a,o;if(!this.inRoom)return;const e=Math.max(0,Math.round(Le(t,0))),i=this.players.get(this.selfId);if(i&&i.finished)return;i&&(i.finished=!0,i.finishTimeMs=e,i.progress=1);const n=(i==null?void 0:i.name)??this._localProfile.name,r=(i==null?void 0:i.color)??this._localProfile.color;this.isHost?(this._broadcast({type:"finished",id:this.selfId,name:n,color:r,finishTimeMs:e}),this._broadcastLobby()):this._sendToHost({type:"finished",finishTimeMs:e}),(o=(a=this.callbacks).onPlayerFinished)==null||o.call(a,this.selfId,{name:n,color:r,finishTimeMs:e}),this._emitLobby()}sendItemEvent(t){if(!this.inRoom)return;const e={type:"item_event",fromId:this.selfId,payload:t};this.isHost?this._broadcast(e):this._sendToHost(e)}sendItemHit(t,e,i){var a,o;if(!this.inRoom||!t)return;const n={kind:e,senderName:i};if(t===this.selfId){(o=(a=this.callbacks).onItemHit)==null||o.call(a,this.selfId,n);return}const r={type:"item_hit",fromId:this.selfId,targetId:t,payload:n};if(this.isHost){const c=this.connections.get(t);if(c&&c.open)try{c.send(r)}catch{}else this._broadcast(r)}else this._sendToHost(r)}leave(){if(!this._leaving){this._leaving=!0,this._joinTimer&&(clearTimeout(this._joinTimer),this._joinTimer=null),this.isHost&&this.connections.size>0&&this._broadcast({type:"host_left"});for(const t of this.connections.values())try{t.close()}catch{}if(this.connections.clear(),this.hostConn){try{this.hostConn.close()}catch{}this.hostConn=null}if(this.peer){try{this.peer.destroy()}catch{}this.peer=null}this.roomCode=null,this.isHost=!1,this.inRoom=!1,this.selfId=null,this.seed=null,this.racing=!1,this.players.clear(),this._lastSendMs=0,this._lastRelayMs.clear(),this._leaving=!1}}}const Ph=2.45,Xx=784,Yx=new I(0,1,0);function Lh(s,t,e){const i=Math.atan2(Math.sin(t-s),Math.cos(t-s));return s+i*e}function Ih(s,t){const e=document.createElement("canvas");e.width=256,e.height=64;const i=e.getContext("2d"),n=String(s||"RIDER").trim().slice(0,18).toUpperCase(),r=t||"#38e8ff";i.clearRect(0,0,e.width,e.height),i.font='800 24px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';const a=i.measureText(n).width,o=Math.min(244,Math.max(96,a+52)),c=44,l=(e.width-o)/2,d=(e.height-c)/2,h=c/2;i.beginPath(),i.moveTo(l+h,d),i.lineTo(l+o-h,d),i.arc(l+o-h,d+h,h,-Math.PI/2,Math.PI/2),i.lineTo(l+h,d+c),i.arc(l+h,d+h,h,Math.PI/2,-Math.PI/2),i.closePath(),i.fillStyle="rgba(10, 18, 30, 0.78)",i.fill(),i.lineWidth=3,i.strokeStyle=r,i.stroke();const u=l+20,f=d+c/2;i.beginPath(),i.arc(u,f,6,0,Math.PI*2),i.fillStyle=r,i.fill(),i.fillStyle="#f8fbff",i.textAlign="left",i.textBaseline="middle",i.fillText(n,u+14,f+1,o-46);const p=new ri(e);p.colorSpace=Ce,p.needsUpdate=!0;const _=new Rd({map:p,transparent:!0,depthTest:!1,depthWrite:!1}),g=new O_(_);return g.scale.set(3.4,.85,1),g.renderOrder=10,g}function $x(s){s.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){const e=Array.isArray(t.material)?t.material:[t.material];for(const i of e)i.map&&i.map.dispose(),i.dispose()}})}function lo(s,t){var r;const e=new dt(t||"#38e8ff"),i=(r=s.parts)==null?void 0:r.torsoGroup;let n=null;i&&i.traverse(a=>{!n&&a.isMesh&&a.material&&a.parent===i&&(n=a.material)}),s.root.traverse(a=>{var o;if(!(!a.isMesh||!a.material)){if((o=a.userData)!=null&&o.isRemoteBeacon){a.material.color.copy(e),a.material.emissive&&a.material.emissive.copy(e);return}n&&a.material===n&&a.material.color.copy(e)}})}class jx{constructor(t){this.scene=t,this.entries=new Map,this._sharedRingGeo=new Ks(.95,1.25,24),this._sharedRingGeo.rotateX(-Math.PI/2)}_createEntry(t){const e=t.rider==="skier"?"skier":"snowboard",i=t.color||"#38e8ff",n=t.name||"RIDER",r=new Od(this.scene);r.setRiderType(e),r.root.visible=!1;const a=new De({color:new dt(i),transparent:!0,opacity:.55,side:xe,depthWrite:!1}),o=new Q(this._sharedRingGeo,a);o.position.set(0,-.82,0),o.userData.isRemoteBeacon=!0,r.root.add(o),lo(r,i);const c=Ih(n,i);c.visible=!1,this.scene.add(c);const l=new I(0,0,0),d=new I(0,0,0);return{id:t.id,name:n,color:i,riderType:e,riderMesh:r,beaconRing:o,nameplate:c,hasState:!1,targetPos:d,targetYaw:0,targetRailYaw:0,targetCarveLean:0,targetTuckAmount:0,targetFlipAngle:0,fakePhysics:{pos:l,state:"RIDING",surfaceNormal:Yx.clone(),yaw:0,railYaw:0,grindSide:1,crashed:!1,trickFlipAngle:0,carveLean:0,crouchBounce:0,isGrabbing:!1,tuckAmount:0,activeGrabName:""}}}_refreshNameplate(t){var i;t.nameplate&&(this.scene.remove(t.nameplate),(i=t.nameplate.material)!=null&&i.map&&t.nameplate.material.map.dispose(),t.nameplate.material&&t.nameplate.material.dispose());const e=t.hasState;t.nameplate=Ih(t.name,t.color),t.nameplate.visible=e,t.nameplate.position.set(t.fakePhysics.pos.x,t.fakePhysics.pos.y+Ph,t.fakePhysics.pos.z),this.scene.add(t.nameplate)}_disposeEntry(t){var e;t&&(t.beaconRing&&(t.riderMesh.root.remove(t.beaconRing),t.beaconRing.material&&t.beaconRing.material.dispose()),this.scene.remove(t.riderMesh.root),$x(t.riderMesh.root),t.nameplate&&(this.scene.remove(t.nameplate),(e=t.nameplate.material)!=null&&e.map&&t.nameplate.material.map.dispose(),t.nameplate.material&&t.nameplate.material.dispose()))}syncPlayers(t,e){const i=new Set;for(const n of t||[]){if(!n||!n.id||n.id===e)continue;i.add(n.id);const r=n.rider==="skier"?"skier":"snowboard",a=n.color||"#38e8ff",o=n.name||"RIDER";let c=this.entries.get(n.id);if(!c){c=this._createEntry({id:n.id,rider:r,color:a,name:o}),this.entries.set(n.id,c);continue}let l=!1;c.riderType!==r&&(c.riderType=r,c.riderMesh.setRiderType(r),l=!0),c.color!==a?(c.color=a,l=!0,this._refreshNameplate(c)):c.name!==o&&(c.name=o,this._refreshNameplate(c)),c.name!==o&&(c.name=o),l&&lo(c.riderMesh,c.color)}for(const[n,r]of this.entries)i.has(n)||(this._disposeEntry(r),this.entries.delete(n))}updateRemoteState(t,e){if(!t||!e)return;let i=this.entries.get(t);i||(i=this._createEntry({id:t,name:e.name||"RIDER",color:e.color||"#38e8ff",rider:e.rider||"snowboard"}),this.entries.set(t,i));const n=e.rider==="skier"?"skier":"snowboard";let r=!1;e.rider&&i.riderType!==n&&(i.riderType=n,i.riderMesh.setRiderType(n),r=!0);const a=e.color&&i.color!==e.color,o=e.name&&i.name!==e.name;a&&(i.color=e.color,r=!0),o&&(i.name=e.name),r&&lo(i.riderMesh,i.color),(a||o)&&this._refreshNameplate(i),i.targetPos.set(e.x||0,e.y||0,e.z||0),i.targetYaw=Number.isFinite(e.yaw)?e.yaw:0,i.targetRailYaw=Number.isFinite(e.railYaw)?e.railYaw:0,i.targetCarveLean=Number.isFinite(e.carveLean)?e.carveLean:0,i.targetTuckAmount=Number.isFinite(e.tuckAmount)?e.tuckAmount:0,i.targetFlipAngle=Number.isFinite(e.flipAngle)?e.flipAngle:0;const c=i.fakePhysics;c.state=typeof e.state=="string"?e.state:"RIDING",c.crashed=!!e.crashed,c.isGrabbing=!!e.isGrabbing,(!i.hasState||c.pos.distanceToSquared(i.targetPos)>Xx)&&(c.pos.copy(i.targetPos),c.yaw=i.targetYaw,c.railYaw=i.targetRailYaw,c.carveLean=i.targetCarveLean,c.tuckAmount=i.targetTuckAmount,c.trickFlipAngle=i.targetFlipAngle,i.hasState=!0,i.riderMesh.root.visible=!0,i.nameplate.visible=!0)}update(t){const e=Math.min(.1,Math.max(.001,t||.016)),i=1-Math.exp(-14*e),n=1-Math.exp(-14*e);for(const r of this.entries.values()){if(!r.hasState)continue;const a=r.fakePhysics;a.pos.lerp(r.targetPos,i),a.yaw=Lh(a.yaw,r.targetYaw,n),a.railYaw=Lh(a.railYaw,r.targetRailYaw,n),a.carveLean+=(r.targetCarveLean-a.carveLean)*n,a.tuckAmount+=(r.targetTuckAmount-a.tuckAmount)*n;const o=r.targetFlipAngle-a.trickFlipAngle;Math.abs(o)>Math.PI*1.5?a.trickFlipAngle=r.targetFlipAngle:a.trickFlipAngle+=o*n,r.riderMesh.update(a,e),r.nameplate.position.set(a.pos.x,a.pos.y+Ph,a.pos.z)}}clear(){for(const t of this.entries.values())this._disposeEntry(t);this.entries.clear()}}const ho=2.15,Dh=3.6,qx=Dh*Dh,Zx=6,Kx=190,Mi=88,ss=95,kh=3.2,Nh=kh*kh,Jx=4.6,Fs=5.5,Uh=22,Qx=1.6,Oh=8,tM=4,eM=28,Fh=4.8,iM=10,nM={turbo:{id:"turbo",name:"TURBO ROCKET",icon:"🚀"},triple_turbo:{id:"triple_turbo",name:"TRIPLE BOOST",icon:"🔥",charges:3},shield:{id:"shield",name:"ICE SHIELD",icon:"🛡️"},snowball:{id:"snowball",name:"SNOWBALL",icon:"❄️"},slush:{id:"slush",name:"SLUSH DROP",icon:"💧"}};function sM(s){let t=(Number.isFinite(s)?Math.floor(s):1337)>>>0;return t===0&&(t=1831565813),()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function rM(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,"#36f0ff"),i.addColorStop(.45,"#5b7cff"),i.addColorStop(.82,"#c84bff"),i.addColorStop(1,"#ffbe3b"),e.fillStyle=i,e.fillRect(0,0,256,256),e.save(),e.fillStyle="rgba(255, 255, 255, 0.14)";for(let a=-256;a<256*2;a+=44)e.beginPath(),e.moveTo(a,0),e.lineTo(a+20,0),e.lineTo(a-256+20,256),e.lineTo(a-256,256),e.closePath(),e.fill();e.restore();const n=22;e.fillStyle="rgba(10, 22, 46, 0.42)",e.fillRect(n,n,256-n*2,256-n*2),e.lineWidth=10,e.strokeStyle="#ffe97d",e.strokeRect(10,10,236,236),e.lineWidth=3,e.strokeStyle="rgba(255, 255, 255, 0.85)",e.strokeRect(24,24,208,208),e.font='900 168px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.shadowColor="rgba(255, 232, 110, 0.95)",e.shadowBlur=22,e.lineWidth=14,e.strokeStyle="rgba(12, 24, 52, 0.9)",e.strokeText("?",256*.5,256*.54),e.fillStyle="#ffffff",e.fillText("?",256*.5,256*.54);const r=new ri(t);return r.colorSpace=Ce,r.needsUpdate=!0,r}function aM(){const i=document.createElement("canvas");i.width=256,i.height=256;const n=i.getContext("2d");n.clearRect(0,0,256,256);const r=n.createRadialGradient(128,128,10,128,128,256*.49);r.addColorStop(0,"rgba(72, 242, 255, 0.88)"),r.addColorStop(.38,"rgba(154, 78, 255, 0.86)"),r.addColorStop(.76,"rgba(92, 26, 178, 0.78)"),r.addColorStop(.92,"rgba(255, 79, 216, 0.55)"),r.addColorStop(1,"rgba(92, 26, 178, 0.0)"),n.fillStyle=r,n.beginPath(),n.arc(128,128,256*.49,0,Math.PI*2),n.fill(),n.save(),n.strokeStyle="rgba(166, 252, 255, 0.52)",n.lineWidth=6;for(let c=0;c<4;c++){const l=34+c*20,d=c*1.15;n.beginPath(),n.arc(128,128,l,d,d+Math.PI*.78),n.stroke()}n.restore();const a=[[92,94,13],[166,86,10],[182,152,15],[78,162,11],[136,128,9],[116,188,12],[148,66,7],[68,122,8]];for(const[c,l,d]of a)n.fillStyle="rgba(210, 252, 255, 0.46)",n.beginPath(),n.arc(c,l,d,0,Math.PI*2),n.fill();const o=new ri(i);return o.colorSpace=Ce,o.needsUpdate=!0,o}class oM{constructor(t,e,i){this.scene=t,this.terrain=e,this.course=i,this.boxes=[],this.projectiles=[],this.hazards=[],this.heldItem=null,this.shieldTimer=0,this.draftCharge=0,this.hazardCooldown=0,this.snowballHitCooldown=0,this._elapsed=0,this._lastDrafting=!1,this._upVec=new I(0,1,0),this._tmpNormal=new I,this._tmpQuat=new Yi,this._initSharedAssets(),this._initShieldMesh()}_initSharedAssets(){this._boxTex=rM(),this._slushTex=aM(),this._boxGeo=new Gt(ho,ho,ho),this._boxFrameGeo=new tv(this._boxGeo),this._boxHaloGeo=new Ks(1.38,1.88,24),this._boxHaloGeo.rotateX(-Math.PI/2),this._boxMat=new vt({map:this._boxTex,emissive:3729663,emissiveMap:this._boxTex,emissiveIntensity:.72,roughness:.18,metalness:.35,transparent:!0,opacity:.92}),this._boxFrameMat=new Ac({color:16771453,transparent:!0,opacity:.95}),this._boxHaloMat=new De({color:3729663,transparent:!0,opacity:.42,side:xe,depthWrite:!1}),this._snowballGeo=new Xi(.95,14,12),this._snowballGlowGeo=new Xi(1.42,12,10),this._snowballLocalMat=new vt({color:15137791,emissive:4777471,emissiveIntensity:.88,roughness:.22,metalness:.15}),this._snowballLocalGlowMat=new De({color:4777471,transparent:!0,opacity:.32,depthWrite:!1}),this._snowballRemoteMat=new vt({color:16771322,emissive:16732120,emissiveIntensity:.95,roughness:.22,metalness:.18}),this._snowballRemoteGlowMat=new De({color:16732120,transparent:!0,opacity:.34,depthWrite:!1}),this._slushGeo=new Lc(Fs,28),this._slushGeo.rotateX(-Math.PI/2),this._slushRingGeo=new Ks(Fs*.88,Fs*1.02,28),this._slushRingGeo.rotateX(-Math.PI/2),this._slushLocalMat=new De({map:this._slushTex,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this._slushRemoteMat=new De({map:this._slushTex,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this._slushLocalRingMat=new De({color:4777471,transparent:!0,opacity:.55,side:xe,depthWrite:!1}),this._slushRemoteRingMat=new De({color:16732120,transparent:!0,opacity:.78,side:xe,depthWrite:!1}),this._shieldShellGeo=new xs(1.92,2),this._shieldWireGeo=new xs(2.02,1),this._shieldShellMat=new vt({color:9369599,emissive:2284799,emissiveIntensity:.58,transparent:!0,opacity:.28,roughness:.08,metalness:.22,side:xe,depthWrite:!1}),this._shieldWireMat=new De({color:14286079,wireframe:!0,transparent:!0,opacity:.3,depthWrite:!1}),this._sharedGeos=new Set([this._boxGeo,this._boxFrameGeo,this._boxHaloGeo,this._snowballGeo,this._snowballGlowGeo,this._slushGeo,this._slushRingGeo,this._shieldShellGeo,this._shieldWireGeo])}_initShieldMesh(){this.shieldMesh=new Yt,this._shieldShell=new Q(this._shieldShellGeo,this._shieldShellMat),this._shieldWire=new Q(this._shieldWireGeo,this._shieldWireMat),this.shieldMesh.add(this._shieldShell),this.shieldMesh.add(this._shieldWire),this.shieldMesh.visible=!1,this.scene.add(this.shieldMesh)}_removeObjectClean(t){t&&(this.scene.remove(t),t.traverse(e=>{e.geometry&&!this._sharedGeos.has(e.geometry)&&e.geometry.dispose()}))}_clearBoxes(){for(let t=0;t<this.boxes.length;t++)this._removeObjectClean(this.boxes[t].mesh);this.boxes=[]}reset(){this._clearBoxes();for(let t=0;t<this.projectiles.length;t++)this._removeObjectClean(this.projectiles[t].mesh);this.projectiles=[];for(let t=0;t<this.hazards.length;t++)this._removeObjectClean(this.hazards[t].mesh);this.hazards=[],this.heldItem=null,this.shieldTimer=0,this.draftCharge=0,this.hazardCooldown=0,this.snowballHitCooldown=0,this._lastDrafting=!1,this.shieldMesh.visible=!1}spawnBoxesForRace(t,e){if(this._clearBoxes(),!Number.isFinite(e)||e>=-110)return;const i=sM(t),n=this.terrain.map&&this.terrain.map.slopeGrade||.215,r=e+90;let a=-110,o=0;for(;a>=r;){const c=this.course&&typeof this.course.getChunkAtZ=="function"?this.course.getChunkAtZ(a):null,l=!!(c&&c.kind==="surf"),d=this.terrain.getValleyCenterX(a),h=i()<.62?3:2,u=l?10.2:8.4,f=l?0:(i()-.5)*9;for(let p=0;p<h;p++){const _=(p-(h-1)*.5)*u,g=d+f+_,m=l?a*n+2.6:this.terrain.getHeight(g,a)+2.25,M=new Yt,v=new Q(this._boxGeo,this._boxMat),x=new F_(this._boxFrameGeo,this._boxFrameMat);v.add(x),M.add(v);const w=new Q(this._boxHaloGeo,this._boxHaloMat);w.position.y=-1.75,M.add(w),M.position.set(g,m,a),this.scene.add(M),this.boxes.push({mesh:M,cube:v,halo:w,x:g,y:m,baseY:m,z:a,active:!0,respawnTimer:0,phase:o*.9+p*.7+i()*Math.PI,isSurf:l})}o++,a-=Kx+(i()-.5)*18}}_rollItem(t,e){const i=Math.max(1,e||1),n=Math.max(1,Math.min(i,t||1)),r=n/i,a=Math.random();let o="turbo";n===1?a<.36?o="shield":a<.7?o="slush":a<.9?o="turbo":o="snowball":r>=.72?a<.44?o="triple_turbo":a<.74?o="turbo":a<.94?o="snowball":o="shield":a<.28?o="turbo":a<.56?o="snowball":a<.78?o="shield":a<.94?o="slush":o="triple_turbo";const c=nM[o];return c.charges?{...c}:{id:c.id,name:c.name,icon:c.icon}}_spawnSnowball({isLocal:t,ownerName:e,fromId:i,x:n,y:r,z:a,vx:o,vy:c,vz:l}){const d=new Yt,h=new Q(this._snowballGeo,t?this._snowballLocalMat:this._snowballRemoteMat),u=new Q(this._snowballGlowGeo,t?this._snowballLocalGlowMat:this._snowballRemoteGlowMat);d.add(h),d.add(u),d.position.set(n,r,a),this.scene.add(d),this.projectiles.push({mesh:d,core:h,isLocal:t,ownerName:e||"RIVAL",fromId:i||null,pos:new I(n,r,a),vel:new I(o,c,l),life:Jx,hitIds:new Set})}_spawnSlush({isLocal:t,ownerName:e,fromId:i,x:n,y:r,z:a}){const o=new Yt,c=new Q(this._slushGeo,t?this._slushLocalMat:this._slushRemoteMat),l=new Q(this._slushRingGeo,t?this._slushLocalRingMat:this._slushRemoteRingMat);l.position.y=.03,o.add(c),o.add(l);const d=this.terrain.getHeight(n,a),h=Math.abs(r-d)<6,u=h?d+.14:r;o.position.set(n,u,a),h&&typeof this.terrain.getNormal=="function"&&(this.terrain.getNormal(n,a,this._tmpNormal),this._tmpQuat.setFromUnitVectors(this._upVec,this._tmpNormal),o.quaternion.copy(this._tmpQuat)),this.scene.add(o),this.hazards.push({mesh:o,ring:l,isLocal:t,ownerName:e||"RIVAL",fromId:i||null,x:n,y:u,z:a,life:Uh,maxLife:Uh})}update(t,e,i,n,r,a){const o=Math.min(.1,Math.max(1e-4,t||.016));this._elapsed+=o,this.hazardCooldown>0&&(this.hazardCooldown=Math.max(0,this.hazardCooldown-o)),this.snowballHitCooldown>0&&(this.snowballHitCooldown=Math.max(0,this.snowballHitCooldown-o));const c=a||{},l=Array.isArray(i)?i:[],d=!!(e&&e.pos),h=d?e.pos.x:0,u=d?e.pos.y:0,f=d?e.pos.z:0,p=d&&!e.crashed;for(let M=0;M<this.boxes.length;M++){const v=this.boxes[M];if(!v.active){v.respawnTimer-=o,v.respawnTimer<=0&&(v.active=!0,v.respawnTimer=0,v.mesh.visible=!0);continue}const x=Math.sin(this._elapsed*2.8+v.phase)*.42;v.y=v.baseY+x,v.mesh.position.y=v.y,v.cube.rotation.y+=o*1.45,v.cube.rotation.x=Math.sin(this._elapsed*1.9+v.phase)*.24;const w=.94+Math.sin(this._elapsed*3.6+v.phase)*.1;if(v.halo.scale.set(w,1,w),p){const b=h-v.x,T=u-v.y,C=f-v.z;if(b*b+T*T+C*C<qx&&(v.active=!1,v.respawnTimer=Zx,v.mesh.visible=!1,!this.heldItem)){const S=this._rollItem(n,r);this.heldItem=S,c.onPickup&&c.onPickup({...S})}}}if(this.shieldTimer>0)if(this.shieldTimer=Math.max(0,this.shieldTimer-o),this.shieldTimer<=0||!d)this.shieldMesh.visible=!1;else{this.shieldMesh.visible=!0,this.shieldMesh.position.set(h,u,f),this._shieldShell.rotation.y+=o*.9,this._shieldWire.rotation.y-=o*1.25,this._shieldWire.rotation.x+=o*.45;const M=this.shieldTimer<2?Math.sin(this._elapsed*18)*.08:0,v=1+Math.sin(this._elapsed*4.5)*.035+M;this.shieldMesh.scale.set(v,v,v)}else this.shieldMesh.visible&&(this.shieldMesh.visible=!1);let _=!1,g=0;if(p&&l.length>0&&(e.speed===void 0||e.speed>8))for(let M=0;M<l.length;M++){const v=l[M];if(!v||!Number.isFinite(v.z))continue;const x=f-v.z;if(x<tM||x>eM)continue;const w=Math.abs(v.x-h);if(w>Fh||Math.abs(v.y-u)>iM)continue;const b=1-w/Fh;b>g&&(g=b),_=!0}if(_){this.draftCharge=Math.min(1,this.draftCharge+o*(.52+.48*g));const M=Math.max(.25,this.draftCharge*(.7+.3*g));this._lastDrafting=!0,c.onDrafting&&c.onDrafting(!0,M)}else this.draftCharge=Math.max(0,this.draftCharge-o*.9),this._lastDrafting&&(this._lastDrafting=!1,c.onDrafting&&c.onDrafting(!1,0));const m=this.terrain.map&&this.terrain.map.slopeGrade||.215;for(let M=this.projectiles.length-1;M>=0;M--){const v=this.projectiles[M];if(v.life-=o,v.life<=0){this._removeObjectClean(v.mesh),this.projectiles.splice(M,1);continue}if(v.isLocal&&l.length>0){let b=null,T=ss*ss;for(let C=0;C<l.length;C++){const S=l[C];if(!S||v.hitIds.has(S.id))continue;const y=v.pos.z-S.z;if(y<0||y>ss)continue;const E=S.x-v.pos.x;if(Math.abs(E)>28)continue;const A=E*E+y*y;A<T&&(T=A,b=S)}if(b){const C=b.x-v.pos.x,S=b.y-v.pos.y,y=b.z-v.pos.z,E=Math.hypot(C,S,y)||1,A=Math.min(1,o*4.2);v.vel.x+=(C/E*Mi-v.vel.x)*A,v.vel.y+=(S/E*Mi-v.vel.y)*A,v.vel.z+=(y/E*Mi-v.vel.z)*A;const L=v.vel.length()||1;v.vel.multiplyScalar(Mi/L)}}v.pos.addScaledVector(v.vel,o);const x=this.terrain.getHeight(v.pos.x,v.pos.z);if(v.pos.y<x+1.05&&v.pos.y>x-24){v.pos.y=x+1.05;const b=v.vel.z*m;v.vel.y<b&&(v.vel.y=b)}v.mesh.position.copy(v.pos),v.core.rotation.x+=o*8,v.core.rotation.y+=o*5;let w=!1;if(v.isLocal)for(let b=0;b<l.length;b++){const T=l[b];if(!T||v.hitIds.has(T.id))continue;const C=T.x-v.pos.x,S=T.y-v.pos.y,y=T.z-v.pos.z;if(C*C+S*S+y*y<Nh){v.hitIds.add(T.id),c.onHitTarget&&c.onHitTarget(T.id,"snowball"),this._removeObjectClean(v.mesh),this.projectiles.splice(M,1),w=!0;break}}else if(p&&this.snowballHitCooldown<=0){const b=h-v.pos.x,T=u-v.pos.y,C=f-v.pos.z;b*b+T*T+C*C<Nh&&(this.snowballHitCooldown=.5,this._removeObjectClean(v.mesh),this.projectiles.splice(M,1),w=!0,this.shieldTimer>0?(this.breakShield(),c.onShieldBreak&&c.onShieldBreak()):c.onHitHazard&&c.onHitHazard("snowball",v.ownerName))}}for(let M=this.hazards.length-1;M>=0;M--){const v=this.hazards[M];if(v.life-=o,v.life<=0){this._removeObjectClean(v.mesh),this.hazards.splice(M,1);continue}const x=v.maxLife-v.life;let w=1;x<.22?w=Math.max(.1,x/.22):v.life<2.5&&(w=Math.max(.05,v.life/2.5)),v.mesh.scale.set(w,1,w);const b=1+Math.sin(this._elapsed*4.2+M)*.04;if(v.ring.scale.set(b,1,b),!v.isLocal&&p&&this.hazardCooldown<=0){const T=h-v.x,C=f-v.z,S=Math.abs(u-v.y);T*T+C*C<Fs*Fs&&S<3.4&&(this.hazardCooldown=Qx,this.shieldTimer>0?(this.breakShield(),c.onShieldBreak&&c.onShieldBreak()):c.onHitHazard&&c.onHitHazard("slush",v.ownerName))}}}useHeldItem(t,e,i){if(!this.heldItem||!t||!t.pos||t.crashed)return null;const n=i||{},r={...this.heldItem};switch(this.heldItem.id){case"turbo":return this.heldItem=null,n.onUse&&n.onUse(r),{type:"turbo",duration:2.2,strength:17};case"triple_turbo":{const a=(this.heldItem.charges||1)-1;return a<=0?this.heldItem=null:this.heldItem.charges=a,n.onUse&&n.onUse(r),{type:"turbo",duration:1.6,strength:14}}case"shield":return this.heldItem=null,this.shieldTimer=Oh,this.shieldMesh.visible=!0,this.shieldMesh.position.copy(t.pos),n.onUse&&n.onUse(r),{type:"shield",duration:Oh};case"snowball":{this.heldItem=null;const a=this.terrain.map&&this.terrain.map.slopeGrade||.215,o=Number.isFinite(t.yaw)?t.yaw:0;let c=-Math.sin(o),l=-Math.cos(o);if(l>-.25)c=0,l=-1;else{const v=Math.hypot(c,l)||1;c/=v,l/=v}const d=t.pos.x+c*2.2,h=t.pos.y+.55,u=t.pos.z+l*2.2;let f=c*Mi,p=l*Mi,_=p*a;const g=Array.isArray(e)?e:[];let m=null,M=ss*ss;for(let v=0;v<g.length;v++){const x=g[v];if(!x)continue;const w=u-x.z;if(w<2||w>ss)continue;const b=x.x-d;if(Math.abs(b)>26)continue;const T=b*b+w*w;T<M&&(M=T,m=x)}if(m){const v=m.x-d,x=m.y-h,w=m.z-u,b=Math.hypot(v,x,w)||1;f=v/b*Mi,_=x/b*Mi,p=w/b*Mi}return this._spawnSnowball({isLocal:!0,ownerName:"YOU",fromId:"self",x:d,y:h,z:u,vx:f,vy:_,vz:p}),n.onThrow&&n.onThrow({kind:"snowball",x:d,y:h,z:u,vx:f,vy:_,vz:p}),n.onUse&&n.onUse(r),{type:"snowball",x:d,y:h,z:u,vx:f,vy:_,vz:p}}case"slush":{this.heldItem=null;const a=Number.isFinite(t.yaw)?t.yaw:0,o=-Math.sin(a),c=-Math.cos(a),l=t.pos.x-o*4.2,d=t.pos.z-c*4.2,h=this.terrain.getHeight(l,d),u=t.pos.y-h>18?t.pos.y-.8:h+.14;return this._spawnSlush({isLocal:!0,ownerName:"YOU",fromId:"self",x:l,y:u,z:d}),n.onThrow&&n.onThrow({kind:"slush",x:l,y:u,z:d}),n.onUse&&n.onUse(r),{type:"slush",x:l,y:u,z:d}}default:return null}}spawnRemoteItemEvent(t,e,i){if(!(!i||!i.kind)){if(i.kind==="snowball"){const n=Number.isFinite(i.x)?i.x:0,r=Number.isFinite(i.y)?i.y:0,a=Number.isFinite(i.z)?i.z:0,o=Number.isFinite(i.vx)?i.vx:0,c=Number.isFinite(i.vy)?i.vy:-18,l=Number.isFinite(i.vz)?i.vz:-Mi;this._spawnSnowball({isLocal:!1,ownerName:e,fromId:t,x:n,y:r,z:a,vx:o,vy:c,vz:l})}else if(i.kind==="slush"){const n=Number.isFinite(i.x)?i.x:0,r=Number.isFinite(i.y)?i.y:0,a=Number.isFinite(i.z)?i.z:0;this._spawnSlush({isLocal:!1,ownerName:e,fromId:t,x:n,y:r,z:a})}}}breakShield(){return this.shieldTimer>0?(this.shieldTimer=0,this.shieldMesh.visible=!1,!0):!1}getHeldItem(){return this.heldItem?{...this.heldItem}:null}getDraftCharge(){return this.draftCharge}isShielded(){return this.shieldTimer>0}}const wu="alpine_surf_graphics_v1",zh="alpine_surf_mp_name_v1",Bh="alpine_surf_mp_color_v1",Gh=["#38e8ff","#ff4fd8","#ffbe3b","#4dffb8","#ff6b4a","#a78bfa"],Hh={"TIMBERLINE GLADES":{top:1461908,mid:7125229,horizon:16769202,bg:8175081,fog:11195375,fogMul:1,hemiSky:15135999,hemiGround:6059409,hemiInt:.96,sun:16772048,sunInt:1.95,sunDir:[.46,.36,-.81],aurora:!1},"TERRAIN PARK":{top:1005240,mid:5813749,horizon:15136255,bg:6733045,fog:12444410,fogMul:.88,hemiSky:15792639,hemiGround:6192542,hemiInt:1.05,sun:16775920,sunInt:2.1,sunDir:[.34,.62,-.71],aurora:!1},"BOULDER RUN":{top:2503272,mid:12411492,horizon:16762493,bg:12087406,fog:14720386,fogMul:1.02,hemiSky:16767164,hemiGround:5849682,hemiInt:.94,sun:16757606,sunInt:2.05,sunDir:[.58,.24,-.78],aurora:!1},"POWDER BOWL":{top:1726105,mid:8571378,horizon:15399167,bg:9490677,fog:12773114,fogMul:.94,hemiSky:15137023,hemiGround:6195627,hemiInt:1.06,sun:15923967,sunInt:1.92,sunDir:[-.36,.52,-.77],aurora:!1},"CHUTE SLALOM":{top:794954,mid:2247813,horizon:8037583,bg:2444157,fog:4550300,fogMul:1.12,hemiSky:10405631,hemiGround:2572126,hemiInt:.88,sun:13362175,sunInt:1.48,sunDir:[-.48,.28,-.83],aurora:!1},"CLOUD CHASM":{top:1860536,mid:7718903,horizon:16774628,bg:9097463,fog:13232378,fogMul:.78,hemiSky:16120831,hemiGround:9418966,hemiInt:1.1,sun:16774880,sunInt:2.08,sunDir:[.28,.48,-.83],aurora:!1},"NEON VOID":{top:591652,mid:2495570,horizon:10891147,bg:1773371,fog:3545438,fogMul:1,hemiSky:9224959,hemiGround:4856417,hemiInt:.92,sun:16747744,sunInt:1.55,sunDir:[.22,.26,-.94],aurora:!1},"LAVA RIFT":{top:2034456,mid:8003358,horizon:16743209,bg:6035996,fog:9515298,fogMul:1.08,hemiSky:16757632,hemiGround:5511186,hemiInt:.96,sun:16749629,sunInt:1.95,sunDir:[.42,.22,-.88],aurora:!1},"AURORA ABYSS":{top:200476,mid:600635,horizon:1797483,bg:533040,fog:998218,fogMul:.98,hemiSky:9437151,hemiGround:1587274,hemiInt:.94,sun:7602132,sunInt:1.48,sunDir:[-.25,.34,-.91],aurora:!0},"HALFPIPE CANYON":{top:1724316,mid:14719594,horizon:16767400,bg:14262908,fog:15251600,fogMul:.96,hemiSky:16770764,hemiGround:7230532,hemiInt:.98,sun:16765082,sunInt:2,sunDir:[.5,.4,-.77],aurora:!1},"RAIL YARD":{top:2375802,mid:8365780,horizon:14674162,bg:9087176,fog:11847384,fogMul:.9,hemiSky:15397114,hemiGround:5925504,hemiInt:1,sun:16774368,sunInt:1.9,sunDir:[.3,.55,-.78],aurora:!1},"GLACIER MOGULS":{top:1007528,mid:7328498,horizon:15138047,bg:8838388,fog:12447480,fogMul:.92,hemiSky:14744575,hemiGround:5936816,hemiInt:1.08,sun:15793407,sunInt:2,sunDir:[-.3,.5,-.81],aurora:!1},"MEGA AIRLINE":{top:675008,mid:5223679,horizon:16777215,bg:6077695,fog:13495039,fogMul:.8,hemiSky:16317695,hemiGround:8037580,hemiInt:1.12,sun:16777215,sunInt:2.3,sunDir:[.2,.75,-.63],aurora:!1},"BIRCH RUN":{top:2775702,mid:14725232,horizon:16769696,bg:13611128,fog:14731416,fogMul:1,hemiSky:16773328,hemiGround:8022600,hemiInt:.98,sun:16767120,sunInt:1.98,sunDir:[.55,.32,-.77],aurora:!1},"NIGHT SLALOM":{top:265252,mid:1192042,horizon:4880568,bg:926800,fog:1850480,fogMul:1.1,hemiSky:10273023,hemiGround:1715276,hemiInt:.86,sun:12113151,sunInt:1.4,sunDir:[-.4,.4,-.82],aurora:!0},"SKY BRIDGE":{top:3829440,mid:16759178,horizon:16770216,bg:15775888,fog:16767144,fogMul:.8,hemiSky:16773336,hemiGround:11569784,hemiInt:1.08,sun:16767114,sunInt:2.1,sunDir:[.3,.42,-.85],aurora:!1},"CRYSTAL CANYON":{top:1707850,mid:5913264,horizon:8052976,bg:3811964,fog:5917336,fogMul:.95,hemiSky:13680895,hemiGround:3811944,hemiInt:.98,sun:15251711,sunInt:1.7,sunDir:[-.3,.45,-.84],aurora:!1},"STORM ABYSS":{top:461338,mid:1976912,horizon:4876952,bg:1317944,fog:2766936,fogMul:1.05,hemiSky:8035544,hemiGround:1712704,hemiInt:.85,sun:9230591,sunInt:1.35,sunDir:[.1,.3,-.95],aurora:!1},"GOLDEN SPIRAL":{top:3809376,mid:12607532,horizon:16758848,bg:12083248,fog:14714944,fogMul:.96,hemiSky:16763024,hemiGround:6961704,hemiInt:.98,sun:16754248,sunInt:2.05,sunDir:[.55,.2,-.81],aurora:!1},"ZERO-G RINGS":{top:131598,mid:1314922,horizon:2779802,bg:526394,fog:1315930,fogMul:1,hemiSky:10529023,hemiGround:1710666,hemiInt:.9,sun:12099839,sunInt:1.5,sunDir:[-.2,.35,-.91],aurora:!0}};function cM(){try{const s=localStorage.getItem(wu);if(s==="classic"||s==="enhanced")return s}catch{}return"enhanced"}class lM{constructor(){var t,e,i,n;this.canvas=document.getElementById("game-canvas"),this.gameState="menu",this.selectedRider="snowboard",this.selectedMap="gauntlet",this.graphicsMode=cM(),this.currentEnvMap=null,this._activeMoodKey=null,this._skyTime=0,this._godRayBaseIntensity=.28,this._volumetricIntensity=.85,this._targetTop=new dt,this._targetMid=new dt,this._targetHorizon=new dt,this._targetBg=new dt,this._targetFog=new dt,this._targetHemiSky=new dt,this._targetHemiGround=new dt,this._targetSun=new dt,this._targetSunDir=new I(.46,.36,-.81).normalize(),this._curSunDir=new I(.46,.36,-.81).normalize(),this._camDesiredPos=new I,this._camDesiredLook=new I,this._subInput={left:!1,right:!1,forward:!1,back:!1,turnLeft:!1,turnRight:!1,jump:!1,jumpPressed:!1,grab:!1,mouseDeltaX:0,mouseDrag:!1,pointerLocked:!1,touchActive:!1,touchX:0,touchY:0,isMobile:!1},this._fpsWindow=new Float32Array(45),this._fpsWindowIdx=0,this._fpsWindowCount=0,this._fpsWindowSum=0,this._govStep=0,this._govLowTime=0,this._govToastShown=!1,this.touch=new ux(this.canvas,r=>{this._applyMobilePerformanceTuning(),this._syncModeButton(r)}),this._initRendererAndScene(),this._initLightingAndSky(),this.volumetrics=new Iv(this.scene),this.volumetrics.setGraphicsMode(this.graphicsMode),this._initPostProcessing(),this.terrain=new Kv(this.scene),this.course=new ox(this.scene,this.terrain),this.physics=new cx(this.terrain,this.course),this.rider=new Od(this.scene),this.particles=new lx(this.scene),this.sound=new hx,this.hud=new dx,this.remoteRiders=new jx(this.scene),this.itemSystem=new oM(this.scene,this.terrain,this.course),this.raceActive=!1,this.raceStartAtMs=0,this.raceFinished=!1,this.raceFinishTimeMs=null,this.raceFinishZ=null,this.raceRespawning=!1,this._raceRespawnTimer=null,this._goBannerUntilMs=0,this._lastFinishRenderMs=0,this._remoteStates=new Map,this._mpPlayers=[],this._mpHostStages=3,this._mpMeta={roomCode:null,isHost:!1,totalStages:3,seed:null,racing:!1},this._mpName=this._loadMpName(),this._mpColor=this._loadMpColor(),this._initMultiplayer(),this.keys=new Set,this.mouseButtons=new Set,this.mouseDeltaX=0,this.jumpQueued=!1,this.pointerLocked=!1,this.camPos=new I(0,12,16),this.camLookAt=new I(0,0,-25),this.camRoll=0,this.menuOrbitAngle=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeDuration=.001,this.camShakeMag=0,this.camShakePhase=0,this._bindPhysicsEvents(),this._bindInputs(),this._bindUI(),(t=this.terrain)!=null&&t.setGraphicsMode&&this.terrain.setGraphicsMode(this.graphicsMode),(e=this.course)!=null&&e.setGraphicsMode&&this.course.setGraphicsMode(this.graphicsMode),(i=this.particles)!=null&&i.setGraphicsMode&&this.particles.setGraphicsMode(this.graphicsMode),(n=this.hud)!=null&&n.setGraphicsMode&&this.hud.setGraphicsMode(this.graphicsMode),this._applyMapTheme(ge[this.selectedMap]),this.hud.setSelectedMap(this.selectedMap),this.course.reset(),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this._checkInviteQueryParam(),this.lastTime=performance.now(),this.accumulator=0,this.fixedDt=1/120,requestAnimationFrame(r=>this._loop(r))}_initRendererAndScene(){this.renderer=new N_({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});const t=this.touch.isMobile?1.25:1.5;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xh,this.renderer.shadowMap.autoUpdate=!0,this.renderer.toneMapping=pc,this.renderer.toneMappingExposure=1.12,this.scene=new Cd,this.scene.background=new dt(8963050),this.scene.fog=new Rc(10408176,.0024),this.camera=new ni(66,window.innerWidth/window.innerHeight,.2,760);const e=()=>{const i=window.innerWidth,n=window.innerHeight,r=this.touch.isMobile?1.25:1.5,a=this.touch.isMobile||this.graphicsMode==="enhanced"?1.25:1.5,o=Math.min(window.devicePixelRatio||1,r),c=Math.min(window.devicePixelRatio||1,a);this.camera.aspect=i/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(o),this.renderer.setSize(i,n),this.composer&&(this.composer.setPixelRatio(c),this.composer.setSize(i,n)),this.gtaoPass&&this.gtaoPass.setSize(Math.max(1,Math.round(i*.45)),Math.max(1,Math.round(n*.45))),this.bloomPass&&this.bloomPass.setSize(i,n)};window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,120))}_initPostProcessing(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile||this.graphicsMode==="enhanced"?1.25:1.5;this.composer=new uv(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),this.composer.setSize(t,e);const n=new fv(this.scene,this.camera);this.composer.addPass(n),this.gtaoPass=null;try{const r=Math.max(1,Math.round(t*.45)),a=Math.max(1,Math.round(e*.45)),o=new pi(this.scene,this.camera,r,a,void 0,{radius:4.5,scale:.45,samples:4},{radius:4,rings:1,samples:8});o.output=pi.OUTPUT.Default,o.blendIntensity=.48,o.enabled=!this.touch.isMobile&&this.graphicsMode==="enhanced",this.composer.addPass(o),o.setSize(r,a),this.gtaoPass=o}catch(r){console.warn("GTAOPass unavailable, continuing without screen-space AO:",r),this.gtaoPass=null}this.bloomPass=new Ms(new gt(t,e),.22,.36,.88),this.composer.addPass(this.bloomPass),this.godRaysPass=Tv(),this.godRaysPass.enabled=!this.touch.isMobile&&this.graphicsMode==="enhanced",this.composer.addPass(this.godRaysPass),this.outputPass=new Mv,this.composer.addPass(this.outputPass)}_resetFpsGovernor(){if(this._fpsWindow.fill(0),this._fpsWindowIdx=0,this._fpsWindowCount=0,this._fpsWindowSum=0,this._govStep=0,this._govLowTime=0,this._govToastShown=!1,this.camera&&this.camera.far!==760&&(this.camera.far=760,this.camera.updateProjectionMatrix()),this.sunLight&&this.sunLight.shadow){const t=this.touch.isMobile?512:1024;this.sunLight.shadow.mapSize.width!==t&&(this.sunLight.shadow.mapSize.set(t,t),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}}_tickFpsGovernor(t){if(this.touch.isMobile||this.graphicsMode!=="enhanced"||this.gameState!=="playing"||this._govStep>=2||t<=1e-4||t>.25)return;const e=this._fpsWindow[this._fpsWindowIdx];if(this._fpsWindow[this._fpsWindowIdx]=t,this._fpsWindowSum+=t-e,this._fpsWindowIdx=(this._fpsWindowIdx+1)%this._fpsWindow.length,this._fpsWindowCount<this._fpsWindow.length){this._fpsWindowCount++;return}const n=1/(this._fpsWindowSum/this._fpsWindowCount);this._govStep===0?n<44?(this._govLowTime+=t,this._govLowTime>=2&&(this._govStep=1,this._govLowTime=0,this.gtaoPass&&(this.gtaoPass.enabled=!1),!this._govToastShown&&this.hud&&(this._govToastShown=!0,this.hud.pushToast("AUTO-TUNED GFX FOR SMOOTH FPS","cyan")))):this._govLowTime=Math.max(0,this._govLowTime-t*.5):this._govStep===1&&(n<38?(this._govLowTime+=t,this._govLowTime>=2.5&&(this._govStep=2,this._govLowTime=0,this.godRaysPass&&(this.godRaysPass.enabled=!1),this.sunLight&&this.sunLight.shadow&&this.sunLight.shadow.mapSize.width>512&&(this.sunLight.shadow.mapSize.set(512,512),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null)),this.camera&&this.camera.far>620&&(this.camera.far=620,this.camera.updateProjectionMatrix()),!this._govToastShown&&this.hud&&(this._govToastShown=!0,this.hud.pushToast("AUTO-TUNED GFX FOR SMOOTH FPS","cyan")))):this._govLowTime=Math.max(0,this._govLowTime-t*.5))}_initLightingAndSky(){const t=new Xi(560,32,20),e=new de({side:ze,depthWrite:!1,uniforms:{topColor:{value:new dt(1461388)},midColor:{value:new dt(8045035)},horizonColor:{value:new dt(16769474)},uSunDir:{value:this._curSunDir.clone()},uSunColor:{value:new dt(16773596)},uEnhanced:{value:this.graphicsMode==="enhanced"?1:0},uTime:{value:0}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = position;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uEnhanced;
        uniform float uTime;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbmClouds(vec2 p) {
          float v = 0.0;
          float amp = 0.52;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += amp * noise2(p);
            p = rot * p * 2.06 + vec2(17.1, 31.7);
            amp *= 0.48;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = dir.y;
          vec3 classicCol = mix(horizonColor, midColor, smoothstep(-0.08, 0.28, h));
          classicCol = mix(classicCol, topColor, smoothstep(0.24, 0.85, h));

          if (uEnhanced < 0.01) {
            gl_FragColor = vec4(classicCol, 1.0);
            return;
          }

          vec3 col = classicCol;

          // Richer alpine horizon Mie scatter band
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0001);
          float horizonBand = exp(-abs(h - 0.02) * 7.5);
          col = mix(col, mix(horizonColor, uSunColor, 0.35), horizonBand * 0.26);
          col += uSunColor * horizonBand * pow(sunDot, 3.0) * 0.28;

          // Subtle wispy high-altitude cloud strata drifting gently overhead
          if (h > 0.02) {
            vec2 cloudUv = dir.xz / (h + 0.16) * 1.15;
            cloudUv += vec2(uTime * 0.011, -uTime * 0.006);
            float n = fbmClouds(cloudUv);
            float wispy = smoothstep(0.49, 0.82, n);
            float altMask = smoothstep(0.02, 0.19, h) * smoothstep(0.95, 0.32, h);
            float sunRim = pow(sunDot, 6.0) * 0.45;
            vec3 cloudCol = mix(mix(midColor, vec3(0.96, 0.98, 1.0), 0.72), uSunColor, 0.28 + sunRim);
            col = mix(col, cloudCol, wispy * altMask * 0.36);
          }

          // Crisp glowing sun disc + warm atmospheric corona halo
          float corona = pow(sunDot, 9.0) * 0.28 + pow(sunDot, 52.0) * 0.48;
          float disc = smoothstep(0.9968, 0.9987, sunDot);
          col += uSunColor * corona * smoothstep(-0.08, 0.08, h);
          col += (uSunColor * 1.35 + vec3(0.28)) * disc * smoothstep(-0.03, 0.05, h);

          gl_FragColor = vec4(mix(classicCol, col, uEnhanced), 1.0);
        }
      `});this.skyMat=e,this.skyDome=new Q(t,e),this.scene.add(this.skyDome),this._initAurora(),this.hemiLight=new nv(14414079,6061219,.95),this.scene.add(this.hemiLight),this.sunLight=new av(16773596,1.85),this.sunLight.castShadow=!0;const i=this.touch.isMobile?512:1024;this.sunLight.shadow.mapSize.width=i,this.sunLight.shadow.mapSize.height=i,this.sunLight.shadow.camera.near=15,this.sunLight.shadow.camera.far=185;const n=58;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}_initAurora(){const t=new Wi(520,90,32,4);this.auroraMat=new de({transparent:!0,depthWrite:!1,side:xe,blending:fs,uniforms:{uTime:{value:0}},vertexShader:`
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.z += sin(p.x * 0.02 + uTime * 0.9) * 26.0;
          p.y += cos(p.x * 0.015 + uTime * 0.6) * 10.0;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float vertFade = sin(vUv.y * 3.14159);
          float horizFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
          float bands = 0.55 + 0.45 * sin(vUv.x * 26.0 + uTime * 1.4 + sin(vUv.y * 5.0));
          vec3 col = mix(vec3(0.12, 0.95, 0.65), vec3(0.22, 0.58, 1.0), vUv.y);
          float alpha = vertFade * horizFade * bands * 0.42;
          gl_FragColor = vec4(col, alpha);
        }
      `}),this.auroraMesh=new Q(t,this.auroraMat),this.auroraMesh.visible=!1,this.scene.add(this.auroraMesh)}_updateSkyEnvMap(t){const e=this.currentEnvMap;if(this.graphicsMode!=="enhanced"){this.scene.environment=null,this.currentEnvMap=null,e&&typeof e.dispose=="function"&&e.dispose();return}const i=Bv(this.renderer,{top:t.top,mid:t.mid,horizon:t.horizon,sun:t.sun});this.scene.environment=i,this.currentEnvMap=i,e&&e!==i&&typeof e.dispose=="function"&&e.dispose()}_applyLightingAndEnv(t){const e=t.sky,i=t.lights;this._activeMoodKey=null,this.scene.background.setHex(e.bg),this.scene.fog.color.setHex(e.fog),this.scene.fog.density=e.fogDensity,this.skyMat&&(this.skyMat.uniforms.topColor.value.setHex(e.top),this.skyMat.uniforms.midColor.value.setHex(e.mid),this.skyMat.uniforms.horizonColor.value.setHex(e.horizon),this.skyMat.uniforms.uSunColor.value.setHex(i.sun),this._curSunDir.set(.46,.36,-.81).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.setHex(i.hemiSky),this.hemiLight.groundColor.setHex(i.hemiGround),this.hemiLight.intensity=i.hemiInt),this.sunLight&&(this.sunLight.color.setHex(i.sun),this.sunLight.intensity=i.sunInt),this.auroraMesh&&(this.auroraMesh.visible=!!t.aurora),this._updateSkyEnvMap({top:e.top,mid:e.mid,horizon:e.horizon,sun:i.sun});const{volInt:n,rayInt:r}=this._getVolumetricMoodIntensity(this._activeMoodKey);this._volumetricIntensity=n,this._godRayBaseIntensity=r,this.volumetrics&&this.volumetrics.setMood({sunDir:this._curSunDir,sunColor:this.sunLight.color,fogColor:this.scene.fog.color,intensity:this._volumetricIntensity})}_getVolumetricMoodIntensity(t){return t==="TIMBERLINE GLADES"||t==="CLOUD CHASM"||t==="SKY BRIDGE"||t==="BOULDER RUN"||t==="GOLDEN SPIRAL"||t==="BIRCH RUN"||t==="HALFPIPE CANYON"?{volInt:1.08,rayInt:.34}:t==="NIGHT SLALOM"||t==="AURORA ABYSS"||t==="LAVA RIFT"||t==="STORM ABYSS"||t==="ZERO-G RINGS"||t==="NEON VOID"?{volInt:.44,rayInt:.14}:{volInt:.8,rayInt:.25}}_getCurrentMoodPalette(){var r,a;const t=ge[this.selectedMap]||ge.gauntlet;if(this.graphicsMode!=="enhanced"||t.mode!=="staged")return{key:null,mood:null,fogMul:1};const e=this.course?this.course.getChunkAtZ(this.physics.pos.z):null;let i="TIMBERLINE GLADES";if(e)i=e.kind==="surf"?e.surfTheme:e.downhillTheme;else if((r=this.course)!=null&&r.chunkLock){const o=this.course.chunkLock,c=o.kind==="surf"?fi.surf:fi.downhill;i=((a=c[o.themeIdx%c.length])==null?void 0:a.name)||i}const n=Hh[i]||Hh["TIMBERLINE GLADES"];return{key:i,mood:n,fogMul:n.fogMul||1}}_updateStageLighting(t,e=!1){const{key:i,mood:n,fogMul:r}=this._getCurrentMoodPalette();if(!n)return r;const a=e?1:1-Math.exp(-1.15*t);this._targetTop.setHex(n.top),this._targetMid.setHex(n.mid),this._targetHorizon.setHex(n.horizon),this._targetBg.setHex(n.bg),this._targetFog.setHex(n.fog),this._targetHemiSky.setHex(n.hemiSky),this._targetHemiGround.setHex(n.hemiGround),this._targetSun.setHex(n.sun),this._targetSunDir.set(n.sunDir[0],n.sunDir[1],n.sunDir[2]).normalize(),this.scene.background.lerp(this._targetBg,a),this.scene.fog.color.lerp(this._targetFog,a),this.skyMat&&(this.skyMat.uniforms.topColor.value.lerp(this._targetTop,a),this.skyMat.uniforms.midColor.value.lerp(this._targetMid,a),this.skyMat.uniforms.horizonColor.value.lerp(this._targetHorizon,a),this.skyMat.uniforms.uSunColor.value.lerp(this._targetSun,a),this._curSunDir.lerp(this._targetSunDir,a).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.lerp(this._targetHemiSky,a),this.hemiLight.groundColor.lerp(this._targetHemiGround,a),this.hemiLight.intensity+=(n.hemiInt-this.hemiLight.intensity)*a),this.sunLight&&(this.sunLight.color.lerp(this._targetSun,a),this.sunLight.intensity+=(n.sunInt-this.sunLight.intensity)*a),this.auroraMesh&&(this.auroraMesh.visible=!!n.aurora),i!==this._activeMoodKey&&(this._activeMoodKey=i,this._updateSkyEnvMap({top:n.top,mid:n.mid,horizon:n.horizon,sun:n.sun}));const{volInt:o,rayInt:c}=this._getVolumetricMoodIntensity(i);return this._volumetricIntensity+=(o-this._volumetricIntensity)*a,this._godRayBaseIntensity+=(c-this._godRayBaseIntensity)*a,this.volumetrics&&this.volumetrics.setMood({sunDir:this._curSunDir,sunColor:this.sunLight.color,fogColor:this.scene.fog.color,intensity:this._volumetricIntensity}),r}_applyMapTheme(t){this._applyLightingAndEnv(t),this.terrain.setMap(t),this.course.setMap(t),this.particles.setMapTheme(t),this.graphicsMode==="enhanced"&&t.mode==="staged"&&this._updateStageLighting(1,!0)}setGraphicsMode(t,e=!0){const i=t==="classic"?"classic":"enhanced",n=i==="enhanced";if(this.graphicsMode=i,e)try{localStorage.setItem(wu,i)}catch{}this.skyMat&&(this.skyMat.uniforms.uEnhanced.value=n?1:0),this.terrain&&typeof this.terrain.setGraphicsMode=="function"&&this.terrain.setGraphicsMode(i),this.course&&typeof this.course.setGraphicsMode=="function"&&this.course.setGraphicsMode(i),this.particles&&typeof this.particles.setGraphicsMode=="function"&&this.particles.setGraphicsMode(i),this.hud&&typeof this.hud.setGraphicsMode=="function"&&this.hud.setGraphicsMode(i),this.volumetrics&&typeof this.volumetrics.setGraphicsMode=="function"&&this.volumetrics.setGraphicsMode(i);const r=!this.touch.isMobile&&n;n&&this._resetFpsGovernor();const a=this.touch.isMobile||n?1.25:1.5,o=Math.min(window.devicePixelRatio||1,a);this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(window.innerWidth,window.innerHeight)),this.gtaoPass&&(this.gtaoPass.setSize(Math.max(1,Math.round(window.innerWidth*.45)),Math.max(1,Math.round(window.innerHeight*.45))),this.gtaoPass.enabled=r),this.godRaysPass&&(this.godRaysPass.enabled=r),n||(this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0);const c=ge[this.selectedMap]||ge.gauntlet;this._applyLightingAndEnv(c),n&&c.mode==="staged"&&this._updateStageLighting(1,!0),this.gameState==="menu"&&this.terrain&&this.course&&this.physics&&(this.terrain.update(0),this.course.update(0,0),this.rider.update(this.physics,.016),this.particles.update(this.physics,.016))}_triggerCameraDip(t){this.graphicsMode==="enhanced"&&(this.camImpactVel=Math.max(this.camImpactVel,t*5.2))}_triggerCameraShake(t,e){this.graphicsMode==="enhanced"&&(this.camShakeMag=Math.max(this.camShakeMag,t),this.camShakeDuration=Math.max(e,.01),this.camShakeTime=Math.max(this.camShakeTime,e))}_bindPhysicsEvents(){this.physics.onEvent=(t,e)=>{if(t==="jump")this.sound.playJump(),this.particles.burst(this.physics.pos,14,16777215,7);else if(t==="surf_catch"){this.sound.playSurfCatch(e.chain),this.particles.burst(this.physics.pos,22,3729663,11);const i=e.chain>1?`SURF CHAIN x${e.chain}!`:"CLEAN SURF CATCH!";this.hud.pushToast(`${i} +${e.points}`,"cyan")}else if(t==="surf_launch")this.particles.burst(this.physics.pos,18,6484735,10);else if(t==="ring"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,32,16764736,14),this._triggerCameraShake(.13,.18);const i=this.rider.triggerRingTrick();this.hud.pushToast(`${i}! +${e.points}`,"gold")}else if(t==="rail_start")this.sound.playRailLock(e.type),this._triggerCameraShake(.11,.14),this.particles.burst(this.physics.pos,16,e.type==="log"?14264179:16760379,9);else if(t==="rail_end")this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,e.type==="log"?14264179:16760379,10),this.hud.pushToast(`${e.label}! +${e.points.toLocaleString()}`,"gold");else if(t==="rail_pop_bonus")if(e.tier==="perfect"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,34,5111736,15);const i=this.rider.triggerRingTrick();this.hud.pushToast(`★ PERFECT POP · ${i}! +${e.points.toLocaleString()}`,"mint")}else this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,3729663,11),this.hud.pushToast(`GOOD POP! +${e.points.toLocaleString()}`,"cyan");else if(t==="trail_gate"){this.sound.playTrailGate(e.streak),this.particles.burst(this.physics.pos,16,5111736,9);const i=e.streak>=3?`TRAIL STREAK x${e.streak}!`:`ON TRAIL x${e.streak}`;this.hud.pushToast(`${i} +${e.points}`,"mint")}else if(t==="stage_transition")if(this.sound.playTrickBanked(2),e.zone==="surf"){const i=e.surfTheme==="LAVA RIFT"?"🔥":e.surfTheme==="NEON VOID"?"⚡":e.surfTheme==="AURORA ABYSS"?"🌌":e.surfTheme==="SKY BRIDGE"?"🌉":e.surfTheme==="CRYSTAL CANYON"?"💎":e.surfTheme==="STORM ABYSS"?"⛈️":e.surfTheme==="GOLDEN SPIRAL"?"🌀":e.surfTheme==="ZERO-G RINGS"?"🪐":"☁️",n=e.surfTheme==="LAVA RIFT"?16734751:e.surfTheme==="NEON VOID"?16732120:e.surfTheme==="AURORA ABYSS"?5111736:3729663;this.particles.burst(this.physics.pos,36,n,15),this.hud.pushToast(`${i} STAGE ${e.stageNum} · ${e.surfTheme||"PURE SURF"}! +${e.bonus}`,e.surfTheme==="LAVA RIFT"?"coral":e.surfTheme==="AURORA ABYSS"?"mint":"cyan")}else{const i=e.downhillTheme||"DOWNHILL",n=i==="TERRAIN PARK"?"🏂":i==="BOULDER RUN"?"🪨":i==="POWDER BOWL"?"🏔️":i==="CHUTE SLALOM"?"❄️":i==="HALFPIPE CANYON"?"🛹":i==="RAIL YARD"?"🛠️":i==="GLACIER MOGULS"?"🧊":i==="MEGA AIRLINE"?"🚀":i==="BIRCH RUN"?"🍂":i==="NIGHT SLALOM"?"🌙":"🌲";this.particles.burst(this.physics.pos,36,16760379,15),this.hud.pushToast(`${n} STAGE ${e.stageNum} · ${i}! +${e.bonus}`,"gold")}else if(t==="zone_level_up")this.sound.playTrickBanked(1.8),this.particles.burst(this.physics.pos,26,16760379,13),this.hud.pushToast(`⚡ ZONE LV.${e.level} · PACE UP! +${e.bonus}`,"gold");else if(t==="trick_pop")this.sound.playTrickPop();else if(t==="trick_banked"){this.sound.playTrickBanked(e.multiplier),this.particles.burst(this.physics.pos,24,5111736,10),this._triggerCameraDip(.46);const i=e.labels.slice(0,2).join(" + ");this.hud.pushToast(`${i||"STYLISH LANDING"} +${e.points.toLocaleString()}`,"mint")}else if(t==="shield_break")this.itemSystem&&this.itemSystem.breakShield(),this.physics.setShielded(!1),this.sound.playCrash(),this.particles.burst(this.physics.pos,32,3729663,14),this.particles.burst(this.physics.pos,16,16777215,10),this._triggerCameraShake(.14,.2),this.hud.pushToast("ICE SHIELD SHATTERED!","cyan");else if(t==="spinout")this.sound.playJump(),this.particles.burst(this.physics.pos,22,16777215,10);else if(t==="land_soft")this.particles.burst(this.physics.pos,14,15661311,7),this._triggerCameraDip(.28);else if(t==="crash"){if(this.sound.playCrash(),this.particles.burst(this.physics.pos,48,16777215,16),this.hud.pushToast(e.reason,"coral"),this.raceActive){!this.raceFinished&&!this.raceRespawning&&(this.raceRespawning=!0,this.hud.setRaceRespawning(!0),clearTimeout(this._raceRespawnTimer),this._raceRespawnTimer=setTimeout(()=>{if(this._raceRespawnTimer=null,!this.raceActive||this.raceFinished)return;const i=this.course.getRaceRespawnPoint(this.physics.pos.z);this.physics.respawnAt(i),this.raceRespawning=!1,this.hud.setRaceRespawning(!1),this.particles.burst(this.physics.pos,22,3729663,10)},1100));return}this._exitPointerLock(),setTimeout(()=>{this.physics.crashed&&this.gameState==="playing"&&(this.gameState="crashed",this.touch.setPlaying(!1),this.hud.showCrashSummary(this.physics))},680)}}}_bindInputs(){window.addEventListener("keydown",t=>{const e=t.target;if(!(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))){if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),t.code==="Tab"&&this.gameState==="playing"&&this.raceActive&&!this.raceFinished&&t.preventDefault(),!this.keys.has(t.code)){if(t.code==="Space"&&this.gameState==="playing"&&(this.jumpQueued=!0),(t.code==="KeyC"||t.code==="Enter"||t.code==="Tab")&&this.gameState==="playing"&&this.raceActive&&!this.raceFinished&&Date.now()>=this.raceStartAtMs&&this._triggerRaceItem(),t.code==="KeyR"&&(this.gameState==="playing"||this.gameState==="crashed"||this.gameState==="paused"))if(this.raceActive){if(!this.raceFinished&&Date.now()>=this.raceStartAtMs){const i=this.course.getRaceRespawnPoint(this.physics.pos.z);this.physics.respawnAt(i),this.raceRespawning=!1,clearTimeout(this._raceRespawnTimer),this.hud.setRaceRespawning(!1),this.particles.burst(this.physics.pos,18,3729663,9)}}else this.startRun();(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="playing"?(t.code==="KeyP"||!this.pointerLocked)&&this.pauseGame():(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="paused"&&this.resumeGame(),t.code==="KeyH"&&this.gameState==="playing"&&this.hud.toggleControlsHint()}this.keys.add(t.code)}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("mousemove",t=>{this.gameState==="playing"&&!this.touch.isMobile&&(this.pointerLocked||this.mouseButtons.has(0))&&(this.mouseDeltaX+=t.movementX||0)}),this.canvas.addEventListener("mousedown",t=>{this.touch.isMobile||(this.mouseButtons.add(t.button),this.gameState==="playing"&&!this.pointerLocked&&t.button===0&&this._requestPointerLock())}),window.addEventListener("mouseup",t=>{this.mouseButtons.delete(t.button)}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.hud.setPointerLocked(this.pointerLocked)})}_bindUI(){const t=c=>{var l;this.selectedRider=c,this.hud.setSelectedRider(c),this.rider.setRiderType(c),this.physics.setProfile(c),(l=this.mp)!=null&&l.inRoom&&this.mp.setLocalProfile({name:this._mpName,rider:this.selectedRider,color:this._mpColor})},e=c=>{var l;ge[c]&&(this.selectedMap=c,this._applyMapTheme(ge[c]),this.hud.setSelectedMap(c),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((l=ge[this.selectedMap])==null?void 0:l.mode)==="staged"&&this._updateStageLighting(1,!0))};document.querySelectorAll(".map-card").forEach(c=>{c.addEventListener("click",()=>e(c.dataset.map))}),this._bindAdvancedChunkSelector(),document.getElementById("btn-rider-snowboard").addEventListener("click",()=>t("snowboard")),document.getElementById("btn-rider-skier").addEventListener("click",()=>t("skier")),document.getElementById("btn-play").addEventListener("click",()=>{this.sound.init(),this.startRun(!0)});const i=document.getElementById("btn-graphics-toggle");i&&i.addEventListener("click",()=>{const c=this.graphicsMode==="enhanced"?"classic":"enhanced";this.setGraphicsMode(c,!0)}),document.getElementById("btn-sound-toggle").addEventListener("click",()=>{this.sound.init();const c=!this.sound.enabled;this.sound.setEnabled(c),this.hud.setSoundButton(c)}),document.getElementById("btn-resume").addEventListener("click",()=>this.resumeGame()),document.getElementById("btn-pause-restart").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-pause-menu").addEventListener("click",()=>this.returnToMenu()),document.getElementById("btn-retry").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-crash-menu").addEventListener("click",()=>this.returnToMenu());const n=document.getElementById("btn-mode-toggle");n&&(this._syncModeButton(this.touch.isMobile),n.addEventListener("click",()=>{this.touch.setMobileMode(!this.touch.isMobile)}));const r=document.getElementById("btn-mobile-pause");r&&r.addEventListener("click",()=>this.pauseGame());const a=document.getElementById("btn-mobile-restart");a&&a.addEventListener("click",()=>{this.raceActive?!this.raceFinished&&Date.now()>=this.raceStartAtMs&&(this.physics.respawnAt(this.course.getRaceRespawnPoint(this.physics.pos.z)),this.raceRespawning=!1,clearTimeout(this._raceRespawnTimer),this.hud.setRaceRespawning(!1)):this.startRun(!1)});const o=document.getElementById("race-item-slot");if(o){const c=l=>l.stopPropagation();o.addEventListener("pointerdown",c),o.addEventListener("touchstart",c,{passive:!0}),o.addEventListener("click",l=>{l.stopPropagation(),this.sound.init(),this._triggerRaceItem()})}this._bindMultiplayerUI()}_loadMpName(){try{const t=(localStorage.getItem(zh)||"").trim();if(t)return t.slice(0,16)}catch{}return`RIDER${Math.floor(10+Math.random()*89)}`}_loadMpColor(){try{const t=localStorage.getItem(Bh);if(t&&Gh.includes(t))return t}catch{}return Gh[0]}_initMultiplayer(){this.mp=new Wx({onStatus:(t,e)=>{this.hud.setMpStatus(t,e)},onLobbyUpdate:(t,e)=>{this._mpPlayers=Array.isArray(t)?t:[],e&&(this._mpMeta={...this._mpMeta,...e});for(const i of this._mpPlayers){const n=this._remoteStates.get(i.id)||{};this._remoteStates.set(i.id,{...n,name:i.name,rider:i.rider,color:i.color,progress:i.finished?1:Math.max(n.progress||0,i.progress||0),distance:Math.max(n.distance||0,i.distance||0),finished:!!(n.finished||i.finished),finishTimeMs:i.finishTimeMs??n.finishTimeMs??null})}if(this.remoteRiders.syncPlayers(this._mpPlayers,this.mp.selfId),this.hud.renderMpLobby({inRoom:this.mp.inRoom,roomCode:this.mp.roomCode,isHost:this.mp.isHost,totalStages:this.mp.totalStages||this._mpMeta.totalStages||this._mpHostStages,players:this._mpPlayers,selfId:this.mp.selfId}),this.raceActive){const i=this._computeRaceRankings();this.hud.updateRaceProgress(i,this.mp.selfId),this.raceFinished&&this.hud.renderMpFinish({rankings:i,selfId:this.mp.selfId,isHost:this.mp.isHost})}},onRaceStart:t=>{this._startMultiplayerRace(t)},onRemoteState:(t,e)=>{if(!e||t===this.mp.selfId)return;const i=this._remoteStates.get(t)||{};this._remoteStates.set(t,{...i,...e,finished:!!(i.finished||e.finished),finishTimeMs:e.finished?e.finishTimeMs??i.finishTimeMs:i.finishTimeMs}),this.remoteRiders.updateRemoteState(t,e)},onPlayerFinished:(t,e)=>{const i=this._remoteStates.get(t)||{};if(this._remoteStates.set(t,{...i,name:(e==null?void 0:e.name)||i.name||"RIDER",color:(e==null?void 0:e.color)||i.color||"#38e8ff",finished:!0,progress:1,finishTimeMs:(e==null?void 0:e.finishTimeMs)??i.finishTimeMs??0}),t!==this.mp.selfId&&this.hud.pushToast(`🏁 ${(e==null?void 0:e.name)||"RACER"} FINISHED · ${this.hud.formatRaceTime((e==null?void 0:e.finishTimeMs)||0)}`,"gold"),this.raceActive){const n=this._computeRaceRankings();this.hud.updateRaceProgress(n,this.mp.selfId),this.raceFinished&&this.hud.renderMpFinish({rankings:n,selfId:this.mp.selfId,isHost:this.mp.isHost})}},onItemEvent:(t,e)=>{var n,r;if(!this.raceActive||!this.itemSystem)return;const i=((n=this._remoteStates.get(t))==null?void 0:n.name)||((r=this._mpPlayers.find(a=>a.id===t))==null?void 0:r.name)||"RIVAL";this.itemSystem.spawnRemoteItemEvent(t,i,e)},onItemHit:(t,e)=>{var n,r;if(!this.raceActive||this.raceFinished)return;const i=(e==null?void 0:e.senderName)||((n=this._remoteStates.get(t))==null?void 0:n.name)||((r=this._mpPlayers.find(a=>a.id===t))==null?void 0:r.name)||"RIVAL";if(this.itemSystem&&this.itemSystem.breakShield())this.physics.setShielded(!1),this.sound.playCrash(),this.particles.burst(this.physics.pos,32,3729663,14),this.particles.burst(this.physics.pos,18,16777215,11),this._triggerCameraShake(.14,.2),this.hud.pushToast("SHIELD BLOCKED!","cyan");else{this.physics.applySpinout(.95),this.sound.playCrash(),this.particles.burst(this.physics.pos,28,9170687,13),this._triggerCameraShake(.18,.24);const a=(e==null?void 0:e.kind)==="slush"?"SLUSH":"SNOWBALL";this.hud.pushToast(`HIT BY ${i}'S ${a}!`,"coral")}},onPlayerLeft:(t,e)=>{this._remoteStates.delete(t),this.hud.pushToast(`${e||"A racer"} left the room`,"coral")},onHostLeft:()=>{this.hud.pushToast("Host left the room","coral"),this.hud.setMpStatus("Host disconnected. Room closed.",!0),this._leaveMultiplayerRoom(!0)}})}_bindMultiplayerUI(){const t=document.getElementById("btn-mp-open"),e=document.getElementById("btn-mp-close"),i=document.getElementById("mp-name-input"),n=document.getElementById("mp-color-picker"),r=document.getElementById("mp-host-stages"),a=document.getElementById("mp-room-stages"),o=document.getElementById("mp-code-input"),c=document.getElementById("btn-mp-host"),l=document.getElementById("btn-mp-join"),d=document.getElementById("mp-room-code"),h=document.getElementById("btn-mp-copy-link"),u=document.getElementById("btn-mp-start"),f=document.getElementById("btn-mp-leave"),p=document.getElementById("btn-mp-rematch"),_=document.getElementById("btn-mp-back-lobby"),g=document.getElementById("btn-mp-finish-leave");i&&(i.value=this._mpName,i.addEventListener("input",()=>{var x;const v=i.value.trim().slice(0,16);this._mpName=v||"RIDER";try{localStorage.setItem(zh,this._mpName)}catch{}(x=this.mp)!=null&&x.inRoom&&this.mp.setLocalProfile({name:this._mpName,rider:this.selectedRider,color:this._mpColor})}));const m=()=>{n&&n.querySelectorAll(".mp-swatch").forEach(v=>{v.classList.toggle("active",v.dataset.color===this._mpColor)})};m(),n&&n.addEventListener("click",v=>{var b;const x=v.target.closest(".mp-swatch");if(!x)return;const w=x.dataset.color;if(w){this._mpColor=w,m();try{localStorage.setItem(Bh,w)}catch{}(b=this.mp)!=null&&b.inRoom&&this.mp.setLocalProfile({name:this._mpName,rider:this.selectedRider,color:this._mpColor})}}),r&&r.addEventListener("click",v=>{const x=v.target.closest(".mp-stage-btn");x&&(this._mpHostStages=Number(x.dataset.stages)||3,r.querySelectorAll(".mp-stage-btn").forEach(w=>{w.classList.toggle("active",Number(w.dataset.stages)===this._mpHostStages)}))}),a&&a.addEventListener("click",v=>{var b;const x=v.target.closest(".mp-stage-btn");if(!x||!((b=this.mp)!=null&&b.isHost))return;const w=Number(x.dataset.stages)||3;this._mpHostStages=w,this.mp.setTotalStages(w)}),o&&(o.addEventListener("input",()=>{o.value=o.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4)}),o.addEventListener("keydown",v=>{v.key==="Enter"&&(l==null||l.click())})),t&&t.addEventListener("click",()=>{this.sound.init(),this.openMpLobby()}),e&&e.addEventListener("click",()=>{this.hud.showScreen("menu"),this.gameState="menu"}),c&&c.addEventListener("click",async()=>{this.sound.init(),c.disabled=!0;try{this.hud.setMpStatus("Creating room...",!1),await this.mp.hostRoom({name:this._mpName,rider:this.selectedRider,color:this._mpColor,totalStages:this._mpHostStages}),this.hud.setMpStatus(`Room ${this.mp.roomCode} ready! Share the invite link.`,!1)}catch(v){this.hud.setMpStatus((v==null?void 0:v.message)||"Failed to host room.",!0)}finally{c.disabled=!1}}),l&&l.addEventListener("click",async()=>{this.sound.init();const v=((o==null?void 0:o.value)||"").trim().toUpperCase();if(v.length!==4){this.hud.setMpStatus("Enter a 4-character room code.",!0);return}l.disabled=!0;try{this.hud.setMpStatus(`Joining room ${v}...`,!1),await this.mp.joinRoom(v,{name:this._mpName,rider:this.selectedRider,color:this._mpColor}),this.hud.setMpStatus(`Connected to room ${this.mp.roomCode}!`,!1)}catch(x){this.hud.setMpStatus((x==null?void 0:x.message)||"Could not join room.",!0)}finally{l.disabled=!1}});const M=async(v,x)=>{try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(v);else{const w=document.createElement("textarea");w.value=v,document.body.appendChild(w),w.select(),document.execCommand("copy"),w.remove()}this.hud.setMpStatus(x,!1),this.hud.pushToast(x,"cyan")}catch{this.hud.setMpStatus(v,!1)}};d&&d.addEventListener("click",()=>{var v;(v=this.mp)!=null&&v.roomCode&&M(this.mp.roomCode,`Copied code ${this.mp.roomCode}`)}),h&&h.addEventListener("click",()=>{var x;if(!((x=this.mp)!=null&&x.roomCode))return;const v=new URL(window.location.href);v.searchParams.set("room",this.mp.roomCode),M(v.toString(),"Invite link copied!")}),u&&u.addEventListener("click",()=>{var v;(v=this.mp)!=null&&v.isHost&&(this.sound.init(),this.mp.startRace())}),f&&f.addEventListener("click",()=>this._leaveMultiplayerRoom(!1)),p&&p.addEventListener("click",()=>{var v;(v=this.mp)!=null&&v.isHost&&(this.sound.init(),this.mp.startRace())}),_&&_.addEventListener("click",()=>{this._clearRaceState(),this.openMpLobby()}),g&&g.addEventListener("click",()=>this._leaveMultiplayerRoom(!1))}_checkInviteQueryParam(){try{const e=(new URLSearchParams(window.location.search).get("room")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4);if(e.length===4){const i=document.getElementById("mp-code-input");i&&(i.value=e),this.openMpLobby(),this.hud.setMpStatus(`Invite detected for room ${e}. Enter your name and tap JOIN!`,!1)}}catch{}}openMpLobby(){var t,e,i,n,r;this._exitPointerLock(),this.touch.setPlaying(!1),this.gameState="mp_lobby",this.hud.renderMpLobby({inRoom:((t=this.mp)==null?void 0:t.inRoom)||!1,roomCode:((e=this.mp)==null?void 0:e.roomCode)||null,isHost:((i=this.mp)==null?void 0:i.isHost)||!1,totalStages:((n=this.mp)==null?void 0:n.totalStages)||this._mpHostStages,players:this._mpPlayers,selfId:((r=this.mp)==null?void 0:r.selfId)||null}),this.hud.showScreen("mp_lobby")}_clearRaceState(){var t;this.raceActive=!1,this.raceStartAtMs=0,this.raceFinished=!1,this.raceFinishTimeMs=null,this.raceFinishZ=null,this.raceRespawning=!1,this._goBannerUntilMs=0,clearTimeout(this._raceRespawnTimer),this._raceRespawnTimer=null,this._remoteStates.clear(),this.remoteRiders.clear(),this.itemSystem&&this.itemSystem.reset(),(t=this.physics)!=null&&t.setShielded&&this.physics.setShielded(!1),this.course.setRaceConfig(null),this.hud.setRaceHudVisible(!1)}_leaveMultiplayerRoom(t=!1){this._clearRaceState(),this.mp&&this.mp.leave(),this._mpPlayers=[],t?this.openMpLobby():this.returnToMenu()}_startMultiplayerRace({seed:t,totalStages:e,startAtMs:i,players:n}){var r;this.sound.init(),this.keys.clear(),this.mouseDeltaX=0,this.jumpQueued=!1,clearTimeout(this._raceRespawnTimer),this._raceRespawnTimer=null,this.selectedMap="gauntlet",this.course.setChunkLock(null),this._applyMapTheme(ge.gauntlet),this.hud.setSelectedMap("gauntlet"),this.course.setRaceConfig({totalStages:Number(e)||3,seed:t}),this.terrain.reset(),this.course.reset(),this.particles.reset(),this.itemSystem&&this.itemSystem.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.physics.setShielded(!1),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.raceActive=!0,this.raceStartAtMs=i||Date.now()+3400,this._goBannerUntilMs=this.raceStartAtMs+750,this.raceFinished=!1,this.raceFinishTimeMs=null,this.raceFinishZ=this.course.getFinishZ(),this.raceRespawning=!1,this._remoteStates.clear(),this.itemSystem&&this.itemSystem.spawnBoxesForRace(t,this.raceFinishZ),Array.isArray(n)&&(this._mpPlayers=n),this.remoteRiders.clear(),this.remoteRiders.syncPlayers(this._mpPlayers,this.mp.selfId),this.camPos.set(this.physics.pos.x,this.physics.pos.y+4.8,this.physics.pos.z+11.5),this.camLookAt.set(this.physics.pos.x,this.physics.pos.y+.5,this.physics.pos.z-22),this.camRoll=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((r=ge[this.selectedMap])==null?void 0:r.mode)==="staged"&&this._updateStageLighting(1,!0),this.gameState="playing",this.touch.resetStick(),this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.hud.setRaceHudVisible(!0),this.hud.setRaceItem(null,this.touch.isMobile),this.hud.setRaceDrafting(!1,0),this.hud.updateRaceProgress(this._computeRaceRankings(),this.mp.selfId),this.hud.pushToast(`RACE · ${Number(e)||3} STAGES`,"gold"),this.touch.isMobile||this._requestPointerLock()}_computeRaceProgress(){return!this.raceFinishZ||this.raceFinishZ>=0?0:this.raceFinished?1:Math.max(0,Math.min(1,this.physics.pos.z/this.raceFinishZ))}_computeRaceRankings(){var n;const t=new Map;for(const r of this._mpPlayers){const a=this._remoteStates.get(r.id)||{};t.set(r.id,{id:r.id,name:a.name||r.name||"RIDER",color:a.color||r.color||"#38e8ff",rider:a.rider||r.rider||"snowboard",progress:a.finished||r.finished?1:a.progress??r.progress??0,distance:a.distance??r.distance??0,finished:!!(a.finished||r.finished),finishTimeMs:(a.finished?a.finishTimeMs:null)??r.finishTimeMs??null})}const e=((n=this.mp)==null?void 0:n.selfId)||"self";t.set(e,{id:e,name:this._mpName,color:this._mpColor,rider:this.selectedRider,progress:this._computeRaceProgress(),distance:this.physics.distance||0,finished:!!this.raceFinished,finishTimeMs:this.raceFinishTimeMs});const i=Array.from(t.values());return i.sort((r,a)=>r.finished&&a.finished?(r.finishTimeMs??1e12)-(a.finishTimeMs??1e12):r.finished!==a.finished?r.finished?-1:1:Math.abs((a.progress||0)-(r.progress||0))>1e-4?(a.progress||0)-(r.progress||0):(a.distance||0)-(r.distance||0)),i}_buildRemoteRidersList(){var i;const t=[],e=(i=this.mp)==null?void 0:i.selfId;for(const n of this._mpPlayers){if(!n||n.id===e)continue;const r=this._remoteStates.get(n.id);r&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.z)&&t.push({id:n.id,name:r.name||n.name||"RIVAL",x:r.x,y:r.y,z:r.z,color:r.color||n.color||"#38e8ff",shielded:!!r.shielded})}return t}_buildRaceItemCallbacks(t=null){return{onPickup:e=>{this.sound.playSurfCatch(2),this.particles.burst(this.physics.pos,22,16760379,11),this.hud.pushToast(`${(e==null?void 0:e.icon)||"🎁"} ${(e==null?void 0:e.name)||"ITEM"}`,"gold"),this.hud.setRaceItem(this.itemSystem.getHeldItem(),this.touch.isMobile)},onUse:e=>{(e==null?void 0:e.id)==="shield"?(this.sound.playSurfCatch(3),this.particles.burst(this.physics.pos,26,3729663,11),this.hud.pushToast("🛡️ ICE SHIELD ACTIVE!","cyan"),this.physics.setShielded(!0)):(e==null?void 0:e.id)==="snowball"?(this.sound.playJump(),this.particles.burst(this.physics.pos,14,14678271,9),this.hud.pushToast("❄️ SNOWBALL LAUNCHED!","cyan")):(e==null?void 0:e.id)==="slush"&&(this.sound.playTrickPop(),this.particles.burst(this.physics.pos,16,10980346,8),this.hud.pushToast("💧 SLUSH DROPPED!","cyan")),this.hud.setRaceItem(this.itemSystem.getHeldItem(),this.touch.isMobile)},onHitHazard:(e,i)=>{this.physics.applySpinout(.95),this.sound.playCrash(),this.particles.burst(this.physics.pos,28,e==="slush"?10980346:9170687,13),this._triggerCameraShake(.18,.24);const n=e==="slush"?`SLIPPED IN ${i?`${i}'S `:""}SLUSH!`:`HIT BY ${i?`${i}'S `:""}SNOWBALL!`;this.hud.pushToast(n,"coral")},onThrow:e=>{var i;(i=this.mp)!=null&&i.sendItemEvent&&this.mp.sendItemEvent(e)},onDrafting:(e,i)=>{t&&t(!!e,i||0)},onHitTarget:(e,i)=>{var n;(n=this.mp)!=null&&n.sendItemHit&&this.mp.sendItemHit(e,i,this._mpName),this.sound.playTrickPop(),this.hud.pushToast("❄️ DIRECT HIT!","mint")},onShieldBreak:()=>{this.sound.playCrash(),this.particles.burst(this.physics.pos,32,3729663,14),this.particles.burst(this.physics.pos,18,16777215,11),this._triggerCameraShake(.14,.2),this.physics.setShielded(!1),this.hud.pushToast("🛡️ SHIELD BLOCKED!","cyan")}}}_triggerRaceItem(){if(!this.raceActive||this.raceFinished||this.gameState!=="playing"||!this.itemSystem||Date.now()<this.raceStartAtMs)return;const t=this._buildRemoteRidersList(),e=this.itemSystem.useHeldItem(this.physics,t,this._buildRaceItemCallbacks());e&&e.type==="turbo"&&(this.physics.applyTurboBoost(e.duration,e.strength),this.sound.playRingBoost(),this.particles.burst(this.physics.pos,32,16760379,14),this.particles.burst(this.physics.pos,18,16734751,12),this._triggerCameraShake(.16,.22),this.hud.pushToast("🚀 TURBO BOOST!","gold")),this.physics.setShielded(this.itemSystem.isShielded()),this.hud.setRaceItem(this.itemSystem.getHeldItem(),this.touch.isMobile)}_buildLocalSnapshot(){var t;return{x:this.physics.pos.x,y:this.physics.pos.y,z:this.physics.pos.z,vx:this.physics.vel.x,vy:this.physics.vel.y,vz:this.physics.vel.z,yaw:this.physics.yaw,railYaw:this.physics.railYaw||0,state:this.physics.state,carveLean:this.physics.carveLean||0,tuckAmount:this.physics.tuckAmount||0,flipAngle:this.physics.trickFlipAngle||0,isGrabbing:!!this.physics.isGrabbing,shielded:!!((t=this.itemSystem)!=null&&t.isShielded()),rider:this.selectedRider,color:this._mpColor,name:this._mpName,crashed:!!this.physics.crashed,progress:this._computeRaceProgress(),distance:this.physics.distance||0,finished:!!this.raceFinished,finishTimeMs:this.raceFinishTimeMs}}_bindAdvancedChunkSelector(){const t=document.getElementById("btn-advanced-toggle"),e=document.getElementById("advanced-chunk-panel"),i=document.getElementById("btn-chunk-all"),n=document.getElementById("adv-downhill-grid"),r=document.getElementById("adv-surf-grid"),a=document.getElementById("gauntlet-mode-badge");if(!t||!e||!i||!n||!r)return;t.addEventListener("click",()=>{const l=e.classList.toggle("hidden")===!1;t.classList.toggle("active",l)});const o=l=>{var d;if(this.course.setChunkLock(l),i.classList.toggle("active",!l),e.querySelectorAll(".chunk-pill[data-kind]").forEach(h=>{const u=l&&h.dataset.kind===l.kind&&Number(h.dataset.idx)===l.themeIdx;h.classList.toggle("active",!!u)}),a)if(!l)a.textContent="STAGE RUN · ALL CHUNKS";else{const u=(l.kind==="downhill"?fi.downhill:fi.surf)[l.themeIdx];a.textContent=`TEST · ${u?u.name:"CHUNK"}`}this.terrain.reset(),this.course.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((d=ge[this.selectedMap])==null?void 0:d.mode)==="staged"&&this._updateStageLighting(1,!0)},c=(l,d)=>{const h=document.createElement("button");return h.type="button",h.className=`chunk-pill ${l}`,h.dataset.kind=l,h.dataset.idx=String(d.idx),h.title=d.desc||d.name,h.textContent=`${d.icon} ${d.name}`,h.addEventListener("click",()=>o({kind:l,themeIdx:d.idx})),h};n.innerHTML="";for(const l of fi.downhill)n.appendChild(c("downhill",l));r.innerHTML="";for(const l of fi.surf)r.appendChild(c("surf",l));i.addEventListener("click",()=>o(null))}_syncModeButton(t){const e=document.getElementById("btn-mode-toggle");e&&(e.textContent=t?"📱 TOUCH MODE":"⌨️ DESKTOP MODE")}_applyMobilePerformanceTuning(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.25:1.5,n=this.touch.isMobile||this.graphicsMode==="enhanced"?1.25:1.5,r=Math.min(window.devicePixelRatio||1,i),a=Math.min(window.devicePixelRatio||1,n);if(this.renderer&&this.renderer.setPixelRatio(r),this.composer&&(this.composer.setPixelRatio(a),this.composer.setSize(t,e)),this.gtaoPass&&(this.gtaoPass.setSize(Math.max(1,Math.round(t*.45)),Math.max(1,Math.round(e*.45))),this.gtaoPass.enabled=!this.touch.isMobile&&this.graphicsMode==="enhanced"&&this._govStep<1),this.godRaysPass&&(this.godRaysPass.enabled=!this.touch.isMobile&&this.graphicsMode==="enhanced"&&this._govStep<2),this.bloomPass&&this.bloomPass.setSize(t,e),this.sunLight&&this.sunLight.shadow){const o=this.touch.isMobile||this._govStep>=2?512:1024;this.sunLight.shadow.mapSize.width!==o&&(this.sunLight.shadow.mapSize.set(o,o),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null))}}_requestPointerLock(){if(!this.touch.isMobile)try{if(this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}catch{}}_exitPointerLock(){try{document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock()}catch{}}startRun(t=!1){var r,a,o;this.sound.init(),this.keys.clear(),this.mouseDeltaX=0,this.jumpQueued=!1,this._clearRaceState(),this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.camPos.set(this.physics.pos.x,this.physics.pos.y+4.8,this.physics.pos.z+11.5),this.camLookAt.set(this.physics.pos.x,this.physics.pos.y+.5,this.physics.pos.z-22),this.camRoll=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((r=ge[this.selectedMap])==null?void 0:r.mode)==="staged"&&this._updateStageLighting(1,!0),this.gameState="playing",this.touch.resetStick(),this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.hud.setSelectedMap(this.selectedMap),this.hud.setSelectedRider(this.selectedRider);const e=ge[this.selectedMap].name,i=this.course.chunkLock,n=i?(i.kind==="downhill"?(a=fi.downhill[i.themeIdx])==null?void 0:a.name:(o=fi.surf[i.themeIdx])==null?void 0:o.name)||"TEST CHUNK":null;this.hud.pushToast(n?`TEST · ${n}`:this.touch.isMobile?`${e} · HOLD & SLIDE!`:`${e} · DROP IN!`,n?"gold":"cyan"),t&&!this.touch.isMobile&&this._requestPointerLock()}pauseGame(){this.gameState="paused",this.touch.setPlaying(!1),this._exitPointerLock(),this.hud.showScreen("paused")}resumeGame(){this.gameState="playing",this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.touch.isMobile||this._requestPointerLock()}returnToMenu(){var t;this._exitPointerLock(),this._clearRaceState(),this.gameState="menu",this.touch.setPlaying(!1),this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((t=ge[this.selectedMap])==null?void 0:t.mode)==="staged"&&this._updateStageLighting(1,!0),this.hud.showScreen("menu")}_readInput(){const t=this.touch.stickTouchId!==null,e=this.touch.axisX,i=this.touch.axisY,n=this.touch.consumeJump(),r={left:this.keys.has("KeyA")||t&&e<-.2,right:this.keys.has("KeyD")||t&&e>.2,forward:this.keys.has("KeyW")||this.keys.has("ArrowUp")||t&&i>.35,back:this.keys.has("KeyS")||this.keys.has("ArrowDown")||t&&i<-.35,turnLeft:this.keys.has("ArrowLeft")||this.keys.has("KeyQ"),turnRight:this.keys.has("ArrowRight")||this.keys.has("KeyE"),jump:this.keys.has("Space")||this.touch.popHeld,jumpPressed:this.jumpQueued||n,grab:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyF")||this.mouseButtons.has(2)||this.touch.grabHeld,mouseDeltaX:this.mouseDeltaX,mouseDrag:this.mouseButtons.has(0),pointerLocked:this.pointerLocked,touchActive:t,touchX:e,touchY:i,isMobile:this.touch.isMobile};return this.mouseDeltaX=0,this.jumpQueued=!1,r}_updateCamera(t){if(this.gameState==="menu"||this.gameState==="mp_lobby"){this.menuOrbitAngle+=t*.22;const m=this.physics.pos,M=Math.sin(this.menuOrbitAngle)*7.5,v=Math.cos(this.menuOrbitAngle)*7.5+3.5;this.camera.position.set(m.x+M,m.y+3.4,m.z+v),this.camera.lookAt(m.x,m.y+.4,m.z-14),this.camera.fov+=(60-this.camera.fov)*Math.min(1,t*4),this.camera.updateProjectionMatrix();return}const e=this.physics.pos,i=this.physics.speed,n=Math.atan2(-this.physics.vel.x,-this.physics.vel.z);let r=this.physics.yaw;if(this.physics.state==="AIRBORNE"){const m=Math.atan2(Math.sin(this.physics.yaw),Math.cos(this.physics.yaw));r=Math.abs(this.physics.trickSpinAccum)>1.5?n:m*.9+n*.1}else this.physics.state==="GRINDING"?r=this.physics.railYaw*.85+n*.15:this.physics.state==="SURFING"?r=this.physics.yaw*.92+n*.08:r=this.physics.yaw*.78+n*.22;const a=9.2+Math.min(3.8,i*.045)-(this.physics.state==="GRINDING"?.6:0),o=this.physics.state==="GRINDING"?3.35:3.8+(this.physics.state==="SURFING"?.5:0),c=this._camDesiredPos.set(e.x+Math.sin(r)*a,e.y+o,e.z+Math.cos(r)*a),l=this.terrain.getHeight(c.x,c.z)+1.8;c.y<l&&(c.y=l);const d=1-Math.exp(-10.5*t);this.camPos.lerp(c,d);const h=this._camDesiredLook.set(e.x-Math.sin(r)*22,e.y-1.6,e.z-Math.cos(r)*22),u=1-Math.exp(-13.5*t);if(this.camLookAt.lerp(h,u),this.camera.position.copy(this.camPos),this.graphicsMode==="enhanced"){const M=-140*this.camImpactDip-15*this.camImpactVel;if(this.camImpactVel+=M*t,this.camImpactDip+=this.camImpactVel*t,this.camera.position.y-=Math.max(-.22,Math.min(.42,this.camImpactDip)),this.camShakeTime>0){this.camShakeTime=Math.max(0,this.camShakeTime-t),this.camShakePhase+=t*58;const v=this.camShakeTime/this.camShakeDuration,x=this.camShakeMag*v;this.camera.position.x+=Math.sin(this.camShakePhase*1.13)*x,this.camera.position.y+=Math.cos(this.camShakePhase*1.47)*x*.72,this.camShakeTime===0&&(this.camShakeMag=0)}}this.camera.lookAt(this.camLookAt);const f=this.physics.state==="GRINDING"?0:this.physics.state==="SURFING"?this.physics.surfFaceSide*.095:-this.physics.carveLean*.045;this.camRoll+=(f-this.camRoll)*Math.min(1,t*7),this.camera.rotation.z+=this.camRoll;const _=(this.camera.aspect<.85?82:64)+Math.min(20,Math.max(0,(i-18)*.42)),g=this.camera.fov;this.camera.fov+=(_-this.camera.fov)*Math.min(1,t*6),Math.abs(this.camera.fov-g)>.001&&this.camera.updateProjectionMatrix()}_updateEnvironment(t){const e=this.physics.pos,i=t*.001;this._skyTime=i,this.skyDome.position.copy(e),this.skyMat&&(this.skyMat.uniforms.uTime.value=i),this.auroraMesh&&this.auroraMesh.visible&&(this.auroraMesh.position.set(e.x,e.y+115,e.z-290),this.auroraMat.uniforms.uTime.value=i),this.sunLight.position.set(e.x+65,e.y+85,e.z+35),this.sunLight.target.position.set(e.x,e.y-10,e.z-35),this.sunLight.target.updateMatrixWorld()}_loop(t){requestAnimationFrame(i=>this._loop(i));const e=Math.min(.05,(t-this.lastTime)/1e3);if(this.lastTime=t,this.gameState==="playing"){const i=this._readInput(),n=Date.now(),r=this.raceActive&&n<this.raceStartAtMs;if(r){const d=Math.ceil((this.raceStartAtMs-n)/1e3),h=String(Math.max(1,Math.min(3,d)));this.hud.updateRaceCountdown(h,h),this.accumulator=0}else{this.raceActive&&(n<this._goBannerUntilMs?this.hud.updateRaceCountdown("GO!","GO!"):this.hud.updateRaceCountdown(null)),this.accumulator+=e;const d=Math.max(1,Math.floor(this.accumulator/this.fixedDt)),h=i.mouseDeltaX/d,u=this._subInput;u.left=i.left,u.right=i.right,u.forward=i.forward,u.back=i.back,u.turnLeft=i.turnLeft,u.turnRight=i.turnRight,u.jump=i.jump,u.grab=i.grab,u.mouseDeltaX=h,u.mouseDrag=i.mouseDrag,u.pointerLocked=i.pointerLocked,u.touchActive=i.touchActive,u.touchX=i.touchX,u.touchY=i.touchY,u.isMobile=i.isMobile;let f=0;for(;this.accumulator>=this.fixedDt;)u.jumpPressed=f===0&&i.jumpPressed,this.physics.step(this.fixedDt,u),this.accumulator-=this.fixedDt,f++}this.course.update(this.physics.pos.z,e),this.terrain.update(this.physics.pos.z);const a=this.course.getWeatherAtZ(this.physics.pos.z);this.particles.setWeather(a);const o=this._updateStageLighting(e,!1)||1,c=ge[this.selectedMap].sky.fogDensity*o,l=a==="medium"?c*1.48:a==="light"?c*1.15:c*.85;if(this.scene.fog.density+=(l-this.scene.fog.density)*Math.min(1,e*.8),this.rider.update(this.physics,e),this.particles.update(this.physics,e),this.hud.update(this.physics,i,this.course.getCurrentStageInfo(this.physics.pos.z)),this.sound.updateContinuous(this.physics,!r),this.raceActive){if(this.raceFinishZ===null&&(this.raceFinishZ=this.course.getFinishZ()),!this.raceFinished&&!r&&this.raceFinishZ!==null&&this.physics.pos.z<=this.raceFinishZ){this.raceFinished=!0,this.raceFinishTimeMs=Math.max(0,n-this.raceStartAtMs),this.raceRespawning=!1,clearTimeout(this._raceRespawnTimer),this._raceRespawnTimer=null,this.hud.setRaceRespawning(!1),this.hud.updateRaceCountdown(null),this.mp.sendFinished(this.raceFinishTimeMs),this.hud.setRaceDrafting(!1,0),this.sound.playTrickBanked(2.5),this.particles.burst(this.physics.pos,42,16760379,15),this.particles.burst(this.physics.pos,32,5111736,13),this._exitPointerLock(),this.touch.setPlaying(!1),this.gameState="mp_finish";const h=this._computeRaceRankings();this.hud.updateRaceProgress(h,this.mp.selfId),this.hud.renderMpFinish({rankings:h,selfId:this.mp.selfId,isHost:this.mp.isHost}),this.hud.showScreen("mp_finish")}const d=this._computeRaceRankings();if(!this.raceFinished&&!r&&this.itemSystem){const h=d.findIndex(M=>M.id===this.mp.selfId),u=h>=0?h+1:1,f=Math.max(1,d.length),p=this._buildRemoteRidersList();let _=!1,g=0;const m=this._buildRaceItemCallbacks((M,v)=>{_=M,g=v});if(this.itemSystem.update(e,this.physics,p,u,f,m),_&&this.physics.applyDraftBoost(e,g),this.hud.setRaceDrafting(_,this.itemSystem.getDraftCharge()),u>1&&p.length>0){let M=this.physics.pos.z;for(const x of p)x.z<M&&(M=x.z);const v=this.physics.pos.z-M;v>60&&this.physics.applyDraftBoost(e,Math.min(.45,(v-60)/360))}this.physics.setShielded(this.itemSystem.isShielded()),this.hud.setRaceItem(this.itemSystem.getHeldItem(),this.touch.isMobile)}this.mp.sendState(this._buildLocalSnapshot()),this.remoteRiders.update(e),this.hud.updateRaceProgress(d,this.mp.selfId)}}else if(this.sound.updateContinuous(this.physics,!1),this.gameState==="menu"||this.gameState==="mp_lobby")this.rider.update(this.physics,e),this.particles.update(this.physics,e);else if(this.gameState==="mp_finish"&&this.raceActive){this.mp.sendState(this._buildLocalSnapshot()),this.remoteRiders.update(e);const i=this._computeRaceRankings();this.hud.updateRaceProgress(i,this.mp.selfId),t-this._lastFinishRenderMs>250&&(this._lastFinishRenderMs=t,this.hud.renderMpFinish({rankings:i,selfId:this.mp.selfId,isHost:this.mp.isHost}))}this._updateCamera(e),this._updateEnvironment(t),this._tickFpsGovernor(e),this.graphicsMode==="enhanced"&&this.volumetrics&&this.volumetrics.update(this.physics.pos,e),!this.touch.isMobile&&this.graphicsMode==="enhanced"&&this.composer?(this.godRaysPass&&this.godRaysPass.enabled&&wv(this.godRaysPass,this.camera,this._curSunDir,this.sunLight.color,this._godRayBaseIntensity,this._skyTime),this.composer.render()):this.renderer.render(this.scene,this.camera)}}const Vh=()=>new lM;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",Vh):Vh();
