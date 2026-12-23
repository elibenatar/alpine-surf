(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ia="170",pc=0,so=1,mc=2,Ml=1,Sl=2,vi=3,Gi=0,Pe=1,De=2,bi=0,sn=1,ls=2,ro=3,ao=4,gc=5,tn=100,_c=101,vc=102,xc=103,Mc=104,Sc=200,yc=201,bc=202,wc=203,Xr=204,Yr=205,Tc=206,Ec=207,Ac=208,Rc=209,Cc=210,Pc=211,Lc=212,Ic=213,Dc=214,qr=0,Zr=1,Kr=2,Dn=3,$r=4,jr=5,Jr=6,Qr=7,yl=0,kc=1,Nc=2,Fi=0,bl=1,wl=2,Tl=3,Da=4,Uc=5,El=6,Al=7,Rl=300,kn=301,Nn=302,ta=303,ea=304,er=306,Ei=1e3,Mi=1001,ia=1002,ti=1003,Oc=1004,gs=1005,oi=1006,or=1007,nn=1008,Ai=1009,Cl=1010,Pl=1011,cs=1012,ka=1013,rn=1014,Si=1015,wi=1016,Na=1017,Ua=1018,Un=1020,Ll=35902,Il=1021,Dl=1022,Qe=1023,kl=1024,Nl=1025,Ln=1026,On=1027,Ul=1028,Oa=1029,Ol=1030,Fa=1031,za=1033,Ws=33776,Xs=33777,Ys=33778,qs=33779,na=35840,sa=35841,ra=35842,aa=35843,oa=36196,la=37492,ca=37496,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,_a=37815,va=37816,xa=37817,Ma=37818,Sa=37819,ya=37820,ba=37821,Zs=36492,wa=36494,Ta=36495,Fl=36283,Ea=36284,Aa=36285,Ra=36286,Fc=3200,zc=3201,zl=0,Gc=1,xi="",Ce="srgb",Hn="srgb-linear",ir="linear",ne="srgb",dn=7680,oo=519,Bc=512,Hc=513,Vc=514,Gl=515,Wc=516,Xc=517,Yc=518,qc=519,lo=35044,co="300 es",yi=2e3,js=2001;class Vn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ho=1234567;const ss=Math.PI/180,hs=180/Math.PI;function Wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ae[s&255]+Ae[s>>8&255]+Ae[s>>16&255]+Ae[s>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]).toLowerCase()}function Ee(s,t,e){return Math.max(t,Math.min(e,s))}function Ga(s,t){return(s%t+t)%t}function Zc(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Kc(s,t,e){return s!==t?(e-s)/(t-s):0}function rs(s,t,e){return(1-e)*s+e*t}function $c(s,t,e,i){return rs(s,t,1-Math.exp(-e*i))}function jc(s,t=1){return t-Math.abs(Ga(s,t*2)-t)}function Jc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Qc(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function th(s,t){return s+Math.floor(Math.random()*(t-s+1))}function eh(s,t){return s+Math.random()*(t-s)}function ih(s){return s*(.5-Math.random())}function nh(s){s!==void 0&&(ho=s);let t=ho+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sh(s){return s*ss}function rh(s){return s*hs}function ah(s){return(s&s-1)===0&&s!==0}function oh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function lh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ch(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*h,c*d,c*u,o*l);break;case"YZY":s.set(c*u,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*u,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Le(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Bl={DEG2RAD:ss,RAD2DEG:hs,generateUUID:Wn,clamp:Ee,euclideanModulo:Ga,mapLinear:Zc,inverseLerp:Kc,lerp:rs,damp:$c,pingpong:jc,smoothstep:Jc,smootherstep:Qc,randInt:th,randFloat:eh,randFloatSpread:ih,seededRandom:nh,degToRad:sh,radToDeg:rh,isPowerOfTwo:ah,ceilPowerOfTwo:oh,floorPowerOfTwo:lh,setQuaternionFromProperEuler:ch,normalize:Le,denormalize:Cn};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,i,n,r,a,o,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],_=n[0],g=n[3],p=n[6],x=n[1],M=n[4],v=n[7],R=n[2],b=n[5],w=n[8];return r[0]=a*_+o*x+c*R,r[3]=a*g+o*M+c*b,r[6]=a*p+o*v+c*w,r[1]=l*_+h*x+d*R,r[4]=l*g+h*M+d*b,r[7]=l*p+h*v+d*w,r[2]=u*_+f*x+m*R,r[5]=u*g+f*M+m*b,r[8]=u*p+f*v+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(n*l-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(h*e-n*c)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lr.makeScale(t,e)),this}rotate(t){return this.premultiply(lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lr=new zt;function Hl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hh(){const s=Js("canvas");return s.style.display="block",s}const uo={};function is(s){s in uo||(uo[s]=!0,console.warn(s))}function uh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function dh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Hn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?ir:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function In(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const fo=[.64,.33,.3,.6,.15,.06],po=[.2126,.7152,.0722],mo=[.3127,.329],go=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_o=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Hn]:{primaries:fo,whitePoint:mo,transfer:ir,toXYZ:go,fromXYZ:_o,luminanceCoefficients:po,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:fo,whitePoint:mo,transfer:ne,toXYZ:go,fromXYZ:_o,luminanceCoefficients:po,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let fn;class ph{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fn===void 0&&(fn=Js("canvas")),fn.width=t.width,fn.height=t.height;const i=fn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Js("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mh=0;class Vl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(cr(n[a].image)):r.push(cr(n[a]))}else r=cr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function cr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ph.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gh=0;class ke extends Vn{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,i=Mi,n=Mi,r=oi,a=nn,o=Qe,c=Ai,l=ke.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Wn(),this.name="",this.source=new Vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Rl;ke.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,i=0,n=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(f+1)/2,R=(p+1)/2,b=(h+u)/4,w=(d+_)/4,A=(m+g)/4;return M>v&&M>R?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=b/i,r=w/i):v>R?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=b/n,r=A/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=w/r,n=A/r),this.set(i,n,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _h extends Vn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new ke(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Vl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends _h{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Wl extends ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ti,this.minFilter=ti,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vh extends ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ti,this.minFilter=ti,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ln{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3];const u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==m){let g=1-o;const p=c*u+l*f+h*m+d*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const R=Math.sqrt(M),b=Math.atan2(R,p*x);g=Math.sin(g*b)/R,o=Math.sin(o*b)/R}const v=o*x;if(c=c*g+u*v,l=l*g+f*v,h=h*g+m*v,d=d*g+_*v,g===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(r/2),u=c(i/2),f=c(n/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=n+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hr.copy(this).projectOnVector(t),this.sub(hr)}reflect(t){return this.sub(hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hr=new N,vo=new ln;class ds{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ye):Ye.fromBufferAttribute(r,a),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_s.copy(i.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($n),vs.subVectors(this.max,$n),pn.subVectors(t.a,$n),mn.subVectors(t.b,$n),gn.subVectors(t.c,$n),Ii.subVectors(mn,pn),Di.subVectors(gn,mn),Vi.subVectors(pn,gn);let e=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-Vi.z,Vi.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,Vi.z,0,-Vi.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-Vi.y,Vi.x,0];return!ur(e,pn,mn,gn,vs)||(e=[1,0,0,0,1,0,0,0,1],!ur(e,pn,mn,gn,vs))?!1:(xs.crossVectors(Ii,Di),e=[xs.x,xs.y,xs.z],ur(e,pn,mn,gn,vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hi=[new N,new N,new N,new N,new N,new N,new N,new N],Ye=new N,_s=new ds,pn=new N,mn=new N,gn=new N,Ii=new N,Di=new N,Vi=new N,$n=new N,vs=new N,xs=new N,Wi=new N;function ur(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Wi.fromArray(s,r);const o=n.x*Math.abs(Wi.x)+n.y*Math.abs(Wi.y)+n.z*Math.abs(Wi.z),c=t.dot(Wi),l=e.dot(Wi),h=i.dot(Wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const xh=new ds,jn=new N,dr=new N;class fs{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):xh.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jn.subVectors(t,this.center);const e=jn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(jn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jn.copy(t.center).add(dr)),this.expandByPoint(jn.copy(t.center).sub(dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ui=new N,fr=new N,Ms=new N,ki=new N,pr=new N,Ss=new N,mr=new N;class Ba{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){fr.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(fr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ms),o=ki.dot(this.direction),c=-ki.dot(Ms),l=ki.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(fr).addScaledVector(Ms,u),f}intersectSphere(t,e){ui.subVectors(t.center,this.origin);const i=ui.dot(this.direction),n=ui.dot(ui)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,n,r){pr.subVectors(e,t),Ss.subVectors(i,t),mr.crossVectors(pr,Ss);let a=this.direction.dot(mr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,t);const c=o*this.direction.dot(Ss.crossVectors(ki,Ss));if(c<0)return null;const l=o*this.direction.dot(pr.cross(ki));if(l<0||c+l>a)return null;const h=-o*ki.dot(mr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,n,r,a,o,c,l,h,d,u,f,m,_,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,d,u,f,m,_,g)}set(t,e,i,n,r,a,o,c,l,h,d,u,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/_n.setFromMatrixColumn(t,0).length(),r=1/_n.setFromMatrixColumn(t,1).length(),a=1/_n.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,_=l*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,_=l*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mh,t,Sh)}lookAt(t,e,i){const n=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),Ni.crossVectors(i,Fe),Ni.lengthSq()===0&&(Math.abs(i.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),Ni.crossVectors(i,Fe)),Ni.normalize(),ys.crossVectors(Fe,Ni),n[0]=Ni.x,n[4]=ys.x,n[8]=Fe.x,n[1]=Ni.y,n[5]=ys.y,n[9]=Fe.y,n[2]=Ni.z,n[6]=ys.z,n[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],M=i[7],v=i[11],R=i[15],b=n[0],w=n[4],A=n[8],y=n[12],S=n[1],E=n[5],P=n[9],L=n[13],I=n[2],k=n[6],O=n[10],W=n[14],B=n[3],J=n[7],nt=n[11],Z=n[15];return r[0]=a*b+o*S+c*I+l*B,r[4]=a*w+o*E+c*k+l*J,r[8]=a*A+o*P+c*O+l*nt,r[12]=a*y+o*L+c*W+l*Z,r[1]=h*b+d*S+u*I+f*B,r[5]=h*w+d*E+u*k+f*J,r[9]=h*A+d*P+u*O+f*nt,r[13]=h*y+d*L+u*W+f*Z,r[2]=m*b+_*S+g*I+p*B,r[6]=m*w+_*E+g*k+p*J,r[10]=m*A+_*P+g*O+p*nt,r[14]=m*y+_*L+g*W+p*Z,r[3]=x*b+M*S+v*I+R*B,r[7]=x*w+M*E+v*k+R*J,r[11]=x*A+M*P+v*O+R*nt,r[15]=x*y+M*L+v*W+R*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*d-n*l*d-r*o*u+i*l*u+n*o*f-i*c*f)+_*(+e*c*f-e*l*u+r*a*u-n*a*f+n*l*h-r*c*h)+g*(+e*l*d-e*o*f-r*a*d+i*a*f+r*o*h-i*l*h)+p*(-n*o*h-e*c*d+e*o*u+n*a*d-i*a*u+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=d*g*l-_*u*l+_*c*f-o*g*f-d*c*p+o*u*p,M=m*u*l-h*g*l-m*c*f+a*g*f+h*c*p-a*u*p,v=h*_*l-m*d*l+m*o*f-a*_*f-h*o*p+a*d*p,R=m*d*c-h*_*c-m*o*u+a*_*u+h*o*g-a*d*g,b=e*x+i*M+n*v+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=x*w,t[1]=(_*u*r-d*g*r-_*n*f+i*g*f+d*n*p-i*u*p)*w,t[2]=(o*g*r-_*c*r+_*n*l-i*g*l-o*n*p+i*c*p)*w,t[3]=(d*c*r-o*u*r-d*n*l+i*u*l+o*n*f-i*c*f)*w,t[4]=M*w,t[5]=(h*g*r-m*u*r+m*n*f-e*g*f-h*n*p+e*u*p)*w,t[6]=(m*c*r-a*g*r-m*n*l+e*g*l+a*n*p-e*c*p)*w,t[7]=(a*u*r-h*c*r+h*n*l-e*u*l-a*n*f+e*c*f)*w,t[8]=v*w,t[9]=(m*d*r-h*_*r-m*i*f+e*_*f+h*i*p-e*d*p)*w,t[10]=(a*_*r-m*o*r+m*i*l-e*_*l-a*i*p+e*o*p)*w,t[11]=(h*o*r-a*d*r-h*i*l+e*d*l+a*i*f-e*o*f)*w,t[12]=R*w,t[13]=(h*_*n-m*d*n+m*i*u-e*_*u-h*i*g+e*d*g)*w,t[14]=(m*o*n-a*_*n-m*i*c+e*_*c+a*i*g-e*o*g)*w,t[15]=(a*d*n-h*o*n+h*i*c-e*d*c-a*i*u+e*o*u)*w,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,_=a*h,g=a*d,p=o*d,x=c*l,M=c*h,v=c*d,R=i.x,b=i.y,w=i.z;return n[0]=(1-(_+p))*R,n[1]=(f+v)*R,n[2]=(m-M)*R,n[3]=0,n[4]=(f-v)*b,n[5]=(1-(u+p))*b,n[6]=(g+x)*b,n[7]=0,n[8]=(m+M)*w,n[9]=(g-x)*w,n[10]=(1-(u+_))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=_n.set(n[0],n[1],n[2]).length();const a=_n.set(n[4],n[5],n[6]).length(),o=_n.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],qe.copy(this);const l=1/r,h=1/a,d=1/o;return qe.elements[0]*=l,qe.elements[1]*=l,qe.elements[2]*=l,qe.elements[4]*=h,qe.elements[5]*=h,qe.elements[6]*=h,qe.elements[8]*=d,qe.elements[9]*=d,qe.elements[10]*=d,e.setFromRotationMatrix(qe),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=yi){const c=this.elements,l=2*r/(e-t),h=2*r/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,m;if(o===yi)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===js)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=yi){const c=this.elements,l=1/(e-t),h=1/(i-n),d=1/(a-r),u=(e+t)*l,f=(i+n)*h;let m,_;if(o===yi)m=(a+r)*d,_=-2*d;else if(o===js)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const _n=new N,qe=new ce,Mh=new N(0,0,0),Sh=new N(1,1,1),Ni=new N,ys=new N,Fe=new N,xo=new ce,Mo=new ln;class li{constructor(t=0,e=0,i=0,n=li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mo.setFromEuler(this),this.setFromQuaternion(Mo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class Xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yh=0;const So=new N,vn=new ln,di=new ce,bs=new N,Jn=new N,bh=new N,wh=new ln,yo=new N(1,0,0),bo=new N(0,1,0),wo=new N(0,0,1),To={type:"added"},Th={type:"removed"},xn={type:"childadded",child:null},gr={type:"childremoved",child:null};class Se extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new N,e=new li,i=new ln,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ce},normalMatrix:{value:new zt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vn.setFromAxisAngle(t,e),this.quaternion.multiply(vn),this}rotateOnWorldAxis(t,e){return vn.setFromAxisAngle(t,e),this.quaternion.premultiply(vn),this}rotateX(t){return this.rotateOnAxis(yo,t)}rotateY(t){return this.rotateOnAxis(bo,t)}rotateZ(t){return this.rotateOnAxis(wo,t)}translateOnAxis(t,e){return So.copy(t).applyQuaternion(this.quaternion),this.position.add(So.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yo,t)}translateY(t){return this.translateOnAxis(bo,t)}translateZ(t){return this.translateOnAxis(wo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bs.copy(t):bs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Jn,bs,this.up):di.lookAt(bs,Jn,this.up),this.quaternion.setFromRotationMatrix(di),n&&(di.extractRotation(n.matrixWorld),vn.setFromRotationMatrix(di),this.quaternion.premultiply(vn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(To),xn.child=t,this.dispatchEvent(xn),xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Th),gr.child=t,this.dispatchEvent(gr),gr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(To),xn.child=t,this.dispatchEvent(xn),xn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Se.DEFAULT_UP=new N(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ze=new N,fi=new N,_r=new N,pi=new N,Mn=new N,Sn=new N,Eo=new N,vr=new N,xr=new N,Mr=new N,Sr=new fe,yr=new fe,br=new fe;class Je{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ze.subVectors(t,e),n.cross(Ze);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ze.subVectors(n,e),fi.subVectors(i,e),_r.subVectors(t,e);const a=Ze.dot(Ze),o=Ze.dot(fi),c=Ze.dot(_r),l=fi.dot(fi),h=fi.dot(_r),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(a,pi.y),c.addScaledVector(o,pi.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Sr.setScalar(0),yr.setScalar(0),br.setScalar(0),Sr.fromBufferAttribute(t,e),yr.fromBufferAttribute(t,i),br.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Sr,r.x),a.addScaledVector(yr,r.y),a.addScaledVector(br,r.z),a}static isFrontFacing(t,e,i,n){return Ze.subVectors(i,e),fi.subVectors(t,e),Ze.cross(fi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ze.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Ze.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Je.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;Mn.subVectors(n,i),Sn.subVectors(r,i),vr.subVectors(t,i);const c=Mn.dot(vr),l=Sn.dot(vr);if(c<=0&&l<=0)return e.copy(i);xr.subVectors(t,n);const h=Mn.dot(xr),d=Sn.dot(xr);if(h>=0&&d<=h)return e.copy(n);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Mn,a);Mr.subVectors(t,r);const f=Mn.dot(Mr),m=Sn.dot(Mr);if(m>=0&&f<=m)return e.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(Sn,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Eo.subVectors(r,n),o=(d-h)/(d-h+(f-m)),e.copy(n).addScaledVector(Eo,o);const p=1/(g+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(Mn,a).addScaledVector(Sn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ws={h:0,s:0,l:0};function wr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class pt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=Ga(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wr(a,r,t+1/3),this.g=wr(a,r,t),this.b=wr(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ce){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const i=Yl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Zt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Ee(Re.r*255,0,255))*65536+Math.round(Ee(Re.g*255,0,255))*256+Math.round(Ee(Re.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Re.copy(this),e);const i=Re.r,n=Re.g,r=Re.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-i)/d+2;break;case r:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ce){Zt.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,i=Re.g,n=Re.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ws);const i=rs(Ui.h,ws.h,e),n=rs(Ui.s,ws.s,e),r=rs(Ui.l,ws.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new pt;pt.NAMES=Yl;let Eh=0;class cn extends Vn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Wn(),this.name="",this.blending=sn,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=Yr,this.blendEquation=tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Dn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dn,this.stencilZFail=dn,this.stencilZPass=dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sn&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xr&&(i.blendSrc=this.blendSrc),this.blendDst!==Yr&&(i.blendDst=this.blendDst),this.blendEquation!==tn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fn extends cn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new N,Ts=new bt;class ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lo,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Cn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),n=Le(n,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lo&&(t.usage=this.usage),t}}class ql extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Zl extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Kt extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ah=0;const He=new ce,Tr=new Se,yn=new N,ze=new ds,Qn=new ds,Te=new N;class ae extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hl(t)?Zl:ql)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,i){return He.makeTranslation(t,e,i),this.applyMatrix4(He),this}scale(t,e,i){return He.makeScale(t,e,i),this.applyMatrix4(He),this}lookAt(t){return Tr.lookAt(t),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yn).negate(),this.translate(yn.x,yn.y,yn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{for(let i=0,n=e.count;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Qn.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(ze.min,Qn.min),ze.expandByPoint(Te),Te.addVectors(ze.max,Qn.max),ze.expandByPoint(Te)):(ze.expandByPoint(Qn.min),ze.expandByPoint(Qn.max))}ze.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Te.fromBufferAttribute(o,l),c&&(yn.fromBufferAttribute(t,l),Te.add(yn)),n=Math.max(n,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new N,c[A]=new N;const l=new N,h=new N,d=new N,u=new bt,f=new bt,m=new bt,_=new N,g=new N;function p(A,y,S){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),d.fromBufferAttribute(i,S),u.fromBufferAttribute(r,A),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,S),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(E),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(E),o[A].add(_),o[y].add(_),o[S].add(_),c[A].add(g),c[y].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,y=x.length;A<y;++A){const S=x[A],E=S.start,P=S.count;for(let L=E,I=E+P;L<I;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new N,v=new N,R=new N,b=new N;function w(A){R.fromBufferAttribute(n,A),b.copy(R);const y=o[A];M.copy(y),M.sub(R.multiplyScalar(R.dot(y))).normalize(),v.crossVectors(b,y);const E=v.dot(c[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,E)}for(let A=0,y=x.length;A<y;++A){const S=x[A],E=S.start,P=S.count;for(let L=E,I=E+P;L<I;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new ve(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ao=new ce,Xi=new Ba,Es=new fs,Ro=new N,As=new N,Rs=new N,Cs=new N,Er=new N,Ps=new N,Co=new N,Ls=new N;class it extends Se{constructor(t=new ae,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){Ps.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Er.fromBufferAttribute(d,t),a?Ps.addScaledVector(Er,h):Ps.addScaledVector(Er.sub(e),h))}e.add(Ps)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Es.copy(i.boundingSphere),Es.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Es.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Es,Ro)===null||Xi.origin.distanceToSquared(Ro)>(t.far-t.near)**2))&&(Ao.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Ao),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,R=M;v<R;v+=3){const b=o.getX(v),w=o.getX(v+1),A=o.getX(v+2);n=Is(this,p,t,i,l,h,d,b,w,A),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);n=Is(this,a,t,i,l,h,d,x,M,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,R=M;v<R;v+=3){const b=v,w=v+1,A=v+2;n=Is(this,p,t,i,l,h,d,b,w,A),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=g,M=g+1,v=g+2;n=Is(this,a,t,i,l,h,d,x,M,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Rh(s,t,e,i,n,r,a,o){let c;if(t.side===Pe?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===Gi,o),c===null)return null;Ls.copy(o),Ls.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ls);return l<e.near||l>e.far?null:{distance:l,point:Ls.clone(),object:s}}function Is(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,As),s.getVertexPosition(c,Rs),s.getVertexPosition(l,Cs);const h=Rh(s,t,e,i,As,Rs,Cs,Co);if(h){const d=new N;Je.getBarycoord(Co,As,Rs,Cs,d),n&&(h.uv=Je.getInterpolatedAttribute(n,o,c,l,d,new bt)),r&&(h.uv1=Je.getInterpolatedAttribute(r,o,c,l,d,new bt)),a&&(h.normal=Je.getInterpolatedAttribute(a,o,c,l,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new N,materialIndex:0};Je.getNormal(As,Rs,Cs,u.normal),h.face=u,h.barycoord=d}return h}class Vt extends ae{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function m(_,g,p,x,M,v,R,b,w,A,y){const S=v/w,E=R/A,P=v/2,L=R/2,I=b/2,k=w+1,O=A+1;let W=0,B=0;const J=new N;for(let nt=0;nt<O;nt++){const Z=nt*E-L;for(let vt=0;vt<k;vt++){const It=vt*S-P;J[_]=It*x,J[g]=Z*M,J[p]=I,l.push(J.x,J.y,J.z),J[_]=0,J[g]=0,J[p]=b>0?1:-1,h.push(J.x,J.y,J.z),d.push(vt/w),d.push(1-nt/A),W+=1}}for(let nt=0;nt<A;nt++)for(let Z=0;Z<w;Z++){const vt=u+Z+k*nt,It=u+Z+k*(nt+1),X=u+(Z+1)+k*(nt+1),et=u+(Z+1)+k*nt;c.push(vt,It,et),c.push(It,X,et),B+=6}o.addGroup(f,B,y),f+=B,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ie(s){const t={};for(let e=0;e<s.length;e++){const i=zn(s[e]);for(const n in i)t[n]=i[n]}return t}function Ch(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const us={clone:zn,merge:Ie};var Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Me extends cn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zn(t.uniforms),this.uniformsGroups=Ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class $l extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new N,Po=new bt,Lo=new bt;class Ve extends $l{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Po,Lo),e.subVectors(Lo,Po)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ss*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bn=-90,wn=1;class Ih extends Se{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ve(bn,wn,t,e);n.layers=this.layers,this.add(n);const r=new Ve(bn,wn,t,e);r.layers=this.layers,this.add(r);const a=new Ve(bn,wn,t,e);a.layers=this.layers,this.add(a);const o=new Ve(bn,wn,t,e);o.layers=this.layers,this.add(o);const c=new Ve(bn,wn,t,e);c.layers=this.layers,this.add(c);const l=new Ve(bn,wn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class jl extends ke{constructor(t,e,i,n,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:kn,super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dh extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new jl(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Vt(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pe,blending:bi});r.uniforms.tEquirect.value=e;const a=new it(n,r),o=e.minFilter;return e.minFilter===nn&&(e.minFilter=oi),new Ih(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const Ar=new N,kh=new N,Nh=new zt;class Ji{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Ar.subVectors(i,e).cross(kh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ar),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Nh.getNormalMatrix(t),n=this.coplanarPoint(Ar).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new fs,Ds=new N;class Ha{constructor(t=new Ji,e=new Ji,i=new Ji,n=new Ji,r=new Ji,a=new Ji){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi){const i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],c=n[3],l=n[4],h=n[5],d=n[6],u=n[7],f=n[8],m=n[9],_=n[10],g=n[11],p=n[12],x=n[13],M=n[14],v=n[15];if(i[0].setComponents(c-r,u-l,g-f,v-p).normalize(),i[1].setComponents(c+r,u+l,g+f,v+p).normalize(),i[2].setComponents(c+a,u+h,g+m,v+x).normalize(),i[3].setComponents(c-a,u-h,g-m,v-x).normalize(),i[4].setComponents(c-o,u-d,g-_,v-M).normalize(),e===yi)i[5].setComponents(c+o,u+d,g+_,v+M).normalize();else if(e===js)i[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ds.x=n.normal.x>0?t.max.x:t.min.x,Ds.y=n.normal.y>0?t.max.y:t.min.y,Ds.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jl(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Uh(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}class hn extends ae{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const x=p*u-a;for(let M=0;M<l;M++){const v=M*d-r;m.push(v,-x,0),_.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const M=x+l*p,v=x+l*(p+1),R=x+1+l*(p+1),b=x+1+l*p;f.push(M,v,b),f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Oh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fh=`#ifdef USE_ALPHAHASH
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
#endif`,zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vh=`#ifdef USE_AOMAP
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
#endif`,Wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xh=`#ifdef USE_BATCHING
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
#endif`,Yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$h=`#ifdef USE_IRIDESCENCE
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
#endif`,jh=`#ifdef USE_BUMPMAP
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
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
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
#endif`,au=`#define PI 3.141592653589793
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
} // validated`,ou=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lu=`vec3 transformedNormal = objectNormal;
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
#endif`,cu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fu="gl_FragColor = linearToOutputTexel( gl_FragColor );",pu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mu=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_u=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xu=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wu=`#ifdef USE_GRADIENTMAP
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
}`,Tu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ru=`uniform bool receiveShadow;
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
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ku=`PhysicalMaterial material;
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
#endif`,Nu=`struct PhysicalMaterial {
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
}`,Uu=`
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
#endif`,Ou=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yu=`#if defined( USE_POINTS_UV )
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
#endif`,qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ku=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$u=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ju=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ju=`#ifdef USE_MORPHTARGETS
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
#endif`,Qu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,td=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rd=`#ifdef USE_NORMALMAP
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
#endif`,ad=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ld=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ud=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,md=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Md=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sd=`float getShadowMask() {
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
}`,yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bd=`#ifdef USE_SKINNING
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
#endif`,wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Td=`#ifdef USE_SKINNING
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
#endif`,Ed=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ad=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pd=`#ifdef USE_TRANSMISSION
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
#endif`,Ld=`#ifdef USE_TRANSMISSION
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
#endif`,Id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Od=`uniform sampler2D t2D;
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
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hd=`#include <common>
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
}`,Vd=`#if DEPTH_PACKING == 3200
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
}`,Wd=`#define DISTANCE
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
}`,Xd=`#define DISTANCE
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`uniform float scale;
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
}`,Kd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,jd=`uniform vec3 diffuse;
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
}`,Jd=`#define LAMBERT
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
}`,Qd=`#define LAMBERT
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
}`,tf=`#define MATCAP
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
}`,ef=`#define MATCAP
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
}`,nf=`#define NORMAL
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
}`,sf=`#define NORMAL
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
}`,rf=`#define PHONG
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
}`,af=`#define PHONG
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
}`,of=`#define STANDARD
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
}`,lf=`#define STANDARD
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
}`,cf=`#define TOON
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
}`,hf=`#define TOON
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
}`,uf=`uniform float size;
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
}`,df=`uniform vec3 diffuse;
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
}`,ff=`#include <common>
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
}`,pf=`uniform vec3 color;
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
}`,mf=`uniform float rotation;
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
}`,gf=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Oh,alphahash_pars_fragment:Fh,alphamap_fragment:zh,alphamap_pars_fragment:Gh,alphatest_fragment:Bh,alphatest_pars_fragment:Hh,aomap_fragment:Vh,aomap_pars_fragment:Wh,batching_pars_vertex:Xh,batching_vertex:Yh,begin_vertex:qh,beginnormal_vertex:Zh,bsdfs:Kh,iridescence_fragment:$h,bumpmap_pars_fragment:jh,clipping_planes_fragment:Jh,clipping_planes_pars_fragment:Qh,clipping_planes_pars_vertex:tu,clipping_planes_vertex:eu,color_fragment:iu,color_pars_fragment:nu,color_pars_vertex:su,color_vertex:ru,common:au,cube_uv_reflection_fragment:ou,defaultnormal_vertex:lu,displacementmap_pars_vertex:cu,displacementmap_vertex:hu,emissivemap_fragment:uu,emissivemap_pars_fragment:du,colorspace_fragment:fu,colorspace_pars_fragment:pu,envmap_fragment:mu,envmap_common_pars_fragment:gu,envmap_pars_fragment:_u,envmap_pars_vertex:vu,envmap_physical_pars_fragment:Cu,envmap_vertex:xu,fog_vertex:Mu,fog_pars_vertex:Su,fog_fragment:yu,fog_pars_fragment:bu,gradientmap_pars_fragment:wu,lightmap_pars_fragment:Tu,lights_lambert_fragment:Eu,lights_lambert_pars_fragment:Au,lights_pars_begin:Ru,lights_toon_fragment:Pu,lights_toon_pars_fragment:Lu,lights_phong_fragment:Iu,lights_phong_pars_fragment:Du,lights_physical_fragment:ku,lights_physical_pars_fragment:Nu,lights_fragment_begin:Uu,lights_fragment_maps:Ou,lights_fragment_end:Fu,logdepthbuf_fragment:zu,logdepthbuf_pars_fragment:Gu,logdepthbuf_pars_vertex:Bu,logdepthbuf_vertex:Hu,map_fragment:Vu,map_pars_fragment:Wu,map_particle_fragment:Xu,map_particle_pars_fragment:Yu,metalnessmap_fragment:qu,metalnessmap_pars_fragment:Zu,morphinstance_vertex:Ku,morphcolor_vertex:$u,morphnormal_vertex:ju,morphtarget_pars_vertex:Ju,morphtarget_vertex:Qu,normal_fragment_begin:td,normal_fragment_maps:ed,normal_pars_fragment:id,normal_pars_vertex:nd,normal_vertex:sd,normalmap_pars_fragment:rd,clearcoat_normal_fragment_begin:ad,clearcoat_normal_fragment_maps:od,clearcoat_pars_fragment:ld,iridescence_pars_fragment:cd,opaque_fragment:hd,packing:ud,premultiplied_alpha_fragment:dd,project_vertex:fd,dithering_fragment:pd,dithering_pars_fragment:md,roughnessmap_fragment:gd,roughnessmap_pars_fragment:_d,shadowmap_pars_fragment:vd,shadowmap_pars_vertex:xd,shadowmap_vertex:Md,shadowmask_pars_fragment:Sd,skinbase_vertex:yd,skinning_pars_vertex:bd,skinning_vertex:wd,skinnormal_vertex:Td,specularmap_fragment:Ed,specularmap_pars_fragment:Ad,tonemapping_fragment:Rd,tonemapping_pars_fragment:Cd,transmission_fragment:Pd,transmission_pars_fragment:Ld,uv_pars_fragment:Id,uv_pars_vertex:Dd,uv_vertex:kd,worldpos_vertex:Nd,background_vert:Ud,background_frag:Od,backgroundCube_vert:Fd,backgroundCube_frag:zd,cube_vert:Gd,cube_frag:Bd,depth_vert:Hd,depth_frag:Vd,distanceRGBA_vert:Wd,distanceRGBA_frag:Xd,equirect_vert:Yd,equirect_frag:qd,linedashed_vert:Zd,linedashed_frag:Kd,meshbasic_vert:$d,meshbasic_frag:jd,meshlambert_vert:Jd,meshlambert_frag:Qd,meshmatcap_vert:tf,meshmatcap_frag:ef,meshnormal_vert:nf,meshnormal_frag:sf,meshphong_vert:rf,meshphong_frag:af,meshphysical_vert:of,meshphysical_frag:lf,meshtoon_vert:cf,meshtoon_frag:hf,points_vert:uf,points_frag:df,shadow_vert:ff,shadow_frag:pf,sprite_vert:mf,sprite_frag:gf},ft={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},si={basic:{uniforms:Ie([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ie([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ie([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ie([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ie([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ie([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ie([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ie([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ie([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ie([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ie([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ie([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ie([ft.lights,ft.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};si.physical={uniforms:Ie([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const ks={r:0,b:0,g:0},qi=new li,_f=new ce;function vf(s,t,e,i,n,r,a){const o=new pt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=m(x);v===null?p(o,c):v&&v.isColor&&(p(v,1),M=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===er)?(h===void 0&&(h=new it(new Vt(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:zn(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),qi.copy(M.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_f.makeRotationFromEuler(qi)),h.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ne,(d!==v||u!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new it(new hn(2,2),new Me({name:"BackgroundMaterial",uniforms:zn(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(ks,Kl(s)),i.buffers.color.setClear(ks.r,ks.g,ks.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:_,addToRenderList:g}}function xf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,a=!1;function o(S,E,P,L,I){let k=!1;const O=d(L,P,E);r!==O&&(r=O,l(r.object)),k=f(S,L,P,I),k&&m(S,L,P,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(S,E,P,L),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,E,P){const L=P.wireframe===!0;let I=i[S.id];I===void 0&&(I={},i[S.id]=I);let k=I[E.id];k===void 0&&(k={},I[E.id]=k);let O=k[L];return O===void 0&&(O=u(c()),k[L]=O),O}function u(S){const E=[],P=[],L=[];for(let I=0;I<e;I++)E[I]=0,P[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:L,object:S,attributes:{},index:null}}function f(S,E,P,L){const I=r.attributes,k=E.attributes;let O=0;const W=P.getAttributes();for(const B in W)if(W[B].location>=0){const nt=I[B];let Z=k[B];if(Z===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),nt===void 0||nt.attribute!==Z||Z&&nt.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function m(S,E,P,L){const I={},k=E.attributes;let O=0;const W=P.getAttributes();for(const B in W)if(W[B].location>=0){let nt=k[B];nt===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor));const Z={};Z.attribute=nt,nt&&nt.data&&(Z.data=nt.data),I[B]=Z,O++}r.attributes=I,r.attributesNum=O,r.index=L}function _(){const S=r.newAttributes;for(let E=0,P=S.length;E<P;E++)S[E]=0}function g(S){p(S,0)}function p(S,E){const P=r.newAttributes,L=r.enabledAttributes,I=r.attributeDivisors;P[S]=1,L[S]===0&&(s.enableVertexAttribArray(S),L[S]=1),I[S]!==E&&(s.vertexAttribDivisor(S,E),I[S]=E)}function x(){const S=r.newAttributes,E=r.enabledAttributes;for(let P=0,L=E.length;P<L;P++)E[P]!==S[P]&&(s.disableVertexAttribArray(P),E[P]=0)}function M(S,E,P,L,I,k,O){O===!0?s.vertexAttribIPointer(S,E,P,I,k):s.vertexAttribPointer(S,E,P,L,I,k)}function v(S,E,P,L){_();const I=L.attributes,k=P.getAttributes(),O=E.defaultAttributeValues;for(const W in k){const B=k[W];if(B.location>=0){let J=I[W];if(J===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){const nt=J.normalized,Z=J.itemSize,vt=t.get(J);if(vt===void 0)continue;const It=vt.buffer,X=vt.type,et=vt.bytesPerElement,dt=X===s.INT||X===s.UNSIGNED_INT||J.gpuType===ka;if(J.isInterleavedBufferAttribute){const ct=J.data,Dt=ct.stride,Nt=J.offset;if(ct.isInstancedInterleavedBuffer){for(let Ot=0;Ot<B.locationSize;Ot++)p(B.location+Ot,ct.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<B.locationSize;Ot++)g(B.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,It);for(let Ot=0;Ot<B.locationSize;Ot++)M(B.location+Ot,Z/B.locationSize,X,nt,Dt*et,(Nt+Z/B.locationSize*Ot)*et,dt)}else{if(J.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)p(B.location+ct,J.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ct=0;ct<B.locationSize;ct++)g(B.location+ct);s.bindBuffer(s.ARRAY_BUFFER,It);for(let ct=0;ct<B.locationSize;ct++)M(B.location+ct,Z/B.locationSize,X,nt,Z*et,Z/B.locationSize*ct*et,dt)}}else if(O!==void 0){const nt=O[W];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(B.location,nt);break;case 3:s.vertexAttrib3fv(B.location,nt);break;case 4:s.vertexAttrib4fv(B.location,nt);break;default:s.vertexAttrib1fv(B.location,nt)}}}}x()}function R(){A();for(const S in i){const E=i[S];for(const P in E){const L=E[P];for(const I in L)h(L[I].object),delete L[I];delete E[P]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const E=i[S.id];for(const P in E){const L=E[P];for(const I in L)h(L[I].object),delete L[I];delete E[P]}delete i[S.id]}function w(S){for(const E in i){const P=i[E];if(P[S.id]===void 0)continue;const L=P[S.id];for(const I in L)h(L[I].object),delete L[I];delete P[S.id]}}function A(){y(),a=!0,r!==n&&(r=n,l(r.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Mf(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,d){d!==0&&(s.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,i,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];e.update(m,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Sf(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(w){return!(w!==Qe&&i.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const A=w===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ai&&i.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Si&&!A)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:R,maxSamples:b}}function yf(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Ji,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!n||m===null||m.length===0||r&&!g)r?h(null):l();else{const x=r?0:i,M=x*4;let v=p.clippingState||null;c.value=v,v=h(m,u,M,f);for(let R=0;R!==M;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(d[M]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function bf(s){let t=new WeakMap;function e(a,o){return o===ta?a.mapping=kn:o===ea&&(a.mapping=Nn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ta||o===ea)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Dh(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",n),e(l.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Va extends $l{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Pn=4,Io=[.125,.215,.35,.446,.526,.582],en=20,Rr=new Va,Do=new pt;let Cr=null,Pr=0,Lr=0,Ir=!1;const Qi=(1+Math.sqrt(5))/2,Tn=1/Qi,ko=[new N(-Qi,Tn,0),new N(Qi,Tn,0),new N(-Tn,0,Qi),new N(Tn,0,Qi),new N(0,Qi,-Tn),new N(0,Qi,Tn),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Ca{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Cr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Lr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cr,Pr,Lr),this._renderer.xr.enabled=Ir,t.scissorTest=!1,Ns(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kn||t.mapping===Nn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Lr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:wi,format:Qe,colorSpace:Hn,depthBuffer:!1},n=No(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=No(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wf(r)),this._blurMaterial=Tf(r,t,e)}return n}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,Rr)}_sceneToCubeUV(t,e,i,n){const o=new Ve(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Do),h.toneMapping=Fi,h.autoClear=!1;const f=new Fn({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),m=new it(new Vt,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Do),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const M=this._cubeSize;Ns(n,x*M,p>2?M:0,M,M),h.setRenderTarget(n),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===kn||t.mapping===Nn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uo());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Ns(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Rr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ko[(n-r-1)%ko.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new it(this._lodPlanes[n],l),u=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*en-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):en;g>en&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${en}`);const p=[];let x=0;for(let w=0;w<en;++w){const A=w/_,y=Math.exp(-A*A/2);p.push(y),w===0?x+=y:w<g&&(x+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const v=this._sizeLods[n],R=3*v*(n>M-Pn?n-M+Pn:0),b=4*(this._cubeSize-v);Ns(e,R,b,3*v,2*v),c.setRenderTarget(e),c.render(d,Rr)}}function wf(s){const t=[],e=[],i=[];let n=s;const r=s-Pn+1+Io.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let c=1/o;a>s-Pn?c=Io[a-s+Pn-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){const w=b%3*2/3-1,A=b>2?0:-1,y=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];x.set(y,_*m*b),M.set(u,g*m*b);const S=[b,b,b,b,b,b];v.set(S,p*m*b)}const R=new ae;R.setAttribute("position",new ve(x,_)),R.setAttribute("uv",new ve(M,g)),R.setAttribute("faceIndex",new ve(v,p)),t.push(R),n>Pn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function No(s,t,e){const i=new ei(s,t,e);return i.texture.mapping=er,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ns(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Tf(s,t,e){const i=new Float32Array(en),n=new N(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:en,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Wa(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Uo(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wa(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Oo(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Wa(){return`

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
	`}function Ef(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===ta||c===ea,h=c===kn||c===Nn;if(l||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ca(s)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Ca(s)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function n(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Af(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&is("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Rf(s,t,e,i){const n={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",a),delete n[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const m in u)t.update(u[m],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],s.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const R=x[M+0],b=x[M+1],w=x[M+2];u.push(R,b,b,w,w,R)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const R=M+0,b=M+1,w=M+2;u.push(R,b,b,w,w,R)}}else return;const g=new(Hl(u)?Zl:ql)(u,1);g.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Cf(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function l(u,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,u*a,m),e.update(f,i,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*_[x];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Pf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Lf(s,t,e){const i=new WeakMap,n=new fe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let R=o.attributes.position.count*v,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*b*4*d),A=new Wl(w,R,b,d);A.type=Si,A.needsUpdate=!0;const y=v*4;for(let E=0;E<d;E++){const P=p[E],L=x[E],I=M[E],k=R*b*4*E;for(let O=0;O<P.count;O++){const W=O*y;m===!0&&(n.fromBufferAttribute(P,O),w[k+W+0]=n.x,w[k+W+1]=n.y,w[k+W+2]=n.z,w[k+W+3]=0),_===!0&&(n.fromBufferAttribute(L,O),w[k+W+4]=n.x,w[k+W+5]=n.y,w[k+W+6]=n.z,w[k+W+7]=0),g===!0&&(n.fromBufferAttribute(I,O),w[k+W+8]=n.x,w[k+W+9]=n.y,w[k+W+10]=n.z,w[k+W+11]=I.itemSize===4?n.w:1)}}u={count:d,texture:A,size:new bt(R,b)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function If(s,t,e,i){let n=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,d=t.get(c,h);if(n.get(d)!==l&&(t.update(d),n.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;n.get(u)!==l&&(u.update(),n.set(u,l))}return d}function a(){n=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Ql extends ke{constructor(t,e,i,n,r,a,o,c,l,h=Ln){if(h!==Ln&&h!==On)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ln&&(i=rn),i===void 0&&h===On&&(i=Un),super(null,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ti,this.minFilter=c!==void 0?c:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const tc=new ke,Fo=new Ql(1,1),ec=new Wl,ic=new vh,nc=new jl,zo=[],Go=[],Bo=new Float32Array(16),Ho=new Float32Array(9),Vo=new Float32Array(4);function Xn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=zo[n];if(r===void 0&&(r=new Float32Array(n),zo[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ye(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function nr(s,t){let e=Go[t];e===void 0&&(e=new Int32Array(t),Go[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Df(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function kf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2fv(this.addr,t),be(e,t)}}function Nf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;s.uniform3fv(this.addr,t),be(e,t)}}function Uf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4fv(this.addr,t),be(e,t)}}function Of(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;Vo.set(i),s.uniformMatrix2fv(this.addr,!1,Vo),be(e,i)}}function Ff(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;Ho.set(i),s.uniformMatrix3fv(this.addr,!1,Ho),be(e,i)}}function zf(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;Bo.set(i),s.uniformMatrix4fv(this.addr,!1,Bo),be(e,i)}}function Gf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2iv(this.addr,t),be(e,t)}}function Hf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;s.uniform3iv(this.addr,t),be(e,t)}}function Vf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4iv(this.addr,t),be(e,t)}}function Wf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Xf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;s.uniform2uiv(this.addr,t),be(e,t)}}function Yf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;s.uniform3uiv(this.addr,t),be(e,t)}}function qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;s.uniform4uiv(this.addr,t),be(e,t)}}function Zf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Fo.compareFunction=Gl,r=Fo):r=tc,e.setTexture2D(t||r,n)}function Kf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||ic,n)}function $f(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||nc,n)}function jf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ec,n)}function Jf(s){switch(s){case 5126:return Df;case 35664:return kf;case 35665:return Nf;case 35666:return Uf;case 35674:return Of;case 35675:return Ff;case 35676:return zf;case 5124:case 35670:return Gf;case 35667:case 35671:return Bf;case 35668:case 35672:return Hf;case 35669:case 35673:return Vf;case 5125:return Wf;case 36294:return Xf;case 36295:return Yf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Zf;case 35679:case 36299:case 36307:return Kf;case 35680:case 36300:case 36308:case 36293:return $f;case 36289:case 36303:case 36311:case 36292:return jf}}function Qf(s,t){s.uniform1fv(this.addr,t)}function tp(s,t){const e=Xn(t,this.size,2);s.uniform2fv(this.addr,e)}function ep(s,t){const e=Xn(t,this.size,3);s.uniform3fv(this.addr,e)}function ip(s,t){const e=Xn(t,this.size,4);s.uniform4fv(this.addr,e)}function np(s,t){const e=Xn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function sp(s,t){const e=Xn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function rp(s,t){const e=Xn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ap(s,t){s.uniform1iv(this.addr,t)}function op(s,t){s.uniform2iv(this.addr,t)}function lp(s,t){s.uniform3iv(this.addr,t)}function cp(s,t){s.uniform4iv(this.addr,t)}function hp(s,t){s.uniform1uiv(this.addr,t)}function up(s,t){s.uniform2uiv(this.addr,t)}function dp(s,t){s.uniform3uiv(this.addr,t)}function fp(s,t){s.uniform4uiv(this.addr,t)}function pp(s,t,e){const i=this.cache,n=t.length,r=nr(e,n);ye(i,r)||(s.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||tc,r[a])}function mp(s,t,e){const i=this.cache,n=t.length,r=nr(e,n);ye(i,r)||(s.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||ic,r[a])}function gp(s,t,e){const i=this.cache,n=t.length,r=nr(e,n);ye(i,r)||(s.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||nc,r[a])}function _p(s,t,e){const i=this.cache,n=t.length,r=nr(e,n);ye(i,r)||(s.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ec,r[a])}function vp(s){switch(s){case 5126:return Qf;case 35664:return tp;case 35665:return ep;case 35666:return ip;case 35674:return np;case 35675:return sp;case 35676:return rp;case 5124:case 35670:return ap;case 35667:case 35671:return op;case 35668:case 35672:return lp;case 35669:case 35673:return cp;case 5125:return hp;case 36294:return up;case 36295:return dp;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return pp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return _p}}class xp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jf(e.type)}}class Mp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vp(e.type)}}class Sp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Dr=/(\w+)(\])?(\[|\.)?/g;function Wo(s,t){s.seq.push(t),s.map[t.id]=t}function yp(s,t,e){const i=s.name,n=i.length;for(Dr.lastIndex=0;;){const r=Dr.exec(i),a=Dr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Wo(e,l===void 0?new xp(o,s,t):new Mp(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Sp(o),Wo(e,d)),e=d}}}class Ks{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);yp(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Xo(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const bp=37297;let wp=0;function Tp(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Yo=new zt;function Ep(s){Zt._getMatrix(Yo,Zt.workingColorSpace,s);const t=`mat3( ${Yo.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case ir:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function qo(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Tp(s.getShaderSource(t),a)}else return n}function Ap(s,t){const e=Ep(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rp(s,t){let e;switch(t){case bl:e="Linear";break;case wl:e="Reinhard";break;case Tl:e="Cineon";break;case Da:e="ACESFilmic";break;case El:e="AgX";break;case Al:e="Neutral";break;case Uc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Us=new N;function Cp(){Zt.getLuminanceCoefficients(Us);const s=Us.x.toFixed(4),t=Us.y.toFixed(4),e=Us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function Lp(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ip(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ns(s){return s!==""}function Zo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ko(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(s){return s.replace(Dp,Np)}const kp=new Map;function Np(s,t){let e=Gt[t];if(e===void 0){const i=kp.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pa(e)}const Up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $o(s){return s.replace(Up,Op)}function Op(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function jo(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Fp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function zp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case kn:case Nn:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Nn:t="ENVMAP_MODE_REFRACTION";break}return t}function Bp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yl:t="ENVMAP_BLENDING_MULTIPLY";break;case kc:t="ENVMAP_BLENDING_MIX";break;case Nc:t="ENVMAP_BLENDING_ADD";break}return t}function Hp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Vp(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Fp(e),l=zp(e),h=Gp(e),d=Bp(e),u=Hp(e),f=Pp(e),m=Lp(r),_=n.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ns).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ns).join(`
`),p.length>0&&(p+=`
`)):(g=[jo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),p=[jo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?Rp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Ap("linearToOutputTexel",e.outputColorSpace),Cp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ns).join(`
`)),a=Pa(a),a=Zo(a,e),a=Ko(a,e),o=Pa(o),o=Zo(o,e),o=Ko(o,e),a=$o(a),o=$o(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===co?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===co?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+a,v=x+p+o,R=Xo(n,n.VERTEX_SHADER,M),b=Xo(n,n.FRAGMENT_SHADER,v);n.attachShader(_,R),n.attachShader(_,b),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function w(E){if(s.debug.checkShaderErrors){const P=n.getProgramInfoLog(_).trim(),L=n.getShaderInfoLog(R).trim(),I=n.getShaderInfoLog(b).trim();let k=!0,O=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,R,b);else{const W=qo(n,R,"vertex"),B=qo(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+W+`
`+B)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||I==="")&&(O=!1);O&&(E.diagnostics={runnable:k,programLog:P,vertexShader:{log:L,prefix:g},fragmentShader:{log:I,prefix:p}})}n.deleteShader(R),n.deleteShader(b),A=new Ks(n,_),y=Ip(n,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(_,bp)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=b,this}let Wp=0;class Xp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Yp(t),e.set(t,i)),i}}class Yp{constructor(t){this.id=Wp++,this.code=t,this.usedTimes=0}}function qp(s,t,e,i,n,r,a){const o=new Xl,c=new Xp,l=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,E,P,L){const I=P.fog,k=L.geometry,O=y.isMeshStandardMaterial?P.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||O),B=W&&W.mapping===er?W.image.height:null,J=m[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=nt!==void 0?nt.length:0;let vt=0;k.morphAttributes.position!==void 0&&(vt=1),k.morphAttributes.normal!==void 0&&(vt=2),k.morphAttributes.color!==void 0&&(vt=3);let It,X,et,dt;if(J){const Xt=si[J];It=Xt.vertexShader,X=Xt.fragmentShader}else It=y.vertexShader,X=y.fragmentShader,c.update(y),et=c.getVertexShaderID(y),dt=c.getFragmentShaderID(y);const ct=s.getRenderTarget(),Dt=s.state.buffers.depth.getReversed(),Nt=L.isInstancedMesh===!0,Ot=L.isBatchedMesh===!0,se=!!y.map,Wt=!!y.matcap,ue=!!W,F=!!y.aoMap,we=!!y.lightMap,Bt=!!y.bumpMap,Ht=!!y.normalMap,kt=!!y.displacementMap,ie=!!y.emissiveMap,Pt=!!y.metalnessMap,D=!!y.roughnessMap,T=y.anisotropy>0,V=y.clearcoat>0,j=y.dispersion>0,tt=y.iridescence>0,K=y.sheen>0,wt=y.transmission>0,mt=T&&!!y.anisotropyMap,Mt=V&&!!y.clearcoatMap,qt=V&&!!y.clearcoatNormalMap,st=V&&!!y.clearcoatRoughnessMap,St=tt&&!!y.iridescenceMap,ut=tt&&!!y.iridescenceThicknessMap,ht=K&&!!y.sheenColorMap,ot=K&&!!y.sheenRoughnessMap,yt=!!y.specularMap,xt=!!y.specularColorMap,Tt=!!y.specularIntensityMap,U=wt&&!!y.transmissionMap,Q=wt&&!!y.thicknessMap,H=!!y.gradientMap,$=!!y.alphaMap,rt=y.alphaTest>0,at=!!y.alphaHash,Lt=!!y.extensions;let Jt=Fi;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Jt=s.toneMapping);const he={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:X,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:dt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&L._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&L.instanceColor!==null,instancingMorph:Nt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Hn,alphaToCoverage:!!y.alphaToCoverage,map:se,matcap:Wt,envMap:ue,envMapMode:ue&&W.mapping,envMapCubeUVHeight:B,aoMap:F,lightMap:we,bumpMap:Bt,normalMap:Ht,displacementMap:u&&kt,emissiveMap:ie,normalMapObjectSpace:Ht&&y.normalMapType===Gc,normalMapTangentSpace:Ht&&y.normalMapType===zl,metalnessMap:Pt,roughnessMap:D,anisotropy:T,anisotropyMap:mt,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:qt,clearcoatRoughnessMap:st,dispersion:j,iridescence:tt,iridescenceMap:St,iridescenceThicknessMap:ut,sheen:K,sheenColorMap:ht,sheenRoughnessMap:ot,specularMap:yt,specularColorMap:xt,specularIntensityMap:Tt,transmission:wt,transmissionMap:U,thicknessMap:Q,gradientMap:H,opaque:y.transparent===!1&&y.blending===sn&&y.alphaToCoverage===!1,alphaMap:$,alphaTest:rt,alphaHash:at,combine:y.combine,mapUv:se&&_(y.map.channel),aoMapUv:F&&_(y.aoMap.channel),lightMapUv:we&&_(y.lightMap.channel),bumpMapUv:Bt&&_(y.bumpMap.channel),normalMapUv:Ht&&_(y.normalMap.channel),displacementMapUv:kt&&_(y.displacementMap.channel),emissiveMapUv:ie&&_(y.emissiveMap.channel),metalnessMapUv:Pt&&_(y.metalnessMap.channel),roughnessMapUv:D&&_(y.roughnessMap.channel),anisotropyMapUv:mt&&_(y.anisotropyMap.channel),clearcoatMapUv:Mt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:ot&&_(y.sheenRoughnessMap.channel),specularMapUv:yt&&_(y.specularMap.channel),specularColorMapUv:xt&&_(y.specularColorMap.channel),specularIntensityMapUv:Tt&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:Q&&_(y.thicknessMap.channel),alphaMapUv:$&&_(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ht||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(se||$),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Jt,decodeVideoTexture:se&&y.map.isVideoTexture===!0&&Zt.getTransfer(y.map.colorSpace)===ne,decodeVideoTextureEmissive:ie&&y.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(y.emissiveMap.colorSpace)===ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===De,flipSided:y.side===Pe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Lt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&y.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const E in y.defines)S.push(E),S.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const S=m[y.type];let E;if(S){const P=si[S];E=us.clone(P.uniforms)}else E=y.uniforms;return E}function R(y,S){let E;for(let P=0,L=h.length;P<L;P++){const I=h[P];if(I.cacheKey===S){E=I,++E.usedTimes;break}}return E===void 0&&(E=new Vp(s,S,y,r),h.push(E)),E}function b(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function w(y){c.remove(y)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:A}}function Zp(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Kp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Jo(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Qo(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d,u,f,m,_,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function o(d,u,f,m,_,g){const p=a(d,u,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function c(d,u,f,m,_,g){const p=a(d,u,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Kp),i.length>1&&i.sort(u||Jo),n.length>1&&n.sort(u||Jo)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:c,finish:h,sort:l}}function $p(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new Qo,s.set(i,[a])):n>=r.length?(a=new Qo,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function jp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new pt};break;case"SpotLight":e={position:new N,direction:new N,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Jp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Qp=0;function t0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function e0(s){const t=new jp,e=Jp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const n=new N,r=new ce,a=new ce;function o(l){let h=0,d=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,M=0,v=0,R=0,b=0,w=0;l.sort(t0);for(let y=0,S=l.length;y<S;y++){const E=l[y],P=E.color,L=E.intensity,I=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=P.r*L,d+=P.g*L,u+=P.b*L;else if(E.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(E.sh.coefficients[O],L);w++}else if(E.isDirectionalLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const W=E.shadow,B=e.get(E);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=E.shadow.matrix,x++}i.directional[f]=O,f++}else if(E.isSpotLight){const O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(P).multiplyScalar(L),O.distance=I,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,i.spot[_]=O;const W=E.shadow;if(E.map&&(i.spotLightMap[R]=E.map,R++,W.updateMatrices(E),E.castShadow&&b++),i.spotLightMatrix[_]=W.matrix,E.castShadow){const B=e.get(E);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=k,v++}_++}else if(E.isRectAreaLight){const O=t.get(E);O.color.copy(P).multiplyScalar(L),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=O,g++}else if(E.isPointLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){const W=E.shadow,B=e.get(E);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=E.shadow.matrix,M++}i.point[m]=O,m++}else if(E.isHemisphereLight){const O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(L),O.groundColor.copy(E.groundColor).multiplyScalar(L),i.hemi[p]=O,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const A=i.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==R||A.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=R,A.numLightProbes=w,i.version=Qp++)}function c(l,h){let d=0,u=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),d++}else if(M.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:i}}function tl(s){const t=new e0(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function i0(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new tl(s),t.set(n,[o])):r>=a.length?(o=new tl(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class n0 extends cn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class s0 extends cn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const r0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a0=`uniform sampler2D shadow_pass;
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
}`;function o0(s,t,e){let i=new Ha;const n=new bt,r=new bt,a=new fe,o=new n0({depthPacking:zc}),c=new s0,l={},h=e.maxTextureSize,d={[Gi]:Pe,[Pe]:Gi,[De]:De},u=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:r0,fragmentShader:a0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new ae;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new it(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let p=this.type;this.render=function(b,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const y=s.getRenderTarget(),S=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),P=s.state;P.setBlending(bi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=p!==vi&&this.type===vi,I=p===vi&&this.type!==vi;for(let k=0,O=b.length;k<O;k++){const W=b[k],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const J=B.getFrameExtents();if(n.multiply(J),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||L===!0||I===!0){const Z=this.type!==vi?{minFilter:ti,magFilter:ti}:{};B.map!==null&&B.map.dispose(),B.map=new ei(n.x,n.y,Z),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const nt=B.getViewportCount();for(let Z=0;Z<nt;Z++){const vt=B.getViewport(Z);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),P.viewport(a),B.updateMatrices(W,Z),i=B.getFrustum(),v(w,A,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===vi&&x(B,A),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(y,S,E)};function x(b,w){const A=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ei(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(w,null,A,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(w,null,A,f,_,null)}function M(b,w,A,y){let S=null;const E=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)S=E;else if(S=A.isPointLight===!0?c:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const P=S.uuid,L=w.uuid;let I=l[P];I===void 0&&(I={},l[P]=I);let k=I[L];k===void 0&&(k=S.clone(),I[L]=k,w.addEventListener("dispose",R)),S=k}if(S.visible=w.visible,S.wireframe=w.wireframe,y===vi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:d[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=s.properties.get(S);P.light=A}return S}function v(b,w,A,y,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===vi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const L=t.update(b),I=b.material;if(Array.isArray(I)){const k=L.groups;for(let O=0,W=k.length;O<W;O++){const B=k[O],J=I[B.materialIndex];if(J&&J.visible){const nt=M(b,J,y,S);b.onBeforeShadow(s,b,w,A,L,nt,B),s.renderBufferDirect(A,null,L,nt,b,B),b.onAfterShadow(s,b,w,A,L,nt,B)}}}else if(I.visible){const k=M(b,I,y,S);b.onBeforeShadow(s,b,w,A,L,k,null),s.renderBufferDirect(A,null,L,k,b,null),b.onAfterShadow(s,b,w,A,L,k,null)}}const P=b.children;for(let L=0,I=P.length;L<I;L++)v(P[L],w,A,y,S)}function R(b){b.target.removeEventListener("dispose",R);for(const A in l){const y=l[A],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const l0={[qr]:Zr,[Kr]:Jr,[$r]:Qr,[Dn]:jr,[Zr]:qr,[Jr]:Kr,[Qr]:$r,[jr]:Dn};function c0(s,t){function e(){let U=!1;const Q=new fe;let H=null;const $=new fe(0,0,0,0);return{setMask:function(rt){H!==rt&&!U&&(s.colorMask(rt,rt,rt,rt),H=rt)},setLocked:function(rt){U=rt},setClear:function(rt,at,Lt,Jt,he){he===!0&&(rt*=Jt,at*=Jt,Lt*=Jt),Q.set(rt,at,Lt,Jt),$.equals(Q)===!1&&(s.clearColor(rt,at,Lt,Jt),$.copy(Q))},reset:function(){U=!1,H=null,$.set(-1,0,0,0)}}}function i(){let U=!1,Q=!1,H=null,$=null,rt=null;return{setReversed:function(at){if(Q!==at){const Lt=t.get("EXT_clip_control");Q?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const Jt=rt;rt=null,this.setClear(Jt)}Q=at},getReversed:function(){return Q},setTest:function(at){at?ct(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(at){H!==at&&!U&&(s.depthMask(at),H=at)},setFunc:function(at){if(Q&&(at=l0[at]),$!==at){switch(at){case qr:s.depthFunc(s.NEVER);break;case Zr:s.depthFunc(s.ALWAYS);break;case Kr:s.depthFunc(s.LESS);break;case Dn:s.depthFunc(s.LEQUAL);break;case $r:s.depthFunc(s.EQUAL);break;case jr:s.depthFunc(s.GEQUAL);break;case Jr:s.depthFunc(s.GREATER);break;case Qr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=at}},setLocked:function(at){U=at},setClear:function(at){rt!==at&&(Q&&(at=1-at),s.clearDepth(at),rt=at)},reset:function(){U=!1,H=null,$=null,rt=null,Q=!1}}}function n(){let U=!1,Q=null,H=null,$=null,rt=null,at=null,Lt=null,Jt=null,he=null;return{setTest:function(Xt){U||(Xt?ct(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(Xt){Q!==Xt&&!U&&(s.stencilMask(Xt),Q=Xt)},setFunc:function(Xt,xe,pe){(H!==Xt||$!==xe||rt!==pe)&&(s.stencilFunc(Xt,xe,pe),H=Xt,$=xe,rt=pe)},setOp:function(Xt,xe,pe){(at!==Xt||Lt!==xe||Jt!==pe)&&(s.stencilOp(Xt,xe,pe),at=Xt,Lt=xe,Jt=pe)},setLocked:function(Xt){U=Xt},setClear:function(Xt){he!==Xt&&(s.clearStencil(Xt),he=Xt)},reset:function(){U=!1,Q=null,H=null,$=null,rt=null,at=null,Lt=null,Jt=null,he=null}}}const r=new e,a=new i,o=new n,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,R=null,b=null,w=new pt(0,0,0),A=0,y=!1,S=null,E=null,P=null,L=null,I=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,W=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=W>=2);let J=null,nt={};const Z=s.getParameter(s.SCISSOR_BOX),vt=s.getParameter(s.VIEWPORT),It=new fe().fromArray(Z),X=new fe().fromArray(vt);function et(U,Q,H,$){const rt=new Uint8Array(4),at=s.createTexture();s.bindTexture(U,at),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<H;Lt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(Q+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return at}const dt={};dt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),dt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),dt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(Dn),Bt(!1),Ht(so),ct(s.CULL_FACE),F(bi);function ct(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Dt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Nt(U,Q){return d[U]!==Q?(s.bindFramebuffer(U,Q),d[U]=Q,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Q),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ot(U,Q){let H=f,$=!1;if(U){H=u.get(Q),H===void 0&&(H=[],u.set(Q,H));const rt=U.textures;if(H.length!==rt.length||H[0]!==s.COLOR_ATTACHMENT0){for(let at=0,Lt=rt.length;at<Lt;at++)H[at]=s.COLOR_ATTACHMENT0+at;H.length=rt.length,$=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,$=!0);$&&s.drawBuffers(H)}function se(U){return m!==U?(s.useProgram(U),m=U,!0):!1}const Wt={[tn]:s.FUNC_ADD,[_c]:s.FUNC_SUBTRACT,[vc]:s.FUNC_REVERSE_SUBTRACT};Wt[xc]=s.MIN,Wt[Mc]=s.MAX;const ue={[Sc]:s.ZERO,[yc]:s.ONE,[bc]:s.SRC_COLOR,[Xr]:s.SRC_ALPHA,[Cc]:s.SRC_ALPHA_SATURATE,[Ac]:s.DST_COLOR,[Tc]:s.DST_ALPHA,[wc]:s.ONE_MINUS_SRC_COLOR,[Yr]:s.ONE_MINUS_SRC_ALPHA,[Rc]:s.ONE_MINUS_DST_COLOR,[Ec]:s.ONE_MINUS_DST_ALPHA,[Pc]:s.CONSTANT_COLOR,[Lc]:s.ONE_MINUS_CONSTANT_COLOR,[Ic]:s.CONSTANT_ALPHA,[Dc]:s.ONE_MINUS_CONSTANT_ALPHA};function F(U,Q,H,$,rt,at,Lt,Jt,he,Xt){if(U===bi){_===!0&&(Dt(s.BLEND),_=!1);return}if(_===!1&&(ct(s.BLEND),_=!0),U!==gc){if(U!==g||Xt!==y){if((p!==tn||v!==tn)&&(s.blendEquation(s.FUNC_ADD),p=tn,v=tn),Xt)switch(U){case sn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ls:s.blendFunc(s.ONE,s.ONE);break;case ro:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ao:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case sn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ls:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ro:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ao:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,M=null,R=null,b=null,w.set(0,0,0),A=0,g=U,y=Xt}return}rt=rt||Q,at=at||H,Lt=Lt||$,(Q!==p||rt!==v)&&(s.blendEquationSeparate(Wt[Q],Wt[rt]),p=Q,v=rt),(H!==x||$!==M||at!==R||Lt!==b)&&(s.blendFuncSeparate(ue[H],ue[$],ue[at],ue[Lt]),x=H,M=$,R=at,b=Lt),(Jt.equals(w)===!1||he!==A)&&(s.blendColor(Jt.r,Jt.g,Jt.b,he),w.copy(Jt),A=he),g=U,y=!1}function we(U,Q){U.side===De?Dt(s.CULL_FACE):ct(s.CULL_FACE);let H=U.side===Pe;Q&&(H=!H),Bt(H),U.blending===sn&&U.transparent===!1?F(bi):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const $=U.stencilWrite;o.setTest($),$&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(U){S!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),S=U)}function Ht(U){U!==pc?(ct(s.CULL_FACE),U!==E&&(U===so?s.cullFace(s.BACK):U===mc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),E=U}function kt(U){U!==P&&(O&&s.lineWidth(U),P=U)}function ie(U,Q,H){U?(ct(s.POLYGON_OFFSET_FILL),(L!==Q||I!==H)&&(s.polygonOffset(Q,H),L=Q,I=H)):Dt(s.POLYGON_OFFSET_FILL)}function Pt(U){U?ct(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function D(U){U===void 0&&(U=s.TEXTURE0+k-1),J!==U&&(s.activeTexture(U),J=U)}function T(U,Q,H){H===void 0&&(J===null?H=s.TEXTURE0+k-1:H=J);let $=nt[H];$===void 0&&($={type:void 0,texture:void 0},nt[H]=$),($.type!==U||$.texture!==Q)&&(J!==H&&(s.activeTexture(H),J=H),s.bindTexture(U,Q||dt[U]),$.type=U,$.texture=Q)}function V(){const U=nt[J];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(U){It.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),It.copy(U))}function ot(U){X.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function yt(U,Q){let H=l.get(Q);H===void 0&&(H=new WeakMap,l.set(Q,H));let $=H.get(U);$===void 0&&($=s.getUniformBlockIndex(Q,U.name),H.set(U,$))}function xt(U,Q){const $=l.get(Q).get(U);c.get(Q)!==$&&(s.uniformBlockBinding(Q,$,U.__bindingPointIndex),c.set(Q,$))}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,nt={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,R=null,b=null,w=new pt(0,0,0),A=0,y=!1,S=null,E=null,P=null,L=null,I=null,It.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Dt,bindFramebuffer:Nt,drawBuffers:Ot,useProgram:se,setBlending:F,setMaterial:we,setFlipSided:Bt,setCullFace:Ht,setLineWidth:kt,setPolygonOffset:ie,setScissorTest:Pt,activeTexture:D,bindTexture:T,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:St,texImage3D:ut,updateUBOMapping:yt,uniformBlockBinding:xt,texStorage2D:qt,texStorage3D:st,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Mt,scissor:ht,viewport:ot,reset:Tt}}function el(s,t,e,i){const n=h0(i);switch(e){case Il:return s*t;case kl:return s*t;case Nl:return s*t*2;case Ul:return s*t/n.components*n.byteLength;case Oa:return s*t/n.components*n.byteLength;case Ol:return s*t*2/n.components*n.byteLength;case Fa:return s*t*2/n.components*n.byteLength;case Dl:return s*t*3/n.components*n.byteLength;case Qe:return s*t*4/n.components*n.byteLength;case za:return s*t*4/n.components*n.byteLength;case Ws:case Xs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ys:case qs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sa:case aa:return Math.max(s,16)*Math.max(t,8)/4;case na:case ra:return Math.max(s,8)*Math.max(t,8)/2;case oa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case va:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case xa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Zs:case wa:case Ta:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fl:case Ea:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Aa:case Ra:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(s){switch(s){case Ai:case Cl:return{byteLength:1,components:1};case cs:case Pl:case wi:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case rn:case ka:case Si:return{byteLength:4,components:1};case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function u0(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return f?new OffscreenCanvas(D,T):Js("canvas")}function _(D,T,V){let j=1;const tt=Pt(D);if((tt.width>V||tt.height>V)&&(j=V/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(j*tt.width),wt=Math.floor(j*tt.height);d===void 0&&(d=m(K,wt));const mt=T?m(K,wt):d;return mt.width=K,mt.height=wt,mt.getContext("2d").drawImage(D,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+wt+")."),mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){s.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(D,T,V,j,tt=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=T;if(T===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),T===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGB8UI),V===s.UNSIGNED_SHORT&&(K=s.RGB16UI),V===s.UNSIGNED_INT&&(K=s.RGB32UI),V===s.BYTE&&(K=s.RGB8I),V===s.SHORT&&(K=s.RGB16I),V===s.INT&&(K=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),V===s.UNSIGNED_INT&&(K=s.RGBA32UI),V===s.BYTE&&(K=s.RGBA8I),V===s.SHORT&&(K=s.RGBA16I),V===s.INT&&(K=s.RGBA32I)),T===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),T===s.RGBA){const wt=tt?ir:Zt.getTransfer(j);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=wt===ne?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(D,T){let V;return D?T===null||T===rn||T===Un?V=s.DEPTH24_STENCIL8:T===Si?V=s.DEPTH32F_STENCIL8:T===cs&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rn||T===Un?V=s.DEPTH_COMPONENT24:T===Si?V=s.DEPTH_COMPONENT32F:T===cs&&(V=s.DEPTH_COMPONENT16),V}function R(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==ti&&D.minFilter!==oi?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function b(D){const T=D.target;T.removeEventListener("dispose",b),A(T),T.isVideoTexture&&h.delete(T)}function w(D){const T=D.target;T.removeEventListener("dispose",w),S(T)}function A(D){const T=i.get(D);if(T.__webglInit===void 0)return;const V=D.source,j=u.get(V);if(j){const tt=j[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(D),Object.keys(j).length===0&&u.delete(V)}i.remove(D)}function y(D){const T=i.get(D);s.deleteTexture(T.__webglTexture);const V=D.source,j=u.get(V);delete j[T.__cacheKey],a.memory.textures--}function S(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let tt=0;tt<T.__webglFramebuffer[j].length;tt++)s.deleteFramebuffer(T.__webglFramebuffer[j][tt]);else s.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)s.deleteFramebuffer(T.__webglFramebuffer[j]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=D.textures;for(let j=0,tt=V.length;j<tt;j++){const K=i.get(V[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(V[j])}i.remove(D)}let E=0;function P(){E=0}function L(){const D=E;return D>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+n.maxTextures),E+=1,D}function I(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function k(D,T){const V=i.get(D);if(D.isVideoTexture&&kt(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){const j=D.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,D,T);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function O(D,T){const V=i.get(D);if(D.version>0&&V.__version!==D.version){X(V,D,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function W(D,T){const V=i.get(D);if(D.version>0&&V.__version!==D.version){X(V,D,T);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function B(D,T){const V=i.get(D);if(D.version>0&&V.__version!==D.version){et(V,D,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}const J={[Ei]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[ia]:s.MIRRORED_REPEAT},nt={[ti]:s.NEAREST,[Oc]:s.NEAREST_MIPMAP_NEAREST,[gs]:s.NEAREST_MIPMAP_LINEAR,[oi]:s.LINEAR,[or]:s.LINEAR_MIPMAP_NEAREST,[nn]:s.LINEAR_MIPMAP_LINEAR},Z={[Bc]:s.NEVER,[qc]:s.ALWAYS,[Hc]:s.LESS,[Gl]:s.LEQUAL,[Vc]:s.EQUAL,[Yc]:s.GEQUAL,[Wc]:s.GREATER,[Xc]:s.NOTEQUAL};function vt(D,T){if(T.type===Si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===oi||T.magFilter===or||T.magFilter===gs||T.magFilter===nn||T.minFilter===oi||T.minFilter===or||T.minFilter===gs||T.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,J[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,J[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,J[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,nt[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,nt[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ti||T.minFilter!==gs&&T.minFilter!==nn||T.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function It(D,T){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",b));const j=T.source;let tt=u.get(j);tt===void 0&&(tt={},u.set(j,tt));const K=I(T);if(K!==D.__cacheKey){tt[K]===void 0&&(tt[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[K].usedTimes++;const wt=tt[D.__cacheKey];wt!==void 0&&(tt[D.__cacheKey].usedTimes--,wt.usedTimes===0&&y(T)),D.__cacheKey=K,D.__webglTexture=tt[K].texture}return V}function X(D,T,V){let j=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=s.TEXTURE_3D);const tt=It(D,T),K=T.source;e.bindTexture(j,D.__webglTexture,s.TEXTURE0+V);const wt=i.get(K);if(K.version!==wt.__version||tt===!0){e.activeTexture(s.TEXTURE0+V);const mt=Zt.getPrimaries(Zt.workingColorSpace),Mt=T.colorSpace===xi?null:Zt.getPrimaries(T.colorSpace),qt=T.colorSpace===xi||mt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let st=_(T.image,!1,n.maxTextureSize);st=ie(T,st);const St=r.convert(T.format,T.colorSpace),ut=r.convert(T.type);let ht=M(T.internalFormat,St,ut,T.colorSpace,T.isVideoTexture);vt(j,T);let ot;const yt=T.mipmaps,xt=T.isVideoTexture!==!0,Tt=wt.__version===void 0||tt===!0,U=K.dataReady,Q=R(T,st);if(T.isDepthTexture)ht=v(T.format===On,T.type),Tt&&(xt?e.texStorage2D(s.TEXTURE_2D,1,ht,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,ht,st.width,st.height,0,St,ut,null));else if(T.isDataTexture)if(yt.length>0){xt&&Tt&&e.texStorage2D(s.TEXTURE_2D,Q,ht,yt[0].width,yt[0].height);for(let H=0,$=yt.length;H<$;H++)ot=yt[H],xt?U&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,ot.width,ot.height,St,ut,ot.data):e.texImage2D(s.TEXTURE_2D,H,ht,ot.width,ot.height,0,St,ut,ot.data);T.generateMipmaps=!1}else xt?(Tt&&e.texStorage2D(s.TEXTURE_2D,Q,ht,st.width,st.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,St,ut,st.data)):e.texImage2D(s.TEXTURE_2D,0,ht,st.width,st.height,0,St,ut,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xt&&Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Q,ht,yt[0].width,yt[0].height,st.depth);for(let H=0,$=yt.length;H<$;H++)if(ot=yt[H],T.format!==Qe)if(St!==null)if(xt){if(U)if(T.layerUpdates.size>0){const rt=el(ot.width,ot.height,T.format,T.type);for(const at of T.layerUpdates){const Lt=ot.data.subarray(at*rt/ot.data.BYTES_PER_ELEMENT,(at+1)*rt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,at,ot.width,ot.height,1,St,Lt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ot.width,ot.height,st.depth,St,ot.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,ht,ot.width,ot.height,st.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ot.width,ot.height,st.depth,St,ut,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,H,ht,ot.width,ot.height,st.depth,0,St,ut,ot.data)}else{xt&&Tt&&e.texStorage2D(s.TEXTURE_2D,Q,ht,yt[0].width,yt[0].height);for(let H=0,$=yt.length;H<$;H++)ot=yt[H],T.format!==Qe?St!==null?xt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,ot.width,ot.height,St,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,H,ht,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?U&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,ot.width,ot.height,St,ut,ot.data):e.texImage2D(s.TEXTURE_2D,H,ht,ot.width,ot.height,0,St,ut,ot.data)}else if(T.isDataArrayTexture)if(xt){if(Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Q,ht,st.width,st.height,st.depth),U)if(T.layerUpdates.size>0){const H=el(st.width,st.height,T.format,T.type);for(const $ of T.layerUpdates){const rt=st.data.subarray($*H/st.data.BYTES_PER_ELEMENT,($+1)*H/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,St,ut,rt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,St,ut,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,st.width,st.height,st.depth,0,St,ut,st.data);else if(T.isData3DTexture)xt?(Tt&&e.texStorage3D(s.TEXTURE_3D,Q,ht,st.width,st.height,st.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,St,ut,st.data)):e.texImage3D(s.TEXTURE_3D,0,ht,st.width,st.height,st.depth,0,St,ut,st.data);else if(T.isFramebufferTexture){if(Tt)if(xt)e.texStorage2D(s.TEXTURE_2D,Q,ht,st.width,st.height);else{let H=st.width,$=st.height;for(let rt=0;rt<Q;rt++)e.texImage2D(s.TEXTURE_2D,rt,ht,H,$,0,St,ut,null),H>>=1,$>>=1}}else if(yt.length>0){if(xt&&Tt){const H=Pt(yt[0]);e.texStorage2D(s.TEXTURE_2D,Q,ht,H.width,H.height)}for(let H=0,$=yt.length;H<$;H++)ot=yt[H],xt?U&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,St,ut,ot):e.texImage2D(s.TEXTURE_2D,H,ht,St,ut,ot);T.generateMipmaps=!1}else if(xt){if(Tt){const H=Pt(st);e.texStorage2D(s.TEXTURE_2D,Q,ht,H.width,H.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,ut,st)}else e.texImage2D(s.TEXTURE_2D,0,ht,St,ut,st);g(T)&&p(j),wt.__version=K.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function et(D,T,V){if(T.image.length!==6)return;const j=It(D,T),tt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+V);const K=i.get(tt);if(tt.version!==K.__version||j===!0){e.activeTexture(s.TEXTURE0+V);const wt=Zt.getPrimaries(Zt.workingColorSpace),mt=T.colorSpace===xi?null:Zt.getPrimaries(T.colorSpace),Mt=T.colorSpace===xi||wt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const qt=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,St=[];for(let $=0;$<6;$++)!qt&&!st?St[$]=_(T.image[$],!0,n.maxCubemapSize):St[$]=st?T.image[$].image:T.image[$],St[$]=ie(T,St[$]);const ut=St[0],ht=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),yt=M(T.internalFormat,ht,ot,T.colorSpace),xt=T.isVideoTexture!==!0,Tt=K.__version===void 0||j===!0,U=tt.dataReady;let Q=R(T,ut);vt(s.TEXTURE_CUBE_MAP,T);let H;if(qt){xt&&Tt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Q,yt,ut.width,ut.height);for(let $=0;$<6;$++){H=St[$].mipmaps;for(let rt=0;rt<H.length;rt++){const at=H[rt];T.format!==Qe?ht!==null?xt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,at.width,at.height,ht,at.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,yt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,at.width,at.height,ht,ot,at.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,yt,at.width,at.height,0,ht,ot,at.data)}}}else{if(H=T.mipmaps,xt&&Tt){H.length>0&&Q++;const $=Pt(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Q,yt,$.width,$.height)}for(let $=0;$<6;$++)if(st){xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,St[$].width,St[$].height,ht,ot,St[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,yt,St[$].width,St[$].height,0,ht,ot,St[$].data);for(let rt=0;rt<H.length;rt++){const Lt=H[rt].image[$].image;xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,Lt.width,Lt.height,ht,ot,Lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,yt,Lt.width,Lt.height,0,ht,ot,Lt.data)}}else{xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ht,ot,St[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,yt,ht,ot,St[$]);for(let rt=0;rt<H.length;rt++){const at=H[rt];xt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,ht,ot,at.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,yt,ht,ot,at.image[$])}}}g(T)&&p(s.TEXTURE_CUBE_MAP),K.__version=tt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function dt(D,T,V,j,tt,K){const wt=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),Mt=M(V.internalFormat,wt,mt,V.colorSpace),qt=i.get(T),st=i.get(V);if(st.__renderTarget=T,!qt.__hasExternalTextures){const St=Math.max(1,T.width>>K),ut=Math.max(1,T.height>>K);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,Mt,St,ut,T.depth,0,wt,mt,null):e.texImage2D(tt,K,Mt,St,ut,0,wt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),Ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,tt,st.__webglTexture,0,Bt(T)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,tt,st.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(D,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){const j=T.depthTexture,tt=j&&j.isDepthTexture?j.type:null,K=v(T.stencilBuffer,tt),wt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=Bt(T);Ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,K,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,K,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,K,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,D)}else{const j=T.textures;for(let tt=0;tt<j.length;tt++){const K=j[tt],wt=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),Mt=M(K.internalFormat,wt,mt,K.colorSpace),qt=Bt(T);V&&Ht(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,Mt,T.width,T.height):Ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,Mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);const tt=j.__webglTexture,K=Bt(T);if(T.depthTexture.format===Ln)Ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(T.depthTexture.format===On)Ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Nt(D){const T=i.get(D),V=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const j=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=j}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Dt(T.__webglFramebuffer,D)}else if(V){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=s.createRenderbuffer(),ct(T.__webglDepthbuffer[j],D,!1);else{const tt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ct(T.__webglDepthbuffer,D,!1);else{const j=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(D,T,V){const j=i.get(D);T!==void 0&&dt(j.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Nt(D)}function se(D){const T=D.texture,V=i.get(D),j=i.get(T);D.addEventListener("dispose",w);const tt=D.textures,K=D.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=T.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)V.__webglFramebuffer[mt][Mt]=s.createFramebuffer()}else V.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)V.__webglFramebuffer[mt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(wt)for(let mt=0,Mt=tt.length;mt<Mt;mt++){const qt=i.get(tt[mt]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&Ht(D)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){const Mt=tt[mt];V.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);const qt=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),St=M(Mt.internalFormat,qt,st,Mt.colorSpace,D.isXRRenderTarget===!0),ut=Bt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,St,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),vt(s.TEXTURE_CUBE_MAP,T);for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)dt(V.__webglFramebuffer[mt][Mt],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Mt);else dt(V.__webglFramebuffer[mt],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let mt=0,Mt=tt.length;mt<Mt;mt++){const qt=tt[mt],st=i.get(qt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),vt(s.TEXTURE_2D,qt),dt(V.__webglFramebuffer,D,qt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),g(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),vt(mt,T),T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)dt(V.__webglFramebuffer[Mt],D,T,s.COLOR_ATTACHMENT0,mt,Mt);else dt(V.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,mt,0);g(T)&&p(mt),e.unbindTexture()}D.depthBuffer&&Nt(D)}function Wt(D){const T=D.textures;for(let V=0,j=T.length;V<j;V++){const tt=T[V];if(g(tt)){const K=x(D),wt=i.get(tt).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const ue=[],F=[];function we(D){if(D.samples>0){if(Ht(D)===!1){const T=D.textures,V=D.width,j=D.height;let tt=s.COLOR_BUFFER_BIT;const K=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=i.get(D),mt=T.length>1;if(mt)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);const qt=i.get(T[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,V,j,0,0,V,j,tt,s.NEAREST),c===!0&&(ue.length=0,F.length=0,ue.push(s.COLOR_ATTACHMENT0+Mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ue.push(K),F.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);const qt=i.get(T[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Bt(D){return Math.min(n.maxSamples,D.samples)}function Ht(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function kt(D){const T=a.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function ie(D,T){const V=D.colorSpace,j=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==Hn&&V!==xi&&(Zt.getTransfer(V)===ne?(j!==Qe||tt!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Pt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=Ot,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Ht}function d0(s,t){function e(i,n=xi){let r;const a=Zt.getTransfer(n);if(i===Ai)return s.UNSIGNED_BYTE;if(i===Na)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ll)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Cl)return s.BYTE;if(i===Pl)return s.SHORT;if(i===cs)return s.UNSIGNED_SHORT;if(i===ka)return s.INT;if(i===rn)return s.UNSIGNED_INT;if(i===Si)return s.FLOAT;if(i===wi)return s.HALF_FLOAT;if(i===Il)return s.ALPHA;if(i===Dl)return s.RGB;if(i===Qe)return s.RGBA;if(i===kl)return s.LUMINANCE;if(i===Nl)return s.LUMINANCE_ALPHA;if(i===Ln)return s.DEPTH_COMPONENT;if(i===On)return s.DEPTH_STENCIL;if(i===Ul)return s.RED;if(i===Oa)return s.RED_INTEGER;if(i===Ol)return s.RG;if(i===Fa)return s.RG_INTEGER;if(i===za)return s.RGBA_INTEGER;if(i===Ws||i===Xs||i===Ys||i===qs)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===na||i===sa||i===ra||i===aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oa||i===la||i===ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oa||i===la)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ca)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ha||i===ua||i===da||i===fa||i===pa||i===ma||i===ga||i===_a||i===va||i===xa||i===Ma||i===Sa||i===ya||i===ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ha)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ua)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===da)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ma)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ga)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_a)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===va)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ma)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ya)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ba)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zs||i===wa||i===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zs)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fl||i===Ea||i===Aa||i===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zs)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Un?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class f0 extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class $t extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const m0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g0=`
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

}`;class _0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ke,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Me({vertexShader:m0,fragmentShader:g0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v0 extends Vn{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const _=new _0,g=e.getContextAttributes();let p=null,x=null;const M=[],v=[],R=new bt;let b=null;const w=new Ve;w.viewport=new fe;const A=new Ve;A.viewport=new fe;const y=[w,A],S=new f0;let E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=M[X];return et===void 0&&(et=new kr,M[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=M[X];return et===void 0&&(et=new kr,M[X]=et),et.getGripSpace()},this.getHand=function(X){let et=M[X];return et===void 0&&(et=new kr,M[X]=et),et.getHandSpace()};function L(X){const et=v.indexOf(X.inputSource);if(et===-1)return;const dt=M[et];dt!==void 0&&(dt.update(X.inputSource,X.frame,l||a),dt.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",I),n.removeEventListener("inputsourceschange",k);for(let X=0;X<M.length;X++){const et=v[X];et!==null&&(v[X]=null,M[X].disconnect(et))}E=null,P=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,x=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",I),n.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),n.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ei(f.framebufferWidth,f.framebufferHeight,{format:Qe,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,dt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?On:Ln,dt=g.stencil?Un:rn);const Dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Dt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ei(u.textureWidth,u.textureHeight,{format:Qe,type:Ai,depthTexture:new Ql(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),It.setContext(n),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(X){for(let et=0;et<X.removed.length;et++){const dt=X.removed[et],ct=v.indexOf(dt);ct>=0&&(v[ct]=null,M[ct].disconnect(dt))}for(let et=0;et<X.added.length;et++){const dt=X.added[et];let ct=v.indexOf(dt);if(ct===-1){for(let Nt=0;Nt<M.length;Nt++)if(Nt>=v.length){v.push(dt),ct=Nt;break}else if(v[Nt]===null){v[Nt]=dt,ct=Nt;break}if(ct===-1)break}const Dt=M[ct];Dt&&Dt.connect(dt)}}const O=new N,W=new N;function B(X,et,dt){O.setFromMatrixPosition(et.matrixWorld),W.setFromMatrixPosition(dt.matrixWorld);const ct=O.distanceTo(W),Dt=et.projectionMatrix.elements,Nt=dt.projectionMatrix.elements,Ot=Dt[14]/(Dt[10]-1),se=Dt[14]/(Dt[10]+1),Wt=(Dt[9]+1)/Dt[5],ue=(Dt[9]-1)/Dt[5],F=(Dt[8]-1)/Dt[0],we=(Nt[8]+1)/Nt[0],Bt=Ot*F,Ht=Ot*we,kt=ct/(-F+we),ie=kt*-F;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ie),X.translateZ(kt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Dt[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Pt=Ot+kt,D=se+kt,T=Bt-ie,V=Ht+(ct-ie),j=Wt*se/D*Pt,tt=ue*se/D*Pt;X.projectionMatrix.makePerspective(T,V,j,tt,Pt,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function J(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let et=X.near,dt=X.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(dt=_.depthFar)),S.near=A.near=w.near=et,S.far=A.far=w.far=dt,(E!==S.near||P!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,P=S.far),w.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,S.layers.mask=w.layers.mask|A.layers.mask;const ct=X.parent,Dt=S.cameras;J(S,ct);for(let Nt=0;Nt<Dt.length;Nt++)J(Dt[Nt],ct);Dt.length===2?B(S,w,A):S.projectionMatrix.copy(w.projectionMatrix),nt(X,S,ct)};function nt(X,et,dt){dt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(dt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=hs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Z=null;function vt(X,et){if(h=et.getViewerPose(l||a),m=et,h!==null){const dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;dt.length!==S.cameras.length&&(S.cameras.length=0,ct=!0);for(let Nt=0;Nt<dt.length;Nt++){const Ot=dt[Nt];let se=null;if(f!==null)se=f.getViewport(Ot);else{const ue=d.getViewSubImage(u,Ot);se=ue.viewport,Nt===0&&(t.setRenderTargetTextures(x,ue.colorTexture,u.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(x))}let Wt=y[Nt];Wt===void 0&&(Wt=new Ve,Wt.layers.enable(Nt),Wt.viewport=new fe,y[Nt]=Wt),Wt.matrix.fromArray(Ot.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ot.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(se.x,se.y,se.width,se.height),Nt===0&&(S.matrix.copy(Wt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ct===!0&&S.cameras.push(Wt)}const Dt=n.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Nt=d.getDepthInformation(dt[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,n.renderState)}}for(let dt=0;dt<M.length;dt++){const ct=v[dt],Dt=M[dt];ct!==null&&Dt!==void 0&&Dt.update(ct,et,l||a)}Z&&Z(X,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),m=null}const It=new Jl;It.setAnimationLoop(vt),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}}const Zi=new li,x0=new ce;function M0(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Kl(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,Zi.copy(v),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),g.envMapRotation.value.setFromMatrix4(x0.makeRotationFromEuler(Zi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function S0(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;i.uniformBlockBinding(x,v)}function l(x,M){let v=n[x.id];v===void 0&&(m(x),v=h(x),n[x.id]=v,x.addEventListener("dispose",g));const R=M.program;i.updateUBOMapping(x,R);const b=t.render.frame;r[x.id]!==b&&(u(x),r[x.id]=b)}function h(x){const M=d();x.__bindingPointIndex=M;const v=s.createBuffer(),R=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=n[x.id],v=x.uniforms,R=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,w=v.length;b<w;b++){const A=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,S=A.length;y<S;y++){const E=A[y];if(f(E,b,y,R)===!0){const P=E.__offset,L=Array.isArray(E.value)?E.value:[E.value];let I=0;for(let k=0;k<L.length;k++){const O=L[k],W=_(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,P+I,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,M,v,R){const b=x.value,w=M+"_"+v;if(R[w]===void 0)return typeof b=="number"||typeof b=="boolean"?R[w]=b:R[w]=b.clone(),!0;{const A=R[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return R[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(x){const M=x.uniforms;let v=0;const R=16;for(let w=0,A=M.length;w<A;w++){const y=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,E=y.length;S<E;S++){const P=y[S],L=Array.isArray(P.value)?P.value:[P.value];for(let I=0,k=L.length;I<k;I++){const O=L[I],W=_(O),B=v%R,J=B%W.boundary,nt=B+J;v+=J,nt!==0&&R-nt<W.storage&&(v+=R-nt),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=W.storage}}}const b=v%R;return b>0&&(v+=R-b),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function p(){for(const x in n)s.deleteBuffer(n[x]);a=[],n={},r={}}return{bind:c,update:l,dispose:p}}class y0{constructor(t={}){const{canvas:e=hh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Fi,this.toneMappingExposure=1;const v=this;let R=!1,b=0,w=0,A=null,y=-1,S=null;const E=new fe,P=new fe;let L=null;const I=new pt(0);let k=0,O=e.width,W=e.height,B=1,J=null,nt=null;const Z=new fe(0,0,O,W),vt=new fe(0,0,O,W);let It=!1;const X=new Ha;let et=!1,dt=!1;const ct=new ce,Dt=new ce,Nt=new N,Ot=new fe,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ue(){return A===null?B:1}let F=i;function we(C,z){return e.getContext(C,z)}try{const C={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ia}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",rt,!1),e.addEventListener("webglcontextcreationerror",at,!1),F===null){const z="webgl2";if(F=we(z,C),F===null)throw we(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Bt,Ht,kt,ie,Pt,D,T,V,j,tt,K,wt,mt,Mt,qt,st,St,ut,ht,ot,yt,xt,Tt,U;function Q(){Bt=new Af(F),Bt.init(),xt=new d0(F,Bt),Ht=new Sf(F,Bt,t,xt),kt=new c0(F,Bt),Ht.reverseDepthBuffer&&u&&kt.buffers.depth.setReversed(!0),ie=new Pf(F),Pt=new Zp,D=new u0(F,Bt,kt,Pt,Ht,xt,ie),T=new bf(v),V=new Ef(v),j=new Uh(F),Tt=new xf(F,j),tt=new Rf(F,j,ie,Tt),K=new If(F,tt,j,ie),ht=new Lf(F,Ht,D),st=new yf(Pt),wt=new qp(v,T,V,Bt,Ht,Tt,st),mt=new M0(v,Pt),Mt=new $p,qt=new i0(Bt),ut=new vf(v,T,V,kt,K,f,c),St=new o0(v,K,Ht),U=new S0(F,ie,Ht,kt),ot=new Mf(F,Bt,ie),yt=new Cf(F,Bt,ie),ie.programs=wt.programs,v.capabilities=Ht,v.extensions=Bt,v.properties=Pt,v.renderLists=Mt,v.shadowMap=St,v.state=kt,v.info=ie}Q();const H=new v0(v,F);this.xr=H,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=Bt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Bt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(O,W,!1))},this.getSize=function(C){return C.set(O,W)},this.setSize=function(C,z,Y=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,W=z,e.width=Math.floor(C*B),e.height=Math.floor(z*B),Y===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(O*B,W*B).floor()},this.setDrawingBufferSize=function(C,z,Y){O=C,W=z,B=Y,e.width=Math.floor(C*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(Z)},this.setViewport=function(C,z,Y,q){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,z,Y,q),kt.viewport(E.copy(Z).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(vt)},this.setScissor=function(C,z,Y,q){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,z,Y,q),kt.scissor(P.copy(vt).multiplyScalar(B).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(C){kt.setScissorTest(It=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){nt=C},this.getClearColor=function(C){return C.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(C=!0,z=!0,Y=!0){let q=0;if(C){let G=!1;if(A!==null){const lt=A.texture.format;G=lt===za||lt===Fa||lt===Oa}if(G){const lt=A.texture.type,gt=lt===Ai||lt===rn||lt===cs||lt===Un||lt===Na||lt===Ua,Et=ut.getClearColor(),At=ut.getClearAlpha(),Ut=Et.r,Ft=Et.g,Rt=Et.b;gt?(m[0]=Ut,m[1]=Ft,m[2]=Rt,m[3]=At,F.clearBufferuiv(F.COLOR,0,m)):(_[0]=Ut,_[1]=Ft,_[2]=Rt,_[3]=At,F.clearBufferiv(F.COLOR,0,_))}else q|=F.COLOR_BUFFER_BIT}z&&(q|=F.DEPTH_BUFFER_BIT),Y&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",rt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Mt.dispose(),qt.dispose(),Pt.dispose(),T.dispose(),V.dispose(),K.dispose(),Tt.dispose(),U.dispose(),wt.dispose(),H.dispose(),H.removeEventListener("sessionstart",Ne),H.removeEventListener("sessionend",ja),Hi.stop()};function $(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const C=ie.autoReset,z=St.enabled,Y=St.autoUpdate,q=St.needsUpdate,G=St.type;Q(),ie.autoReset=C,St.enabled=z,St.autoUpdate=Y,St.needsUpdate=q,St.type=G}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Lt(C){const z=C.target;z.removeEventListener("dispose",Lt),Jt(z)}function Jt(C){he(C),Pt.remove(C)}function he(C){const z=Pt.get(C).programs;z!==void 0&&(z.forEach(function(Y){wt.releaseProgram(Y)}),C.isShaderMaterial&&wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,Y,q,G,lt){z===null&&(z=se);const gt=G.isMesh&&G.matrixWorld.determinant()<0,Et=uc(C,z,Y,q,G);kt.setMaterial(q,gt);let At=Y.index,Ut=1;if(q.wireframe===!0){if(At=tt.getWireframeAttribute(Y),At===void 0)return;Ut=2}const Ft=Y.drawRange,Rt=Y.attributes.position;let jt=Ft.start*Ut,re=(Ft.start+Ft.count)*Ut;lt!==null&&(jt=Math.max(jt,lt.start*Ut),re=Math.min(re,(lt.start+lt.count)*Ut)),At!==null?(jt=Math.max(jt,0),re=Math.min(re,At.count)):Rt!=null&&(jt=Math.max(jt,0),re=Math.min(re,Rt.count));const oe=re-jt;if(oe<0||oe===1/0)return;Tt.setup(G,q,Et,Y,At);let Ue,Qt=ot;if(At!==null&&(Ue=j.get(At),Qt=yt,Qt.setIndex(Ue)),G.isMesh)q.wireframe===!0?(kt.setLineWidth(q.wireframeLinewidth*ue()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(G.isLine){let Ct=q.linewidth;Ct===void 0&&(Ct=1),kt.setLineWidth(Ct*ue()),G.isLineSegments?Qt.setMode(F.LINES):G.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else G.isPoints?Qt.setMode(F.POINTS):G.isSprite&&Qt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Qt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ct=G._multiDrawStarts,ci=G._multiDrawCounts,te=G._multiDrawCount,Xe=At?j.get(At).bytesPerElement:1,un=Pt.get(q).currentProgram.getUniforms();for(let Oe=0;Oe<te;Oe++)un.setValue(F,"_gl_DrawID",Oe),Qt.render(Ct[Oe]/Xe,ci[Oe])}else if(G.isInstancedMesh)Qt.renderInstances(jt,oe,G.count);else if(Y.isInstancedBufferGeometry){const Ct=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ci=Math.min(Y.instanceCount,Ct);Qt.renderInstances(jt,oe,ci)}else Qt.render(jt,oe)};function Xt(C,z,Y){C.transparent===!0&&C.side===De&&C.forceSinglePass===!1?(C.side=Pe,C.needsUpdate=!0,ms(C,z,Y),C.side=Gi,C.needsUpdate=!0,ms(C,z,Y),C.side=De):ms(C,z,Y)}this.compile=function(C,z,Y=null){Y===null&&(Y=C),p=qt.get(Y),p.init(z),M.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),C!==Y&&C.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const q=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const lt=G.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){const Et=lt[gt];Xt(Et,Y,G),q.add(Et)}else Xt(lt,Y,G),q.add(lt)}),M.pop(),p=null,q},this.compileAsync=function(C,z,Y=null){const q=this.compile(C,z,Y);return new Promise(G=>{function lt(){if(q.forEach(function(gt){Pt.get(gt).currentProgram.isReady()&&q.delete(gt)}),q.size===0){G(C);return}setTimeout(lt,10)}Bt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let xe=null;function pe(C){xe&&xe(C)}function Ne(){Hi.stop()}function ja(){Hi.start()}const Hi=new Jl;Hi.setAnimationLoop(pe),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(C){xe=C,H.setAnimationLoop(C),C===null?Hi.stop():Hi.start()},H.addEventListener("sessionstart",Ne),H.addEventListener("sessionend",ja),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(z),z=H.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,A),p=qt.get(C,M.length),p.init(z),M.push(p),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(Dt),dt=this.localClippingEnabled,et=st.init(this.clippingPlanes,dt),g=Mt.get(C,x.length),g.init(),x.push(g),H.enabled===!0&&H.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&ar(lt,z,-1/0,v.sortObjects)}ar(C,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(J,nt),Wt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Wt&&ut.addToRenderList(g,C),this.info.render.frame++,et===!0&&st.beginShadows();const Y=p.state.shadowsArray;St.render(Y,C,z),et===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,G=g.transmissive;if(p.setupLights(),z.isArrayCamera){const lt=z.cameras;if(G.length>0)for(let gt=0,Et=lt.length;gt<Et;gt++){const At=lt[gt];Qa(q,G,C,At)}Wt&&ut.render(C);for(let gt=0,Et=lt.length;gt<Et;gt++){const At=lt[gt];Ja(g,C,At,At.viewport)}}else G.length>0&&Qa(q,G,C,z),Wt&&ut.render(C),Ja(g,C,z);A!==null&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,z),Tt.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ar(C,z,Y,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){q&&Ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Dt);const gt=K.update(C),Et=C.material;Et.visible&&g.push(C,gt,Et,Y,Ot.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){const gt=K.update(C),Et=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ot.copy(C.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ot.copy(gt.boundingSphere.center)),Ot.applyMatrix4(C.matrixWorld).applyMatrix4(Dt)),Array.isArray(Et)){const At=gt.groups;for(let Ut=0,Ft=At.length;Ut<Ft;Ut++){const Rt=At[Ut],jt=Et[Rt.materialIndex];jt&&jt.visible&&g.push(C,gt,jt,Y,Ot.z,Rt)}}else Et.visible&&g.push(C,gt,Et,Y,Ot.z,null)}}const lt=C.children;for(let gt=0,Et=lt.length;gt<Et;gt++)ar(lt[gt],z,Y,q)}function Ja(C,z,Y,q){const G=C.opaque,lt=C.transmissive,gt=C.transparent;p.setupLightsView(Y),et===!0&&st.setGlobalState(v.clippingPlanes,Y),q&&kt.viewport(E.copy(q)),G.length>0&&ps(G,z,Y),lt.length>0&&ps(lt,z,Y),gt.length>0&&ps(gt,z,Y),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Qa(C,z,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ei(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?wi:Ai,minFilter:nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const lt=p.state.transmissionRenderTarget[q.id],gt=q.viewport||E;lt.setSize(gt.z,gt.w);const Et=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(I),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&ut.render(Y);const At=v.toneMapping;v.toneMapping=Fi;const Ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),et===!0&&st.setGlobalState(v.clippingPlanes,q),ps(C,Y,q),D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Rt=0,jt=z.length;Rt<jt;Rt++){const re=z[Rt],oe=re.object,Ue=re.geometry,Qt=re.material,Ct=re.group;if(Qt.side===De&&oe.layers.test(q.layers)){const ci=Qt.side;Qt.side=Pe,Qt.needsUpdate=!0,to(oe,Y,q,Ue,Qt,Ct),Qt.side=ci,Qt.needsUpdate=!0,Ft=!0}}Ft===!0&&(D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt))}v.setRenderTarget(Et),v.setClearColor(I,k),Ut!==void 0&&(q.viewport=Ut),v.toneMapping=At}function ps(C,z,Y){const q=z.isScene===!0?z.overrideMaterial:null;for(let G=0,lt=C.length;G<lt;G++){const gt=C[G],Et=gt.object,At=gt.geometry,Ut=q===null?gt.material:q,Ft=gt.group;Et.layers.test(Y.layers)&&to(Et,z,Y,At,Ut,Ft)}}function to(C,z,Y,q,G,lt){C.onBeforeRender(v,z,Y,q,G,lt),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(v,z,Y,q,C,lt),G.transparent===!0&&G.side===De&&G.forceSinglePass===!1?(G.side=Pe,G.needsUpdate=!0,v.renderBufferDirect(Y,z,q,G,C,lt),G.side=Gi,G.needsUpdate=!0,v.renderBufferDirect(Y,z,q,G,C,lt),G.side=De):v.renderBufferDirect(Y,z,q,G,C,lt),C.onAfterRender(v,z,Y,q,G,lt)}function ms(C,z,Y){z.isScene!==!0&&(z=se);const q=Pt.get(C),G=p.state.lights,lt=p.state.shadowsArray,gt=G.state.version,Et=wt.getParameters(C,G.state,lt,z,Y),At=wt.getProgramCacheKey(Et);let Ut=q.programs;q.environment=C.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(C.isMeshStandardMaterial?V:T).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ut===void 0&&(C.addEventListener("dispose",Lt),Ut=new Map,q.programs=Ut);let Ft=Ut.get(At);if(Ft!==void 0){if(q.currentProgram===Ft&&q.lightsStateVersion===gt)return io(C,Et),Ft}else Et.uniforms=wt.getUniforms(C),C.onBeforeCompile(Et,v),Ft=wt.acquireProgram(Et,At),Ut.set(At,Ft),q.uniforms=Et.uniforms;const Rt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=st.uniform),io(C,Et),q.needsLights=fc(C),q.lightsStateVersion=gt,q.needsLights&&(Rt.ambientLightColor.value=G.state.ambient,Rt.lightProbe.value=G.state.probe,Rt.directionalLights.value=G.state.directional,Rt.directionalLightShadows.value=G.state.directionalShadow,Rt.spotLights.value=G.state.spot,Rt.spotLightShadows.value=G.state.spotShadow,Rt.rectAreaLights.value=G.state.rectArea,Rt.ltc_1.value=G.state.rectAreaLTC1,Rt.ltc_2.value=G.state.rectAreaLTC2,Rt.pointLights.value=G.state.point,Rt.pointLightShadows.value=G.state.pointShadow,Rt.hemisphereLights.value=G.state.hemi,Rt.directionalShadowMap.value=G.state.directionalShadowMap,Rt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Rt.spotShadowMap.value=G.state.spotShadowMap,Rt.spotLightMatrix.value=G.state.spotLightMatrix,Rt.spotLightMap.value=G.state.spotLightMap,Rt.pointShadowMap.value=G.state.pointShadowMap,Rt.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Ft,q.uniformsList=null,Ft}function eo(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Ks.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function io(C,z){const Y=Pt.get(C);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function uc(C,z,Y,q,G){z.isScene!==!0&&(z=se),D.resetTextureUnits();const lt=z.fog,gt=q.isMeshStandardMaterial?z.environment:null,Et=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Hn,At=(q.isMeshStandardMaterial?V:T).get(q.envMap||gt),Ut=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ft=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Rt=!!Y.morphAttributes.position,jt=!!Y.morphAttributes.normal,re=!!Y.morphAttributes.color;let oe=Fi;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(oe=v.toneMapping);const Ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qt=Ue!==void 0?Ue.length:0,Ct=Pt.get(q),ci=p.state.lights;if(et===!0&&(dt===!0||C!==S)){const Be=C===S&&q.id===y;st.setState(q,C,Be)}let te=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==ci.state.version||Ct.outputColorSpace!==Et||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==At||q.fog===!0&&Ct.fog!==lt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Ut||Ct.vertexTangents!==Ft||Ct.morphTargets!==Rt||Ct.morphNormals!==jt||Ct.morphColors!==re||Ct.toneMapping!==oe||Ct.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Ct.__version=q.version);let Xe=Ct.currentProgram;te===!0&&(Xe=ms(q,z,G));let un=!1,Oe=!1,Zn=!1;const le=Xe.getUniforms(),ni=Ct.uniforms;if(kt.useProgram(Xe.program)&&(un=!0,Oe=!0,Zn=!0),q.id!==y&&(y=q.id,Oe=!0),un||S!==C){kt.buffers.depth.getReversed()?(ct.copy(C.projectionMatrix),dh(ct),fh(ct),le.setValue(F,"projectionMatrix",ct)):le.setValue(F,"projectionMatrix",C.projectionMatrix),le.setValue(F,"viewMatrix",C.matrixWorldInverse);const Pi=le.map.cameraPosition;Pi!==void 0&&Pi.setValue(F,Nt.setFromMatrixPosition(C.matrixWorld)),Ht.logarithmicDepthBuffer&&le.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&le.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Oe=!0,Zn=!0)}if(G.isSkinnedMesh){le.setOptional(F,G,"bindMatrix"),le.setOptional(F,G,"bindMatrixInverse");const Be=G.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),le.setValue(F,"boneTexture",Be.boneTexture,D))}G.isBatchedMesh&&(le.setOptional(F,G,"batchingTexture"),le.setValue(F,"batchingTexture",G._matricesTexture,D),le.setOptional(F,G,"batchingIdTexture"),le.setValue(F,"batchingIdTexture",G._indirectTexture,D),le.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&le.setValue(F,"batchingColorTexture",G._colorsTexture,D));const Kn=Y.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&ht.update(G,Y,Xe),(Oe||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,le.setValue(F,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ni.envMap.value=At,ni.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(ni.envMapIntensity.value=z.environmentIntensity),Oe&&(le.setValue(F,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&dc(ni,Zn),lt&&q.fog===!0&&mt.refreshFogUniforms(ni,lt),mt.refreshMaterialUniforms(ni,q,B,W,p.state.transmissionRenderTarget[C.id]),Ks.upload(F,eo(Ct),ni,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ks.upload(F,eo(Ct),ni,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&le.setValue(F,"center",G.center),le.setValue(F,"modelViewMatrix",G.modelViewMatrix),le.setValue(F,"normalMatrix",G.normalMatrix),le.setValue(F,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Be=q.uniformsGroups;for(let Pi=0,Li=Be.length;Pi<Li;Pi++){const no=Be[Pi];U.update(no,Xe),U.bind(no,Xe)}}return Xe}function dc(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function fc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,z,Y){Pt.get(C.texture).__webglTexture=z,Pt.get(C.depthTexture).__webglTexture=Y;const q=Pt.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,z){const Y=Pt.get(C);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,Y=0){A=C,b=z,w=Y;let q=!0,G=null,lt=!1,gt=!1;if(C){const At=Pt.get(C);if(At.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(At.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(At.__hasExternalTextures)D.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Rt=C.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&Pt.has(Rt)&&(C.width!==Rt.image.width||C.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const Ut=C.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(gt=!0);const Ft=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ft[z])?G=Ft[z][Y]:G=Ft[z],lt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?G=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ft)?G=Ft[Y]:G=Ft,E.copy(C.viewport),P.copy(C.scissor),L=C.scissorTest}else E.copy(Z).multiplyScalar(B).floor(),P.copy(vt).multiplyScalar(B).floor(),L=It;if(kt.bindFramebuffer(F.FRAMEBUFFER,G)&&q&&kt.drawBuffers(C,G),kt.viewport(E),kt.scissor(P),kt.setScissorTest(L),lt){const At=Pt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,Y)}else if(gt){const At=Pt.get(C.texture),Ut=z||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.__webglTexture,Y||0,Ut)}y=-1},this.readRenderTargetPixels=function(C,z,Y,q,G,lt,gt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){kt.bindFramebuffer(F.FRAMEBUFFER,Et);try{const At=C.texture,Ut=At.format,Ft=At.type;if(!Ht.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&Y>=0&&Y<=C.height-G&&F.readPixels(z,Y,q,G,xt.convert(Ut),xt.convert(Ft),lt)}finally{const At=A!==null?Pt.get(A).__webglFramebuffer:null;kt.bindFramebuffer(F.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(C,z,Y,q,G,lt,gt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){const At=C.texture,Ut=At.format,Ft=At.type;if(!Ht.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=C.width-q&&Y>=0&&Y<=C.height-G){kt.bindFramebuffer(F.FRAMEBUFFER,Et);const Rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(z,Y,q,G,xt.convert(Ut),xt.convert(Ft),0);const jt=A!==null?Pt.get(A).__webglFramebuffer:null;kt.bindFramebuffer(F.FRAMEBUFFER,jt);const re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await uh(F,re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.deleteBuffer(Rt),F.deleteSync(re),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,z=null,Y=0){C.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,C=arguments[1]);const q=Math.pow(2,-Y),G=Math.floor(C.image.width*q),lt=Math.floor(C.image.height*q),gt=z!==null?z.x:0,Et=z!==null?z.y:0;D.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,gt,Et,G,lt),kt.unbindTexture()},this.copyTextureToTexture=function(C,z,Y=null,q=null,G=0){C.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],z=arguments[2],G=arguments[3]||0,Y=null);let lt,gt,Et,At,Ut,Ft,Rt,jt,re;const oe=C.isCompressedTexture?C.mipmaps[G]:C.image;Y!==null?(lt=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,At=Y.min.x,Ut=Y.min.y,Ft=Y.isBox3?Y.min.z:0):(lt=oe.width,gt=oe.height,Et=oe.depth||1,At=0,Ut=0,Ft=0),q!==null?(Rt=q.x,jt=q.y,re=q.z):(Rt=0,jt=0,re=0);const Ue=xt.convert(z.format),Qt=xt.convert(z.type);let Ct;z.isData3DTexture?(D.setTexture3D(z,0),Ct=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(D.setTexture2DArray(z,0),Ct=F.TEXTURE_2D_ARRAY):(D.setTexture2D(z,0),Ct=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);const ci=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Xe=F.getParameter(F.UNPACK_SKIP_PIXELS),un=F.getParameter(F.UNPACK_SKIP_ROWS),Oe=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,oe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,At),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);const Zn=C.isDataArrayTexture||C.isData3DTexture,le=z.isDataArrayTexture||z.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ni=Pt.get(C),Kn=Pt.get(z),Be=Pt.get(ni.__renderTarget),Pi=Pt.get(Kn.__renderTarget);kt.bindFramebuffer(F.READ_FRAMEBUFFER,Be.__webglFramebuffer),kt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Li=0;Li<Et;Li++)Zn&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,G,Ft+Li),C.isDepthTexture?(le&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,G,re+Li),F.blitFramebuffer(At,Ut,lt,gt,Rt,jt,lt,gt,F.DEPTH_BUFFER_BIT,F.NEAREST)):le?F.copyTexSubImage3D(Ct,G,Rt,jt,re+Li,At,Ut,lt,gt):F.copyTexSubImage2D(Ct,G,Rt,jt,re+Li,At,Ut,lt,gt);kt.bindFramebuffer(F.READ_FRAMEBUFFER,null),kt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else le?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Ct,G,Rt,jt,re,lt,gt,Et,Ue,Qt,oe.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,G,Rt,jt,re,lt,gt,Et,Ue,oe.data):F.texSubImage3D(Ct,G,Rt,jt,re,lt,gt,Et,Ue,Qt,oe):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,G,Rt,jt,lt,gt,Ue,Qt,oe.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,G,Rt,jt,oe.width,oe.height,Ue,oe.data):F.texSubImage2D(F.TEXTURE_2D,G,Rt,jt,lt,gt,Ue,Qt,oe);F.pixelStorei(F.UNPACK_ROW_LENGTH,ci),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),F.pixelStorei(F.UNPACK_SKIP_ROWS,un),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe),G===0&&z.generateMipmaps&&F.generateMipmap(Ct),kt.unbindTexture()},this.copyTextureToTexture3D=function(C,z,Y=null,q=null,G=0){return C.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,C=arguments[2],z=arguments[3],G=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,z,Y,q,G)},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),kt.unbindTexture()},this.resetState=function(){b=0,w=0,A=null,kt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Xa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new Xa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sc extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rc extends cn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qs=new N,tr=new N,il=new ce,ts=new Ba,Os=new fs,Nr=new N,nl=new N;class b0 extends Se{constructor(t=new ae,e=new rc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Qs.fromBufferAttribute(e,n-1),tr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Qs.distanceTo(tr);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(n),Os.radius+=r,t.ray.intersectsSphere(Os)===!1)return;il.copy(n).invert(),ts.copy(t.ray).applyMatrix4(il);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=h.getX(_),x=h.getX(_+1),M=Fs(this,t,ts,c,p,x);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=Fs(this,t,ts,c,_,g);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=Fs(this,t,ts,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Fs(this,t,ts,c,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fs(s,t,e,i,n,r){const a=s.geometry.attributes.position;if(Qs.fromBufferAttribute(a,n),tr.fromBufferAttribute(a,r),e.distanceSqToSegment(Qs,tr,Nr,nl)>i)return;Nr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Nr);if(!(c<t.near||c>t.far))return{distance:c,point:nl.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}class $s extends cn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sl=new ce,La=new Ba,zs=new fs,Gs=new N;class Ur extends Se{constructor(t=new ae,e=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zs.copy(i.boundingSphere),zs.applyMatrix4(n),zs.radius+=r,t.ray.intersectsSphere(zs)===!1)return;sl.copy(n).invert(),La.copy(t.ray).applyMatrix4(sl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,_=f;m<_;m++){const g=l.getX(m);Gs.fromBufferAttribute(d,g),rl(Gs,g,c,n,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)Gs.fromBufferAttribute(d,m),rl(Gs,m,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function rl(s,t,e,i,n,r,a){const o=La.distanceSqToPoint(s);if(o<e){const c=new N;La.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Yn extends ke{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(r-1);const h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),c=e||(a.isVector2?new bt:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new N,n=[],r=[],a=[],o=new N,c=new ce;for(let f=0;f<=t;f++){const m=f/t;n[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ee(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ac extends Ri{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new bt){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class w0 extends ac{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ya(){let s=0,t=0,e=0,i=0;function n(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const Bs=new N,Or=new Ya,Fr=new Ya,zr=new Ya;class Ke extends Ri{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new N){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%r]:(Bs.subVectors(n[0],n[1]).add(n[0]),l=Bs);const d=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Bs.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Bs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Or.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,_,g),Fr.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,_,g),zr.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Or.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Fr.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),zr.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Or.calc(c),Fr.calc(c),zr.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new N().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function al(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,c=s*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*s+e}function T0(s,t){const e=1-s;return e*e*t}function E0(s,t){return 2*(1-s)*s*t}function A0(s,t){return s*s*t}function as(s,t,e,i){return T0(s,t)+E0(s,e)+A0(s,i)}function R0(s,t){const e=1-s;return e*e*e*t}function C0(s,t){const e=1-s;return 3*e*e*s*t}function P0(s,t){return 3*(1-s)*s*s*t}function L0(s,t){return s*s*s*t}function os(s,t,e,i,n){return R0(s,t)+C0(s,e)+P0(s,i)+L0(s,n)}class I0 extends Ri{constructor(t=new bt,e=new bt,i=new bt,n=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new bt){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(os(t,n.x,r.x,a.x,o.x),os(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class D0 extends Ri{constructor(t=new N,e=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new N){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(os(t,n.x,r.x,a.x,o.x),os(t,n.y,r.y,a.y,o.y),os(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class k0 extends Ri{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class N0 extends Ri{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class U0 extends Ri{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(as(t,n.x,r.x,a.x),as(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oc extends Ri{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(as(t,n.x,r.x,a.x),as(t,n.y,r.y,a.y),as(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(al(o,c.x,l.x,h.x,d.x),al(o,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new bt().fromArray(n))}return this}}var F0=Object.freeze({__proto__:null,ArcCurve:w0,CatmullRomCurve3:Ke,CubicBezierCurve:I0,CubicBezierCurve3:D0,EllipseCurve:ac,LineCurve:k0,LineCurve3:N0,QuadraticBezierCurve:U0,QuadraticBezierCurve3:oc,SplineCurve:O0});class Ge extends ae{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;n=Math.floor(n),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const _=[],g=i/2;let p=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function x(){const v=new N,R=new N;let b=0;const w=(e-t)/i;for(let A=0;A<=r;A++){const y=[],S=A/r,E=S*(e-t)+t;for(let P=0;P<=n;P++){const L=P/n,I=L*c+o,k=Math.sin(I),O=Math.cos(I);R.x=E*k,R.y=-S*i+g,R.z=E*O,d.push(R.x,R.y,R.z),v.set(k,w,O).normalize(),u.push(v.x,v.y,v.z),f.push(L,1-S),y.push(m++)}_.push(y)}for(let A=0;A<n;A++)for(let y=0;y<r;y++){const S=_[y][A],E=_[y+1][A],P=_[y+1][A+1],L=_[y][A+1];(t>0||y!==0)&&(h.push(S,E,L),b+=3),(e>0||y!==r-1)&&(h.push(E,P,L),b+=3)}l.addGroup(p,b,0),p+=b}function M(v){const R=m,b=new bt,w=new N;let A=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let P=1;P<=n;P++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;const E=m;for(let P=0;P<=n;P++){const I=P/n*c+o,k=Math.cos(I),O=Math.sin(I);w.x=y*O,w.y=g*S,w.z=y*k,d.push(w.x,w.y,w.z),u.push(0,S,0),b.x=k*.5+.5,b.y=O*.5*S+.5,f.push(b.x,b.y),m++}for(let P=0;P<n;P++){const L=R+P,I=E+P;v===!0?h.push(I,I+1,L):h.push(I+1,I,L),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ri extends Ge{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ri(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sr extends ae{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),l(i),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new N,v=new N,R=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],R),c(M,v,R,x)}function c(x,M,v,R){const b=R+1,w=[];for(let A=0;A<=b;A++){w[A]=[];const y=x.clone().lerp(v,A/b),S=M.clone().lerp(v,A/b),E=b-A;for(let P=0;P<=E;P++)P===0&&A===b?w[A][P]=y:w[A][P]=y.clone().lerp(S,P/E)}for(let A=0;A<b;A++)for(let y=0;y<2*(b-A)-1;y++){const S=Math.floor(y/2);y%2===0?(u(w[A][S+1]),u(w[A+1][S]),u(w[A][S])):(u(w[A][S+1]),u(w[A+1][S+1]),u(w[A+1][S]))}}function l(x){const M=new N;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const x=new N;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=g(x)/2/Math.PI+.5,R=p(x)/Math.PI+.5;a.push(v,1-R)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){const M=a[x+0],v=a[x+2],R=a[x+4],b=Math.max(M,v,R),w=Math.min(M,v,R);b>.9&&w<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){const x=new N,M=new N,v=new N,R=new N,b=new bt,w=new bt,A=new bt;for(let y=0,S=0;y<r.length;y+=9,S+=6){x.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),b.set(a[S+0],a[S+1]),w.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),R.copy(x).add(M).add(v).divideScalar(3);const E=g(R);_(b,S+0,x,E),_(w,S+2,M,E),_(A,S+4,v,E)}}function _(x,M,v,R){R<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=R/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.vertices,t.indices,t.radius,t.details)}}class Gn extends sr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Gn(t.radius,t.detail)}}class rr extends sr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rr(t.radius,t.detail)}}class an extends ae{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new N,u=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const x=[],M=p/i;let v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const b=R/e;d.x=-t*Math.cos(n+b*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(n+b*r)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(b+v,1-M),x.push(l++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const M=h[p][x+1],v=h[p][x],R=h[p+1][x],b=h[p+1][x+1];(p!==0||a>0)&&f.push(M,v,b),(p!==i-1||c<Math.PI)&&f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qa extends ae{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],c=[],l=[],h=new N,d=new N,u=new N;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){const _=m/n*r,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(m/n),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){const _=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,x=(n+1)*f+m;a.push(_,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $e extends ae{constructor(t=new oc(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,c=new N,l=new bt;let h=new N;const d=[],u=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),x(),p()}function g(M){h=t.getPointAt(M/e,h);const v=a.normals[M],R=a.binormals[M];for(let b=0;b<=n;b++){const w=b/n*Math.PI*2,A=Math.sin(w),y=-Math.cos(w);c.x=y*v.x+A*R.x,c.y=y*v.y+A*R.y,c.z=y*v.z+A*R.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=n;v++){const R=(n+1)*(M-1)+(v-1),b=(n+1)*M+(v-1),w=(n+1)*M+v,A=(n+1)*(M-1)+v;m.push(R,b,A),m.push(b,w,A)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=n;v++)l.x=M/e,l.y=v/n,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $e(new F0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class z0 extends Me{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class _t extends cn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lc extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class G0 extends lc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new ce,ol=new N,ll=new N;class B0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(ol),ll.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ll),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class H0 extends B0{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class V0 extends lc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new H0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class W0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=cl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function cl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ia}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ia);const cc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class qn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const X0=new Va(-1,1,1,-1,0,1);class Y0 extends ae{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const q0=new Y0;class Za{constructor(t){this._mesh=new it(q0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,X0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Z0 extends qn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=us.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Za(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class hl extends qn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class K0 extends qn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class $0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new bt);this._width=i.width,this._height=i.height,e=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Z0(cc),this.copyPass.material.blending=bi,this.clock=new W0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hl!==void 0&&(a instanceof hl?i=!0:a instanceof K0&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class j0 extends qn{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const J0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Bn extends qn{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(r,a,{type:wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new ei(r,a,{type:wi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new ei(r,a,{type:wi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=J0;this.highPassUniforms=us.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new bt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=cc;this.copyUniforms=us.clone(h.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ls,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new Fn,this.fsQuad=new Za(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Bn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Bn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Bn.BlurDirectionX=new bt(1,0);Bn.BlurDirectionY=new bt(0,1);const Q0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class tm extends qn{constructor(){super();const t=Q0;this.uniforms=us.clone(t.uniforms),this.material=new z0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Za(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===El?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Al&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ee={SLOPE_GRADE:.215,CANYON_HALF_WIDTH:70,CHUNK_LENGTH:140,CHUNKS_AHEAD:6,CHUNKS_BEHIND:1,GRAVITY:33.5,UPS_SCALE:20},ge={glacier:{id:"glacier",name:"GLACIER PEAK",tier:"TIER 1 · FLOW",icon:"🏔️",accent:"#38e8ff",desc:"Sunlit alpine valley with wide cyan surf wedges, twin half-pipes & pine freeride.",slopeGrade:.215,valleyAmp1:24,valleyAmp2:16,rollerScale:1,treeDensity:4,obstacleTheme:"alpine",sky:{top:1461388,mid:8045035,horizon:16769474,bg:8963050,fog:10408176,fogDensity:.0022},lights:{hemiSky:14414079,hemiGround:6061219,hemiInt:.95,sun:16773596,sunInt:1.85},terrainColors:{bright:16054783,shadow:13492983,track:12380415,rock:4939125,peakSnow:15660799,peakTint:16768964},rampColors:{grad0:"#0f5580",grad1:"#279cd6",grad2:"#82ebff",chevron:"rgba(225,252,255,0.44)",rail:"#c3fcff",emissive:803428,edge:6484735,edgeEmissive:2545919,base:6066099},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:["wedge_chain","halfpipe_corridor","slalom_weave","powder_park","step_down_surf","ring_tunnel","curved_spiral_surf","bridge_overpass"]},cyber:{id:"cyber",name:"NEON CITADEL",tier:"TIER 2 · PURE SURF",icon:"🌆",accent:"#ff4fd8",desc:"Kitsune-inspired twilight neon ramps, chained wall-rides & crystal monoliths.",slopeGrade:.222,valleyAmp1:28,valleyAmp2:20,rollerScale:.72,treeDensity:3,obstacleTheme:"crystal",sky:{top:526111,mid:2233421,horizon:9382264,bg:1510966,fog:2757965,fogDensity:.0023},lights:{hemiSky:8566783,hemiGround:4528727,hemiInt:.9,sun:16749794,sunInt:1.55},terrainColors:{bright:3488622,shadow:2171978,track:2770298,rock:1446958,peakSnow:6114460,peakTint:16735940},rampColors:{grad0:"#2d0c59",grad1:"#7e1fa2",grad2:"#ff4fd8",chevron:"rgba(80,245,255,0.62)",rail:"#4cf4ff",emissive:3672670,edge:5043455,edgeEmissive:2483455,base:2365770},ringColor:5043455,ringEmissive:1892607,snowColor:16759024,aurora:!1,patterns:["slalom_weave","sky_bridge","halfpipe_corridor","step_down_surf","curved_spiral_surf","gap_transfer_chain","double_decker_surf","ring_tunnel"]},canyon:{id:"canyon",name:"SUNSET CANYON",tier:"TIER 3 · BIG AIR",icon:"🌋",accent:"#ff9638",desc:"Steeper alpenglow gorge packed with monster kickers, canyon walls & gold spines.",slopeGrade:.236,valleyAmp1:22,valleyAmp2:14,rollerScale:1.25,treeDensity:4,obstacleTheme:"canyon",sky:{top:2759495,mid:12078162,horizon:16760427,bg:10898258,fog:14253410,fogDensity:.0021},lights:{hemiSky:16765352,hemiGround:6042432,hemiInt:.95,sun:16756306,sunInt:2},terrainColors:{bright:16771545,shadow:14264220,track:16764840,rock:5190968,peakSnow:16768708,peakTint:16747586},rampColors:{grad0:"#78290f",grad1:"#d96b1f",grad2:"#ffd166",chevron:"rgba(255,248,220,0.52)",rail:"#fff0b3",emissive:5841416,edge:16765286,edgeEmissive:16750868,base:6896949},ringColor:3729663,ringEmissive:1556479,snowColor:16770252,aurora:!1,patterns:["powder_park","canyon_mega_kickers","halfpipe_corridor","bridge_overpass","sky_bridge","step_down_surf","curved_spiral_surf"]},aurora:{id:"aurora",name:"AURORA SUMMIT",tier:"TIER 4 · EXPERT",icon:"🌌",accent:"#4dffb8",desc:"Northern lights arctic night with sweeping S-curves, high/low splits & emerald ice.",slopeGrade:.23,valleyAmp1:35,valleyAmp2:24,rollerScale:1.05,treeDensity:5,obstacleTheme:"arctic",sky:{top:266783,mid:667197,horizon:1928038,bg:599091,fog:998215,fogDensity:.0022},lights:{hemiSky:10092511,hemiGround:1916756,hemiInt:.92,sun:8323028,sunInt:1.5},terrainColors:{bright:14283511,shadow:9024452,track:10217692,rock:1848647,peakSnow:12775659,peakTint:5111736},rampColors:{grad0:"#084c45",grad1:"#149e82",grad2:"#6bffcc",chevron:"rgba(220,255,245,0.52)",rail:"#b5ffea",emissive:541239,edge:5111736,edgeEmissive:2025114,base:2116951},ringColor:16764736,ringEmissive:16755200,snowColor:13434864,aurora:!0,patterns:["slalom_weave","sky_bridge","step_down_surf","ring_tunnel","curved_spiral_surf","gap_transfer_chain","double_decker_surf","bridge_overpass"]},gauntlet:{id:"gauntlet",name:"ALPINE GAUNTLET",tier:"STAGE RUN",icon:"🏁",accent:"#ffbe3b",desc:"Alternating stages: dodge trees & slalom gates downhill, then launch into pure CS-surf chasms!",mode:"staged",slopeGrade:.222,valleyAmp1:26,valleyAmp2:18,rollerScale:1,treeDensity:6,obstacleTheme:"alpine",sky:{top:1129075,mid:6072806,horizon:16770232,bg:7255786,fog:9751022,fogDensity:.0021},lights:{hemiSky:14939391,hemiGround:5140118,hemiInt:.98,sun:16773332,sunInt:1.9},terrainColors:{bright:16251903,shadow:12967413,track:11724543,rock:4413038,peakSnow:15792383,peakTint:16766374},rampColors:{grad0:"#0b4f7d",grad1:"#1d9ae0",grad2:"#75eeff",chevron:"rgba(255,255,255,0.52)",rail:"#d4fcff",emissive:738409,edge:3729663,edgeEmissive:1823999,base:4947875},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:[]}},ul=["gauntlet","glacier","cyber","canyon","aurora"],Yt={STANDABLE_NORMAL_Y:.7,SV_AIRACCELERATE:185,AIR_WISH_SPEED:16.5,AIR_SPEED_CAP:1.6,AIR_DRAG_THRESHOLD:46,AIR_HIGH_SPEED_DRAG:.0085,MAX_VELOCITY:78,TURN_BIND_YAWSPEED:1.55,MOUSE_SENSITIVITY:.0022,SNOW_BASE_DRAG:.0082,SNOW_CARVE_GRIP:10.5,SNOW_STEER_ACCEL:33,TUCK_BOOST:11.2,BRAKE_DRAG:4.5,MAX_SNOW_SPEED:42,GROUND_STICK_DIST:1.55,GROOVE_SPEED:38,LOW_END_SNOW_BOOST:16.5,LOW_END_SURF_BOOST:20,LOW_END_AIR_BONUS:1.35,SURF_LIP_LAUNCH_BOOST:2,SURF_OVERBOUNCE:1,SURF_RAMP_DRAG:.032,JUMP_COYOTE_TIME:.14,JUMP_BUFFER_TIME:.14},Br={snowboard:{id:"snowboard",name:"SNOWBOARD",carveGrip:.98,tuckBonus:.94,jumpImpulse:13.4,airAccelScale:1.08,spinRate:5.4,flipRate:7.8,trickMultiplier:1.15,grabs:["INDY GRAB","MUTE GRAB","TAIL GRAB","METHOD AIR","MELON GRAB"]},skier:{id:"skier",name:"SKIER",carveGrip:1.24,tuckBonus:1.22,jumpImpulse:12.6,airAccelScale:1.16,spinRate:5,flipRate:7.3,trickMultiplier:1,grabs:["MUTE GRAB","SAFETY GRAB","JAPAN AIR","SPREAD EAGLE","TAIL GRAB"]}},je={downhill:[{idx:0,id:"timberline",name:"TIMBERLINE GLADES",icon:"🌲",desc:"Dense pines, flagged trail & side-path logs"},{idx:1,id:"terrain_park",name:"TERRAIN PARK",icon:"🏂",desc:"All rail shapes, twin combos & kickers"},{idx:2,id:"boulder_run",name:"BOULDER RUN",icon:"🪨",desc:"Avalanche boulders & split dual lines"},{idx:3,id:"powder_bowl",name:"POWDER BOWL",icon:"🏔️",desc:"Open powder kickers & steel jibs"},{idx:4,id:"chute_slalom",name:"CHUTE SLALOM",icon:"❄️",desc:"Tight pine speed chute & slalom gates"},{idx:5,id:"halfpipe_canyon",name:"HALFPIPE CANYON",icon:"🛹",desc:"Banked canyon walls, flow kickers & side boxes"},{idx:6,id:"rail_yard",name:"RAIL YARD",icon:"🛠️",desc:"Pro street park stacked with all 8 rail shapes"},{idx:7,id:"glacier_moguls",name:"GLACIER MOGULS",icon:"🧊",desc:"Fast icy rollers, mini-kickers & side logs"},{idx:8,id:"mega_airline",name:"MEGA AIRLINE",icon:"🚀",desc:"Championship big-air jump line & stacked rings"},{idx:9,id:"birch_run",name:"BIRCH RUN",icon:"🍂",desc:"Dual-fork scenic glades & island carving"},{idx:10,id:"night_slalom",name:"NIGHT SLALOM",icon:"🌙",desc:"Floodlit alpine race chute & rhythm gates"}],surf:[{idx:0,id:"cloud_chasm",name:"CLOUD CHASM",icon:"☁️",desc:"Floating surf walls over clouds"},{idx:1,id:"neon_void",name:"NEON VOID",icon:"🟣",desc:"Curved spiral arcs over plasma abyss"},{idx:2,id:"lava_rift",name:"LAVA RIFT",icon:"🔥",desc:"Double-decker walls over magma"},{idx:3,id:"aurora_abyss",name:"AURORA ABYSS",icon:"🌌",desc:"Emerald surf canyon under northern lights"},{idx:4,id:"sky_bridge",name:"SKY BRIDGE",icon:"🌉",desc:"High-altitude spine wedges over golden clouds"},{idx:5,id:"crystal_canyon",name:"CRYSTAL CANYON",icon:"💎",desc:"Twin-wall prismatic surf corridor"},{idx:6,id:"storm_abyss",name:"STORM ABYSS",icon:"⛈️",desc:"Split high/low storm walls & lightning skies"},{idx:7,id:"golden_spiral",name:"GOLDEN SPIRAL",icon:"🌀",desc:"Giant sweeping S-curve sunset surf arcs"},{idx:8,id:"zero_g_rings",name:"ZERO-G RINGS",icon:"🪐",desc:"Cosmic nebula step-downs & ring tunnels"}]};function Hs(s,t,e,i,n){const r=(s%e+e)%e,a=(t%i+i)%i;let o=Math.imul(r,374761393)+Math.imul(a,668265263)+Math.imul(n,1442695041);return o=o^o>>>13|0,o=Math.imul(o,1274126177)|0,((o^o>>>16)>>>0)/4294967295}function dl(s){return s*s*s*(s*(s*6-15)+10)}function Hr(s,t,e){return s+(t-s)*e}function We(s){return s<0?0:s>1?1:s}function Ka(s){let t=s>>>0;return function(){t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function on(s,t,e,i,n){const r=s*e,a=t*i,o=Math.floor(r),c=Math.floor(a),l=dl(r-o),h=dl(a-c),d=Hs(o,c,e,i,n),u=Hs(o+1,c,e,i,n),f=Hs(o,c+1,e,i,n),m=Hs(o+1,c+1,e,i,n);return Hr(Hr(d,u,l),Hr(f,m,l),h)}function zi(s,t,e,i,n,r){let a=0,o=.5,c=0,l=e,h=i;for(let d=0;d<n;d++)a+=o*on(s,t,l,h,r+d*31),c+=o,o*=.5,l*=2,h*=2;return a/c}function fl(s,t,e){const i=Ka(e),n=new Float32Array(s*t*2);for(let r=0;r<t;r++)for(let a=0;a<s;a++){const o=(r*s+a)*2;n[o]=a+.14+i()*.72,n[o+1]=r+.14+i()*.72}return n}function pl(s,t,e,i,n){const r=s*e,a=t*i,o=Math.floor(r),c=Math.floor(a);let l=1e9,h=1e9,d=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const m=((o+f)%e+e)%e,_=((c+u)%i+i)%i,g=(_*e+m)*2,p=n[g]-m+o+f,x=n[g+1]-_+c+u,M=r-p,v=a-x,R=M*M+v*v;R<l?(h=l,l=R,d=_*e+m):R<h&&(h=R)}return{edge:Math.sqrt(h)-Math.sqrt(l),d1:Math.sqrt(l),cellId:d}}function ii(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Bi(s,t=!1){const e=new Yn(s);return e.wrapS=Ei,e.wrapT=Ei,e.anisotropy=4,e.colorSpace=t?Ce:xi,e.needsUpdate=!0,e}function $a(s){const t=new Yn(s);return t.wrapS=Mi,t.wrapT=Mi,t.colorSpace=Ce,t.needsUpdate=!0,t}function em(){const t=ii(256,256),e=ii(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,c=a.data,l=Ka(104729);for(let h=0;h<256;h++){const d=h/256;for(let u=0;u<256;u++){const f=u/256,m=(h*256+u)*4,_=zi(f,d,3,3,3,11)*.22,g=.5+.5*Math.sin((f*4+d*2+_*3)*Math.PI*2),p=.5+.5*Math.sin((f*2-d*3+_*2)*Math.PI*2),x=Math.pow(g,1.35)*.7+p*.3,M=zi(f,d,6,3,4,47),v=on(f,d,48,48,89),R=l(),b=R>.992?1:R>.96?.38:0,w=We(x*.48+M*.38+v*.14+b*.08),A=We(.76-x*.1+(1-v)*.1-b*.54),y=w*255|0,S=A*255|0;o[m]=y,o[m+1]=y,o[m+2]=y,o[m+3]=255,c[m]=S,c[m+1]=S,c[m+2]=S,c[m+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:Bi(t,!1),roughnessMap:Bi(e,!1)}}function im(){const t=ii(256,256),e=ii(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,c=a.data,l=fl(5,5,2203),h=fl(11,11,4919);for(let d=0;d<256;d++){const u=d/256;for(let f=0;f<256;f++){const m=f/256,_=(d*256+f)*4,g=(zi(m,u,4,4,3,17)-.5)*.08,p=(zi(m,u,4,4,3,73)-.5)*.08,x=(m+g+1)%1,M=(u+p+1)%1,v=pl(x,M,5,5,l),R=pl(x,M,11,11,h),b=We(v.edge/.11),w=We(R.edge/.16),A=v.cellId*17%11/10,y=zi(m,u,16,16,3,131),S=on(m,u,64,64,211),E=S>.86?.25:0,P=We((.32+A*.26+y*.26+S*.16)*(.18+.82*b)*(.68+.32*w)),L=We(.92-b*.14-y*.08-E),I=P*255|0,k=L*255|0;o[_]=I,o[_+1]=I,o[_+2]=I,o[_+3]=255,c[_]=k,c[_+1]=k,c[_+2]=k,c[_+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:Bi(t,!1),roughnessMap:Bi(e,!1)}}function nm(){const t=ii(256,256),e=ii(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,c=a.data;for(let l=0;l<256;l++){const h=l/256;for(let d=0;d<256;d++){const u=d/256,f=(l*256+d)*4,m=(zi(u,h,3,2,2,307)-.5)*.06,_=(u+m+1)%1,g=zi(_,h,14,3,4,419),p=Math.pow(We(Math.abs(g*2-1)*1.15),.72),x=on(_,h,10,12,521),M=We(Math.abs(x-.5)*6),v=on(_,h,64,8,617),R=We((p*.72+v*.28)*(.65+.35*M)),b=We(.96-R*.22),w=R*255|0,A=b*255|0;o[f]=w,o[f+1]=w,o[f+2]=w,o[f+3]=255,c[f]=A,c[f+1]=A,c[f+2]=A,c[f+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:Bi(t,!1),roughnessMap:Bi(e,!1)}}function sm(){const t=ii(256,256),e=ii(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,c=a.data,l=Ka(8191),h=new Float32Array(256),d=new Float32Array(256);for(let u=0;u<256;u++)h[u]=l(),d[u]=.5+.5*Math.sin(u/256*Math.PI*2*6);for(let u=0;u<256;u++){const f=u/256,m=h[u],_=d[u];for(let g=0;g<256;g++){const p=g/256,x=(u*256+g)*4,M=on(p,f,2,64,709),v=on(p,f,4,128,823),R=zi(p,f,3,4,2,919),b=We(.28+m*.16+M*.34+v*.22),w=We(.2+(1-M)*.14+_*.05+R*.09),A=b*255|0,y=w*255|0;o[x]=A,o[x+1]=A,o[x+2]=A,o[x+3]=255,c[x]=y,c[x+1]=y,c[x+2]=y,c[x+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:Bi(t,!1),roughnessMap:Bi(e,!1)}}function rm(){const t=ii(128,128),e=t.getContext("2d"),i=128*.5;e.clearRect(0,0,128,128);const n=e.createRadialGradient(i,i,128*.04,i,i,128*.48);return n.addColorStop(0,"rgba(20, 42, 78, 0.58)"),n.addColorStop(.32,"rgba(28, 54, 94, 0.40)"),n.addColorStop(.62,"rgba(42, 74, 118, 0.16)"),n.addColorStop(.84,"rgba(54, 88, 134, 0.04)"),n.addColorStop(1,"rgba(54, 88, 134, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128),$a(t)}function am(){const t=ii(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const i=[{x:32,y:32,r:22,a:.72},{x:23,y:30,r:15,a:.52},{x:41,y:33,r:16,a:.54},{x:30,y:22,r:14,a:.46},{x:35,y:41,r:13,a:.4},{x:25,y:40,r:11,a:.32},{x:42,y:24,r:11,a:.3}];for(let n=0;n<i.length;n++){const r=i[n],a=e.createRadialGradient(r.x,r.y,r.r*.08,r.x,r.y,r.r);a.addColorStop(0,`rgba(255, 255, 255, ${r.a})`),a.addColorStop(.45,`rgba(236, 248, 255, ${(r.a*.62).toFixed(3)})`),a.addColorStop(.8,`rgba(205, 234, 255, ${(r.a*.16).toFixed(3)})`),a.addColorStop(1,"rgba(205, 234, 255, 0.0)"),e.fillStyle=a,e.beginPath(),e.arc(r.x,r.y,r.r,0,Math.PI*2),e.fill()}return $a(t)}function om(){const t=ii(64,64),e=t.getContext("2d"),i=64*.5;e.clearRect(0,0,64,64);const n=e.createRadialGradient(i,i,0,i,i,30);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.16,"rgba(255, 248, 214, 0.92)"),n.addColorStop(.42,"rgba(255, 200, 110, 0.34)"),n.addColorStop(.75,"rgba(255, 140, 48, 0.08)"),n.addColorStop(1,"rgba(255, 120, 32, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.save(),e.translate(i,i);for(let a=0;a<4;a++){e.save(),e.rotate(a*Math.PI/2);const o=e.createLinearGradient(0,0,29,0);o.addColorStop(0,"rgba(255, 255, 255, 0.95)"),o.addColorStop(.45,"rgba(255, 232, 168, 0.48)"),o.addColorStop(1,"rgba(255, 200, 120, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-2.1),e.lineTo(29,0),e.lineTo(0,2.1),e.closePath(),e.fill(),e.restore()}for(let a=0;a<4;a++){e.save(),e.rotate(Math.PI/4+a*Math.PI/2);const o=e.createLinearGradient(0,0,16,0);o.addColorStop(0,"rgba(255, 255, 255, 0.65)"),o.addColorStop(1,"rgba(255, 225, 160, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-1.2),e.lineTo(16,0),e.lineTo(0,1.2),e.closePath(),e.fill(),e.restore()}e.restore();const r=e.createRadialGradient(i,i,0,i,i,5.5);return r.addColorStop(0,"rgba(255, 255, 255, 1.0)"),r.addColorStop(.65,"rgba(255, 252, 238, 0.85)"),r.addColorStop(1,"rgba(255, 240, 190, 0.0)"),e.fillStyle=r,e.beginPath(),e.arc(i,i,5.5,0,Math.PI*2),e.fill(),$a(t)}function lm(s,{top:t=1461388,mid:e=8045035,horizon:i=16769474,sun:n=16773596}={}){const r=new Ca(s),a=new sc,o=new an(12,24,16),c=new pt(t),l=new pt(e),h=new pt(i),d=new pt(n),u=h.clone().lerp(l,.55).multiplyScalar(.72),f=new Me({side:Pe,depthWrite:!1,uniforms:{uTop:{value:c},uMid:{value:l},uHorizon:{value:h},uGround:{value:u},uSun:{value:d},uSunDir:{value:new N(.42,.56,-.71).normalize()}},vertexShader:`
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
    `}),m=new it(o,f);a.add(m);const _=r.fromScene(a,.04);return a.remove(m),o.dispose(),f.dispose(),r.dispose(),_.texture}const cm=`
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ci=`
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
`,hm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,um=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,dm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,fm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,pm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,mm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,gm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,_m=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,vm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ci}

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
`,ml=[hm,um,dm,fm,pm,mm,gm,_m,vm];function mi(s=0){const t=Number.isInteger(s)&&s>=0&&s<ml.length?s:0;return new Me({uniforms:{uTime:{value:0}},vertexShader:cm,fragmentShader:ml[t],side:De,depthWrite:!0})}class xm{constructor(t){this.scene=t,this.map=ge.glacier,this.chunkProvider=null,this.chunks=new Map,this.peakGroups=new Map,this.chunkLength=ee.CHUNK_LENGTH,this.width=ee.CANYON_HALF_WIDTH*2+120,this.segX=48,this.segZ=34,this.graphicsMode="enhanced",this.runSeed=0,this.classicTerrainMat=new _t({vertexColors:!0,roughness:.72,metalness:.05,flatShading:!0}),this.classicPeakMat=new _t({vertexColors:!0,roughness:.85,metalness:.04,flatShading:!0}),this.snowMaps=em(),this.enhancedTerrainMat=new _t({vertexColors:!0,roughness:.62,metalness:.08,flatShading:!1,bumpMap:this.snowMaps.bumpMap,bumpScale:.28,roughnessMap:this.snowMaps.roughnessMap}),this._applySnowSparkleShader(this.enhancedTerrainMat),this.enhancedPeakMat=new _t({vertexColors:!0,roughness:.78,metalness:.05,flatShading:!0}),this.terrainMat=this.enhancedTerrainMat,this.peakMat=this.enhancedPeakMat}_applySnowSparkleShader(t){t.customProgramCacheKey=()=>"alpine-terrain-sparkle-v1",t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
}`)}}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,this.terrainMat=e==="enhanced"?this.enhancedTerrainMat:this.classicTerrainMat,this.peakMat=e==="enhanced"?this.enhancedPeakMat:this.classicPeakMat;for(const i of this.chunks.values())i.material=this.terrainMat;for(const i of this.peakGroups.values())i.traverse(n=>{n.isMesh&&(n.material=this.peakMat)})}setMap(t){this.map=t||ge.glacier,this.reset()}setChunkProvider(t){this.chunkProvider=t}setSeed(t){const e=Number.isFinite(t)?t:0;e!==this.runSeed&&(this.runSeed=e,this.reset())}_sp(){return(this.runSeed%1e3+1e3)%1e3*.137}getValleyCenterX(t){const e=this.map.valleyAmp1??24,i=this.map.valleyAmp2??16,n=this._sp(),r=t+Math.sin(t*.0021+n*1.7)*55;let a=Math.sin(r*.0042+n)*e*.62+Math.sin(r*.0017+1.3+n*.7)*i*.9+Math.sin(r*.0095+n*2.3)*7;const o=1-Math.exp(-Math.pow(t/70,2));return a*=o,Math.max(-48,Math.min(48,a))}getValleySlopeX(t){return this.getValleyCenterX(t+.5)-this.getValleyCenterX(t-.5)}_chunkSculpt(t,e,i,n){const r=i.downhillThemeIdx;if(r==null||i.kind==="surf")return null;const a=i.zStart-e,o=e-i.zEnd,c=Math.max(0,Math.min(1,Math.min(a,o)/28)),l=c*c*(3-2*c);if(l<=0)return null;const h=Math.abs(t),d=(_,g,p)=>{const x=Math.max(0,Math.min(1,(p-_)/(g-_)));return x*x*(3-2*x)},u=ee.CANYON_HALF_WIDTH;let f=0,m=1;if(r===1||r===6)m=1-.7*d(16,6,h),f=d(14,26,h)*2.4*d(u,22,h);else if(r===5){const _=Math.min(1.3,h/22);f=(_*_*5.5-3.2)*d(u*.95,8,h)-.4*Math.cos(e*.02),m=.35}else r===7?(f=Math.sin(e*.19)*Math.sin(t*.23+Math.sin(e*.05)*1.6)*1.5*d(u,10,h),m=.5):r===4||r===10?(f=d(18,u-4,h)*5.5,m=.6):r===3||r===8?(f=-d(u*.9,0,h)*3.2,m=.7):(f=Math.sin(e*.031+t*.03)*1.3+Math.sin(t*.06-e*.017)*.7,m=1.25);return{add:f*l,rollMul:1+(m-1)*l}}getHeight(t,e){const i=this.map.slopeGrade??ee.SLOPE_GRADE,n=e*i,r=this.getValleyCenterX(e),a=t-r,o=Math.abs(a),c=this.map.rollerScale??1,l=this._sp(),h=a+Math.sin(e*.011+l)*6+Math.sin(a*.03+e*.006)*3,d=e+Math.cos(a*.021+l*1.3)*9+Math.sin(e*.008+a*.012)*5,u=(Math.sin(d*.018+h*.014)*1.05+Math.cos(h*.05+d*.012)*.8+Math.sin(h*.1-d*.025)*.28)*c,f=a/ee.CANYON_HALF_WIDTH,m=f*f*7.5;let _=0;const g=ee.CANYON_HALF_WIDTH-10+Math.sin(e*.013+l*.9)*4+Math.sin(e*.037+l)*1.8;if(o>g){const b=o-g;_=Math.pow(b,1.52)*.42+Math.sin(e*.045+t*.08)*Math.min(b*.15,4.5)}const p=Math.exp(-Math.pow(e/30,2));let x=u*(1-p*.75),M=0,v=null;if(this.map.mode==="staged"&&this.chunkProvider&&e<-20&&(v=this.chunkProvider(e),v&&v.kind!=="surf")){const b=this._chunkSculpt(a,e,v,u);b&&(M=b.add,x*=b.rollMul)}let R=0;if(v&&v.kind==="surf"){const b=v.zStart-e,w=e-v.zEnd;if(b>2&&w>6){const A=Math.min(1,(b-2)/12),y=Math.min(1,(w-6)/16),S=Math.min(A,y),E=S*S*(3-2*S),P=Math.max(0,1-Math.pow(a/(ee.CANYON_HALF_WIDTH*1.15),4));R=-72*E*P}}return n+x+m+_+R+M}getNormal(t,e,i=new N){const r=this.getHeight(t-.65,e),a=this.getHeight(t+.65,e),o=this.getHeight(t,e-.65),c=this.getHeight(t,e+.65);return i.set(r-a,2*.65,o-c).normalize(),i}update(t){const e=Math.floor(-t/this.chunkLength),i=e-ee.CHUNKS_BEHIND,n=e+ee.CHUNKS_AHEAD;for(const[r,a]of this.chunks.entries())if(r<i||r>n){this.scene.remove(a),a.geometry.dispose(),this.chunks.delete(r);const o=this.peakGroups.get(r);o&&(this.scene.remove(o),o.traverse(c=>{c.geometry&&c.geometry.dispose()}),this.peakGroups.delete(r))}for(let r=i;r<=n;r++)this.chunks.has(r)||this._createChunk(r)}_createChunk(t){const e=-t*this.chunkLength,i=e-this.chunkLength,n=(e+i)*.5,r=this.getValleyCenterX(n),a=new ae,o=this.segX+1,c=this.segZ+1,l=o*c,h=new Float32Array(l*3),d=new Float32Array(l*3),u=new Float32Array(l*2),f=this.map.terrainColors,m=new pt(f.bright),_=new pt(f.shadow),g=new pt(f.track),p=new pt(f.rock),x=new pt(2045524),M=new pt(1641267),v=new pt(7018508),R=new pt(604985),b=[x,M,v,R,new pt(2771576),new pt(3811950),new pt(855859),new pt(7227920),new pt(1380423)],w=new pt;let A=0;for(let P=0;P<c;P++){const L=P/this.segZ,I=e-L*this.chunkLength,k=this.getValleyCenterX(I),O=this.map.slopeGrade??ee.SLOPE_GRADE;for(let W=0;W<o;W++){const J=(W/this.segX-.5)*this.width,nt=k+J,Z=this.getHeight(nt,I);h[A*3]=nt,h[A*3+1]=Z,h[A*3+2]=I,u[A*2]=J/22,u[A*2+1]=I/22;const vt=Math.abs(J),It=Math.sin(nt*.17+I*.19)*.5+.5,et=I*O-Z;if(this.map.mode==="staged"&&et>10){const dt=this.chunkProvider?this.chunkProvider(I):null,ct=dt&&dt.surfThemeIdx!==void 0?dt.surfThemeIdx:0,Dt=b[Math.max(0,Math.min(8,ct|0))],Nt=Math.min(1,(et-10)/36);w.copy(p).lerp(Dt,Nt)}else if(vt>ee.CANYON_HALF_WIDTH+6){const dt=Math.min(1,(vt-(ee.CANYON_HALF_WIDTH+6))/24);w.copy(_).lerp(p,dt*(.55+It*.35))}else vt<14?w.copy(m).lerp(g,.2+It*.14):w.copy(m).lerp(_,It*.38);d[A*3]=w.r,d[A*3+1]=w.g,d[A*3+2]=w.b,A++}}const y=[];for(let P=0;P<this.segZ;P++)for(let L=0;L<this.segX;L++){const I=P*o+L,k=I+1,O=(P+1)*o+L,W=O+1;y.push(I,k,O),y.push(k,W,O)}a.setAttribute("position",new ve(h,3)),a.setAttribute("color",new ve(d,3)),a.setAttribute("uv",new ve(u,2)),a.setIndex(y),a.computeVertexNormals();const S=new it(a,this.terrainMat);S.receiveShadow=!0,this.scene.add(S),this.chunks.set(t,S);const E=this._createFlankPeaks(t,n,r);this.scene.add(E),this.peakGroups.set(t,E)}_createFlankPeaks(t,e){const i=new $t,n=Math.abs(t*73856093+19349663),r=this.map.slopeGrade??ee.SLOPE_GRADE,a=this.map.terrainColors,o=c=>{const l=Math.sin(n+c*127.1)*43758.5453;return l-Math.floor(l)};for(let c=-1;c<=1;c+=2)for(let l=0;l<2;l++){const h=e+(o(c*10+l*3)-.5)*this.chunkLength,d=ee.CANYON_HALF_WIDTH+95+o(c*20+l*7)*90,u=this.getValleyCenterX(h)+c*d,f=h*r-15,m=58+o(c*30+l*5)*48,_=115+o(c*40+l*11)*110,g=new ri(m,_,6,3),p=g.attributes.position,x=new Float32Array(p.count*3),M=new pt(a.peakSnow),v=new pt(a.peakTint),R=new pt(a.rock),b=new pt;for(let A=0;A<p.count;A++){const y=p.getX(A),S=p.getY(A),E=p.getZ(A),P=(S+_*.5)/_;if(P<.96&&P>.05){const L=Math.sin(y*.13+E*.17+l)*.12*m*(1-P);p.setX(A,y+L),p.setZ(A,E-L*.7)}P>.58?b.copy(M).lerp(v,(P-.58)*.75):b.copy(R).lerp(M,Math.max(0,(P-.32)/.26)),x[A*3]=b.r,x[A*3+1]=b.g,x[A*3+2]=b.b}g.setAttribute("color",new ve(x,3)),g.computeVertexNormals();const w=new it(g,this.peakMat);w.position.set(u,f+_*.42,h),w.rotation.y=o(c*50+l)*Math.PI,i.add(w)}return i}reset(){for(const t of this.chunks.values())this.scene.remove(t),t.geometry.dispose();this.chunks.clear();for(const t of this.peakGroups.values())this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose()});this.peakGroups.clear()}}const Vs=["gold","cyan","magenta","mint"];function En(s,t,e,i,n,r=0){const a=s.rand(901+r)*Math.PI*2,o=s.rand(947+r)*Math.PI*2;return c=>t*Math.sin(c/i+a)+e*Math.sin(c/n+o)}function Ki(s,t,e,{step:i,gateHalf:n,swingBase:r,swingVar:a,offset:o=0,gates:c=!0,flip:l=!1,sway:h=null,offsetFn:d=null}){const{zStart:u}=t,{rand:f,playLen:m,safeStart:_}=e;let g=l?-e.curSide:e.curSide;const p=[];for(let x=_;x<=m-22;x+=i){const M=u-x,v=s.terrain.getValleyCenterX(M),R=h?h(x):0,b=d?d(x):o,w=v+b+R+g*(r+f(x+o)*a);p.push({x:w,z:M,halfWidth:n}),c&&s._addSlalomGate(w,M,g>0,n),g*=-1}return p}function gi(s,t){return-s.terrain.getValleySlopeX(t-12)*.72}function Mm(){const s=[];return{list:s,free(t,e,i,n,r=0,a=0){for(const o of s)if(t+r>o.endZ&&e-r<o.startZ&&Math.abs(i-o.x)<n+o.halfW+a)return!1;return!0},add(t,e,i,n){s.push({startZ:t,endZ:e,x:i,halfW:n})}}}function Sm(s,t,e,i={}){const{length:n=20,halfWidth:r=7,peakHeight:a=5.6,rot:o=0,rings:c=1,ringY:l=9.6}=i;s._addRamp({type:"kicker",x:t,z:e,length:n,halfWidth:r,peakHeight:a,elevOffset:-.3,rotY:o,lipLift:0});const h=e-n-6;for(let d=0;d<c;d++){const u=h-d*7;s._addRing(t,s.terrain.getHeight(t,u)+l+d*3.4,u)}}function ym(s,t){return s+6+Math.max(0,t-1)*7+4}function An(s,t,e,i,n,r=95){const a=n.length||20,o=n.rings||1,c=n.halfWidth||7,l=i-ym(a,o);return t.free(i,l,e,c,r)?(Sm(s,e,i,n),t.add(i,l,e,c),!0):!1}function Vr(s,t,e,i,n=95){const r=e.z-e.length;return t.free(e.z,r,e.x,i,n)?(s._addRail(e),t.add(e.z,r,e.x,i),!0):!1}function gl(s,t,e,i,n,r,a,o=130){const{zStart:c}=t,{rand:l,playLen:h,trailCorridors:d}=e;for(let u=0;u<n;u++){let f=Math.round(Math.max(90,Math.min(h-200,h*r[u%r.length])));const m=(u+(l(71)>.5?1:0))%2===0?1:-1,_=[18,24,30][Math.floor(l(f+9)*3)],g=s._sampleTrailX(i,c-f)+m*30;let p=!1;for(let M=0;M<8;M++){const v=c-f;if(a.free(v+40,v-_-70,g,12,o*.4)){p=!0;break}if(f+=45,f>h-160)break}if(!p)continue;const x=c-f;a.add(x+40,x-_-70,g,12),s._addForestSideRailPath(i,x,m,{type:"log",shape:l(f+5)>.5?"c_rail":"straight",curveDir:l(f+19)>.5?1:-1,length:_,height:1.05},d)}}function Rn(s,t,e,i){s._scatterTerrainStage(t.zStart-(t.index===0?30:14),e.zPlayEnd,e.trailCorridors,{mode:i,stageIdx:t.stageIdx,diff:t.diff})}function bm(s,t,e){const i=s.slice();for(let n=i.length-1;n>0;n--){const r=Math.floor(t(e+n*13.7)*(n+1));[i[n],i[r]]=[i[r],i[n]]}return i}function wm(s,t,e){const{zStart:i,stageIdx:n,diff:r,downhillThemeIdx:a}=t,{rand:o,playLen:c,trailCorridors:l}=e,h=s.terrain,d=Mm();switch(a){case 5:{const u=En(e,16,7,150,62,5),f=Ki(s,t,e,{step:90,gateHalf:8.5,swingBase:5,swingVar:6,sway:u});s._addTrailRibbon(f),l.push(f);let m=0,_=o(55)>.5?1:-1;for(let g=90;g<=c-90;g+=125+Math.floor(o(g+3)*20)){const p=i-g,x=h.getValleyCenterX(p),M=m%4;if(M===0||M===2){_*=-1;const v=40+Math.floor(o(g+7)*14),R=x+_*30,b=p-v;d.free(p,b,R,9,95)&&(s._addRamp({type:_<0?"left_ramp":"right_ramp",x:R,z:p,length:v,halfWidth:9,peakHeight:7+o(g+11)*2.5,elevOffset:-.3,rotY:gi(s,p),lipLift:0}),d.add(p,b,R,9))}else if(M===1){const v=s._sampleTrailX(f,p),R=o(g+17);An(s,d,v,p,{length:Math.round(20+R*8),halfWidth:7+R*2,peakHeight:+(5.8+R*2.2).toFixed(1),rot:gi(s,p),rings:1,ringY:10.5})}else{const v=-_;Vr(s,d,{type:"steel",shape:(m>>2)%2?"rainbow":"box",colorVariant:Vs[(m+n)%4],curveDir:v,x:x+v*36,z:p,length:30,height:1.2+(o(g+5)>.6?.5:0),rotY:gi(s,p)},4)}m++}return Rn(s,t,e,"powder_bowl"),!0}case 6:{const u=En(e,14,6,140,58,6),f=Ki(s,t,e,{step:85,gateHalf:8,swingBase:4,swingVar:5,sway:u});s._addTrailRibbon(f),l.push(f);const m=bm(["s_rail","dfd","battleship","double_barrel","rainbow","c_rail","box","straight"],o,600),_={s_rail:36,dfd:34,battleship:32,double_barrel:30,rainbow:28,c_rail:30,box:22,straight:34};let g=0,p=0;for(let x=85;x<=c-90;x+=120+Math.floor(o(x)*11)){const M=i-x,v=s._sampleTrailX(f,M),R=gi(s,M);if(p%3===2)An(s,d,v,M,{length:20,halfWidth:7,peakHeight:5.6,rot:R});else{const b=m[g%8],w=Vs[(g+n)%4];if(b==="c_rail"&&g%2===0)d.free(M,M-30,v,11,95)&&(s._addRail({type:"steel",shape:b,colorVariant:w,curveDir:1,x:v-7,z:M,length:30,height:1.25,rotY:R}),s._addRail({type:"steel",shape:b,colorVariant:Vs[(g+1)%4],curveDir:-1,x:v+7,z:M,length:30,height:1.25,rotY:R}),d.add(M,M-30,v,11));else if(b==="double_barrel"){const A=M-28-22;d.free(M,A,v,17,95)&&(s._addRail({type:"steel",shape:b,colorVariant:w,curveDir:1,x:v-11,z:M,length:_[b],height:1.3,rotY:R}),s._addRail({type:"steel",shape:"box",colorVariant:Vs[(g+2)%4],curveDir:1,x:v+11,z:M-28,length:22,height:1.1,rotY:R}),d.add(M,A,v,17))}else Vr(s,d,{type:"steel",shape:b,colorVariant:w,curveDir:o(x+23)>.5?1:-1,x:v,z:M,length:_[b],height:1.25,rotY:R},5);g++}p++}return Rn(s,t,e,"powder_bowl"),!0}case 7:{const u=En(e,14,8,120,48,7),f=Math.max(6.4,8.4-r*1.6),m=Ki(s,t,e,{step:52,gateHalf:f,swingBase:7,swingVar:9,sway:u});m.forEach((_,g)=>{_.halfWidth=f+Math.sin(g*.7+e.rand(31)*6)*1.2}),s._addTrailRibbon(m),l.push(m);for(let _=170;_<=c-120;_+=220+Math.floor(o(_)*30)){const g=i-_,p=(Math.floor(_/220)%2?1:-1)*(5+o(_+2)*3),x=s._sampleTrailX(m,g)+p;An(s,d,x,g,{length:18,halfWidth:6,peakHeight:5+o(_+4),rot:gi(s,g),rings:2,ringY:9.4},130)}return gl(s,t,e,m,c>800?2:1,[.3,.7],d,130),Rn(s,t,e,"boulder_field"),!0}case 8:{const u=En(e,20,6,170,70,8),f=Ki(s,t,e,{step:100,gateHalf:9,swingBase:4,swingVar:6,sway:u});s._addTrailRibbon(f),l.push(f);let m=0;for(let _=130;_<=c-150;_+=170+m%3*14){const g=i-_,p=s._sampleTrailX(f,g),x=Math.min(1,m/4);An(s,d,p,g,{length:Math.round(22+x*4),halfWidth:7.5+x*1.5,peakHeight:+(6.4+x*1).toFixed(1),rot:gi(s,g),rings:2+(x>.7?1:0),ringY:12},100),m++}return Rn(s,t,e,"powder_bowl"),!0}case 9:{const u=o(913)*Math.PI*2,f=En(e,10,5,140,60,9),m=v=>Math.sin(Math.max(0,Math.min(1,v/c))*Math.PI),_=v=>-(8+24*m(v))+f(v)*.6+Math.sin(v/95+u)*4,g=v=>8+24*m(v)+f(v)*.6+Math.sin(v/80+u+1.7)*4,p=Ki(s,t,e,{step:46,gateHalf:6.2,swingBase:2.5,swingVar:4,offsetFn:_}),x=Ki(s,t,e,{step:70,gateHalf:8.2,swingBase:2.5,swingVar:5,offsetFn:g,flip:!0,offset:1});s._addTrailRibbon(p),s._addTrailRibbon(x),l.push(p,x);let M=0;for(let v=190;v<=c-120;v+=240){const R=i-v,b=M%2?x:p,w=s._sampleTrailX(b,R);An(s,d,w,R,{length:19,halfWidth:6,peakHeight:5.2,rot:gi(s,R)},130),M++}return gl(s,t,e,x,c>800?2:1,[.35,.72],d,130),Rn(s,t,e,"dense_timber"),!0}case 10:{const u=En(e,12,8,110,38,10),f=Math.round(36-r*6),m=Ki(s,t,e,{step:f,gateHalf:Math.max(4.6,6.4-r*1.6),swingBase:6,swingVar:6,sway:u});m.forEach((g,p)=>{p%7===5&&(g.x+=p%2?6:-6)}),s._addTrailRibbon(m),l.push(m),[.33,.7].forEach(g=>{const p=i-Math.round(c*g),x=s._sampleTrailX(m,p);An(s,d,x,p,{length:20,halfWidth:6.4,peakHeight:5.4,rot:gi(s,p)},100)});let _=0;for(let g=230;g<=c-150;g+=260){const p=i-g,x=_%2?1:-1;Vr(s,d,{type:"steel",shape:_%2?"rainbow":"straight",colorVariant:_%2?"mint":"cyan",curveDir:x,x:h.getValleyCenterX(p)+x*42,z:p,length:28,height:1.2,rotY:gi(s,p)},4,60),_++}return Rn(s,t,e,"chute_slalom"),!0}default:return!1}}function Tm(s,t,e){const i=t.surfThemeIdx;if(i<4||i>8)return null;const{diff:n}=t,{rand:r,nomY:a,rampHalfW:o,rampPeakH:c,gapScale:l,sideSpread:h,zStopFilling:d}=e;let{zCur:u,side:f}=e;const m=s.terrain,_=b=>m.getValleyCenterX(b),g=b=>-m.getValleySlopeX(b)*.72,p=u-d,x=(b,w,A)=>s._addRing(b,a(w)+A,w),M=Math.min(35,Math.max(21,l)),v=(b,w,A,y,S,E,P,L,I)=>s._addRamp({type:b,x:w,z:A,length:y,halfWidth:S,peakHeight:E,elevOffset:P,floating:!0,rotY:L,lipLift:I}),R=(b,w,A)=>Math.max(w,Math.min(A,b));if(i===4){const b=Math.round(42+r(40)*20-n*4),w=Math.max(30,Math.min(R(b,42,62),Math.max(30,p))),A=u-w*.5,y=(6+r(41)*6)*f,S=-5.2-r(42)*1.4,E=Math.max(6.4,o-2.4),P=g(A)-f*(.06+r(43)*.06);v("wedge",_(A)+y,u,w,E,E*1.15,S,P,1.3);const L=u-w*.5;x(_(L)+y,L,7.4);const I=u-w-M*.5;x(_(I)+y*.3,I,7.2),u-=w+M,f*=-1}else if(i===5){const b=Math.min(Math.round(72-n*8),Math.max(44,p)),w=u-b*.5,A=Math.sin(r(51)*6.283+b*.1),y=Math.max(8,o-1.2),S=Math.max(y+2.8,h*.65+3)+(A*.5+.5)*3.8,E=g(w),P=f*(.05+r(52)*.05);v("left_ramp",_(w)+S,u,b,y,c,-6,E+P,1.2),v("right_ramp",_(w)-S,u,b,y,c,-6,E+P,1.2);for(const L of[.25,.55,.85]){const I=u-b*L;x(_(I)+Math.sin(L*6+r(53)*6.283)*2,I,8)}u-=b+M,f*=-1}else if(i===6){const b=Math.min(Math.round(66-n*8),Math.max(44,p)),w=u-b*.5,A=g(w),y=Math.max(7.2,o-2),S=Math.min(14,o+1),E=_(w)+f*(h+3);let P=_(w)-f*8.5;const L=Math.max(18,y+S+2);Math.abs(E-P)<L&&(P=E-f*L),v(f>0?"left_ramp":"right_ramp",E,u,b,y,c+1.5,-4.6,A+f*.03,1.4);for(const k of[.35,.7]){const O=u-b*k;x(E-f*2,O,10),x(E+f*1,O-3,10.4)}const I=Math.max(40,b-8);v("wedge",P,u-4,I,S,Math.min(16,S*1.1),-6.6,A,1.1),u-=b+M,f*=-1}else if(i===7){const w=3+Math.floor(r(71)*2.999),A=Math.max(1,Math.floor((p-M)/38)),y=Math.min(w,A),S=.08+r(72)*.06+n*.03;let E=_(u)+f*9,P=u,L=g(P);for(let k=0;k<y;k++){v(f>0?"left_ramp":"right_ramp",E,P,40,o,c,-5.8,L,k===y-1?1.3:.4),(k===1||k===y-1)&&x(E-Math.sin(L)*40*.5-f*Math.cos(L)*4.5,P-Math.cos(L)*40*.5+f*Math.sin(L)*4.5,7.2),E-=Math.sin(L)*38,P-=Math.cos(L)*38;const O=g(P)+R((_(P)-E)*.012,-.35,.35)-f*S*(k+1)*.5;L+=R(O-L,-.2,.2)}const I=P-M*.5;x(E-Math.sin(L)*M*.5,I,7.4),u=Math.min(P-M,u-20),f*=-1}else{const b=Math.min(Math.round(46-n*4),Math.max(38,p)),w=u-b*.5,A=g(w)+f*(.1+r(81)*.1),y=_(w)+f*(5+r(82)*3);v("wedge",y,u,b,o,c,-5.8,A,1.4);const S=n>.5?3:2,E=u-b,P=y-Math.sin(A)*b*.5;for(let L=1;L<=S;L++){const I=L/(S+1),k=E-M*I,O=P-Math.sin(A)*M*I;x(O,k,7.4+Math.sin(I*Math.PI)*1.2-L*.2)}u-=b+M,f*=-1}return{zCur:u,side:f}}function me(s){const t=Math.sin(s*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function ai(s,t){const e=s.attributes.position;for(let i=0;i<e.count;i++){const n=e.getX(i),r=e.getY(i),a=e.getZ(i),o=t(n,r,a,i);o&&e.setXYZ(i,o[0],o[1],o[2])}return e.needsUpdate=!0,s.computeVertexNormals(),s}function de(s,t,e,i,n={}){const{lobes:r=7,scallop:a=.22,droop:o=.32,twist:c=.18,asymX:l=.06,asymZ:h=.05,seed:d=1,topFlatten:u=0,bottomPinch:f=1}=n,m=new ri(s,t,e,i,!1),_=t*.5;return ai(m,(g,p,x)=>{const M=Bl.clamp((p+_)/Math.max(1e-4,t),0,1),v=Math.hypot(g,x),R=Math.atan2(x,g);if(v<1e-4){const k=M>.5?-u*t:0;return[g,p+k,x]}const b=Math.pow(1-M,1.15),w=Math.sin(R*r+d*3.1+M*c*Math.PI*2),A=Math.cos(R*(r+3)-d*5.7+M*2.1),y=Math.sin(g*1.9+p*1.3+x*2.1+d*7.3),S=1+b*(a*w+a*.35*A+.07*y)-(1-M)*(1-f)*.18,E=-b*o*(.55+.45*Math.max(0,w))+.06*y*(1-M),P=l*Math.sin(M*Math.PI*.7+d)*t*M,L=h*Math.cos(M*Math.PI*.6+d*1.7)*t*M,I=M>.72?-(M-.72)*u*t:0;return[g*S+P,p+E+I,x*S+L]})}function _i(s,t,e,i,n,r,a=0,o=.22){const c=new rr(s,t);return ai(c,(l,h,d)=>{const u=Math.sin(l*1.35+r*2.7)*Math.cos(d*1.28-r*1.9),f=Math.sin(h*1.75-l*.92+r*4.3),m=Math.cos(d*2.25+h*1.45+r*6.1),g=1+(Math.abs(u)*-o*.55+f*o*.65+m*.1);let p=l*g*e,x=h*g*i,M=d*g*n;if(a>0&&x>s*i*.35){const v=s*i*.35;x=v+(x-v)*(1-a)}if(x<-s*i*.55){const v=-s*i*.55;x=v+(x-v)*.58}return[p,x,M]})}function $i(s,t,e,i,n,r=.22){const a=new an(s,12,8,0,Math.PI*2,0,Math.PI*.62);return ai(a,(o,c,l)=>{const h=Math.atan2(l,o),d=Math.hypot(o,l)/Math.max(1e-4,s),u=Math.sin(h*5+n*2.9)*.13+Math.cos(h*3-n*4.1)*.08,f=Math.sin(o*2.1+l*1.8+n)*.06,m=1+d*u,_=-Math.pow(d,1.8)*r*s*(.65+.35*Math.sin(h*4+n));return[o*m*t,c*e+_+f*s*e,l*m*i]})}function es(s,t,e,i,n,r){const a=new rr(s,t);return ai(a,(o,c,l)=>{const h=Math.sin(o*1.8+c*1.2+r*3.1),d=Math.cos(l*1.9-c*1.4+r*5.7),u=Math.sin(o*2.7-l*2.3+r*1.9),f=1+h*.14+d*.1+u*.06,m=c<0?.72:1;return[o*f*e,c*f*i*m,l*f*n]})}function Wr(s,t,e,i=10,n=7,r=1){const a=new Ke(s),o=new $e(a,i,1,n,!1),c=o.attributes.position,l=new N,h=new N,d=n+1;for(let u=0;u<=i;u++){const f=u/i;a.getPointAt(f,l);const m=f<.28?Math.pow(1-f/.28,1.7)*.42:0,_=Bl.lerp(t,e,f)*(1+m);for(let g=0;g<d;g++){const p=u*d+g;h.fromBufferAttribute(c,p).sub(l);const x=1+Math.sin(g*2.1+f*8+r*3.7)*.06;h.multiplyScalar(_*x).add(l),c.setXYZ(p,h.x,h.y,h.z)}}return c.needsUpdate=!0,o.computeVertexNormals(),o}function ji(s,t,e,i=6,n=.18,r=1){const a=new Ge(t,s,e,i,4,!1);return a.translate(0,e*.5,0),ai(a,(o,c,l)=>{const h=c/Math.max(1e-4,e),d=Math.sin(h*Math.PI*1.15+r)*n*e*h,u=Math.cos(h*Math.PI*.9-r*1.7)*n*.45*e*h;return[o+d,c,l+u]})}function Em(){if(typeof document>"u")return null;const s=128,t=256,e=document.createElement("canvas");e.width=s,e.height=t;const i=e.getContext("2d");if(!i)return null;const n=i.createLinearGradient(0,0,s,0);n.addColorStop(0,"#d9d1c2"),n.addColorStop(.28,"#f1ece2"),n.addColorStop(.62,"#ebe4d6"),n.addColorStop(1,"#d6cebe"),i.fillStyle=n,i.fillRect(0,0,s,t);for(let o=0;o<65;o++){const c=me(o*3.1+1.4)*s,l=.03+me(o*7.2)*.05;i.fillStyle=o%2===0?`rgba(120,108,92,${l})`:`rgba(255,252,244,${l+.02})`,i.fillRect(c,0,1+me(o*2.3)*2.5,t)}for(let o=0;o<95;o++){const c=me(o*11.3+2.1)*s,l=me(o*5.7+9.4)*t,h=6+me(o*13.7)*24,d=1.2+me(o*4.9)*2.4,u=Math.floor(38+me(o*8.1)*34);i.fillStyle=`rgba(${u},${u-4},${u-10},${.55+me(o*6.3)*.35})`,i.beginPath(),i.ellipse(c,l,h*.5,d*.5,(me(o*2.9)-.5)*.08,0,Math.PI*2),i.fill()}for(let o=0;o<9;o++){const c=12+me(o*19.1+4.2)*(s-24),l=18+me(o*17.3+1.8)*(t-36),h=8+me(o*3.7)*12,d=5+me(o*5.1)*8;i.fillStyle="rgba(42,35,30,0.82)",i.beginPath(),i.ellipse(c,l,h*.5,d*.5,(me(o)-.5)*.25,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(92,78,64,0.45)",i.lineWidth=1.5,i.beginPath(),i.ellipse(c,l,h*.65,d*.68,0,0,Math.PI*2),i.stroke()}for(let o=0;o<24;o++){const c=me(o*23.1+8.3)*s,l=me(o*14.9+5.1)*t,h=2+me(o*6.7)*5;i.fillStyle=`rgba(116,132,102,${.18+me(o*9.2)*.2})`,i.beginPath(),i.arc(c,l,h,0,Math.PI*2),i.fill()}const r=i.createLinearGradient(0,t*.78,0,t);r.addColorStop(0,"rgba(48,40,34,0)"),r.addColorStop(1,"rgba(44,36,30,0.58)"),i.fillStyle=r,i.fillRect(0,t*.78,s,t*.22);const a=new Yn(e);return a.wrapS=Ei,a.wrapT=Ei,a.colorSpace=Ce,a.needsUpdate=!0,a}function Am(){if(typeof document>"u")return null;const s=64,t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d");if(!e)return null;const i=s*.5,n=s*.5;e.fillStyle="#c9a374",e.fillRect(0,0,s,s);const r=9;for(let o=r;o>=1;o--){const c=o/r*(s*.49);e.fillStyle=o%2===0?"#c49867":"#d5b286",e.beginPath(),e.arc(i,n,c,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(116,78,44,0.38)",e.lineWidth=1,e.stroke()}e.strokeStyle="#4e3727",e.lineWidth=4,e.beginPath(),e.arc(i,n,s*.47,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(72,48,28,0.45)",e.lineWidth=1.2,e.beginPath(),e.moveTo(i,n),e.lineTo(i+s*.34,n-s*.14),e.stroke();const a=new Yn(t);return a.colorSpace=Ce,a.needsUpdate=!0,a}class Rm{constructor(t={}){this.sharedMats=t||{},this.graphicsMode="enhanced",this._sharedGeos=new Set,this._internalMats=new Set,this._internalTex=new Set,this._buildMaterials(),this._buildGeometries()}_regGeo(t){return this._sharedGeos.add(t),t}_regMat(t){return this._internalMats.add(t),t}_regTex(t){return t&&this._internalTex.add(t),t}_buildMaterials(){const t=this.sharedMats;this.trunkMat=t.trunkMat||this._regMat(new _t({color:4928550,roughness:.9})),this.pineMat=t.pineMat||this._regMat(new _t({color:1920318,roughness:.82,flatShading:!0})),this.pineMatAlt=t.pineMatAlt||this._regMat(new _t({color:1391921,roughness:.85,flatShading:!0})),this.pineSnowMat=t.pineSnowMat||this._regMat(new _t({color:15661055,roughness:.72,flatShading:!0})),this.rockMat=t.rockMat||this._regMat(new _t({color:6056828,roughness:.88,flatShading:!0})),this.iceCrystalMat=t.iceCrystalMat||this._regMat(new _t({color:10542335,roughness:.18,metalness:.1,flatShading:!0})),this.contactShadowMat=t.contactShadowMat||this._regMat(new Fn({color:1782608,transparent:!0,opacity:.24,depthWrite:!1})),this._birchTex=this._regTex(Em()),this.birchBarkMat=this._regMat(new _t({color:16052454,map:this._birchTex||null,roughness:.84,metalness:0})),this.birchLeafMats=[this._regMat(new _t({color:14256683,roughness:.82,flatShading:!0})),this._regMat(new _t({color:15382843,roughness:.78,flatShading:!0})),this._regMat(new _t({color:12081700,roughness:.84,flatShading:!0}))],this.spruceMat=this._regMat(new _t({color:1787712,roughness:.84,flatShading:!0})),this.spruceMatDark=this._regMat(new _t({color:1325106,roughness:.88,flatShading:!0})),this.firMat=this._regMat(new _t({color:2970692,roughness:.86,flatShading:!0})),this.firMatDark=this._regMat(new _t({color:2179124,roughness:.89,flatShading:!0})),this.hemlockMat=this._regMat(new _t({color:1586221,roughness:.88,flatShading:!0})),this.juniperMat=this._regMat(new _t({color:3494970,roughness:.9,flatShading:!0})),this.snagBarkMat=this._regMat(new _t({color:7564130,roughness:.94,metalness:0,flatShading:!0})),this._woodRingTex=this._regTex(Am()),this.stumpTopMat=this._regMat(new _t({color:14663830,map:this._woodRingTex||null,roughness:.86,metalness:0})),this.slateMat=this._regMat(new _t({color:4542558,roughness:.62,metalness:.08,flatShading:!0})),this.graniteAltMat=this._regMat(new _t({color:6779003,roughness:.86,metalness:.02,flatShading:!0})),this.erraticMat=this._regMat(new _t({color:8694468,roughness:.34,metalness:.14,flatShading:!0})),this.snowCrustMat=this._regMat(new _t({color:16054524,roughness:.68,metalness:0,emissive:1715524,emissiveIntensity:.16,flatShading:!0})),this.iceShardMat=this._regMat(new _t({color:11461631,roughness:.15,metalness:.08,transparent:!0,opacity:.78,emissive:3899048,emissiveIntensity:.24,flatShading:!0}))}_buildGeometries(){if(this.sharedMats.shadowDiscGeo)this.shadowDiscGeo=this.sharedMats.shadowDiscGeo;else{const t=new hn(1,1);t.rotateX(-Math.PI/2),this.shadowDiscGeo=this._regGeo(t)}this.spruceTrunkGeo=this._regGeo(ji(.46,.22,8.6,7,.025,1.3)),this.spruceTrunkGeo.translate(0,-1.65,0),this.firTrunkGeo=this._regGeo(ji(.56,.28,6.2,7,.02,2.7)),this.firTrunkGeo.translate(0,-1.55,0),this.birchTrunkGeo=this._regGeo(Wr([new N(0,-1.6,0),new N(.08,.7,.04),new N(-.14,2.9,.12),new N(.22,4.9,-.05),new N(.36,6.3,-.1)],.3,.1,10,7,1.9)),this.birchTwinGeo=this._regGeo(Wr([new N(-.12,-1.55,.05),new N(-.36,.65,.18),new N(-.78,2.4,.32),new N(-1.05,4.2,.22),new N(-1.12,5.15,.1)],.22,.08,9,6,4.1)),this.birchBranchGeo=this._regGeo(ji(.09,.035,1.85,5,.16,3.2)),this.snagTrunkGeo=this._regGeo(Wr([new N(0,-1.65,0),new N(.14,.8,-.06),new N(-.22,2.9,.18),new N(.16,5.1,.08),new N(-.12,7.1,-.18),new N(-.28,8.2,-.22)],.44,.11,11,7,5.8)),this.snagBranchLongGeo=this._regGeo(ji(.13,.03,2.45,5,.24,6.1)),this.snagBranchShortGeo=this._regGeo(ji(.1,.025,1.45,5,.28,8.4)),this.snagTwigGeo=this._regGeo(ji(.05,.015,.82,4,.3,10.2)),this.stumpBodyGeo=this._regGeo(ai(new Ge(.76,1.08,2.75,9,4,!1),(t,e,i)=>{const n=(e+1.375)/2.75,r=Math.atan2(i,t),a=n<.45?Math.pow(1-n/.45,1.5)*.28:0,o=Math.sin(r*5+1.2)*(.09+a*.7)+Math.cos(r*3-.6)*.06;return[t*(1+o),e,i*(1+o)]})),this.stumpBodyGeo.translate(0,-.075,0),this.stumpTopGeo=this._regGeo(new Ge(.74,.74,.09,9)),this.stumpSplinterGeo=this._regGeo(ji(.24,.04,.85,5,.14,11.7)),this.spruceTiers=[this._regGeo(de(2.38,3.6,10,3,{lobes:7,scallop:.24,droop:.36,seed:1.1})),this._regGeo(de(2.04,3.35,10,3,{lobes:7,scallop:.23,droop:.34,seed:2.3})),this._regGeo(de(1.66,3.05,9,3,{lobes:6,scallop:.22,droop:.3,seed:3.7})),this._regGeo(de(1.26,2.75,9,2,{lobes:6,scallop:.2,droop:.24,seed:5.1})),this._regGeo(de(.86,2.45,8,2,{lobes:5,scallop:.16,droop:.18,seed:6.4}))],this.spruceCaps=[this._regGeo(de(1.92,1.55,9,2,{lobes:7,scallop:.24,droop:.3,topFlatten:.08,seed:1.9})),this._regGeo(de(1.52,1.45,9,2,{lobes:6,scallop:.22,droop:.28,topFlatten:.06,seed:3.3})),this._regGeo(de(1.12,1.38,8,2,{lobes:6,scallop:.2,droop:.24,seed:4.9})),this._regGeo(de(.76,1.75,8,2,{lobes:5,scallop:.16,droop:.16,seed:6.7}))],this.firTiers=[this._regGeo(de(3.25,2.75,11,3,{lobes:8,scallop:.26,droop:.48,seed:2.1})),this._regGeo(de(2.68,2.65,10,3,{lobes:7,scallop:.25,droop:.44,seed:3.9})),this._regGeo(de(2.04,2.45,9,3,{lobes:6,scallop:.22,droop:.38,seed:5.5})),this._regGeo(de(1.36,2.25,8,2,{lobes:5,scallop:.18,droop:.28,seed:7.2}))],this.firTopSnowGeo=this._regGeo(de(1.32,1.9,9,2,{lobes:6,scallop:.22,droop:.36,topFlatten:.14,seed:8.1})),this.firPillowGeo=this._regGeo($i(1.15,1.25,.52,1.05,3.4,.28)),this.hemlockTiers=[this._regGeo(de(2.72,2.4,10,3,{lobes:7,scallop:.24,droop:.42,seed:4.1})),this._regGeo(de(2.18,2.2,10,3,{lobes:7,scallop:.23,droop:.38,seed:5.6})),this._regGeo(de(1.62,2,9,2,{lobes:6,scallop:.21,droop:.32,seed:6.9})),this._regGeo(de(1.06,1.85,8,2,{lobes:5,scallop:.18,droop:.24,seed:8.2}))],this.hemlockSnowTiers=[this._regGeo(de(2.62,1.55,10,2,{lobes:7,scallop:.26,droop:.42,topFlatten:.12,seed:4.4})),this._regGeo(de(2.14,1.48,10,2,{lobes:7,scallop:.25,droop:.4,topFlatten:.1,seed:5.9})),this._regGeo(de(1.62,1.42,9,2,{lobes:6,scallop:.23,droop:.34,topFlatten:.08,seed:7.2})),this._regGeo(de(1.16,1.65,8,2,{lobes:5,scallop:.2,droop:.28,seed:8.6}))],this.birchPuffLargeGeo=this._regGeo(es(1.52,1,1.12,.96,1.04,2.4)),this.birchPuffMedGeo=this._regGeo(es(1.18,1,1.05,.92,1.12,5.1)),this.birchPuffSmallGeo=this._regGeo(es(.86,1,1.08,.85,.98,7.8)),this.juniperPuffMainGeo=this._regGeo(es(1.28,1,1.24,.72,1.16,3.3)),this.juniperPuffSideGeo=this._regGeo(es(.95,1,1.18,.65,1.12,6.2)),this.juniperSnowGeo=this._regGeo($i(.95,1.15,.38,1.02,5.4,.22)),this.graniteHeroGeo=this._regGeo(_i(2.05,1,1.16,.98,1.02,1.7,.34,.22)),this.graniteCapGeo=this._regGeo($i(1.88,1.12,.44,.96,2.2,.26)),this.slateSlabGeo=this._regGeo(_i(2.25,1,1.48,.56,.88,4.3,.62,.28)),this.slateSnowRidgeGeo=this._regGeo($i(1.72,1.42,.24,.58,4.9,.16)),this.spireBaseGeo=this._regGeo(_i(1.55,1,1.18,.68,1.08,7.1,.38,.26)),this.spireShaftGeo=this._regGeo(ai(new Ge(.42,1.16,6.4,7,5,!1),(t,e,i)=>{const n=(e+3.2)/6.4,r=Math.atan2(i,t),a=Math.sin(r*4+n*5.2+2.1)*.22+Math.cos(r*3-n*3.7)*.15,o=n>.44&&n<.62?.8:1,c=Math.sin(n*Math.PI*.85)*.48+n*.24,l=Math.cos(n*Math.PI*.7)*.22;return[t*(1+a)*o+c,e,i*(1+a)*o+l]})),this.spireNotchSnowGeo=this._regGeo($i(.84,1.06,.38,.92,9.2,.24)),this.clusterRockAGeo=this._regGeo(_i(1.18,1,1.08,.86,.96,8.3,.25,.24)),this.clusterRockBGeo=this._regGeo(_i(.92,0,1.24,.76,.94,11.4,.35,.26)),this.clusterPebbleGeo=this._regGeo(_i(.62,0,1.15,.68,.98,13.7,.2,.22)),this.erraticGeo=this._regGeo(_i(1.88,0,1.14,1.24,.92,6.4,.18,.32)),this.erraticSnowGeo=this._regGeo($i(1.36,1.04,.36,.84,7.6,.2)),this.driftMoundGeo=this._regGeo(ai(new an(2.4,14,9,0,Math.PI*2,0,Math.PI*.62),(t,e,i)=>{const n=Math.atan2(i,t),r=1+Math.sin(n*2+.8)*.16+Math.cos(t*.9+i*.7)*.08;return[t*r*1.25,e*.82,i*r*1.02]})),this.driftFaceRockGeo=this._regGeo(_i(1.52,1,1.12,.94,.72,14.2,.22,.28)),this.powderDriftGeo=this._regGeo(ai(new an(1.65,14,8,0,Math.PI*2,0,Math.PI*.56),(t,e,i)=>{const n=Math.cos(i*1.5)*.12+Math.sin(t*.85+1.1)*.09,r=1-Math.min(.45,Math.abs(t)*.18);return[t*1.85,Math.max(-.28,e*.44*r+n*.35),i*.76]})),this.iceShardGeo=this._regGeo(ai(new ri(.44,2.35,5,2,!1),(t,e,i)=>{const n=(e+1.175)/2.35,r=n<.2?.82+n:1;return[t*1.18*r,e,i*.68*r]})),this.iceShardGeo.translate(0,.82,0),this.cairnStoneGeo=this._regGeo(_i(.56,0,1.32,.46,1.12,16.5,.68,.16)),this.cairnTuftGeo=this._regGeo($i(.32,1.1,.46,.98,17.9,.12))}isSharedGeo(t){return this._sharedGeos.has(t)}setGraphicsMode(t){this.graphicsMode=t==="enhanced"?"enhanced":"classic";const e=this.graphicsMode==="enhanced";this.slateMat.roughness=e?.56:.76,this.erraticMat.roughness=e?.3:.52,this.snowCrustMat.emissiveIntensity=e?.16:.08,this.iceShardMat.opacity=e?.78:.66}_addContactShadow(t,e,i,n){const r=new it(this.shadowDiscGeo,this.contactShadowMat);return r.position.y=.06/Math.max(.25,i),r.scale.set(e,1,e),r.castShadow=!1,r.receiveShadow=!1,r.userData.isContactShadow=!0,r.visible=!!n,t.add(r),r}_makeMesh(t,e,{cast:i=!0,receive:n=!0,enhancedOnly:r=!1,isEnhanced:a=!0}={}){const o=new it(t,e);return o.castShadow=i,o.receiveShadow=n,r&&(o.userData.enhancedOnly=!0,o.visible=!!a),o}createTree(t="tall_spruce",e=1,i=.5,n=.5,r=!0){const a=new $t,o=!!r,c=Math.max(.2,e);let l=.52,h=2.7,d=10.5;switch(t){case"tall_spruce":{l=.52,h=2.7,d=13;const u=this._makeMesh(this.spruceTrunkGeo,this.trunkMat);a.add(u);const f=[2.6,4.9,7.1,9.2,11.2],m=(i-.5)*.06,_=(n-.5)*.06;for(let p=0;p<this.spruceTiers.length;p++){const x=p%2===0?this.spruceMat:this.spruceMatDark,M=p===0,v=this._makeMesh(this.spruceTiers[p],x,{enhancedOnly:M,isEnhanced:o});v.position.set(m*(p+1)*1.4,f[p],_*(p+1)*1.4),v.rotation.y=i*Math.PI*2+p*.88,v.rotation.x=_*.4,v.rotation.z=-m*.4,a.add(v)}const g=[5.95,8.05,10.05,12.15];for(let p=0;p<this.spruceCaps.length;p++){const x=this._makeMesh(this.spruceCaps[p],this.snowCrustMat,{enhancedOnly:p<2,isEnhanced:o});x.position.set(m*(p+2.2)*1.4,g[p],_*(p+2.2)*1.4),x.rotation.y=i*Math.PI*2+(p+1)*.88+.14,a.add(x)}this._addContactShadow(a,5.4,c,o);break}case"broad_fir":{l=.6,h=3.4,d=9;const u=this._makeMesh(this.firTrunkGeo,this.trunkMat);a.add(u);const f=[2.25,4.1,5.85,7.55];for(let p=0;p<this.firTiers.length;p++){const x=p%2===0?this.firMat:this.firMatDark,M=this._makeMesh(this.firTiers[p],x,{enhancedOnly:p===0,isEnhanced:o}),v=Math.sin(i*6.28+p*2.1)*(.22-p*.04),R=Math.cos(n*6.28+p*1.9)*(.22-p*.04);M.position.set(v,f[p],R),M.rotation.y=n*Math.PI*2+p*1.05,M.rotation.x=Math.sin(p+i*5)*.065,M.rotation.z=Math.cos(p+n*5)*.065,a.add(M)}const m=this._makeMesh(this.firTopSnowGeo,this.snowCrustMat);m.position.set((i-.5)*.16,8.25,(n-.5)*.16),m.rotation.y=i*Math.PI*2,a.add(m);const _=this._makeMesh(this.firPillowGeo,this.snowCrustMat,{enhancedOnly:!0,isEnhanced:o});_.position.set(1.05,5.05,.45),_.rotation.set(.18,i*3.1,-.22),a.add(_);const g=this._makeMesh(this.firPillowGeo,this.snowCrustMat,{enhancedOnly:!0,isEnhanced:o});g.position.set(-1.15,3.25,-.62),g.scale.setScalar(1.08),g.rotation.set(-.2,n*3.4,.24),a.add(g),this._addContactShadow(a,6.8,c,o);break}case"snow_hemlock":{l=.56,h=2.95,d=8.9;const u=this._makeMesh(this.firTrunkGeo,this.trunkMat);u.scale.set(.84,1.06,.84),a.add(u);const f=(i-.5)*.08,m=[2.15,3.95,5.75,7.45];for(let _=0;_<this.hemlockTiers.length;_++){const g=this._makeMesh(this.hemlockTiers[_],this.hemlockMat,{enhancedOnly:_===0,isEnhanced:o});g.position.set(f*(_+1),m[_],0),g.rotation.y=i*Math.PI*2+_*.92,a.add(g);const p=this._makeMesh(this.hemlockSnowTiers[_],this.snowCrustMat,{enhancedOnly:_===0,isEnhanced:o});p.position.set(f*(_+1),m[_]+.58,0),p.rotation.y=i*Math.PI*2+_*.92+.1,a.add(p)}this._addContactShadow(a,5.9,c,o);break}case"alpine_birch":{const u=i>.44;l=u?.64:.46,h=u?2.8:2.3,d=9;const f=Math.min(2,Math.floor(n*3)),m=this.birchLeafMats[f],_=this.birchLeafMats[(f+1)%3],g=this._makeMesh(this.birchTrunkGeo,this.birchBarkMat);a.add(g);const p=this._makeMesh(this.birchBranchGeo,this.birchBarkMat);p.position.set(.08,4.35,-.02),p.rotation.set(.28,i*2.2,-.68),a.add(p);const x=this._makeMesh(this.birchBranchGeo,this.birchBarkMat,{enhancedOnly:!0,isEnhanced:o});x.position.set(.24,5.1,-.06),x.scale.setScalar(.78),x.rotation.set(-.32,n*3.1,.58),a.add(x);const M=[{geo:this.birchPuffLargeGeo,mat:m,pos:[.35,6.75,-.08],rot:[.1,i*4,.08]},{geo:this.birchPuffMedGeo,mat:_,pos:[1.18,5.72,.25],rot:[.15,n*5,-.14]},{geo:this.birchPuffMedGeo,mat:m,pos:[-.42,6.1,-.45],rot:[-.1,i*2,.12]},{geo:this.birchPuffSmallGeo,mat:_,pos:[.55,8.05,-.15],rot:[.2,n*3,-.1],enhOnly:!0},{geo:this.birchPuffSmallGeo,mat:m,pos:[.1,5.3,.65],rot:[-.12,i*6,.18],enhOnly:!0}];for(const v of M){const R=this._makeMesh(v.geo,v.mat,{enhancedOnly:!!v.enhOnly,isEnhanced:o});R.position.set(v.pos[0],v.pos[1],v.pos[2]),R.rotation.set(v.rot[0],v.rot[1],v.rot[2]),a.add(R)}if(u){const v=this._makeMesh(this.birchTwinGeo,this.birchBarkMat);a.add(v);const R=this._makeMesh(this.birchPuffMedGeo,_);R.position.set(-1.12,5.45,.12),R.rotation.set(.08,n*4.5,.16),a.add(R);const b=this._makeMesh(this.birchPuffSmallGeo,m,{enhancedOnly:!0,isEnhanced:o});b.position.set(-1.62,4.75,.42),b.rotation.set(-.14,i*5.2,.22),a.add(b)}this._addContactShadow(a,u?5.6:4.6,c,o);break}case"dead_snag":{l=.44,h=1.7,d=8.25;const u=this._makeMesh(this.snagTrunkGeo,this.snagBarkMat);a.add(u);const f=[{geo:this.snagBranchLongGeo,pos:[-.14,2.75,.14],rot:[.22,.4+i*.8,.78]},{geo:this.snagBranchLongGeo,pos:[.1,4.35,.08],rot:[-.18,2.9+n*.7,-.72]},{geo:this.snagBranchShortGeo,pos:[.06,5.55,.04],rot:[.35,1.8+i*1.1,.65]},{geo:this.snagBranchShortGeo,pos:[-.1,6.75,-.14],rot:[-.28,4.6+n*.9,-.58]},{geo:this.snagTwigGeo,pos:[-.85,3.65,.35],rot:[.15,.6,.42],enhOnly:!0}];for(const _ of f){const g=this._makeMesh(_.geo,this.snagBarkMat,{enhancedOnly:!!_.enhOnly,isEnhanced:o});g.position.set(_.pos[0],_.pos[1],_.pos[2]),g.rotation.set(_.rot[0],_.rot[1],_.rot[2]),a.add(g)}const m=this._makeMesh(this.cairnTuftGeo,this.snowCrustMat,{cast:!1,enhancedOnly:!0,isEnhanced:o});m.position.set(-.34,2.98,.18),m.scale.set(1.25,.75,1),a.add(m),this._addContactShadow(a,3.4,c,o);break}case"mountain_juniper":{l=.68,h=2.2,d=1.25;const u=this._makeMesh(this.juniperPuffMainGeo,this.juniperMat);u.position.set(0,.12,0),u.rotation.y=i*Math.PI*2,a.add(u);const f=this._makeMesh(this.juniperPuffSideGeo,this.firMatDark);f.position.set(.95,-.05,.48),f.rotation.y=n*Math.PI*2,a.add(f);const m=this._makeMesh(this.juniperPuffSideGeo,this.juniperMat);m.position.set(-.88,-.1,-.36),m.scale.set(1.06,.92,1.04),m.rotation.y=(i+n)*Math.PI,a.add(m);const _=this._makeMesh(this.stumpBodyGeo,this.firMatDark,{cast:!1});_.position.set(0,-.45,0),_.scale.set(.9,.72,.9),a.add(_);const g=this._makeMesh(this.juniperSnowGeo,this.snowCrustMat,{cast:!1});g.position.set(.08,.86,-.04),g.rotation.y=i*4.2,a.add(g);const p=this._makeMesh(this.juniperSnowGeo,this.snowCrustMat,{cast:!1,enhancedOnly:!0,isEnhanced:o});p.position.set(.92,.56,.45),p.scale.setScalar(.72),p.rotation.y=n*5,a.add(p),this._addContactShadow(a,4.4,c,o);break}case"pine_stump":{l=.72,h=1.5,d=1.8;const u=this._makeMesh(this.stumpBodyGeo,this.trunkMat);u.rotation.y=i*Math.PI*2,a.add(u);const f=this._makeMesh(this.stumpTopGeo,this.stumpTopMat);f.position.y=1.29,f.rotation.set(.06,n*Math.PI*2,-.04),a.add(f);const m=this._makeMesh(this.stumpSplinterGeo,this.trunkMat,{enhancedOnly:!0,isEnhanced:o});m.position.set(-.56,.92,.16),m.rotation.set(.08,i*2,.2),a.add(m);const _=this._makeMesh(this.cairnTuftGeo,this.snowCrustMat,{cast:!1});_.position.set(.24,1.38,-.08),_.scale.set(1.75,1.15,1.55),_.rotation.y=n*3.1,a.add(_),this._addContactShadow(a,3,c,o);break}default:return this.createTree("tall_spruce",e,i,n,r)}return a.scale.setScalar(c),{mesh:a,radius:l*c,shadowRadius:h*c,height:d*c,type:"tree",groundOffset:0}}createRock(t="granite_boulder",e=1,i=.5,n=.5,r=!0){const a=new $t,o=!!r,c=Math.max(.2,e);let l=1.42,h=2.24,d=1,u=2.6;switch(t){case"granite_boulder":{d=.8,l=1.42,h=2.8*d,u=2.5;const m=i>.5?this.rockMat:this.graniteAltMat,_=this._makeMesh(this.graniteHeroGeo,m);_.position.y=.16,_.rotation.set((i-.5)*.16,n*Math.PI*2,(n-.5)*.14),a.add(_);const g=this._makeMesh(this.graniteCapGeo,this.snowCrustMat);g.position.set((i-.5)*.15,1.36,(n-.5)*.15),g.rotation.set(.06,n*Math.PI*2+.18,-.05),a.add(g);const p=this._makeMesh(this.clusterPebbleGeo,this.slateMat,{cast:!1,enhancedOnly:!0,isEnhanced:o});p.position.set(1.85,-.18,.95),p.rotation.set(.2,i*4,.3),a.add(p),this._addContactShadow(a,5.6,c*d,o);break}case"slate_slab":{d=.72,l=1.44,h=3.4*d,u=2.9;const m=this._makeMesh(this.slateSlabGeo,this.slateMat);m.position.y=.32,m.rotation.set(.32+(i-.5)*.12,n*Math.PI*2,-.18),a.add(m);const _=this._makeMesh(this.clusterRockAGeo,this.slateMat,{cast:!1});_.position.set(0,-.58,0),_.scale.set(1.5,.85,1.05),a.add(_);const g=this._makeMesh(this.slateSnowRidgeGeo,this.snowCrustMat,{cast:!1});g.position.set(0,1.14,-.25),g.rotation.set(.32,n*Math.PI*2,-.18),a.add(g),this._addContactShadow(a,6.8,c*d,o);break}case"jagged_spire":{d=.9,l=1.12,h=2.2*d,u=5.35;const m=this._makeMesh(this.spireBaseGeo,this.slateMat);m.position.y=-.55,m.rotation.y=i*Math.PI*2,a.add(m);const _=this._makeMesh(this.spireShaftGeo,this.rockMat);_.position.y=2.05,_.rotation.set((i-.5)*.12,n*Math.PI*2,(n-.5)*.16),a.add(_);const g=this._makeMesh(this.spireNotchSnowGeo,this.snowCrustMat,{cast:!1});g.position.set(.28,2.75,.08),g.rotation.set(.18,i*4.5,-.24),a.add(g),this._addContactShadow(a,4.4,c*d,o);break}case"boulder_cluster":{d=.82,l=1.5,h=3.2*d,u=2.25;const m=this._makeMesh(this.graniteHeroGeo,this.rockMat);m.position.set(-.22,.35,-.12),m.scale.setScalar(.92),m.rotation.y=i*Math.PI*2,a.add(m);const _=this._makeMesh(this.graniteCapGeo,this.snowCrustMat);_.position.set(-.22,1.46,-.12),_.scale.setScalar(.9),_.rotation.y=i*Math.PI*2,a.add(_);const g=this._makeMesh(this.clusterRockAGeo,this.graniteAltMat);g.position.set(1.75,-.1,.72),g.rotation.set(.22,n*Math.PI*2,-.28),a.add(g);const p=this._makeMesh(this.clusterRockBGeo,this.slateMat);p.position.set(-1.55,-.22,1.28),p.rotation.set(-.18,i*4.2,.32),a.add(p);const x=this._makeMesh(this.clusterPebbleGeo,this.rockMat,{cast:!1,enhancedOnly:!0,isEnhanced:o});x.position.set(.92,-.32,-1.65),x.rotation.set(.3,n*5.1,.14),a.add(x),this._addContactShadow(a,6.4,c*d,o);break}case"glacial_erratic":{d=.92,l=1.24,h=2.6*d,u=3.25;const m=this._makeMesh(this.erraticGeo,this.erraticMat);m.position.y=.55,m.rotation.set(.14+(i-.5)*.18,n*Math.PI*2,-.16),a.add(m);const _=this._makeMesh(this.erraticSnowGeo,this.snowCrustMat,{cast:!1});_.position.set(.1,2.28,-.05),_.rotation.set(.18,n*Math.PI*2+.35,-.2),a.add(_),this._addContactShadow(a,5.2,c*d,o);break}case"snow_drift_rock":{d=.68,l=1.5,h=3.1*d,u=1.9;const m=this._makeMesh(this.driftMoundGeo,this.snowCrustMat);m.position.set(-.28,-.18,0),m.rotation.y=i*Math.PI*2,a.add(m);const _=this._makeMesh(this.driftMoundGeo,this.snowCrustMat,{cast:!1});_.position.set(-.28,-1.25,0),_.scale.set(.94,.72,.94),a.add(_);const g=this._makeMesh(this.driftFaceRockGeo,this.slateMat);g.position.set(.95,.18,.32),g.rotation.set(.12,.6+i*Math.PI*.4,-.26),a.add(g),this._addContactShadow(a,6.2,c*d,o);break}default:return this.createRock("granite_boulder",e,i,n,r)}const f=c*d;return a.scale.setScalar(f),{mesh:a,radius:l*c,shadowRadius:h*c,height:u*f,type:"rock",groundOffset:0}}createAmbientProp(t="powder_drift",e=1,i=.5,n=.5){const r=new $t,a=Math.max(.2,e);switch(t){case"powder_drift":{const o=this._makeMesh(this.powderDriftGeo,this.snowCrustMat,{cast:!1,receive:!0});o.position.y=-.16,o.rotation.y=i*Math.PI*2,r.add(o);break}case"ice_shard_cluster":{const o=n>.4?this.iceShardMat:this.iceCrystalMat,c=this._makeMesh(this.iceShardGeo,o,{cast:!1,receive:!0});c.position.set(0,-.32,0),c.scale.set(1.05,1.15,1.05),c.rotation.set(.14,i*Math.PI*2,-.16),r.add(c);const l=this._makeMesh(this.iceShardGeo,this.iceShardMat,{cast:!1,receive:!0});l.position.set(.42,-.36,.24),l.scale.set(.76,.8,.78),l.rotation.set(.32,i*Math.PI*2+1.8,-.38),r.add(l);const h=this._makeMesh(this.iceShardGeo,o,{cast:!1,receive:!0});h.position.set(-.36,-.4,-.18),h.scale.set(.66,.62,.7),h.rotation.set(-.28,n*Math.PI*2+.9,.34),r.add(h);const d=this._makeMesh(this.cairnTuftGeo,this.snowCrustMat,{cast:!1,receive:!0});d.position.set(0,-.04,0),d.scale.set(2,.55,1.8),r.add(d);break}case"trail_marker_cairn":{const o=[{y:-.05,sx:1.15,sy:.98,sz:1.05,mat:this.slateMat},{y:.42,sx:.88,sy:.9,sz:.86,mat:this.graniteAltMat},{y:.82,sx:.64,sy:.85,sz:.64,mat:this.rockMat},{y:1.16,sx:.44,sy:.8,sz:.46,mat:this.slateMat}];for(let l=0;l<o.length;l++){const h=o[l],d=this._makeMesh(this.cairnStoneGeo,h.mat,{cast:!1,receive:!0});d.position.set(Math.sin(i*6.28+l*2.1)*.05,h.y,Math.cos(n*6.28+l*1.7)*.05),d.scale.set(h.sx,h.sy,h.sz),d.rotation.set((me(i*10+l)-.5)*.08,(i+n)*Math.PI+l*1.1,(me(n*10+l)-.5)*.08),r.add(d)}const c=this._makeMesh(this.cairnTuftGeo,this.snowCrustMat,{cast:!1,receive:!0});c.position.set(.02,1.38,-.02),c.scale.set(.76,.72,.72),r.add(c);break}default:return this.createAmbientProp("powder_drift",e,i,n)}return r.scale.setScalar(a),r}dispose(){for(const t of this._sharedGeos)t.dispose();this._sharedGeos.clear();for(const t of this._internalMats)t.dispose();this._internalMats.clear();for(const t of this._internalTex)t.dispose();this._internalTex.clear()}}class Cm{constructor(t,e){this.scene=t,this.terrain=e,this.map=ge.glacier,this.startPlatform=null,this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.chunkLock=null,this._weatherState="clear",this._weatherHoldLeft=1,this.nextSpawnZ=-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.random()*1e4,this.graphicsMode="enhanced",this._upVec=new N(0,1,0),this._tmpNormal=new N,this._tmpQuat=new ln,this._initMaterials(),this._initSharedGeometries(),this._initProps(),this._applyMapMaterials(),this.terrain&&typeof this.terrain.setChunkProvider=="function"&&this.terrain.setChunkProvider(i=>this.getChunkAtZ(i))}setMap(t){this.map=t||ge.glacier,this._applyMapMaterials(),this.reset()}setChunkLock(t){this.chunkLock=t||null}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e;const i=e==="enhanced";this._applyGraphicsModeMaterials(),this._updatePineAltColor(),this.props&&this.props.setGraphicsMode(e);for(let n=0;n<this.decorations.length;n++)this.decorations[n].mesh.traverse(a=>{if(a.userData&&typeof a.userData.abyssThemeIdx=="number"){const o=a.userData.abyssThemeIdx;o===0&&(a.visible=i),a.material=i?this._chasmShaderMats[o]:this._chasmClassicMats[o]}a.userData&&a.userData.isContactShadow&&(a.visible=i)});for(let n=0;n<this.obstacles.length;n++)this.obstacles[n].mesh.traverse(a=>{a.userData&&(a.userData.isContactShadow||a.userData.enhancedOnly)&&(a.visible=i)})}_buildSurfTexture(t){const e=document.createElement("canvas");e.width=256,e.height=512;const i=e.getContext("2d"),n=i.createLinearGradient(0,0,256,0);n.addColorStop(0,t.grad0),n.addColorStop(.5,t.grad1),n.addColorStop(1,t.grad2),i.fillStyle=n,i.fillRect(0,0,256,512),i.strokeStyle=t.chevron,i.lineWidth=6;for(let a=32;a<512;a+=64)i.beginPath(),i.moveTo(28,a+22),i.lineTo(128,a-14),i.lineTo(228,a+22),i.stroke();i.fillStyle=t.rail,i.fillRect(0,0,12,512),i.fillRect(244,0,12,512);const r=new Yn(e);return r.wrapS=Ei,r.wrapT=Ei,r.repeat.set(1,3),r}_initMaterials(){this.surfTex=null,this.surfIceMat=new _t({roughness:.15,metalness:.2,emissive:new pt(803428),emissiveIntensity:.48}),this.surfEdgeMat=new _t({color:6484735,emissive:2545919,emissiveIntensity:.9,roughness:.2}),this.surfBaseMat=new _t({color:6066099,roughness:.65,metalness:.08,flatShading:!0,side:De}),this.deckMat=new _t({color:14479103,roughness:.35,metalness:.15}),this.deckFrameMat=new _t({color:1979727,roughness:.55,metalness:.35}),this.kickerMat=new _t({color:15661055,roughness:.55,flatShading:!0,side:De}),this.kickerLipMat=new _t({color:16747563,emissive:16736768,emissiveIntensity:.45,roughness:.35}),this.ringMat=new _t({color:16764736,emissive:16751872,emissiveIntensity:.85,roughness:.2,metalness:.4}),this.ringHitMat=new _t({color:5111736,emissive:2293674,emissiveIntensity:1,roughness:.2}),this._basePineHex=1920318,this.trunkMat=new _t({color:4928550,roughness:.9}),this.pineMat=new _t({color:1920318,roughness:.82,flatShading:!0}),this.pineMatAlt=new _t({color:1391921,roughness:.85,flatShading:!0}),this.pineSnowMat=new _t({color:15661055,roughness:.72,flatShading:!0}),this.rockMat=new _t({color:6056828,roughness:.88,flatShading:!0}),this.crystalMat=new _t({color:16732120,emissive:8132008,emissiveIntensity:.55,roughness:.18,metalness:.35,flatShading:!0}),this.iceCrystalMat=new _t({color:5636048,emissive:1014376,emissiveIntensity:.48,roughness:.18,metalness:.3,flatShading:!0}),this.cloudMat=new _t({color:16054783,emissive:9222368,emissiveIntensity:.28,roughness:.9,flatShading:!0,transparent:!0,opacity:.88}),this.neonVoidMat=new _t({color:2362186,emissive:12066815,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.82}),this.lavaMat=new _t({color:16729344,emissive:16726784,emissiveIntensity:.92,roughness:.35}),this.auroraVoidMat=new _t({color:736570,emissive:2025114,emissiveIntensity:.58,roughness:.25,transparent:!0,opacity:.82}),this.trailRibbonMat=new Fn({color:6484735,transparent:!0,opacity:.28,side:De,depthWrite:!1}),this.floatingHullMat=new _t({color:1452866,emissive:863045,emissiveIntensity:.35,roughness:.4,metalness:.45,flatShading:!0,side:De}),this.steelRailMat=new _t({color:16762939,emissive:16747520,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.steelRailCyanMat=new _t({color:6222591,emissive:1755391,emissiveIntensity:.65,roughness:.22,metalness:.72}),this.steelRailMagentaMat=new _t({color:16735960,emissive:13115048,emissiveIntensity:.6,roughness:.22,metalness:.72}),this.steelRailMintMat=new _t({color:5111736,emissive:1489020,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.boxDeckMat=new _t({color:1846338,roughness:.28,metalness:.35}),this.steelPostMat=new _t({color:2043458,roughness:.55,metalness:.6}),this.logBarkMat=new _t({color:7030574,roughness:.88,flatShading:!0}),this._rockMaps=im(),this._barkMaps=nm(),this._metalMaps=sm(),this.contactShadowTex=rm(),this.contactShadowMat=new Fn({map:this.contactShadowTex,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.cloudShaderMat=mi(0),this.neonShaderMat=mi(1),this.lavaShaderMat=mi(2),this.auroraShaderMat=mi(3),this.skyBridgeShaderMat=mi(4),this.crystalCanyonShaderMat=mi(5),this.stormAbyssShaderMat=mi(6),this.goldenSpiralShaderMat=mi(7),this.zeroGRingsShaderMat=mi(8),this._chasmShaderMats=[this.cloudShaderMat,this.neonShaderMat,this.lavaShaderMat,this.auroraShaderMat,this.skyBridgeShaderMat,this.crystalCanyonShaderMat,this.stormAbyssShaderMat,this.goldenSpiralShaderMat,this.zeroGRingsShaderMat],this._chasmClassicMats=[this.cloudMat,this.neonVoidMat,this.lavaMat,this.auroraVoidMat,this.cloudMat,this.neonVoidMat,this.auroraVoidMat,this.lavaMat,this.neonVoidMat],this._enhancedMatConfigs=[{mat:this.steelRailMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailCyanMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMagentaMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMintMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelPostMat,maps:this._metalMaps,classic:{roughness:.55,metalness:.6},enhanced:{roughness:1,metalness:.7,bumpScale:.06}},{mat:this.boxDeckMat,maps:this._metalMaps,classic:{roughness:.28,metalness:.35},enhanced:{roughness:.95,metalness:.45,bumpScale:.06}},{mat:this.logBarkMat,maps:this._barkMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.trunkMat,maps:this._barkMaps,classic:{roughness:.9,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.rockMat,maps:this._rockMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.18}}],this._applyGraphicsModeMaterials()}_applyGraphicsModeMaterials(){const t=this.graphicsMode==="enhanced";for(const e of this._enhancedMatConfigs){const i=e.mat;t?(i.bumpMap=e.maps.bumpMap,i.roughnessMap=e.maps.roughnessMap,i.bumpScale=e.enhanced.bumpScale,i.roughness=e.enhanced.roughness,i.metalness=e.enhanced.metalness):(i.bumpMap=null,i.roughnessMap=null,i.bumpScale=0,i.roughness=e.classic.roughness,i.metalness=e.classic.metalness),i.needsUpdate=!0}}_updatePineAltColor(){this.pineMatAlt.color.setHex(this._basePineHex),this.graphicsMode==="enhanced"&&this.pineMatAlt.color.multiplyScalar(.8)}_applyMapMaterials(){const t=this.map.rampColors;this.surfTex&&this.surfTex.dispose(),this.surfTex=this._buildSurfTexture(t),this.surfIceMat.map=this.surfTex,this.surfIceMat.emissive.setHex(t.emissive),this.surfIceMat.needsUpdate=!0,this.surfEdgeMat.color.setHex(t.edge),this.surfEdgeMat.emissive.setHex(t.edgeEmissive),this.surfBaseMat.color.setHex(t.base),this.ringMat.color.setHex(this.map.ringColor),this.ringMat.emissive.setHex(this.map.ringEmissive),this.kickerMat.color.setHex(this.map.terrainColors.bright),this.deckMat.color.setHex(this.map.terrainColors.bright),this.rockMat.color.setHex(this.map.terrainColors.rock),this.pineSnowMat.color.setHex(this.map.terrainColors.bright),this.map.obstacleTheme==="canyon"?(this._basePineHex=3820078,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16765286),this.kickerLipMat.emissive.setHex(16746496)):this.map.obstacleTheme==="arctic"?(this._basePineHex=1262154,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(5111736),this.kickerLipMat.emissive.setHex(1489020)):this.map.obstacleTheme==="crystal"?(this._basePineHex=2955860,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16732120),this.kickerLipMat.emissive.setHex(13115048)):(this._basePineHex=1920318,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16747563),this.kickerLipMat.emissive.setHex(16736768)),this._updatePineAltColor()}_initSharedGeometries(){this.ringGeo=new qa(4.6,.32,10,28),this.trunkGeo=new Ge(.32,.62,5.4,6),this.cone0Geo=new ri(3.05,3.7,8),this.cone1Geo=new ri(2.6,4.4,7),this.cone2Geo=new ri(2.05,3.8,7),this.cone3Geo=new ri(1.35,3,7),this.rockGeo=new Gn(1,0),this.spireGeo=new ri(1.4,9.5,5),this.cloudGeo=new Gn(1,1),this.shadowDiscGeo=new hn(1,1),this.shadowDiscGeo.rotateX(-Math.PI/2)}_initProps(){this.props=new Rm({trunkMat:this.trunkMat,pineMat:this.pineMat,pineMatAlt:this.pineMatAlt,pineSnowMat:this.pineSnowMat,rockMat:this.rockMat,crystalMat:this.crystalMat,iceCrystalMat:this.iceCrystalMat,contactShadowMat:this.contactShadowMat,shadowDiscGeo:this.shadowDiscGeo})}reset(){this.startPlatform&&(this.scene.remove(this.startPlatform.mesh),this.startPlatform.mesh.traverse(e=>{e.geometry&&!this._isSharedGeo(e.geometry)&&e.geometry.dispose()}),this.startPlatform=null);for(const e of this.ramps)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rails)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rings)this.scene.remove(e.mesh);for(const e of this.obstacles)this.scene.remove(e.mesh);for(const e of this.decorations)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.nextSpawnZ=this.map.mode==="staged"?0:-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.floor(Math.random()*1e5),this.terrain&&typeof this.terrain.setSeed=="function"&&this.terrain.setSeed(this.runSeed);const t=Math.abs(Math.sin(this.runSeed*.37));if(this._weatherState=t>.55?"light":"clear",this._weatherHoldLeft=1,this.map.mode==="staged")if(this.chunkLock&&this.chunkLock.kind==="surf"){this.nextTimelineZ=-48,this._ensureTimelineToZ(-3400);const e=this.terrain.getValleyCenterX(-34);this._addRamp({type:"kicker",x:e,z:-20,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:-this.terrain.getValleySlopeX(-34)*.72,lipLift:0}),this._addStagePortal(this.terrain.getValleyCenterX(-48),-48,"surf")}else this._ensureTimelineToZ(-3400),this._addStagePortal(this.terrain.getValleyCenterX(-6),-6,"downhill");else this._buildStartPlatform()}_isSharedGeo(t){return this.props&&this.props.isSharedGeo(t)?!0:t===this.ringGeo||t===this.trunkGeo||t===this.cone0Geo||t===this.cone1Geo||t===this.cone2Geo||t===this.cone3Geo||t===this.rockGeo||t===this.spireGeo||t===this.cloudGeo||t===this.shadowDiscGeo}_buildStartPlatform(){const t=this.terrain.getValleyCenterX(0),e=6,i=-15,n=e-i,r=6.2,o=this.terrain.getHeight(t,0)+10.6,c=-.12,l=b=>o+(e-b)*c,h=new $t,d=l((e+i)*.5),u=Math.atan(-c),f=new it(new Vt(r*2,.75,n),this.deckMat);f.position.set(t,d-.375,(e+i)*.5),f.rotation.x=-u,f.receiveShadow=!0,f.castShadow=!0,h.add(f);for(const b of[-1,1]){const w=new it(new Vt(.24,.35,n),this.surfEdgeMat);w.position.set(t+b*(r-.12),d+.16,(e+i)*.5),w.rotation.x=-u,h.add(w)}const m=l(i),_=new it(new Vt(r*2,.25,.5),this.surfEdgeMat);_.position.set(t,m+.04,i+.1),h.add(_);const g=new Vt(.95,24,.95);for(const b of[e-2.5,i+2.5]){const w=l(b);for(const A of[-1,1]){const y=t+A*(r-1),S=new it(g,this.deckFrameMat);S.position.set(y,w-12.2,b),S.castShadow=!0,h.add(S)}}const p=i+1.5,x=l(p),M=new Vt(.42,5.2,.42);for(const b of[-1,1]){const w=new it(M,this.deckFrameMat);w.position.set(t+b*(r-.2),x+2.5,p),h.add(w)}const v=new it(new Vt(r*2,.45,.45),this.surfEdgeMat);v.position.set(t,x+5.1,p),h.add(v),this.scene.add(h);const R=new N(0,1,c).normalize();this.startPlatform={x:t,zStart:e,zEnd:i,halfWidth:r,yStart:o,slope:c,normal:R,evalY:l,mesh:h}}getSpawnPoint(){if(this.map.mode==="staged"){const i=this.terrain.getValleyCenterX(0),n=this.terrain.getHeight(i,0)+.92;return new N(i,n,2)}this.startPlatform||this._buildStartPlatform();const t=this.startPlatform,e=1.5;return new N(t.x,t.evalY(e)+.92,e)}_ensureTimelineToZ(t){if(this.map.mode!=="staged")return;const e=je.downhill,i=je.surf,n=["clear","light","medium"];for(;this.nextTimelineZ>t;){const r=this.nextChunkIdx++,a=this.chunkLock?this.chunkLock.kind==="downhill":r%2===0,o=Math.floor(r/2),c=o+1,l=Math.sin(this.runSeed+r*71.3+19.1)*43758.5453,h=l-Math.floor(l),d=Math.sin(this.runSeed+r*113.7+41.9)*43758.5453,u=d-Math.floor(d),f=Math.round(a?630+h*490:490+h*420),m=this.nextTimelineZ,_=m-f;if(this.nextTimelineZ=_,this._weatherHoldLeft<=0){const M=n.indexOf(this._weatherState),v=n.filter((R,b)=>b!==M);this._weatherState=v[u>.5?1:0],this._weatherHoldLeft=h>.45?2:1}this._weatherHoldLeft--;const g=Math.min(1.25,o*.16),p=this.chunkLock&&this.chunkLock.kind==="downhill"?this.chunkLock.themeIdx%e.length:o%e.length,x=this.chunkLock&&this.chunkLock.kind==="surf"?this.chunkLock.themeIdx%i.length:o%i.length;this.chunkTimeline.push({index:r,stageIdx:o,stageNum:c,kind:a?"downhill":"surf",zStart:m,zEnd:_,length:f,diff:g,downhillThemeIdx:p,downhillTheme:e[p].name,surfThemeIdx:x,surfTheme:i[x].name,weather:this._weatherState})}}getChunkAtZ(t){if(this.map.mode!=="staged")return null;if(t>0)return this._ensureTimelineToZ(-2400),this.chunkTimeline[0]&&t<=this.chunkTimeline[0].zStart?this.chunkTimeline[0]:null;if(this._ensureTimelineToZ(t-2200),this.chunkTimeline[0]&&t>this.chunkTimeline[0].zStart)return null;for(let e=0;e<this.chunkTimeline.length;e++){const i=this.chunkTimeline[e];if(t<=i.zStart&&t>i.zEnd)return i}return this.chunkTimeline[this.chunkTimeline.length-1]||null}getWeatherAtZ(t){if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.weather:"light"}const e=Math.floor(Math.max(0,-t)/900)%3;return["clear","light","medium"][e]}getDifficultyAtZ(t){const e=Math.max(0,-t);if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.diff:0}return Math.min(1.25,e/700*.18)}getCurrentStageInfo(t){const e=Math.max(0,-t);if(this.map.mode!=="staged")return{staged:!1,stageNum:Math.floor(e/700)+1,zone:"endless",weather:this.getWeatherAtZ(t),diffPct:Math.round(Math.min(100,this.getDifficultyAtZ(t)/1*100))};const i=this.getChunkAtZ(t);return i?{staged:!0,stageNum:i.stageNum,zone:i.kind,downhillTheme:i.downhillTheme,surfTheme:i.surfTheme,weather:i.weather,diffPct:Math.round(Math.min(100,i.diff/1*100))}:null}getAbyssKillInfo(t){if(this.map.mode!=="staged")return null;const e=this.getChunkAtZ(t.z);if(!e||e.kind!=="surf")return null;const i=e.zStart-t.z,n=t.z-e.zEnd;if(i<=10||n<=16)return null;const r=this.map.slopeGrade??ee.SLOPE_GRADE;return{killY:t.z*r-19.5,reason:["LOST IN THE CLOUDS","FELL INTO THE NEON VOID","FELL INTO THE LAVA RIFT","FELL INTO THE AURORA ABYSS"][e.surfThemeIdx%4]}}checkSlalomGates(t){for(let e=0;e<this.slalomGates.length;e++){const i=this.slalomGates[e];if(i.passed||i.missed||t.z>i.z)continue;const n=[i];for(let a=e+1;a<this.slalomGates.length;a++){const o=this.slalomGates[a];!o.passed&&!o.missed&&Math.abs(o.z-i.z)<4&&n.push(o)}let r=null;for(const a of n)if(Math.abs(t.x-a.x)<=a.halfWidth+1.35){r=a;break}if(r){for(const a of n)a.passed=!0;for(const a of r.meshes)a.material=this.ringHitMat;return{hit:!0,gate:r}}else{for(const a of n)a.missed=!0;return{hit:!1,gate:i}}}return null}checkStageTransition(t){for(const e of this.stagePortals)if(!e.passed&&t<=e.z)return e.passed=!0,e;return null}queryStartPlatform(t,e=.9){const i=this.startPlatform;if(!i||t.z>i.zStart+.5||t.z<i.zEnd-.2||Math.abs(t.x-i.x)>i.halfWidth+.4)return null;const n=i.evalY(t.z),r=t.y-n;return r<=e&&r>=-2.2?{surfY:n,normal:i.normal}:null}update(t,e){const i=t-900;if(this.map.mode==="staged")for(this._ensureTimelineToZ(t-3200);this.nextSpawnChunkIdx<this.chunkTimeline.length&&this.chunkTimeline[this.nextSpawnChunkIdx].zStart>i;){const r=this.chunkTimeline[this.nextSpawnChunkIdx++];r.kind==="downhill"?this._buildDownhillChunk(r):this._buildSurfChunk(r)}else for(;this.nextSpawnZ>i;)this._spawnNextSetpiece();for(const r of this.rings)r.mesh.rotation.z+=e*(r.collected?6.5:1.5),r.collected&&r.mesh.scale.multiplyScalar(1+e*2.8);if(this.graphicsMode==="enhanced"&&this._chasmShaderMats)for(let r=0;r<this._chasmShaderMats.length;r++){const a=this._chasmShaderMats[r];a&&a.uniforms&&a.uniforms.uTime&&(a.uniforms.uTime.value+=e)}const n=t+120;this.ramps=this.ramps.filter(r=>r.endZ>n?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rails=this.rails.filter(r=>r.endZ>n?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rings=this.rings.filter(r=>r.z>n||r.collected&&r.mesh.scale.x>2.2?(this.scene.remove(r.mesh),!1):!0),this.obstacles=this.obstacles.filter(r=>r.z>n?(this.scene.remove(r.mesh),!1):!0),this.decorations=this.decorations.filter(r=>r.z>n?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.stagePortals=this.stagePortals.filter(r=>r.z<=n),this.slalomGates=this.slalomGates.filter(r=>r.z<=n)}_buildDownhillChunk(t){const{zStart:e,zEnd:i,length:n,stageIdx:r,stageNum:a,diff:o,downhillThemeIdx:c}=t,l=v=>{const R=Math.sin(this.runSeed+t.index*131.7+v*47.9)*43758.5453;return R-Math.floor(R)},h=n-34,d=e-h,u=t.index===0?36:22;let f=l(1)>.5?1:-1;const m=[];if(!(c>=5&&wm(this,t,{rand:l,playLen:h,zPlayEnd:d,safeStart:u,curSide:f,trailCorridors:m})))if(c===0){const v=[],R=Math.round(44-o*10),b=Math.max(4.8,7.6-o*2.2),w=7.5+o*8,A=this._makeSwing(l,3,6+o*5,.012);for(let E=u;E<=h-22;E+=R+Math.round((l(E+61)-.5)*R*.4)){const P=e-E,L=this.terrain.getValleyCenterX(P),I=this._canyonClampX(L+f*(w+l(E)*(7+o*7))+A(E),P);v.push({x:I,z:P,halfWidth:b}),this._addSlalomGate(I,P,f>0,b),f*=-1}this._addTrailRibbon(v),m.push(v);const y=n>=880?3:2,S=[];for(let E=0;E<y;E++){const P=y===2?E===0?.24:.68:E===0?.18:E===1?.48:.78,L=Math.round(Math.max(70,Math.min(h-200,h*P))),I=(E+Math.floor(l(71)*2))%2===0?1:-1,k=[15,22,32],O=k[Math.floor(l(L+5)*k.length)],W=l(L+13)>.5;this._addForestSideRailPath(v,e-L,I,{type:"log",shape:W?"c_rail":"straight",curveDir:l(L+19)>.5?1:-1,length:O,height:1.05},m),S.push({start:L-20,end:L+42+O+55})}for(let E=160;E<=h-110;E+=320){if(S.some(k=>E>=k.start-95&&E<=k.end+95))continue;const P=e-E,L=this._sampleTrailX(v,P),I=-this.terrain.getValleySlopeX(P-10)*.72;this._addRamp({type:"kicker",x:L,z:P,length:19,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.2,elevOffset:-.3,rotY:I,lipLift:0}),this._addRing(L,this.terrain.getHeight(L,P-25)+9.2,P-25)}this._scatterTerrainStage(e-(t.index===0?30:14),d,m,{mode:"dense_timber",stageIdx:r,diff:o})}else if(c===1){const v=[],R=Math.max(5.5,7.8-o*1.6),b=this._makeSwing(l,7,7+o*4,.01);for(let P=u;P<=h-26;P+=76+Math.round((l(P+61)-.5)*26)){const L=e-P,I=this.terrain.getValleyCenterX(L),k=this._canyonClampX(I+f*(6+l(P)*7)+b(P),L);v.push({x:k,z:L,halfWidth:R}),this._addSlalomGate(k,L,f>0,R),f*=-1}this._addTrailRibbon(v),m.push(v);const w=["gold","cyan","magenta","mint"],y=[{shape:"rainbow",minL:24,maxL:32,h:1.15},{shape:"dfd",minL:30,maxL:38,h:1.25},{shape:"c_rail",minL:26,maxL:34,h:1.25},{shape:"s_rail",minL:32,maxL:40,h:1.25},{shape:"battleship",minL:28,maxL:36,h:1.1},{shape:"double_barrel",minL:24,maxL:34,h:1.3},{shape:"box",minL:18,maxL:26,h:1.1},{shape:"straight",minL:18,maxL:40,h:1.3}].map((P,L)=>({spec:P,key:l(L*17+31)})).sort((P,L)=>P.key-L.key).map(P=>P.spec);let S=0,E=0;for(let P=80;P<=h-90;P+=125){const L=e-P,I=this._sampleTrailX(v,L),k=-this.terrain.getValleySlopeX(L-14)*.72,O=S%3;if(O===0){const W=y[E%y.length],B=Math.round(W.minL+l(P+7)*(W.maxL-W.minL)),J=w[(E+r)%w.length];this._addRail({type:"steel",shape:W.shape,colorVariant:J,curveDir:l(P+23)>.5?1:-1,x:I,z:L,length:B,height:W.h,rotY:k}),E++}else if(O===1)this._addRamp({type:"kicker",x:I,z:L,length:20,halfWidth:7,peakHeight:5.8,elevOffset:-.3,rotY:k,lipLift:0}),this._addRing(I,this.terrain.getHeight(I,L-27)+10.2,L-27);else{const W=Math.floor(l(P+41)*4),B=w[(S+1)%w.length],J=w[(S+2)%w.length];if(W===0)this._addRail({type:"steel",shape:"box",colorVariant:B,x:I-5.2,z:L,length:20+Math.round(l(P+3)*6),height:1.05,rotY:k}),this._addRail({type:"steel",shape:"straight",colorVariant:J,x:I+5.4,z:L-3,length:30+Math.round(l(P+9)*8),height:1.4,rotY:k});else if(W===1){const nt=28+Math.round(l(P+11)*6);this._addRail({type:"steel",shape:"c_rail",curveDir:-1,colorVariant:B,x:I-4.2,z:L,length:nt,height:1.25,rotY:k}),this._addRail({type:"steel",shape:"c_rail",curveDir:1,colorVariant:J,x:I+4.2,z:L,length:nt,height:1.25,rotY:k})}else W===2?(this._addRail({type:"steel",shape:"double_barrel",colorVariant:B,x:I-5.2,z:L,length:26+Math.round(l(P+15)*6),height:1.25,rotY:k}),this._addRail({type:"steel",shape:"rainbow",colorVariant:J,x:I+5.2,z:L-2,length:26+Math.round(l(P+17)*6),height:1.15,rotY:k})):(this._addRail({type:"steel",shape:"battleship",colorVariant:B,x:I-5.6,z:L,length:30,height:1.1,rotY:k}),this._addRail({type:"steel",shape:"dfd",colorVariant:J,x:I+5.6,z:L-3,length:34,height:1.25,rotY:k}))}S++}this._scatterTerrainStage(e-16,d,m,{mode:"powder_bowl",stageIdx:r,diff:o})}else if(c===2){const v=[],R=[],b=Math.round(46-o*8),w=Math.max(4.8,7-o*1.8),A=Math.max(5.2,7.6-o*1.9),y=this._makeSwing(l,11,5+o*4,.009);for(let E=u;E<=h-24;E+=b+Math.round((l(E+61)-.5)*b*.35)){const P=e-E,L=this.terrain.getValleyCenterX(P),k=11+Math.sin((E-u)/Math.max(1,h-24-u)*Math.PI)*(11+o*6),O=y(E),W=this._canyonClampX(L-k+O+(l(E+2)-.5)*4,P),B=this._canyonClampX(L+k+O+(l(E+7)-.5)*4,P);v.push({x:W,z:P,halfWidth:w}),R.push({x:B,z:P,halfWidth:A}),this._addSlalomGate(W,P,!0,w),this._addSlalomGate(B,P,!1,A)}this._addTrailRibbon(v),this._addTrailRibbon(R),m.push(v,R);let S=0;for(let E=140;E<=h-95;E+=185){const P=e-E,L=-this.terrain.getValleySlopeX(P)*.72;if(S%2===0){const I=this._sampleTrailX(v,P);this._addRamp({type:"kicker",x:I,z:P,length:18,halfWidth:Math.max(5.2,6.6-o*1.2),peakHeight:5.4,elevOffset:-.3,rotY:L,lipLift:0}),this._addRing(I,this.terrain.getHeight(I,P-24)+9.5,P-24)}else{const I=this._sampleTrailX(R,P),k=l(E+29);k>.68?this._addRail({type:"steel",shape:k>.84?"battleship":"rainbow",colorVariant:k>.84?"mint":"magenta",x:I,z:P,length:26+Math.round(l(E+13)*8),height:1.15,rotY:L}):this._addRail({type:"log",shape:k>.34?"c_rail":"straight",curveDir:l(E+19)>.5?1:-1,x:I,z:P,length:16+Math.round(l(E+5)*14),height:1.05,rotY:L})}S++}this._scatterTerrainStage(e-16,d,m,{mode:"boulder_field",stageIdx:r,diff:o})}else if(c===3){const v=[],R=Math.max(5.4,7.8-o*1.9),b=this._makeSwing(l,13,6+o*5,.013);for(let S=u;S<=h-26;S+=48+Math.round((l(S+61)-.5)*18)){const E=e-S,P=this.terrain.getValleyCenterX(E),L=this._canyonClampX(P+f*(7+o*5+l(S)*8)+b(S),E);v.push({x:L,z:E,halfWidth:R}),this._addSlalomGate(L,E,f>0,R),f*=-1}this._addTrailRibbon(v),m.push(v);const w=["box","rainbow","double_barrel","c_rail","s_rail"],A=["cyan","gold","magenta","mint"];let y=0;for(let S=95;S<=h-85;S+=140){const E=e-S,P=this._sampleTrailX(v,E),L=-this.terrain.getValleySlopeX(E)*.72;if(y%3===2){const I=w[Math.floor(l(S+31)*w.length)],k=A[y%A.length];this._addRail({type:"steel",shape:I,colorVariant:k,curveDir:l(S+17)>.5?1:-1,x:P,z:E,length:20+Math.round(l(S+7)*16),height:I==="box"?1.05:1.25,rotY:L})}else this._addRamp({type:"kicker",x:P,z:E,length:20,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.8,elevOffset:-.3,rotY:L,lipLift:0}),this._addRing(P,this.terrain.getHeight(P,E-26)+10.2,E-26);y++}this._scatterTerrainStage(e-16,d,m,{mode:"powder_bowl",stageIdx:r,diff:o})}else{const v=[],R=Math.max(24,Math.round(32-o*6)),b=Math.max(4.6,6.4-o*1.5),w=this._makeSwing(l,17,5+o*4,.016);for(let y=u;y<=h-22;y+=R+Math.round((l(y+61)-.5)*10)){const S=e-y,E=this.terrain.getValleyCenterX(S),P=this._canyonClampX(E+f*(6+o*5+l(y)*7)+w(y),S);v.push({x:P,z:S,halfWidth:b}),this._addSlalomGate(P,S,f>0,b),f*=-1}this._addTrailRibbon(v),m.push(v);const A=n>=840?2:1;for(let y=0;y<A;y++){const S=A===1?.45:y===0?.28:.68,E=Math.round(Math.max(70,Math.min(h-200,h*S))),P=(y+Math.floor(l(89)*2))%2===0?1:-1;this._addForestSideRailPath(v,e-E,P,{type:"log",shape:l(E+11)>.5?"c_rail":"straight",curveDir:l(E+23)>.5?1:-1,length:16+Math.round(l(E+5)*12),height:1},m)}this._scatterTerrainStage(e-16,d,m,{mode:"chute_slalom",stageIdx:r,diff:o})}const _=i+28,g=this.terrain.getValleyCenterX(_-14),p=-this.terrain.getValleySlopeX(_-14)*.72;this._addRamp({type:"kicker",x:g,z:_,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:p,lipLift:0});const x=this.chunkTimeline[t.index+1],M=i;this._addStagePortal(this.terrain.getValleyCenterX(M),M,"surf"),this.stagePortals.push({z:M,stageNum:a,zone:"surf",surfTheme:x?x.surfTheme:"CLOUD CHASM",passed:!1})}_buildSurfChunk(t){const{zStart:e,zEnd:i,stageNum:n,diff:r,surfThemeIdx:a}=t,o=L=>{const I=Math.sin(this.runSeed+t.index*97.3+L*37.1)*43758.5453;return I-Math.floor(I)},c=this.map.slopeGrade??ee.SLOPE_GRADE,l=L=>L*c,h=e-4,d=this.terrain.getValleyCenterX(h);this._addRing(d,l(h)+9.2,h),this._addAbyssBackdrop(e-3,i+6,a,c);const u=Math.max(9.2,13.8-r*3.4),f=u*1.18,m=21+r*11,_=9.5+r*6.5,g=this.ramps.length;let p=e-11,x=o(17)>.5?1:-1;const M=Math.round(76-r*10),v=this.terrain.getValleyCenterX(p-M*.4)+x*4.5;this._addRamp({type:"wedge",x:v,z:p,length:M,halfWidth:Math.min(14,u+.6),peakHeight:Math.min(16.2,(u+.6)*1.16),elevOffset:-5.4,floating:!0,rotY:-this.terrain.getValleySlopeX(p-M*.5)*.72,lipLift:1.2});const R=p-M-m*.5,b=this.terrain.getValleyCenterX(R)-x*5;this._addRing(b,l(R)+7.2,R),p-=M+m,x*=-1;const w=i+112;let A=0;for(;p>w;){const L=p-w;if(a>=4){const I=Tm(this,t,{rand:o,nomY:l,rampHalfW:u,rampPeakH:f,gapScale:m,sideSpread:_,zCur:p,side:x,zStopFilling:w});if(I){p=I.zCur,x=I.side,A++;continue}}if(a===0){const I=Math.min(Math.round(66-r*8),Math.max(44,L)),k=this.terrain.getValleyCenterX(p-I*.5),O=-this.terrain.getValleySlopeX(p-I*.5)*.72;this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*_,z:p,length:I,halfWidth:u,peakHeight:f,elevOffset:-6,floating:!0,rotY:O+x*(.03+r*.04),lipLift:1.15});const W=p-I-m*.5;this._addRing(this.terrain.getValleyCenterX(W),l(W)+7.4,W),p-=I+m,x*=-1}else if(a===1&&L>=120&&A%2===0){let I=this.terrain.getValleyCenterX(p)+x*(11.5+r*4),k=p,O=-this.terrain.getValleySlopeX(k)*.7;const W=46,B=.13+r*.06;for(let nt=0;nt<3;nt++)this._addRamp({type:x>0?"left_ramp":"right_ramp",x:I,z:k,length:W,halfWidth:u,peakHeight:f,elevOffset:-5.8,floating:!0,allowOverlap:!0,rotY:O,lipLift:nt===2?1.3:0}),nt===1&&this._addRing(I-x*5,l(k-W*.5)+7,k-W*.5),I-=Math.sin(O)*(W-2),k-=Math.cos(O)*(W-2),O-=x*B;const J=k-m*.5;this._addRing(this.terrain.getValleyCenterX(J),l(J)+7.4,J),p=k-m,x*=-1}else if(a===2&&L>=88&&A%2===0){const I=Math.min(92,L),k=this.terrain.getValleyCenterX(p-I*.5),O=-this.terrain.getValleySlopeX(p-I*.5)*.72;this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*(13+r*3),z:p,length:I,halfWidth:u+.4,peakHeight:(u+.4)*1.18,elevOffset:-6.8,floating:!0,rotY:O,lipLift:1.1}),this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*(17+r*3),z:p-6,length:I-12,halfWidth:Math.max(7.6,u-2.2),peakHeight:Math.max(9,(u-2.2)*1.18),elevOffset:1.6,floating:!0,rotY:O,lipLift:1.2});for(const W of[.3,.75]){const B=p-I*W;this._addRing(k+x*12,l(B)+9.2,B)}p-=I+m,x*=-1}else{const I=Math.min(52,Math.max(40,L)),k=Math.max(18,m-3),O=this.terrain.getValleyCenterX(p-I*.5)+x*(10.5+r*5);this._addRamp({type:"wedge",x:O,z:p,length:I,halfWidth:u,peakHeight:f,elevOffset:-5.8,floating:!0,rotY:-this.terrain.getValleySlopeX(p-I*.5)*.72,lipLift:1.15});const W=p-I-k*.5;this._addRing(this.terrain.getValleyCenterX(W),l(W)+7.2,W),p-=I+k,x*=-1}A++}let y=p+m;for(let L=g;L<this.ramps.length;L++){const I=this.ramps[L];I.floating&&I.endZ<y&&(y=I.endZ)}const S=y-16-(i+18);if(S>=24){const L=S>=38?Math.min(68,S):S,I=Math.max(y-16,Math.min(y-28,i+18+L)),k=this.terrain.getValleyCenterX(I-L*.5);this._addRamp({type:"wedge",x:k,z:I,length:L,halfWidth:Math.max(10.4,u+.5),peakHeight:Math.max(12.2,(u+.5)*1.18),elevOffset:-4.8,floating:!0,rotY:-this.terrain.getValleySlopeX(I-L*.5)*.72,lipLift:1.7})}const E=this.chunkTimeline[t.index+1],P=i+4;this._addStagePortal(this.terrain.getValleyCenterX(P),P,"downhill"),this.stagePortals.push({z:P,stageNum:n+1,zone:"downhill",downhillTheme:E?E.downhillTheme:"TIMBERLINE GLADES",passed:!1})}_addRail(t){const{type:e="steel",shape:i="straight",colorVariant:n="gold",x:r,z:a,length:o=24,height:c=1.25,rotY:l=0,curveDir:h=1}=t,d={straight:{label:e==="log"?"TIMBER LOG":"RAIL GRIND",mult:1,width:e==="log"?.56:.34,latCapture:1.4},box:{label:"FUNBOX",mult:.95,width:1.5,latCapture:1.75},rainbow:{label:"RAINBOW RAIL",mult:1.4,width:.36,latCapture:1.45},dfd:{label:"DOWN-FLAT-DOWN",mult:1.5,width:.34,latCapture:1.45},battleship:{label:"BATTLESHIP",mult:1.35,width:.88,latCapture:1.55},c_rail:{label:e==="log"?"CURVED LOG":"C-RAIL",mult:1.45,width:e==="log"?.56:.36,latCapture:1.5},s_rail:{label:"S-RAIL",mult:1.65,width:.36,latCapture:1.55},double_barrel:{label:"DOUBLE BARREL",mult:1.3,width:.84,latCapture:1.55}},u={...d[i]||d.straight};e==="log"&&(u.latCapture=Math.max(u.latCapture,1.95));const f=Math.cos(l),m=Math.sin(l),_=i==="straight"||i==="box"||i==="double_barrel"?10:i==="dfd"||i==="battleship"?24:22,g=this.terrain.getHeight(r,a),p=r-m*o,x=a-f*o,M=this.terrain.getHeight(p,x),v=r-m*(o*.5),R=a-f*(o*.5),b=this.terrain.getHeight(v,R),w=(g+M)*.5,A=Math.max(0,b-w),y=[];let S=1/0,E=-1/0,P=1/0,L=-1/0;for(let ut=0;ut<=_;ut++){const ht=ut/_,ot=ht*o;let yt=0;i==="c_rail"?yt=h*Math.sin(ht*Math.PI)*(o*.17+1.4):i==="s_rail"&&(yt=h*Math.sin(ht*Math.PI*2)*(o*.1+1.1));const xt=r+yt*f-ot*m,Tt=a-yt*m-ot*f,U=g+(M-g)*ht+A,Q=this.terrain.getHeight(xt,Tt);let H=c;if(i==="rainbow"){const rt=Math.min(3.8,2.2+o*.045);H=c*.9+Math.sin(ht*Math.PI)*rt}else if(i==="dfd"){const rt=Math.max(0,g-M),at=.16*rt;let Lt=0;ht<.34?Lt=-(ht/.34)*at:ht<=.66?Lt=(ht-.5)*rt:Lt=(1-ht)/.34*at,H=c+.65+Lt}else if(i==="battleship"){const rt=Math.min(3.5,Math.max(2.2,Math.abs(M-g)*.35+.8));let at=0;ht<.28?at=ht/.28*rt:ht<=.72?at=rt:at=(1-ht)/.28*rt,H=c*.85+at}else i==="box"&&(H=Math.max(.75,c*.72));const $=Math.max(U+H,Q+.62);y.push(new N(xt,$,Tt)),xt<S&&(S=xt),xt>E&&(E=xt),Tt<P&&(P=Tt),Tt>L&&(L=Tt)}const I=new $t,k=new Ke(y),O=Math.max(14,_*2),W=e==="log"?this.logBarkMat:n==="cyan"?this.steelRailCyanMat:n==="magenta"?this.steelRailMagentaMat:n==="mint"?this.steelRailMintMat:this.steelRailMat;if(e==="log"){const ht=y.map(Q=>new N(Q.x,Q.y-.52,Q.z)),ot=new Ke(ht),yt=new it(new $e(ot,O,.52,8,!1),this.logBarkMat);yt.castShadow=!0,yt.receiveShadow=!0,I.add(yt);const xt=y.map(Q=>new N(Q.x,Q.y-.05,Q.z)),Tt=new Ke(xt),U=new it(new $e(Tt,O,.16,5,!1),this.steelRailMat);I.add(U)}else if(i==="box"||i==="battleship"){const ut=u.width*.5,ht=i==="battleship"?.55:.48,ot=[],yt=[],xt=[];for(let Q=0;Q<y.length;Q++){const H=y[Q],$=y[Math.max(0,Q-1)],rt=y[Math.min(y.length-1,Q+1)],at=rt.x-$.x,Lt=rt.z-$.z,Jt=Math.hypot(at,Lt)||1,he=-Lt/Jt,Xt=at/Jt,xe=Q/Math.max(1,y.length-1)*(o/4);if(ot.push(H.x-he*ut,H.y,H.z-Xt*ut),ot.push(H.x+he*ut,H.y,H.z+Xt*ut),ot.push(H.x-he*ut,H.y-ht,H.z-Xt*ut),ot.push(H.x+he*ut,H.y-ht,H.z+Xt*ut),yt.push(0,xe,1,xe,0,xe,1,xe),Q>0){const pe=(Q-1)*4,Ne=Q*4;xt.push(pe,pe+1,Ne,pe+1,Ne+1,Ne),xt.push(pe+2,pe,Ne+2,pe,Ne,Ne+2),xt.push(pe+1,pe+3,Ne+1,pe+3,Ne+3,Ne+1)}}const Tt=new ae;Tt.setAttribute("position",new Kt(ot,3)),Tt.setAttribute("uv",new Kt(yt,2)),Tt.setIndex(xt),Tt.computeVertexNormals();const U=new it(Tt,this.boxDeckMat);U.castShadow=!0,U.receiveShadow=!0,I.add(U);for(const Q of[-1,1]){const H=y.map((rt,at)=>{const Lt=y[Math.max(0,at-1)],Jt=y[Math.min(y.length-1,at+1)],he=Jt.x-Lt.x,Xt=Jt.z-Lt.z,xe=Math.hypot(he,Xt)||1,pe=-Xt/xe,Ne=he/xe;return new N(rt.x+pe*Q*ut,rt.y-.05,rt.z+Ne*Q*ut)}),$=new Ke(H);I.add(new it(new $e($,O,.09,6,!1),W))}}else if(i==="double_barrel")for(const ht of[-1,1]){const ot=y.map((Tt,U)=>{const Q=y[Math.max(0,U-1)],H=y[Math.min(y.length-1,U+1)],$=H.x-Q.x,rt=H.z-Q.z,at=Math.hypot($,rt)||1,Lt=-rt/at,Jt=$/at;return new N(Tt.x+Lt*ht*.34,Tt.y-.14,Tt.z+Jt*ht*.34)}),yt=new Ke(ot),xt=new it(new $e(yt,O,.14,7,!1),W);xt.castShadow=!0,I.add(xt)}else{const ht=y.map(U=>new N(U.x,U.y-.16,U.z)),ot=new Ke(ht),yt=new it(new $e(ot,O,.16,7,!1),W);yt.castShadow=!0,I.add(yt);const xt=y.map(U=>new N(U.x,U.y-.02,U.z)),Tt=new Ke(xt);I.add(new it(new $e(Tt,O,.06,5,!1),this.deckMat))}if(e!=="log"){const ut=Math.max(3,Math.floor(o/7));for(let ht=0;ht<=ut;ht++){const ot=Math.round(ht/ut*(y.length-1)),yt=y[ot],xt=this.terrain.getHeight(yt.x,yt.z)-.7,Tt=yt.y-(i==="box"||i==="battleship"?.35:.18),U=Math.max(.5,Tt-xt),Q=new it(new Ge(.08,.11,U,6),this.steelPostMat);Q.position.set(yt.x,xt+U*.5,yt.z),I.add(Q)}}const B=y[0],J=y[Math.min(1,y.length-1)],nt=J.x-B.x,Z=J.z-B.z,vt=Math.hypot(nt,Z)||1,It=nt/vt,X=Z/vt,et=Math.atan2(-It,-X),dt=e==="log",ct=dt?9:4.4,Dt=B.x-It*(ct*.48),Nt=B.z-X*(ct*.48),Ot=this.terrain.getHeight(Dt,Nt),se=B.y-.03,Wt=i==="box"||i==="battleship"?u.width+.5:dt?3.8:1.8,ue=Math.max(dt?.85:.42,(se-Ot)*.72),F=new it(new Vt(Wt,ue,ct),this.kickerMat);if(F.position.set(Dt,(Ot+se)*.5-(dt?.18:.25),Nt),F.rotation.order="YXZ",F.rotation.y=et,F.rotation.x=Math.atan2(Math.max(dt?.65:.28,se-Ot),ct),F.castShadow=dt,F.receiveShadow=!0,I.add(F),dt){const ut=new it(new Vt(Wt+.12,.22,.55),this.kickerLipMat);ut.position.set(B.x,B.y-.06,B.z),ut.rotation.y=et,I.add(ut);const ht=-X,ot=It;for(const yt of[-1,1]){const xt=B.x+ht*yt*(Wt*.54),Tt=B.z+ot*yt*(Wt*.54),U=this.terrain.getHeight(xt,Tt),Q=new it(new Ge(.11,.13,2.5,6),this.steelRailMat);Q.position.set(xt,U+1.15,Tt),I.add(Q);const H=new it(new Vt(.65,.42,.08),this.kickerLipMat);H.position.set(xt-ht*yt*.3,U+2.15,Tt-ot*yt*.3),H.rotation.y=et,I.add(H)}}this.scene.add(I);const we=[];for(let ut=0;ut<y.length-1;ut++){const ht=y[ut],ot=y[ut+1],yt=new N().subVectors(ot,ht),xt=yt.length()||1,Tt=yt.clone().divideScalar(xt),U=Math.atan2(-Tt.x,-Tt.z),Q=new N(Math.cos(U),0,-Math.sin(U)),H=new N().crossVectors(Q,Tt).normalize();H.y<0&&H.negate(),we.push({a:ht,b:ot,tangent:Tt,normal:H,rotY:U})}const Bt=we[0],Ht=we[we.length-1],kt=Math.hypot(Bt.tangent.x,Bt.tangent.z)||1,ie=Bt.tangent.x/kt,Pt=Bt.tangent.z/kt,D=Math.hypot(Ht.tangent.x,Ht.tangent.z)||1,T=Ht.tangent.x/D,V=Ht.tangent.z/D,j=y[0],tt=y[y.length-1],K=48,wt=18,mt=Math.min(S,tt.x+T*K,j.x-ie*wt)-13,Mt=Math.max(E,tt.x+T*K,j.x-ie*wt)+13,qt=Math.min(P,tt.z+V*K,j.z-Pt*wt)-13,st=Math.max(L,tt.z+V*K,j.z-Pt*wt)+13,St={type:e,shape:i,label:u.label,pointsMult:u.mult,latCapture:u.latCapture,x:r,z:a,minX:S-2.5,maxX:E+2.5,endZ:P,maxZ:L,clearMinX:mt,clearMaxX:Mt,clearMinZ:qt,clearMaxZ:st,entryPt:j,entryDirX:ie,entryDirZ:Pt,entryRunwayLen:wt,exitPt:tt,exitDirX:T,exitDirZ:V,exitRunwayLen:K,length:o,rotY:l,cosY:f,sinY:m,points:y,segData:we,curve:k,mesh:I};return this.rails.push(St),St}queryRailContact(t,e=null){let i=null,n=1/0;for(let r=0;r<this.rails.length;r++){const a=this.rails[r];if(t.z>a.maxZ+2.5||t.z<a.endZ-2.5||t.x<a.minX||t.x>a.maxX||(t.x-a.exitPt.x)*a.exitDirX+(t.z-a.exitPt.z)*a.exitDirZ>=-.05||(t.x-a.entryPt.x)*a.entryDirX+(t.z-a.entryPt.z)*a.entryDirZ<(a.type==="log"?-1.2:-.45))continue;const l=e===a?a.latCapture+.5:a.latCapture,h=l*l;a.segData.length-1;const d=Math.max(1,a.segData.length);for(let u=0;u<a.segData.length;u++){const f=a.segData[u],m=f.b.x-f.a.x,_=f.b.z-f.a.z,g=m*m+_*_;if(g<1e-6)continue;let p=((t.x-f.a.x)*m+(t.z-f.a.z)*_)/g;p<0?p=0:p>1&&(p=1);const x=f.a.x+m*p,M=f.a.z+_*p,v=t.x-x,R=t.z-M,b=v*v+R*R;if(b>h)continue;const w=f.a.y+(f.b.y-f.a.y)*p,A=t.y-w;A>1.6||A<-.78||b<n&&(n=b,i={rail:a,type:a.type,shape:a.shape,label:a.label,pointsMult:a.pointsMult,progress:Math.max(0,Math.min(1,(u+p)/d)),railTopY:w,centerX:x,centerZ:M,tangent:f.tangent,normal:f.normal,rotY:f.rotY})}}return i}_buildAbyssFloorMesh(t,e,i,n,r,a,o=-1){const l=[],h=[],d=[],u=Math.max(1,t-e),f=u/(r*2);for(let g=0;g<=32;g++){const p=g/32,x=t-p*u,M=this.terrain.getValleyCenterX(x),v=x*i-n;if(l.push(M-r,v,x),l.push(M+r,v,x),h.push(0,p*f),h.push(1,p*f),g>0){const R=(g-1)*2,b=R+1,w=R+2,A=R+3;d.push(R,b,w,b,A,w)}}const m=new ae;m.setAttribute("position",new Kt(l,3)),m.setAttribute("uv",new Kt(h,2)),m.setIndex(d),m.computeVertexNormals();const _=new it(m,a);return o>=0&&(_.userData.abyssThemeIdx=o),_}_addAbyssBackdrop(t,e,i,n){const r=new $t,a=t-e,o=this.graphicsMode==="enhanced";if(i===0){const c=this._buildAbyssFloorMesh(t+10,e-10,n,48,88,o?this.cloudShaderMat:this.cloudMat,0);c.visible=o,r.add(c);for(let l=0;l<24;l++){const h=Math.sin(this.runSeed+l*37.1)*43758.5453,d=h-Math.floor(h),u=Math.sin(this.runSeed+l*91.3)*43758.5453,f=u-Math.floor(u),m=t-l/24*a,_=this.terrain.getValleyCenterX(m)+(d-.5)*115,g=m*n-34-f*16,p=new it(this.cloudGeo,this.cloudMat);p.position.set(_,g,m),p.scale.set(16+d*18,5+f*4.5,14+f*16),r.add(p)}}else if(i===1){r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.neonShaderMat:this.neonVoidMat,1));for(let c=0;c<16;c++){const l=Math.sin(this.runSeed+c*53.7)*43758.5453,h=l-Math.floor(l),d=t-c/16*a,u=c%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+u*(32+h*28),m=d*n-38-h*10,_=new it(this.spireGeo,this.crystalMat);_.position.set(f,m,d),_.scale.set(2.4,2.8,2.4),_.rotation.set(h*.3,h*3,u*.2),r.add(_)}}else if(i===2){r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.lavaShaderMat:this.lavaMat,2));for(let c=0;c<14;c++){const l=Math.sin(this.runSeed+c*73.1)*43758.5453,h=l-Math.floor(l),d=t-c/14*a,u=c%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+u*(32+h*26),m=d*n-40,_=new it(this.spireGeo,this.rockMat);_.position.set(f,m,d),_.scale.set(3.2,3,3.2),r.add(_)}}else if(i>=4){const c=this._chasmShaderMats[i]||this.auroraShaderMat,l=this._chasmClassicMats[i]||this.auroraVoidMat;r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,84,o?c:l,i));const h=i===4||i===7?20:16;for(let d=0;d<h;d++){const u=Math.sin(this.runSeed+d*59.3+i*17.7)*43758.5453,f=u-Math.floor(u),m=Math.sin(this.runSeed+d*97.1+i*29.3)*43758.5453,_=m-Math.floor(m),g=t-d/h*a,p=d%2===0?1:-1,x=this.terrain.getValleyCenterX(g)+p*(30+f*34),M=g*n-36-_*12;if(i===4||i===7){const v=new it(this.cloudGeo,this.cloudMat);v.position.set(x,M,g),v.scale.set(16+f*18,4.5+_*4.5,14+_*16),r.add(v)}else if(i===5){const v=new it(this.spireGeo,d%2===0?this.crystalMat:this.iceCrystalMat);v.position.set(x,M,g),v.scale.set(2.5,3.3,2.5),v.rotation.set(f*.28,f*3.1,p*.18),r.add(v)}else if(i===6){const v=new it(this.spireGeo,this.rockMat);v.position.set(x,M-3,g),v.scale.set(3,3.6,3),v.rotation.y=_*Math.PI,r.add(v)}else{const v=new it(this.spireGeo,d%2===0?this.steelRailCyanMat:this.steelRailMagentaMat);v.position.set(x,M+4+_*10,g),v.scale.set(1.6,2.4,1.6),v.rotation.set(f*1.4,_*3.1,f*1.2),r.add(v)}}}else{r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.auroraShaderMat:this.auroraVoidMat,3));for(let c=0;c<18;c++){const l=Math.sin(this.runSeed+c*61.9)*43758.5453,h=l-Math.floor(l),d=t-c/18*a,u=c%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+u*(32+h*28),m=d*n-38-h*10,_=new it(this.spireGeo,this.iceCrystalMat);_.position.set(f,m,d),_.scale.set(2.3,3.1,2.3),_.rotation.set(h*.25,h*3.1,u*.18),r.add(_)}}this.scene.add(r),this.decorations.push({z:e,mesh:r})}_addStagePortal(t,e,i){const n=this.terrain.getHeight(t,e),r=new $t,a=16,o=13.5,c=i==="surf"?this.surfEdgeMat:this.kickerLipMat,l=new Vt(.95,o+6,.95);for(const d of[-1,1]){const u=new it(l,this.deckFrameMat);u.position.set(t+d*a,n+o*.5-2,e),r.add(u);const f=new it(new Vt(.35,o,1.05),c);f.position.set(t+d*(a-.35),n+o*.5,e),r.add(f)}const h=new it(new Vt(a*2+1.2,1.1,1.1),c);h.position.set(t,n+o,e),r.add(h),this.scene.add(r),this.decorations.push({z:e,mesh:r})}_addSlalomGate(t,e,i,n=6.2,r=!0){const a=new $t,o=r?i?this.kickerLipMat:this.surfEdgeMat:this.steelRailMat,c=[];for(const l of[-1,1]){const h=t+l*n,d=this.terrain.getHeight(h,e),u=new it(new Ge(.12,.12,4.4,6),o);u.position.set(h,d+2,e),a.add(u),c.push(u);const f=new it(new Vt(1.25,.82,.09),o);f.position.set(h-l*.62,d+3.6,e),a.add(f),c.push(f)}this.scene.add(a),this.decorations.push({z:e,mesh:a}),r&&this.slalomGates.push({x:t,z:e,halfWidth:n,passed:!1,missed:!1,meshes:c})}_addTrailRibbon(t){if(!t||t.length<2)return;const e=[],i=[],n=3.2;let r=0;for(let c=0;c<t.length-1;c++){const l=t[c],h=t[c+1],d=6;for(let u=0;u<=d;u++){if(c>0&&u===0)continue;const f=u/d,m=l.x+(h.x-l.x)*f,_=l.z+(h.z-l.z)*f,g=this.terrain.getHeight(m-n,_)+.14,p=this.terrain.getHeight(m+n,_)+.14;e.push(m-n,g,_),e.push(m+n,p,_),r>=2&&i.push(r-2,r-1,r,r-1,r+1,r),r+=2}}const a=new ae;a.setAttribute("position",new Kt(e,3)),a.setIndex(i);const o=new it(a,this.trailRibbonMat);this.scene.add(o),this.decorations.push({z:t[t.length-1].z,mesh:o})}_addForestSideRailPath(t,e,i,n,r){const a=n.length||22,c=e-42,l=c-a,h=l-52,d=this._sampleTrailX(t,e),u=this._sampleTrailX(t,(c+l)*.5),f=this._sampleTrailX(t,h),m=i*(16+Math.min(4,Math.max(0,(30-a)*.15))),_=Math.max(8,ee.CANYON_HALF_WIDTH-14),g=this.terrain.getValleyCenterX(c-a*.5),p=E=>Math.max(g-_,Math.min(g+_,E)),x=E=>this.ramps.some(P=>P.type==="kicker"&&!P.floating&&c+a+24>P.endZ&&c-a-24<P.z&&Math.abs(E-P.x)<P.halfWidth+9);let M=p(u+m);if(x(M)){const E=p(u-m);x(E)||(M=E)}const v=M-u,b=-this.terrain.getValleySlopeX(c-a*.5)*.72;this._addRail({...n,x:M,z:c,rotY:b});const w=M-Math.sin(b)*a,A=[{x:d,z:e,halfWidth:6.5},{x:d+v*.55,z:e-20,halfWidth:6.8},{x:M,z:c,halfWidth:7.4},{x:(M+w)*.5,z:(c+l)*.5,halfWidth:7.4},{x:w,z:l,halfWidth:8.4},{x:w-v*.35,z:l-24,halfWidth:8.2},{x:f,z:h,halfWidth:6.8}];this._addTrailRibbon(A),r.push(A);const y=d+v*.42,S=e-12;this._addSlalomGate(y,S,i>0,5.2,!1)}_canyonClampX(t,e,i=14){const n=this.terrain.getValleyCenterX(e),r=Math.max(8,ee.CANYON_HALF_WIDTH-i);return Math.max(n-r,Math.min(n+r,t))}_makeSwing(t,e,i,n){const r=t(e)*Math.PI*2,a=n*(.8+t(e+1)*.5),o=i*(.75+t(e+2)*.5),c=t(e+3)*Math.PI*2;return l=>o*Math.sin(l*a+r)+o*.35*Math.sin(l*a*2.3+c)}_minDistToTrail(t,e,i){if(!t||t.length===0)return 1/0;if(t.length===1)return Math.hypot(e-t[0].x,i-t[0].z);let n=1/0,r=0;for(let c=0;c<t.length-1;c++){const l=t[c],h=t[c+1],d=h.x-l.x,u=h.z-l.z,f=d*d+u*u||1;let m=((e-l.x)*d+(i-l.z)*u)/f;m=m<0?0:m>1?1:m;const _=Math.hypot(e-(l.x+d*m),i-(l.z+u*m));_<n&&(n=_,r=c)}const a=c=>{const l=Math.max(0,Math.min(t.length-2,c)),h=t[l],d=t[l+1];return(d.x-h.x)/Math.max(.01,h.z-d.z)},o=Math.abs(a(r+1)-a(r-1));return n-Math.min(2.6,o*3.2)}_makeSpacingGrid(){const e=new Map,i=(r,a)=>r==="rock"&&a==="rock"?5.4:r==="rock"||a==="rock"?4.8:4.4,n=(r,a)=>r*100003+a;return{canPlace(r,a,o,c=0){const l=Math.floor(r/10),h=Math.floor(a/10);for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++){const f=e.get(n(l+d,h+u));if(f)for(const m of f){const _=Math.min(2.8,(c+(m.radius||0))*.22),g=i(o,m.kind)+_,p=m.x-r,x=m.z-a;if(p*p+x*x<g*g)return!1}}return!0},add(r,a,o,c=0){const l=n(Math.floor(r/10),Math.floor(a/10));let h=e.get(l);h||e.set(l,h=[]),h.push({x:r,z:a,kind:o,radius:c})}}}_pickWeighted(t,e){let i=0;for(let n=0;n<e.length;n++)if(i+=e[n][1],t<=i)return e[n][0];return e[e.length-1][0]}_rollTreeScale(t,e){return e==="pine_stump"||e==="mountain_juniper"?.8+t*.65:t<.24?.55+t/.24*.3:t<.78?.95+(t-.24)/.54*.5:1.75+(t-.78)/.22*.7}_rollRockScale(t,e){return e?t<.3?.72+t/.3*.58:t<.76?1.3+(t-.3)/.46*.7:2+(t-.76)/.24*.65:t<.42?.65+t/.42*.55:t<.86?1.2+(t-.42)/.44*.75:1.95+(t-.86)/.14*.6}_getBiomeScatterProfile(t,e){return e===9?{rockChance:.2,isBoulderField:!1,trees:[["alpine_birch",.625],["snow_hemlock",.14],["tall_spruce",.11],["dead_snag",.065],["pine_stump",.06]],rocks:[["boulder_cluster",.4],["granite_boulder",.35],["slate_slab",.25]],ambient:[["trail_marker_cairn",.24],["powder_drift",.46],["mountain_juniper",.3]]}:e===2||t==="boulder_field"?{rockChance:.74,isBoulderField:!0,trees:[["dead_snag",.46],["snow_hemlock",.38],["mountain_juniper",.16]],rocks:[["boulder_cluster",.26],["slate_slab",.22],["jagged_spire",.2],["granite_boulder",.18],["snow_drift_rock",.14]],ambient:[["trail_marker_cairn",.4],["powder_drift",.44],["mountain_juniper",.16]]}:e===7?{rockChance:.56,isBoulderField:!0,trees:[["snow_hemlock",.56],["tall_spruce",.44]],rocks:[["glacial_erratic",.38],["jagged_spire",.3],["snow_drift_rock",.32]],ambient:[["ice_shard_cluster",.52],["powder_drift",.48]]}:e===4||e===10||t==="chute_slalom"?{rockChance:.18,isBoulderField:!1,trees:[["tall_spruce",.38],["broad_fir",.26],["snow_hemlock",.26],["dead_snag",.1]],rocks:[["jagged_spire",.52],["slate_slab",.48]],ambient:[["powder_drift",.58],["mountain_juniper",.24],["trail_marker_cairn",.18]]}:e===3||e===1||e===5||e===6||e===8||t==="powder_bowl"?{rockChance:.26,isBoulderField:!1,trees:[["tall_spruce",.28],["broad_fir",.26],["snow_hemlock",.28],["alpine_birch",.18]],rocks:[["boulder_cluster",.36],["jagged_spire",.34],["glacial_erratic",.3]],ambient:[["powder_drift",.62],["ice_shard_cluster",.18],["mountain_juniper",.2]]}:{rockChance:.16,isBoulderField:!1,trees:[["tall_spruce",.29],["broad_fir",.24],["snow_hemlock",.21],["alpine_birch",.08],["dead_snag",.07],["mountain_juniper",.06],["pine_stump",.05]],rocks:[["granite_boulder",.3],["boulder_cluster",.28],["slate_slab",.22],["snow_drift_rock",.2]],ambient:[["powder_drift",.44],["mountain_juniper",.36],["trail_marker_cairn",.2]]}}_sampleTrailX(t,e){if(!t||t.length===0)return this.terrain.getValleyCenterX(e);if(e>=t[0].z)return t[0].x;for(let i=0;i<t.length-1;i++){const n=t[i],r=t[i+1];if(e<=n.z&&e>=r.z){const a=(n.z-e)/Math.max(.01,n.z-r.z);return n.x+(r.x-n.x)*a}}return t[t.length-1].x}_scatterTerrainStage(t,e,i,n){const{mode:r,stageIdx:a,diff:o=0}=n,c=this.getChunkAtZ?this.getChunkAtZ((t+e)*.5):null,l=typeof n.themeIdx=="number"?n.themeIdx:c&&typeof c.downhillThemeIdx=="number"?c.downhillThemeIdx:typeof a=="number"?a%je.downhill.length:-1,h=this._getBiomeScatterProfile(r,l),d=this.graphicsMode==="enhanced",u=r==="dense_timber"||r==="chute_slalom"||l===9||l===10?Math.max(4.8,8.6-o*3.4):Math.max(6,9.8-o*3.2),f=r==="dense_timber"||l===9?Math.min(22,Math.round(10+o*11)):r==="chute_slalom"||l===10?Math.min(20,Math.round(10+o*9.5)):r==="boulder_field"||l===2||l===7?Math.min(17,Math.round(8+o*8)):Math.min(15,Math.round(9+o*5.5)),m=r==="boulder_field"||l===7||l===9?4:3,_=this._makeSpacingGrid(),g=(x,M,v)=>{const R=Math.sin(this.runSeed+x*17.31+M*83.7+v*41.9)*43758.5453;return R-Math.floor(R)},p=(x,M,v)=>{for(const R of i)if(!(M>R[0].z+8||M<R[R.length-1].z-10)&&this._minDistToTrail(R,x,M)<v)return!0;return!1};for(let x=t;x>e;x-=u){const M=this.terrain.getValleyCenterX(x),v=r==="boulder_field"||l===2,w=Math.max(v?8:6.6,(v?10.4:r==="chute_slalom"?8.2:r==="dense_timber"?9.4:9.6)-o*2.4);for(let A=0;A<f;A++){const y=g(x,A,1),S=g(x,A,2),E=g(x,A,3),P=g(x,A,4),L=g(x,A,5);let I=(y-.5)*(ee.CANYON_HALF_WIDTH*1.92);r==="powder_bowl"&&(I=(y>.5?1:-1)*(Math.max(15,25-o*8)+S*(ee.CANYON_HALF_WIDTH-16)));const k=M+I,O=x+(S-.5)*u*.92,W=E<h.rockChance,B=W?this._pickWeighted(P,h.rocks):this._pickWeighted(P,h.trees),J=W?this._rollRockScale(L,h.isBoulderField):this._rollTreeScale(L,B),nt=W?J*.85:Math.min(2,.75+J*.32),Z=Math.min(2.6,Math.max(0,nt-1.1)*.9);if(p(k,O,w+Z)||this._isNearAnyRamp(k,O,10)||!_.canPlace(k,O,W?"rock":"tree",nt))continue;const vt=this.terrain.getHeight(k,O),It=g(x,A,6)*Math.PI*2;if(W){const X=this.props.createRock(B,J,y,S,d);if(p(k,O,w+X.radius+1.4)||this._isNearAnyRamp(k,O,9.5+X.radius)||!_.canPlace(k,O,"rock",X.radius))continue;X.mesh.position.set(k,vt,O),X.mesh.rotation.y=It,this.scene.add(X.mesh),_.add(k,O,"rock",X.radius),this.obstacles.push({type:"rock",x:k,y:vt,z:O,radius:X.radius,height:X.height,mesh:X.mesh})}else{const X=this.props.createTree(B,J,y,S,d);if(p(k,O,w+X.radius+1.4)||this._isNearAnyRamp(k,O,9.5+X.radius)||!_.canPlace(k,O,"tree",X.radius))continue;X.mesh.position.set(k,vt,O),X.mesh.rotation.order="YXZ",X.mesh.rotation.y=It;const et=B==="pine_stump"||B==="mountain_juniper"?.35:1;X.mesh.rotation.x=(g(x,A,7)-.5)*.11*et,X.mesh.rotation.z=(g(x,A,8)-.5)*.11*et,this.scene.add(X.mesh),_.add(k,O,"tree",X.radius),this.obstacles.push({type:"tree",x:k,y:vt,z:O,radius:X.radius,height:X.height,mesh:X.mesh})}}for(let A=0;A<m;A++){const y=g(x,A,21),S=g(x,A,22),E=g(x,A,23),P=g(x,A,24),L=(y-.5)*(ee.CANYON_HALF_WIDTH*1.85),I=M+L,k=x+(S-.5)*u;if(p(I,k,w+.5)||this._isNearAnyRamp(I,k,10.5))continue;const O=this._pickWeighted(E,h.ambient),W=this.terrain.getHeight(I,k);let B;if(O==="mountain_juniper")B=this.props.createTree("mountain_juniper",.42+P*.28,y,S,d).mesh;else{const J=O==="powder_drift"?.9+P*1.15:O==="ice_shard_cluster"?.8+P*.95:.85+P*.55;B=this.props.createAmbientProp(O,J,y,S)}B.position.set(I,W,k),B.rotation.y=P*Math.PI*2,this.scene.add(B),this.decorations.push({z:k,mesh:B})}}}_nextPatternName(t){if(t===0)return"opening_drop";if(this.patternBag.length===0){this.patternBag=[...this.map.patterns];for(let e=this.patternBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this.patternBag[e],this.patternBag[i]]=[this.patternBag[i],this.patternBag[e]]}}return this.patternBag.pop()}_spawnNextSetpiece(){const t=this.patternIndex++,e=this.nextSpawnZ,i=this.terrain.getValleyCenterX(e),n=c=>{const l=Math.sin(this.runSeed+t*91.7+c*41.3)*43758.5453;return l-Math.floor(l)},r=this._nextPatternName(t),a=n(9)>.5?1:-1;let o=130;if(r==="opening_drop"||r==="wedge_chain"){const c=r==="opening_drop",l=c?78:66+Math.round(n(1)*16),h=c?i+4.8:i+(n(2)-.5)*16;this._addRamp({type:"wedge",x:h,z:e,length:l,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(e-l*.5)*.72,lipLift:.95});const d=c?-1:a,u=e-l-17,f=this.terrain.getValleyCenterX(u)+d*6.5;this._addRing(f,this.terrain.getHeight(f,u)+8.8,u);const m=e-l-33,_=68+Math.round(n(3)*14),g=this.terrain.getValleyCenterX(m-_*.4)+d*12.5;this._addRamp({type:"wedge",x:g,z:m,length:_,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(m-_*.5)*.72,lipLift:1.05}),this._scatterForest(e-15,m-_-12),o=l+33+_+30}else if(r==="halfpipe_corridor"){const c=76+Math.round(n(1)*16),l=this.terrain.getValleyCenterX(e-c*.5),h=-this.terrain.getValleySlopeX(e-c*.5)*.72;this._addRamp({type:"right_ramp",x:l-21,z:e,length:c,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1.05}),this._addRamp({type:"left_ramp",x:l+21,z:e-8,length:c,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1.05});const d=e-26,u=this.terrain.getValleyCenterX(d);this._addRamp({type:"kicker",x:u,z:d,length:20,halfWidth:6,peakHeight:5.4,elevOffset:-.3,rotY:h,lipLift:0});const f=d-32,m=this.terrain.getValleyCenterX(f);this._addRing(m,this.terrain.getHeight(m,f)+9.4,f),this._scatterForest(e+5,e-c-22),o=c+38}else if(r==="slalom_weave"){let c=e,l=a;const h=this.map.id==="aurora"||this.map.id==="cyber"?4:3;for(let d=0;d<h;d++){const u=54+Math.round(n(d+2)*12),f=this.terrain.getValleyCenterX(c-u*.5),m=-this.terrain.getValleySlopeX(c-u*.5)*.7,_=f+l*(11.5+n(d+6)*3.5);if(this._addRamp({type:l>0?"left_ramp":"right_ramp",x:_,z:c,length:u,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:m+l*.06,lipLift:.95}),d<h-1){const g=c-u-14,p=this.terrain.getValleyCenterX(g);this._addRing(p,this.terrain.getHeight(p,g)+8.4,g)}c-=u+28,l*=-1}this._scatterForest(e+5,c-10),o=e-c+22}else if(r==="step_down_surf"){let c=e,l=a;const h=[3.6,1.4,-.4];for(let d=0;d<3;d++){const u=52+d*8,f=this.terrain.getValleyCenterX(c-u*.5),m=-this.terrain.getValleySlopeX(c-u*.5)*.72,_=d===2?"wedge":l>0?"left_ramp":"right_ramp",g=d===2?f:f+l*12;this._addRamp({type:_,x:g,z:c,length:u,halfWidth:10.2,peakHeight:12,elevOffset:h[d],rotY:m,lipLift:d===2?1.2:.75});const p=c-u-13,x=this.terrain.getValleyCenterX(p)-l*4;this._addRing(x,this.terrain.getHeight(x,p)+9.2+h[d]*.5,p),c-=u+26,l*=-1}this._scatterForest(e+5,c-10),o=e-c+20}else if(r==="sky_bridge"){const l=this.terrain.getValleyCenterX(e-23),h=-this.terrain.getValleySlopeX(e-46*.5)*.72;this._addRamp({type:"kicker",x:l,z:e,length:20,halfWidth:6.5,peakHeight:5.8,elevOffset:-.2,rotY:h,lipLift:0});const d=e-34,u=86,f=this.terrain.getValleyCenterX(d-u*.5),m=-this.terrain.getValleySlopeX(d-u*.5)*.72;this._addRamp({type:"wedge",x:f,z:d,length:u,halfWidth:9.6,peakHeight:11.4,elevOffset:3.4,rotY:m,lipLift:1.2});for(const p of[.35,.85]){const x=d-u*p,M=this.terrain.getValleyCenterX(x);this._addRing(M,this.terrain.getHeight(M,x)+14.5,x)}const _=d-32,g=this.terrain.getValleyCenterX(_)+a*22;this._addRamp({type:"kicker",x:g,z:_,length:19,halfWidth:6,peakHeight:5.5,elevOffset:-.3,rotY:m,lipLift:0}),this._scatterForest(e+5,d-u-18),o=34+u+36}else if(r==="ring_tunnel"){const l=a,h=this.terrain.getValleyCenterX(e-96*.5),d=-this.terrain.getValleySlopeX(e-96*.5)*.72;this._addRamp({type:l>0?"left_ramp":"right_ramp",x:h+l*12,z:e,length:96,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:d,lipLift:1.15});for(const u of[.22,.52,.82]){const f=96*u,m=e-f*Math.cos(d),_=h+l*12-l*4.5-f*Math.sin(d);this._addRing(_,this.terrain.getHeight(_,m)+7.2,m)}this._scatterForest(e+5,e-96-18),o=130}else if(r==="curved_spiral_surf"){const c=a;let l=this.terrain.getValleyCenterX(e)+c*14,h=e,d=-this.terrain.getValleySlopeX(h)*.7;const u=46;for(let f=0;f<3;f++){if(this._addRamp({type:c>0?"left_ramp":"right_ramp",x:l,z:h,length:u,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:d,lipLift:f===2?1.25:0}),f===1){const m=h-u*.5,_=l-c*4.8;this._addRing(_,this.terrain.getHeight(_,m)+8.5,m)}l-=Math.sin(d)*(u-2),h-=Math.cos(d)*(u-2),d-=c*.16}this._scatterForest(e+5,h-16),o=e-h+32}else if(r==="bridge_overpass"){const l=this.terrain.getValleyCenterX(e-42),h=-this.terrain.getValleySlopeX(e-84*.5)*.72;this._addRamp({type:"wedge",x:l,z:e-10,length:74,halfWidth:9.2,peakHeight:11,elevOffset:4.4,rotY:h,lipLift:1.2}),this._addRing(l,this.terrain.getHeight(l,e-48)+16.5,e-48),this._addRamp({type:"right_ramp",x:l-22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1}),this._addRamp({type:"left_ramp",x:l+22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1}),this._addRing(l,this.terrain.getHeight(l,e-78)+7.2,e-78),this._scatterForest(e+5,e-84-18),o=120}else if(r==="gap_transfer_chain"){let c=e,l=a;for(let h=0;h<4;h++){const u=this.terrain.getValleyCenterX(c-23);if(this._addRamp({type:"wedge",x:u+l*14,z:c,length:46,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:-this.terrain.getValleySlopeX(c-46*.5)*.72,lipLift:1.1}),h<3){const f=c-46-11,m=this.terrain.getValleyCenterX(f);this._addRing(m,this.terrain.getHeight(m,f)+8.8,f)}c-=68,l*=-1}this._scatterForest(e+5,c-14),o=e-c+22}else if(r==="double_decker_surf"){const l=a,h=this.terrain.getValleyCenterX(e-88*.5),d=-this.terrain.getValleySlopeX(e-88*.5)*.72;this._addRamp({type:l>0?"left_ramp":"right_ramp",x:h+l*14,z:e,length:88,halfWidth:11.4,peakHeight:13.6,elevOffset:-.5,rotY:d,lipLift:1.05}),this._addRamp({type:l>0?"left_ramp":"right_ramp",x:h+l*18,z:e-6,length:76,halfWidth:9,peakHeight:10.6,elevOffset:6.2,rotY:d,lipLift:1.2});for(const u of[.3,.72]){const f=e-88*u,m=h+l*12;this._addRing(m,this.terrain.getHeight(m,f)+14.5,f)}this._scatterForest(e+5,e-88-18),o=122}else if(r==="canyon_mega_kickers"){const c=-this.terrain.getValleySlopeX(e-35)*.72;for(let u=0;u<3;u++){const f=e-u*34,m=this.terrain.getValleyCenterX(f)+(u-1)*14*a;this._addRamp({type:"kicker",x:m,z:f,length:21,halfWidth:6.4,peakHeight:6,elevOffset:-.3,rotY:c,lipLift:0});const _=f-24,g=this.terrain.getValleyCenterX(_)+(u-1)*13*a;this._addRing(g,this.terrain.getHeight(g,_)+10.6,_)}const l=e-102,h=72,d=this.terrain.getValleyCenterX(l-h*.5);this._addRamp({type:"wedge",x:d,z:l,length:h,halfWidth:10.8,peakHeight:12.8,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(l-h*.5)*.72,lipLift:1.1}),this._scatterForest(e+5,l-h-15),o=102+h+34}else{const c=e,l=this.terrain.getValleyCenterX(c),h=-this.terrain.getValleySlopeX(c-20)*.72;this._addRamp({type:"kicker",x:l-15,z:c,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:h,lipLift:0}),this._addRamp({type:"kicker",x:l+15,z:c-10,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:h,lipLift:0});const d=c-46,u=90,f=this.terrain.getValleyCenterX(d-u*.5);this._addRamp({type:"wedge",x:f,z:d,length:u,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(d-u*.5)*.72,lipLift:1.25});const m=d-u-20,_=this.terrain.getValleyCenterX(m);this._addRing(_,this.terrain.getHeight(_,m)+9.8,m),this._scatterForest(e+5,m-15),o=46+u+42}this.nextSpawnZ-=o}_addRing(t,e,i){const n=new it(this.ringGeo,this.ringMat);n.position.set(t,e,i),this.scene.add(n),this.rings.push({x:t,y:e,z:i,radius:5.4,collected:!1,mesh:n})}_addRamp(t){const{type:e,x:i,z:n,length:r,halfWidth:a,peakHeight:o,elevOffset:c=-.5,rotY:l=0,lipLift:h=1,floating:d=!1,allowOverlap:u=!1}=t,f=i-Math.sin(l)*r,m=n-Math.cos(l)*r,_=this.map.slopeGrade??ee.SLOPE_GRADE,g=d?n*_+c:this.terrain.getHeight(i,n)+c;if(d&&!u&&e!=="kicker"&&this._wouldRampOverlap(i,n,f,m,r,a,g,o,d))return null;const x=((d?m*_+c:this.terrain.getHeight(f,m)+c)-g)/r,M={type:e,x:i,y:g,z:n,endZ:Math.min(n,m),length:r,halfWidth:a,peakHeight:o,rotY:l,cosY:Math.cos(l),sinY:Math.sin(l),slopePerM:x,lipLift:h,floating:d,minLx:e==="right_ramp"?0:-a,maxLx:e==="left_ramp"?0:a,mesh:null};return M.mesh=this._buildRampMesh(M),this.scene.add(M.mesh),this.ramps.push(M),M}_wouldRampOverlap(t,e,i,n,r,a,o,c,l){if(!l)return!1;const h=Math.min(e,n),d=Math.max(.01,r),u=(i-t)/d,f=(n-e)/d,m=-f,_=u;for(let g=0;g<this.ramps.length;g++){const p=this.ramps[g];if(!p.floating||p.type==="kicker"||h>p.z-2||e<p.endZ+2||Math.abs(o-p.y)>=5.5)continue;const x=a+.5;for(let M=2;M<=d-2;M+=4)for(let v=-1;v<=1;v++){const R=t+u*M+m*x*v,b=e+f*M+_*x*v,w=R-p.x,A=b-p.z,y=w*p.cosY-A*p.sinY,S=-(w*p.sinY+A*p.cosY);if(S>2&&S<p.length-2&&y>p.minLx-.5&&y<p.maxLx+.5)return!0}}return!1}_evalRampSurfaceY(t,e,i){const n=Math.max(0,Math.min(1,i/t.length)),r=t.y+i*t.slopePerM;if(t.type==="kicker")return r+t.peakHeight*Math.pow(n,1.65);let a=0;if(n>.82&&t.lipLift>0){const l=(n-.82)/.18;a=t.lipLift*l*l}const o=Math.min(1,Math.abs(e)/t.halfWidth),c=t.peakHeight*(1-o);return r+c+a}_buildRampMesh(t){const e=new $t,i=20,n=t.type==="kicker",r=(c,l,h)=>{const d=n?4:3,u=[],f=[],m=[];for(let x=0;x<=i;x++){const M=x/i*t.length;for(let v=0;v<=d;v++){const R=c+v/d*(l-c),b=this._evalRampSurfaceY(t,R,M),w=t.x+R*t.cosY-M*t.sinY,A=t.z-R*t.sinY-M*t.cosY;u.push(w,b,A),f.push(v/d,M/16)}}const _=d+1;for(let x=0;x<i;x++)for(let M=0;M<d;M++){const v=x*_+M,R=v+1,b=(x+1)*_+M,w=b+1;m.push(v,R,b,R,w,b)}const g=new ae;g.setAttribute("position",new Kt(u,3)),g.setAttribute("uv",new Kt(f,2)),g.setIndex(m),g.computeVertexNormals();const p=new it(g,h);return p.castShadow=!0,p.receiveShadow=!0,p},a=(c,l)=>{const h=[],d=[];for(let f=0;f<=i;f++){const m=f/i*t.length,_=this._evalRampSurfaceY(t,c,m),g=_-l,p=t.x+c*t.cosY-m*t.sinY,x=t.z-c*t.sinY-m*t.cosY;h.push(p,_,x),h.push(p,g,x)}for(let f=0;f<i;f++){const m=f*2,_=m+1,g=m+2,p=m+3;d.push(m,_,g,_,p,g)}const u=new ae;return u.setAttribute("position",new Kt(h,3)),u.setIndex(d),u.computeVertexNormals(),new it(u,n?this.kickerMat:this.surfBaseMat)},o=c=>{const l=t.type==="wedge"?[-t.halfWidth,0,t.halfWidth]:t.type==="right_ramp"?[0,t.halfWidth]:[-t.halfWidth,0],h=[],d=[],u=t.y+c*t.slopePerM-(t.floating?1.4:4);for(let m=0;m<l.length;m++){const _=l[m],g=this._evalRampSurfaceY(t,_,c),p=t.x+_*t.cosY-c*t.sinY,x=t.z-_*t.sinY-c*t.cosY;h.push(p,g,x),h.push(p,u,x)}for(let m=0;m<l.length-1;m++){const _=m*2,g=_+1,p=_+2,x=_+3;d.push(_,g,p,g,x,p)}const f=new ae;return f.setAttribute("position",new Kt(h,3)),f.setIndex(d),f.computeVertexNormals(),new it(f,t.floating?this.floatingHullMat:this.surfBaseMat)};if(n){e.add(r(-t.halfWidth,t.halfWidth,this.kickerMat)),e.add(a(-t.halfWidth,9)),e.add(a(t.halfWidth,9));const c=t.length,l=this._evalRampSurfaceY(t,0,c),h=t.x-c*t.sinY,d=t.z-c*t.cosY,u=new it(new Vt(t.halfWidth*2,.35,.9),this.kickerLipMat);u.position.set(h,l-.1,d),u.rotation.y=t.rotY,e.add(u);for(const f of[-1,1]){const m=t.x+f*(t.halfWidth+.3)*t.cosY-c*t.sinY,_=t.z-f*(t.halfWidth+.3)*t.sinY-c*t.cosY,g=new it(new Ge(.08,.08,3.2,6),this.kickerLipMat);g.position.set(m,l+1.4,_),e.add(g)}}else{const c=t.floating?1.5:6;if((t.type==="wedge"||t.type==="right_ramp")&&(e.add(r(0,t.halfWidth,this.surfIceMat)),e.add(a(t.halfWidth,c))),(t.type==="wedge"||t.type==="left_ramp")&&(e.add(r(-t.halfWidth,0,this.surfIceMat)),e.add(a(-t.halfWidth,c))),t.type!=="wedge"&&e.add(a(0,t.floating?t.peakHeight+1.4:t.peakHeight+6)),e.add(o(0)),e.add(o(t.length)),t.floating){const u=[];for(let m=0;m<=i;m++){const _=m/i*t.length,g=t.y+_*t.slopePerM-1.3,p=t.x-_*t.sinY,x=t.z-_*t.cosY;u.push(new N(p,g,x))}const f=new it(new $e(new Ke(u),16,.24,6,!1),this.surfEdgeMat);e.add(f)}const l=[];for(let u=0;u<=i;u++){const f=u/i*t.length,m=this._evalRampSurfaceY(t,0,f)+.08,_=t.x-f*t.sinY,g=t.z-f*t.cosY;l.push(new N(_,m,g))}const h=new Ke(l),d=new it(new $e(h,22,.2,6,!1),this.surfEdgeMat);e.add(d)}return e}queryRampContact(t,e=.9){let i=null,n=1/0;for(let r=0;r<this.ramps.length;r++){const a=this.ramps[r];if(t.z>a.z+6||t.z<a.endZ-6)continue;const o=t.x-a.x,c=t.z-a.z,l=o*a.cosY-c*a.sinY,h=-(o*a.sinY+c*a.cosY);if(h<-.5||h>(a.type==="kicker"?a.length:a.length+.4)||l<a.minLx-.5||l>a.maxLx+.5)continue;const d=Math.max(0,Math.min(a.length,h)),u=Math.max(a.minLx,Math.min(a.maxLx,l)),f=this._evalRampSurfaceY(a,u,d),m=.25;let _=u,g=u;a.type==="wedge"?u>=0?(_=Math.max(0,u-m),g=Math.min(a.maxLx,u+m)):(_=Math.max(a.minLx,u-m),g=Math.min(0,u+m)):(_=Math.max(a.minLx,u-m),g=Math.min(a.maxLx,u+m));const p=Math.max(.01,g-_),x=(this._evalRampSurfaceY(a,g,d)-this._evalRampSurfaceY(a,_,d))/p,M=Math.max(0,d-m),v=Math.min(a.length,d+m),R=Math.max(.01,v-M),b=(this._evalRampSurfaceY(a,u,v)-this._evalRampSurfaceY(a,u,M))/R,w=a.cosY,A=x,y=-a.sinY,S=-a.sinY,E=b,P=-a.cosY,L=E*y-P*A,I=P*w-S*y,k=S*A-E*w,O=Math.hypot(L,I,k)||1,W=new N(L/O,I/O,k/O);W.y<0&&W.negate();const J=(t.y-f)*W.y;if(J<=e&&J>=-2.4){const nt=Math.abs(J);if(nt<n){n=nt;let Z=0;a.type!=="kicker"&&(a.type==="right_ramp"?Z=1:a.type==="left_ramp"?Z=-1:Z=u>=0?1:-1),i={ramp:a,normal:W,surfY:f,signedDist:J,penetration:e-J,u:d,lx:u,faceSide:Z,isKicker:a.type==="kicker",nearExit:d>a.length*.88}}}}return i}checkRings(t){let e=null;for(const i of this.rings){if(i.collected)continue;if((t.x-i.x)**2+(t.y-i.y)**2+(t.z-i.z)**2<i.radius*i.radius){i.collected=!0,i.mesh.material=this.ringHitMat,e=i;break}}return e}checkObstacleCollision(t,e=.65){for(let i=0;i<this.obstacles.length;i++){const n=this.obstacles[i];if(Math.abs(t.z-n.z)>n.radius+e+1.5||t.y>n.y+n.height)continue;const r=t.x-n.x,a=t.z-n.z,o=n.radius+e;if(r*r+a*a<o*o)return n}return null}_scatterForest(t,e){const i=this.getDifficultyAtZ((t+e)*.5),n=Math.max(7.6,13.5-i*4.5),r=this.map.treeDensity??4,a=Math.min(14,Math.round(Math.max(3,r)+i*6)),o=this.map.obstacleTheme||"alpine",c=Math.max(9.5,14-i*3.5),l=this._makeSpacingGrid(),h=this.graphicsMode==="enhanced",d=o==="canyon"?[["jagged_spire",.34],["slate_slab",.34],["boulder_cluster",.32]]:o==="arctic"?[["glacial_erratic",.4],["jagged_spire",.25],["snow_drift_rock",.35]]:[["granite_boulder",.3],["boulder_cluster",.28],["slate_slab",.22],["snow_drift_rock",.2]],u=o==="canyon"?[["tall_spruce",.26],["dead_snag",.26],["broad_fir",.24],["pine_stump",.12],["mountain_juniper",.12]]:o==="arctic"?[["snow_hemlock",.44],["tall_spruce",.36],["dead_snag",.2]]:[["tall_spruce",.3],["broad_fir",.24],["snow_hemlock",.22],["alpine_birch",.1],["dead_snag",.07],["pine_stump",.07]];for(let f=t;f>e;f-=n){const m=this.terrain.getValleyCenterX(f);for(let _=0;_<a;_++){const g=Math.sin(this.runSeed+f*13.37+_*71.1)*43758.5453,p=g-Math.floor(g),x=Math.sin(this.runSeed+f*29.73+_*113.9)*43758.5453,M=x-Math.floor(x),v=Math.sin(this.runSeed+f*41.29+_*149.7)*43758.5453,R=v-Math.floor(v),b=Math.sin(this.runSeed+f*53.17+_*197.3)*43758.5453,w=b-Math.floor(b),A=(p-.5)*(ee.CANYON_HALF_WIDTH*1.9),y=m+A,S=f+(M-.5)*10;if(S>-65&&Math.abs(A)<26||this._isNearAnyRamp(y,S,c))continue;const E=M>.76;if(!l.canPlace(y,S,E?"rock":"tree"))continue;const P=this.terrain.getHeight(y,S);if(o==="crystal"&&!E){const L=.9+p*.95,I=1.05*L;if(S>-65&&Math.abs(A)<26+I||this._isNearAnyRamp(y,S,Math.max(c,9.5+I))||!l.canPlace(y,S,"tree",I))continue;const k=new it(this.spireGeo,this.crystalMat);k.position.set(y,P+3.2*L,S),k.scale.set(L,L*1.15,L),k.rotation.y=M*Math.PI,k.castShadow=!0,this.scene.add(k),l.add(y,S,"tree",I),this.obstacles.push({type:"crystal",x:y,y:P,z:S,radius:I,height:8.5*L,mesh:k})}else if(o==="arctic"&&M>.55&&!E){const L=.85+p*.8,I=1*L;if(S>-65&&Math.abs(A)<26+I||this._isNearAnyRamp(y,S,Math.max(c,9.5+I))||!l.canPlace(y,S,"tree",I))continue;const k=new it(this.spireGeo,this.iceCrystalMat);k.position.set(y,P+3*L,S),k.scale.set(L,L,L),k.rotation.y=M*Math.PI,k.castShadow=!0,this.scene.add(k),l.add(y,S,"tree",I),this.obstacles.push({type:"crystal",x:y,y:P,z:S,radius:I,height:8*L,mesh:k})}else if(E){const L=this._pickWeighted(R,d),I=this._rollRockScale(w,o==="canyon"),k=this.props.createRock(L,I,p,M,h);if(S>-65&&Math.abs(A)<26+k.radius||this._isNearAnyRamp(y,S,Math.max(c,9.5+k.radius))||!l.canPlace(y,S,"rock",k.radius))continue;k.mesh.position.set(y,P,S),k.mesh.rotation.y=R*Math.PI*2,this.scene.add(k.mesh),l.add(y,S,"rock",k.radius),this.obstacles.push({type:"rock",x:y,y:P,z:S,radius:k.radius,height:k.height,mesh:k.mesh})}else{const L=this._pickWeighted(R,u),I=this._rollTreeScale(w,L),k=this.props.createTree(L,I,p,M,h);if(S>-65&&Math.abs(A)<26+k.radius||this._isNearAnyRamp(y,S,Math.max(c,9.5+k.radius))||!l.canPlace(y,S,"tree",k.radius))continue;k.mesh.position.set(y,P,S),k.mesh.rotation.order="YXZ",k.mesh.rotation.y=R*Math.PI*2;const O=L==="pine_stump"||L==="mountain_juniper"?.35:1;k.mesh.rotation.x=(p-.5)*.11*O,k.mesh.rotation.z=(w-.5)*.11*O,this.scene.add(k.mesh),l.add(y,S,"tree",k.radius),this.obstacles.push({type:"tree",x:y,y:P,z:S,radius:k.radius,height:k.height,mesh:k.mesh})}}}}_isNearAnyRamp(t,e,i){for(let r=0;r<this.ramps.length;r++){const a=this.ramps[r];if(e>a.z+i+14||e<a.endZ-i-18)continue;const o=t-a.x,c=e-a.z,l=o*a.cosY-c*a.sinY,h=-(o*a.sinY+c*a.cosY);if(h>-i-12&&h<a.length+i+18&&l>a.minLx-i&&l<a.maxLx+i)return!0}const n=Math.max(0,i-9.5);for(let r=0;r<this.rails.length;r++){const a=this.rails[r];if(t<a.clearMinX-n||t>a.clearMaxX+n||e<a.clearMinZ-n||e>a.clearMaxZ+n)continue;const o=t-a.exitPt.x,c=e-a.exitPt.z,l=o*a.exitDirX+c*a.exitDirZ;if(l>=-2-n&&l<=a.exitRunwayLen+n){const _=Math.abs(-o*a.exitDirZ+c*a.exitDirX),g=7+Math.max(0,Math.min(a.exitRunwayLen,l))/a.exitRunwayLen*4.5;if(_<=g+n)return!0}const h=t-a.entryPt.x,d=e-a.entryPt.z,u=-(h*a.entryDirX+d*a.entryDirZ);if(u>=-2-n&&u<=a.entryRunwayLen+n&&Math.abs(-h*a.entryDirZ+d*a.entryDirX)<=6.5+n)return!0;const f=6.2+n,m=f*f;for(let _=0;_<a.segData.length;_++){const g=a.segData[_],p=g.b.x-g.a.x,x=g.b.z-g.a.z,M=p*p+x*x||1;let v=((t-g.a.x)*p+(e-g.a.z)*x)/M;v<0?v=0:v>1&&(v=1);const R=t-(g.a.x+p*v),b=e-(g.a.z+x*v);if(R*R+b*b<m)return!0}}return!1}_computeSlopeQuat(t,e){const n=this.terrain.getHeight(t-1.2,e),r=this.terrain.getHeight(t+1.2,e),a=this.terrain.getHeight(t,e-1.2),o=this.terrain.getHeight(t,e+1.2);return this._tmpNormal.set(n-r,1.2*2,a-o).normalize(),this._tmpQuat.setFromUnitVectors(this._upVec,this._tmpNormal)}_addContactShadow(t,e,i,n){const r=new it(this.shadowDiscGeo,this.contactShadowMat);r.position.set(t,e+.08,i),r.quaternion.copy(this._computeSlopeQuat(t,i));const a=n*2;return r.scale.set(a,1,a),r.userData.isContactShadow=!0,r.visible=this.graphicsMode==="enhanced",this.scene.add(r),this.decorations.push({z:i,mesh:r}),r}_createPineTree(t,e=null,i=null){const n=new $t,r=this.graphicsMode==="enhanced",a=new it(this.trunkGeo,this.trunkMat);a.position.y=.7,a.castShadow=!0,n.add(a);const o=new it(this.cone0Geo,this.pineMatAlt);o.position.set(.06,2.65,-.05),o.rotation.y=.42,o.castShadow=!0,o.userData.enhancedOnly=!0,o.visible=r,n.add(o);const c=new it(this.cone1Geo,this.pineMat);c.position.y=4,c.castShadow=!0,n.add(c);const l=new it(this.cone2Geo,this.pineMatAlt);l.position.y=6.2,l.rotation.y=.78,l.castShadow=!0,n.add(l);const h=new it(this.cone3Geo,this.pineSnowMat);h.position.y=8.1,h.rotation.y=.25,h.castShadow=!0,n.add(h);const d=new it(this.shadowDiscGeo,this.contactShadowMat);return d.position.y=1.22/Math.max(.25,t),e!==null&&i!==null&&d.quaternion.copy(this._computeSlopeQuat(e,i)),d.scale.set(6,1,6),d.userData.isContactShadow=!0,d.visible=r,n.add(d),n.scale.setScalar(t),n}}class Pm{constructor(t,e){this.terrain=t,this.course=e,this.profile=Br.snowboard,this.pos=new N,this.vel=new N,this.surfaceNormal=new N(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.railYaw=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.grindSide=1,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.onStartDeck=!0,this.strafeSync=0,this.speed=0,this.horizSpeed=0,this.speedGainRate=0,this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason="",this.onEvent=null,this.reset("snowboard")}setProfile(t){this.profile=Br[t]||Br.snowboard}reset(t){t&&this.setProfile(t);const e=this.course.getSpawnPoint();this.pos.copy(e),this.vel.set(0,-1.6,-17.5),this.surfaceNormal.set(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.onStartDeck=!!this.course.startPlatform,this.strafeSync=0,this.speedGainRate=0,this._resetAirTricks(),this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason=""}_resetAirTricks(){this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[]}_emit(t,e={}){this.onEvent&&this.onEvent(t,e)}step(t,e){if(this.crashed){this.vel.y-=ee.GRAVITY*t,this.pos.addScaledVector(this.vel,t);const Z=this.terrain.getHeight(this.pos.x,this.pos.z)+.65;this.pos.y<Z&&(this.pos.y=Z,this.vel.y=Math.max(0,-this.vel.y*.25),this.vel.x*=Math.max(0,1-4*t),this.vel.z*=Math.max(0,1-4*t)),this.speed=this.vel.length();return}this.prevState=this.state;const i=this.vel.length();this.difficulty=this.course.getDifficultyAtZ(this.pos.z),e.jumpPressed?this.jumpBuffer=Yt.JUMP_BUFFER_TIME:this.jumpBuffer>0&&(this.jumpBuffer=Math.max(0,this.jumpBuffer-t)),this.railCooldown>0&&(this.railCooldown=Math.max(0,this.railCooldown-t)),this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-t));const n=this.yaw;let r=0;e.mouseDeltaX!==0&&(r-=e.mouseDeltaX*Yt.MOUSE_SENSITIVITY);const a=(e.turnLeft?1:0)-(e.turnRight?1:0);a!==0&&(r+=a*Yt.TURN_BIND_YAWSPEED*t);let o=(e.right?1:0)-(e.left?1:0);e.touchActive&&Math.abs(e.touchX)>.08&&(o=e.touchX);const c=e.pointerLocked||e.mouseDrag||a!==0;if(!c&&Math.abs(o)>.05&&this.state!=="SURFING"&&this.state!=="GRINDING"){const Z=this.state==="AIRBORNE"?e.touchActive?1.45:1.05:1.25;r-=o*Z*t}this.yaw+=r,this.state!=="AIRBORNE"&&(this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)),this.yaw=Math.max(-1.42,Math.min(1.42,this.yaw)));const l=(this.yaw-n)/t,h=-Math.sin(this.yaw),d=-Math.cos(this.yaw),u=Math.cos(this.yaw),f=-Math.sin(this.yaw),m=this.railCooldown<=0?this.course.queryRailContact(this.pos,this.activeRail):null,_=m?null:this.course.queryStartPlatform(this.pos,.94),g=m||_?null:this.course.queryRampContact(this.pos,.94),p=this.terrain.getHeight(this.pos.x,this.pos.z),x=this.terrain.getNormal(this.pos.x,this.pos.z);let M=!1,v=!1,R=!1,b=!1;this.onStartDeck=!1;const w=this.state==="GRINDING"?14:5.5;if(m&&this.vel.y<=w){M=!0,this.activeRail=m.rail,this.railType=m.type,this.railShape=m.shape||"straight",this.railLabel=m.label||(m.type==="log"?"TIMBER LOG":"RAIL GRIND"),this.railPointsMult=m.pointsMult||1,this.railProgress=m.progress??0,this.railYaw=m.rotY;const Z=Math.min(1,t*24);this.pos.x+=(m.centerX-this.pos.x)*Z,this.pos.z+=(m.centerZ-this.pos.z)*Z;const vt=m.railTopY+.88;this.state==="GRINDING"?this.pos.y=vt:this.pos.y+=(vt-this.pos.y)*Math.min(1,t*32),this.surfaceNormal.copy(m.normal)}else if(_&&this.vel.y<=6)b=!0,this.onStartDeck=!0,this.pos.y=_.surfY+.88,this.surfaceNormal.copy(_.normal);else if(g){const Z=this.vel.dot(g.normal);g.isKicker&&this.kickerCooldown<=0?(Z<8.5||this.prevOnKicker)&&(R=!0,b=!0,this.surfaceNormal.copy(g.normal),this.pos.y=g.surfY+.86,this._clipVelocity(g.normal,1)):!g.isKicker&&Z<6.5&&(g.normal.y>=Yt.STANDABLE_NORMAL_Y?(b=!0,this.surfaceNormal.copy(g.normal),this.pos.y=Math.max(this.pos.y,g.surfY+.86)):(v=!0,this.surfaceNormal.copy(g.normal),this.surfFaceSide=g.faceSide,g.penetration>0&&this.pos.addScaledVector(g.normal,g.penetration)))}if(!M&&!v&&!b){const Z=this.prevState==="GROUND"&&!this.onStartDeck&&this.vel.y<3.2,vt=Z?Yt.GROUND_STICK_DIST:.96;if(this.pos.y<=p+vt&&this.vel.y<=6.5){b=!0,this.pos.y=p+.88,this.surfaceNormal.copy(x);const It=this.vel.dot(x);Z&&It>0&&this.vel.addScaledVector(x,-It*.85)}}if(M){if(this.state==="AIRBORNE"&&this._handleLanding(!1,null),this.state!=="GRINDING"){this.grindTime=0,this.grindPoints=0,this.crouchBounce=Math.max(this.crouchBounce,.45);const Z=this.pos.x-m.centerX;this.grindSide=Z<0?-1:1,this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=4.5;const vt=Math.max(26,this.vel.length()+3);this.vel.copy(m.tangent).multiplyScalar(vt),this._emit("rail_start",{type:m.type})}this.surfaceNormal.copy(m.normal),this.state="GRINDING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0,this.grindTime+=t}else if(v)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!0,g),this.state="SURFING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime+=t;else if(b)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!1,g),this.state="GROUND",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0;else{if(this.state==="GRINDING"&&this._finishGrind(!0),this.prevOnKicker&&this.kickerCooldown<=0){const Z=Math.hypot(this.vel.x,this.vel.z);this.vel.y=Math.min(Math.max(this.vel.y+1.8,Z*.27),14.5),this.kickerCooldown=.18}if(this.state==="SURFING"&&this.surfTime>.14){const Z=Math.hypot(this.vel.x,this.vel.z);this.vel.y>-2.5&&Z>20&&(this.vel.y=Math.min(this.vel.y+Yt.SURF_LIP_LAUNCH_BOOST,11.5),this._emit("surf_launch",{speed:Z}))}this.state="AIRBORNE",this.airTime+=t,this.surfTime=0,this.coyoteTimer=Math.max(0,this.coyoteTimer-t)}if(this.state==="GRINDING"&&m){const Z=Math.min(Yt.MAX_SNOW_SPEED+10+this.difficulty*8,Math.max(26,this.vel.length()+6.5*t));this.vel.copy(m.tangent).multiplyScalar(Z),this.pos.addScaledVector(this.vel,t),c||(this.yaw+=(this.railYaw-this.yaw)*Math.min(1,t*8)),this.grindPoints+=340*this.profile.trickMultiplier*this.railPointsMult*t,this.comboDecayTimer=4.5,this.strafeSync=Math.min(1,this.strafeSync+t*4),this.carveLean+=(o*.75-this.carveLean)*Math.min(1,t*10),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*10)}else if(this.state==="GROUND")this._stepGround(t,e,o,h,d,u,f,R),this.pos.addScaledVector(this.vel,t);else{this.vel.y-=.5*ee.GRAVITY*t,this._sourceAirAccelerate(t,o,l,u,f,v),v&&this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE),this.pos.addScaledVector(this.vel,t);const Z=this.course.queryRampContact(this.pos,.94);if(Z&&!Z.isKicker&&Z.normal.y<Yt.STANDABLE_NORMAL_Y&&(Z.penetration>0&&this.pos.addScaledVector(Z.normal,Z.penetration),this._clipVelocity(Z.normal,Yt.SURF_OVERBOUNCE),this.surfaceNormal.copy(Z.normal),this.surfFaceSide=Z.faceSide),this.vel.y-=.5*ee.GRAVITY*t,v||Z&&!Z.isKicker){const dt=Z&&!Z.isKicker?Z.normal:this.surfaceNormal;this._clipVelocity(dt,Yt.SURF_OVERBOUNCE),this.strafeSync>.35&&(this.comboDecayTimer=Math.max(this.comboDecayTimer,3.5));const ct=-this.surfFaceSide*.85;this.carveLean+=(ct-this.carveLean)*Math.min(1,t*11),this.tuckAmount+=(.25-this.tuckAmount)*Math.min(1,t*8)}else this._stepAirTricks(t,e,o,l);const vt=Yt.AIR_DRAG_THRESHOLD-3+this.difficulty*9,It=Yt.MAX_VELOCITY-4+this.difficulty*14,X=this.vel.length();if(X>vt){const dt=X-vt,ct=v?Yt.SURF_RAMP_DRAG*t:Yt.AIR_HIGH_SPEED_DRAG*dt*t;this.vel.multiplyScalar(Math.max(.5,1-ct))}const et=this.vel.length();et>It&&this.vel.multiplyScalar(It/et),this.vel.y>18.5&&(this.vel.y=18.5)}this.jumpBuffer>0&&this.coyoteTimer>0&&this._executeJump(R);const A=this.terrain.getValleyCenterX(this.pos.z),y=ee.CANYON_HALF_WIDTH+18,S=this.pos.x-A;Math.abs(S)>y&&(this.pos.x=A+Math.sign(S)*y,this.vel.x=-Math.sign(S)*Math.max(6,Math.abs(this.vel.x)*.55));const E=this.terrain.getHeight(this.pos.x,this.pos.z);if(!this.onStartDeck&&this.pos.y<E+.86&&(this.pos.y=E+.86,this.vel.y<0)){const Z=this.terrain.getNormal(this.pos.x,this.pos.z);this._clipVelocity(Z,1)}const P=this.course.checkStageTransition(this.pos.z);if(P){const Z=P.zone==="downhill",It=Math.round((Z?1200:500)*(1+this.difficulty*.85));this.score+=It,this.comboMultiplier=Math.min(8,this.comboMultiplier+(Z?.5:.25)),this.comboDecayTimer=5.5,this._emit("stage_transition",{...P,bonus:It})}else if(this.course.map.mode!=="staged"){const Z=Math.floor(this.distance/700)+1;if(Z>this.lastEndlessZone){this.lastEndlessZone=Z;const vt=Math.round(400*Z);this.score+=vt,this._emit("zone_level_up",{level:Z,bonus:vt})}}const L=this.course.checkRings(this.pos);if(L){const vt=this.vel.clone().normalize();this.vel.addScaledVector(vt,6.8),this.vel.y=Math.min(Math.max(this.vel.y+1.8,4.4),12),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5;const It=Math.round(400*this.comboMultiplier);this.score+=It,this._emit("ring",{points:It,pos:L})}const I=this.course.checkSlalomGates(this.pos);if(I)if(I.hit){this.trailStreak++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.15),this.comboDecayTimer=4.5;const Z=140+Math.min(this.trailStreak,8)*45,vt=Math.round(Z*this.comboMultiplier);this.score+=vt;const It=this.vel.length();if(It>4&&It<Yt.MAX_SNOW_SPEED+6){const X=this.vel.clone().normalize();this.vel.addScaledVector(X,2.2)}this._emit("trail_gate",{streak:this.trailStreak,points:vt})}else this.trailStreak=0;const k=this.course.getAbyssKillInfo(this.pos);if(k&&this.pos.y<k.killY){this._triggerCrash(k.reason);return}const O=this.course.checkObstacleCollision(this.pos,.62);if(O){const Z=O.type==="tree"?"CLIPPED A PINE TREE":O.type==="crystal"?"SHATTERED A CRYSTAL SPIRE":"SMASHED A BOULDER";this._triggerCrash(Z);return}this.speed=this.vel.length(),this.horizSpeed=Math.hypot(this.vel.x,this.vel.z);const W=(this.speed-i)/t*ee.UPS_SCALE;this.speedGainRate+=(W-this.speedGainRate)*Math.min(1,t*8);const B=this.speed*3.6;B>this.topSpeedKmh&&(this.topSpeedKmh=B);const J=Math.max(this.distance,-this.pos.z),nt=J-this.distance;if(this.distance=J,nt>0){const Z=this.state==="SURFING"?2.6:1;this.score+=nt*1.6*this.comboMultiplier*Z}this.comboDecayTimer>0&&(this.comboDecayTimer-=t,this.comboDecayTimer<=0&&this.state==="GROUND"&&(this.comboMultiplier=Math.max(1,this.comboMultiplier-.35*t))),this.prevOnKicker=R,this.crouchBounce=Math.max(0,this.crouchBounce-t*3.8)}_sourceAirAccelerate(t,e,i,n,r,a){let o=!1;if(Math.abs(e)>.06){const c=Math.sign(e),l=Math.min(1,Math.abs(e));if(a){const h=l>.2?1:l/.2,d=n*c,u=r*c,f=Yt.AIR_WISH_SPEED*h,m=Math.min(f,Yt.AIR_SPEED_CAP),_=this.vel.x*d+this.vel.z*u,g=m-_;if(c===-this.surfFaceSide&&h>.45){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.5);const p=this.vel.length();if(p<Yt.GROOVE_SPEED){const x=1-p/Yt.GROOVE_SPEED,M=(.35+.65*x)*x*Yt.LOW_END_SURF_BOOST;let v=this.vel.x,R=this.vel.y,b=this.vel.z;p<6&&(v=0,R=-.25,b=-1);const w=Math.hypot(v,R,b)||1;this.vel.x+=v/w*M*t,this.vel.y+=R/w*M*t,this.vel.z+=b/w*M*t}}if(g>0){let x=Yt.SV_AIRACCELERATE*this.profile.airAccelScale*f*t;x>g&&(x=g),this.vel.x+=x*d,this.vel.z+=x*u}}else{const h=Math.hypot(this.vel.x,this.vel.z);if(h<8){const d=n*e,u=r*e;this.vel.x+=d*22*t,this.vel.z+=u*22*t}else{const d=c<0&&i>.06||c>0&&i<-.06,u=Math.abs(i),m=(.95+(d?Math.min(u,2.2)*.55:0))*this.profile.airAccelScale*l,_=-c*m*t,g=Math.cos(_),p=Math.sin(_),x=this.vel.x*g+this.vel.z*p,M=-this.vel.x*p+this.vel.z*g;if(this.vel.x=x,this.vel.z=M,d){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.2);const v=Math.min(1,u/.85)*(u>4.5?.5:1),w=6.4*(1+Math.max(0,1-h/Yt.GROOVE_SPEED)*Yt.LOW_END_AIR_BONUS)*v*l*this.profile.airAccelScale*t,A=1/h;this.vel.x+=this.vel.x*A*w,this.vel.z+=this.vel.z*A*w}}}}o||(this.strafeSync=Math.max(0,this.strafeSync-t*3))}_stepAirTricks(t,e,i,n){if(this.airTime>.08){this.trickSpinAccum+=Math.abs(n)*t;const a=(e.forward?1:0)-(e.back?1:0);if(a!==0)this.trickFlipDir=a,this.trickFlipAngle+=a*this.profile.flipRate*t;else{const c=Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle));Math.abs(c)<1.05&&(this.trickFlipAngle-=c*Math.min(1,t*9.5))}const o=Math.floor((Math.abs(this.trickFlipAngle)+.55)/(Math.PI*2));if(o>this.trickFlipsDone){this.trickFlipsDone=o;const c=this.trickFlipDir>0?"FRONTFLIP":"BACKFLIP";this.pendingTrickLabels.push(o>1?`${o}x ${c}`:c),this.pendingTrickPoints+=Math.round(450*this.profile.trickMultiplier),this._emit("trick_pop",{label:c})}if(e.grab){if(!this.isGrabbing){this.isGrabbing=!0;const c=this.profile.grabs,l=Math.floor(Math.abs(this.pos.z*.13+this.airTime*7))%c.length;this.activeGrabName=c[l],this.pendingTrickLabels.includes(this.activeGrabName)||this.pendingTrickLabels.push(this.activeGrabName),this._emit("trick_pop",{label:this.activeGrabName})}this.grabDuration+=t,this.pendingTrickPoints+=260*this.profile.trickMultiplier*t}else this.isGrabbing=!1}const r=i*.55;this.carveLean+=(r-this.carveLean)*Math.min(1,t*7),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*6)}_stepGround(t,e,i,n,r,a,o,c){const l=this.surfaceNormal;this.vel.y-=ee.GRAVITY*t,this._clipVelocity(l,1);const h=Yt.SNOW_CARVE_GRIP*this.profile.carveGrip,d=Yt.SNOW_STEER_ACCEL*this.profile.carveGrip;i!==0&&(this.vel.x+=a*i*d*t,this.vel.z+=o*i*d*t);const u=Math.hypot(this.vel.x,this.vel.z);if(u>2){const M=n*u,v=r*u,R=Math.min(1,h*.28*t);this.vel.x+=(M-this.vel.x)*R,this.vel.z+=(v-this.vel.z)*R}const f=Yt.GROOVE_SPEED-2+this.difficulty*7,m=Yt.MAX_SNOW_SPEED-3+this.difficulty*10,_=this.vel.length();if(!this.onStartDeck&&!e.back&&_<f){const M=1-_/f,v=Yt.LOW_END_SNOW_BOOST*Math.pow(M,.85);this.vel.x+=n*v*t,this.vel.z+=r*v*t}if(this.onStartDeck)this.vel.z-=7*t,this.vel.z<-23&&(this.vel.z=-23);else if(e.forward){const M=Yt.TUCK_BOOST*this.profile.tuckBonus;this.vel.x+=n*M*t,this.vel.z+=r*M*t}else if(e.back&&!c){const M=Math.max(0,1-Yt.BRAKE_DRAG*t);this.vel.x*=M,this.vel.z*=M}this.vel.z>-16&&(this.vel.z-=20*t),c&&(this.vel.x+=n*6.5*t,this.vel.z+=r*6.5*t),this._clipVelocity(l,1);const g=this.vel.length();if(g>18){const M=Math.min(1,(g-18)/18),v=Yt.SNOW_BASE_DRAG*g*M*t;this.vel.multiplyScalar(Math.max(0,1-v))}g>m&&!c&&this.vel.multiplyScalar(1-1.15*t),this.strafeSync=Math.max(0,this.strafeSync-t*4);const p=i*.78;this.carveLean+=(p-this.carveLean)*Math.min(1,t*11);const x=e.forward?1:e.back?-.35:0;this.tuckAmount+=(x-this.tuckAmount)*Math.min(1,t*9)}_finishGrind(t){const e=this.railShape==="rainbow"||this.railShape==="battleship";if(this.grindPoints>35){const i=Math.round(this.grindPoints*this.comboMultiplier);this.score+=i,i>this.bestCombo&&(this.bestCombo=i);const n=this.railLabel||(this.railType==="log"?"LOG SLIDE":"RAIL GRIND");this._emit("rail_end",{points:i,label:n,type:this.railType})}t&&this.grindTime>.12&&(this.vel.y=e?Math.max(this.vel.y+4,5.8):Math.max(this.vel.y+3.2,4.5)),this.railCooldown=Math.max(this.railCooldown,.24),this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0}_executeJump(t){this.jumpBuffer=0,this.coyoteTimer=0;const e=this.profile.jumpImpulse;if(this.state==="GRINDING"){const i=this.railProgress,n=this.railPointsMult||1;if(this._finishGrind(!1),this.railCooldown=.3,i>=.7){this.vel.y=Math.min(Math.max(this.vel.y+e*1.15,e*1.32),17.8);const r=Math.hypot(this.vel.x,this.vel.z);r>1&&(this.vel.x+=this.vel.x/r*4.2,this.vel.z+=this.vel.z/r*4.2),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5.5;const a=Math.round(600*this.comboMultiplier*n);this.score+=a,a>this.bestCombo&&(this.bestCombo=a),this._emit("rail_pop_bonus",{tier:"perfect",points:a})}else if(i>=.45){this.vel.y=Math.min(Math.max(this.vel.y+e*.96,e*1.12),15.8);const r=Math.round(250*this.comboMultiplier*n);this.score+=r,this._emit("rail_pop_bonus",{tier:"good",points:r})}else this.vel.y=Math.min(Math.max(this.vel.y+e*.85,e*.95),14.5)}else this.state==="SURFING"?(this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e*.8),14.8),this.vel.x+=this.surfaceNormal.x*3.5,this.vel.z+=this.surfaceNormal.z*1.6):t?(this.kickerCooldown=.24,this.prevOnKicker=!1,this.vel.y=Math.min(Math.max(this.vel.y+e*.62,e*1.02),16)):this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e),14);this.state="AIRBORNE",this.crouchBounce=.7,this._emit("jump",{speed:this.vel.length()})}_handleLanding(t,e){const i=this.airTime;this.crouchBounce=Math.min(1,.35+i*.45);const n=Math.abs(Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle)));if(i>.35&&n>1.22){this._triggerCrash("LANDED UPSIDE DOWN");return}const r=this.trickSpinAccum*180/Math.PI,a=Math.floor((r+40)/180)*180;if(a>=180&&i>.32&&(this.pendingTrickLabels.unshift(`${a}° SPIN`),this.pendingTrickPoints+=Math.round(a*1.35*this.profile.trickMultiplier)),t&&i>.24){const o=Math.abs(this.vel.dot(this.surfaceNormal)),c=this.vel.length();this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE);const l=this.vel.length();if(l>1&&o<c*.72){const h=Math.min(Yt.MAX_VELOCITY,c*.985+1.8);if(h>l&&this.vel.multiplyScalar(h/l),e&&e.ramp!==this.lastRampId){this.lastRampId=e.ramp,this.surfChainCount++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.35),this.comboDecayTimer=5;const u=Math.round(250*this.comboMultiplier);this.pendingTrickPoints+=u,this.pendingTrickLabels.push(this.surfChainCount>1?`SURF CHAIN x${this.surfChainCount}`:"CLEAN SURF BOARD"),this._emit("surf_catch",{chain:this.surfChainCount,points:u})}}}else t||(this._clipVelocity(this.surfaceNormal,1),this.surfChainCount=0,this.lastRampId=null);if(this.pendingTrickPoints>25){const o=Math.round(this.pendingTrickPoints*this.comboMultiplier);this.score+=o,o>this.bestCombo&&(this.bestCombo=o),this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=5.5,this._emit("trick_banked",{points:o,labels:[...this.pendingTrickLabels],multiplier:this.comboMultiplier})}else i>.45&&this._emit("land_soft",{airDuration:i});if(Math.abs(this.trickSpinAccum)>1.8){const o=Math.atan2(-this.vel.x,-this.vel.z);this.yaw=Math.max(-1.2,Math.min(1.2,o))}this._resetAirTricks()}_triggerCrash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.vel.y=Math.max(this.vel.y,7.5),this.vel.x*=.45,this.vel.z*=.45,this._emit("crash",{reason:t}))}_clipVelocity(t,e=1){const i=this.vel.dot(t)*e;i<0&&(this.vel.x-=t.x*i,this.vel.y-=t.y*i,this.vel.z-=t.z*i);const n=this.vel.dot(t);n<0&&(this.vel.x-=t.x*n,this.vel.y-=t.y*n,this.vel.z-=t.z*n)}getLiveTrickSummary(){if(this.state!=="AIRBORNE"||this.airTime<.2)return null;const t=[...this.pendingTrickLabels];let e=this.pendingTrickPoints;const i=this.trickSpinAccum*180/Math.PI,n=Math.floor((i+40)/180)*180;return n>=180&&(t.unshift(`${n}° SPIN`),e+=Math.round(n*1.35*this.profile.trickMultiplier)),e<20&&t.length===0?null:{points:Math.round(e*this.comboMultiplier),labels:t}}}class Lm{constructor(t){this.scene=t,this.root=new $t,this.tiltGroup=new $t,this.spinGroup=new $t,this.flipGroup=new $t,this.flourishGroup=new $t,this.root.add(this.tiltGroup),this.tiltGroup.add(this.spinGroup),this.spinGroup.add(this.flipGroup),this.flipGroup.add(this.flourishGroup),this.scene.add(this.root),this.riderType="snowboard",this.parts={},this._currentUp=new N(0,1,0),this._targetQuat=new ln,this._worldUp=new N(0,1,0),this._crashTumble=new N,this.ringTrick=null,this._trickBag=[],this._grindYaw=0,this._grindTime=0,this.setRiderType("snowboard")}triggerRingTrick(){if(this._trickBag.length===0){this._trickBag=[{id:"cork360",name:"CORK 360",duration:.48},{id:"barrelRoll",name:"BARREL ROLL",duration:.46},{id:"tailWhip",name:"TAIL WHIP",duration:.48},{id:"superman",name:"SUPERMAN",duration:.5},{id:"heli720",name:"HELI 720",duration:.52},{id:"mistyFlip",name:"MISTY FLIP",duration:.52}];for(let e=this._trickBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this._trickBag[e],this._trickBag[i]]=[this._trickBag[i],this._trickBag[e]]}}const t=this._trickBag.pop();return this.ringTrick={...t,elapsed:0,dir:Math.random()>.5?1:-1},t.name}clearRingTrick(){this.ringTrick=null,this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0)}setRiderType(t){for(this.riderType=t,this._grindYaw=0,this._grindTime=0,this.clearRingTrick();this.flourishGroup.children.length>0;){const e=this.flourishGroup.children[0];this.flourishGroup.remove(e)}t==="skier"?this._buildSkier():this._buildSnowboarder()}_buildSnowboarder(){const t=new $t,e=new _t({color:1055789,roughness:.25,metalness:.3}),i=new _t({color:3729663,emissive:2017535,emissiveIntensity:.7,roughness:.2}),n=new _t({color:16730460,roughness:.55,flatShading:!0}),r=new _t({color:1977405,roughness:.75}),a=new _t({color:16054524,roughness:.3}),o=new _t({color:3729663,emissive:1681112,emissiveIntensity:.45,roughness:.1,metalness:.6}),c=new _t({color:1318185,roughness:.7}),l=new $t,h=new it(new Vt(.46,.08,1.95),e);h.position.y=.06,h.castShadow=!0,l.add(h);const d=new it(new Vt(.05,.09,1.92),i);d.position.set(-.23,.06,0),l.add(d);const u=new it(new Vt(.05,.09,1.92),i);u.position.set(.23,.06,0),l.add(u);const f=new it(new Vt(.44,.07,.34),i);f.position.set(0,.12,-1.08),f.rotation.x=.34,l.add(f);const m=new it(new Vt(.44,.07,.34),i);m.position.set(0,.12,1.08),m.rotation.x=-.34,l.add(m),t.add(l);const _=new $t;_.rotation.y=1.08,t.add(_);const g=new Vt(.22,.62,.22),p=new it(g,r);p.position.set(-.22,.4,0),p.rotation.z=.12,p.castShadow=!0,_.add(p);const x=new it(g,r);x.position.set(.22,.4,0),x.rotation.z=-.12,x.castShadow=!0,_.add(x);const M=new $t;M.position.set(0,.72,0),_.add(M);const v=new it(new Vt(.54,.62,.32),n);v.position.y=.32,v.castShadow=!0,M.add(v);const R=new it(new Vt(.36,.44,.18),r);R.position.set(0,.34,.22),M.add(R);const b=new $t;b.position.set(0,.78,0),b.rotation.y=-.82,M.add(b);const w=new it(new Gn(.24,1),a);w.castShadow=!0,b.add(w);const A=new it(new Vt(.32,.12,.14),o);A.position.set(0,.02,-.18),b.add(A);const y=new Vt(.16,.54,.16),S=new $t;S.position.set(-.34,.52,0);const E=new it(y,n);E.position.y=-.22,E.castShadow=!0;const P=new it(new Vt(.16,.14,.16),c);P.position.y=-.5,S.add(E,P),M.add(S);const L=new $t;L.position.set(.34,.52,0);const I=new it(y,n);I.position.y=-.22,I.castShadow=!0;const k=new it(new Vt(.16,.14,.16),c);k.position.y=-.5,L.add(I,k),M.add(L),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,boardGroup:l,body:_,torsoGroup:M,armL:S,armR:L,headGroup:b}}_buildSkier(){const t=new $t,e=new _t({color:926781,roughness:.25,metalness:.35}),i=new _t({color:16760379,emissive:16751872,emissiveIntensity:.5,roughness:.25}),n=new _t({color:1745919,roughness:.45,flatShading:!0}),r=new _t({color:1450544,roughness:.72}),a=new _t({color:1318187,roughness:.3}),o=new _t({color:16754470,emissive:16740096,emissiveIntensity:.55,roughness:.12,metalness:.5}),c=new _t({color:14411765,metalness:.6,roughness:.3}),l=y=>{const S=new $t;S.position.set(y,.05,0);const E=new it(new Vt(.15,.06,2.05),e);E.castShadow=!0,S.add(E);const P=new it(new Vt(.15,.05,.3),i);P.position.set(0,.06,-1.12),P.rotation.x=.38,S.add(P);const L=new it(new Vt(.15,.05,.24),i);return L.position.set(0,.05,1.08),L.rotation.x=-.32,S.add(L),S},h=l(-.22),d=l(.22);t.add(h,d);const u=new $t;t.add(u);const f=new Vt(.2,.64,.22),m=new it(f,r);m.position.set(-.2,.4,.04),m.rotation.x=-.18,m.castShadow=!0,u.add(m);const _=new it(f,r);_.position.set(.2,.4,.04),_.rotation.x=-.18,_.castShadow=!0,u.add(_);const g=new $t;g.position.set(0,.72,0),u.add(g);const p=new it(new Vt(.52,.6,.32),n);p.position.y=.32,p.castShadow=!0,g.add(p);const x=new it(new Vt(.54,.1,.34),i);x.position.y=.42,g.add(x);const M=new $t;M.position.set(0,.76,-.04),g.add(M);const v=new it(new Gn(.23,1),a);v.castShadow=!0,M.add(v);const R=new it(new Vt(.32,.12,.14),o);R.position.set(0,.02,-.18),M.add(R);const b=y=>{const S=new $t;S.position.set(y*.33,.52,0);const E=new it(new Vt(.15,.52,.15),n);E.position.y=-.22,E.castShadow=!0,S.add(E);const P=new it(new Ge(.018,.014,1.35,5),c);return P.position.set(0,-.45,.48),P.rotation.x=1.25,S.add(P),S},w=b(-1),A=b(1);g.add(w,A),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,skiL:h,skiR:d,body:u,torsoGroup:g,armL:w,armR:A,headGroup:M}}update(t,e){this.root.position.copy(t.pos);const i=t.state==="AIRBORNE"?this._worldUp:t.surfaceNormal,n=t.state==="GRINDING"?22:t.state==="SURFING"?14:9;this._currentUp.lerp(i,Math.min(1,e*n)).normalize(),this._targetQuat.setFromUnitVectors(this._worldUp,this._currentUp),this.tiltGroup.quaternion.copy(this._targetQuat);const r=t.state==="GRINDING";if(r)this._grindTime+=e,this._wasGrinding=!0,this._lastRailYaw=t.railYaw,this._railExitOffset=0;else{if(this._wasGrinding){const w=(this._lastRailYaw||0)-t.yaw;this._railExitOffset=Math.atan2(Math.sin(w),Math.cos(w)),this._wasGrinding=!1}this._railExitOffset&&(this._railExitOffset*=Math.exp(-12*e),Math.abs(this._railExitOffset)<.002&&(this._railExitOffset=0)),this._grindTime=0}const a=t.grindSide||1,o=r?this.riderType==="skier"?a*1.42:-1.36:0;this._grindYaw+=(o-this._grindYaw)*Math.min(1,e*(r?18:14));const c=r?t.railYaw:t.yaw;if(this.spinGroup.rotation.y=c+(this._railExitOffset||0)+this._grindYaw,t.crashed){this._grindYaw=0,this._wasGrinding=!1,this._railExitOffset=0,this.clearRingTrick(),this._crashTumble.x+=e*7.5,this._crashTumble.z+=e*5.2,this.flipGroup.rotation.set(this._crashTumble.x,0,this._crashTumble.z);return}else this._crashTumble.set(0,0,0);const l=t.state==="AIRBORNE"?-t.trickFlipAngle:0,h=r?0:-t.carveLean*.42;this.flipGroup.rotation.set(l,0,h);const{body:d,torsoGroup:u,armL:f,armR:m,skiL:_,skiR:g,boardGroup:p,headGroup:x}=this.parts,M=r?.18+Math.sin(this._grindTime*11)*.025:0,v=t.crouchBounce*.22+(t.isGrabbing?.26:0)+M;d.position.y=-v;const R=r?Math.sin(this._grindTime*9.5)*.13-t.carveLean*.26:0,b=-t.tuckAmount*(this.riderType==="skier"?.68:.35);if(r&&this.riderType==="skier"?(u.rotation.x=-.14+R*.85,u.rotation.z=a*.08+Math.sin(this._grindTime*7.5)*.07):(u.rotation.x=b-(t.isGrabbing?.45:0)-(r?.16:0),u.rotation.z=R),x)if(r){const w=this.riderType==="snowboard"?-(1.08+this._grindYaw):-this._grindYaw;x.rotation.y=Math.max(-1.45,Math.min(1.45,w))}else x.rotation.y=this.riderType==="snowboard"?-.82:0;if(this.riderType==="snowboard")if(p.rotation.set(0,0,0),r)f.rotation.set(.18+R*.5,0,-1.32+R*1.1),m.rotation.set(-.18-R*.5,0,1.32+R*1.1);else if(t.isGrabbing)f.rotation.set(.7,0,-.35),m.rotation.set(.9,0,.45),p.rotation.z=.28;else if(t.state==="SURFING")f.rotation.set(.15,0,-1.05),m.rotation.set(-.15,0,1.05);else{const w=t.carveLean*.45;f.rotation.set(0,0,-.55-w),m.rotation.set(0,0,.55-w)}else if(r)_.rotation.set(0,0,0),g.rotation.set(0,0,0),f.rotation.set(.14+R*.55,0,-1.28+R*1.1),m.rotation.set(-.14-R*.55,0,1.28+R*1.1);else if(t.isGrabbing)t.activeGrabName==="SPREAD EAGLE"?(f.rotation.set(0,0,-1.45),m.rotation.set(0,0,1.45),_.rotation.set(0,.28,-.35),g.rotation.set(0,-.28,.35)):(f.rotation.set(.85,0,-.2),m.rotation.set(.85,0,.2),_.rotation.set(.25,-.38,.15),g.rotation.set(-.15,.38,-.15));else{const w=Math.max(0,t.tuckAmount);f.rotation.set(.4+w*.5,0,-.35+w*.25),m.rotation.set(.4+w*.5,0,.35-w*.25);const A=-t.carveLean*.25;_.rotation.set(0,0,A),g.rotation.set(0,0,A)}this._applyRingTrickFlourish(e)}_applyRingTrickFlourish(t){if(!this.ringTrick){this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0);return}this.ringTrick.elapsed+=t;const e=this.ringTrick.elapsed/this.ringTrick.duration;if(e>=1){this.clearRingTrick();return}const i=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,n=Math.sin(e*Math.PI),r=this.ringTrick.dir,a=this.ringTrick.id,{body:o,torsoGroup:c,armL:l,armR:h,skiL:d,skiR:u,boardGroup:f}=this.parts;this.flourishGroup.position.set(0,n*.45,0),this.flourishGroup.rotation.set(0,0,0),a==="cork360"?(this.flourishGroup.rotation.set(n*.48,r*i*Math.PI*2,r*n*.55),l.rotation.set(.9*n,0,-.85*n),h.rotation.set(.9*n,0,.85*n),o.position.y-=n*.16):a==="barrelRoll"?(this.flourishGroup.rotation.set(0,0,r*i*Math.PI*2),o.position.y-=n*.22,l.rotation.set(.6,0,-.2),h.rotation.set(.6,0,.2)):a==="tailWhip"?(this.flourishGroup.rotation.set(0,0,r*n*.16),l.rotation.set(0,0,-1.35*n),h.rotation.set(0,0,1.35*n),o.position.y+=n*.12,this.riderType==="snowboard"&&f?(f.rotation.y=r*i*Math.PI*2,f.rotation.z=n*.22):d&&u&&(d.rotation.y=r*i*Math.PI*2,u.rotation.y=-r*i*Math.PI*2)):a==="superman"?(this.flourishGroup.rotation.set(-n*.92,0,0),c.rotation.x-=n*.55,l.rotation.set(-2.65*n,0,.18*n),h.rotation.set(-2.65*n,0,-.18*n),this.riderType==="snowboard"&&f?f.rotation.x=n*.55:d&&u&&(d.rotation.x=n*.65,u.rotation.x=n*.65)):a==="heli720"?(this.flourishGroup.rotation.set(0,r*i*Math.PI*4,0),l.rotation.set(-.3,0,1.4*n),h.rotation.set(-.3,0,-1.4*n),d&&u&&(d.rotation.z=-.35*n,u.rotation.z=.35*n)):a==="mistyFlip"&&(this.flourishGroup.rotation.set(-i*Math.PI*2,r*i*Math.PI*2,r*n*.42),o.position.y-=n*.25,l.rotation.set(-1.1*n,0,.4),h.rotation.set(-1.1*n,0,-.4))}}class Im{constructor(t){this.scene=t,this.graphicsMode="enhanced",this.maxParticles=420,this.particles=[],this.cursor=0;const e=new Float32Array(this.maxParticles*3),i=new Float32Array(this.maxParticles*3);for(let a=0;a<this.maxParticles;a++)this.particles.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),e[a*3+1]=-9999;this.geo=new ae,this.geo.setAttribute("position",new ve(e,3)),this.geo.setAttribute("color",new ve(i,3)),this.classicSpriteTex=this._createSoftCircleTexture(),this.powderSpriteTex=am(),this.sparkSpriteTex=om(),this.spriteTex=this.classicSpriteTex,this.mat=new $s({size:1.35,map:this.powderSpriteTex,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,alphaTest:.02,blending:sn}),this.points=new Ur(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.maxSparks=220,this.sparks=[],this.sparkCursor=0;const n=new Float32Array(this.maxSparks*3),r=new Float32Array(this.maxSparks*3);for(let a=0;a<this.maxSparks;a++)this.sparks.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),n[a*3+1]=-9999;this.sparkGeo=new ae,this.sparkGeo.setAttribute("position",new ve(n,3)),this.sparkGeo.setAttribute("color",new ve(r,3)),this.sparkMat=new $s({size:1.25,map:this.sparkSpriteTex,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:ls}),this.sparkPoints=new Ur(this.sparkGeo,this.sparkMat),this.sparkPoints.frustumCulled=!1,this.sparkPoints.visible=!0,this.scene.add(this.sparkPoints),this._initSnowfall(),this.targetWeatherIntensity=0,this.weatherIntensity=0,this._initTrail(),this.surfSparkColor=3729663}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,e==="enhanced"?(this.mat.map=this.powderSpriteTex,this.mat.size=1.35,this.mat.needsUpdate=!0,this.sparkPoints.visible=!0):(this.mat.map=this.classicSpriteTex,this.mat.size=1.05,this.mat.needsUpdate=!0,this.sparkPoints.visible=!1)}setWeather(t){t==="clear"?this.targetWeatherIntensity=0:t==="light"?this.targetWeatherIntensity=.42:this.targetWeatherIntensity=1}setMapTheme(t){t&&(this.surfSparkColor=t.rampColors.edge,this.snowMat&&this.snowMat.color.setHex(t.snowColor??16777215))}_initSnowfall(){this.snowCount=650;const t=new Float32Array(this.snowCount*3);for(let e=0;e<this.snowCount;e++)t[e*3]=(Math.random()-.5)*115,t[e*3+1]=(Math.random()-.5)*62,t[e*3+2]=(Math.random()-.5)*115;this.snowGeo=new ae,this.snowGeo.setAttribute("position",new ve(t,3)),this.snowGeo.setDrawRange(0,0),this.snowMat=new $s({color:16777215,map:this.spriteTex,size:.58,transparent:!0,opacity:0,depthWrite:!1,alphaTest:.02}),this.snowPoints=new Ur(this.snowGeo,this.snowMat),this.snowPoints.frustumCulled=!1,this.scene.add(this.snowPoints)}_createSoftCircleTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.45,"rgba(240,250,255,0.75)"),i.addColorStop(1,"rgba(220,245,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),new Yn(t)}_initTrail(){this.trailMax=90,this.trailPts=new Array(this.trailMax);for(let e=0;e<this.trailMax;e++)this.trailPts[e]={x:0,y:0,z:0};this.trailHead=0,this.trailCount=0;const t=new Float32Array(this.trailMax*3);this.trailGeo=new ae,this.trailGeo.setAttribute("position",new ve(t,3)),this.trailMat=new rc({color:7139071,transparent:!0,opacity:.55}),this.trailLine=new b0(this.trailGeo,this.trailMat),this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this._trailTimer=0}reset(){const t=this.geo.attributes.position.array;for(let i=0;i<this.maxParticles;i++)this.particles[i].active=!1,t[i*3+1]=-9999;this.geo.attributes.position.needsUpdate=!0;const e=this.sparkGeo.attributes.position.array;for(let i=0;i<this.maxSparks;i++)this.sparks[i].active=!1,e[i*3+1]=-9999;this.sparkGeo.attributes.position.needsUpdate=!0,this.cursor=0,this.sparkCursor=0,this.trailHead=0,this.trailCount=0,this._trailTimer=0,this.trailGeo.setDrawRange(0,0)}spawn(t,e,i,n,r,a,o,c){const l=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.x=t,l.y=e,l.z=i,l.vx=n,l.vy=r,l.vz=a,l.life=o,l.maxLife=o,l.r=(c>>16&255)/255,l.g=(c>>8&255)/255,l.b=(c&255)/255}spawnSpark(t,e,i,n,r,a,o,c){const l=this.sparks[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%this.maxSparks,l.active=!0,l.x=t,l.y=e,l.z=i,l.vx=n,l.vy=r,l.vz=a,l.life=o,l.maxLife=o,l.r=(c>>16&255)/255,l.g=(c>>8&255)/255,l.b=(c&255)/255}burstSparks(t,e,i,n=12){if(this.graphicsMode==="enhanced")for(let r=0;r<e;r++){const a=Math.random()*Math.PI*2,o=.2+Math.random()*.95,c=(.45+Math.random()*.9)*n;this.spawnSpark(t.x+(Math.random()-.5)*.65,t.y+(Math.random()-.5)*.45,t.z+(Math.random()-.5)*.65,Math.cos(a)*c,o*c,Math.sin(a)*c,.28+Math.random()*.36,r%3===0?16777215:i)}}burst(t,e,i,n=10){for(let r=0;r<e;r++){const a=Math.random()*Math.PI*2,o=.25+Math.random()*.9,c=(.35+Math.random()*.85)*n;this.spawn(t.x+(Math.random()-.5)*.8,t.y+(Math.random()-.5)*.5,t.z+(Math.random()-.5)*.8,Math.cos(a)*c,o*c,Math.sin(a)*c,.45+Math.random()*.55,i)}if(this.graphicsMode==="enhanced"&&i!==16777215&&i!==15661311){const r=Math.min(26,Math.max(8,Math.round(e*.65)));this.burstSparks(t,r,i,n*1.18)}}update(t,e){const i=t.pos,n=t.speed,r=this.graphicsMode==="enhanced";if(!t.crashed&&n>10){if(t.state==="GRINDING"){const l=t.railType==="log",h=l?14264179:16760379,d=l?16054783:16774064;for(let u=0;u<4;u++)this.spawn(i.x+(Math.random()-.5)*.25,i.y-.85,i.z+(Math.random()-.5)*.25,(Math.random()-.5)*7.5,2.2+Math.random()*4.2,t.vel.z*.15+3+Math.random()*4,.28+Math.random()*.24,u%2===0?h:d);if(r){const u=l?16757844:16764736,f=l?16771266:16775382;for(let m=0;m<4;m++)this.spawnSpark(i.x+(Math.random()-.5)*.22,i.y-.86,i.z+(Math.random()-.5)*.22,(Math.random()-.5)*10.5,3+Math.random()*5.8,t.vel.z*.2+4.5+Math.random()*6.5,.2+Math.random()*.22,m%2===0?u:f)}}else if(t.state==="SURFING"){const l=t.strafeSync>.35?4:2;for(let h=0;h<l;h++){const d=h%2===0?this.surfSparkColor:14088959;this.spawn(i.x+(Math.random()-.5)*.5,i.y-.65,i.z+.3,t.vel.x*.2+t.surfaceNormal.x*(3+Math.random()*4)+(Math.random()-.5)*3,t.surfaceNormal.y*(2+Math.random()*3.5),t.vel.z*.2+3+Math.random()*4,.35+Math.random()*.3,d)}if(r){const h=t.strafeSync>.35?3:2;for(let d=0;d<h;d++)this.spawnSpark(i.x+(Math.random()-.5)*.45,i.y-.66,i.z+.35,t.vel.x*.24+t.surfaceNormal.x*(4+Math.random()*4.5)+(Math.random()-.5)*3.5,t.surfaceNormal.y*(2.6+Math.random()*3.8),t.vel.z*.28+5+Math.random()*5.5,.24+Math.random()*.22,d%2===0?this.surfSparkColor:15006975)}}else if(t.state==="GROUND"){const l=Math.abs(t.carveLean),h=l>.35?3:1;for(let d=0;d<h;d++){const u=-Math.sign(t.carveLean||Math.random()-.5);this.spawn(i.x+(Math.random()-.5)*.7,i.y-.72,i.z+.4,t.vel.x*.15+u*(2.5+l*5.5)+(Math.random()-.5)*2,1.8+Math.random()*3,t.vel.z*.15+2.5+Math.random()*3,.35+Math.random()*.35,15661311)}}}const a=this.geo.attributes.position.array,o=this.geo.attributes.color.array;for(let l=0;l<this.maxParticles;l++){const h=this.particles[l];if(!h.active)continue;if(h.life-=e,h.life<=0){h.active=!1,a[l*3+1]=-9999;continue}h.vy-=14*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;const d=h.life/h.maxLife;a[l*3]=h.x,a[l*3+1]=h.y,a[l*3+2]=h.z,o[l*3]=h.r*d,o[l*3+1]=h.g*d,o[l*3+2]=h.b*d}if(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,r){const l=this.sparkGeo.attributes.position.array,h=this.sparkGeo.attributes.color.array,d=Math.max(0,1-1.8*e);let u=!1;for(let f=0;f<this.maxSparks;f++){const m=this.sparks[f];if(!m.active)continue;if(u=!0,m.life-=e,m.life<=0){m.active=!1,l[f*3+1]=-9999;continue}m.vx*=d,m.vz*=d,m.vy=m.vy*d-12.5*e,m.x+=m.vx*e,m.y+=m.vy*e,m.z+=m.vz*e;const _=m.life/m.maxLife,g=_*(.75+.55*_);l[f*3]=m.x,l[f*3+1]=m.y,l[f*3+2]=m.z,h[f*3]=m.r*g,h[f*3+1]=m.g*g,h[f*3+2]=m.b*g}u&&(this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0)}this.weatherIntensity+=(this.targetWeatherIntensity-this.weatherIntensity)*Math.min(1,e*.85);const c=Math.round(this.weatherIntensity*this.snowCount);if(this.snowGeo.setDrawRange(0,c),this.snowMat.opacity=Math.min(.85,this.weatherIntensity*.9),this.snowMat.size=.48+this.weatherIntensity*.24,c>0){const l=this.snowGeo.attributes.position.array,h=1.6+this.weatherIntensity*5.2,d=1+this.weatherIntensity*.85;for(let u=0;u<c;u++){let f=l[u*3],m=l[u*3+1],_=l[u*3+2];m-=(4.4+u%5*.65)*d*e,f+=(Math.sin(m*.25+u)*1.4-h)*e,f-i.x>57?f-=114:f-i.x<-57&&(f+=114),m-i.y>31?m-=62:m-i.y<-31&&(m+=62),_-i.z>57?_-=114:_-i.z<-57&&(_+=114),l[u*3]=f,l[u*3+1]=m,l[u*3+2]=_}this.snowGeo.attributes.position.needsUpdate=!0}if(this._trailTimer+=e,this._trailTimer>=.024&&!t.crashed){this._trailTimer=0;const l=this.trailPts[this.trailHead];l.x=i.x,l.y=i.y-.72,l.z=i.z,this.trailHead=(this.trailHead+1)%this.trailMax,this.trailCount<this.trailMax&&this.trailCount++;const h=this.trailGeo.attributes.position.array,d=this.trailCount<this.trailMax?0:this.trailHead;for(let u=0;u<this.trailCount;u++){const f=this.trailPts[(d+u)%this.trailMax];h[u*3]=f.x,h[u*3+1]=f.y,h[u*3+2]=f.z}this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.setDrawRange(0,this.trailCount),t.state==="GRINDING"?(this.trailMat.color.setHex(t.railType==="log"?14264179:16760379),this.trailMat.opacity=.88):t.state==="SURFING"?(this.trailMat.color.setHex(this.surfSparkColor),this.trailMat.opacity=.85):t.state==="AIRBORNE"&&t.strafeSync>.3?(this.trailMat.color.setHex(5111736),this.trailMat.opacity=.72):(this.trailMat.color.setHex(14085887),this.trailMat.opacity=.38)}}}class Dm{constructor(){this.ctx=null,this.enabled=!0,this.initialized=!1,this.windGain=null,this.windFilter=null,this.carveGain=null,this.carveFilter=null,this.surfGain=null,this.surfOsc1=null,this.surfOsc2=null}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.5:0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let c=0;c<e;c++)n[c]=Math.random()*2-1;const r=this.ctx.createBufferSource();r.buffer=i,r.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=320,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,r.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),r.start();const a=this.ctx.createBufferSource();a.buffer=i,a.loop=!0,this.carveFilter=this.ctx.createBiquadFilter(),this.carveFilter.type="bandpass",this.carveFilter.frequency.value=1300,this.carveFilter.Q.value=1.4,this.carveGain=this.ctx.createGain(),this.carveGain.gain.value=0,a.connect(this.carveFilter),this.carveFilter.connect(this.carveGain),this.carveGain.connect(this.masterGain),a.start(),this.surfOsc1=this.ctx.createOscillator(),this.surfOsc2=this.ctx.createOscillator(),this.surfOsc1.type="triangle",this.surfOsc2.type="sine",this.surfOsc1.frequency.value=220,this.surfOsc2.frequency.value=330;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=950,this.surfGain=this.ctx.createGain(),this.surfGain.gain.value=0,this.surfOsc1.connect(o),this.surfOsc2.connect(o),o.connect(this.surfGain),this.surfGain.connect(this.masterGain),this.surfOsc1.start(),this.surfOsc2.start(),this.initialized=!0}setEnabled(t){this.enabled=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.05)}updateContinuous(t,e){if(!this.initialized||!this.ctx)return;const i=this.ctx.currentTime;if(!e||t.crashed){this.windGain.gain.setTargetAtTime(0,i,.12),this.carveGain.gain.setTargetAtTime(0,i,.08),this.surfGain.gain.setTargetAtTime(0,i,.08);return}const n=Math.min(1,t.speed/82);if(this.windGain.gain.setTargetAtTime(.03+n*.24,i,.08),this.windFilter.frequency.setTargetAtTime(240+n*1650,i,.08),t.state==="GRINDING"){const r=t.railType==="log";this.carveGain.gain.setTargetAtTime(.16,i,.04),this.carveFilter.frequency.setTargetAtTime(r?750:3200,i,.04);const a=r?145+n*60:410+n*190;this.surfOsc1.frequency.setTargetAtTime(a,i,.05),this.surfOsc2.frequency.setTargetAtTime(a*(r?1.2:1.5),i,.05),this.surfGain.gain.setTargetAtTime(r?.07:.11,i,.05)}else if(t.state==="GROUND"){const r=.2+Math.abs(t.carveLean)*.8;this.carveGain.gain.setTargetAtTime(n*r*.18,i,.05),this.carveFilter.frequency.setTargetAtTime(900+r*1400,i,.05),this.surfGain.gain.setTargetAtTime(0,i,.08)}else if(t.state==="SURFING"){const r=.45+t.strafeSync*.55;this.carveGain.gain.setTargetAtTime(n*.11,i,.05),this.carveFilter.frequency.setTargetAtTime(2400+n*1400,i,.05);const a=185+n*240+t.strafeSync*65;this.surfOsc1.frequency.setTargetAtTime(a,i,.06),this.surfOsc2.frequency.setTargetAtTime(a*1.498,i,.06),this.surfGain.gain.setTargetAtTime(.05+r*.12,i,.06)}else if(this.carveGain.gain.setTargetAtTime(0,i,.06),t.strafeSync>.25){const r=320+n*220;this.surfOsc1.frequency.setTargetAtTime(r,i,.06),this.surfOsc2.frequency.setTargetAtTime(r*1.25,i,.06),this.surfGain.gain.setTargetAtTime(t.strafeSync*.06,i,.08)}else this.surfGain.gain.setTargetAtTime(0,i,.08)}_playTone(t,e,i,n="sine",r=.16,a=0){if(!this.initialized||!this.enabled||!this.ctx)return;const o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+i),l.gain.setValueAtTime(.001,o),l.gain.linearRampToValueAtTime(r,o+.015),l.gain.exponentialRampToValueAtTime(.001,o+i),c.connect(l),l.connect(this.masterGain),c.start(o),c.stop(o+i+.02)}playJump(){this._playTone(150,320,.14,"triangle",.15)}playSurfCatch(t=1){const e=360*Math.pow(1.08,Math.min(t,6));this._playTone(e,e*1.25,.18,"sine",.16,0),this._playTone(e*1.5,e*1.5,.22,"triangle",.12,.05)}playRingBoost(){this._playTone(523.25,587.33,.14,"sine",.18,0),this._playTone(659.25,783.99,.18,"sine",.16,.05),this._playTone(1046.5,1174.6,.28,"triangle",.14,.1)}playTrickPop(){this._playTone(440,660,.11,"sine",.11)}playRailLock(t="steel"){t==="log"?this._playTone(170,120,.11,"triangle",.18,0):(this._playTone(620,880,.09,"triangle",.16,0),this._playTone(1240,960,.11,"sine",.1,.02))}playTrailGate(t=1){const e=[523.25,587.33,659.25,783.99,880,1046.5,1174.66],i=e[Math.min(t-1,e.length-1)];this._playTone(i,i*1.06,.14,"triangle",.14,0),this._playTone(i*1.5,i*1.5,.16,"sine",.08,.04)}playTrickBanked(t=1){const e=[392,493.88,587.33,783.99],i=Math.min(1.4,.95+t*.08);e.forEach((n,r)=>{this._playTone(n*i,n*i,.2,"triangle",.13,r*.045)})}playCrash(){this._playTone(140,36,.38,"sawtooth",.25),this._playTone(90,28,.45,"triangle",.22,.04)}}const _l="alpine_surf_records_v1";class km{constructor(){this.currentMapId="glacier",this.graphicsMode="enhanced",this.el={hud:document.getElementById("hud"),menuOverlay:document.getElementById("menu-overlay"),pauseOverlay:document.getElementById("pause-overlay"),crashOverlay:document.getElementById("crash-overlay"),speedVignette:document.getElementById("speed-vignette"),speedLines:document.getElementById("speed-lines"),score:document.getElementById("hud-score"),best:document.getElementById("hud-best"),distance:document.getElementById("hud-distance"),mult:document.getElementById("hud-mult"),mapTag:document.getElementById("hud-map-tag"),riderTag:document.getElementById("hud-rider-tag"),surfBadge:document.getElementById("surf-badge"),surfBadgeText:document.getElementById("surf-badge-text"),stagePill:document.getElementById("stage-pill"),trickBanner:document.getElementById("trick-banner"),trickPoints:document.getElementById("trick-points"),trickNames:document.getElementById("trick-names"),railPopMeter:document.getElementById("rail-pop-meter"),railPopKey:document.getElementById("rail-pop-key"),railPopStatus:document.getElementById("rail-pop-status"),railPopFill:document.getElementById("rail-pop-fill"),railPopMarker:document.getElementById("rail-pop-marker"),eventFeed:document.getElementById("event-feed"),speedKmh:document.getElementById("hud-speed-kmh"),speedUps:document.getElementById("hud-speed-ups"),speedBar:document.getElementById("hud-speed-bar"),syncLabel:document.getElementById("hud-sync-label"),syncFill:document.getElementById("hud-sync-fill"),kvQ:document.getElementById("kv-q"),kvA:document.getElementById("kv-a"),kvW:document.getElementById("kv-w"),kvS:document.getElementById("kv-s"),kvD:document.getElementById("kv-d"),kvE:document.getElementById("kv-e"),kvSp:document.getElementById("kv-sp"),mouseLockHint:document.getElementById("mouse-lock-hint"),controlsMini:document.getElementById("controls-mini"),menuBestScore:document.getElementById("menu-best-score"),menuTopSpeed:document.getElementById("menu-top-speed"),btnRiderSnowboard:document.getElementById("btn-rider-snowboard"),btnRiderSkier:document.getElementById("btn-rider-skier"),btnGraphicsToggle:document.getElementById("btn-graphics-toggle"),btnSoundToggle:document.getElementById("btn-sound-toggle"),crashReason:document.getElementById("crash-reason"),crashHeadline:document.getElementById("crash-headline"),crashScore:document.getElementById("crash-score"),crashDistance:document.getElementById("crash-distance"),crashSpeed:document.getElementById("crash-speed"),crashCombo:document.getElementById("crash-combo"),newRecordBadge:document.getElementById("new-record-badge")},this.records=this._loadRecords(),this.syncMenuRecords()}_loadRecords(){const t={bestScore:0,topSpeedKmh:0,maps:{}};try{const e=localStorage.getItem(_l);if(e){const i=JSON.parse(e);t.bestScore=i.bestScore||0,t.topSpeedKmh=i.topSpeedKmh||0,t.maps=i.maps||{},!t.maps.glacier&&t.bestScore>0&&(t.maps.glacier={bestScore:t.bestScore,topSpeedKmh:t.topSpeedKmh})}}catch{}for(const e of ul)t.maps[e]||(t.maps[e]={bestScore:0,topSpeedKmh:0});return t}_saveRecords(){try{localStorage.setItem(_l,JSON.stringify(this.records))}catch{}}getMapRecord(t=this.currentMapId){return this.records.maps[t]||(this.records.maps[t]={bestScore:0,topSpeedKmh:0}),this.records.maps[t]}setSelectedMap(t){this.currentMapId=t;const e=ge[t]||ge.glacier;this.el.mapTag&&(this.el.mapTag.textContent=e.name),document.querySelectorAll(".map-card").forEach(i=>{i.classList.toggle("active",i.dataset.map===t)}),this.syncMenuRecords()}syncMenuRecords(){const t=this.getMapRecord(this.currentMapId);this.el.menuBestScore.textContent=Math.floor(t.bestScore).toLocaleString(),this.el.menuTopSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.best.textContent=Math.floor(t.bestScore).toLocaleString();for(const e of ul){const i=document.querySelector(`[data-map-best="${e}"]`);i&&(i.textContent=Math.floor(this.getMapRecord(e).bestScore).toLocaleString())}}setSelectedRider(t){this.el.btnRiderSnowboard.classList.toggle("active",t==="snowboard"),this.el.btnRiderSkier.classList.toggle("active",t==="skier"),this.el.riderTag.textContent=t==="skier"?"SKIER":"SNOWBOARD"}setSoundButton(t){this.el.btnSoundToggle.textContent=t?"🔊 AUDIO ON":"🔇 AUDIO OFF"}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced",i=e==="enhanced";this.graphicsMode=e,this.el.btnGraphicsToggle&&(this.el.btnGraphicsToggle.textContent=i?"✨ ENHANCED GFX":"🧱 CLASSIC GFX",this.el.btnGraphicsToggle.classList.toggle("is-enhanced",i)),this.el.speedLines&&(this.el.speedLines.classList.toggle("enhanced",i),i||(this.el.speedLines.style.opacity="0")),this.el.hud&&(this.el.hud.classList.toggle("gfx-enhanced",i),this.el.hud.classList.toggle("gfx-classic",!i)),document.body.classList.toggle("gfx-enhanced",i),document.body.classList.toggle("gfx-classic",!i)}showScreen(t){this.el.menuOverlay.classList.toggle("hidden",t!=="menu"),this.el.pauseOverlay.classList.toggle("hidden",t!=="paused"),this.el.crashOverlay.classList.toggle("hidden",t!=="crashed"),this.el.hud.classList.toggle("hidden",t==="menu"),t==="menu"&&(this.syncMenuRecords(),this.el.speedVignette.style.opacity="0",this.el.speedLines&&(this.el.speedLines.style.opacity="0"))}setPointerLocked(t){this.el.mouseLockHint.classList.toggle("locked",t),this.el.mouseLockHint.textContent=t?"Mouse Surf LOCKED (ESC to release)":"Click canvas for Mouse Surf"}toggleControlsHint(){this.el.controlsMini.classList.toggle("hidden")}pushToast(t,e="cyan"){const i=document.createElement("div");for(i.className=`event-toast ${e}`,i.textContent=t,this.el.eventFeed.appendChild(i);this.el.eventFeed.children.length>4;)this.el.eventFeed.removeChild(this.el.eventFeed.firstChild);setTimeout(()=>{i.remove()},1400)}showCrashSummary(t){const e=Math.floor(t.score),i=this.getMapRecord(this.currentMapId),n=e>i.bestScore&&e>0;e>i.bestScore&&(i.bestScore=e),t.topSpeedKmh>i.topSpeedKmh&&(i.topSpeedKmh=t.topSpeedKmh),e>this.records.bestScore&&(this.records.bestScore=e),t.topSpeedKmh>this.records.topSpeedKmh&&(this.records.topSpeedKmh=t.topSpeedKmh),this._saveRecords();const r=(ge[this.currentMapId]||ge.glacier).name,a=["YARD SALE!","POWDER NAP!","TOMAHAWKED!","EDGE CAUGHT!"];this.el.crashReason.textContent=`${r} · ${t.crashReason||"WIPEOUT"}`,this.el.crashHeadline.textContent=a[e%a.length],this.el.crashScore.textContent=e.toLocaleString(),this.el.crashDistance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.crashSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.crashCombo.textContent=t.bestCombo.toLocaleString(),this.el.newRecordBadge.classList.toggle("hidden",!n),this.showScreen("crashed")}update(t,e,i=null){const n=Math.floor(t.score),r=this.getMapRecord(this.currentMapId);if(this.el.score.textContent=n.toLocaleString(),this.el.best.textContent=Math.max(n,Math.floor(r.bestScore)).toLocaleString(),this.el.distance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.mult.textContent=`${t.comboMultiplier.toFixed(1)}x`,this.el.stagePill)if(i){this.el.stagePill.classList.remove("hidden");const d=i.weather==="medium"?" · ❄️ SNOWFALL":i.weather==="light"?" · 🌨️ FLURRIES":"";if(i.staged){const u=i.zone==="surf";if(this.el.stagePill.classList.toggle("is-surf",u),u){const f=i.surfTheme==="LAVA RIFT"?"🔥":i.surfTheme==="NEON VOID"?"⚡":i.surfTheme==="AURORA ABYSS"?"🌌":"☁️";this.el.stagePill.textContent=`${f} LV.${i.stageNum} · ${i.surfTheme}${d}`}else{const f=i.downhillTheme||"DOWNHILL",m=f==="TERRAIN PARK"?"🏂":f==="BOULDER RUN"?"🪨":f==="POWDER BOWL"?"🏔️":f==="CHUTE SLALOM"?"❄️":"🌲";this.el.stagePill.textContent=`${m} LV.${i.stageNum} · ${f}${d}`}}else this.el.stagePill.classList.toggle("is-surf",i.stageNum>=3),this.el.stagePill.textContent=`⛰️ ZONE LV.${i.stageNum}${d}`}else this.el.stagePill.classList.add("hidden");const a=Math.round(t.speed*3.6),o=Math.round(t.speed*ee.UPS_SCALE);this.el.speedKmh.textContent=a,this.el.speedUps.textContent=o;const c=Math.min(100,t.speed/76*100);this.el.speedBar.style.width=`${c}%`;const l=Math.max(0,Math.min(1,(t.speed-36)/38));if(this.el.speedVignette.style.opacity=l.toFixed(2),this.el.speedLines)if(this.graphicsMode==="enhanced"&&a>54){const d=Math.max(0,Math.min(.55,(a-54)/210));this.el.speedLines.style.opacity=d.toFixed(2)}else this.el.speedLines.style.opacity="0";if(t.state==="GRINDING"){if(this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent=`${t.railType==="log"?"🪵":"⚡"} ${t.railLabel||"RAIL GRIND"} · POP TO EXIT`,this.el.railPopMeter){const d=Math.max(0,Math.min(1,t.railProgress||0)),u=(d*100).toFixed(1),f=d>=.7,m=d>=.45&&!f;this.el.railPopMeter.classList.remove("hidden"),this.el.railPopMeter.classList.toggle("in-perfect",f),this.el.railPopMeter.classList.toggle("in-good",m),this.el.railPopKey.textContent=e.isMobile?"POP":"SPACE",this.el.railPopStatus.textContent=f?"★ PERFECT!":m?"GOOD!":"WAIT...",this.el.railPopFill.style.width=`${u}%`,this.el.railPopMarker.style.left=`${u}%`}}else if(t.state==="SURFING"){this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden");const d=e.isMobile?t.surfFaceSide>0?"HOLD LEFT ◀":"HOLD RIGHT ▶":t.surfFaceSide>0?"HOLD A ◀":"HOLD D ▶";this.el.surfBadgeText.textContent=t.strafeSync>.45?`SURF LOCKED · ${d}`:`SURF RAMP · ${d}`}else t.state==="AIRBORNE"&&t.strafeSync>.45?(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent="AIR-STRAFE BOOST"):(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.add("hidden"));if(t.state==="GRINDING"&&t.grindPoints>15){this.el.trickBanner.classList.remove("hidden");const d=Math.round(t.grindPoints*t.comboMultiplier);this.el.trickPoints.textContent=`+${d.toLocaleString()}`,this.el.trickNames.textContent=t.railLabel||(t.railType==="log"?"FOREST LOG SLIDE":"PARK RAIL GRIND")}else{const d=t.getLiveTrickSummary();d?(this.el.trickBanner.classList.remove("hidden"),this.el.trickPoints.textContent=`+${d.points.toLocaleString()}`,this.el.trickNames.textContent=d.labels.slice(-3).join(" · ")):this.el.trickBanner.classList.add("hidden")}const h=Math.round(t.strafeSync*100);this.el.syncFill.style.width=`${h}%`,t.state==="GRINDING"?this.el.syncLabel.textContent=t.railType==="log"?"LOG GRIND":"RAIL GRIND":t.state==="SURFING"?this.el.syncLabel.textContent=h>50?"RAMP LOCK":"STRAFE IN":t.state==="AIRBORNE"?this.el.syncLabel.textContent=h>35?`AIR SYNC ${h}%`:"AIRBORNE":this.el.syncLabel.textContent=t.tuckAmount>.5?"TUCKING":"CARVING",this.el.kvQ.classList.toggle("active",e.turnLeft),this.el.kvA.classList.toggle("active",e.left),this.el.kvW.classList.toggle("active",e.forward),this.el.kvS.classList.toggle("active",e.back),this.el.kvD.classList.toggle("active",e.right),this.el.kvE.classList.toggle("active",e.turnRight),this.el.kvSp.classList.toggle("active",e.jump)}}class Nm{constructor(t,e){this.canvas=t,this.onModeChange=e,this.isMobile=this._detectMobile(),this.enabled=!1,this.stickTouchId=null,this.anchorX=0,this.anchorY=0,this.axisX=0,this.axisY=0,this.hasTouchedOnce=!1,this.lastTapTime=0,this.jumpQueued=!1,this.popHeld=!1,this.grabHeld=!1,this.maxRadius=56,this.deadzone=8,this.appEl=document.getElementById("app")||document.body,this.padEl=document.getElementById("touch-pad-visual"),this.knobEl=document.getElementById("touch-knob"),this.actionBtnsEl=document.getElementById("mobile-action-btns"),this.hintEl=document.getElementById("mobile-touch-hint"),this.btnPop=document.getElementById("btn-touch-pop"),this.btnGrab=document.getElementById("btn-touch-grab"),this._applyBodyClass(),this._bindEvents()}_detectMobile(){const t=window.matchMedia&&(window.matchMedia("(any-pointer: coarse)").matches||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches),e=!!(navigator.userAgentData&&navigator.userAgentData.mobile),i=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window,n=/Android|Pixel|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent||"");return!!(t||e||n||i&&Math.min(window.innerWidth,window.innerHeight)<=1024)}_applyBodyClass(){document.body.classList.toggle("is-mobile",this.isMobile),document.body.classList.toggle("force-desktop",!this.isMobile)}setMobileMode(t){this.isMobile!==t&&(this.isMobile=t,this._applyBodyClass(),this.setPlaying(this.enabled),this.onModeChange&&this.onModeChange(this.isMobile))}_activateMobileMode(){this.isMobile||this.setMobileMode(!0)}setPlaying(t){this.enabled=t,t||this.resetStick();const e=t&&this.isMobile;this.actionBtnsEl&&this.actionBtnsEl.classList.toggle("hidden",!e),this.hintEl&&this.hintEl.classList.toggle("hidden",!e||this.hasTouchedOnce)}resetStick(){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.popHeld=!1,this.grabHeld=!1,this.jumpQueued=!1,this.padEl&&this.padEl.classList.add("hidden"),this.btnPop&&this.btnPop.classList.remove("pressed"),this.btnGrab&&this.btnGrab.classList.remove("pressed")}_isInteractiveTarget(t){return!t||typeof t.closest!="function"?!1:!!t.closest("button, .overlay, .mobile-hud-actions, .mobile-action-btns")}_bindEvents(){window.addEventListener("touchstart",()=>this._activateMobileMode(),{passive:!0}),window.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&this._activateMobileMode()},{passive:!0}),this.appEl.addEventListener("touchstart",e=>{if(this._activateMobileMode(),!this.enabled||this._isInteractiveTarget(e.target))return;e.preventDefault(),this.hasTouchedOnce||(this.hasTouchedOnce=!0,this.hintEl&&this.hintEl.classList.add("hidden"));const i=performance.now();if(e.changedTouches.length>0&&this.stickTouchId===null){const n=e.changedTouches[0];this.stickTouchId=n.identifier,this.anchorX=n.clientX,this.anchorY=n.clientY,this.axisX=0,this.axisY=0,this._updateVisual(0,0),this.padEl&&this.padEl.classList.remove("hidden"),i-this.lastTapTime<260?(this.jumpQueued=!0,this.lastTapTime=0):this.lastTapTime=i}},{passive:!1}),this.appEl.addEventListener("touchmove",e=>{if(!(!this.enabled||this.stickTouchId===null)){e.preventDefault();for(let i=0;i<e.changedTouches.length;i++){const n=e.changedTouches[i];if(n.identifier!==this.stickTouchId)continue;let r=n.clientX-this.anchorX,a=n.clientY-this.anchorY;const o=Math.hypot(r,a);if(o>this.maxRadius){const l=o-this.maxRadius;this.anchorX+=r/o*l,this.anchorY+=a/o*l,r=n.clientX-this.anchorX,a=n.clientY-this.anchorY}const c=Math.min(o,this.maxRadius);if(c<=this.deadzone)this.axisX=0,this.axisY=0;else{const l=(c-this.deadzone)/(this.maxRadius-this.deadzone),h=r/(c||1),d=a/(c||1);this.axisX=Math.max(-1,Math.min(1,h*l)),this.axisY=Math.max(-1,Math.min(1,-d*l))}this._updateVisual(r,a);break}}},{passive:!1});const t=e=>{if(this.stickTouchId!==null){for(let i=0;i<e.changedTouches.length;i++)if(e.changedTouches[i].identifier===this.stickTouchId){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.padEl&&this.padEl.classList.add("hidden");break}}};if(window.addEventListener("touchend",t,{passive:!0}),window.addEventListener("touchcancel",t,{passive:!0}),this.btnPop){this.btnPop.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.popHeld=!0,this.jumpQueued=!0,this.btnPop.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.popHeld=!1,this.btnPop.classList.remove("pressed")};this.btnPop.addEventListener("touchend",e,{passive:!0}),this.btnPop.addEventListener("touchcancel",e,{passive:!0})}if(this.btnGrab){this.btnGrab.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.grabHeld=!0,this.btnGrab.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.grabHeld=!1,this.btnGrab.classList.remove("pressed")};this.btnGrab.addEventListener("touchend",e,{passive:!0}),this.btnGrab.addEventListener("touchcancel",e,{passive:!0})}}_updateVisual(t,e){!this.padEl||!this.knobEl||(this.padEl.style.left=`${this.anchorX}px`,this.padEl.style.top=`${this.anchorY}px`,this.knobEl.style.transform=`translate(${t}px, ${e}px)`)}consumeJump(){const t=this.jumpQueued;return this.jumpQueued=!1,t}}const hc="alpine_surf_graphics_v1",vl={"TIMBERLINE GLADES":{top:1461908,mid:7125229,horizon:16769202,bg:8175081,fog:11195375,fogMul:1,hemiSky:15135999,hemiGround:6059409,hemiInt:.96,sun:16772048,sunInt:1.95,sunDir:[.46,.36,-.81],aurora:!1},"TERRAIN PARK":{top:1005240,mid:5813749,horizon:15136255,bg:6733045,fog:12444410,fogMul:.88,hemiSky:15792639,hemiGround:6192542,hemiInt:1.05,sun:16775920,sunInt:2.1,sunDir:[.34,.62,-.71],aurora:!1},"BOULDER RUN":{top:2503272,mid:12411492,horizon:16762493,bg:12087406,fog:14720386,fogMul:1.02,hemiSky:16767164,hemiGround:5849682,hemiInt:.94,sun:16757606,sunInt:2.05,sunDir:[.58,.24,-.78],aurora:!1},"POWDER BOWL":{top:1726105,mid:8571378,horizon:15399167,bg:9490677,fog:12773114,fogMul:.94,hemiSky:15137023,hemiGround:6195627,hemiInt:1.06,sun:15923967,sunInt:1.92,sunDir:[-.36,.52,-.77],aurora:!1},"CHUTE SLALOM":{top:794954,mid:2247813,horizon:8037583,bg:2444157,fog:4550300,fogMul:1.12,hemiSky:10405631,hemiGround:2572126,hemiInt:.88,sun:13362175,sunInt:1.48,sunDir:[-.48,.28,-.83],aurora:!1},"CLOUD CHASM":{top:1860536,mid:7718903,horizon:16774628,bg:9097463,fog:13232378,fogMul:.78,hemiSky:16120831,hemiGround:9418966,hemiInt:1.1,sun:16774880,sunInt:2.08,sunDir:[.28,.48,-.83],aurora:!1},"NEON VOID":{top:591652,mid:2495570,horizon:10891147,bg:1773371,fog:3545438,fogMul:1,hemiSky:9224959,hemiGround:4856417,hemiInt:.92,sun:16747744,sunInt:1.55,sunDir:[.22,.26,-.94],aurora:!1},"LAVA RIFT":{top:2034456,mid:8003358,horizon:16743209,bg:6035996,fog:9515298,fogMul:1.08,hemiSky:16757632,hemiGround:5511186,hemiInt:.96,sun:16749629,sunInt:1.95,sunDir:[.42,.22,-.88],aurora:!1},"AURORA ABYSS":{top:200476,mid:600635,horizon:1797483,bg:533040,fog:998218,fogMul:.98,hemiSky:9437151,hemiGround:1587274,hemiInt:.94,sun:7602132,sunInt:1.48,sunDir:[-.25,.34,-.91],aurora:!0},"HALFPIPE CANYON":{top:1724316,mid:14719594,horizon:16767400,bg:14262908,fog:15251600,fogMul:.96,hemiSky:16770764,hemiGround:7230532,hemiInt:.98,sun:16765082,sunInt:2,sunDir:[.5,.4,-.77],aurora:!1},"RAIL YARD":{top:2375802,mid:8365780,horizon:14674162,bg:9087176,fog:11847384,fogMul:.9,hemiSky:15397114,hemiGround:5925504,hemiInt:1,sun:16774368,sunInt:1.9,sunDir:[.3,.55,-.78],aurora:!1},"GLACIER MOGULS":{top:1007528,mid:7328498,horizon:15138047,bg:8838388,fog:12447480,fogMul:.92,hemiSky:14744575,hemiGround:5936816,hemiInt:1.08,sun:15793407,sunInt:2,sunDir:[-.3,.5,-.81],aurora:!1},"MEGA AIRLINE":{top:675008,mid:5223679,horizon:16777215,bg:6077695,fog:13495039,fogMul:.8,hemiSky:16317695,hemiGround:8037580,hemiInt:1.12,sun:16777215,sunInt:2.3,sunDir:[.2,.75,-.63],aurora:!1},"BIRCH RUN":{top:2775702,mid:14725232,horizon:16769696,bg:13611128,fog:14731416,fogMul:1,hemiSky:16773328,hemiGround:8022600,hemiInt:.98,sun:16767120,sunInt:1.98,sunDir:[.55,.32,-.77],aurora:!1},"NIGHT SLALOM":{top:265252,mid:1192042,horizon:4880568,bg:926800,fog:1850480,fogMul:1.1,hemiSky:10273023,hemiGround:1715276,hemiInt:.86,sun:12113151,sunInt:1.4,sunDir:[-.4,.4,-.82],aurora:!0},"SKY BRIDGE":{top:3829440,mid:16759178,horizon:16770216,bg:15775888,fog:16767144,fogMul:.8,hemiSky:16773336,hemiGround:11569784,hemiInt:1.08,sun:16767114,sunInt:2.1,sunDir:[.3,.42,-.85],aurora:!1},"CRYSTAL CANYON":{top:1707850,mid:5913264,horizon:8052976,bg:3811964,fog:5917336,fogMul:.95,hemiSky:13680895,hemiGround:3811944,hemiInt:.98,sun:15251711,sunInt:1.7,sunDir:[-.3,.45,-.84],aurora:!1},"STORM ABYSS":{top:461338,mid:1976912,horizon:4876952,bg:1317944,fog:2766936,fogMul:1.05,hemiSky:8035544,hemiGround:1712704,hemiInt:.85,sun:9230591,sunInt:1.35,sunDir:[.1,.3,-.95],aurora:!1},"GOLDEN SPIRAL":{top:3809376,mid:12607532,horizon:16758848,bg:12083248,fog:14714944,fogMul:.96,hemiSky:16763024,hemiGround:6961704,hemiInt:.98,sun:16754248,sunInt:2.05,sunDir:[.55,.2,-.81],aurora:!1},"ZERO-G RINGS":{top:131598,mid:1314922,horizon:2779802,bg:526394,fog:1315930,fogMul:1,hemiSky:10529023,hemiGround:1710666,hemiInt:.9,sun:12099839,sunInt:1.5,sunDir:[-.2,.35,-.91],aurora:!0}};function Um(){try{const s=localStorage.getItem(hc);if(s==="classic"||s==="enhanced")return s}catch{}return"enhanced"}class Om{constructor(){var t,e,i,n;this.canvas=document.getElementById("game-canvas"),this.gameState="menu",this.selectedRider="snowboard",this.selectedMap="gauntlet",this.graphicsMode=Um(),this.currentEnvMap=null,this._activeMoodKey=null,this._targetTop=new pt,this._targetMid=new pt,this._targetHorizon=new pt,this._targetBg=new pt,this._targetFog=new pt,this._targetHemiSky=new pt,this._targetHemiGround=new pt,this._targetSun=new pt,this._targetSunDir=new N(.46,.36,-.81).normalize(),this._curSunDir=new N(.46,.36,-.81).normalize(),this.touch=new Nm(this.canvas,r=>{this._applyMobilePerformanceTuning(),this._syncModeButton(r)}),this._initRendererAndScene(),this._initLightingAndSky(),this._initPostProcessing(),this.terrain=new xm(this.scene),this.course=new Cm(this.scene,this.terrain),this.physics=new Pm(this.terrain,this.course),this.rider=new Lm(this.scene),this.particles=new Im(this.scene),this.sound=new Dm,this.hud=new km,this.keys=new Set,this.mouseButtons=new Set,this.mouseDeltaX=0,this.jumpQueued=!1,this.pointerLocked=!1,this.camPos=new N(0,12,16),this.camLookAt=new N(0,0,-25),this.camRoll=0,this.menuOrbitAngle=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeDuration=.001,this.camShakeMag=0,this.camShakePhase=0,this._bindPhysicsEvents(),this._bindInputs(),this._bindUI(),(t=this.terrain)!=null&&t.setGraphicsMode&&this.terrain.setGraphicsMode(this.graphicsMode),(e=this.course)!=null&&e.setGraphicsMode&&this.course.setGraphicsMode(this.graphicsMode),(i=this.particles)!=null&&i.setGraphicsMode&&this.particles.setGraphicsMode(this.graphicsMode),(n=this.hud)!=null&&n.setGraphicsMode&&this.hud.setGraphicsMode(this.graphicsMode),this._applyMapTheme(ge[this.selectedMap]),this.hud.setSelectedMap(this.selectedMap),this.course.reset(),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.lastTime=performance.now(),this.accumulator=0,this.fixedDt=1/120,requestAnimationFrame(r=>this._loop(r))}_initRendererAndScene(){this.renderer=new y0({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});const t=this.touch.isMobile?1.5:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Sl,this.renderer.toneMapping=Da,this.renderer.toneMappingExposure=1.12,this.scene=new sc,this.scene.background=new pt(8963050),this.scene.fog=new Xa(10408176,.0024),this.camera=new Ve(66,window.innerWidth/window.innerHeight,.2,1100);const e=()=>{const i=window.innerWidth,n=window.innerHeight,r=this.touch.isMobile?1.5:2,a=Math.min(window.devicePixelRatio||1,r);this.camera.aspect=i/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(a),this.renderer.setSize(i,n),this.composer&&(this.composer.setPixelRatio(a),this.composer.setSize(i,n)),this.bloomPass&&this.bloomPass.setSize(i,n)};window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,120))}_initPostProcessing(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.5:2;this.composer=new $0(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),this.composer.setSize(t,e);const n=new j0(this.scene,this.camera);this.composer.addPass(n),this.bloomPass=new Bn(new bt(t,e),.24,.38,.86),this.composer.addPass(this.bloomPass),this.outputPass=new tm,this.composer.addPass(this.outputPass)}_initLightingAndSky(){const t=new an(850,32,20),e=new Me({side:Pe,depthWrite:!1,uniforms:{topColor:{value:new pt(1461388)},midColor:{value:new pt(8045035)},horizonColor:{value:new pt(16769474)},uSunDir:{value:this._curSunDir.clone()},uSunColor:{value:new pt(16773596)},uEnhanced:{value:this.graphicsMode==="enhanced"?1:0},uTime:{value:0}},vertexShader:`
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
      `});this.skyMat=e,this.skyDome=new it(t,e),this.scene.add(this.skyDome),this._initAurora(),this.hemiLight=new G0(14414079,6061219,.95),this.scene.add(this.hemiLight),this.sunLight=new V0(16773596,1.85),this.sunLight.castShadow=!0;const i=this.touch.isMobile?1024:2048;this.sunLight.shadow.mapSize.width=i,this.sunLight.shadow.mapSize.height=i,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const n=85;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}_initAurora(){const t=new hn(520,90,32,4);this.auroraMat=new Me({transparent:!0,depthWrite:!1,side:De,blending:ls,uniforms:{uTime:{value:0}},vertexShader:`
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
      `}),this.auroraMesh=new it(t,this.auroraMat),this.auroraMesh.visible=!1,this.scene.add(this.auroraMesh)}_updateSkyEnvMap(t){const e=this.currentEnvMap;if(this.graphicsMode!=="enhanced"){this.scene.environment=null,this.currentEnvMap=null,e&&typeof e.dispose=="function"&&e.dispose();return}const i=lm(this.renderer,{top:t.top,mid:t.mid,horizon:t.horizon,sun:t.sun});this.scene.environment=i,this.currentEnvMap=i,e&&e!==i&&typeof e.dispose=="function"&&e.dispose()}_applyLightingAndEnv(t){const e=t.sky,i=t.lights;this._activeMoodKey=null,this.scene.background.setHex(e.bg),this.scene.fog.color.setHex(e.fog),this.scene.fog.density=e.fogDensity,this.skyMat&&(this.skyMat.uniforms.topColor.value.setHex(e.top),this.skyMat.uniforms.midColor.value.setHex(e.mid),this.skyMat.uniforms.horizonColor.value.setHex(e.horizon),this.skyMat.uniforms.uSunColor.value.setHex(i.sun),this._curSunDir.set(.46,.36,-.81).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.setHex(i.hemiSky),this.hemiLight.groundColor.setHex(i.hemiGround),this.hemiLight.intensity=i.hemiInt),this.sunLight&&(this.sunLight.color.setHex(i.sun),this.sunLight.intensity=i.sunInt),this.auroraMesh&&(this.auroraMesh.visible=!!t.aurora),this._updateSkyEnvMap({top:e.top,mid:e.mid,horizon:e.horizon,sun:i.sun})}_getCurrentMoodPalette(){var r,a;const t=ge[this.selectedMap]||ge.gauntlet;if(this.graphicsMode!=="enhanced"||t.mode!=="staged")return{key:null,mood:null,fogMul:1};const e=this.course?this.course.getChunkAtZ(this.physics.pos.z):null;let i="TIMBERLINE GLADES";if(e)i=e.kind==="surf"?e.surfTheme:e.downhillTheme;else if((r=this.course)!=null&&r.chunkLock){const o=this.course.chunkLock,c=o.kind==="surf"?je.surf:je.downhill;i=((a=c[o.themeIdx%c.length])==null?void 0:a.name)||i}const n=vl[i]||vl["TIMBERLINE GLADES"];return{key:i,mood:n,fogMul:n.fogMul||1}}_updateStageLighting(t,e=!1){const{key:i,mood:n,fogMul:r}=this._getCurrentMoodPalette();if(!n)return r;const a=e?1:1-Math.exp(-1.15*t);return this._targetTop.setHex(n.top),this._targetMid.setHex(n.mid),this._targetHorizon.setHex(n.horizon),this._targetBg.setHex(n.bg),this._targetFog.setHex(n.fog),this._targetHemiSky.setHex(n.hemiSky),this._targetHemiGround.setHex(n.hemiGround),this._targetSun.setHex(n.sun),this._targetSunDir.set(n.sunDir[0],n.sunDir[1],n.sunDir[2]).normalize(),this.scene.background.lerp(this._targetBg,a),this.scene.fog.color.lerp(this._targetFog,a),this.skyMat&&(this.skyMat.uniforms.topColor.value.lerp(this._targetTop,a),this.skyMat.uniforms.midColor.value.lerp(this._targetMid,a),this.skyMat.uniforms.horizonColor.value.lerp(this._targetHorizon,a),this.skyMat.uniforms.uSunColor.value.lerp(this._targetSun,a),this._curSunDir.lerp(this._targetSunDir,a).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.lerp(this._targetHemiSky,a),this.hemiLight.groundColor.lerp(this._targetHemiGround,a),this.hemiLight.intensity+=(n.hemiInt-this.hemiLight.intensity)*a),this.sunLight&&(this.sunLight.color.lerp(this._targetSun,a),this.sunLight.intensity+=(n.sunInt-this.sunLight.intensity)*a),this.auroraMesh&&(this.auroraMesh.visible=!!n.aurora),i!==this._activeMoodKey&&(this._activeMoodKey=i,this._updateSkyEnvMap({top:n.top,mid:n.mid,horizon:n.horizon,sun:n.sun})),r}_applyMapTheme(t){this._applyLightingAndEnv(t),this.terrain.setMap(t),this.course.setMap(t),this.particles.setMapTheme(t),this.graphicsMode==="enhanced"&&t.mode==="staged"&&this._updateStageLighting(1,!0)}setGraphicsMode(t,e=!0){const i=t==="classic"?"classic":"enhanced",n=i==="enhanced";if(this.graphicsMode=i,e)try{localStorage.setItem(hc,i)}catch{}this.skyMat&&(this.skyMat.uniforms.uEnhanced.value=n?1:0),this.terrain&&typeof this.terrain.setGraphicsMode=="function"&&this.terrain.setGraphicsMode(i),this.course&&typeof this.course.setGraphicsMode=="function"&&this.course.setGraphicsMode(i),this.particles&&typeof this.particles.setGraphicsMode=="function"&&this.particles.setGraphicsMode(i),this.hud&&typeof this.hud.setGraphicsMode=="function"&&this.hud.setGraphicsMode(i),n||(this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0);const r=ge[this.selectedMap]||ge.gauntlet;this._applyLightingAndEnv(r),n&&r.mode==="staged"&&this._updateStageLighting(1,!0),this.gameState==="menu"&&this.terrain&&this.course&&this.physics&&(this.terrain.update(0),this.course.update(0,0),this.rider.update(this.physics,.016),this.particles.update(this.physics,.016))}_triggerCameraDip(t){this.graphicsMode==="enhanced"&&(this.camImpactVel=Math.max(this.camImpactVel,t*5.2))}_triggerCameraShake(t,e){this.graphicsMode==="enhanced"&&(this.camShakeMag=Math.max(this.camShakeMag,t),this.camShakeDuration=Math.max(e,.01),this.camShakeTime=Math.max(this.camShakeTime,e))}_bindPhysicsEvents(){this.physics.onEvent=(t,e)=>{if(t==="jump")this.sound.playJump(),this.particles.burst(this.physics.pos,14,16777215,7);else if(t==="surf_catch"){this.sound.playSurfCatch(e.chain),this.particles.burst(this.physics.pos,22,3729663,11);const i=e.chain>1?`SURF CHAIN x${e.chain}!`:"CLEAN SURF CATCH!";this.hud.pushToast(`${i} +${e.points}`,"cyan")}else if(t==="surf_launch")this.particles.burst(this.physics.pos,18,6484735,10);else if(t==="ring"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,32,16764736,14),this._triggerCameraShake(.13,.18);const i=this.rider.triggerRingTrick();this.hud.pushToast(`${i}! +${e.points}`,"gold")}else if(t==="rail_start")this.sound.playRailLock(e.type),this._triggerCameraShake(.11,.14),this.particles.burst(this.physics.pos,16,e.type==="log"?14264179:16760379,9);else if(t==="rail_end")this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,e.type==="log"?14264179:16760379,10),this.hud.pushToast(`${e.label}! +${e.points.toLocaleString()}`,"gold");else if(t==="rail_pop_bonus")if(e.tier==="perfect"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,34,5111736,15);const i=this.rider.triggerRingTrick();this.hud.pushToast(`★ PERFECT POP · ${i}! +${e.points.toLocaleString()}`,"mint")}else this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,3729663,11),this.hud.pushToast(`GOOD POP! +${e.points.toLocaleString()}`,"cyan");else if(t==="trail_gate"){this.sound.playTrailGate(e.streak),this.particles.burst(this.physics.pos,16,5111736,9);const i=e.streak>=3?`TRAIL STREAK x${e.streak}!`:`ON TRAIL x${e.streak}`;this.hud.pushToast(`${i} +${e.points}`,"mint")}else if(t==="stage_transition")if(this.sound.playTrickBanked(2),e.zone==="surf"){const i=e.surfTheme==="LAVA RIFT"?"🔥":e.surfTheme==="NEON VOID"?"⚡":e.surfTheme==="AURORA ABYSS"?"🌌":e.surfTheme==="SKY BRIDGE"?"🌉":e.surfTheme==="CRYSTAL CANYON"?"💎":e.surfTheme==="STORM ABYSS"?"⛈️":e.surfTheme==="GOLDEN SPIRAL"?"🌀":e.surfTheme==="ZERO-G RINGS"?"🪐":"☁️",n=e.surfTheme==="LAVA RIFT"?16734751:e.surfTheme==="NEON VOID"?16732120:e.surfTheme==="AURORA ABYSS"?5111736:3729663;this.particles.burst(this.physics.pos,36,n,15),this.hud.pushToast(`${i} STAGE ${e.stageNum} · ${e.surfTheme||"PURE SURF"}! +${e.bonus}`,e.surfTheme==="LAVA RIFT"?"coral":e.surfTheme==="AURORA ABYSS"?"mint":"cyan")}else{const i=e.downhillTheme||"DOWNHILL",n=i==="TERRAIN PARK"?"🏂":i==="BOULDER RUN"?"🪨":i==="POWDER BOWL"?"🏔️":i==="CHUTE SLALOM"?"❄️":i==="HALFPIPE CANYON"?"🛹":i==="RAIL YARD"?"🛠️":i==="GLACIER MOGULS"?"🧊":i==="MEGA AIRLINE"?"🚀":i==="BIRCH RUN"?"🍂":i==="NIGHT SLALOM"?"🌙":"🌲";this.particles.burst(this.physics.pos,36,16760379,15),this.hud.pushToast(`${n} STAGE ${e.stageNum} · ${i}! +${e.bonus}`,"gold")}else if(t==="zone_level_up")this.sound.playTrickBanked(1.8),this.particles.burst(this.physics.pos,26,16760379,13),this.hud.pushToast(`⚡ ZONE LV.${e.level} · PACE UP! +${e.bonus}`,"gold");else if(t==="trick_pop")this.sound.playTrickPop();else if(t==="trick_banked"){this.sound.playTrickBanked(e.multiplier),this.particles.burst(this.physics.pos,24,5111736,10),this._triggerCameraDip(.46);const i=e.labels.slice(0,2).join(" + ");this.hud.pushToast(`${i||"STYLISH LANDING"} +${e.points.toLocaleString()}`,"mint")}else t==="land_soft"?(this.particles.burst(this.physics.pos,14,15661311,7),this._triggerCameraDip(.28)):t==="crash"&&(this.sound.playCrash(),this.particles.burst(this.physics.pos,48,16777215,16),this.hud.pushToast(e.reason,"coral"),this._exitPointerLock(),setTimeout(()=>{this.physics.crashed&&this.gameState==="playing"&&(this.gameState="crashed",this.touch.setPlaying(!1),this.hud.showCrashSummary(this.physics))},680))}}_bindInputs(){window.addEventListener("keydown",t=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||(t.code==="Space"&&this.gameState==="playing"&&(this.jumpQueued=!0),t.code==="KeyR"&&(this.gameState==="playing"||this.gameState==="crashed"||this.gameState==="paused")&&this.startRun(),(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="playing"?(t.code==="KeyP"||!this.pointerLocked)&&this.pauseGame():(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="paused"&&this.resumeGame(),t.code==="KeyH"&&this.gameState==="playing"&&this.hud.toggleControlsHint()),this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("mousemove",t=>{this.gameState==="playing"&&!this.touch.isMobile&&(this.pointerLocked||this.mouseButtons.has(0))&&(this.mouseDeltaX+=t.movementX||0)}),this.canvas.addEventListener("mousedown",t=>{this.touch.isMobile||(this.mouseButtons.add(t.button),this.gameState==="playing"&&!this.pointerLocked&&t.button===0&&this._requestPointerLock())}),window.addEventListener("mouseup",t=>{this.mouseButtons.delete(t.button)}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.hud.setPointerLocked(this.pointerLocked)})}_bindUI(){const t=o=>{this.selectedRider=o,this.hud.setSelectedRider(o),this.rider.setRiderType(o),this.physics.setProfile(o)},e=o=>{var c;ge[o]&&(this.selectedMap=o,this._applyMapTheme(ge[o]),this.hud.setSelectedMap(o),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((c=ge[this.selectedMap])==null?void 0:c.mode)==="staged"&&this._updateStageLighting(1,!0))};document.querySelectorAll(".map-card").forEach(o=>{o.addEventListener("click",()=>e(o.dataset.map))}),this._bindAdvancedChunkSelector(),document.getElementById("btn-rider-snowboard").addEventListener("click",()=>t("snowboard")),document.getElementById("btn-rider-skier").addEventListener("click",()=>t("skier")),document.getElementById("btn-play").addEventListener("click",()=>{this.sound.init(),this.startRun(!0)});const i=document.getElementById("btn-graphics-toggle");i&&i.addEventListener("click",()=>{const o=this.graphicsMode==="enhanced"?"classic":"enhanced";this.setGraphicsMode(o,!0)}),document.getElementById("btn-sound-toggle").addEventListener("click",()=>{this.sound.init();const o=!this.sound.enabled;this.sound.setEnabled(o),this.hud.setSoundButton(o)}),document.getElementById("btn-resume").addEventListener("click",()=>this.resumeGame()),document.getElementById("btn-pause-restart").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-pause-menu").addEventListener("click",()=>this.returnToMenu()),document.getElementById("btn-retry").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-crash-menu").addEventListener("click",()=>this.returnToMenu());const n=document.getElementById("btn-mode-toggle");n&&(this._syncModeButton(this.touch.isMobile),n.addEventListener("click",()=>{this.touch.setMobileMode(!this.touch.isMobile)}));const r=document.getElementById("btn-mobile-pause");r&&r.addEventListener("click",()=>this.pauseGame());const a=document.getElementById("btn-mobile-restart");a&&a.addEventListener("click",()=>this.startRun(!1))}_bindAdvancedChunkSelector(){const t=document.getElementById("btn-advanced-toggle"),e=document.getElementById("advanced-chunk-panel"),i=document.getElementById("btn-chunk-all"),n=document.getElementById("adv-downhill-grid"),r=document.getElementById("adv-surf-grid"),a=document.getElementById("gauntlet-mode-badge");if(!t||!e||!i||!n||!r)return;t.addEventListener("click",()=>{const l=e.classList.toggle("hidden")===!1;t.classList.toggle("active",l)});const o=l=>{var h;if(this.course.setChunkLock(l),i.classList.toggle("active",!l),e.querySelectorAll(".chunk-pill[data-kind]").forEach(d=>{const u=l&&d.dataset.kind===l.kind&&Number(d.dataset.idx)===l.themeIdx;d.classList.toggle("active",!!u)}),a)if(!l)a.textContent="STAGE RUN · ALL CHUNKS";else{const u=(l.kind==="downhill"?je.downhill:je.surf)[l.themeIdx];a.textContent=`TEST · ${u?u.name:"CHUNK"}`}this.terrain.reset(),this.course.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((h=ge[this.selectedMap])==null?void 0:h.mode)==="staged"&&this._updateStageLighting(1,!0)},c=(l,h)=>{const d=document.createElement("button");return d.type="button",d.className=`chunk-pill ${l}`,d.dataset.kind=l,d.dataset.idx=String(h.idx),d.title=h.desc||h.name,d.textContent=`${h.icon} ${h.name}`,d.addEventListener("click",()=>o({kind:l,themeIdx:h.idx})),d};n.innerHTML="";for(const l of je.downhill)n.appendChild(c("downhill",l));r.innerHTML="";for(const l of je.surf)r.appendChild(c("surf",l));i.addEventListener("click",()=>o(null))}_syncModeButton(t){const e=document.getElementById("btn-mode-toggle");e&&(e.textContent=t?"📱 TOUCH MODE":"⌨️ DESKTOP MODE")}_applyMobilePerformanceTuning(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.5:2,n=Math.min(window.devicePixelRatio||1,i);this.renderer&&this.renderer.setPixelRatio(n),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,e)),this.bloomPass&&this.bloomPass.setSize(t,e)}_requestPointerLock(){if(!this.touch.isMobile)try{if(this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}catch{}}_exitPointerLock(){try{document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock()}catch{}}startRun(t=!1){var r,a,o;this.sound.init(),this.keys.clear(),this.mouseDeltaX=0,this.jumpQueued=!1,this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.camPos.set(this.physics.pos.x,this.physics.pos.y+4.8,this.physics.pos.z+11.5),this.camLookAt.set(this.physics.pos.x,this.physics.pos.y+.5,this.physics.pos.z-22),this.camRoll=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((r=ge[this.selectedMap])==null?void 0:r.mode)==="staged"&&this._updateStageLighting(1,!0),this.gameState="playing",this.touch.resetStick(),this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.hud.setSelectedMap(this.selectedMap),this.hud.setSelectedRider(this.selectedRider);const e=ge[this.selectedMap].name,i=this.course.chunkLock,n=i?(i.kind==="downhill"?(a=je.downhill[i.themeIdx])==null?void 0:a.name:(o=je.surf[i.themeIdx])==null?void 0:o.name)||"TEST CHUNK":null;this.hud.pushToast(n?`TEST · ${n}`:this.touch.isMobile?`${e} · HOLD & SLIDE!`:`${e} · DROP IN!`,n?"gold":"cyan"),t&&!this.touch.isMobile&&this._requestPointerLock()}pauseGame(){this.gameState="paused",this.touch.setPlaying(!1),this._exitPointerLock(),this.hud.showScreen("paused")}resumeGame(){this.gameState="playing",this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.touch.isMobile||this._requestPointerLock()}returnToMenu(){var t;this._exitPointerLock(),this.gameState="menu",this.touch.setPlaying(!1),this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((t=ge[this.selectedMap])==null?void 0:t.mode)==="staged"&&this._updateStageLighting(1,!0),this.hud.showScreen("menu")}_readInput(){const t=this.touch.stickTouchId!==null,e=this.touch.axisX,i=this.touch.axisY,n=this.touch.consumeJump(),r={left:this.keys.has("KeyA")||t&&e<-.2,right:this.keys.has("KeyD")||t&&e>.2,forward:this.keys.has("KeyW")||this.keys.has("ArrowUp")||t&&i>.35,back:this.keys.has("KeyS")||this.keys.has("ArrowDown")||t&&i<-.35,turnLeft:this.keys.has("ArrowLeft")||this.keys.has("KeyQ"),turnRight:this.keys.has("ArrowRight")||this.keys.has("KeyE"),jump:this.keys.has("Space")||this.touch.popHeld,jumpPressed:this.jumpQueued||n,grab:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyF")||this.mouseButtons.has(2)||this.touch.grabHeld,mouseDeltaX:this.mouseDeltaX,mouseDrag:this.mouseButtons.has(0),pointerLocked:this.pointerLocked,touchActive:t,touchX:e,touchY:i,isMobile:this.touch.isMobile};return this.mouseDeltaX=0,this.jumpQueued=!1,r}_updateCamera(t){if(this.gameState==="menu"){this.menuOrbitAngle+=t*.22;const g=this.physics.pos,p=Math.sin(this.menuOrbitAngle)*7.5,x=Math.cos(this.menuOrbitAngle)*7.5+3.5;this.camera.position.set(g.x+p,g.y+3.4,g.z+x),this.camera.lookAt(g.x,g.y+.4,g.z-14),this.camera.fov+=(60-this.camera.fov)*Math.min(1,t*4),this.camera.updateProjectionMatrix();return}const e=this.physics.pos,i=this.physics.speed,n=Math.atan2(-this.physics.vel.x,-this.physics.vel.z);let r=this.physics.yaw;if(this.physics.state==="AIRBORNE"){const g=Math.atan2(Math.sin(this.physics.yaw),Math.cos(this.physics.yaw));r=Math.abs(this.physics.trickSpinAccum)>1.5?n:g*.9+n*.1}else this.physics.state==="GRINDING"?r=this.physics.railYaw*.85+n*.15:this.physics.state==="SURFING"?r=this.physics.yaw*.92+n*.08:r=this.physics.yaw*.78+n*.22;const a=9.2+Math.min(3.8,i*.045)-(this.physics.state==="GRINDING"?.6:0),o=this.physics.state==="GRINDING"?3.35:3.8+(this.physics.state==="SURFING"?.5:0),c=new N(e.x+Math.sin(r)*a,e.y+o,e.z+Math.cos(r)*a),l=this.terrain.getHeight(c.x,c.z)+1.8;c.y<l&&(c.y=l);const h=1-Math.exp(-10.5*t);this.camPos.lerp(c,h);const d=new N(e.x-Math.sin(r)*22,e.y-1.6,e.z-Math.cos(r)*22),u=1-Math.exp(-13.5*t);if(this.camLookAt.lerp(d,u),this.camera.position.copy(this.camPos),this.graphicsMode==="enhanced"){const p=-140*this.camImpactDip-15*this.camImpactVel;if(this.camImpactVel+=p*t,this.camImpactDip+=this.camImpactVel*t,this.camera.position.y-=Math.max(-.22,Math.min(.42,this.camImpactDip)),this.camShakeTime>0){this.camShakeTime=Math.max(0,this.camShakeTime-t),this.camShakePhase+=t*58;const x=this.camShakeTime/this.camShakeDuration,M=this.camShakeMag*x;this.camera.position.x+=Math.sin(this.camShakePhase*1.13)*M,this.camera.position.y+=Math.cos(this.camShakePhase*1.47)*M*.72,this.camShakeTime===0&&(this.camShakeMag=0)}}this.camera.lookAt(this.camLookAt);const f=this.physics.state==="GRINDING"?0:this.physics.state==="SURFING"?this.physics.surfFaceSide*.095:-this.physics.carveLean*.045;this.camRoll+=(f-this.camRoll)*Math.min(1,t*7),this.camera.rotation.z+=this.camRoll;const _=(this.camera.aspect<.85?82:64)+Math.min(20,Math.max(0,(i-18)*.42));this.camera.fov+=(_-this.camera.fov)*Math.min(1,t*6),this.camera.updateProjectionMatrix()}_updateEnvironment(t){const e=this.physics.pos,i=t*.001;this.skyDome.position.copy(e),this.skyMat&&(this.skyMat.uniforms.uTime.value=i),this.auroraMesh&&this.auroraMesh.visible&&(this.auroraMesh.position.set(e.x,e.y+115,e.z-290),this.auroraMat.uniforms.uTime.value=i),this.sunLight.position.set(e.x+65,e.y+85,e.z+35),this.sunLight.target.position.set(e.x,e.y-10,e.z-35),this.sunLight.target.updateMatrixWorld()}_loop(t){requestAnimationFrame(i=>this._loop(i));const e=Math.min(.05,(t-this.lastTime)/1e3);if(this.lastTime=t,this.gameState==="playing"){const i=this._readInput();this.accumulator+=e;const n=Math.max(1,Math.floor(this.accumulator/this.fixedDt)),r=i.mouseDeltaX/n;let a=0;for(;this.accumulator>=this.fixedDt;){const d={...i,mouseDeltaX:r,jumpPressed:a===0&&i.jumpPressed};this.physics.step(this.fixedDt,d),this.accumulator-=this.fixedDt,a++}this.course.update(this.physics.pos.z,e),this.terrain.update(this.physics.pos.z);const o=this.course.getWeatherAtZ(this.physics.pos.z);this.particles.setWeather(o);const c=this._updateStageLighting(e,!1)||1,l=ge[this.selectedMap].sky.fogDensity*c,h=o==="medium"?l*1.48:o==="light"?l*1.15:l*.85;this.scene.fog.density+=(h-this.scene.fog.density)*Math.min(1,e*.8),this.rider.update(this.physics,e),this.particles.update(this.physics,e),this.hud.update(this.physics,i,this.course.getCurrentStageInfo(this.physics.pos.z)),this.sound.updateContinuous(this.physics,!0)}else this.sound.updateContinuous(this.physics,!1),this.gameState==="menu"&&(this.rider.update(this.physics,e),this.particles.update(this.physics,e));this._updateCamera(e),this._updateEnvironment(t),!this.touch.isMobile&&this.graphicsMode==="enhanced"&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}const xl=()=>new Om;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",xl):xl();
