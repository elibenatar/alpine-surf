(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ta="170",nc=0,Ka=1,sc=2,hl=1,ul=2,pi=3,Ui=0,Ae=1,Pe=2,xi=0,Ji=1,Jn=2,$a=3,Ja=4,rc=5,Zi=100,ac=101,oc=102,lc=103,cc=104,hc=200,uc=201,dc=202,fc=203,kr=204,Or=205,pc=206,mc=207,gc=208,_c=209,vc=210,xc=211,Mc=212,Sc=213,yc=214,Fr=0,zr=1,Br=2,Tn=3,Gr=4,Hr=5,Vr=6,Wr=7,dl=0,bc=1,Tc=2,Ii=0,fl=1,pl=2,ml=3,wa=4,wc=5,gl=6,_l=7,vl=300,wn=301,En=302,Xr=303,Yr=304,Ys=306,ki=1e3,gi=1001,qr=1002,$e=1003,Ec=1004,os=1005,si=1006,Js=1007,$i=1008,yi=1009,xl=1010,Ml=1011,jn=1012,Ea=1013,ji=1014,_i=1015,Mi=1016,Aa=1017,Ra=1018,An=1020,Sl=35902,yl=1021,bl=1022,Ke=1023,Tl=1024,wl=1025,yn=1026,Rn=1027,El=1028,Ca=1029,Al=1030,Pa=1031,La=1033,Us=33776,ks=33777,Os=33778,Fs=33779,Zr=35840,Kr=35841,$r=35842,Jr=35843,jr=36196,Qr=37492,ta=37496,ea=37808,ia=37809,na=37810,sa=37811,ra=37812,aa=37813,oa=37814,la=37815,ca=37816,ha=37817,ua=37818,da=37819,fa=37820,pa=37821,zs=36492,ma=36494,ga=36495,Rl=36283,_a=36284,va=36285,xa=36286,Ac=3200,Rc=3201,Cl=0,Cc=1,mi="",Ce="srgb",In="srgb-linear",qs="linear",ne="srgb",sn=7680,ja=519,Pc=512,Lc=513,Dc=514,Pl=515,Ic=516,Nc=517,Uc=518,kc=519,Qa=35044,to="300 es",vi=2e3,Hs=2001;class Nn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],js=Math.PI/180,Ma=180/Math.PI;function es(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Te[r&255]+Te[r>>8&255]+Te[r>>16&255]+Te[r>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]).toLowerCase()}function Ee(r,t,e){return Math.max(t,Math.min(e,r))}function Oc(r,t){return(r%t+t)%t}function Qs(r,t,e){return(1-e)*r+e*t}function Bn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ne(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,i,n,s,a,o,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],_=n[0],g=n[3],p=n[6],x=n[1],M=n[4],v=n[7],w=n[2],b=n[5],T=n[8];return s[0]=a*_+o*x+l*w,s[3]=a*g+o*M+l*b,s[6]=a*p+o*v+l*T,s[1]=c*_+h*x+d*w,s[4]=c*g+h*M+d*b,s[7]=c*p+h*v+d*T,s[2]=u*_+f*x+m*w,s[5]=u*g+f*M+m*b,s[8]=u*p+f*v+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*s-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(tr.makeScale(t,e)),this}rotate(t){return this.premultiply(tr.makeRotation(-t)),this}translate(t,e){return this.premultiply(tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const tr=new zt;function Ll(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Vs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fc(){const r=Vs("canvas");return r.style.display="block",r}const eo={};function Yn(r){r in eo||(eo[r]=!0,console.warn(r))}function zc(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Bc(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gc(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:In,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(r.r=bn(r.r),r.g=bn(r.g),r.b=bn(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mi?qs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Si(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function bn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const io=[.64,.33,.3,.6,.15,.06],no=[.2126,.7152,.0722],so=[.3127,.329],ro=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ao=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[In]:{primaries:io,whitePoint:so,transfer:qs,toXYZ:ro,fromXYZ:ao,luminanceCoefficients:no,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:io,whitePoint:so,transfer:ne,toXYZ:ro,fromXYZ:ao,luminanceCoefficients:no,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let rn;class Hc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rn===void 0&&(rn=Vs("canvas")),rn.width=t.width,rn.height=t.height;const i=rn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Si(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Si(e[i]/255)*255):e[i]=Si(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vc=0;class Dl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(er(n[a].image)):s.push(er(n[a]))}else s=er(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function er(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Hc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wc=0;class Le extends Nn{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,i=gi,n=gi,s=si,a=$i,o=Ke,l=yi,c=Le.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=es(),this.name="",this.source=new Dl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=vl;Le.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,n=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,w=(p+1)/2,b=(h+u)/4,T=(d+_)/4,R=(m+g)/4;return M>v&&M>w?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=b/i,s=T/i):v>w?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=b/n,s=R/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=T/s,n=R/s),this.set(i,n,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xc extends Nn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Le(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Dl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Je extends Xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Il extends Le{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yc extends Le{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==m){let g=1-o;const p=l*u+c*f+h*m+d*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const w=Math.sqrt(M),b=Math.atan2(w,p*x);g=Math.sin(g*b)/w,o=Math.sin(o*b)/w}const v=o*x;if(l=l*g+u*v,c=c*g+f*v,h=h*g+m*v,d=d*g+_*v,g===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),f=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ir.copy(this).projectOnVector(t),this.sub(ir)}reflect(t){return this.sub(ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ir=new N,oo=new tn;class is{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,We):We.fromBufferAttribute(s,a),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ls.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ls.copy(i.boundingBox)),ls.applyMatrix4(t.matrixWorld),this.union(ls)}const n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gn),cs.subVectors(this.max,Gn),an.subVectors(t.a,Gn),on.subVectors(t.b,Gn),ln.subVectors(t.c,Gn),Ai.subVectors(on,an),Ri.subVectors(ln,on),zi.subVectors(an,ln);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-zi.z,zi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,zi.z,0,-zi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-zi.y,zi.x,0];return!nr(e,an,on,ln,cs)||(e=[1,0,0,0,1,0,0,0,1],!nr(e,an,on,ln,cs))?!1:(hs.crossVectors(Ai,Ri),e=[hs.x,hs.y,hs.z],nr(e,an,on,ln,cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const oi=[new N,new N,new N,new N,new N,new N,new N,new N],We=new N,ls=new is,an=new N,on=new N,ln=new N,Ai=new N,Ri=new N,zi=new N,Gn=new N,cs=new N,hs=new N,Bi=new N;function nr(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Bi.fromArray(r,s);const o=n.x*Math.abs(Bi.x)+n.y*Math.abs(Bi.y)+n.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const qc=new is,Hn=new N,sr=new N;class ns{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):qc.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hn.subVectors(t,this.center);const e=Hn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Hn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hn.copy(t.center).add(sr)),this.expandByPoint(Hn.copy(t.center).sub(sr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new N,rr=new N,us=new N,Ci=new N,ar=new N,ds=new N,or=new N;class Da{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){rr.copy(t).add(e).multiplyScalar(.5),us.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(rr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(us),o=Ci.dot(this.direction),l=-Ci.dot(us),c=Ci.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(rr).addScaledVector(us,u),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);const i=li.dot(this.direction),n=li.dot(li)-i*i,s=t.radius*t.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,n,s){ar.subVectors(e,t),ds.subVectors(i,t),or.crossVectors(ar,ds);let a=this.direction.dot(or),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);const l=o*this.direction.dot(ds.crossVectors(Ci,ds));if(l<0)return null;const c=o*this.direction.dot(ar.cross(Ci));if(c<0||l+c>a)return null;const h=-o*Ci.dot(or);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,n,s,a,o,l,c,h,d,u,f,m,_,g){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,d,u,f,m,_,g)}set(t,e,i,n,s,a,o,l,c,h,d,u,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/cn.setFromMatrixColumn(t,0).length(),s=1/cn.setFromMatrixColumn(t,1).length(),a=1/cn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zc,t,Kc)}lookAt(t,e,i){const n=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Pi.crossVectors(i,Oe),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Pi.crossVectors(i,Oe)),Pi.normalize(),fs.crossVectors(Oe,Pi),n[0]=Pi.x,n[4]=fs.x,n[8]=Oe.x,n[1]=Pi.y,n[5]=fs.y,n[9]=Oe.y,n[2]=Pi.z,n[6]=fs.z,n[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],M=i[7],v=i[11],w=i[15],b=n[0],T=n[4],R=n[8],S=n[12],y=n[1],A=n[5],L=n[9],P=n[13],I=n[2],k=n[6],O=n[10],W=n[14],G=n[3],tt=n[7],nt=n[11],q=n[15];return s[0]=a*b+o*y+l*I+c*G,s[4]=a*T+o*A+l*k+c*tt,s[8]=a*R+o*L+l*O+c*nt,s[12]=a*S+o*P+l*W+c*q,s[1]=h*b+d*y+u*I+f*G,s[5]=h*T+d*A+u*k+f*tt,s[9]=h*R+d*L+u*O+f*nt,s[13]=h*S+d*P+u*W+f*q,s[2]=m*b+_*y+g*I+p*G,s[6]=m*T+_*A+g*k+p*tt,s[10]=m*R+_*L+g*O+p*nt,s[14]=m*S+_*P+g*W+p*q,s[3]=x*b+M*y+v*I+w*G,s[7]=x*T+M*A+v*k+w*tt,s[11]=x*R+M*L+v*O+w*nt,s[15]=x*S+M*P+v*W+w*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*f-i*l*f)+_*(+e*l*f-e*c*u+s*a*u-n*a*f+n*c*h-s*l*h)+g*(+e*c*d-e*o*f-s*a*d+i*a*f+s*o*h-i*c*h)+p*(-n*o*h-e*l*d+e*o*u+n*a*d-i*a*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=d*g*c-_*u*c+_*l*f-o*g*f-d*l*p+o*u*p,M=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,v=h*_*c-m*d*c+m*o*f-a*_*f-h*o*p+a*d*p,w=m*d*l-h*_*l-m*o*u+a*_*u+h*o*g-a*d*g,b=e*x+i*M+n*v+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=x*T,t[1]=(_*u*s-d*g*s-_*n*f+i*g*f+d*n*p-i*u*p)*T,t[2]=(o*g*s-_*l*s+_*n*c-i*g*c-o*n*p+i*l*p)*T,t[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*f-i*l*f)*T,t[4]=M*T,t[5]=(h*g*s-m*u*s+m*n*f-e*g*f-h*n*p+e*u*p)*T,t[6]=(m*l*s-a*g*s-m*n*c+e*g*c+a*n*p-e*l*p)*T,t[7]=(a*u*s-h*l*s+h*n*c-e*u*c-a*n*f+e*l*f)*T,t[8]=v*T,t[9]=(m*d*s-h*_*s-m*i*f+e*_*f+h*i*p-e*d*p)*T,t[10]=(a*_*s-m*o*s+m*i*c-e*_*c-a*i*p+e*o*p)*T,t[11]=(h*o*s-a*d*s-h*i*c+e*d*c+a*i*f-e*o*f)*T,t[12]=w*T,t[13]=(h*_*n-m*d*n+m*i*u-e*_*u-h*i*g+e*d*g)*T,t[14]=(m*o*n-a*_*n-m*i*l+e*_*l+a*i*g-e*o*g)*T,t[15]=(a*d*n-h*o*n+h*i*l-e*d*l-a*i*u+e*o*u)*T,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,m=s*d,_=a*h,g=a*d,p=o*d,x=l*c,M=l*h,v=l*d,w=i.x,b=i.y,T=i.z;return n[0]=(1-(_+p))*w,n[1]=(f+v)*w,n[2]=(m-M)*w,n[3]=0,n[4]=(f-v)*b,n[5]=(1-(u+p))*b,n[6]=(g+x)*b,n[7]=0,n[8]=(m+M)*T,n[9]=(g-x)*T,n[10]=(1-(u+_))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=cn.set(n[0],n[1],n[2]).length();const a=cn.set(n[4],n[5],n[6]).length(),o=cn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Xe.copy(this);const c=1/s,h=1/a,d=1/o;return Xe.elements[0]*=c,Xe.elements[1]*=c,Xe.elements[2]*=c,Xe.elements[4]*=h,Xe.elements[5]*=h,Xe.elements[6]*=h,Xe.elements[8]*=d,Xe.elements[9]*=d,Xe.elements[10]*=d,e.setFromRotationMatrix(Xe),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=vi){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,m;if(o===vi)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Hs)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=vi){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(a-s),u=(e+t)*c,f=(i+n)*h;let m,_;if(o===vi)m=(a+s)*d,_=-2*d;else if(o===Hs)m=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cn=new N,Xe=new oe,Zc=new N(0,0,0),Kc=new N(1,1,1),Pi=new N,fs=new N,Oe=new N,lo=new oe,co=new tn;class ri{constructor(t=0,e=0,i=0,n=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return co.setFromEuler(this),this.setFromQuaternion(co,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $c=0;const ho=new N,hn=new tn,ci=new oe,ps=new N,Vn=new N,Jc=new N,jc=new tn,uo=new N(1,0,0),fo=new N(0,1,0),po=new N(0,0,1),mo={type:"added"},Qc={type:"removed"},un={type:"childadded",child:null},lr={type:"childremoved",child:null};class xe extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new N,e=new ri,i=new tn,n=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hn.setFromAxisAngle(t,e),this.quaternion.multiply(hn),this}rotateOnWorldAxis(t,e){return hn.setFromAxisAngle(t,e),this.quaternion.premultiply(hn),this}rotateX(t){return this.rotateOnAxis(uo,t)}rotateY(t){return this.rotateOnAxis(fo,t)}rotateZ(t){return this.rotateOnAxis(po,t)}translateOnAxis(t,e){return ho.copy(t).applyQuaternion(this.quaternion),this.position.add(ho.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uo,t)}translateY(t){return this.translateOnAxis(fo,t)}translateZ(t){return this.translateOnAxis(po,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ps.copy(t):ps.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Vn,ps,this.up):ci.lookAt(ps,Vn,this.up),this.quaternion.setFromRotationMatrix(ci),n&&(ci.extractRotation(n.matrixWorld),hn.setFromRotationMatrix(ci),this.quaternion.premultiply(hn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mo),un.child=t,this.dispatchEvent(un),un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qc),lr.child=t,this.dispatchEvent(lr),lr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mo),un.child=t,this.dispatchEvent(un),un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,t,Jc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,jc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}xe.DEFAULT_UP=new N(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ye=new N,hi=new N,cr=new N,ui=new N,dn=new N,fn=new N,go=new N,hr=new N,ur=new N,dr=new N,fr=new de,pr=new de,mr=new de;class qe{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ye.subVectors(t,e),n.cross(Ye);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ye.subVectors(n,e),hi.subVectors(i,e),cr.subVectors(t,e);const a=Ye.dot(Ye),o=Ye.dot(hi),l=Ye.dot(cr),c=hi.dot(hi),h=hi.dot(cr),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(t,e),pr.fromBufferAttribute(t,i),mr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(fr,s.x),a.addScaledVector(pr,s.y),a.addScaledVector(mr,s.z),a}static isFrontFacing(t,e,i,n){return Ye.subVectors(i,e),hi.subVectors(t,e),Ye.cross(hi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Ye.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return qe.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let a,o;dn.subVectors(n,i),fn.subVectors(s,i),hr.subVectors(t,i);const l=dn.dot(hr),c=fn.dot(hr);if(l<=0&&c<=0)return e.copy(i);ur.subVectors(t,n);const h=dn.dot(ur),d=fn.dot(ur);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(dn,a);dr.subVectors(t,s);const f=dn.dot(dr),m=fn.dot(dr);if(m>=0&&f<=m)return e.copy(s);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(fn,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return go.subVectors(s,n),o=(d-h)/(d-h+(f-m)),e.copy(n).addScaledVector(go,o);const p=1/(g+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(dn,a).addScaledVector(fn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ms={h:0,s:0,l:0};function gr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class pt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Oc(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=gr(a,s,t+1/3),this.g=gr(a,s,t),this.b=gr(a,s,t-1/3)}return Kt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ce){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const i=Ul[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Kt.fromWorkingColorSpace(we.copy(this),t),Math.round(Ee(we.r*255,0,255))*65536+Math.round(Ee(we.g*255,0,255))*256+Math.round(Ee(we.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(we.copy(this),e);const i=we.r,n=we.g,s=we.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Ce){Kt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,i=we.g,n=we.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ms);const i=Qs(Li.h,ms.h,e),n=Qs(Li.s,ms.s,e),s=Qs(Li.l,ms.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new pt;pt.NAMES=Ul;let th=0;class en extends Nn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=es(),this.name="",this.blending=Ji,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kr,this.blendDst=Or,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Tn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sn,this.stencilZFail=sn,this.stencilZPass=sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kr&&(i.blendSrc=this.blendSrc),this.blendDst!==Or&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ja&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qn extends en{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new N,gs=new yt;class ge{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qa,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gs.fromBufferAttribute(this,e),gs.applyMatrix3(t),this.setXY(e,gs.x,gs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qa&&(t.usage=this.usage),t}}class kl extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ol extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class $t extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}}let eh=0;const Be=new oe,_r=new xe,pn=new N,Fe=new is,Wn=new is,be=new N;class ae extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ll(t)?Ol:kl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,i){return Be.makeTranslation(t,e,i),this.applyMatrix4(Be),this}scale(t,e,i){return Be.makeScale(t,e,i),this.applyMatrix4(Be),this}lookAt(t){return _r.lookAt(t),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pn).negate(),this.translate(pn.x,pn.y,pn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Fe.setFromBufferAttribute(s),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Wn.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Fe.min,Wn.min),Fe.expandByPoint(be),be.addVectors(Fe.max,Wn.max),Fe.expandByPoint(be)):(Fe.expandByPoint(Wn.min),Fe.expandByPoint(Wn.max))}Fe.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)be.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(be));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)be.fromBufferAttribute(o,c),l&&(pn.fromBufferAttribute(t,c),be.add(pn)),n=Math.max(n,i.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new N,l[R]=new N;const c=new N,h=new N,d=new N,u=new yt,f=new yt,m=new yt,_=new N,g=new N;function p(R,S,y){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,y),u.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,y),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(A),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),o[R].add(_),o[S].add(_),o[y].add(_),l[R].add(g),l[S].add(g),l[y].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,S=x.length;R<S;++R){const y=x[R],A=y.start,L=y.count;for(let P=A,I=A+L;P<I;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new N,v=new N,w=new N,b=new N;function T(R){w.fromBufferAttribute(n,R),b.copy(w);const S=o[R];M.copy(S),M.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(b,S);const A=v.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,S=x.length;R<S;++R){const y=x[R],A=y.start,L=y.count;for(let P=A,I=A+L;P<I;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new ge(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _o=new oe,Gi=new Da,_s=new ns,vo=new N,vs=new N,xs=new N,Ms=new N,vr=new N,Ss=new N,xo=new N,ys=new N;class it extends xe{constructor(t=new ae,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){Ss.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(vr.fromBufferAttribute(d,t),a?Ss.addScaledVector(vr,h):Ss.addScaledVector(vr.sub(e),h))}e.add(Ss)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere),_s.applyMatrix4(s),Gi.copy(t.ray).recast(t.near),!(_s.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(_s,vo)===null||Gi.origin.distanceToSquared(vo)>(t.far-t.near)**2))&&(_o.copy(s).invert(),Gi.copy(t.ray).applyMatrix4(_o),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,w=M;v<w;v+=3){const b=o.getX(v),T=o.getX(v+1),R=o.getX(v+2);n=bs(this,p,t,i,c,h,d,b,T,R),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);n=bs(this,a,t,i,c,h,d,x,M,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,w=M;v<w;v+=3){const b=v,T=v+1,R=v+2;n=bs(this,p,t,i,c,h,d,b,T,R),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=g,M=g+1,v=g+2;n=bs(this,a,t,i,c,h,d,x,M,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function ih(r,t,e,i,n,s,a,o){let l;if(t.side===Ae?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Ui,o),l===null)return null;ys.copy(o),ys.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(ys);return c<e.near||c>e.far?null:{distance:c,point:ys.clone(),object:r}}function bs(r,t,e,i,n,s,a,o,l,c){r.getVertexPosition(o,vs),r.getVertexPosition(l,xs),r.getVertexPosition(c,Ms);const h=ih(r,t,e,i,vs,xs,Ms,xo);if(h){const d=new N;qe.getBarycoord(xo,vs,xs,Ms,d),n&&(h.uv=qe.getInterpolatedAttribute(n,o,l,c,d,new yt)),s&&(h.uv1=qe.getInterpolatedAttribute(s,o,l,c,d,new yt)),a&&(h.normal=qe.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new N,materialIndex:0};qe.getNormal(vs,xs,Ms,u.normal),h.face=u,h.barycoord=d}return h}class Gt extends ae{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,s,0),m("z","y","x",1,-1,i,e,-t,a,s,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function m(_,g,p,x,M,v,w,b,T,R,S){const y=v/T,A=w/R,L=v/2,P=w/2,I=b/2,k=T+1,O=R+1;let W=0,G=0;const tt=new N;for(let nt=0;nt<O;nt++){const q=nt*A-P;for(let mt=0;mt<k;mt++){const Nt=mt*y-L;tt[_]=Nt*x,tt[g]=q*M,tt[p]=I,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[g]=0,tt[p]=b>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(mt/T),d.push(1-nt/R),W+=1}}for(let nt=0;nt<R;nt++)for(let q=0;q<T;q++){const mt=u+q+k*nt,Nt=u+q+k*(nt+1),Z=u+(q+1)+k*(nt+1),et=u+(q+1)+k*nt;l.push(mt,Nt,et),l.push(Nt,Z,et),G+=6}o.addGroup(f,G,S),f+=G,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cn(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Re(r){const t={};for(let e=0;e<r.length;e++){const i=Cn(r[e]);for(const n in i)t[n]=i[n]}return t}function nh(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Fl(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const ts={clone:Cn,merge:Re};var sh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends en{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sh,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cn(t.uniforms),this.uniformsGroups=nh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class zl extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new N,Mo=new yt,So=new yt;class Ge extends zl{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Mo,So),e.subVectors(So,Mo)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mn=-90,gn=1;class ah extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ge(mn,gn,t,e);n.layers=this.layers,this.add(n);const s=new Ge(mn,gn,t,e);s.layers=this.layers,this.add(s);const a=new Ge(mn,gn,t,e);a.layers=this.layers,this.add(a);const o=new Ge(mn,gn,t,e);o.layers=this.layers,this.add(o);const l=new Ge(mn,gn,t,e);l.layers=this.layers,this.add(l);const c=new Ge(mn,gn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Bl extends Le{constructor(t,e,i,n,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:wn,super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class oh extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Bl(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gt(5,5,5),s=new ve({name:"CubemapFromEquirect",uniforms:Cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ae,blending:xi});s.uniforms.tEquirect.value=e;const a=new it(n,s),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=si),new ah(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}}const xr=new N,lh=new N,ch=new zt;class Yi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=xr.subVectors(i,e).cross(lh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(xr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ch.getNormalMatrix(t),n=this.coplanarPoint(xr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new ns,Ts=new N;class Ia{constructor(t=new Yi,e=new Yi,i=new Yi,n=new Yi,s=new Yi,a=new Yi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi){const i=this.planes,n=t.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],m=n[9],_=n[10],g=n[11],p=n[12],x=n[13],M=n[14],v=n[15];if(i[0].setComponents(l-s,u-c,g-f,v-p).normalize(),i[1].setComponents(l+s,u+c,g+f,v+p).normalize(),i[2].setComponents(l+a,u+h,g+m,v+x).normalize(),i[3].setComponents(l-a,u-h,g-m,v-x).normalize(),i[4].setComponents(l-o,u-d,g-_,v-M).normalize(),e===vi)i[5].setComponents(l+o,u+d,g+_,v+M).normalize();else if(e===Hs)i[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ts.x=n.normal.x>0?t.max.x:t.min.x,Ts.y=n.normal.y>0?t.max.y:t.min.y,Ts.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gl(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function hh(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}class Un extends ae{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const x=p*u-a;for(let M=0;M<c;M++){const v=M*d-s;m.push(v,-x,0),_.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const M=x+c*p,v=x+c*(p+1),w=x+1+c*(p+1),b=x+1+c*p;f.push(M,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}var uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dh=`#ifdef USE_ALPHAHASH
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
#endif`,fh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gh=`#ifdef USE_ALPHATEST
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
#endif`,vh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xh=`#ifdef USE_BATCHING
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
#endif`,Mh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bh=`float G_BlinnPhong_Implicit( ) {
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
#endif`,wh=`#ifdef USE_BUMPMAP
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
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,Uh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kh=`vec3 transformedNormal = objectNormal;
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
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,Kh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$h=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jh=`#ifdef USE_GRADIENTMAP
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
}`,Qh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eu=`varying vec3 vViewPosition;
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
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,su=`ToonMaterial material;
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
material.specularStrength = specularStrength;`,ou=`varying vec3 vViewPosition;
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
#endif`,cu=`struct PhysicalMaterial {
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
}`,hu=`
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mu=`#if defined( USE_POINTS_UV )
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
#endif`,yu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bu=`#ifdef USE_INSTANCING_MORPH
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
#endif`,wu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eu=`#ifdef USE_MORPHTARGETS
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
#endif`,Au=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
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
#endif`,Iu=`#ifdef USE_NORMALMAP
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
#endif`,Uu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ku=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xu=`#ifdef USE_ROUGHNESSMAP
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
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ku=`float getShadowMask() {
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
}`,$u=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qu=`#ifdef USE_SKINNING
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
#endif`,td=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ed=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sd=`#ifdef USE_TRANSMISSION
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ud=`uniform sampler2D t2D;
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
}`,dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,md=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gd=`#include <common>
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
}`,vd=`#define DISTANCE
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
}`,xd=`#define DISTANCE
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
}`,Md=`varying vec3 vWorldDirection;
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
}`,yd=`uniform float scale;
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
}`,bd=`uniform vec3 diffuse;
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
}`,wd=`uniform vec3 diffuse;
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
}`,Ed=`#define LAMBERT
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
}`,Ad=`#define LAMBERT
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
}`,Rd=`#define MATCAP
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
}`,Cd=`#define MATCAP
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
}`,Pd=`#define NORMAL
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
}`,Ld=`#define NORMAL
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
}`,Id=`#define PHONG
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
}`,Ud=`#define STANDARD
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
}`,kd=`#define TOON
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
}`,Od=`#define TOON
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
}`,Fd=`uniform float size;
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
}`,zd=`uniform vec3 diffuse;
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
}`,Bd=`#include <common>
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
}`,Gd=`uniform vec3 color;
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:uh,alphahash_pars_fragment:dh,alphamap_fragment:fh,alphamap_pars_fragment:ph,alphatest_fragment:mh,alphatest_pars_fragment:gh,aomap_fragment:_h,aomap_pars_fragment:vh,batching_pars_vertex:xh,batching_vertex:Mh,begin_vertex:Sh,beginnormal_vertex:yh,bsdfs:bh,iridescence_fragment:Th,bumpmap_pars_fragment:wh,clipping_planes_fragment:Eh,clipping_planes_pars_fragment:Ah,clipping_planes_pars_vertex:Rh,clipping_planes_vertex:Ch,color_fragment:Ph,color_pars_fragment:Lh,color_pars_vertex:Dh,color_vertex:Ih,common:Nh,cube_uv_reflection_fragment:Uh,defaultnormal_vertex:kh,displacementmap_pars_vertex:Oh,displacementmap_vertex:Fh,emissivemap_fragment:zh,emissivemap_pars_fragment:Bh,colorspace_fragment:Gh,colorspace_pars_fragment:Hh,envmap_fragment:Vh,envmap_common_pars_fragment:Wh,envmap_pars_fragment:Xh,envmap_pars_vertex:Yh,envmap_physical_pars_fragment:nu,envmap_vertex:qh,fog_vertex:Zh,fog_pars_vertex:Kh,fog_fragment:$h,fog_pars_fragment:Jh,gradientmap_pars_fragment:jh,lightmap_pars_fragment:Qh,lights_lambert_fragment:tu,lights_lambert_pars_fragment:eu,lights_pars_begin:iu,lights_toon_fragment:su,lights_toon_pars_fragment:ru,lights_phong_fragment:au,lights_phong_pars_fragment:ou,lights_physical_fragment:lu,lights_physical_pars_fragment:cu,lights_fragment_begin:hu,lights_fragment_maps:uu,lights_fragment_end:du,logdepthbuf_fragment:fu,logdepthbuf_pars_fragment:pu,logdepthbuf_pars_vertex:mu,logdepthbuf_vertex:gu,map_fragment:_u,map_pars_fragment:vu,map_particle_fragment:xu,map_particle_pars_fragment:Mu,metalnessmap_fragment:Su,metalnessmap_pars_fragment:yu,morphinstance_vertex:bu,morphcolor_vertex:Tu,morphnormal_vertex:wu,morphtarget_pars_vertex:Eu,morphtarget_vertex:Au,normal_fragment_begin:Ru,normal_fragment_maps:Cu,normal_pars_fragment:Pu,normal_pars_vertex:Lu,normal_vertex:Du,normalmap_pars_fragment:Iu,clearcoat_normal_fragment_begin:Nu,clearcoat_normal_fragment_maps:Uu,clearcoat_pars_fragment:ku,iridescence_pars_fragment:Ou,opaque_fragment:Fu,packing:zu,premultiplied_alpha_fragment:Bu,project_vertex:Gu,dithering_fragment:Hu,dithering_pars_fragment:Vu,roughnessmap_fragment:Wu,roughnessmap_pars_fragment:Xu,shadowmap_pars_fragment:Yu,shadowmap_pars_vertex:qu,shadowmap_vertex:Zu,shadowmask_pars_fragment:Ku,skinbase_vertex:$u,skinning_pars_vertex:Ju,skinning_vertex:ju,skinnormal_vertex:Qu,specularmap_fragment:td,specularmap_pars_fragment:ed,tonemapping_fragment:id,tonemapping_pars_fragment:nd,transmission_fragment:sd,transmission_pars_fragment:rd,uv_pars_fragment:ad,uv_pars_vertex:od,uv_vertex:ld,worldpos_vertex:cd,background_vert:hd,background_frag:ud,backgroundCube_vert:dd,backgroundCube_frag:fd,cube_vert:pd,cube_frag:md,depth_vert:gd,depth_frag:_d,distanceRGBA_vert:vd,distanceRGBA_frag:xd,equirect_vert:Md,equirect_frag:Sd,linedashed_vert:yd,linedashed_frag:bd,meshbasic_vert:Td,meshbasic_frag:wd,meshlambert_vert:Ed,meshlambert_frag:Ad,meshmatcap_vert:Rd,meshmatcap_frag:Cd,meshnormal_vert:Pd,meshnormal_frag:Ld,meshphong_vert:Dd,meshphong_frag:Id,meshphysical_vert:Nd,meshphysical_frag:Ud,meshtoon_vert:kd,meshtoon_frag:Od,points_vert:Fd,points_frag:zd,shadow_vert:Bd,shadow_frag:Gd,sprite_vert:Hd,sprite_frag:Vd},ft={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ni={basic:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Re([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Re([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Re([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Re([ft.points,ft.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Re([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Re([ft.common,ft.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Re([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Re([ft.sprite,ft.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Re([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Re([ft.lights,ft.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};ni.physical={uniforms:Re([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const ws={r:0,b:0,g:0},Vi=new ri,Wd=new oe;function Xd(r,t,e,i,n,s,a){const o=new pt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=m(x);v===null?p(o,l):v&&v.isColor&&(p(v,1),M=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(x,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===Ys)?(h===void 0&&(h=new it(new Gt(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Cn(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Vi.copy(M.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wd.makeRotationFromEuler(Vi)),h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ne,(d!==v||u!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new it(new Un(2,2),new ve({name:"BackgroundMaterial",uniforms:Cn(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(ws,Fl(r)),i.buffers.color.setClear(ws.r,ws.g,ws.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:g}}function Yd(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,a=!1;function o(y,A,L,P,I){let k=!1;const O=d(P,L,A);s!==O&&(s=O,c(s.object)),k=f(y,P,L,I),k&&m(y,P,L,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(y,A,L,P),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function d(y,A,L){const P=L.wireframe===!0;let I=i[y.id];I===void 0&&(I={},i[y.id]=I);let k=I[A.id];k===void 0&&(k={},I[A.id]=k);let O=k[P];return O===void 0&&(O=u(l()),k[P]=O),O}function u(y){const A=[],L=[],P=[];for(let I=0;I<e;I++)A[I]=0,L[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:P,object:y,attributes:{},index:null}}function f(y,A,L,P){const I=s.attributes,k=A.attributes;let O=0;const W=L.getAttributes();for(const G in W)if(W[G].location>=0){const nt=I[G];let q=k[G];if(q===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),nt===void 0||nt.attribute!==q||q&&nt.data!==q.data)return!0;O++}return s.attributesNum!==O||s.index!==P}function m(y,A,L,P){const I={},k=A.attributes;let O=0;const W=L.getAttributes();for(const G in W)if(W[G].location>=0){let nt=k[G];nt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const q={};q.attribute=nt,nt&&nt.data&&(q.data=nt.data),I[G]=q,O++}s.attributes=I,s.attributesNum=O,s.index=P}function _(){const y=s.newAttributes;for(let A=0,L=y.length;A<L;A++)y[A]=0}function g(y){p(y,0)}function p(y,A){const L=s.newAttributes,P=s.enabledAttributes,I=s.attributeDivisors;L[y]=1,P[y]===0&&(r.enableVertexAttribArray(y),P[y]=1),I[y]!==A&&(r.vertexAttribDivisor(y,A),I[y]=A)}function x(){const y=s.newAttributes,A=s.enabledAttributes;for(let L=0,P=A.length;L<P;L++)A[L]!==y[L]&&(r.disableVertexAttribArray(L),A[L]=0)}function M(y,A,L,P,I,k,O){O===!0?r.vertexAttribIPointer(y,A,L,I,k):r.vertexAttribPointer(y,A,L,P,I,k)}function v(y,A,L,P){_();const I=P.attributes,k=L.getAttributes(),O=A.defaultAttributeValues;for(const W in k){const G=k[W];if(G.location>=0){let tt=I[W];if(tt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){const nt=tt.normalized,q=tt.itemSize,mt=t.get(tt);if(mt===void 0)continue;const Nt=mt.buffer,Z=mt.type,et=mt.bytesPerElement,dt=Z===r.INT||Z===r.UNSIGNED_INT||tt.gpuType===Ea;if(tt.isInterleavedBufferAttribute){const ct=tt.data,Dt=ct.stride,Ut=tt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ot=0;Ot<G.locationSize;Ot++)p(G.location+Ot,ct.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<G.locationSize;Ot++)g(G.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,Nt);for(let Ot=0;Ot<G.locationSize;Ot++)M(G.location+Ot,q/G.locationSize,Z,nt,Dt*et,(Ut+q/G.locationSize*Ot)*et,dt)}else{if(tt.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct,tt.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<G.locationSize;ct++)g(G.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Nt);for(let ct=0;ct<G.locationSize;ct++)M(G.location+ct,q/G.locationSize,Z,nt,q*et,q/G.locationSize*ct*et,dt)}}else if(O!==void 0){const nt=O[W];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(G.location,nt);break;case 3:r.vertexAttrib3fv(G.location,nt);break;case 4:r.vertexAttrib4fv(G.location,nt);break;default:r.vertexAttrib1fv(G.location,nt)}}}}x()}function w(){R();for(const y in i){const A=i[y];for(const L in A){const P=A[L];for(const I in P)h(P[I].object),delete P[I];delete A[L]}delete i[y]}}function b(y){if(i[y.id]===void 0)return;const A=i[y.id];for(const L in A){const P=A[L];for(const I in P)h(P[I].object),delete P[I];delete A[L]}delete i[y.id]}function T(y){for(const A in i){const L=i[A];if(L[y.id]===void 0)continue;const P=L[y.id];for(const I in P)h(P[I].object),delete P[I];delete L[y.id]}}function R(){S(),a=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function qd(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];e.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zd(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==Ke&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==yi&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_i&&!R)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:w,maxSamples:b}}function Kd(r){const t=this;let e=null,i=0,n=!1,s=!1;const a=new Yi,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!n||m===null||m.length===0||s&&!g)s?h(null):c();else{const x=s?0:i,M=x*4;let v=p.clippingState||null;l.value=v,v=h(m,u,M,f);for(let w=0;w!==M;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(d[M]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function $d(r){let t=new WeakMap;function e(a,o){return o===Xr?a.mapping=wn:o===Yr&&(a.mapping=En),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Xr||o===Yr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new oh(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Na extends zl{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Sn=4,yo=[.125,.215,.35,.446,.526,.582],Ki=20,Mr=new Na,bo=new pt;let Sr=null,yr=0,br=0,Tr=!1;const qi=(1+Math.sqrt(5))/2,_n=1/qi,To=[new N(-qi,_n,0),new N(qi,_n,0),new N(-_n,0,qi),new N(_n,0,qi),new N(0,qi,-_n),new N(0,qi,_n),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Sa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Sr=this._renderer.getRenderTarget(),yr=this._renderer.getActiveCubeFace(),br=this._renderer.getActiveMipmapLevel(),Tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ao(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sr,yr,br),this._renderer.xr.enabled=Tr,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wn||t.mapping===En?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sr=this._renderer.getRenderTarget(),yr=this._renderer.getActiveCubeFace(),br=this._renderer.getActiveMipmapLevel(),Tr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Mi,format:Ke,colorSpace:In,depthBuffer:!1},n=wo(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wo(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jd(s)),this._blurMaterial=jd(s,t,e)}return n}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,Mr)}_sceneToCubeUV(t,e,i,n){const o=new Ge(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(bo),h.toneMapping=Ii,h.autoClear=!1;const f=new Qn({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),m=new it(new Gt,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(bo),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Es(n,x*M,p>2?M:0,M,M),h.setRenderTarget(n),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===wn||t.mapping===En;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ao()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eo());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Es(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Mr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=To[(n-s-1)%To.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new it(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):Ki;g>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ki}`);const p=[];let x=0;for(let T=0;T<Ki;++T){const R=T/_,S=Math.exp(-R*R/2);p.push(S),T===0?x+=S:T<g&&(x+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const v=this._sizeLods[n],w=3*v*(n>M-Sn?n-M+Sn:0),b=4*(this._cubeSize-v);Es(e,w,b,3*v,2*v),l.setRenderTarget(e),l.render(d,Mr)}}function Jd(r){const t=[],e=[],i=[];let n=r;const s=r-Sn+1+yo.length;for(let a=0;a<s;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>r-Sn?l=yo[a-r+Sn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,R=b>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];x.set(S,_*m*b),M.set(u,g*m*b);const y=[b,b,b,b,b,b];v.set(y,p*m*b)}const w=new ae;w.setAttribute("position",new ge(x,_)),w.setAttribute("uv",new ge(M,g)),w.setAttribute("faceIndex",new ge(v,p)),t.push(w),n>Sn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wo(r,t,e){const i=new Je(r,t,e);return i.texture.mapping=Ys,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Es(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function jd(r,t,e){const i=new Float32Array(Ki),n=new N(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ua(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Eo(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ua(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ao(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ua(){return`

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
	`}function Qd(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Xr||l===Yr,h=l===wn||l===En;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Sa(r)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Sa(r)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function tf(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Yn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ef(r,t,e,i){const n={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",a),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const m in u)t.update(u[m],r.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],r.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const w=x[M+0],b=x[M+1],T=x[M+2];u.push(w,b,b,T,T,w)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const w=M+0,b=M+1,T=M+2;u.push(w,b,b,T,T,w)}}else return;const g=new(Ll(u)?Ol:kl)(u,1);g.version=_;const p=s.get(d);p&&t.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function nf(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(i,f,s,u*a),e.update(f,i,1)}function c(u,f,m){m!==0&&(r.drawElementsInstanced(i,f,s,u*a,m),e.update(f,i,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*_[x];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sf(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function rf(r,t,e){const i=new WeakMap,n=new de;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let w=o.attributes.position.count*v,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*b*4*d),R=new Il(T,w,b,d);R.type=_i,R.needsUpdate=!0;const S=v*4;for(let A=0;A<d;A++){const L=p[A],P=x[A],I=M[A],k=w*b*4*A;for(let O=0;O<L.count;O++){const W=O*S;m===!0&&(n.fromBufferAttribute(L,O),T[k+W+0]=n.x,T[k+W+1]=n.y,T[k+W+2]=n.z,T[k+W+3]=0),_===!0&&(n.fromBufferAttribute(P,O),T[k+W+4]=n.x,T[k+W+5]=n.y,T[k+W+6]=n.z,T[k+W+7]=0),g===!0&&(n.fromBufferAttribute(I,O),T[k+W+8]=n.x,T[k+W+9]=n.y,T[k+W+10]=n.z,T[k+W+11]=I.itemSize===4?n.w:1)}}u={count:d,texture:R,size:new yt(w,b)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function af(r,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class Hl extends Le{constructor(t,e,i,n,s,a,o,l,c,h=yn){if(h!==yn&&h!==Rn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===yn&&(i=ji),i===void 0&&h===Rn&&(i=An),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Vl=new Le,Ro=new Hl(1,1),Wl=new Il,Xl=new Yc,Yl=new Bl,Co=[],Po=[],Lo=new Float32Array(16),Do=new Float32Array(9),Io=new Float32Array(4);function kn(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=Co[n];if(s===void 0&&(s=new Float32Array(n),Co[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Me(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Se(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Zs(r,t){let e=Po[t];e===void 0&&(e=new Int32Array(t),Po[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function of(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function lf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2fv(this.addr,t),Se(e,t)}}function cf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;r.uniform3fv(this.addr,t),Se(e,t)}}function hf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4fv(this.addr,t),Se(e,t)}}function uf(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Io.set(i),r.uniformMatrix2fv(this.addr,!1,Io),Se(e,i)}}function df(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Do.set(i),r.uniformMatrix3fv(this.addr,!1,Do),Se(e,i)}}function ff(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Lo.set(i),r.uniformMatrix4fv(this.addr,!1,Lo),Se(e,i)}}function pf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function mf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2iv(this.addr,t),Se(e,t)}}function gf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3iv(this.addr,t),Se(e,t)}}function _f(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4iv(this.addr,t),Se(e,t)}}function vf(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function xf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2uiv(this.addr,t),Se(e,t)}}function Mf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3uiv(this.addr,t),Se(e,t)}}function Sf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4uiv(this.addr,t),Se(e,t)}}function yf(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Ro.compareFunction=Pl,s=Ro):s=Vl,e.setTexture2D(t||s,n)}function bf(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Xl,n)}function Tf(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Yl,n)}function wf(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Wl,n)}function Ef(r){switch(r){case 5126:return of;case 35664:return lf;case 35665:return cf;case 35666:return hf;case 35674:return uf;case 35675:return df;case 35676:return ff;case 5124:case 35670:return pf;case 35667:case 35671:return mf;case 35668:case 35672:return gf;case 35669:case 35673:return _f;case 5125:return vf;case 36294:return xf;case 36295:return Mf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return yf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return Tf;case 36289:case 36303:case 36311:case 36292:return wf}}function Af(r,t){r.uniform1fv(this.addr,t)}function Rf(r,t){const e=kn(t,this.size,2);r.uniform2fv(this.addr,e)}function Cf(r,t){const e=kn(t,this.size,3);r.uniform3fv(this.addr,e)}function Pf(r,t){const e=kn(t,this.size,4);r.uniform4fv(this.addr,e)}function Lf(r,t){const e=kn(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Df(r,t){const e=kn(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function If(r,t){const e=kn(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Nf(r,t){r.uniform1iv(this.addr,t)}function Uf(r,t){r.uniform2iv(this.addr,t)}function kf(r,t){r.uniform3iv(this.addr,t)}function Of(r,t){r.uniform4iv(this.addr,t)}function Ff(r,t){r.uniform1uiv(this.addr,t)}function zf(r,t){r.uniform2uiv(this.addr,t)}function Bf(r,t){r.uniform3uiv(this.addr,t)}function Gf(r,t){r.uniform4uiv(this.addr,t)}function Hf(r,t,e){const i=this.cache,n=t.length,s=Zs(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),Se(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Vl,s[a])}function Vf(r,t,e){const i=this.cache,n=t.length,s=Zs(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),Se(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Xl,s[a])}function Wf(r,t,e){const i=this.cache,n=t.length,s=Zs(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),Se(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Yl,s[a])}function Xf(r,t,e){const i=this.cache,n=t.length,s=Zs(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),Se(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Wl,s[a])}function Yf(r){switch(r){case 5126:return Af;case 35664:return Rf;case 35665:return Cf;case 35666:return Pf;case 35674:return Lf;case 35675:return Df;case 35676:return If;case 5124:case 35670:return Nf;case 35667:case 35671:return Uf;case 35668:case 35672:return kf;case 35669:case 35673:return Of;case 5125:return Ff;case 36294:return zf;case 36295:return Bf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Vf;case 35680:case 36300:case 36308:case 36293:return Wf;case 36289:case 36303:case 36311:case 36292:return Xf}}class qf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ef(e.type)}}class Zf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yf(e.type)}}class Kf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const wr=/(\w+)(\])?(\[|\.)?/g;function No(r,t){r.seq.push(t),r.map[t.id]=t}function $f(r,t,e){const i=r.name,n=i.length;for(wr.lastIndex=0;;){const s=wr.exec(i),a=wr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){No(e,c===void 0?new qf(o,r,t):new Zf(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Kf(o),No(e,d)),e=d}}}class Bs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);$f(s,a,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Uo(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const Jf=37297;let jf=0;function Qf(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const ko=new zt;function tp(r){Kt._getMatrix(ko,Kt.workingColorSpace,r);const t=`mat3( ${ko.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case qs:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Oo(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Qf(r.getShaderSource(t),a)}else return n}function ep(r,t){const e=tp(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ip(r,t){let e;switch(t){case fl:e="Linear";break;case pl:e="Reinhard";break;case ml:e="Cineon";break;case wa:e="ACESFilmic";break;case gl:e="AgX";break;case _l:e="Neutral";break;case wc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const As=new N;function np(){Kt.getLuminanceCoefficients(As);const r=As.x.toFixed(4),t=As.y.toFixed(4),e=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sp(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qn).join(`
`)}function rp(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ap(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function qn(r){return r!==""}function Fo(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zo(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const op=/^[ \t]*#include +<([\w\d./]+)>/gm;function ya(r){return r.replace(op,cp)}const lp=new Map;function cp(r,t){let e=Bt[t];if(e===void 0){const i=lp.get(t);if(i!==void 0)e=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ya(e)}const hp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bo(r){return r.replace(hp,up)}function up(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Go(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dp(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===hl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===ul?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function fp(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case wn:case En:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pp(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case En:t="ENVMAP_MODE_REFRACTION";break}return t}function mp(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case dl:t="ENVMAP_BLENDING_MULTIPLY";break;case bc:t="ENVMAP_BLENDING_MIX";break;case Tc:t="ENVMAP_BLENDING_ADD";break}return t}function gp(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _p(r,t,e,i){const n=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=dp(e),c=fp(e),h=pp(e),d=mp(e),u=gp(e),f=sp(e),m=rp(s),_=n.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qn).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qn).join(`
`),p.length>0&&(p+=`
`)):(g=[Go(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qn).join(`
`),p=[Go(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?ip("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,ep("linearToOutputTexel",e.outputColorSpace),np(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qn).join(`
`)),a=ya(a),a=Fo(a,e),a=zo(a,e),o=ya(o),o=Fo(o,e),o=zo(o,e),a=Bo(a),o=Bo(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===to?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===to?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+a,v=x+p+o,w=Uo(n,n.VERTEX_SHADER,M),b=Uo(n,n.FRAGMENT_SHADER,v);n.attachShader(_,w),n.attachShader(_,b),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function T(A){if(r.debug.checkShaderErrors){const L=n.getProgramInfoLog(_).trim(),P=n.getShaderInfoLog(w).trim(),I=n.getShaderInfoLog(b).trim();let k=!0,O=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,_,w,b);else{const W=Oo(n,w,"vertex"),G=Oo(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+W+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||I==="")&&(O=!1);O&&(A.diagnostics={runnable:k,programLog:L,vertexShader:{log:P,prefix:g},fragmentShader:{log:I,prefix:p}})}n.deleteShader(w),n.deleteShader(b),R=new Bs(n,_),S=ap(n,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(_,Jf)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=b,this}let vp=0;class xp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Mp(t),e.set(t,i)),i}}class Mp{constructor(t){this.id=vp++,this.code=t,this.usedTimes=0}}function Sp(r,t,e,i,n,s,a){const o=new Nl,l=new xp,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,A,L,P){const I=L.fog,k=P.geometry,O=S.isMeshStandardMaterial?L.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),G=W&&W.mapping===Ys?W.image.height:null,tt=m[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,q=nt!==void 0?nt.length:0;let mt=0;k.morphAttributes.position!==void 0&&(mt=1),k.morphAttributes.normal!==void 0&&(mt=2),k.morphAttributes.color!==void 0&&(mt=3);let Nt,Z,et,dt;if(tt){const Xt=ni[tt];Nt=Xt.vertexShader,Z=Xt.fragmentShader}else Nt=S.vertexShader,Z=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),dt=l.getFragmentShaderID(S);const ct=r.getRenderTarget(),Dt=r.state.buffers.depth.getReversed(),Ut=P.isInstancedMesh===!0,Ot=P.isBatchedMesh===!0,se=!!S.map,Wt=!!S.matcap,ue=!!W,F=!!S.aoMap,ye=!!S.lightMap,Ht=!!S.bumpMap,Vt=!!S.normalMap,It=!!S.displacementMap,ie=!!S.emissiveMap,Pt=!!S.metalnessMap,D=!!S.roughnessMap,E=S.anisotropy>0,V=S.clearcoat>0,J=S.dispersion>0,Q=S.iridescence>0,K=S.sheen>0,bt=S.transmission>0,gt=E&&!!S.anisotropyMap,xt=V&&!!S.clearcoatMap,qt=V&&!!S.clearcoatNormalMap,st=V&&!!S.clearcoatRoughnessMap,Mt=Q&&!!S.iridescenceMap,ut=Q&&!!S.iridescenceThicknessMap,ht=K&&!!S.sheenColorMap,ot=K&&!!S.sheenRoughnessMap,St=!!S.specularMap,vt=!!S.specularColorMap,Tt=!!S.specularIntensityMap,U=bt&&!!S.transmissionMap,j=bt&&!!S.thicknessMap,H=!!S.gradientMap,$=!!S.alphaMap,rt=S.alphaTest>0,at=!!S.alphaHash,Lt=!!S.extensions;let Qt=Ii;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Qt=r.toneMapping);const he={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Nt,fragmentShader:Z,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:dt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&P._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&P.instanceColor!==null,instancingMorph:Ut&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:In,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:Wt,envMap:ue,envMapMode:ue&&W.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:ye,bumpMap:Ht,normalMap:Vt,displacementMap:u&&It,emissiveMap:ie,normalMapObjectSpace:Vt&&S.normalMapType===Cc,normalMapTangentSpace:Vt&&S.normalMapType===Cl,metalnessMap:Pt,roughnessMap:D,anisotropy:E,anisotropyMap:gt,clearcoat:V,clearcoatMap:xt,clearcoatNormalMap:qt,clearcoatRoughnessMap:st,dispersion:J,iridescence:Q,iridescenceMap:Mt,iridescenceThicknessMap:ut,sheen:K,sheenColorMap:ht,sheenRoughnessMap:ot,specularMap:St,specularColorMap:vt,specularIntensityMap:Tt,transmission:bt,transmissionMap:U,thicknessMap:j,gradientMap:H,opaque:S.transparent===!1&&S.blending===Ji&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:rt,alphaHash:at,combine:S.combine,mapUv:se&&_(S.map.channel),aoMapUv:F&&_(S.aoMap.channel),lightMapUv:ye&&_(S.lightMap.channel),bumpMapUv:Ht&&_(S.bumpMap.channel),normalMapUv:Vt&&_(S.normalMap.channel),displacementMapUv:It&&_(S.displacementMap.channel),emissiveMapUv:ie&&_(S.emissiveMap.channel),metalnessMapUv:Pt&&_(S.metalnessMap.channel),roughnessMapUv:D&&_(S.roughnessMap.channel),anisotropyMapUv:gt&&_(S.anisotropyMap.channel),clearcoatMapUv:xt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ot&&_(S.sheenRoughnessMap.channel),specularMapUv:St&&_(S.specularMap.channel),specularColorMapUv:vt&&_(S.specularColorMap.channel),specularIntensityMapUv:Tt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:j&&_(S.thicknessMap.channel),alphaMapUv:$&&_(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Vt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(se||$),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:mt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Qt,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:ie&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pe,flipSided:S.side===Ae,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Lt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&S.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const A in S.defines)y.push(A),y.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(r.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=m[S.type];let A;if(y){const L=ni[y];A=ts.clone(L.uniforms)}else A=S.uniforms;return A}function w(S,y){let A;for(let L=0,P=h.length;L<P;L++){const I=h[L];if(I.cacheKey===y){A=I,++A.usedTimes;break}}return A===void 0&&(A=new _p(r,y,S,s),h.push(A)),A}function b(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:R}}function yp(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function bp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ho(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Vo(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d,u,f,m,_,g){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function o(d,u,f,m,_,g){const p=a(d,u,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,m,_,g){const p=a(d,u,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||bp),i.length>1&&i.sort(u||Ho),n.length>1&&n.sort(u||Ho)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function Tp(){let r=new WeakMap;function t(i,n){const s=r.get(i);let a;return s===void 0?(a=new Vo,r.set(i,[a])):n>=s.length?(a=new Vo,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function wp(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new pt};break;case"SpotLight":e={position:new N,direction:new N,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function Ep(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Ap=0;function Rp(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Cp(r){const t=new wp,e=Ep(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const n=new N,s=new oe,a=new oe;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,M=0,v=0,w=0,b=0,T=0;c.sort(Rp);for(let S=0,y=c.length;S<y;S++){const A=c[S],L=A.color,P=A.intensity,I=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*P,d+=L.g*P,u+=L.b*P;else if(A.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(A.sh.coefficients[O],P);T++}else if(A.isDirectionalLight){const O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const W=A.shadow,G=e.get(A);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=A.shadow.matrix,x++}i.directional[f]=O,f++}else if(A.isSpotLight){const O=t.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(L).multiplyScalar(P),O.distance=I,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,i.spot[_]=O;const W=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,W.updateMatrices(A),A.castShadow&&b++),i.spotLightMatrix[_]=W.matrix,A.castShadow){const G=e.get(A);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=k,v++}_++}else if(A.isRectAreaLight){const O=t.get(A);O.color.copy(L).multiplyScalar(P),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=O,g++}else if(A.isPointLight){const O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const W=A.shadow,G=e.get(A);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=A.shadow.matrix,M++}i.point[m]=O,m++}else if(A.isHemisphereLight){const O=t.get(A);O.skyColor.copy(A.color).multiplyScalar(P),O.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[p]=O,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+w-b,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=T,i.version=Ap++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),d++}else if(M.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function Wo(r){const t=new Cp(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Pp(r){let t=new WeakMap;function e(n,s=0){const a=t.get(n);let o;return a===void 0?(o=new Wo(r),t.set(n,[o])):s>=a.length?(o=new Wo(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Lp extends en{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ac,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dp extends en{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ip=`void main() {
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
}`;function Up(r,t,e){let i=new Ia;const n=new yt,s=new yt,a=new de,o=new Lp({depthPacking:Rc}),l=new Dp,c={},h=e.maxTextureSize,d={[Ui]:Ae,[Ae]:Ui,[Pe]:Pe},u=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Ip,fragmentShader:Np}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new ae;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new it(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let p=this.type;this.render=function(b,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const S=r.getRenderTarget(),y=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),L=r.state;L.setBlending(xi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const P=p!==pi&&this.type===pi,I=p===pi&&this.type!==pi;for(let k=0,O=b.length;k<O;k++){const W=b[k],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const tt=G.getFrameExtents();if(n.multiply(tt),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/tt.x),n.x=s.x*tt.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/tt.y),n.y=s.y*tt.y,G.mapSize.y=s.y)),G.map===null||P===!0||I===!0){const q=this.type!==pi?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new Je(n.x,n.y,q),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const nt=G.getViewportCount();for(let q=0;q<nt;q++){const mt=G.getViewport(q);a.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),L.viewport(a),G.updateMatrices(W,q),i=G.getFrustum(),v(T,R,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===pi&&x(G,R),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(S,y,A)};function x(b,T){const R=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Je(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,R,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,R,f,_,null)}function M(b,T,R,S){let y=null;const A=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)y=A;else if(y=R.isPointLight===!0?l:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=y.uuid,P=T.uuid;let I=c[L];I===void 0&&(I={},c[L]=I);let k=I[P];k===void 0&&(k=y.clone(),I[P]=k,T.addEventListener("dispose",w)),y=k}if(y.visible=T.visible,y.wireframe=T.wireframe,S===pi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:d[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=r.properties.get(y);L.light=R}return y}function v(b,T,R,S,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===pi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const P=t.update(b),I=b.material;if(Array.isArray(I)){const k=P.groups;for(let O=0,W=k.length;O<W;O++){const G=k[O],tt=I[G.materialIndex];if(tt&&tt.visible){const nt=M(b,tt,S,y);b.onBeforeShadow(r,b,T,R,P,nt,G),r.renderBufferDirect(R,null,P,nt,b,G),b.onAfterShadow(r,b,T,R,P,nt,G)}}}else if(I.visible){const k=M(b,I,S,y);b.onBeforeShadow(r,b,T,R,P,k,null),r.renderBufferDirect(R,null,P,k,b,null),b.onAfterShadow(r,b,T,R,P,k,null)}}const L=b.children;for(let P=0,I=L.length;P<I;P++)v(L[P],T,R,S,y)}function w(b){b.target.removeEventListener("dispose",w);for(const R in c){const S=c[R],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const kp={[Fr]:zr,[Br]:Vr,[Gr]:Wr,[Tn]:Hr,[zr]:Fr,[Vr]:Br,[Wr]:Gr,[Hr]:Tn};function Op(r,t){function e(){let U=!1;const j=new de;let H=null;const $=new de(0,0,0,0);return{setMask:function(rt){H!==rt&&!U&&(r.colorMask(rt,rt,rt,rt),H=rt)},setLocked:function(rt){U=rt},setClear:function(rt,at,Lt,Qt,he){he===!0&&(rt*=Qt,at*=Qt,Lt*=Qt),j.set(rt,at,Lt,Qt),$.equals(j)===!1&&(r.clearColor(rt,at,Lt,Qt),$.copy(j))},reset:function(){U=!1,H=null,$.set(-1,0,0,0)}}}function i(){let U=!1,j=!1,H=null,$=null,rt=null;return{setReversed:function(at){if(j!==at){const Lt=t.get("EXT_clip_control");j?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const Qt=rt;rt=null,this.setClear(Qt)}j=at},getReversed:function(){return j},setTest:function(at){at?ct(r.DEPTH_TEST):Dt(r.DEPTH_TEST)},setMask:function(at){H!==at&&!U&&(r.depthMask(at),H=at)},setFunc:function(at){if(j&&(at=kp[at]),$!==at){switch(at){case Fr:r.depthFunc(r.NEVER);break;case zr:r.depthFunc(r.ALWAYS);break;case Br:r.depthFunc(r.LESS);break;case Tn:r.depthFunc(r.LEQUAL);break;case Gr:r.depthFunc(r.EQUAL);break;case Hr:r.depthFunc(r.GEQUAL);break;case Vr:r.depthFunc(r.GREATER);break;case Wr:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}$=at}},setLocked:function(at){U=at},setClear:function(at){rt!==at&&(j&&(at=1-at),r.clearDepth(at),rt=at)},reset:function(){U=!1,H=null,$=null,rt=null,j=!1}}}function n(){let U=!1,j=null,H=null,$=null,rt=null,at=null,Lt=null,Qt=null,he=null;return{setTest:function(Xt){U||(Xt?ct(r.STENCIL_TEST):Dt(r.STENCIL_TEST))},setMask:function(Xt){j!==Xt&&!U&&(r.stencilMask(Xt),j=Xt)},setFunc:function(Xt,_e,fe){(H!==Xt||$!==_e||rt!==fe)&&(r.stencilFunc(Xt,_e,fe),H=Xt,$=_e,rt=fe)},setOp:function(Xt,_e,fe){(at!==Xt||Lt!==_e||Qt!==fe)&&(r.stencilOp(Xt,_e,fe),at=Xt,Lt=_e,Qt=fe)},setLocked:function(Xt){U=Xt},setClear:function(Xt){he!==Xt&&(r.clearStencil(Xt),he=Xt)},reset:function(){U=!1,j=null,H=null,$=null,rt=null,at=null,Lt=null,Qt=null,he=null}}}const s=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,w=null,b=null,T=new pt(0,0,0),R=0,S=!1,y=null,A=null,L=null,P=null,I=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,W=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=W>=2);let tt=null,nt={};const q=r.getParameter(r.SCISSOR_BOX),mt=r.getParameter(r.VIEWPORT),Nt=new de().fromArray(q),Z=new de().fromArray(mt);function et(U,j,H,$){const rt=new Uint8Array(4),at=r.createTexture();r.bindTexture(U,at),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Lt=0;Lt<H;Lt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,rt):r.texImage2D(j+Lt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,rt);return at}const dt={};dt[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),dt[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),dt[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(r.DEPTH_TEST),a.setFunc(Tn),Ht(!1),Vt(Ka),ct(r.CULL_FACE),F(xi);function ct(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Dt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Ut(U,j){return d[U]!==j?(r.bindFramebuffer(U,j),d[U]=j,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=j),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=j),!0):!1}function Ot(U,j){let H=f,$=!1;if(U){H=u.get(j),H===void 0&&(H=[],u.set(j,H));const rt=U.textures;if(H.length!==rt.length||H[0]!==r.COLOR_ATTACHMENT0){for(let at=0,Lt=rt.length;at<Lt;at++)H[at]=r.COLOR_ATTACHMENT0+at;H.length=rt.length,$=!0}}else H[0]!==r.BACK&&(H[0]=r.BACK,$=!0);$&&r.drawBuffers(H)}function se(U){return m!==U?(r.useProgram(U),m=U,!0):!1}const Wt={[Zi]:r.FUNC_ADD,[ac]:r.FUNC_SUBTRACT,[oc]:r.FUNC_REVERSE_SUBTRACT};Wt[lc]=r.MIN,Wt[cc]=r.MAX;const ue={[hc]:r.ZERO,[uc]:r.ONE,[dc]:r.SRC_COLOR,[kr]:r.SRC_ALPHA,[vc]:r.SRC_ALPHA_SATURATE,[gc]:r.DST_COLOR,[pc]:r.DST_ALPHA,[fc]:r.ONE_MINUS_SRC_COLOR,[Or]:r.ONE_MINUS_SRC_ALPHA,[_c]:r.ONE_MINUS_DST_COLOR,[mc]:r.ONE_MINUS_DST_ALPHA,[xc]:r.CONSTANT_COLOR,[Mc]:r.ONE_MINUS_CONSTANT_COLOR,[Sc]:r.CONSTANT_ALPHA,[yc]:r.ONE_MINUS_CONSTANT_ALPHA};function F(U,j,H,$,rt,at,Lt,Qt,he,Xt){if(U===xi){_===!0&&(Dt(r.BLEND),_=!1);return}if(_===!1&&(ct(r.BLEND),_=!0),U!==rc){if(U!==g||Xt!==S){if((p!==Zi||v!==Zi)&&(r.blendEquation(r.FUNC_ADD),p=Zi,v=Zi),Xt)switch(U){case Ji:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.ONE,r.ONE);break;case $a:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ja:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ji:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case $a:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ja:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,M=null,w=null,b=null,T.set(0,0,0),R=0,g=U,S=Xt}return}rt=rt||j,at=at||H,Lt=Lt||$,(j!==p||rt!==v)&&(r.blendEquationSeparate(Wt[j],Wt[rt]),p=j,v=rt),(H!==x||$!==M||at!==w||Lt!==b)&&(r.blendFuncSeparate(ue[H],ue[$],ue[at],ue[Lt]),x=H,M=$,w=at,b=Lt),(Qt.equals(T)===!1||he!==R)&&(r.blendColor(Qt.r,Qt.g,Qt.b,he),T.copy(Qt),R=he),g=U,S=!1}function ye(U,j){U.side===Pe?Dt(r.CULL_FACE):ct(r.CULL_FACE);let H=U.side===Ae;j&&(H=!H),Ht(H),U.blending===Ji&&U.transparent===!1?F(xi):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const $=U.stencilWrite;o.setTest($),$&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function Vt(U){U!==nc?(ct(r.CULL_FACE),U!==A&&(U===Ka?r.cullFace(r.BACK):U===sc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Dt(r.CULL_FACE),A=U}function It(U){U!==L&&(O&&r.lineWidth(U),L=U)}function ie(U,j,H){U?(ct(r.POLYGON_OFFSET_FILL),(P!==j||I!==H)&&(r.polygonOffset(j,H),P=j,I=H)):Dt(r.POLYGON_OFFSET_FILL)}function Pt(U){U?ct(r.SCISSOR_TEST):Dt(r.SCISSOR_TEST)}function D(U){U===void 0&&(U=r.TEXTURE0+k-1),tt!==U&&(r.activeTexture(U),tt=U)}function E(U,j,H){H===void 0&&(tt===null?H=r.TEXTURE0+k-1:H=tt);let $=nt[H];$===void 0&&($={type:void 0,texture:void 0},nt[H]=$),($.type!==U||$.texture!==j)&&(tt!==H&&(r.activeTexture(H),tt=H),r.bindTexture(U,j||dt[U]),$.type=U,$.texture=j)}function V(){const U=nt[tt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(U){Nt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Nt.copy(U))}function ot(U){Z.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function St(U,j){let H=c.get(j);H===void 0&&(H=new WeakMap,c.set(j,H));let $=H.get(U);$===void 0&&($=r.getUniformBlockIndex(j,U.name),H.set(U,$))}function vt(U,j){const $=c.get(j).get(U);l.get(j)!==$&&(r.uniformBlockBinding(j,$,U.__bindingPointIndex),l.set(j,$))}function Tt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},tt=null,nt={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,w=null,b=null,T=new pt(0,0,0),R=0,S=!1,y=null,A=null,L=null,P=null,I=null,Nt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ct,disable:Dt,bindFramebuffer:Ut,drawBuffers:Ot,useProgram:se,setBlending:F,setMaterial:ye,setFlipSided:Ht,setCullFace:Vt,setLineWidth:It,setPolygonOffset:ie,setScissorTest:Pt,activeTexture:D,bindTexture:E,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:Mt,texImage3D:ut,updateUBOMapping:St,uniformBlockBinding:vt,texStorage2D:qt,texStorage3D:st,texSubImage2D:K,texSubImage3D:bt,compressedTexSubImage2D:gt,compressedTexSubImage3D:xt,scissor:ht,viewport:ot,reset:Tt}}function Xo(r,t,e,i){const n=Fp(i);switch(e){case yl:return r*t;case Tl:return r*t;case wl:return r*t*2;case El:return r*t/n.components*n.byteLength;case Ca:return r*t/n.components*n.byteLength;case Al:return r*t*2/n.components*n.byteLength;case Pa:return r*t*2/n.components*n.byteLength;case bl:return r*t*3/n.components*n.byteLength;case Ke:return r*t*4/n.components*n.byteLength;case La:return r*t*4/n.components*n.byteLength;case Us:case ks:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Os:case Fs:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Kr:case Jr:return Math.max(r,16)*Math.max(t,8)/4;case Zr:case $r:return Math.max(r,8)*Math.max(t,8)/2;case jr:case Qr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ta:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case na:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case sa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case la:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ca:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case zs:case ma:case ga:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Rl:case _a:return Math.ceil(r/4)*Math.ceil(t/4)*8;case va:case xa:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fp(r){switch(r){case yi:case xl:return{byteLength:1,components:1};case jn:case Ml:case Mi:return{byteLength:2,components:1};case Aa:case Ra:return{byteLength:2,components:4};case ji:case Ea:case _i:return{byteLength:4,components:1};case Sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function zp(r,t,e,i,n,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return f?new OffscreenCanvas(D,E):Vs("canvas")}function _(D,E,V){let J=1;const Q=Pt(D);if((Q.width>V||Q.height>V)&&(J=V/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(J*Q.width),bt=Math.floor(J*Q.height);d===void 0&&(d=m(K,bt));const gt=E?m(K,bt):d;return gt.width=K,gt.height=bt,gt.getContext("2d").drawImage(D,0,0,K,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+bt+")."),gt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(D,E,V,J,Q=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=E;if(E===r.RED&&(V===r.FLOAT&&(K=r.R32F),V===r.HALF_FLOAT&&(K=r.R16F),V===r.UNSIGNED_BYTE&&(K=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.R8UI),V===r.UNSIGNED_SHORT&&(K=r.R16UI),V===r.UNSIGNED_INT&&(K=r.R32UI),V===r.BYTE&&(K=r.R8I),V===r.SHORT&&(K=r.R16I),V===r.INT&&(K=r.R32I)),E===r.RG&&(V===r.FLOAT&&(K=r.RG32F),V===r.HALF_FLOAT&&(K=r.RG16F),V===r.UNSIGNED_BYTE&&(K=r.RG8)),E===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RG8UI),V===r.UNSIGNED_SHORT&&(K=r.RG16UI),V===r.UNSIGNED_INT&&(K=r.RG32UI),V===r.BYTE&&(K=r.RG8I),V===r.SHORT&&(K=r.RG16I),V===r.INT&&(K=r.RG32I)),E===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGB8UI),V===r.UNSIGNED_SHORT&&(K=r.RGB16UI),V===r.UNSIGNED_INT&&(K=r.RGB32UI),V===r.BYTE&&(K=r.RGB8I),V===r.SHORT&&(K=r.RGB16I),V===r.INT&&(K=r.RGB32I)),E===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),V===r.UNSIGNED_INT&&(K=r.RGBA32UI),V===r.BYTE&&(K=r.RGBA8I),V===r.SHORT&&(K=r.RGBA16I),V===r.INT&&(K=r.RGBA32I)),E===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),E===r.RGBA){const bt=Q?qs:Kt.getTransfer(J);V===r.FLOAT&&(K=r.RGBA32F),V===r.HALF_FLOAT&&(K=r.RGBA16F),V===r.UNSIGNED_BYTE&&(K=bt===ne?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(D,E){let V;return D?E===null||E===ji||E===An?V=r.DEPTH24_STENCIL8:E===_i?V=r.DEPTH32F_STENCIL8:E===jn&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===An?V=r.DEPTH_COMPONENT24:E===_i?V=r.DEPTH_COMPONENT32F:E===jn&&(V=r.DEPTH_COMPONENT16),V}function w(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==$e&&D.minFilter!==si?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function b(D){const E=D.target;E.removeEventListener("dispose",b),R(E),E.isVideoTexture&&h.delete(E)}function T(D){const E=D.target;E.removeEventListener("dispose",T),y(E)}function R(D){const E=i.get(D);if(E.__webglInit===void 0)return;const V=D.source,J=u.get(V);if(J){const Q=J[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(D),Object.keys(J).length===0&&u.delete(V)}i.remove(D)}function S(D){const E=i.get(D);r.deleteTexture(E.__webglTexture);const V=D.source,J=u.get(V);delete J[E.__cacheKey],a.memory.textures--}function y(D){const E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let Q=0;Q<E.__webglFramebuffer[J].length;Q++)r.deleteFramebuffer(E.__webglFramebuffer[J][Q]);else r.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)r.deleteFramebuffer(E.__webglFramebuffer[J]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=D.textures;for(let J=0,Q=V.length;J<Q;J++){const K=i.get(V[J]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(D)}let A=0;function L(){A=0}function P(){const D=A;return D>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+n.maxTextures),A+=1,D}function I(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function k(D,E){const V=i.get(D);if(D.isVideoTexture&&It(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){const J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,D,E);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}function O(D,E){const V=i.get(D);if(D.version>0&&V.__version!==D.version){Z(V,D,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)}function W(D,E){const V=i.get(D);if(D.version>0&&V.__version!==D.version){Z(V,D,E);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)}function G(D,E){const V=i.get(D);if(D.version>0&&V.__version!==D.version){et(V,D,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)}const tt={[ki]:r.REPEAT,[gi]:r.CLAMP_TO_EDGE,[qr]:r.MIRRORED_REPEAT},nt={[$e]:r.NEAREST,[Ec]:r.NEAREST_MIPMAP_NEAREST,[os]:r.NEAREST_MIPMAP_LINEAR,[si]:r.LINEAR,[Js]:r.LINEAR_MIPMAP_NEAREST,[$i]:r.LINEAR_MIPMAP_LINEAR},q={[Pc]:r.NEVER,[kc]:r.ALWAYS,[Lc]:r.LESS,[Pl]:r.LEQUAL,[Dc]:r.EQUAL,[Uc]:r.GEQUAL,[Ic]:r.GREATER,[Nc]:r.NOTEQUAL};function mt(D,E){if(E.type===_i&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===si||E.magFilter===Js||E.magFilter===os||E.magFilter===$i||E.minFilter===si||E.minFilter===Js||E.minFilter===os||E.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,tt[E.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,tt[E.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,tt[E.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,nt[E.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,nt[E.minFilter]),E.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$e||E.minFilter!==os&&E.minFilter!==$i||E.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Nt(D,E){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",b));const J=E.source;let Q=u.get(J);Q===void 0&&(Q={},u.set(J,Q));const K=I(E);if(K!==D.__cacheKey){Q[K]===void 0&&(Q[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[K].usedTimes++;const bt=Q[D.__cacheKey];bt!==void 0&&(Q[D.__cacheKey].usedTimes--,bt.usedTimes===0&&S(E)),D.__cacheKey=K,D.__webglTexture=Q[K].texture}return V}function Z(D,E,V){let J=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=r.TEXTURE_3D);const Q=Nt(D,E),K=E.source;e.bindTexture(J,D.__webglTexture,r.TEXTURE0+V);const bt=i.get(K);if(K.version!==bt.__version||Q===!0){e.activeTexture(r.TEXTURE0+V);const gt=Kt.getPrimaries(Kt.workingColorSpace),xt=E.colorSpace===mi?null:Kt.getPrimaries(E.colorSpace),qt=E.colorSpace===mi||gt===xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let st=_(E.image,!1,n.maxTextureSize);st=ie(E,st);const Mt=s.convert(E.format,E.colorSpace),ut=s.convert(E.type);let ht=M(E.internalFormat,Mt,ut,E.colorSpace,E.isVideoTexture);mt(J,E);let ot;const St=E.mipmaps,vt=E.isVideoTexture!==!0,Tt=bt.__version===void 0||Q===!0,U=K.dataReady,j=w(E,st);if(E.isDepthTexture)ht=v(E.format===Rn,E.type),Tt&&(vt?e.texStorage2D(r.TEXTURE_2D,1,ht,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,ht,st.width,st.height,0,Mt,ut,null));else if(E.isDataTexture)if(St.length>0){vt&&Tt&&e.texStorage2D(r.TEXTURE_2D,j,ht,St[0].width,St[0].height);for(let H=0,$=St.length;H<$;H++)ot=St[H],vt?U&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,ot.width,ot.height,Mt,ut,ot.data):e.texImage2D(r.TEXTURE_2D,H,ht,ot.width,ot.height,0,Mt,ut,ot.data);E.generateMipmaps=!1}else vt?(Tt&&e.texStorage2D(r.TEXTURE_2D,j,ht,st.width,st.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st.width,st.height,Mt,ut,st.data)):e.texImage2D(r.TEXTURE_2D,0,ht,st.width,st.height,0,Mt,ut,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){vt&&Tt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,j,ht,St[0].width,St[0].height,st.depth);for(let H=0,$=St.length;H<$;H++)if(ot=St[H],E.format!==Ke)if(Mt!==null)if(vt){if(U)if(E.layerUpdates.size>0){const rt=Xo(ot.width,ot.height,E.format,E.type);for(const at of E.layerUpdates){const Lt=ot.data.subarray(at*rt/ot.data.BYTES_PER_ELEMENT,(at+1)*rt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,at,ot.width,ot.height,1,Mt,Lt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,0,ot.width,ot.height,st.depth,Mt,ot.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,H,ht,ot.width,ot.height,st.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,H,0,0,0,ot.width,ot.height,st.depth,Mt,ut,ot.data):e.texImage3D(r.TEXTURE_2D_ARRAY,H,ht,ot.width,ot.height,st.depth,0,Mt,ut,ot.data)}else{vt&&Tt&&e.texStorage2D(r.TEXTURE_2D,j,ht,St[0].width,St[0].height);for(let H=0,$=St.length;H<$;H++)ot=St[H],E.format!==Ke?Mt!==null?vt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,H,0,0,ot.width,ot.height,Mt,ot.data):e.compressedTexImage2D(r.TEXTURE_2D,H,ht,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?U&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,ot.width,ot.height,Mt,ut,ot.data):e.texImage2D(r.TEXTURE_2D,H,ht,ot.width,ot.height,0,Mt,ut,ot.data)}else if(E.isDataArrayTexture)if(vt){if(Tt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,j,ht,st.width,st.height,st.depth),U)if(E.layerUpdates.size>0){const H=Xo(st.width,st.height,E.format,E.type);for(const $ of E.layerUpdates){const rt=st.data.subarray($*H/st.data.BYTES_PER_ELEMENT,($+1)*H/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,Mt,ut,rt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,ut,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ht,st.width,st.height,st.depth,0,Mt,ut,st.data);else if(E.isData3DTexture)vt?(Tt&&e.texStorage3D(r.TEXTURE_3D,j,ht,st.width,st.height,st.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,ut,st.data)):e.texImage3D(r.TEXTURE_3D,0,ht,st.width,st.height,st.depth,0,Mt,ut,st.data);else if(E.isFramebufferTexture){if(Tt)if(vt)e.texStorage2D(r.TEXTURE_2D,j,ht,st.width,st.height);else{let H=st.width,$=st.height;for(let rt=0;rt<j;rt++)e.texImage2D(r.TEXTURE_2D,rt,ht,H,$,0,Mt,ut,null),H>>=1,$>>=1}}else if(St.length>0){if(vt&&Tt){const H=Pt(St[0]);e.texStorage2D(r.TEXTURE_2D,j,ht,H.width,H.height)}for(let H=0,$=St.length;H<$;H++)ot=St[H],vt?U&&e.texSubImage2D(r.TEXTURE_2D,H,0,0,Mt,ut,ot):e.texImage2D(r.TEXTURE_2D,H,ht,Mt,ut,ot);E.generateMipmaps=!1}else if(vt){if(Tt){const H=Pt(st);e.texStorage2D(r.TEXTURE_2D,j,ht,H.width,H.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,ut,st)}else e.texImage2D(r.TEXTURE_2D,0,ht,Mt,ut,st);g(E)&&p(J),bt.__version=K.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function et(D,E,V){if(E.image.length!==6)return;const J=Nt(D,E),Q=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+V);const K=i.get(Q);if(Q.version!==K.__version||J===!0){e.activeTexture(r.TEXTURE0+V);const bt=Kt.getPrimaries(Kt.workingColorSpace),gt=E.colorSpace===mi?null:Kt.getPrimaries(E.colorSpace),xt=E.colorSpace===mi||bt===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const qt=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,Mt=[];for(let $=0;$<6;$++)!qt&&!st?Mt[$]=_(E.image[$],!0,n.maxCubemapSize):Mt[$]=st?E.image[$].image:E.image[$],Mt[$]=ie(E,Mt[$]);const ut=Mt[0],ht=s.convert(E.format,E.colorSpace),ot=s.convert(E.type),St=M(E.internalFormat,ht,ot,E.colorSpace),vt=E.isVideoTexture!==!0,Tt=K.__version===void 0||J===!0,U=Q.dataReady;let j=w(E,ut);mt(r.TEXTURE_CUBE_MAP,E);let H;if(qt){vt&&Tt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,j,St,ut.width,ut.height);for(let $=0;$<6;$++){H=Mt[$].mipmaps;for(let rt=0;rt<H.length;rt++){const at=H[rt];E.format!==Ke?ht!==null?vt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,at.width,at.height,ht,at.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,St,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,at.width,at.height,ht,ot,at.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,St,at.width,at.height,0,ht,ot,at.data)}}}else{if(H=E.mipmaps,vt&&Tt){H.length>0&&j++;const $=Pt(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,j,St,$.width,$.height)}for(let $=0;$<6;$++)if(st){vt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Mt[$].width,Mt[$].height,ht,ot,Mt[$].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,St,Mt[$].width,Mt[$].height,0,ht,ot,Mt[$].data);for(let rt=0;rt<H.length;rt++){const Lt=H[rt].image[$].image;vt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,Lt.width,Lt.height,ht,ot,Lt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,St,Lt.width,Lt.height,0,ht,ot,Lt.data)}}else{vt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ht,ot,Mt[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,St,ht,ot,Mt[$]);for(let rt=0;rt<H.length;rt++){const at=H[rt];vt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,ht,ot,at.image[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,St,ht,ot,at.image[$])}}}g(E)&&p(r.TEXTURE_CUBE_MAP),K.__version=Q.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function dt(D,E,V,J,Q,K){const bt=s.convert(V.format,V.colorSpace),gt=s.convert(V.type),xt=M(V.internalFormat,bt,gt,V.colorSpace),qt=i.get(E),st=i.get(V);if(st.__renderTarget=E,!qt.__hasExternalTextures){const Mt=Math.max(1,E.width>>K),ut=Math.max(1,E.height>>K);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,xt,Mt,ut,E.depth,0,bt,gt,null):e.texImage2D(Q,K,xt,Mt,ut,0,bt,gt,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),Vt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,Q,st.__webglTexture,0,Ht(E)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,Q,st.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(D,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,D),E.depthBuffer){const J=E.depthTexture,Q=J&&J.isDepthTexture?J.type:null,K=v(E.stencilBuffer,Q),bt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=Ht(E);Vt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt,K,E.width,E.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt,K,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,K,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,D)}else{const J=E.textures;for(let Q=0;Q<J.length;Q++){const K=J[Q],bt=s.convert(K.format,K.colorSpace),gt=s.convert(K.type),xt=M(K.internalFormat,bt,gt,K.colorSpace),qt=Ht(E);V&&Vt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,xt,E.width,E.height):Vt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,xt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,xt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Dt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);const Q=J.__webglTexture,K=Ht(E);if(E.depthTexture.format===yn)Vt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(E.depthTexture.format===Rn)Vt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ut(D){const E=i.get(D),V=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const J=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=J}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Dt(E.__webglFramebuffer,D)}else if(V){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=r.createRenderbuffer(),ct(E.__webglDepthbuffer[J],D,!1);else{const Q=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ct(E.__webglDepthbuffer,D,!1);else{const J=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Q)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(D,E,V){const J=i.get(D);E!==void 0&&dt(J.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ut(D)}function se(D){const E=D.texture,V=i.get(D),J=i.get(E);D.addEventListener("dispose",T);const Q=D.textures,K=D.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=E.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)V.__webglFramebuffer[gt][xt]=r.createFramebuffer()}else V.__webglFramebuffer[gt]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)V.__webglFramebuffer[gt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(bt)for(let gt=0,xt=Q.length;gt<xt;gt++){const qt=i.get(Q[gt]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&Vt(D)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<Q.length;gt++){const xt=Q[gt];V.__webglColorRenderbuffer[gt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);const qt=s.convert(xt.format,xt.colorSpace),st=s.convert(xt.type),Mt=M(xt.internalFormat,qt,st,xt.colorSpace,D.isXRRenderTarget===!0),ut=Ht(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,Mt,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),mt(r.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)dt(V.__webglFramebuffer[gt][xt],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,xt);else dt(V.__webglFramebuffer[gt],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let gt=0,xt=Q.length;gt<xt;gt++){const qt=Q[gt],st=i.get(qt);e.bindTexture(r.TEXTURE_2D,st.__webglTexture),mt(r.TEXTURE_2D,qt),dt(V.__webglFramebuffer,D,qt,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,0),g(qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let gt=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(gt,J.__webglTexture),mt(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)dt(V.__webglFramebuffer[xt],D,E,r.COLOR_ATTACHMENT0,gt,xt);else dt(V.__webglFramebuffer,D,E,r.COLOR_ATTACHMENT0,gt,0);g(E)&&p(gt),e.unbindTexture()}D.depthBuffer&&Ut(D)}function Wt(D){const E=D.textures;for(let V=0,J=E.length;V<J;V++){const Q=E[V];if(g(Q)){const K=x(D),bt=i.get(Q).__webglTexture;e.bindTexture(K,bt),p(K),e.unbindTexture()}}}const ue=[],F=[];function ye(D){if(D.samples>0){if(Vt(D)===!1){const E=D.textures,V=D.width,J=D.height;let Q=r.COLOR_BUFFER_BIT;const K=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=i.get(D),gt=E.length>1;if(gt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),gt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);const qt=i.get(E[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qt,0)}r.blitFramebuffer(0,0,V,J,0,0,V,J,Q,r.NEAREST),l===!0&&(ue.length=0,F.length=0,ue.push(r.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ue.push(K),F.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),gt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);const qt=i.get(E[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Ht(D){return Math.min(n.maxSamples,D.samples)}function Vt(D){const E=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function It(D){const E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function ie(D,E){const V=D.colorSpace,J=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==In&&V!==mi&&(Kt.getTransfer(V)===ne?(J!==Ke||Q!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Pt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Ot,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Vt}function Bp(r,t){function e(i,n=mi){let s;const a=Kt.getTransfer(n);if(i===yi)return r.UNSIGNED_BYTE;if(i===Aa)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ra)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Sl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===xl)return r.BYTE;if(i===Ml)return r.SHORT;if(i===jn)return r.UNSIGNED_SHORT;if(i===Ea)return r.INT;if(i===ji)return r.UNSIGNED_INT;if(i===_i)return r.FLOAT;if(i===Mi)return r.HALF_FLOAT;if(i===yl)return r.ALPHA;if(i===bl)return r.RGB;if(i===Ke)return r.RGBA;if(i===Tl)return r.LUMINANCE;if(i===wl)return r.LUMINANCE_ALPHA;if(i===yn)return r.DEPTH_COMPONENT;if(i===Rn)return r.DEPTH_STENCIL;if(i===El)return r.RED;if(i===Ca)return r.RED_INTEGER;if(i===Al)return r.RG;if(i===Pa)return r.RG_INTEGER;if(i===La)return r.RGBA_INTEGER;if(i===Us||i===ks||i===Os||i===Fs)if(a===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Us)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Us)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ks)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zr||i===Kr||i===$r||i===Jr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Zr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$r)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jr||i===Qr||i===ta)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===jr||i===Qr)return a===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ta)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ea||i===ia||i===na||i===sa||i===ra||i===aa||i===oa||i===la||i===ca||i===ha||i===ua||i===da||i===fa||i===pa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ea)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ia)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===na)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ra)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===aa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===la)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ca)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ha)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ua)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===da)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pa)return a===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zs||i===ma||i===ga)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===zs)return a===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ma)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rl||i===_a||i===va||i===xa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===zs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_a)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===An?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}class Gp extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Vp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wp=`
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

}`;class Xp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Le,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ve({vertexShader:Vp,fragmentShader:Wp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yp extends Nn{constructor(t,e){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const _=new Xp,g=e.getContextAttributes();let p=null,x=null;const M=[],v=[],w=new yt;let b=null;const T=new Ge;T.viewport=new de;const R=new Ge;R.viewport=new de;const S=[T,R],y=new Gp;let A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=M[Z];return et===void 0&&(et=new Er,M[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=M[Z];return et===void 0&&(et=new Er,M[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=M[Z];return et===void 0&&(et=new Er,M[Z]=et),et.getHandSpace()};function P(Z){const et=v.indexOf(Z.inputSource);if(et===-1)return;const dt=M[et];dt!==void 0&&(dt.update(Z.inputSource,Z.frame,c||a),dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function I(){n.removeEventListener("select",P),n.removeEventListener("selectstart",P),n.removeEventListener("selectend",P),n.removeEventListener("squeeze",P),n.removeEventListener("squeezestart",P),n.removeEventListener("squeezeend",P),n.removeEventListener("end",I),n.removeEventListener("inputsourceschange",k);for(let Z=0;Z<M.length;Z++){const et=v[Z];et!==null&&(v[Z]=null,M[Z].disconnect(et))}A=null,L=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,x=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",P),n.addEventListener("selectstart",P),n.addEventListener("selectend",P),n.addEventListener("squeeze",P),n.addEventListener("squeezestart",P),n.addEventListener("squeezeend",P),n.addEventListener("end",I),n.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(w),n.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Je(f.framebufferWidth,f.framebufferHeight,{format:Ke,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,dt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Rn:yn,dt=g.stencil?An:ji);const Dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Dt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Je(u.textureWidth,u.textureHeight,{format:Ke,type:yi,depthTexture:new Hl(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Nt.setContext(n),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(Z){for(let et=0;et<Z.removed.length;et++){const dt=Z.removed[et],ct=v.indexOf(dt);ct>=0&&(v[ct]=null,M[ct].disconnect(dt))}for(let et=0;et<Z.added.length;et++){const dt=Z.added[et];let ct=v.indexOf(dt);if(ct===-1){for(let Ut=0;Ut<M.length;Ut++)if(Ut>=v.length){v.push(dt),ct=Ut;break}else if(v[Ut]===null){v[Ut]=dt,ct=Ut;break}if(ct===-1)break}const Dt=M[ct];Dt&&Dt.connect(dt)}}const O=new N,W=new N;function G(Z,et,dt){O.setFromMatrixPosition(et.matrixWorld),W.setFromMatrixPosition(dt.matrixWorld);const ct=O.distanceTo(W),Dt=et.projectionMatrix.elements,Ut=dt.projectionMatrix.elements,Ot=Dt[14]/(Dt[10]-1),se=Dt[14]/(Dt[10]+1),Wt=(Dt[9]+1)/Dt[5],ue=(Dt[9]-1)/Dt[5],F=(Dt[8]-1)/Dt[0],ye=(Ut[8]+1)/Ut[0],Ht=Ot*F,Vt=Ot*ye,It=ct/(-F+ye),ie=It*-F;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ie),Z.translateZ(It),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Pt=Ot+It,D=se+It,E=Ht-ie,V=Vt+(ct-ie),J=Wt*se/D*Pt,Q=ue*se/D*Pt;Z.projectionMatrix.makePerspective(E,V,J,Q,Pt,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function tt(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let et=Z.near,dt=Z.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(dt=_.depthFar)),y.near=R.near=T.near=et,y.far=R.far=T.far=dt,(A!==y.near||L!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,L=y.far),T.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,y.layers.mask=T.layers.mask|R.layers.mask;const ct=Z.parent,Dt=y.cameras;tt(y,ct);for(let Ut=0;Ut<Dt.length;Ut++)tt(Dt[Ut],ct);Dt.length===2?G(y,T,R):y.projectionMatrix.copy(T.projectionMatrix),nt(Z,y,ct)};function nt(Z,et,dt){dt===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ma*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let q=null;function mt(Z,et){if(h=et.getViewerPose(c||a),m=et,h!==null){const dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;dt.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let Ut=0;Ut<dt.length;Ut++){const Ot=dt[Ut];let se=null;if(f!==null)se=f.getViewport(Ot);else{const ue=d.getViewSubImage(u,Ot);se=ue.viewport,Ut===0&&(t.setRenderTargetTextures(x,ue.colorTexture,u.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(x))}let Wt=S[Ut];Wt===void 0&&(Wt=new Ge,Wt.layers.enable(Ut),Wt.viewport=new de,S[Ut]=Wt),Wt.matrix.fromArray(Ot.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ot.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(se.x,se.y,se.width,se.height),Ut===0&&(y.matrix.copy(Wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(Wt)}const Dt=n.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Ut=d.getDepthInformation(dt[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,n.renderState)}}for(let dt=0;dt<M.length;dt++){const ct=v[dt],Dt=M[dt];ct!==null&&Dt!==void 0&&Dt.update(ct,et,c||a)}q&&q(Z,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),m=null}const Nt=new Gl;Nt.setAnimationLoop(mt),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}}const Wi=new ri,qp=new oe;function Zp(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Fl(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ae&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ae&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,Wi.copy(v),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(qp.makeRotationFromEuler(Wi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ae&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Kp(r,t,e,i){let n={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;i.uniformBlockBinding(x,v)}function c(x,M){let v=n[x.id];v===void 0&&(m(x),v=h(x),n[x.id]=v,x.addEventListener("dispose",g));const w=M.program;i.updateUBOMapping(x,w);const b=t.render.frame;s[x.id]!==b&&(u(x),s[x.id]=b)}function h(x){const M=d();x.__bindingPointIndex=M;const v=r.createBuffer(),w=x.__size,b=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,w,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=n[x.id],v=x.uniforms,w=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let b=0,T=v.length;b<T;b++){const R=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,y=R.length;S<y;S++){const A=R[S];if(f(A,b,S,w)===!0){const L=A.__offset,P=Array.isArray(A.value)?A.value:[A.value];let I=0;for(let k=0;k<P.length;k++){const O=P[k],W=_(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,L+I,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,M,v,w){const b=x.value,T=M+"_"+v;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{const R=w[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return w[T]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function m(x){const M=x.uniforms;let v=0;const w=16;for(let T=0,R=M.length;T<R;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,A=S.length;y<A;y++){const L=S[y],P=Array.isArray(L.value)?L.value:[L.value];for(let I=0,k=P.length;I<k;I++){const O=P[I],W=_(O),G=v%w,tt=G%W.boundary,nt=G+tt;v+=tt,nt!==0&&w-nt<W.storage&&(v+=w-nt),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=W.storage}}}const b=v%w;return b>0&&(v+=w-b),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(const x in n)r.deleteBuffer(n[x]);a=[],n={},s={}}return{bind:l,update:c,dispose:p}}class $p{constructor(t={}){const{canvas:e=Fc(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Ii,this.toneMappingExposure=1;const v=this;let w=!1,b=0,T=0,R=null,S=-1,y=null;const A=new de,L=new de;let P=null;const I=new pt(0);let k=0,O=e.width,W=e.height,G=1,tt=null,nt=null;const q=new de(0,0,O,W),mt=new de(0,0,O,W);let Nt=!1;const Z=new Ia;let et=!1,dt=!1;const ct=new oe,Dt=new oe,Ut=new N,Ot=new de,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ue(){return R===null?G:1}let F=i;function ye(C,z){return e.getContext(C,z)}try{const C={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ta}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",rt,!1),e.addEventListener("webglcontextcreationerror",at,!1),F===null){const z="webgl2";if(F=ye(z,C),F===null)throw ye(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ht,Vt,It,ie,Pt,D,E,V,J,Q,K,bt,gt,xt,qt,st,Mt,ut,ht,ot,St,vt,Tt,U;function j(){Ht=new tf(F),Ht.init(),vt=new Bp(F,Ht),Vt=new Zd(F,Ht,t,vt),It=new Op(F,Ht),Vt.reverseDepthBuffer&&u&&It.buffers.depth.setReversed(!0),ie=new sf(F),Pt=new yp,D=new zp(F,Ht,It,Pt,Vt,vt,ie),E=new $d(v),V=new Qd(v),J=new hh(F),Tt=new Yd(F,J),Q=new ef(F,J,ie,Tt),K=new af(F,Q,J,ie),ht=new rf(F,Vt,D),st=new Kd(Pt),bt=new Sp(v,E,V,Ht,Vt,Tt,st),gt=new Zp(v,Pt),xt=new Tp,qt=new Pp(Ht),ut=new Xd(v,E,V,It,K,f,l),Mt=new Up(v,K,Vt),U=new Kp(F,ie,Vt,It),ot=new qd(F,Ht,ie),St=new nf(F,Ht,ie),ie.programs=bt.programs,v.capabilities=Vt,v.extensions=Ht,v.properties=Pt,v.renderLists=xt,v.shadowMap=Mt,v.state=It,v.info=ie}j();const H=new Yp(v,F);this.xr=H,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=Ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(O,W,!1))},this.getSize=function(C){return C.set(O,W)},this.setSize=function(C,z,X=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,W=z,e.width=Math.floor(C*G),e.height=Math.floor(z*G),X===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(O*G,W*G).floor()},this.setDrawingBufferSize=function(C,z,X){O=C,W=z,G=X,e.width=Math.floor(C*X),e.height=Math.floor(z*X),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(q)},this.setViewport=function(C,z,X,Y){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,z,X,Y),It.viewport(A.copy(q).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(mt)},this.setScissor=function(C,z,X,Y){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,z,X,Y),It.scissor(L.copy(mt).multiplyScalar(G).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(C){It.setScissorTest(Nt=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){nt=C},this.getClearColor=function(C){return C.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(C=!0,z=!0,X=!0){let Y=0;if(C){let B=!1;if(R!==null){const lt=R.texture.format;B=lt===La||lt===Pa||lt===Ca}if(B){const lt=R.texture.type,_t=lt===yi||lt===ji||lt===jn||lt===An||lt===Aa||lt===Ra,wt=ut.getClearColor(),Et=ut.getClearAlpha(),kt=wt.r,Ft=wt.g,At=wt.b;_t?(m[0]=kt,m[1]=Ft,m[2]=At,m[3]=Et,F.clearBufferuiv(F.COLOR,0,m)):(_[0]=kt,_[1]=Ft,_[2]=At,_[3]=Et,F.clearBufferiv(F.COLOR,0,_))}else Y|=F.COLOR_BUFFER_BIT}z&&(Y|=F.DEPTH_BUFFER_BIT),X&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",rt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),xt.dispose(),qt.dispose(),Pt.dispose(),E.dispose(),V.dispose(),K.dispose(),Tt.dispose(),U.dispose(),bt.dispose(),H.dispose(),H.removeEventListener("sessionstart",De),H.removeEventListener("sessionend",Ha),Fi.stop()};function $(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=ie.autoReset,z=Mt.enabled,X=Mt.autoUpdate,Y=Mt.needsUpdate,B=Mt.type;j(),ie.autoReset=C,Mt.enabled=z,Mt.autoUpdate=X,Mt.needsUpdate=Y,Mt.type=B}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Lt(C){const z=C.target;z.removeEventListener("dispose",Lt),Qt(z)}function Qt(C){he(C),Pt.remove(C)}function he(C){const z=Pt.get(C).programs;z!==void 0&&(z.forEach(function(X){bt.releaseProgram(X)}),C.isShaderMaterial&&bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,Y,B,lt){z===null&&(z=se);const _t=B.isMesh&&B.matrixWorld.determinant()<0,wt=tc(C,z,X,Y,B);It.setMaterial(Y,_t);let Et=X.index,kt=1;if(Y.wireframe===!0){if(Et=Q.getWireframeAttribute(X),Et===void 0)return;kt=2}const Ft=X.drawRange,At=X.attributes.position;let Jt=Ft.start*kt,re=(Ft.start+Ft.count)*kt;lt!==null&&(Jt=Math.max(Jt,lt.start*kt),re=Math.min(re,(lt.start+lt.count)*kt)),Et!==null?(Jt=Math.max(Jt,0),re=Math.min(re,Et.count)):At!=null&&(Jt=Math.max(Jt,0),re=Math.min(re,At.count));const le=re-Jt;if(le<0||le===1/0)return;Tt.setup(B,Y,wt,X,Et);let Ie,te=ot;if(Et!==null&&(Ie=J.get(Et),te=St,te.setIndex(Ie)),B.isMesh)Y.wireframe===!0?(It.setLineWidth(Y.wireframeLinewidth*ue()),te.setMode(F.LINES)):te.setMode(F.TRIANGLES);else if(B.isLine){let Rt=Y.linewidth;Rt===void 0&&(Rt=1),It.setLineWidth(Rt*ue()),B.isLineSegments?te.setMode(F.LINES):B.isLineLoop?te.setMode(F.LINE_LOOP):te.setMode(F.LINE_STRIP)}else B.isPoints?te.setMode(F.POINTS):B.isSprite&&te.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Rt=B._multiDrawStarts,ai=B._multiDrawCounts,ee=B._multiDrawCount,Ve=Et?J.get(Et).bytesPerElement:1,nn=Pt.get(Y).currentProgram.getUniforms();for(let ke=0;ke<ee;ke++)nn.setValue(F,"_gl_DrawID",ke),te.render(Rt[ke]/Ve,ai[ke])}else if(B.isInstancedMesh)te.renderInstances(Jt,le,B.count);else if(X.isInstancedBufferGeometry){const Rt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ai=Math.min(X.instanceCount,Rt);te.renderInstances(Jt,le,ai)}else te.render(Jt,le)};function Xt(C,z,X){C.transparent===!0&&C.side===Pe&&C.forceSinglePass===!1?(C.side=Ae,C.needsUpdate=!0,as(C,z,X),C.side=Ui,C.needsUpdate=!0,as(C,z,X),C.side=Pe):as(C,z,X)}this.compile=function(C,z,X=null){X===null&&(X=C),p=qt.get(X),p.init(z),M.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),C!==X&&C.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const Y=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const lt=B.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){const wt=lt[_t];Xt(wt,X,B),Y.add(wt)}else Xt(lt,X,B),Y.add(lt)}),M.pop(),p=null,Y},this.compileAsync=function(C,z,X=null){const Y=this.compile(C,z,X);return new Promise(B=>{function lt(){if(Y.forEach(function(_t){Pt.get(_t).currentProgram.isReady()&&Y.delete(_t)}),Y.size===0){B(C);return}setTimeout(lt,10)}Ht.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let _e=null;function fe(C){_e&&_e(C)}function De(){Fi.stop()}function Ha(){Fi.start()}const Fi=new Gl;Fi.setAnimationLoop(fe),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(C){_e=C,H.setAnimationLoop(C),C===null?Fi.stop():Fi.start()},H.addEventListener("sessionstart",De),H.addEventListener("sessionend",Ha),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(z),z=H.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,R),p=qt.get(C,M.length),p.init(z),M.push(p),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),dt=this.localClippingEnabled,et=st.init(this.clippingPlanes,dt),g=xt.get(C,x.length),g.init(),x.push(g),H.enabled===!0&&H.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&$s(lt,z,-1/0,v.sortObjects)}$s(C,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(tt,nt),Wt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Wt&&ut.addToRenderList(g,C),this.info.render.frame++,et===!0&&st.beginShadows();const X=p.state.shadowsArray;Mt.render(X,C,z),et===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,B=g.transmissive;if(p.setupLights(),z.isArrayCamera){const lt=z.cameras;if(B.length>0)for(let _t=0,wt=lt.length;_t<wt;_t++){const Et=lt[_t];Wa(Y,B,C,Et)}Wt&&ut.render(C);for(let _t=0,wt=lt.length;_t<wt;_t++){const Et=lt[_t];Va(g,C,Et,Et.viewport)}}else B.length>0&&Wa(Y,B,C,z),Wt&&ut.render(C),Va(g,C,z);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,z),Tt.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function $s(C,z,X,Y){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){Y&&Ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Dt);const _t=K.update(C),wt=C.material;wt.visible&&g.push(C,_t,wt,X,Ot.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const _t=K.update(C),wt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ot.copy(C.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ot.copy(_t.boundingSphere.center)),Ot.applyMatrix4(C.matrixWorld).applyMatrix4(Dt)),Array.isArray(wt)){const Et=_t.groups;for(let kt=0,Ft=Et.length;kt<Ft;kt++){const At=Et[kt],Jt=wt[At.materialIndex];Jt&&Jt.visible&&g.push(C,_t,Jt,X,Ot.z,At)}}else wt.visible&&g.push(C,_t,wt,X,Ot.z,null)}}const lt=C.children;for(let _t=0,wt=lt.length;_t<wt;_t++)$s(lt[_t],z,X,Y)}function Va(C,z,X,Y){const B=C.opaque,lt=C.transmissive,_t=C.transparent;p.setupLightsView(X),et===!0&&st.setGlobalState(v.clippingPlanes,X),Y&&It.viewport(A.copy(Y)),B.length>0&&rs(B,z,X),lt.length>0&&rs(lt,z,X),_t.length>0&&rs(_t,z,X),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Wa(C,z,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Je(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Mi:yi,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const lt=p.state.transmissionRenderTarget[Y.id],_t=Y.viewport||A;lt.setSize(_t.z,_t.w);const wt=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(I),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&ut.render(X);const Et=v.toneMapping;v.toneMapping=Ii;const kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),et===!0&&st.setGlobalState(v.clippingPlanes,Y),rs(C,X,Y),D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let At=0,Jt=z.length;At<Jt;At++){const re=z[At],le=re.object,Ie=re.geometry,te=re.material,Rt=re.group;if(te.side===Pe&&le.layers.test(Y.layers)){const ai=te.side;te.side=Ae,te.needsUpdate=!0,Xa(le,X,Y,Ie,te,Rt),te.side=ai,te.needsUpdate=!0,Ft=!0}}Ft===!0&&(D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt))}v.setRenderTarget(wt),v.setClearColor(I,k),kt!==void 0&&(Y.viewport=kt),v.toneMapping=Et}function rs(C,z,X){const Y=z.isScene===!0?z.overrideMaterial:null;for(let B=0,lt=C.length;B<lt;B++){const _t=C[B],wt=_t.object,Et=_t.geometry,kt=Y===null?_t.material:Y,Ft=_t.group;wt.layers.test(X.layers)&&Xa(wt,z,X,Et,kt,Ft)}}function Xa(C,z,X,Y,B,lt){C.onBeforeRender(v,z,X,Y,B,lt),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(v,z,X,Y,C,lt),B.transparent===!0&&B.side===Pe&&B.forceSinglePass===!1?(B.side=Ae,B.needsUpdate=!0,v.renderBufferDirect(X,z,Y,B,C,lt),B.side=Ui,B.needsUpdate=!0,v.renderBufferDirect(X,z,Y,B,C,lt),B.side=Pe):v.renderBufferDirect(X,z,Y,B,C,lt),C.onAfterRender(v,z,X,Y,B,lt)}function as(C,z,X){z.isScene!==!0&&(z=se);const Y=Pt.get(C),B=p.state.lights,lt=p.state.shadowsArray,_t=B.state.version,wt=bt.getParameters(C,B.state,lt,z,X),Et=bt.getProgramCacheKey(wt);let kt=Y.programs;Y.environment=C.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(C.isMeshStandardMaterial?V:E).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",Lt),kt=new Map,Y.programs=kt);let Ft=kt.get(Et);if(Ft!==void 0){if(Y.currentProgram===Ft&&Y.lightsStateVersion===_t)return qa(C,wt),Ft}else wt.uniforms=bt.getUniforms(C),C.onBeforeCompile(wt,v),Ft=bt.acquireProgram(wt,Et),kt.set(Et,Ft),Y.uniforms=wt.uniforms;const At=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(At.clippingPlanes=st.uniform),qa(C,wt),Y.needsLights=ic(C),Y.lightsStateVersion=_t,Y.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Ft,Y.uniformsList=null,Ft}function Ya(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Bs.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function qa(C,z){const X=Pt.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function tc(C,z,X,Y,B){z.isScene!==!0&&(z=se),D.resetTextureUnits();const lt=z.fog,_t=Y.isMeshStandardMaterial?z.environment:null,wt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:In,Et=(Y.isMeshStandardMaterial?V:E).get(Y.envMap||_t),kt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ft=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,re=!!X.morphAttributes.color;let le=Ii;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(le=v.toneMapping);const Ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,te=Ie!==void 0?Ie.length:0,Rt=Pt.get(Y),ai=p.state.lights;if(et===!0&&(dt===!0||C!==y)){const ze=C===y&&Y.id===S;st.setState(Y,C,ze)}let ee=!1;Y.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==ai.state.version||Rt.outputColorSpace!==wt||B.isBatchedMesh&&Rt.batching===!1||!B.isBatchedMesh&&Rt.batching===!0||B.isBatchedMesh&&Rt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Rt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Rt.instancing===!1||!B.isInstancedMesh&&Rt.instancing===!0||B.isSkinnedMesh&&Rt.skinning===!1||!B.isSkinnedMesh&&Rt.skinning===!0||B.isInstancedMesh&&Rt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Rt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Rt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Rt.instancingMorph===!1&&B.morphTexture!==null||Rt.envMap!==Et||Y.fog===!0&&Rt.fog!==lt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==kt||Rt.vertexTangents!==Ft||Rt.morphTargets!==At||Rt.morphNormals!==Jt||Rt.morphColors!==re||Rt.toneMapping!==le||Rt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Rt.__version=Y.version);let Ve=Rt.currentProgram;ee===!0&&(Ve=as(Y,z,B));let nn=!1,ke=!1,Fn=!1;const ce=Ve.getUniforms(),Qe=Rt.uniforms;if(It.useProgram(Ve.program)&&(nn=!0,ke=!0,Fn=!0),Y.id!==S&&(S=Y.id,ke=!0),nn||y!==C){It.buffers.depth.getReversed()?(ct.copy(C.projectionMatrix),Bc(ct),Gc(ct),ce.setValue(F,"projectionMatrix",ct)):ce.setValue(F,"projectionMatrix",C.projectionMatrix),ce.setValue(F,"viewMatrix",C.matrixWorldInverse);const wi=ce.map.cameraPosition;wi!==void 0&&wi.setValue(F,Ut.setFromMatrixPosition(C.matrixWorld)),Vt.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ce.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,ke=!0,Fn=!0)}if(B.isSkinnedMesh){ce.setOptional(F,B,"bindMatrix"),ce.setOptional(F,B,"bindMatrixInverse");const ze=B.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ce.setValue(F,"boneTexture",ze.boneTexture,D))}B.isBatchedMesh&&(ce.setOptional(F,B,"batchingTexture"),ce.setValue(F,"batchingTexture",B._matricesTexture,D),ce.setOptional(F,B,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",B._indirectTexture,D),ce.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",B._colorsTexture,D));const zn=X.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ht.update(B,X,Ve),(ke||Rt.receiveShadow!==B.receiveShadow)&&(Rt.receiveShadow=B.receiveShadow,ce.setValue(F,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qe.envMap.value=Et,Qe.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Qe.envMapIntensity.value=z.environmentIntensity),ke&&(ce.setValue(F,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&ec(Qe,Fn),lt&&Y.fog===!0&&gt.refreshFogUniforms(Qe,lt),gt.refreshMaterialUniforms(Qe,Y,G,W,p.state.transmissionRenderTarget[C.id]),Bs.upload(F,Ya(Rt),Qe,D)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Bs.upload(F,Ya(Rt),Qe,D),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ce.setValue(F,"center",B.center),ce.setValue(F,"modelViewMatrix",B.modelViewMatrix),ce.setValue(F,"normalMatrix",B.normalMatrix),ce.setValue(F,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const ze=Y.uniformsGroups;for(let wi=0,Ei=ze.length;wi<Ei;wi++){const Za=ze[wi];U.update(Za,Ve),U.bind(Za,Ve)}}return Ve}function ec(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function ic(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,z,X){Pt.get(C.texture).__webglTexture=z,Pt.get(C.depthTexture).__webglTexture=X;const Y=Pt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,z){const X=Pt.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,X=0){R=C,b=z,T=X;let Y=!0,B=null,lt=!1,_t=!1;if(C){const Et=Pt.get(C);if(Et.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(F.FRAMEBUFFER,null),Y=!1;else if(Et.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Et.__hasExternalTextures)D.rebindTextures(C,Pt.get(C.texture).__webglTexture,Pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const At=C.depthTexture;if(Et.__boundDepthTexture!==At){if(At!==null&&Pt.has(At)&&(C.width!==At.image.width||C.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(_t=!0);const Ft=Pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ft[z])?B=Ft[z][X]:B=Ft[z],lt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?B=Pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ft)?B=Ft[X]:B=Ft,A.copy(C.viewport),L.copy(C.scissor),P=C.scissorTest}else A.copy(q).multiplyScalar(G).floor(),L.copy(mt).multiplyScalar(G).floor(),P=Nt;if(It.bindFramebuffer(F.FRAMEBUFFER,B)&&Y&&It.drawBuffers(C,B),It.viewport(A),It.scissor(L),It.setScissorTest(P),lt){const Et=Pt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,X)}else if(_t){const Et=Pt.get(C.texture),kt=z||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,X||0,kt)}S=-1},this.readRenderTargetPixels=function(C,z,X,Y,B,lt,_t){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){It.bindFramebuffer(F.FRAMEBUFFER,wt);try{const Et=C.texture,kt=Et.format,Ft=Et.type;if(!Vt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-Y&&X>=0&&X<=C.height-B&&F.readPixels(z,X,Y,B,vt.convert(kt),vt.convert(Ft),lt)}finally{const Et=R!==null?Pt.get(R).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(C,z,X,Y,B,lt,_t){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){const Et=C.texture,kt=Et.format,Ft=Et.type;if(!Vt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=C.width-Y&&X>=0&&X<=C.height-B){It.bindFramebuffer(F.FRAMEBUFFER,wt);const At=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,At),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(z,X,Y,B,vt.convert(kt),vt.convert(Ft),0);const Jt=R!==null?Pt.get(R).__webglFramebuffer:null;It.bindFramebuffer(F.FRAMEBUFFER,Jt);const re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zc(F,re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,At),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.deleteBuffer(At),F.deleteSync(re),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,z=null,X=0){C.isTexture!==!0&&(Yn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,C=arguments[1]);const Y=Math.pow(2,-X),B=Math.floor(C.image.width*Y),lt=Math.floor(C.image.height*Y),_t=z!==null?z.x:0,wt=z!==null?z.y:0;D.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,_t,wt,B,lt),It.unbindTexture()},this.copyTextureToTexture=function(C,z,X=null,Y=null,B=0){C.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],z=arguments[2],B=arguments[3]||0,X=null);let lt,_t,wt,Et,kt,Ft,At,Jt,re;const le=C.isCompressedTexture?C.mipmaps[B]:C.image;X!==null?(lt=X.max.x-X.min.x,_t=X.max.y-X.min.y,wt=X.isBox3?X.max.z-X.min.z:1,Et=X.min.x,kt=X.min.y,Ft=X.isBox3?X.min.z:0):(lt=le.width,_t=le.height,wt=le.depth||1,Et=0,kt=0,Ft=0),Y!==null?(At=Y.x,Jt=Y.y,re=Y.z):(At=0,Jt=0,re=0);const Ie=vt.convert(z.format),te=vt.convert(z.type);let Rt;z.isData3DTexture?(D.setTexture3D(z,0),Rt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(D.setTexture2DArray(z,0),Rt=F.TEXTURE_2D_ARRAY):(D.setTexture2D(z,0),Rt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);const ai=F.getParameter(F.UNPACK_ROW_LENGTH),ee=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ve=F.getParameter(F.UNPACK_SKIP_PIXELS),nn=F.getParameter(F.UNPACK_SKIP_ROWS),ke=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,le.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),F.pixelStorei(F.UNPACK_SKIP_ROWS,kt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);const Fn=C.isDataArrayTexture||C.isData3DTexture,ce=z.isDataArrayTexture||z.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Qe=Pt.get(C),zn=Pt.get(z),ze=Pt.get(Qe.__renderTarget),wi=Pt.get(zn.__renderTarget);It.bindFramebuffer(F.READ_FRAMEBUFFER,ze.__webglFramebuffer),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ei=0;Ei<wt;Ei++)Fn&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(C).__webglTexture,B,Ft+Ei),C.isDepthTexture?(ce&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,B,re+Ei),F.blitFramebuffer(Et,kt,lt,_t,At,Jt,lt,_t,F.DEPTH_BUFFER_BIT,F.NEAREST)):ce?F.copyTexSubImage3D(Rt,B,At,Jt,re+Ei,Et,kt,lt,_t):F.copyTexSubImage2D(Rt,B,At,Jt,re+Ei,Et,kt,lt,_t);It.bindFramebuffer(F.READ_FRAMEBUFFER,null),It.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ce?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Rt,B,At,Jt,re,lt,_t,wt,Ie,te,le.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Rt,B,At,Jt,re,lt,_t,wt,Ie,le.data):F.texSubImage3D(Rt,B,At,Jt,re,lt,_t,wt,Ie,te,le):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,B,At,Jt,lt,_t,Ie,te,le.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,B,At,Jt,le.width,le.height,Ie,le.data):F.texSubImage2D(F.TEXTURE_2D,B,At,Jt,lt,_t,Ie,te,le);F.pixelStorei(F.UNPACK_ROW_LENGTH,ai),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ee),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,nn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ke),B===0&&z.generateMipmaps&&F.generateMipmap(Rt),It.unbindTexture()},this.copyTextureToTexture3D=function(C,z,X=null,Y=null,B=0){return C.isTexture!==!0&&(Yn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],z=arguments[3],B=arguments[4]||0),Yn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,z,X,Y,B)},this.initRenderTarget=function(C){Pt.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,It.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ql extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Zl extends en{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ws=new N,Xs=new N,Yo=new oe,Xn=new Da,Rs=new ns,Ar=new N,qo=new N;class Jp extends xe{constructor(t=new ae,e=new Zl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Ws.fromBufferAttribute(e,n-1),Xs.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ws.distanceTo(Xs);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere),Rs.applyMatrix4(n),Rs.radius+=s,t.ray.intersectsSphere(Rs)===!1)return;Yo.copy(n).invert(),Xn.copy(t.ray).applyMatrix4(Yo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),x=h.getX(_+1),M=Cs(this,t,Xn,l,p,x);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=Cs(this,t,Xn,l,_,g);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=Cs(this,t,Xn,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Cs(this,t,Xn,l,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Cs(r,t,e,i,n,s){const a=r.geometry.attributes.position;if(Ws.fromBufferAttribute(a,n),Xs.fromBufferAttribute(a,s),e.distanceSqToSegment(Ws,Xs,Ar,qo)>i)return;Ar.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Ar);if(!(l<t.near||l>t.far))return{distance:l,point:qo.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}class Gs extends en{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zo=new oe,ba=new Da,Ps=new ns,Ls=new N;class Rr extends xe{constructor(t=new ae,e=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(n),Ps.radius+=s,t.ray.intersectsSphere(Ps)===!1)return;Zo.copy(n).invert(),ba.copy(t.ray).applyMatrix4(Zo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){const g=c.getX(m);Ls.fromBufferAttribute(d,g),Ko(Ls,g,l,n,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)Ls.fromBufferAttribute(d,m),Ko(Ls,m,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ko(r,t,e,i,n,s,a){const o=ba.distanceSqToPoint(r);if(o<e){const l=new N;ba.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ss extends Le{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);const h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new yt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new N,n=[],s=[],a=[],o=new N,l=new oe;for(let f=0;f<=t;f++){const m=f/t;n[f]=this.getTangentAt(m,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ee(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(Ee(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kl extends bi{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jp extends Kl{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oa(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+i*o}}}const Ds=new N,Cr=new Oa,Pr=new Oa,Lr=new Oa;class ti extends bi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new N){const i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(Ds.subVectors(n[0],n[1]).add(n[0]),c=Ds);const d=n[o%s],u=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(Ds.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Ds),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Cr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,_,g),Pr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,_,g),Lr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Cr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Pr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Lr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Cr.calc(l),Pr.calc(l),Lr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new N().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $o(r,t,e,i,n){const s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function Qp(r,t){const e=1-r;return e*e*t}function tm(r,t){return 2*(1-r)*r*t}function em(r,t){return r*r*t}function Zn(r,t,e,i){return Qp(r,t)+tm(r,e)+em(r,i)}function im(r,t){const e=1-r;return e*e*e*t}function nm(r,t){const e=1-r;return 3*e*e*r*t}function sm(r,t){return 3*(1-r)*r*r*t}function rm(r,t){return r*r*r*t}function Kn(r,t,e,i,n){return im(r,t)+nm(r,e)+sm(r,i)+rm(r,n)}class am extends bi{constructor(t=new yt,e=new yt,i=new yt,n=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new yt){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Kn(t,n.x,s.x,a.x,o.x),Kn(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class om extends bi{constructor(t=new N,e=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new N){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Kn(t,n.x,s.x,a.x,o.x),Kn(t,n.y,s.y,a.y,o.y),Kn(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lm extends bi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cm extends bi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hm extends bi{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Zn(t,n.x,s.x,a.x),Zn(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends bi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Zn(t,n.x,s.x,a.x),Zn(t,n.y,s.y,a.y),Zn(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class um extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set($o(o,l.x,c.x,h.x,d.x),$o(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new yt().fromArray(n))}return this}}var dm=Object.freeze({__proto__:null,ArcCurve:jp,CatmullRomCurve3:ti,CubicBezierCurve:am,CubicBezierCurve3:om,EllipseCurve:Kl,LineCurve:lm,LineCurve3:cm,QuadraticBezierCurve:hm,QuadraticBezierCurve3:$l,SplineCurve:um});class Ue extends ae{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const _=[],g=i/2;let p=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function x(){const v=new N,w=new N;let b=0;const T=(e-t)/i;for(let R=0;R<=s;R++){const S=[],y=R/s,A=y*(e-t)+t;for(let L=0;L<=n;L++){const P=L/n,I=P*l+o,k=Math.sin(I),O=Math.cos(I);w.x=A*k,w.y=-y*i+g,w.z=A*O,d.push(w.x,w.y,w.z),v.set(k,T,O).normalize(),u.push(v.x,v.y,v.z),f.push(P,1-y),S.push(m++)}_.push(S)}for(let R=0;R<n;R++)for(let S=0;S<s;S++){const y=_[S][R],A=_[S+1][R],L=_[S+1][R+1],P=_[S][R+1];(t>0||S!==0)&&(h.push(y,A,P),b+=3),(e>0||S!==s-1)&&(h.push(A,L,P),b+=3)}c.addGroup(p,b,0),p+=b}function M(v){const w=m,b=new yt,T=new N;let R=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let L=1;L<=n;L++)d.push(0,g*y,0),u.push(0,y,0),f.push(.5,.5),m++;const A=m;for(let L=0;L<=n;L++){const I=L/n*l+o,k=Math.cos(I),O=Math.sin(I);T.x=S*O,T.y=g*y,T.z=S*k,d.push(T.x,T.y,T.z),u.push(0,y,0),b.x=k*.5+.5,b.y=O*.5*y+.5,f.push(b.x,b.y),m++}for(let L=0;L<n;L++){const P=w+L,I=A+L;v===!0?h.push(I,I+1,P):h.push(I+1,I,P),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ze extends Ue{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ze(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ks extends ae{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(s.slice(),3)),this.setAttribute("uv",new $t(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new N,v=new N,w=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],w),l(M,v,w,x)}function l(x,M,v,w){const b=w+1,T=[];for(let R=0;R<=b;R++){T[R]=[];const S=x.clone().lerp(v,R/b),y=M.clone().lerp(v,R/b),A=b-R;for(let L=0;L<=A;L++)L===0&&R===b?T[R][L]=S:T[R][L]=S.clone().lerp(y,L/A)}for(let R=0;R<b;R++)for(let S=0;S<2*(b-R)-1;S++){const y=Math.floor(S/2);S%2===0?(u(T[R][y+1]),u(T[R+1][y]),u(T[R][y])):(u(T[R][y+1]),u(T[R+1][y+1]),u(T[R+1][y]))}}function c(x){const M=new N;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){const x=new N;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=g(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;a.push(v,1-w)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){const M=a[x+0],v=a[x+2],w=a[x+4],b=Math.max(M,v,w),T=Math.min(M,v,w);b>.9&&T<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){const x=new N,M=new N,v=new N,w=new N,b=new yt,T=new yt,R=new yt;for(let S=0,y=0;S<s.length;S+=9,y+=6){x.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),b.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),R.set(a[y+4],a[y+5]),w.copy(x).add(M).add(v).divideScalar(3);const A=g(w);_(b,y+0,x,A),_(T,y+2,M,A),_(R,y+4,v,A)}}function _(x,M,v,w){w<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.vertices,t.indices,t.radius,t.details)}}class Pn extends Ks{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pn(t.radius,t.detail)}}class $n extends Ks{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $n(t.radius,t.detail)}}class Ln extends ae{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new N,u=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const x=[],M=p/i;let v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const b=w/e;d.x=-t*Math.cos(n+b*s)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(n+b*s)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(b+v,1-M),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const M=h[p][x+1],v=h[p][x],w=h[p+1][x],b=h[p+1][x+1];(p!==0||a>0)&&f.push(M,v,b),(p!==i-1||l<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fa extends ae{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new N,d=new N,u=new N;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){const _=m/n*s,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){const _=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,x=(n+1)*f+m;a.push(_,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ei extends ae{constructor(t=new $l(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,l=new N,c=new yt;let h=new N;const d=[],u=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function _(){for(let M=0;M<e;M++)g(M);g(s===!1?e:0),x(),p()}function g(M){h=t.getPointAt(M/e,h);const v=a.normals[M],w=a.binormals[M];for(let b=0;b<=n;b++){const T=b/n*Math.PI*2,R=Math.sin(T),S=-Math.cos(T);l.x=S*v.x+R*w.x,l.y=S*v.y+R*w.y,l.z=S*v.z+R*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=n;v++){const w=(n+1)*(M-1)+(v-1),b=(n+1)*M+(v-1),T=(n+1)*M+v,R=(n+1)*(M-1)+v;m.push(w,b,R),m.push(b,T,R)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=n;v++)c.x=M/e,c.y=v/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ei(new dm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class fm extends ve{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ct extends en{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jl extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pm extends Jl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Dr=new oe,Jo=new N,jo=new N;class mm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Jo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jo),jo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jo),e.updateMatrixWorld(),Dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gm extends mm{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _m extends Jl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new gm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class vm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Qo();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Qo(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ta}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ta);const jl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class On{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xm=new Na(-1,1,1,-1,0,1);class Mm extends ae{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}}const Sm=new Mm;class za{constructor(t){this._mesh=new it(Sm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ym extends On{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ts.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new za(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class tl extends On{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class bm extends On{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Tm{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new yt);this._width=i.width,this._height=i.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ym(jl),this.copyPass.material.blending=xi,this.clock=new vm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}tl!==void 0&&(a instanceof tl?i=!0:a instanceof bm&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class wm extends On{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const Em={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Dn extends On{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(s,a,{type:Mi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Je(s,a,{type:Mi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Je(s,a,{type:Mi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=Em;this.highPassUniforms=ts.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new yt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=jl;this.copyUniforms=ts.clone(h.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new Qn,this.fsQuad=new za(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new yt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Dn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Dn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Dn.BlurDirectionX=new yt(1,0);Dn.BlurDirectionY=new yt(0,1);const Am={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Rm extends On{constructor(){super();const t=Am;this.uniforms=ts.clone(t.uniforms),this.material=new fm({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new za(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_l&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const jt={SLOPE_GRADE:.215,CANYON_HALF_WIDTH:70,CHUNK_LENGTH:140,CHUNKS_AHEAD:6,CHUNKS_BEHIND:1,GRAVITY:33.5,UPS_SCALE:20},pe={glacier:{id:"glacier",name:"GLACIER PEAK",tier:"TIER 1 · FLOW",icon:"🏔️",accent:"#38e8ff",desc:"Sunlit alpine valley with wide cyan surf wedges, twin half-pipes & pine freeride.",slopeGrade:.215,valleyAmp1:24,valleyAmp2:16,rollerScale:1,treeDensity:4,obstacleTheme:"alpine",sky:{top:1461388,mid:8045035,horizon:16769474,bg:8963050,fog:10408176,fogDensity:.0022},lights:{hemiSky:14414079,hemiGround:6061219,hemiInt:.95,sun:16773596,sunInt:1.85},terrainColors:{bright:16054783,shadow:13492983,track:12380415,rock:4939125,peakSnow:15660799,peakTint:16768964},rampColors:{grad0:"#0f5580",grad1:"#279cd6",grad2:"#82ebff",chevron:"rgba(225,252,255,0.44)",rail:"#c3fcff",emissive:803428,edge:6484735,edgeEmissive:2545919,base:6066099},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:["wedge_chain","halfpipe_corridor","slalom_weave","powder_park","step_down_surf","ring_tunnel","curved_spiral_surf","bridge_overpass"]},cyber:{id:"cyber",name:"NEON CITADEL",tier:"TIER 2 · PURE SURF",icon:"🌆",accent:"#ff4fd8",desc:"Kitsune-inspired twilight neon ramps, chained wall-rides & crystal monoliths.",slopeGrade:.222,valleyAmp1:28,valleyAmp2:20,rollerScale:.72,treeDensity:3,obstacleTheme:"crystal",sky:{top:526111,mid:2233421,horizon:9382264,bg:1510966,fog:2757965,fogDensity:.0023},lights:{hemiSky:8566783,hemiGround:4528727,hemiInt:.9,sun:16749794,sunInt:1.55},terrainColors:{bright:3488622,shadow:2171978,track:2770298,rock:1446958,peakSnow:6114460,peakTint:16735940},rampColors:{grad0:"#2d0c59",grad1:"#7e1fa2",grad2:"#ff4fd8",chevron:"rgba(80,245,255,0.62)",rail:"#4cf4ff",emissive:3672670,edge:5043455,edgeEmissive:2483455,base:2365770},ringColor:5043455,ringEmissive:1892607,snowColor:16759024,aurora:!1,patterns:["slalom_weave","sky_bridge","halfpipe_corridor","step_down_surf","curved_spiral_surf","gap_transfer_chain","double_decker_surf","ring_tunnel"]},canyon:{id:"canyon",name:"SUNSET CANYON",tier:"TIER 3 · BIG AIR",icon:"🌋",accent:"#ff9638",desc:"Steeper alpenglow gorge packed with monster kickers, canyon walls & gold spines.",slopeGrade:.236,valleyAmp1:22,valleyAmp2:14,rollerScale:1.25,treeDensity:4,obstacleTheme:"canyon",sky:{top:2759495,mid:12078162,horizon:16760427,bg:10898258,fog:14253410,fogDensity:.0021},lights:{hemiSky:16765352,hemiGround:6042432,hemiInt:.95,sun:16756306,sunInt:2},terrainColors:{bright:16771545,shadow:14264220,track:16764840,rock:5190968,peakSnow:16768708,peakTint:16747586},rampColors:{grad0:"#78290f",grad1:"#d96b1f",grad2:"#ffd166",chevron:"rgba(255,248,220,0.52)",rail:"#fff0b3",emissive:5841416,edge:16765286,edgeEmissive:16750868,base:6896949},ringColor:3729663,ringEmissive:1556479,snowColor:16770252,aurora:!1,patterns:["powder_park","canyon_mega_kickers","halfpipe_corridor","bridge_overpass","sky_bridge","step_down_surf","curved_spiral_surf"]},aurora:{id:"aurora",name:"AURORA SUMMIT",tier:"TIER 4 · EXPERT",icon:"🌌",accent:"#4dffb8",desc:"Northern lights arctic night with sweeping S-curves, high/low splits & emerald ice.",slopeGrade:.23,valleyAmp1:35,valleyAmp2:24,rollerScale:1.05,treeDensity:5,obstacleTheme:"arctic",sky:{top:266783,mid:667197,horizon:1928038,bg:599091,fog:998215,fogDensity:.0022},lights:{hemiSky:10092511,hemiGround:1916756,hemiInt:.92,sun:8323028,sunInt:1.5},terrainColors:{bright:14283511,shadow:9024452,track:10217692,rock:1848647,peakSnow:12775659,peakTint:5111736},rampColors:{grad0:"#084c45",grad1:"#149e82",grad2:"#6bffcc",chevron:"rgba(220,255,245,0.52)",rail:"#b5ffea",emissive:541239,edge:5111736,edgeEmissive:2025114,base:2116951},ringColor:16764736,ringEmissive:16755200,snowColor:13434864,aurora:!0,patterns:["slalom_weave","sky_bridge","step_down_surf","ring_tunnel","curved_spiral_surf","gap_transfer_chain","double_decker_surf","bridge_overpass"]},gauntlet:{id:"gauntlet",name:"ALPINE GAUNTLET",tier:"STAGE RUN",icon:"🏁",accent:"#ffbe3b",desc:"Alternating stages: dodge trees & slalom gates downhill, then launch into pure CS-surf chasms!",mode:"staged",slopeGrade:.222,valleyAmp1:26,valleyAmp2:18,rollerScale:1,treeDensity:6,obstacleTheme:"alpine",sky:{top:1129075,mid:6072806,horizon:16770232,bg:7255786,fog:9751022,fogDensity:.0021},lights:{hemiSky:14939391,hemiGround:5140118,hemiInt:.98,sun:16773332,sunInt:1.9},terrainColors:{bright:16251903,shadow:12967413,track:11724543,rock:4413038,peakSnow:15792383,peakTint:16766374},rampColors:{grad0:"#0b4f7d",grad1:"#1d9ae0",grad2:"#75eeff",chevron:"rgba(255,255,255,0.52)",rail:"#d4fcff",emissive:738409,edge:3729663,edgeEmissive:1823999,base:4947875},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:[]}},el=["gauntlet","glacier","cyber","canyon","aurora"],Yt={STANDABLE_NORMAL_Y:.7,SV_AIRACCELERATE:185,AIR_WISH_SPEED:16.5,AIR_SPEED_CAP:1.6,AIR_DRAG_THRESHOLD:46,AIR_HIGH_SPEED_DRAG:.0085,MAX_VELOCITY:78,TURN_BIND_YAWSPEED:1.55,MOUSE_SENSITIVITY:.0022,SNOW_BASE_DRAG:.0082,SNOW_CARVE_GRIP:10.5,SNOW_STEER_ACCEL:33,TUCK_BOOST:11.2,BRAKE_DRAG:4.5,MAX_SNOW_SPEED:42,GROUND_STICK_DIST:1.55,GROOVE_SPEED:38,LOW_END_SNOW_BOOST:16.5,LOW_END_SURF_BOOST:20,LOW_END_AIR_BONUS:1.35,SURF_LIP_LAUNCH_BOOST:2,SURF_OVERBOUNCE:1,SURF_RAMP_DRAG:.032,JUMP_COYOTE_TIME:.14,JUMP_BUFFER_TIME:.14},Ir={snowboard:{id:"snowboard",name:"SNOWBOARD",carveGrip:.98,tuckBonus:.94,jumpImpulse:13.4,airAccelScale:1.08,spinRate:5.4,flipRate:7.8,trickMultiplier:1.15,grabs:["INDY GRAB","MUTE GRAB","TAIL GRAB","METHOD AIR","MELON GRAB"]},skier:{id:"skier",name:"SKIER",carveGrip:1.24,tuckBonus:1.22,jumpImpulse:12.6,airAccelScale:1.16,spinRate:5,flipRate:7.3,trickMultiplier:1,grabs:["MUTE GRAB","SAFETY GRAB","JAPAN AIR","SPREAD EAGLE","TAIL GRAB"]}},ii={downhill:[{idx:0,id:"timberline",name:"TIMBERLINE GLADES",icon:"🌲",desc:"Dense pines, flagged trail & side-path logs"},{idx:1,id:"terrain_park",name:"TERRAIN PARK",icon:"🏂",desc:"All rail shapes, twin combos & kickers"},{idx:2,id:"boulder_run",name:"BOULDER RUN",icon:"🪨",desc:"Avalanche boulders & split dual lines"},{idx:3,id:"powder_bowl",name:"POWDER BOWL",icon:"🏔️",desc:"Open powder kickers & steel jibs"},{idx:4,id:"chute_slalom",name:"CHUTE SLALOM",icon:"❄️",desc:"Tight pine speed chute & slalom gates"},{idx:5,id:"halfpipe_canyon",name:"HALFPIPE CANYON",icon:"🛹",desc:"Banked canyon walls, flow kickers & side boxes"},{idx:6,id:"rail_yard",name:"RAIL YARD",icon:"🛠️",desc:"Pro street park stacked with all 8 rail shapes"},{idx:7,id:"glacier_moguls",name:"GLACIER MOGULS",icon:"🧊",desc:"Fast icy rollers, mini-kickers & side logs"},{idx:8,id:"mega_airline",name:"MEGA AIRLINE",icon:"🚀",desc:"Championship big-air jump line & stacked rings"},{idx:9,id:"birch_run",name:"BIRCH RUN",icon:"🍂",desc:"Dual-fork scenic glades & island carving"},{idx:10,id:"night_slalom",name:"NIGHT SLALOM",icon:"🌙",desc:"Floodlit alpine race chute & rhythm gates"}],surf:[{idx:0,id:"cloud_chasm",name:"CLOUD CHASM",icon:"☁️",desc:"Floating surf walls over clouds"},{idx:1,id:"neon_void",name:"NEON VOID",icon:"🟣",desc:"Curved spiral arcs over plasma abyss"},{idx:2,id:"lava_rift",name:"LAVA RIFT",icon:"🔥",desc:"Double-decker walls over magma"},{idx:3,id:"aurora_abyss",name:"AURORA ABYSS",icon:"🌌",desc:"Emerald surf canyon under northern lights"},{idx:4,id:"sky_bridge",name:"SKY BRIDGE",icon:"🌉",desc:"High-altitude spine wedges over golden clouds"},{idx:5,id:"crystal_canyon",name:"CRYSTAL CANYON",icon:"💎",desc:"Twin-wall prismatic surf corridor"},{idx:6,id:"storm_abyss",name:"STORM ABYSS",icon:"⛈️",desc:"Split high/low storm walls & lightning skies"},{idx:7,id:"golden_spiral",name:"GOLDEN SPIRAL",icon:"🌀",desc:"Giant sweeping S-curve sunset surf arcs"},{idx:8,id:"zero_g_rings",name:"ZERO-G RINGS",icon:"🪐",desc:"Cosmic nebula step-downs & ring tunnels"}]};function Is(r,t,e,i,n){const s=(r%e+e)%e,a=(t%i+i)%i;let o=Math.imul(s,374761393)+Math.imul(a,668265263)+Math.imul(n,1442695041);return o=o^o>>>13|0,o=Math.imul(o,1274126177)|0,((o^o>>>16)>>>0)/4294967295}function il(r){return r*r*r*(r*(r*6-15)+10)}function Nr(r,t,e){return r+(t-r)*e}function He(r){return r<0?0:r>1?1:r}function Ba(r){let t=r>>>0;return function(){t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Qi(r,t,e,i,n){const s=r*e,a=t*i,o=Math.floor(s),l=Math.floor(a),c=il(s-o),h=il(a-l),d=Is(o,l,e,i,n),u=Is(o+1,l,e,i,n),f=Is(o,l+1,e,i,n),m=Is(o+1,l+1,e,i,n);return Nr(Nr(d,u,c),Nr(f,m,c),h)}function Ni(r,t,e,i,n,s){let a=0,o=.5,l=0,c=e,h=i;for(let d=0;d<n;d++)a+=o*Qi(r,t,c,h,s+d*31),l+=o,o*=.5,c*=2,h*=2;return a/l}function nl(r,t,e){const i=Ba(e),n=new Float32Array(r*t*2);for(let s=0;s<t;s++)for(let a=0;a<r;a++){const o=(s*r+a)*2;n[o]=a+.14+i()*.72,n[o+1]=s+.14+i()*.72}return n}function sl(r,t,e,i,n){const s=r*e,a=t*i,o=Math.floor(s),l=Math.floor(a);let c=1e9,h=1e9,d=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const m=((o+f)%e+e)%e,_=((l+u)%i+i)%i,g=(_*e+m)*2,p=n[g]-m+o+f,x=n[g+1]-_+l+u,M=s-p,v=a-x,w=M*M+v*v;w<c?(h=c,c=w,d=_*e+m):w<h&&(h=w)}return{edge:Math.sqrt(h)-Math.sqrt(c),d1:Math.sqrt(c),cellId:d}}function je(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,e}function Oi(r,t=!1){const e=new ss(r);return e.wrapS=ki,e.wrapT=ki,e.anisotropy=4,e.colorSpace=t?Ce:mi,e.needsUpdate=!0,e}function Ga(r){const t=new ss(r);return t.wrapS=gi,t.wrapT=gi,t.colorSpace=Ce,t.needsUpdate=!0,t}function Cm(){const t=je(256,256),e=je(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=s.data,l=a.data,c=Ba(104729);for(let h=0;h<256;h++){const d=h/256;for(let u=0;u<256;u++){const f=u/256,m=(h*256+u)*4,_=Ni(f,d,3,3,3,11)*.22,g=.5+.5*Math.sin((f*4+d*2+_*3)*Math.PI*2),p=.5+.5*Math.sin((f*2-d*3+_*2)*Math.PI*2),x=Math.pow(g,1.35)*.7+p*.3,M=Ni(f,d,6,3,4,47),v=Qi(f,d,48,48,89),w=c(),b=w>.992?1:w>.96?.38:0,T=He(x*.48+M*.38+v*.14+b*.08),R=He(.76-x*.1+(1-v)*.1-b*.54),S=T*255|0,y=R*255|0;o[m]=S,o[m+1]=S,o[m+2]=S,o[m+3]=255,l[m]=y,l[m+1]=y,l[m+2]=y,l[m+3]=255}}return i.putImageData(s,0,0),n.putImageData(a,0,0),{bumpMap:Oi(t,!1),roughnessMap:Oi(e,!1)}}function Pm(){const t=je(256,256),e=je(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=s.data,l=a.data,c=nl(5,5,2203),h=nl(11,11,4919);for(let d=0;d<256;d++){const u=d/256;for(let f=0;f<256;f++){const m=f/256,_=(d*256+f)*4,g=(Ni(m,u,4,4,3,17)-.5)*.08,p=(Ni(m,u,4,4,3,73)-.5)*.08,x=(m+g+1)%1,M=(u+p+1)%1,v=sl(x,M,5,5,c),w=sl(x,M,11,11,h),b=He(v.edge/.11),T=He(w.edge/.16),R=v.cellId*17%11/10,S=Ni(m,u,16,16,3,131),y=Qi(m,u,64,64,211),A=y>.86?.25:0,L=He((.32+R*.26+S*.26+y*.16)*(.18+.82*b)*(.68+.32*T)),P=He(.92-b*.14-S*.08-A),I=L*255|0,k=P*255|0;o[_]=I,o[_+1]=I,o[_+2]=I,o[_+3]=255,l[_]=k,l[_+1]=k,l[_+2]=k,l[_+3]=255}}return i.putImageData(s,0,0),n.putImageData(a,0,0),{bumpMap:Oi(t,!1),roughnessMap:Oi(e,!1)}}function Lm(){const t=je(256,256),e=je(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=s.data,l=a.data;for(let c=0;c<256;c++){const h=c/256;for(let d=0;d<256;d++){const u=d/256,f=(c*256+d)*4,m=(Ni(u,h,3,2,2,307)-.5)*.06,_=(u+m+1)%1,g=Ni(_,h,14,3,4,419),p=Math.pow(He(Math.abs(g*2-1)*1.15),.72),x=Qi(_,h,10,12,521),M=He(Math.abs(x-.5)*6),v=Qi(_,h,64,8,617),w=He((p*.72+v*.28)*(.65+.35*M)),b=He(.96-w*.22),T=w*255|0,R=b*255|0;o[f]=T,o[f+1]=T,o[f+2]=T,o[f+3]=255,l[f]=R,l[f+1]=R,l[f+2]=R,l[f+3]=255}}return i.putImageData(s,0,0),n.putImageData(a,0,0),{bumpMap:Oi(t,!1),roughnessMap:Oi(e,!1)}}function Dm(){const t=je(256,256),e=je(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=s.data,l=a.data,c=Ba(8191),h=new Float32Array(256),d=new Float32Array(256);for(let u=0;u<256;u++)h[u]=c(),d[u]=.5+.5*Math.sin(u/256*Math.PI*2*6);for(let u=0;u<256;u++){const f=u/256,m=h[u],_=d[u];for(let g=0;g<256;g++){const p=g/256,x=(u*256+g)*4,M=Qi(p,f,2,64,709),v=Qi(p,f,4,128,823),w=Ni(p,f,3,4,2,919),b=He(.28+m*.16+M*.34+v*.22),T=He(.2+(1-M)*.14+_*.05+w*.09),R=b*255|0,S=T*255|0;o[x]=R,o[x+1]=R,o[x+2]=R,o[x+3]=255,l[x]=S,l[x+1]=S,l[x+2]=S,l[x+3]=255}}return i.putImageData(s,0,0),n.putImageData(a,0,0),{bumpMap:Oi(t,!1),roughnessMap:Oi(e,!1)}}function Im(){const t=je(128,128),e=t.getContext("2d"),i=128*.5;e.clearRect(0,0,128,128);const n=e.createRadialGradient(i,i,128*.04,i,i,128*.48);return n.addColorStop(0,"rgba(20, 42, 78, 0.58)"),n.addColorStop(.32,"rgba(28, 54, 94, 0.40)"),n.addColorStop(.62,"rgba(42, 74, 118, 0.16)"),n.addColorStop(.84,"rgba(54, 88, 134, 0.04)"),n.addColorStop(1,"rgba(54, 88, 134, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128),Ga(t)}function Nm(){const t=je(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const i=[{x:32,y:32,r:22,a:.72},{x:23,y:30,r:15,a:.52},{x:41,y:33,r:16,a:.54},{x:30,y:22,r:14,a:.46},{x:35,y:41,r:13,a:.4},{x:25,y:40,r:11,a:.32},{x:42,y:24,r:11,a:.3}];for(let n=0;n<i.length;n++){const s=i[n],a=e.createRadialGradient(s.x,s.y,s.r*.08,s.x,s.y,s.r);a.addColorStop(0,`rgba(255, 255, 255, ${s.a})`),a.addColorStop(.45,`rgba(236, 248, 255, ${(s.a*.62).toFixed(3)})`),a.addColorStop(.8,`rgba(205, 234, 255, ${(s.a*.16).toFixed(3)})`),a.addColorStop(1,"rgba(205, 234, 255, 0.0)"),e.fillStyle=a,e.beginPath(),e.arc(s.x,s.y,s.r,0,Math.PI*2),e.fill()}return Ga(t)}function Um(){const t=je(64,64),e=t.getContext("2d"),i=64*.5;e.clearRect(0,0,64,64);const n=e.createRadialGradient(i,i,0,i,i,30);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.16,"rgba(255, 248, 214, 0.92)"),n.addColorStop(.42,"rgba(255, 200, 110, 0.34)"),n.addColorStop(.75,"rgba(255, 140, 48, 0.08)"),n.addColorStop(1,"rgba(255, 120, 32, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.save(),e.translate(i,i);for(let a=0;a<4;a++){e.save(),e.rotate(a*Math.PI/2);const o=e.createLinearGradient(0,0,29,0);o.addColorStop(0,"rgba(255, 255, 255, 0.95)"),o.addColorStop(.45,"rgba(255, 232, 168, 0.48)"),o.addColorStop(1,"rgba(255, 200, 120, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-2.1),e.lineTo(29,0),e.lineTo(0,2.1),e.closePath(),e.fill(),e.restore()}for(let a=0;a<4;a++){e.save(),e.rotate(Math.PI/4+a*Math.PI/2);const o=e.createLinearGradient(0,0,16,0);o.addColorStop(0,"rgba(255, 255, 255, 0.65)"),o.addColorStop(1,"rgba(255, 225, 160, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-1.2),e.lineTo(16,0),e.lineTo(0,1.2),e.closePath(),e.fill(),e.restore()}e.restore();const s=e.createRadialGradient(i,i,0,i,i,5.5);return s.addColorStop(0,"rgba(255, 255, 255, 1.0)"),s.addColorStop(.65,"rgba(255, 252, 238, 0.85)"),s.addColorStop(1,"rgba(255, 240, 190, 0.0)"),e.fillStyle=s,e.beginPath(),e.arc(i,i,5.5,0,Math.PI*2),e.fill(),Ga(t)}function km(r,{top:t=1461388,mid:e=8045035,horizon:i=16769474,sun:n=16773596}={}){const s=new Sa(r),a=new ql,o=new Ln(12,24,16),l=new pt(t),c=new pt(e),h=new pt(i),d=new pt(n),u=h.clone().lerp(c,.55).multiplyScalar(.72),f=new ve({side:Ae,depthWrite:!1,uniforms:{uTop:{value:l},uMid:{value:c},uHorizon:{value:h},uGround:{value:u},uSun:{value:d},uSunDir:{value:new N(.42,.56,-.71).normalize()}},vertexShader:`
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
    `}),m=new it(o,f);a.add(m);const _=s.fromScene(a,.04);return a.remove(m),o.dispose(),f.dispose(),s.dispose(),_.texture}const Om=`
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ti=`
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
`,Fm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,zm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,Bm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,Gm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,Hm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,Vm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,Wm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,Xm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,Ym=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${Ti}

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
`,rl=[Fm,zm,Bm,Gm,Hm,Vm,Wm,Xm,Ym];function di(r=0){const t=Number.isInteger(r)&&r>=0&&r<rl.length?r:0;return new ve({uniforms:{uTime:{value:0}},vertexShader:Om,fragmentShader:rl[t],side:Pe,depthWrite:!0})}class qm{constructor(t){this.scene=t,this.map=pe.glacier,this.chunkProvider=null,this.chunks=new Map,this.peakGroups=new Map,this.chunkLength=jt.CHUNK_LENGTH,this.width=jt.CANYON_HALF_WIDTH*2+120,this.segX=48,this.segZ=34,this.graphicsMode="enhanced",this.runSeed=0,this.classicTerrainMat=new Ct({vertexColors:!0,roughness:.72,metalness:.05,flatShading:!0}),this.classicPeakMat=new Ct({vertexColors:!0,roughness:.85,metalness:.04,flatShading:!0}),this.snowMaps=Cm(),this.enhancedTerrainMat=new Ct({vertexColors:!0,roughness:.62,metalness:.08,flatShading:!1,bumpMap:this.snowMaps.bumpMap,bumpScale:.28,roughnessMap:this.snowMaps.roughnessMap}),this._applySnowSparkleShader(this.enhancedTerrainMat),this.enhancedPeakMat=new Ct({vertexColors:!0,roughness:.78,metalness:.05,flatShading:!0}),this.terrainMat=this.enhancedTerrainMat,this.peakMat=this.enhancedPeakMat}_applySnowSparkleShader(t){t.customProgramCacheKey=()=>"alpine-terrain-sparkle-v1",t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
}`)}}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,this.terrainMat=e==="enhanced"?this.enhancedTerrainMat:this.classicTerrainMat,this.peakMat=e==="enhanced"?this.enhancedPeakMat:this.classicPeakMat;for(const i of this.chunks.values())i.material=this.terrainMat;for(const i of this.peakGroups.values())i.traverse(n=>{n.isMesh&&(n.material=this.peakMat)})}setMap(t){this.map=t||pe.glacier,this.reset()}setChunkProvider(t){this.chunkProvider=t}setSeed(t){const e=Number.isFinite(t)?t:0;e!==this.runSeed&&(this.runSeed=e,this.reset())}_sp(){return(this.runSeed%1e3+1e3)%1e3*.137}getValleyCenterX(t){const e=this.map.valleyAmp1??24,i=this.map.valleyAmp2??16,n=this._sp(),s=t+Math.sin(t*.0021+n*1.7)*55;let a=Math.sin(s*.0042+n)*e*.62+Math.sin(s*.0017+1.3+n*.7)*i*.9+Math.sin(s*.0095+n*2.3)*7;const o=1-Math.exp(-Math.pow(t/70,2));return a*=o,Math.max(-48,Math.min(48,a))}getValleySlopeX(t){return this.getValleyCenterX(t+.5)-this.getValleyCenterX(t-.5)}_chunkSculpt(t,e,i,n){const s=i.downhillThemeIdx;if(s==null||i.kind==="surf")return null;const a=i.zStart-e,o=e-i.zEnd,l=Math.max(0,Math.min(1,Math.min(a,o)/28)),c=l*l*(3-2*l);if(c<=0)return null;const h=Math.abs(t),d=(_,g,p)=>{const x=Math.max(0,Math.min(1,(p-_)/(g-_)));return x*x*(3-2*x)},u=jt.CANYON_HALF_WIDTH;let f=0,m=1;if(s===1||s===6)m=1-.7*d(16,6,h),f=d(14,26,h)*2.4*d(u,22,h);else if(s===5){const _=Math.min(1.3,h/22);f=(_*_*5.5-3.2)*d(u*.95,8,h)-.4*Math.cos(e*.02),m=.35}else s===7?(f=Math.sin(e*.19)*Math.sin(t*.23+Math.sin(e*.05)*1.6)*1.5*d(u,10,h),m=.5):s===4||s===10?(f=d(18,u-4,h)*5.5,m=.6):s===3||s===8?(f=-d(u*.9,0,h)*3.2,m=.7):(f=Math.sin(e*.031+t*.03)*1.3+Math.sin(t*.06-e*.017)*.7,m=1.25);return{add:f*c,rollMul:1+(m-1)*c}}getHeight(t,e){const i=this.map.slopeGrade??jt.SLOPE_GRADE,n=e*i,s=this.getValleyCenterX(e),a=t-s,o=Math.abs(a),l=this.map.rollerScale??1,c=this._sp(),h=a+Math.sin(e*.011+c)*6+Math.sin(a*.03+e*.006)*3,d=e+Math.cos(a*.021+c*1.3)*9+Math.sin(e*.008+a*.012)*5,u=(Math.sin(d*.018+h*.014)*1.05+Math.cos(h*.05+d*.012)*.8+Math.sin(h*.1-d*.025)*.28)*l,f=a/jt.CANYON_HALF_WIDTH,m=f*f*7.5;let _=0;const g=jt.CANYON_HALF_WIDTH-10+Math.sin(e*.013+c*.9)*4+Math.sin(e*.037+c)*1.8;if(o>g){const b=o-g;_=Math.pow(b,1.52)*.42+Math.sin(e*.045+t*.08)*Math.min(b*.15,4.5)}const p=Math.exp(-Math.pow(e/30,2));let x=u*(1-p*.75),M=0,v=null;if(this.map.mode==="staged"&&this.chunkProvider&&e<-20&&(v=this.chunkProvider(e),v&&v.kind!=="surf")){const b=this._chunkSculpt(a,e,v,u);b&&(M=b.add,x*=b.rollMul)}let w=0;if(v&&v.kind==="surf"){const b=v.zStart-e,T=e-v.zEnd;if(b>2&&T>6){const R=Math.min(1,(b-2)/12),S=Math.min(1,(T-6)/16),y=Math.min(R,S),A=y*y*(3-2*y),L=Math.max(0,1-Math.pow(a/(jt.CANYON_HALF_WIDTH*1.15),4));w=-72*A*L}}return n+x+m+_+w+M}getNormal(t,e,i=new N){const s=this.getHeight(t-.65,e),a=this.getHeight(t+.65,e),o=this.getHeight(t,e-.65),l=this.getHeight(t,e+.65);return i.set(s-a,2*.65,o-l).normalize(),i}update(t){const e=Math.floor(-t/this.chunkLength),i=e-jt.CHUNKS_BEHIND,n=e+jt.CHUNKS_AHEAD;for(const[s,a]of this.chunks.entries())if(s<i||s>n){this.scene.remove(a),a.geometry.dispose(),this.chunks.delete(s);const o=this.peakGroups.get(s);o&&(this.scene.remove(o),o.traverse(l=>{l.geometry&&l.geometry.dispose()}),this.peakGroups.delete(s))}for(let s=i;s<=n;s++)this.chunks.has(s)||this._createChunk(s)}_createChunk(t){const e=-t*this.chunkLength,i=e-this.chunkLength,n=(e+i)*.5,s=this.getValleyCenterX(n),a=new ae,o=this.segX+1,l=this.segZ+1,c=o*l,h=new Float32Array(c*3),d=new Float32Array(c*3),u=new Float32Array(c*2),f=this.map.terrainColors,m=new pt(f.bright),_=new pt(f.shadow),g=new pt(f.track),p=new pt(f.rock),x=new pt(2045524),M=new pt(1641267),v=new pt(7018508),w=new pt(604985),b=[x,M,v,w,new pt(2771576),new pt(3811950),new pt(855859),new pt(7227920),new pt(1380423)],T=new pt;let R=0;for(let L=0;L<l;L++){const P=L/this.segZ,I=e-P*this.chunkLength,k=this.getValleyCenterX(I),O=this.map.slopeGrade??jt.SLOPE_GRADE;for(let W=0;W<o;W++){const tt=(W/this.segX-.5)*this.width,nt=k+tt,q=this.getHeight(nt,I);h[R*3]=nt,h[R*3+1]=q,h[R*3+2]=I,u[R*2]=tt/22,u[R*2+1]=I/22;const mt=Math.abs(tt),Nt=Math.sin(nt*.17+I*.19)*.5+.5,et=I*O-q;if(this.map.mode==="staged"&&et>10){const dt=this.chunkProvider?this.chunkProvider(I):null,ct=dt&&dt.surfThemeIdx!==void 0?dt.surfThemeIdx:0,Dt=b[Math.max(0,Math.min(8,ct|0))],Ut=Math.min(1,(et-10)/36);T.copy(p).lerp(Dt,Ut)}else if(mt>jt.CANYON_HALF_WIDTH+6){const dt=Math.min(1,(mt-(jt.CANYON_HALF_WIDTH+6))/24);T.copy(_).lerp(p,dt*(.55+Nt*.35))}else mt<14?T.copy(m).lerp(g,.2+Nt*.14):T.copy(m).lerp(_,Nt*.38);d[R*3]=T.r,d[R*3+1]=T.g,d[R*3+2]=T.b,R++}}const S=[];for(let L=0;L<this.segZ;L++)for(let P=0;P<this.segX;P++){const I=L*o+P,k=I+1,O=(L+1)*o+P,W=O+1;S.push(I,k,O),S.push(k,W,O)}a.setAttribute("position",new ge(h,3)),a.setAttribute("color",new ge(d,3)),a.setAttribute("uv",new ge(u,2)),a.setIndex(S),a.computeVertexNormals();const y=new it(a,this.terrainMat);y.receiveShadow=!0,this.scene.add(y),this.chunks.set(t,y);const A=this._createFlankPeaks(t,n,s);this.scene.add(A),this.peakGroups.set(t,A)}_createFlankPeaks(t,e){const i=new Zt,n=Math.abs(t*73856093+19349663),s=this.map.slopeGrade??jt.SLOPE_GRADE,a=this.map.terrainColors,o=l=>{const c=Math.sin(n+l*127.1)*43758.5453;return c-Math.floor(c)};for(let l=-1;l<=1;l+=2)for(let c=0;c<2;c++){const h=e+(o(l*10+c*3)-.5)*this.chunkLength,d=jt.CANYON_HALF_WIDTH+95+o(l*20+c*7)*90,u=this.getValleyCenterX(h)+l*d,f=h*s-15,m=58+o(l*30+c*5)*48,_=115+o(l*40+c*11)*110,g=new Ze(m,_,6,3),p=g.attributes.position,x=new Float32Array(p.count*3),M=new pt(a.peakSnow),v=new pt(a.peakTint),w=new pt(a.rock),b=new pt;for(let R=0;R<p.count;R++){const S=p.getX(R),y=p.getY(R),A=p.getZ(R),L=(y+_*.5)/_;if(L<.96&&L>.05){const P=Math.sin(S*.13+A*.17+c)*.12*m*(1-L);p.setX(R,S+P),p.setZ(R,A-P*.7)}L>.58?b.copy(M).lerp(v,(L-.58)*.75):b.copy(w).lerp(M,Math.max(0,(L-.32)/.26)),x[R*3]=b.r,x[R*3+1]=b.g,x[R*3+2]=b.b}g.setAttribute("color",new ge(x,3)),g.computeVertexNormals();const T=new it(g,this.peakMat);T.position.set(u,f+_*.42,h),T.rotation.y=o(l*50+c)*Math.PI,i.add(T)}return i}reset(){for(const t of this.chunks.values())this.scene.remove(t),t.geometry.dispose();this.chunks.clear();for(const t of this.peakGroups.values())this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose()});this.peakGroups.clear()}}const Ns=["gold","cyan","magenta","mint"];function vn(r,t,e,i,n,s=0){const a=r.rand(901+s)*Math.PI*2,o=r.rand(947+s)*Math.PI*2;return l=>t*Math.sin(l/i+a)+e*Math.sin(l/n+o)}function Xi(r,t,e,{step:i,gateHalf:n,swingBase:s,swingVar:a,offset:o=0,gates:l=!0,flip:c=!1,sway:h=null,offsetFn:d=null}){const{zStart:u}=t,{rand:f,playLen:m,safeStart:_}=e;let g=c?-e.curSide:e.curSide;const p=[];for(let x=_;x<=m-22;x+=i){const M=u-x,v=r.terrain.getValleyCenterX(M),w=h?h(x):0,b=d?d(x):o,T=v+b+w+g*(s+f(x+o)*a);p.push({x:T,z:M,halfWidth:n}),l&&r._addSlalomGate(T,M,g>0,n),g*=-1}return p}function fi(r,t){return-r.terrain.getValleySlopeX(t-12)*.72}function Zm(){const r=[];return{list:r,free(t,e,i,n,s=0,a=0){for(const o of r)if(t+s>o.endZ&&e-s<o.startZ&&Math.abs(i-o.x)<n+o.halfW+a)return!1;return!0},add(t,e,i,n){r.push({startZ:t,endZ:e,x:i,halfW:n})}}}function Km(r,t,e,i={}){const{length:n=20,halfWidth:s=7,peakHeight:a=5.6,rot:o=0,rings:l=1,ringY:c=9.6}=i;r._addRamp({type:"kicker",x:t,z:e,length:n,halfWidth:s,peakHeight:a,elevOffset:-.3,rotY:o,lipLift:0});const h=e-n-6;for(let d=0;d<l;d++){const u=h-d*7;r._addRing(t,r.terrain.getHeight(t,u)+c+d*3.4,u)}}function $m(r,t){return r+6+Math.max(0,t-1)*7+4}function xn(r,t,e,i,n,s=95){const a=n.length||20,o=n.rings||1,l=n.halfWidth||7,c=i-$m(a,o);return t.free(i,c,e,l,s)?(Km(r,e,i,n),t.add(i,c,e,l),!0):!1}function Ur(r,t,e,i,n=95){const s=e.z-e.length;return t.free(e.z,s,e.x,i,n)?(r._addRail(e),t.add(e.z,s,e.x,i),!0):!1}function al(r,t,e,i,n,s,a,o=130){const{zStart:l}=t,{rand:c,playLen:h,trailCorridors:d}=e;for(let u=0;u<n;u++){let f=Math.round(Math.max(90,Math.min(h-200,h*s[u%s.length])));const m=(u+(c(71)>.5?1:0))%2===0?1:-1,_=[18,24,30][Math.floor(c(f+9)*3)],g=r._sampleTrailX(i,l-f)+m*30;let p=!1;for(let M=0;M<8;M++){const v=l-f;if(a.free(v+40,v-_-70,g,12,o*.4)){p=!0;break}if(f+=45,f>h-160)break}if(!p)continue;const x=l-f;a.add(x+40,x-_-70,g,12),r._addForestSideRailPath(i,x,m,{type:"log",shape:c(f+5)>.5?"c_rail":"straight",curveDir:c(f+19)>.5?1:-1,length:_,height:1.05},d)}}function Mn(r,t,e,i){r._scatterTerrainStage(t.zStart-(t.index===0?30:14),e.zPlayEnd,e.trailCorridors,{mode:i,stageIdx:t.stageIdx,diff:t.diff})}function Jm(r,t,e){const i=r.slice();for(let n=i.length-1;n>0;n--){const s=Math.floor(t(e+n*13.7)*(n+1));[i[n],i[s]]=[i[s],i[n]]}return i}function jm(r,t,e){const{zStart:i,stageIdx:n,diff:s,downhillThemeIdx:a}=t,{rand:o,playLen:l,trailCorridors:c}=e,h=r.terrain,d=Zm();switch(a){case 5:{const u=vn(e,16,7,150,62,5),f=Xi(r,t,e,{step:90,gateHalf:8.5,swingBase:5,swingVar:6,sway:u});r._addTrailRibbon(f),c.push(f);let m=0,_=o(55)>.5?1:-1;for(let g=90;g<=l-90;g+=125+Math.floor(o(g+3)*20)){const p=i-g,x=h.getValleyCenterX(p),M=m%4;if(M===0||M===2){_*=-1;const v=40+Math.floor(o(g+7)*14),w=x+_*30,b=p-v;d.free(p,b,w,9,95)&&(r._addRamp({type:_<0?"left_ramp":"right_ramp",x:w,z:p,length:v,halfWidth:9,peakHeight:7+o(g+11)*2.5,elevOffset:-.3,rotY:fi(r,p),lipLift:0}),d.add(p,b,w,9))}else if(M===1){const v=r._sampleTrailX(f,p),w=o(g+17);xn(r,d,v,p,{length:Math.round(20+w*8),halfWidth:7+w*2,peakHeight:+(5.8+w*2.2).toFixed(1),rot:fi(r,p),rings:1,ringY:10.5})}else{const v=-_;Ur(r,d,{type:"steel",shape:(m>>2)%2?"rainbow":"box",colorVariant:Ns[(m+n)%4],curveDir:v,x:x+v*36,z:p,length:30,height:1.2+(o(g+5)>.6?.5:0),rotY:fi(r,p)},4)}m++}return Mn(r,t,e,"powder_bowl"),!0}case 6:{const u=vn(e,14,6,140,58,6),f=Xi(r,t,e,{step:85,gateHalf:8,swingBase:4,swingVar:5,sway:u});r._addTrailRibbon(f),c.push(f);const m=Jm(["s_rail","dfd","battleship","double_barrel","rainbow","c_rail","box","straight"],o,600),_={s_rail:36,dfd:34,battleship:32,double_barrel:30,rainbow:28,c_rail:30,box:22,straight:34};let g=0,p=0;for(let x=85;x<=l-90;x+=120+Math.floor(o(x)*11)){const M=i-x,v=r._sampleTrailX(f,M),w=fi(r,M);if(p%3===2)xn(r,d,v,M,{length:20,halfWidth:7,peakHeight:5.6,rot:w});else{const b=m[g%8],T=Ns[(g+n)%4];if(b==="c_rail"&&g%2===0)d.free(M,M-30,v,11,95)&&(r._addRail({type:"steel",shape:b,colorVariant:T,curveDir:1,x:v-7,z:M,length:30,height:1.25,rotY:w}),r._addRail({type:"steel",shape:b,colorVariant:Ns[(g+1)%4],curveDir:-1,x:v+7,z:M,length:30,height:1.25,rotY:w}),d.add(M,M-30,v,11));else if(b==="double_barrel"){const R=M-28-22;d.free(M,R,v,17,95)&&(r._addRail({type:"steel",shape:b,colorVariant:T,curveDir:1,x:v-11,z:M,length:_[b],height:1.3,rotY:w}),r._addRail({type:"steel",shape:"box",colorVariant:Ns[(g+2)%4],curveDir:1,x:v+11,z:M-28,length:22,height:1.1,rotY:w}),d.add(M,R,v,17))}else Ur(r,d,{type:"steel",shape:b,colorVariant:T,curveDir:o(x+23)>.5?1:-1,x:v,z:M,length:_[b],height:1.25,rotY:w},5);g++}p++}return Mn(r,t,e,"powder_bowl"),!0}case 7:{const u=vn(e,14,8,120,48,7),f=Math.max(6.4,8.4-s*1.6),m=Xi(r,t,e,{step:52,gateHalf:f,swingBase:7,swingVar:9,sway:u});m.forEach((_,g)=>{_.halfWidth=f+Math.sin(g*.7+e.rand(31)*6)*1.2}),r._addTrailRibbon(m),c.push(m);for(let _=170;_<=l-120;_+=220+Math.floor(o(_)*30)){const g=i-_,p=(Math.floor(_/220)%2?1:-1)*(5+o(_+2)*3),x=r._sampleTrailX(m,g)+p;xn(r,d,x,g,{length:18,halfWidth:6,peakHeight:5+o(_+4),rot:fi(r,g),rings:2,ringY:9.4},130)}return al(r,t,e,m,l>800?2:1,[.3,.7],d,130),Mn(r,t,e,"boulder_field"),!0}case 8:{const u=vn(e,20,6,170,70,8),f=Xi(r,t,e,{step:100,gateHalf:9,swingBase:4,swingVar:6,sway:u});r._addTrailRibbon(f),c.push(f);let m=0;for(let _=130;_<=l-150;_+=170+m%3*14){const g=i-_,p=r._sampleTrailX(f,g),x=Math.min(1,m/4);xn(r,d,p,g,{length:Math.round(22+x*4),halfWidth:7.5+x*1.5,peakHeight:+(6.4+x*1).toFixed(1),rot:fi(r,g),rings:2+(x>.7?1:0),ringY:12},100),m++}return Mn(r,t,e,"powder_bowl"),!0}case 9:{const u=o(913)*Math.PI*2,f=vn(e,10,5,140,60,9),m=v=>Math.sin(Math.max(0,Math.min(1,v/l))*Math.PI),_=v=>-(8+24*m(v))+f(v)*.6+Math.sin(v/95+u)*4,g=v=>8+24*m(v)+f(v)*.6+Math.sin(v/80+u+1.7)*4,p=Xi(r,t,e,{step:46,gateHalf:6.2,swingBase:2.5,swingVar:4,offsetFn:_}),x=Xi(r,t,e,{step:70,gateHalf:8.2,swingBase:2.5,swingVar:5,offsetFn:g,flip:!0,offset:1});r._addTrailRibbon(p),r._addTrailRibbon(x),c.push(p,x);let M=0;for(let v=190;v<=l-120;v+=240){const w=i-v,b=M%2?x:p,T=r._sampleTrailX(b,w);xn(r,d,T,w,{length:19,halfWidth:6,peakHeight:5.2,rot:fi(r,w)},130),M++}return al(r,t,e,x,l>800?2:1,[.35,.72],d,130),Mn(r,t,e,"dense_timber"),!0}case 10:{const u=vn(e,12,8,110,38,10),f=Math.round(36-s*6),m=Xi(r,t,e,{step:f,gateHalf:Math.max(4.6,6.4-s*1.6),swingBase:6,swingVar:6,sway:u});m.forEach((g,p)=>{p%7===5&&(g.x+=p%2?6:-6)}),r._addTrailRibbon(m),c.push(m),[.33,.7].forEach(g=>{const p=i-Math.round(l*g),x=r._sampleTrailX(m,p);xn(r,d,x,p,{length:20,halfWidth:6.4,peakHeight:5.4,rot:fi(r,p)},100)});let _=0;for(let g=230;g<=l-150;g+=260){const p=i-g,x=_%2?1:-1;Ur(r,d,{type:"steel",shape:_%2?"rainbow":"straight",colorVariant:_%2?"mint":"cyan",curveDir:x,x:h.getValleyCenterX(p)+x*42,z:p,length:28,height:1.2,rotY:fi(r,p)},4,60),_++}return Mn(r,t,e,"chute_slalom"),!0}default:return!1}}function Qm(r,t,e){const i=t.surfThemeIdx;if(i<4||i>8)return null;const{diff:n}=t,{rand:s,nomY:a,rampHalfW:o,rampPeakH:l,gapScale:c,sideSpread:h,zStopFilling:d}=e;let{zCur:u,side:f}=e;const m=r.terrain,_=b=>m.getValleyCenterX(b),g=b=>-m.getValleySlopeX(b)*.72,p=u-d,x=(b,T,R)=>r._addRing(b,a(T)+R,T),M=Math.min(35,Math.max(21,c)),v=(b,T,R,S,y,A,L,P,I)=>r._addRamp({type:b,x:T,z:R,length:S,halfWidth:y,peakHeight:A,elevOffset:L,floating:!0,rotY:P,lipLift:I}),w=(b,T,R)=>Math.max(T,Math.min(R,b));if(i===4){const b=Math.round(42+s(40)*20-n*4),T=Math.max(30,Math.min(w(b,42,62),Math.max(30,p))),R=u-T*.5,S=(6+s(41)*6)*f,y=-5.2-s(42)*1.4,A=Math.max(6.4,o-2.4),L=g(R)-f*(.06+s(43)*.06);v("wedge",_(R)+S,u,T,A,A*1.15,y,L,1.3);const P=u-T*.5;x(_(P)+S,P,7.4);const I=u-T-M*.5;x(_(I)+S*.3,I,7.2),u-=T+M,f*=-1}else if(i===5){const b=Math.min(Math.round(72-n*8),Math.max(44,p)),T=u-b*.5,R=Math.sin(s(51)*6.283+b*.1),S=Math.max(8,o-1.2),y=Math.max(S+2.8,h*.65+3)+(R*.5+.5)*3.8,A=g(T),L=f*(.05+s(52)*.05);v("left_ramp",_(T)+y,u,b,S,l,-6,A+L,1.2),v("right_ramp",_(T)-y,u,b,S,l,-6,A+L,1.2);for(const P of[.25,.55,.85]){const I=u-b*P;x(_(I)+Math.sin(P*6+s(53)*6.283)*2,I,8)}u-=b+M,f*=-1}else if(i===6){const b=Math.min(Math.round(66-n*8),Math.max(44,p)),T=u-b*.5,R=g(T),S=Math.max(7.2,o-2),y=Math.min(14,o+1),A=_(T)+f*(h+3);let L=_(T)-f*8.5;const P=Math.max(18,S+y+2);Math.abs(A-L)<P&&(L=A-f*P),v(f>0?"left_ramp":"right_ramp",A,u,b,S,l+1.5,-4.6,R+f*.03,1.4);for(const k of[.35,.7]){const O=u-b*k;x(A-f*2,O,10),x(A+f*1,O-3,10.4)}const I=Math.max(40,b-8);v("wedge",L,u-4,I,y,Math.min(16,y*1.1),-6.6,R,1.1),u-=b+M,f*=-1}else if(i===7){const T=3+Math.floor(s(71)*2.999),R=Math.max(1,Math.floor((p-M)/38)),S=Math.min(T,R),y=.08+s(72)*.06+n*.03;let A=_(u)+f*9,L=u,P=g(L);for(let k=0;k<S;k++){v(f>0?"left_ramp":"right_ramp",A,L,40,o,l,-5.8,P,k===S-1?1.3:.4),(k===1||k===S-1)&&x(A-Math.sin(P)*40*.5-f*Math.cos(P)*4.5,L-Math.cos(P)*40*.5+f*Math.sin(P)*4.5,7.2),A-=Math.sin(P)*38,L-=Math.cos(P)*38;const O=g(L)+w((_(L)-A)*.012,-.35,.35)-f*y*(k+1)*.5;P+=w(O-P,-.2,.2)}const I=L-M*.5;x(A-Math.sin(P)*M*.5,I,7.4),u=Math.min(L-M,u-20),f*=-1}else{const b=Math.min(Math.round(46-n*4),Math.max(38,p)),T=u-b*.5,R=g(T)+f*(.1+s(81)*.1),S=_(T)+f*(5+s(82)*3);v("wedge",S,u,b,o,l,-5.8,R,1.4);const y=n>.5?3:2,A=u-b,L=S-Math.sin(R)*b*.5;for(let P=1;P<=y;P++){const I=P/(y+1),k=A-M*I,O=L-Math.sin(R)*M*I;x(O,k,7.4+Math.sin(I*Math.PI)*1.2-P*.2)}u-=b+M,f*=-1}return{zCur:u,side:f}}new oe;class t0{constructor(t={}){this.m=t,this._sharedGeos=new Set,this._ownMats=[],this._g={},this._buildMaterials(),this._buildGeometries()}isSharedGeo(t){return this._sharedGeos.has(t)}setGraphicsMode(t){const e=t==="enhanced";this._barkTex&&(this._birchMat.roughness=e?.75:.9),this._iceMat.roughness=e?.15:.35,this._iceMat.opacity=e?.72:.85,this._snowMat.roughness=e?.7:.9}_own(t){return this._ownMats.push(t),t}_buildMaterials(){const t=document.createElement("canvas");t.width=64,t.height=128;const e=t.getContext("2d");e.fillStyle="#ece8df",e.fillRect(0,0,64,128);let i=7;const n=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<14;a++){const o=n()*128,l=8+n()*30,c=n()*64;e.fillStyle=`rgba(35,30,28,${.35+n()*.4})`,e.fillRect(c,o,l,1+n()*2),c+l>64&&e.fillRect(c-64,o,l,2)}const s=new ss(t);s.wrapS=s.wrapT=ki,s.colorSpace=Ce,this._barkTex=s,this._birchMat=this._own(new Ct({map:s,roughness:.9,metalness:0})),this._goldMat=this._own(new Ct({color:14263866,roughness:.85,flatShading:!0})),this._goldMat2=this._own(new Ct({color:15254378,roughness:.85,flatShading:!0})),this._snagMat=this._own(new Ct({color:8223348,roughness:.95,flatShading:!0})),this._erraticMat=this._own(new Ct({color:8295336,roughness:.8,flatShading:!0})),this._spruceMat=this._own(new Ct({color:997927,roughness:.9,flatShading:!0})),this._juniperMat=this._own(new Ct({color:4156234,roughness:.9,flatShading:!0})),this._fenceMat=this._own(new Ct({color:9071173,roughness:.95,flatShading:!0})),this._snowMat=this._own(new Ct({color:16185855,roughness:.9,flatShading:!0})),this._iceMat=this._own(new Ct({color:11066623,roughness:.35,metalness:.1,transparent:!0,opacity:.85,flatShading:!0}))}_reg(t){return this._sharedGeos.add(t),t}_displaced(t,e,i){const n=t.attributes.position,s=new Map;let a=i;const o=()=>(a=a*16807%2147483647)/2147483647;for(let l=0;l<n.count;l++){const c=`${n.getX(l).toFixed(3)},${n.getY(l).toFixed(3)},${n.getZ(l).toFixed(3)}`;let h=s.get(c);h===void 0&&(h=1+(o()-.5)*e,s.set(c,h)),n.setXYZ(l,n.getX(l)*h,n.getY(l)*h,n.getZ(l)*h)}return t.computeVertexNormals(),t}_buildGeometries(){const t=this._g,e=i=>this._reg(i);t.tier=e(new Ze(1,1,7,1)),t.tierSkirt=e(new Ze(1,1,8,1,!0)),t.trunk=e(new Ue(.7,1,1,6,1)),t.branch=e(new Ue(.4,1,1,5,1)),t.puff=e(new $n(1,0)),t.blob=e(new $n(1,1)),t.cap=e(new Ln(1,8,4,0,Math.PI*2,0,Math.PI*.5)),t.ringTop=e(new Ue(1,1,.08,10)),t.stump=e(new Ue(.85,1,1,9,1)),t.boulders=[1,2,3].map(i=>e(this._displaced(new $n(1,1),.45,11*i+3))),t.spire=e(this._displaced(new Ue(.35,1,1,6,3),.3,97)),t.slab=e(this._displaced(new Gt(1,.25,.7,2,1,2),.18,41)),t.shard=e(new Ze(.4,1,5,1)),t.drift=e(this._displaced(new Ln(1,10,6,0,Math.PI*2,0,Math.PI*.5),.2,5))}_mesh(t,e,i=!1){const n=new it(t,e);return n.castShadow=i,n}_put(t,e,i,n,s,a,o){const l=this._mesh(e,i,o);return l.position.set(n[0],n[1],n[2]),l.scale.set(s[0],s[1],s[2]),a&&l.rotation.set(a[0],a[1],a[2]),t.add(l),l}_shadow(t,e,i){if(!this.m.contactShadowMat||!this.m.shadowDiscGeo)return;const n=new it(this.m.shadowDiscGeo,this.m.contactShadowMat);n.position.y=.08,n.scale.setScalar(e*1.5),n.userData.isContactShadow=!0,n.visible=!!i,n.castShadow=!1,n.receiveShadow=!1,t.add(n)}createTree(t,e=1,i=.5,n=.5,s=!1){const a=new Zt,o=this.m,l=this._g,c=e,h=o.trunkMat||this._fenceMat,d=o.pineMat||this._spruceMat,u=o.pineMatAlt||d,f=o.pineSnowMat||this._snowMat;let m=1,_=5;const g=new Zt;a.add(g);const p=(v,w,b,T,R,S,y,A)=>{for(let P=0;P<v;P++){const I=P/Math.max(1,v-1),k=T+(R-T)*I,O=(b-w)/v*(1.5+y),W=w+(b-w)*I+O*.3;if(this._put(g,l.tier,S[P%S.length],[0,W,0],[k,O,k],[0,P*.9+i*6,0],P>=v-2),s&&P<v-1){const G=this._put(g,l.tier,f,[0,W+O*.06,0],[k*.82,O*.8,k*.82],[0,P,0]);G.userData.enhancedOnly=!0}}return this._put(g,l.tier,f,[0,b+.5,0],[R*1.15+.1,A,R*1.15+.1],null,!0)};switch(t){case"pine_tall":{const v=9+i*2;this._put(g,l.trunk,h,[0,(v*.3-1.4)/2,0],[.38,v*.3+1.4,.38],null,!0),p(5,1.2,v-2.2,1.7,.6,[this._spruceMat,d],.2,1.3),g.rotation.set((i-.5)*.07,0,(n-.5)*.07),m=1.1,_=v;break}case"pine_wide":{const v=6+i*1.5;this._put(g,l.trunk,h,[0,(1.8-1.4)/2,0],[.6,3.2,.6],null,!0),p(3,.9,v-2.6,3.4,1.3,[d,u],.9,1.8),m=2.6,_=v;break}case"pine_dead":{const v=6+i*2.5;this._put(g,l.trunk,this._snagMat,[0,(v-1.4)/2,0],[.5,v+1.4,.5],[0,0,(n-.5)*.1],!0);const w=3+(n>.5?1:0);for(let b=0;b<w;b++){const T=b*2.4+i*6,R=v*(.45+.13*b),S=2.2-b*.3;this._put(g,l.branch,this._snagMat,[Math.cos(T)*S*.4,R+S*.3,Math.sin(T)*S*.4],[.16,S,.16],[Math.sin(T)*1,0,-Math.cos(T)*1],b<2),this._put(g,l.branch,this._snagMat,[Math.cos(T)*S*.85,R+S*.7,Math.sin(T)*S*.85],[.1,S*.5,.1],[Math.sin(T)*.4,0,-Math.cos(T)*.4+.4*(b%2?1:-1)])}m=.9,_=v;break}case"birch":{const v=6+i*1.5;this._put(g,l.trunk,this._birchMat,[0,(v*.8-1.4)/2,0],[.22,v*.8+1.4,.22],null,!0),g.rotation.set((n-.5)*.08,0,(i-.5)*.08);const w=[this._goldMat,this._goldMat2,this._goldMat];for(let b=0;b<5;b++){const T=b*2.2+n*5,R=b/4,S=1.5-R*.6;if(this._put(g,l.puff,w[b%3],[Math.cos(T)*.5*(1-R),v*(.5+R*.42),Math.sin(T)*.5*(1-R)],[S,S*.75,S],[T,T,0],b<3),s&&b%2===0){const y=this._put(g,l.cap,f,[Math.cos(T)*.5*(1-R),v*(.5+R*.42)+S*.45,Math.sin(T)*.5*(1-R)],[S*.7,S*.35,S*.7]);y.userData.enhancedOnly=!0}}m=1.2,_=v;break}case"shrub":{const v=[this._juniperMat,d];for(let w=0;w<4;w++){const b=w*1.7+i*6,T=w===0?0:.5,R=w===0?.9:.6+n*.2;this._put(g,l.blob,v[w%2],[Math.cos(b)*T,.3+R*.2,Math.sin(b)*T],[R,R*.8,R],[b,b,0],w===0)}this._put(g,l.cap,f,[0,.95,0],[.8,.4,.8]),m=.65,_=2,g.scale.set(1,1,1);break}case"stump":{const v=1.5+i*.3;this._put(g,l.stump,h,[0,(v-1.4)/2,0],[.8,v+1.4,.8],[(n-.5)*.08,0,0],!0),this._put(g,l.ringTop,this._birchMat===null?f:h,[0,v+.02,0],[.78,1,.78]),this._put(g,l.cap,f,[.05,v+.05,0],[.7,.3,.7]),m=.85,_=1.8;break}default:return this.createTree("pine_tall",e,i,n,s)}a.scale.setScalar(c);const x={mesh:a,radius:m*c,height:_*c,type:"tree",groundOffset:0};this._shadow(a,m,s);const M=a.children[a.children.length-1];return M&&M.userData.isContactShadow&&(M.position.y=.08/c),x}createRock(t,e=1,i=.5,n=.5,s=!1){const a=new Zt,o=this.m,l=this._g,c=e,h=o.rockMat||this._snagMat,d=this._snowMat,u=l.boulders[Math.floor(i*2.999)];let f=1.5,m=2;const _=(p,x,M,v)=>this._put(a,l.cap,d,[p,x,M],[v,v*.45,v]);switch(t){case"boulder_round":{this._put(a,u,h,[0,1.6*.35,0],[1.6,1.6*.85,1.6],[n,i*6,0],!0),_(0,1.6*.35+1.6*.55,0,1.6*.75),f=1.6,m=1.6*1.4;break}case"boulder_slab":{this._put(a,l.slab,o.rockMat?h:this._snagMat,[0,.9,0],[4.2,3.2,3.2],[.18,i*6,.35+n*.2],!0),_(.2,1.7,0,1.3).scale.y*=.5,f=2.2,m=2.2;break}case"spire_rock":{const p=6+i*3;this._put(a,l.spire,h,[0,p/2-1,0],[1.5,p+2,1.5],[(n-.5)*.15,i*6,0],!0),this._put(a,u,h,[1.2,.3,.4],[.9,.7,.9],[i,n,0]),f=1.3,m=p-1;break}case"rock_cluster":{this._put(a,u,h,[0,.6,0],[1.5,1.2,1.5],[0,i*6,0],!0),_(0,1.3,0,1.1);const p=2+(n>.5?1:0);for(let x=0;x<p;x++){const M=x*2.3+i*6,v=1.9+x*.2,w=.55+(x*.37+n)%.4;this._put(a,l.boulders[(x+1)%3],h,[Math.cos(M)*v,w*.1,Math.sin(M)*v],[w,w*.7,w],[M,M,0])}f=2.4,m=2;break}case"ice_boulder":{if(this._put(a,u,this._erraticMat,[0,1.5*.35,0],[1.5,1.5*.9,1.5],[n,i*6,0],!0),_(0,1.5*.35+1.5*.6,0,1.5*.7),o.iceCrystalMat){const x=this._put(a,l.shard,o.iceCrystalMat,[1.0499999999999998,.8999999999999999,.3],[.5,1.4,.5],[.3,0,-.5]);x.userData.enhancedOnly=!0,x.visible=!!s}f=1.5,m=1.5*1.5;break}case"snow_mound":{this._put(a,l.drift,d,[0,-.2,0],[1.8,1.8*.9,1.8],[0,i*6,0],!0),this._put(a,u,h,[1.8*.55,.1,.2],[.7,.6,.7],[n,i,0],!0),f=1.8,m=1.8*.8;break}default:return this.createRock("boulder_round",e,i,n,s)}a.scale.setScalar(c),this._shadow(a,f,s);const g=a.children[a.children.length-1];return g&&g.userData.isContactShadow&&(g.position.y=.08/c),{mesh:a,radius:f*c,height:m*c,type:"rock",groundOffset:0}}createAmbientProp(t,e=1,i=.5,n=.5){const s=new Zt,a=this._g;if(t==="glacier_shard"){const o=3+Math.floor(n*3),l=this.m.iceCrystalMat||this._iceMat;for(let c=0;c<o;c++){const h=c*2.1+i*6,d=1.2+(c*.53+i)%1*1.6;this._put(s,a.shard,l,[Math.cos(h)*.5*c*.6,d*.4-.2,Math.sin(h)*.5*c*.6],[.7,d,.7],[Math.sin(h)*.4,h,Math.cos(h)*.4])}}else this._put(s,a.drift,this._snowMat,[0,-.15,0],[3.2+i*1.5,.7,1.1+n*.5],[0,n*3.14,0]);return s.scale.setScalar(e),s}dispose(){for(const t of this._sharedGeos)t.dispose();this._sharedGeos.clear();for(const t of this._ownMats)t.dispose();this._ownMats.length=0,this._barkTex&&this._barkTex.dispose()}}class e0{constructor(t,e){this.scene=t,this.terrain=e,this.map=pe.glacier,this.startPlatform=null,this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.chunkLock=null,this._weatherState="clear",this._weatherHoldLeft=1,this.nextSpawnZ=-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.random()*1e4,this.graphicsMode="enhanced",this._upVec=new N(0,1,0),this._tmpNormal=new N,this._tmpQuat=new tn,this._initMaterials(),this._initSharedGeometries(),this._initProps(),this._applyMapMaterials(),this.terrain&&typeof this.terrain.setChunkProvider=="function"&&this.terrain.setChunkProvider(i=>this.getChunkAtZ(i))}setMap(t){this.map=t||pe.glacier,this._applyMapMaterials(),this.reset()}setChunkLock(t){this.chunkLock=t||null}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,this.props&&this.props.setGraphicsMode(e);const i=e==="enhanced";this._applyGraphicsModeMaterials(),this._updatePineAltColor();for(let n=0;n<this.decorations.length;n++)this.decorations[n].mesh.traverse(a=>{if(a.userData&&typeof a.userData.abyssThemeIdx=="number"){const o=a.userData.abyssThemeIdx;o===0&&(a.visible=i),a.material=i?this._chasmShaderMats[o]:this._chasmClassicMats[o]}a.userData&&a.userData.isContactShadow&&(a.visible=i)});for(let n=0;n<this.obstacles.length;n++)this.obstacles[n].mesh.traverse(a=>{a.userData&&(a.userData.isContactShadow||a.userData.enhancedOnly)&&(a.visible=i)})}_buildSurfTexture(t){const e=document.createElement("canvas");e.width=256,e.height=512;const i=e.getContext("2d"),n=i.createLinearGradient(0,0,256,0);n.addColorStop(0,t.grad0),n.addColorStop(.5,t.grad1),n.addColorStop(1,t.grad2),i.fillStyle=n,i.fillRect(0,0,256,512),i.strokeStyle=t.chevron,i.lineWidth=6;for(let a=32;a<512;a+=64)i.beginPath(),i.moveTo(28,a+22),i.lineTo(128,a-14),i.lineTo(228,a+22),i.stroke();i.fillStyle=t.rail,i.fillRect(0,0,12,512),i.fillRect(244,0,12,512);const s=new ss(e);return s.wrapS=ki,s.wrapT=ki,s.repeat.set(1,3),s}_initMaterials(){this.surfTex=null,this.surfIceMat=new Ct({roughness:.15,metalness:.2,emissive:new pt(803428),emissiveIntensity:.48}),this.surfEdgeMat=new Ct({color:6484735,emissive:2545919,emissiveIntensity:.9,roughness:.2}),this.surfBaseMat=new Ct({color:6066099,roughness:.65,metalness:.08,flatShading:!0,side:Pe}),this.deckMat=new Ct({color:14479103,roughness:.35,metalness:.15}),this.deckFrameMat=new Ct({color:1979727,roughness:.55,metalness:.35}),this.kickerMat=new Ct({color:15661055,roughness:.55,flatShading:!0,side:Pe}),this.kickerLipMat=new Ct({color:16747563,emissive:16736768,emissiveIntensity:.45,roughness:.35}),this.ringMat=new Ct({color:16764736,emissive:16751872,emissiveIntensity:.85,roughness:.2,metalness:.4}),this.ringHitMat=new Ct({color:5111736,emissive:2293674,emissiveIntensity:1,roughness:.2}),this._basePineHex=1920318,this.trunkMat=new Ct({color:4928550,roughness:.9}),this.pineMat=new Ct({color:1920318,roughness:.82,flatShading:!0}),this.pineMatAlt=new Ct({color:1391921,roughness:.85,flatShading:!0}),this.pineSnowMat=new Ct({color:15661055,roughness:.72,flatShading:!0}),this.rockMat=new Ct({color:6056828,roughness:.88,flatShading:!0}),this.crystalMat=new Ct({color:16732120,emissive:8132008,emissiveIntensity:.55,roughness:.18,metalness:.35,flatShading:!0}),this.iceCrystalMat=new Ct({color:5636048,emissive:1014376,emissiveIntensity:.48,roughness:.18,metalness:.3,flatShading:!0}),this.cloudMat=new Ct({color:16054783,emissive:9222368,emissiveIntensity:.28,roughness:.9,flatShading:!0,transparent:!0,opacity:.88}),this.neonVoidMat=new Ct({color:2362186,emissive:12066815,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.82}),this.lavaMat=new Ct({color:16729344,emissive:16726784,emissiveIntensity:.92,roughness:.35}),this.auroraVoidMat=new Ct({color:736570,emissive:2025114,emissiveIntensity:.58,roughness:.25,transparent:!0,opacity:.82}),this.trailRibbonMat=new Qn({color:6484735,transparent:!0,opacity:.28,side:Pe,depthWrite:!1}),this.floatingHullMat=new Ct({color:1452866,emissive:863045,emissiveIntensity:.35,roughness:.4,metalness:.45,flatShading:!0,side:Pe}),this.steelRailMat=new Ct({color:16762939,emissive:16747520,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.steelRailCyanMat=new Ct({color:6222591,emissive:1755391,emissiveIntensity:.65,roughness:.22,metalness:.72}),this.steelRailMagentaMat=new Ct({color:16735960,emissive:13115048,emissiveIntensity:.6,roughness:.22,metalness:.72}),this.steelRailMintMat=new Ct({color:5111736,emissive:1489020,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.boxDeckMat=new Ct({color:1846338,roughness:.28,metalness:.35}),this.steelPostMat=new Ct({color:2043458,roughness:.55,metalness:.6}),this.logBarkMat=new Ct({color:7030574,roughness:.88,flatShading:!0}),this._rockMaps=Pm(),this._barkMaps=Lm(),this._metalMaps=Dm(),this.contactShadowTex=Im(),this.contactShadowMat=new Qn({map:this.contactShadowTex,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.cloudShaderMat=di(0),this.neonShaderMat=di(1),this.lavaShaderMat=di(2),this.auroraShaderMat=di(3),this.skyBridgeShaderMat=di(4),this.crystalCanyonShaderMat=di(5),this.stormAbyssShaderMat=di(6),this.goldenSpiralShaderMat=di(7),this.zeroGRingsShaderMat=di(8),this._chasmShaderMats=[this.cloudShaderMat,this.neonShaderMat,this.lavaShaderMat,this.auroraShaderMat,this.skyBridgeShaderMat,this.crystalCanyonShaderMat,this.stormAbyssShaderMat,this.goldenSpiralShaderMat,this.zeroGRingsShaderMat],this._chasmClassicMats=[this.cloudMat,this.neonVoidMat,this.lavaMat,this.auroraVoidMat,this.cloudMat,this.neonVoidMat,this.auroraVoidMat,this.lavaMat,this.neonVoidMat],this._enhancedMatConfigs=[{mat:this.steelRailMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailCyanMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMagentaMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMintMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelPostMat,maps:this._metalMaps,classic:{roughness:.55,metalness:.6},enhanced:{roughness:1,metalness:.7,bumpScale:.06}},{mat:this.boxDeckMat,maps:this._metalMaps,classic:{roughness:.28,metalness:.35},enhanced:{roughness:.95,metalness:.45,bumpScale:.06}},{mat:this.logBarkMat,maps:this._barkMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.trunkMat,maps:this._barkMaps,classic:{roughness:.9,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.rockMat,maps:this._rockMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.18}}],this._applyGraphicsModeMaterials()}_applyGraphicsModeMaterials(){const t=this.graphicsMode==="enhanced";for(const e of this._enhancedMatConfigs){const i=e.mat;t?(i.bumpMap=e.maps.bumpMap,i.roughnessMap=e.maps.roughnessMap,i.bumpScale=e.enhanced.bumpScale,i.roughness=e.enhanced.roughness,i.metalness=e.enhanced.metalness):(i.bumpMap=null,i.roughnessMap=null,i.bumpScale=0,i.roughness=e.classic.roughness,i.metalness=e.classic.metalness),i.needsUpdate=!0}}_updatePineAltColor(){this.pineMatAlt.color.setHex(this._basePineHex),this.graphicsMode==="enhanced"&&this.pineMatAlt.color.multiplyScalar(.8)}_applyMapMaterials(){const t=this.map.rampColors;this.surfTex&&this.surfTex.dispose(),this.surfTex=this._buildSurfTexture(t),this.surfIceMat.map=this.surfTex,this.surfIceMat.emissive.setHex(t.emissive),this.surfIceMat.needsUpdate=!0,this.surfEdgeMat.color.setHex(t.edge),this.surfEdgeMat.emissive.setHex(t.edgeEmissive),this.surfBaseMat.color.setHex(t.base),this.ringMat.color.setHex(this.map.ringColor),this.ringMat.emissive.setHex(this.map.ringEmissive),this.kickerMat.color.setHex(this.map.terrainColors.bright),this.deckMat.color.setHex(this.map.terrainColors.bright),this.rockMat.color.setHex(this.map.terrainColors.rock),this.pineSnowMat.color.setHex(this.map.terrainColors.bright),this.map.obstacleTheme==="canyon"?(this._basePineHex=3820078,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16765286),this.kickerLipMat.emissive.setHex(16746496)):this.map.obstacleTheme==="arctic"?(this._basePineHex=1262154,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(5111736),this.kickerLipMat.emissive.setHex(1489020)):this.map.obstacleTheme==="crystal"?(this._basePineHex=2955860,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16732120),this.kickerLipMat.emissive.setHex(13115048)):(this._basePineHex=1920318,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16747563),this.kickerLipMat.emissive.setHex(16736768)),this._updatePineAltColor()}_initSharedGeometries(){this.ringGeo=new Fa(4.6,.32,10,28),this.trunkGeo=new Ue(.32,.62,5.4,6),this.cone0Geo=new Ze(3.05,3.7,8),this.cone1Geo=new Ze(2.6,4.4,7),this.cone2Geo=new Ze(2.05,3.8,7),this.cone3Geo=new Ze(1.35,3,7),this.rockGeo=new Pn(1,0),this.spireGeo=new Ze(1.4,9.5,5),this.cloudGeo=new Pn(1,1),this.shadowDiscGeo=new Un(1,1),this.shadowDiscGeo.rotateX(-Math.PI/2)}reset(){this.startPlatform&&(this.scene.remove(this.startPlatform.mesh),this.startPlatform.mesh.traverse(e=>{e.geometry&&!this._isSharedGeo(e.geometry)&&e.geometry.dispose()}),this.startPlatform=null);for(const e of this.ramps)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rails)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rings)this.scene.remove(e.mesh);for(const e of this.obstacles)this.scene.remove(e.mesh);for(const e of this.decorations)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.nextSpawnZ=this.map.mode==="staged"?0:-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.floor(Math.random()*1e5),this.terrain&&typeof this.terrain.setSeed=="function"&&this.terrain.setSeed(this.runSeed);const t=Math.abs(Math.sin(this.runSeed*.37));if(this._weatherState=t>.55?"light":"clear",this._weatherHoldLeft=1,this.map.mode==="staged")if(this.chunkLock&&this.chunkLock.kind==="surf"){this.nextTimelineZ=-48,this._ensureTimelineToZ(-3400);const e=this.terrain.getValleyCenterX(-34);this._addRamp({type:"kicker",x:e,z:-20,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:-this.terrain.getValleySlopeX(-34)*.72,lipLift:0}),this._addStagePortal(this.terrain.getValleyCenterX(-48),-48,"surf")}else this._ensureTimelineToZ(-3400),this._addStagePortal(this.terrain.getValleyCenterX(-6),-6,"downhill");else this._buildStartPlatform()}_initProps(){this.props=new t0({trunkMat:this.trunkMat,pineMat:this.pineMat,pineMatAlt:this.pineMatAlt,pineSnowMat:this.pineSnowMat,rockMat:this.rockMat,crystalMat:this.crystalMat,iceCrystalMat:this.iceCrystalMat,contactShadowMat:this.contactShadowMat,shadowDiscGeo:this.shadowDiscGeo})}_isSharedGeo(t){return this.props&&this.props.isSharedGeo(t)?!0:t===this.ringGeo||t===this.trunkGeo||t===this.cone0Geo||t===this.cone1Geo||t===this.cone2Geo||t===this.cone3Geo||t===this.rockGeo||t===this.spireGeo||t===this.cloudGeo||t===this.shadowDiscGeo}_buildStartPlatform(){const t=this.terrain.getValleyCenterX(0),e=6,i=-15,n=e-i,s=6.2,o=this.terrain.getHeight(t,0)+10.6,l=-.12,c=b=>o+(e-b)*l,h=new Zt,d=c((e+i)*.5),u=Math.atan(-l),f=new it(new Gt(s*2,.75,n),this.deckMat);f.position.set(t,d-.375,(e+i)*.5),f.rotation.x=-u,f.receiveShadow=!0,f.castShadow=!0,h.add(f);for(const b of[-1,1]){const T=new it(new Gt(.24,.35,n),this.surfEdgeMat);T.position.set(t+b*(s-.12),d+.16,(e+i)*.5),T.rotation.x=-u,h.add(T)}const m=c(i),_=new it(new Gt(s*2,.25,.5),this.surfEdgeMat);_.position.set(t,m+.04,i+.1),h.add(_);const g=new Gt(.95,24,.95);for(const b of[e-2.5,i+2.5]){const T=c(b);for(const R of[-1,1]){const S=t+R*(s-1),y=new it(g,this.deckFrameMat);y.position.set(S,T-12.2,b),y.castShadow=!0,h.add(y)}}const p=i+1.5,x=c(p),M=new Gt(.42,5.2,.42);for(const b of[-1,1]){const T=new it(M,this.deckFrameMat);T.position.set(t+b*(s-.2),x+2.5,p),h.add(T)}const v=new it(new Gt(s*2,.45,.45),this.surfEdgeMat);v.position.set(t,x+5.1,p),h.add(v),this.scene.add(h);const w=new N(0,1,l).normalize();this.startPlatform={x:t,zStart:e,zEnd:i,halfWidth:s,yStart:o,slope:l,normal:w,evalY:c,mesh:h}}getSpawnPoint(){if(this.map.mode==="staged"){const i=this.terrain.getValleyCenterX(0),n=this.terrain.getHeight(i,0)+.92;return new N(i,n,2)}this.startPlatform||this._buildStartPlatform();const t=this.startPlatform,e=1.5;return new N(t.x,t.evalY(e)+.92,e)}_ensureTimelineToZ(t){if(this.map.mode!=="staged")return;const e=ii.downhill,i=ii.surf,n=["clear","light","medium"];for(;this.nextTimelineZ>t;){const s=this.nextChunkIdx++,a=this.chunkLock?this.chunkLock.kind==="downhill":s%2===0,o=Math.floor(s/2),l=o+1,c=Math.sin(this.runSeed+s*71.3+19.1)*43758.5453,h=c-Math.floor(c),d=Math.sin(this.runSeed+s*113.7+41.9)*43758.5453,u=d-Math.floor(d),f=Math.round(a?630+h*490:490+h*420),m=this.nextTimelineZ,_=m-f;if(this.nextTimelineZ=_,this._weatherHoldLeft<=0){const M=n.indexOf(this._weatherState),v=n.filter((w,b)=>b!==M);this._weatherState=v[u>.5?1:0],this._weatherHoldLeft=h>.45?2:1}this._weatherHoldLeft--;const g=Math.min(1.25,o*.16),p=this.chunkLock&&this.chunkLock.kind==="downhill"?this.chunkLock.themeIdx%e.length:o%e.length,x=this.chunkLock&&this.chunkLock.kind==="surf"?this.chunkLock.themeIdx%i.length:o%i.length;this.chunkTimeline.push({index:s,stageIdx:o,stageNum:l,kind:a?"downhill":"surf",zStart:m,zEnd:_,length:f,diff:g,downhillThemeIdx:p,downhillTheme:e[p].name,surfThemeIdx:x,surfTheme:i[x].name,weather:this._weatherState})}}getChunkAtZ(t){if(this.map.mode!=="staged")return null;if(t>0)return this._ensureTimelineToZ(-2400),this.chunkTimeline[0]&&t<=this.chunkTimeline[0].zStart?this.chunkTimeline[0]:null;if(this._ensureTimelineToZ(t-2200),this.chunkTimeline[0]&&t>this.chunkTimeline[0].zStart)return null;for(let e=0;e<this.chunkTimeline.length;e++){const i=this.chunkTimeline[e];if(t<=i.zStart&&t>i.zEnd)return i}return this.chunkTimeline[this.chunkTimeline.length-1]||null}getWeatherAtZ(t){if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.weather:"light"}const e=Math.floor(Math.max(0,-t)/900)%3;return["clear","light","medium"][e]}getDifficultyAtZ(t){const e=Math.max(0,-t);if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.diff:0}return Math.min(1.25,e/700*.18)}getCurrentStageInfo(t){const e=Math.max(0,-t);if(this.map.mode!=="staged")return{staged:!1,stageNum:Math.floor(e/700)+1,zone:"endless",weather:this.getWeatherAtZ(t),diffPct:Math.round(Math.min(100,this.getDifficultyAtZ(t)/1*100))};const i=this.getChunkAtZ(t);return i?{staged:!0,stageNum:i.stageNum,zone:i.kind,downhillTheme:i.downhillTheme,surfTheme:i.surfTheme,weather:i.weather,diffPct:Math.round(Math.min(100,i.diff/1*100))}:null}getAbyssKillInfo(t){if(this.map.mode!=="staged")return null;const e=this.getChunkAtZ(t.z);if(!e||e.kind!=="surf")return null;const i=e.zStart-t.z,n=t.z-e.zEnd;if(i<=10||n<=16)return null;const s=this.map.slopeGrade??jt.SLOPE_GRADE;return{killY:t.z*s-19.5,reason:["LOST IN THE CLOUDS","FELL INTO THE NEON VOID","FELL INTO THE LAVA RIFT","FELL INTO THE AURORA ABYSS"][e.surfThemeIdx%4]}}checkSlalomGates(t){for(let e=0;e<this.slalomGates.length;e++){const i=this.slalomGates[e];if(i.passed||i.missed||t.z>i.z)continue;const n=[i];for(let a=e+1;a<this.slalomGates.length;a++){const o=this.slalomGates[a];!o.passed&&!o.missed&&Math.abs(o.z-i.z)<4&&n.push(o)}let s=null;for(const a of n)if(Math.abs(t.x-a.x)<=a.halfWidth+1.35){s=a;break}if(s){for(const a of n)a.passed=!0;for(const a of s.meshes)a.material=this.ringHitMat;return{hit:!0,gate:s}}else{for(const a of n)a.missed=!0;return{hit:!1,gate:i}}}return null}checkStageTransition(t){for(const e of this.stagePortals)if(!e.passed&&t<=e.z)return e.passed=!0,e;return null}queryStartPlatform(t,e=.9){const i=this.startPlatform;if(!i||t.z>i.zStart+.5||t.z<i.zEnd-.2||Math.abs(t.x-i.x)>i.halfWidth+.4)return null;const n=i.evalY(t.z),s=t.y-n;return s<=e&&s>=-2.2?{surfY:n,normal:i.normal}:null}update(t,e){const i=t-900;if(this.map.mode==="staged")for(this._ensureTimelineToZ(t-3200);this.nextSpawnChunkIdx<this.chunkTimeline.length&&this.chunkTimeline[this.nextSpawnChunkIdx].zStart>i;){const s=this.chunkTimeline[this.nextSpawnChunkIdx++];s.kind==="downhill"?this._buildDownhillChunk(s):this._buildSurfChunk(s)}else for(;this.nextSpawnZ>i;)this._spawnNextSetpiece();for(const s of this.rings)s.mesh.rotation.z+=e*(s.collected?6.5:1.5),s.collected&&s.mesh.scale.multiplyScalar(1+e*2.8);if(this.graphicsMode==="enhanced"&&this._chasmShaderMats)for(let s=0;s<this._chasmShaderMats.length;s++){const a=this._chasmShaderMats[s];a&&a.uniforms&&a.uniforms.uTime&&(a.uniforms.uTime.value+=e)}const n=t+120;this.ramps=this.ramps.filter(s=>s.endZ>n?(this.scene.remove(s.mesh),s.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rails=this.rails.filter(s=>s.endZ>n?(this.scene.remove(s.mesh),s.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rings=this.rings.filter(s=>s.z>n||s.collected&&s.mesh.scale.x>2.2?(this.scene.remove(s.mesh),!1):!0),this.obstacles=this.obstacles.filter(s=>s.z>n?(this.scene.remove(s.mesh),!1):!0),this.decorations=this.decorations.filter(s=>s.z>n?(this.scene.remove(s.mesh),s.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.stagePortals=this.stagePortals.filter(s=>s.z<=n),this.slalomGates=this.slalomGates.filter(s=>s.z<=n)}_buildDownhillChunk(t){const{zStart:e,zEnd:i,length:n,stageIdx:s,stageNum:a,diff:o,downhillThemeIdx:l}=t,c=v=>{const w=Math.sin(this.runSeed+t.index*131.7+v*47.9)*43758.5453;return w-Math.floor(w)},h=n-34,d=e-h,u=t.index===0?36:22;let f=c(1)>.5?1:-1;const m=[];if(!(l>=5&&jm(this,t,{rand:c,playLen:h,zPlayEnd:d,safeStart:u,curSide:f,trailCorridors:m})))if(l===0){const v=[],w=Math.round(44-o*10),b=Math.max(4.8,7.6-o*2.2),T=7.5+o*8,R=this._makeSwing(c,3,6+o*5,.012);for(let A=u;A<=h-22;A+=w+Math.round((c(A+61)-.5)*w*.4)){const L=e-A,P=this.terrain.getValleyCenterX(L),I=this._canyonClampX(P+f*(T+c(A)*(7+o*7))+R(A),L);v.push({x:I,z:L,halfWidth:b}),this._addSlalomGate(I,L,f>0,b),f*=-1}this._addTrailRibbon(v),m.push(v);const S=n>=880?3:2,y=[];for(let A=0;A<S;A++){const L=S===2?A===0?.24:.68:A===0?.18:A===1?.48:.78,P=Math.round(Math.max(70,Math.min(h-200,h*L))),I=(A+Math.floor(c(71)*2))%2===0?1:-1,k=[15,22,32],O=k[Math.floor(c(P+5)*k.length)],W=c(P+13)>.5;this._addForestSideRailPath(v,e-P,I,{type:"log",shape:W?"c_rail":"straight",curveDir:c(P+19)>.5?1:-1,length:O,height:1.05},m),y.push({start:P-20,end:P+42+O+55})}for(let A=160;A<=h-110;A+=320){if(y.some(k=>A>=k.start-95&&A<=k.end+95))continue;const L=e-A,P=this._sampleTrailX(v,L),I=-this.terrain.getValleySlopeX(L-10)*.72;this._addRamp({type:"kicker",x:P,z:L,length:19,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.2,elevOffset:-.3,rotY:I,lipLift:0}),this._addRing(P,this.terrain.getHeight(P,L-25)+9.2,L-25)}this._scatterTerrainStage(e-(t.index===0?30:14),d,m,{mode:"dense_timber",stageIdx:s,diff:o})}else if(l===1){const v=[],w=Math.max(5.5,7.8-o*1.6),b=this._makeSwing(c,7,7+o*4,.01);for(let L=u;L<=h-26;L+=76+Math.round((c(L+61)-.5)*26)){const P=e-L,I=this.terrain.getValleyCenterX(P),k=this._canyonClampX(I+f*(6+c(L)*7)+b(L),P);v.push({x:k,z:P,halfWidth:w}),this._addSlalomGate(k,P,f>0,w),f*=-1}this._addTrailRibbon(v),m.push(v);const T=["gold","cyan","magenta","mint"],S=[{shape:"rainbow",minL:24,maxL:32,h:1.15},{shape:"dfd",minL:30,maxL:38,h:1.25},{shape:"c_rail",minL:26,maxL:34,h:1.25},{shape:"s_rail",minL:32,maxL:40,h:1.25},{shape:"battleship",minL:28,maxL:36,h:1.1},{shape:"double_barrel",minL:24,maxL:34,h:1.3},{shape:"box",minL:18,maxL:26,h:1.1},{shape:"straight",minL:18,maxL:40,h:1.3}].map((L,P)=>({spec:L,key:c(P*17+31)})).sort((L,P)=>L.key-P.key).map(L=>L.spec);let y=0,A=0;for(let L=80;L<=h-90;L+=125){const P=e-L,I=this._sampleTrailX(v,P),k=-this.terrain.getValleySlopeX(P-14)*.72,O=y%3;if(O===0){const W=S[A%S.length],G=Math.round(W.minL+c(L+7)*(W.maxL-W.minL)),tt=T[(A+s)%T.length];this._addRail({type:"steel",shape:W.shape,colorVariant:tt,curveDir:c(L+23)>.5?1:-1,x:I,z:P,length:G,height:W.h,rotY:k}),A++}else if(O===1)this._addRamp({type:"kicker",x:I,z:P,length:20,halfWidth:7,peakHeight:5.8,elevOffset:-.3,rotY:k,lipLift:0}),this._addRing(I,this.terrain.getHeight(I,P-27)+10.2,P-27);else{const W=Math.floor(c(L+41)*4),G=T[(y+1)%T.length],tt=T[(y+2)%T.length];if(W===0)this._addRail({type:"steel",shape:"box",colorVariant:G,x:I-5.2,z:P,length:20+Math.round(c(L+3)*6),height:1.05,rotY:k}),this._addRail({type:"steel",shape:"straight",colorVariant:tt,x:I+5.4,z:P-3,length:30+Math.round(c(L+9)*8),height:1.4,rotY:k});else if(W===1){const nt=28+Math.round(c(L+11)*6);this._addRail({type:"steel",shape:"c_rail",curveDir:-1,colorVariant:G,x:I-4.2,z:P,length:nt,height:1.25,rotY:k}),this._addRail({type:"steel",shape:"c_rail",curveDir:1,colorVariant:tt,x:I+4.2,z:P,length:nt,height:1.25,rotY:k})}else W===2?(this._addRail({type:"steel",shape:"double_barrel",colorVariant:G,x:I-5.2,z:P,length:26+Math.round(c(L+15)*6),height:1.25,rotY:k}),this._addRail({type:"steel",shape:"rainbow",colorVariant:tt,x:I+5.2,z:P-2,length:26+Math.round(c(L+17)*6),height:1.15,rotY:k})):(this._addRail({type:"steel",shape:"battleship",colorVariant:G,x:I-5.6,z:P,length:30,height:1.1,rotY:k}),this._addRail({type:"steel",shape:"dfd",colorVariant:tt,x:I+5.6,z:P-3,length:34,height:1.25,rotY:k}))}y++}this._scatterTerrainStage(e-16,d,m,{mode:"powder_bowl",stageIdx:s,diff:o})}else if(l===2){const v=[],w=[],b=Math.round(46-o*8),T=Math.max(4.8,7-o*1.8),R=Math.max(5.2,7.6-o*1.9),S=this._makeSwing(c,11,5+o*4,.009);for(let A=u;A<=h-24;A+=b+Math.round((c(A+61)-.5)*b*.35)){const L=e-A,P=this.terrain.getValleyCenterX(L),k=11+Math.sin((A-u)/Math.max(1,h-24-u)*Math.PI)*(11+o*6),O=S(A),W=this._canyonClampX(P-k+O+(c(A+2)-.5)*4,L),G=this._canyonClampX(P+k+O+(c(A+7)-.5)*4,L);v.push({x:W,z:L,halfWidth:T}),w.push({x:G,z:L,halfWidth:R}),this._addSlalomGate(W,L,!0,T),this._addSlalomGate(G,L,!1,R)}this._addTrailRibbon(v),this._addTrailRibbon(w),m.push(v,w);let y=0;for(let A=140;A<=h-95;A+=185){const L=e-A,P=-this.terrain.getValleySlopeX(L)*.72;if(y%2===0){const I=this._sampleTrailX(v,L);this._addRamp({type:"kicker",x:I,z:L,length:18,halfWidth:Math.max(5.2,6.6-o*1.2),peakHeight:5.4,elevOffset:-.3,rotY:P,lipLift:0}),this._addRing(I,this.terrain.getHeight(I,L-24)+9.5,L-24)}else{const I=this._sampleTrailX(w,L),k=c(A+29);k>.68?this._addRail({type:"steel",shape:k>.84?"battleship":"rainbow",colorVariant:k>.84?"mint":"magenta",x:I,z:L,length:26+Math.round(c(A+13)*8),height:1.15,rotY:P}):this._addRail({type:"log",shape:k>.34?"c_rail":"straight",curveDir:c(A+19)>.5?1:-1,x:I,z:L,length:16+Math.round(c(A+5)*14),height:1.05,rotY:P})}y++}this._scatterTerrainStage(e-16,d,m,{mode:"boulder_field",stageIdx:s,diff:o})}else if(l===3){const v=[],w=Math.max(5.4,7.8-o*1.9),b=this._makeSwing(c,13,6+o*5,.013);for(let y=u;y<=h-26;y+=48+Math.round((c(y+61)-.5)*18)){const A=e-y,L=this.terrain.getValleyCenterX(A),P=this._canyonClampX(L+f*(7+o*5+c(y)*8)+b(y),A);v.push({x:P,z:A,halfWidth:w}),this._addSlalomGate(P,A,f>0,w),f*=-1}this._addTrailRibbon(v),m.push(v);const T=["box","rainbow","double_barrel","c_rail","s_rail"],R=["cyan","gold","magenta","mint"];let S=0;for(let y=95;y<=h-85;y+=140){const A=e-y,L=this._sampleTrailX(v,A),P=-this.terrain.getValleySlopeX(A)*.72;if(S%3===2){const I=T[Math.floor(c(y+31)*T.length)],k=R[S%R.length];this._addRail({type:"steel",shape:I,colorVariant:k,curveDir:c(y+17)>.5?1:-1,x:L,z:A,length:20+Math.round(c(y+7)*16),height:I==="box"?1.05:1.25,rotY:P})}else this._addRamp({type:"kicker",x:L,z:A,length:20,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.8,elevOffset:-.3,rotY:P,lipLift:0}),this._addRing(L,this.terrain.getHeight(L,A-26)+10.2,A-26);S++}this._scatterTerrainStage(e-16,d,m,{mode:"powder_bowl",stageIdx:s,diff:o})}else{const v=[],w=Math.max(24,Math.round(32-o*6)),b=Math.max(4.6,6.4-o*1.5),T=this._makeSwing(c,17,5+o*4,.016);for(let S=u;S<=h-22;S+=w+Math.round((c(S+61)-.5)*10)){const y=e-S,A=this.terrain.getValleyCenterX(y),L=this._canyonClampX(A+f*(6+o*5+c(S)*7)+T(S),y);v.push({x:L,z:y,halfWidth:b}),this._addSlalomGate(L,y,f>0,b),f*=-1}this._addTrailRibbon(v),m.push(v);const R=n>=840?2:1;for(let S=0;S<R;S++){const y=R===1?.45:S===0?.28:.68,A=Math.round(Math.max(70,Math.min(h-200,h*y))),L=(S+Math.floor(c(89)*2))%2===0?1:-1;this._addForestSideRailPath(v,e-A,L,{type:"log",shape:c(A+11)>.5?"c_rail":"straight",curveDir:c(A+23)>.5?1:-1,length:16+Math.round(c(A+5)*12),height:1},m)}this._scatterTerrainStage(e-16,d,m,{mode:"chute_slalom",stageIdx:s,diff:o})}const _=i+28,g=this.terrain.getValleyCenterX(_-14),p=-this.terrain.getValleySlopeX(_-14)*.72;this._addRamp({type:"kicker",x:g,z:_,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:p,lipLift:0});const x=this.chunkTimeline[t.index+1],M=i;this._addStagePortal(this.terrain.getValleyCenterX(M),M,"surf"),this.stagePortals.push({z:M,stageNum:a,zone:"surf",surfTheme:x?x.surfTheme:"CLOUD CHASM",passed:!1})}_buildSurfChunk(t){const{zStart:e,zEnd:i,stageNum:n,diff:s,surfThemeIdx:a}=t,o=P=>{const I=Math.sin(this.runSeed+t.index*97.3+P*37.1)*43758.5453;return I-Math.floor(I)},l=this.map.slopeGrade??jt.SLOPE_GRADE,c=P=>P*l,h=e-4,d=this.terrain.getValleyCenterX(h);this._addRing(d,c(h)+9.2,h),this._addAbyssBackdrop(e-3,i+6,a,l);const u=Math.max(9.2,13.8-s*3.4),f=u*1.18,m=21+s*11,_=9.5+s*6.5,g=this.ramps.length;let p=e-11,x=o(17)>.5?1:-1;const M=Math.round(76-s*10),v=this.terrain.getValleyCenterX(p-M*.4)+x*4.5;this._addRamp({type:"wedge",x:v,z:p,length:M,halfWidth:Math.min(14,u+.6),peakHeight:Math.min(16.2,(u+.6)*1.16),elevOffset:-5.4,floating:!0,rotY:-this.terrain.getValleySlopeX(p-M*.5)*.72,lipLift:1.2});const w=p-M-m*.5,b=this.terrain.getValleyCenterX(w)-x*5;this._addRing(b,c(w)+7.2,w),p-=M+m,x*=-1;const T=i+112;let R=0;for(;p>T;){const P=p-T;if(a>=4){const I=Qm(this,t,{rand:o,nomY:c,rampHalfW:u,rampPeakH:f,gapScale:m,sideSpread:_,zCur:p,side:x,zStopFilling:T});if(I){p=I.zCur,x=I.side,R++;continue}}if(a===0){const I=Math.min(Math.round(66-s*8),Math.max(44,P)),k=this.terrain.getValleyCenterX(p-I*.5),O=-this.terrain.getValleySlopeX(p-I*.5)*.72;this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*_,z:p,length:I,halfWidth:u,peakHeight:f,elevOffset:-6,floating:!0,rotY:O+x*(.03+s*.04),lipLift:1.15});const W=p-I-m*.5;this._addRing(this.terrain.getValleyCenterX(W),c(W)+7.4,W),p-=I+m,x*=-1}else if(a===1&&P>=120&&R%2===0){let I=this.terrain.getValleyCenterX(p)+x*(11.5+s*4),k=p,O=-this.terrain.getValleySlopeX(k)*.7;const W=46,G=.13+s*.06;for(let nt=0;nt<3;nt++)this._addRamp({type:x>0?"left_ramp":"right_ramp",x:I,z:k,length:W,halfWidth:u,peakHeight:f,elevOffset:-5.8,floating:!0,allowOverlap:!0,rotY:O,lipLift:nt===2?1.3:0}),nt===1&&this._addRing(I-x*5,c(k-W*.5)+7,k-W*.5),I-=Math.sin(O)*(W-2),k-=Math.cos(O)*(W-2),O-=x*G;const tt=k-m*.5;this._addRing(this.terrain.getValleyCenterX(tt),c(tt)+7.4,tt),p=k-m,x*=-1}else if(a===2&&P>=88&&R%2===0){const I=Math.min(92,P),k=this.terrain.getValleyCenterX(p-I*.5),O=-this.terrain.getValleySlopeX(p-I*.5)*.72;this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*(13+s*3),z:p,length:I,halfWidth:u+.4,peakHeight:(u+.4)*1.18,elevOffset:-6.8,floating:!0,rotY:O,lipLift:1.1}),this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*(17+s*3),z:p-6,length:I-12,halfWidth:Math.max(7.6,u-2.2),peakHeight:Math.max(9,(u-2.2)*1.18),elevOffset:1.6,floating:!0,rotY:O,lipLift:1.2});for(const W of[.3,.75]){const G=p-I*W;this._addRing(k+x*12,c(G)+9.2,G)}p-=I+m,x*=-1}else{const I=Math.min(52,Math.max(40,P)),k=Math.max(18,m-3),O=this.terrain.getValleyCenterX(p-I*.5)+x*(10.5+s*5);this._addRamp({type:"wedge",x:O,z:p,length:I,halfWidth:u,peakHeight:f,elevOffset:-5.8,floating:!0,rotY:-this.terrain.getValleySlopeX(p-I*.5)*.72,lipLift:1.15});const W=p-I-k*.5;this._addRing(this.terrain.getValleyCenterX(W),c(W)+7.2,W),p-=I+k,x*=-1}R++}let S=p+m;for(let P=g;P<this.ramps.length;P++){const I=this.ramps[P];I.floating&&I.endZ<S&&(S=I.endZ)}const y=S-16-(i+18);if(y>=24){const P=y>=38?Math.min(68,y):y,I=Math.max(S-16,Math.min(S-28,i+18+P)),k=this.terrain.getValleyCenterX(I-P*.5);this._addRamp({type:"wedge",x:k,z:I,length:P,halfWidth:Math.max(10.4,u+.5),peakHeight:Math.max(12.2,(u+.5)*1.18),elevOffset:-4.8,floating:!0,rotY:-this.terrain.getValleySlopeX(I-P*.5)*.72,lipLift:1.7})}const A=this.chunkTimeline[t.index+1],L=i+4;this._addStagePortal(this.terrain.getValleyCenterX(L),L,"downhill"),this.stagePortals.push({z:L,stageNum:n+1,zone:"downhill",downhillTheme:A?A.downhillTheme:"TIMBERLINE GLADES",passed:!1})}_addRail(t){const{type:e="steel",shape:i="straight",colorVariant:n="gold",x:s,z:a,length:o=24,height:l=1.25,rotY:c=0,curveDir:h=1}=t,d={straight:{label:e==="log"?"TIMBER LOG":"RAIL GRIND",mult:1,width:e==="log"?.56:.34,latCapture:1.4},box:{label:"FUNBOX",mult:.95,width:1.5,latCapture:1.75},rainbow:{label:"RAINBOW RAIL",mult:1.4,width:.36,latCapture:1.45},dfd:{label:"DOWN-FLAT-DOWN",mult:1.5,width:.34,latCapture:1.45},battleship:{label:"BATTLESHIP",mult:1.35,width:.88,latCapture:1.55},c_rail:{label:e==="log"?"CURVED LOG":"C-RAIL",mult:1.45,width:e==="log"?.56:.36,latCapture:1.5},s_rail:{label:"S-RAIL",mult:1.65,width:.36,latCapture:1.55},double_barrel:{label:"DOUBLE BARREL",mult:1.3,width:.84,latCapture:1.55}},u={...d[i]||d.straight};e==="log"&&(u.latCapture=Math.max(u.latCapture,1.95));const f=Math.cos(c),m=Math.sin(c),_=i==="straight"||i==="box"||i==="double_barrel"?10:i==="dfd"||i==="battleship"?24:22,g=this.terrain.getHeight(s,a),p=s-m*o,x=a-f*o,M=this.terrain.getHeight(p,x),v=s-m*(o*.5),w=a-f*(o*.5),b=this.terrain.getHeight(v,w),T=(g+M)*.5,R=Math.max(0,b-T),S=[];let y=1/0,A=-1/0,L=1/0,P=-1/0;for(let ut=0;ut<=_;ut++){const ht=ut/_,ot=ht*o;let St=0;i==="c_rail"?St=h*Math.sin(ht*Math.PI)*(o*.17+1.4):i==="s_rail"&&(St=h*Math.sin(ht*Math.PI*2)*(o*.1+1.1));const vt=s+St*f-ot*m,Tt=a-St*m-ot*f,U=g+(M-g)*ht+R,j=this.terrain.getHeight(vt,Tt);let H=l;if(i==="rainbow"){const rt=Math.min(3.8,2.2+o*.045);H=l*.9+Math.sin(ht*Math.PI)*rt}else if(i==="dfd"){const rt=Math.max(0,g-M),at=.16*rt;let Lt=0;ht<.34?Lt=-(ht/.34)*at:ht<=.66?Lt=(ht-.5)*rt:Lt=(1-ht)/.34*at,H=l+.65+Lt}else if(i==="battleship"){const rt=Math.min(3.5,Math.max(2.2,Math.abs(M-g)*.35+.8));let at=0;ht<.28?at=ht/.28*rt:ht<=.72?at=rt:at=(1-ht)/.28*rt,H=l*.85+at}else i==="box"&&(H=Math.max(.75,l*.72));const $=Math.max(U+H,j+.62);S.push(new N(vt,$,Tt)),vt<y&&(y=vt),vt>A&&(A=vt),Tt<L&&(L=Tt),Tt>P&&(P=Tt)}const I=new Zt,k=new ti(S),O=Math.max(14,_*2),W=e==="log"?this.logBarkMat:n==="cyan"?this.steelRailCyanMat:n==="magenta"?this.steelRailMagentaMat:n==="mint"?this.steelRailMintMat:this.steelRailMat;if(e==="log"){const ht=S.map(j=>new N(j.x,j.y-.52,j.z)),ot=new ti(ht),St=new it(new ei(ot,O,.52,8,!1),this.logBarkMat);St.castShadow=!0,St.receiveShadow=!0,I.add(St);const vt=S.map(j=>new N(j.x,j.y-.05,j.z)),Tt=new ti(vt),U=new it(new ei(Tt,O,.16,5,!1),this.steelRailMat);I.add(U)}else if(i==="box"||i==="battleship"){const ut=u.width*.5,ht=i==="battleship"?.55:.48,ot=[],St=[],vt=[];for(let j=0;j<S.length;j++){const H=S[j],$=S[Math.max(0,j-1)],rt=S[Math.min(S.length-1,j+1)],at=rt.x-$.x,Lt=rt.z-$.z,Qt=Math.hypot(at,Lt)||1,he=-Lt/Qt,Xt=at/Qt,_e=j/Math.max(1,S.length-1)*(o/4);if(ot.push(H.x-he*ut,H.y,H.z-Xt*ut),ot.push(H.x+he*ut,H.y,H.z+Xt*ut),ot.push(H.x-he*ut,H.y-ht,H.z-Xt*ut),ot.push(H.x+he*ut,H.y-ht,H.z+Xt*ut),St.push(0,_e,1,_e,0,_e,1,_e),j>0){const fe=(j-1)*4,De=j*4;vt.push(fe,fe+1,De,fe+1,De+1,De),vt.push(fe+2,fe,De+2,fe,De,De+2),vt.push(fe+1,fe+3,De+1,fe+3,De+3,De+1)}}const Tt=new ae;Tt.setAttribute("position",new $t(ot,3)),Tt.setAttribute("uv",new $t(St,2)),Tt.setIndex(vt),Tt.computeVertexNormals();const U=new it(Tt,this.boxDeckMat);U.castShadow=!0,U.receiveShadow=!0,I.add(U);for(const j of[-1,1]){const H=S.map((rt,at)=>{const Lt=S[Math.max(0,at-1)],Qt=S[Math.min(S.length-1,at+1)],he=Qt.x-Lt.x,Xt=Qt.z-Lt.z,_e=Math.hypot(he,Xt)||1,fe=-Xt/_e,De=he/_e;return new N(rt.x+fe*j*ut,rt.y-.05,rt.z+De*j*ut)}),$=new ti(H);I.add(new it(new ei($,O,.09,6,!1),W))}}else if(i==="double_barrel")for(const ht of[-1,1]){const ot=S.map((Tt,U)=>{const j=S[Math.max(0,U-1)],H=S[Math.min(S.length-1,U+1)],$=H.x-j.x,rt=H.z-j.z,at=Math.hypot($,rt)||1,Lt=-rt/at,Qt=$/at;return new N(Tt.x+Lt*ht*.34,Tt.y-.14,Tt.z+Qt*ht*.34)}),St=new ti(ot),vt=new it(new ei(St,O,.14,7,!1),W);vt.castShadow=!0,I.add(vt)}else{const ht=S.map(U=>new N(U.x,U.y-.16,U.z)),ot=new ti(ht),St=new it(new ei(ot,O,.16,7,!1),W);St.castShadow=!0,I.add(St);const vt=S.map(U=>new N(U.x,U.y-.02,U.z)),Tt=new ti(vt);I.add(new it(new ei(Tt,O,.06,5,!1),this.deckMat))}if(e!=="log"){const ut=Math.max(3,Math.floor(o/7));for(let ht=0;ht<=ut;ht++){const ot=Math.round(ht/ut*(S.length-1)),St=S[ot],vt=this.terrain.getHeight(St.x,St.z)-.7,Tt=St.y-(i==="box"||i==="battleship"?.35:.18),U=Math.max(.5,Tt-vt),j=new it(new Ue(.08,.11,U,6),this.steelPostMat);j.position.set(St.x,vt+U*.5,St.z),I.add(j)}}const G=S[0],tt=S[Math.min(1,S.length-1)],nt=tt.x-G.x,q=tt.z-G.z,mt=Math.hypot(nt,q)||1,Nt=nt/mt,Z=q/mt,et=Math.atan2(-Nt,-Z),dt=e==="log",ct=dt?9:4.4,Dt=G.x-Nt*(ct*.48),Ut=G.z-Z*(ct*.48),Ot=this.terrain.getHeight(Dt,Ut),se=G.y-.03,Wt=i==="box"||i==="battleship"?u.width+.5:dt?3.8:1.8,ue=Math.max(dt?.85:.42,(se-Ot)*.72),F=new it(new Gt(Wt,ue,ct),this.kickerMat);if(F.position.set(Dt,(Ot+se)*.5-(dt?.18:.25),Ut),F.rotation.order="YXZ",F.rotation.y=et,F.rotation.x=Math.atan2(Math.max(dt?.65:.28,se-Ot),ct),F.castShadow=dt,F.receiveShadow=!0,I.add(F),dt){const ut=new it(new Gt(Wt+.12,.22,.55),this.kickerLipMat);ut.position.set(G.x,G.y-.06,G.z),ut.rotation.y=et,I.add(ut);const ht=-Z,ot=Nt;for(const St of[-1,1]){const vt=G.x+ht*St*(Wt*.54),Tt=G.z+ot*St*(Wt*.54),U=this.terrain.getHeight(vt,Tt),j=new it(new Ue(.11,.13,2.5,6),this.steelRailMat);j.position.set(vt,U+1.15,Tt),I.add(j);const H=new it(new Gt(.65,.42,.08),this.kickerLipMat);H.position.set(vt-ht*St*.3,U+2.15,Tt-ot*St*.3),H.rotation.y=et,I.add(H)}}this.scene.add(I);const ye=[];for(let ut=0;ut<S.length-1;ut++){const ht=S[ut],ot=S[ut+1],St=new N().subVectors(ot,ht),vt=St.length()||1,Tt=St.clone().divideScalar(vt),U=Math.atan2(-Tt.x,-Tt.z),j=new N(Math.cos(U),0,-Math.sin(U)),H=new N().crossVectors(j,Tt).normalize();H.y<0&&H.negate(),ye.push({a:ht,b:ot,tangent:Tt,normal:H,rotY:U})}const Ht=ye[0],Vt=ye[ye.length-1],It=Math.hypot(Ht.tangent.x,Ht.tangent.z)||1,ie=Ht.tangent.x/It,Pt=Ht.tangent.z/It,D=Math.hypot(Vt.tangent.x,Vt.tangent.z)||1,E=Vt.tangent.x/D,V=Vt.tangent.z/D,J=S[0],Q=S[S.length-1],K=48,bt=18,gt=Math.min(y,Q.x+E*K,J.x-ie*bt)-13,xt=Math.max(A,Q.x+E*K,J.x-ie*bt)+13,qt=Math.min(L,Q.z+V*K,J.z-Pt*bt)-13,st=Math.max(P,Q.z+V*K,J.z-Pt*bt)+13,Mt={type:e,shape:i,label:u.label,pointsMult:u.mult,latCapture:u.latCapture,x:s,z:a,minX:y-2.5,maxX:A+2.5,endZ:L,maxZ:P,clearMinX:gt,clearMaxX:xt,clearMinZ:qt,clearMaxZ:st,entryPt:J,entryDirX:ie,entryDirZ:Pt,entryRunwayLen:bt,exitPt:Q,exitDirX:E,exitDirZ:V,exitRunwayLen:K,length:o,rotY:c,cosY:f,sinY:m,points:S,segData:ye,curve:k,mesh:I};return this.rails.push(Mt),Mt}queryRailContact(t,e=null){let i=null,n=1/0;for(let s=0;s<this.rails.length;s++){const a=this.rails[s];if(t.z>a.maxZ+2.5||t.z<a.endZ-2.5||t.x<a.minX||t.x>a.maxX||(t.x-a.exitPt.x)*a.exitDirX+(t.z-a.exitPt.z)*a.exitDirZ>=-.05||(t.x-a.entryPt.x)*a.entryDirX+(t.z-a.entryPt.z)*a.entryDirZ<(a.type==="log"?-1.2:-.45))continue;const c=e===a?a.latCapture+.5:a.latCapture,h=c*c;a.segData.length-1;const d=Math.max(1,a.segData.length);for(let u=0;u<a.segData.length;u++){const f=a.segData[u],m=f.b.x-f.a.x,_=f.b.z-f.a.z,g=m*m+_*_;if(g<1e-6)continue;let p=((t.x-f.a.x)*m+(t.z-f.a.z)*_)/g;p<0?p=0:p>1&&(p=1);const x=f.a.x+m*p,M=f.a.z+_*p,v=t.x-x,w=t.z-M,b=v*v+w*w;if(b>h)continue;const T=f.a.y+(f.b.y-f.a.y)*p,R=t.y-T;R>1.6||R<-.78||b<n&&(n=b,i={rail:a,type:a.type,shape:a.shape,label:a.label,pointsMult:a.pointsMult,progress:Math.max(0,Math.min(1,(u+p)/d)),railTopY:T,centerX:x,centerZ:M,tangent:f.tangent,normal:f.normal,rotY:f.rotY})}}return i}_buildAbyssFloorMesh(t,e,i,n,s,a,o=-1){const c=[],h=[],d=[],u=Math.max(1,t-e),f=u/(s*2);for(let g=0;g<=32;g++){const p=g/32,x=t-p*u,M=this.terrain.getValleyCenterX(x),v=x*i-n;if(c.push(M-s,v,x),c.push(M+s,v,x),h.push(0,p*f),h.push(1,p*f),g>0){const w=(g-1)*2,b=w+1,T=w+2,R=w+3;d.push(w,b,T,b,R,T)}}const m=new ae;m.setAttribute("position",new $t(c,3)),m.setAttribute("uv",new $t(h,2)),m.setIndex(d),m.computeVertexNormals();const _=new it(m,a);return o>=0&&(_.userData.abyssThemeIdx=o),_}_addAbyssBackdrop(t,e,i,n){const s=new Zt,a=t-e,o=this.graphicsMode==="enhanced";if(i===0){const l=this._buildAbyssFloorMesh(t+10,e-10,n,48,88,o?this.cloudShaderMat:this.cloudMat,0);l.visible=o,s.add(l);for(let c=0;c<24;c++){const h=Math.sin(this.runSeed+c*37.1)*43758.5453,d=h-Math.floor(h),u=Math.sin(this.runSeed+c*91.3)*43758.5453,f=u-Math.floor(u),m=t-c/24*a,_=this.terrain.getValleyCenterX(m)+(d-.5)*115,g=m*n-34-f*16,p=new it(this.cloudGeo,this.cloudMat);p.position.set(_,g,m),p.scale.set(16+d*18,5+f*4.5,14+f*16),s.add(p)}}else if(i===1){s.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.neonShaderMat:this.neonVoidMat,1));for(let l=0;l<16;l++){const c=Math.sin(this.runSeed+l*53.7)*43758.5453,h=c-Math.floor(c),d=t-l/16*a,u=l%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+u*(32+h*28),m=d*n-38-h*10,_=new it(this.spireGeo,this.crystalMat);_.position.set(f,m,d),_.scale.set(2.4,2.8,2.4),_.rotation.set(h*.3,h*3,u*.2),s.add(_)}}else if(i===2){s.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.lavaShaderMat:this.lavaMat,2));for(let l=0;l<14;l++){const c=Math.sin(this.runSeed+l*73.1)*43758.5453,h=c-Math.floor(c),d=t-l/14*a,u=l%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+u*(32+h*26),m=d*n-40,_=new it(this.spireGeo,this.rockMat);_.position.set(f,m,d),_.scale.set(3.2,3,3.2),s.add(_)}}else if(i>=4){const l=this._chasmShaderMats[i]||this.auroraShaderMat,c=this._chasmClassicMats[i]||this.auroraVoidMat;s.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,84,o?l:c,i));const h=i===4||i===7?20:16;for(let d=0;d<h;d++){const u=Math.sin(this.runSeed+d*59.3+i*17.7)*43758.5453,f=u-Math.floor(u),m=Math.sin(this.runSeed+d*97.1+i*29.3)*43758.5453,_=m-Math.floor(m),g=t-d/h*a,p=d%2===0?1:-1,x=this.terrain.getValleyCenterX(g)+p*(30+f*34),M=g*n-36-_*12;if(i===4||i===7){const v=new it(this.cloudGeo,this.cloudMat);v.position.set(x,M,g),v.scale.set(16+f*18,4.5+_*4.5,14+_*16),s.add(v)}else if(i===5){const v=new it(this.spireGeo,d%2===0?this.crystalMat:this.iceCrystalMat);v.position.set(x,M,g),v.scale.set(2.5,3.3,2.5),v.rotation.set(f*.28,f*3.1,p*.18),s.add(v)}else if(i===6){const v=new it(this.spireGeo,this.rockMat);v.position.set(x,M-3,g),v.scale.set(3,3.6,3),v.rotation.y=_*Math.PI,s.add(v)}else{const v=new it(this.spireGeo,d%2===0?this.steelRailCyanMat:this.steelRailMagentaMat);v.position.set(x,M+4+_*10,g),v.scale.set(1.6,2.4,1.6),v.rotation.set(f*1.4,_*3.1,f*1.2),s.add(v)}}}else{s.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.auroraShaderMat:this.auroraVoidMat,3));for(let l=0;l<18;l++){const c=Math.sin(this.runSeed+l*61.9)*43758.5453,h=c-Math.floor(c),d=t-l/18*a,u=l%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+u*(32+h*28),m=d*n-38-h*10,_=new it(this.spireGeo,this.iceCrystalMat);_.position.set(f,m,d),_.scale.set(2.3,3.1,2.3),_.rotation.set(h*.25,h*3.1,u*.18),s.add(_)}}this.scene.add(s),this.decorations.push({z:e,mesh:s})}_addStagePortal(t,e,i){const n=this.terrain.getHeight(t,e),s=new Zt,a=16,o=13.5,l=i==="surf"?this.surfEdgeMat:this.kickerLipMat,c=new Gt(.95,o+6,.95);for(const d of[-1,1]){const u=new it(c,this.deckFrameMat);u.position.set(t+d*a,n+o*.5-2,e),s.add(u);const f=new it(new Gt(.35,o,1.05),l);f.position.set(t+d*(a-.35),n+o*.5,e),s.add(f)}const h=new it(new Gt(a*2+1.2,1.1,1.1),l);h.position.set(t,n+o,e),s.add(h),this.scene.add(s),this.decorations.push({z:e,mesh:s})}_addSlalomGate(t,e,i,n=6.2,s=!0){const a=new Zt,o=s?i?this.kickerLipMat:this.surfEdgeMat:this.steelRailMat,l=[];for(const c of[-1,1]){const h=t+c*n,d=this.terrain.getHeight(h,e),u=new it(new Ue(.12,.12,4.4,6),o);u.position.set(h,d+2,e),a.add(u),l.push(u);const f=new it(new Gt(1.25,.82,.09),o);f.position.set(h-c*.62,d+3.6,e),a.add(f),l.push(f)}this.scene.add(a),this.decorations.push({z:e,mesh:a}),s&&this.slalomGates.push({x:t,z:e,halfWidth:n,passed:!1,missed:!1,meshes:l})}_addTrailRibbon(t){if(!t||t.length<2)return;const e=[],i=[],n=3.2;let s=0;for(let l=0;l<t.length-1;l++){const c=t[l],h=t[l+1],d=6;for(let u=0;u<=d;u++){if(l>0&&u===0)continue;const f=u/d,m=c.x+(h.x-c.x)*f,_=c.z+(h.z-c.z)*f,g=this.terrain.getHeight(m-n,_)+.14,p=this.terrain.getHeight(m+n,_)+.14;e.push(m-n,g,_),e.push(m+n,p,_),s>=2&&i.push(s-2,s-1,s,s-1,s+1,s),s+=2}}const a=new ae;a.setAttribute("position",new $t(e,3)),a.setIndex(i);const o=new it(a,this.trailRibbonMat);this.scene.add(o),this.decorations.push({z:t[t.length-1].z,mesh:o})}_addForestSideRailPath(t,e,i,n,s){const a=n.length||22,l=e-42,c=l-a,h=c-52,d=this._sampleTrailX(t,e),u=this._sampleTrailX(t,(l+c)*.5),f=this._sampleTrailX(t,h),m=i*(16+Math.min(4,Math.max(0,(30-a)*.15))),_=Math.max(8,jt.CANYON_HALF_WIDTH-14),g=this.terrain.getValleyCenterX(l-a*.5),p=A=>Math.max(g-_,Math.min(g+_,A)),x=A=>this.ramps.some(L=>L.type==="kicker"&&!L.floating&&l+a+24>L.endZ&&l-a-24<L.z&&Math.abs(A-L.x)<L.halfWidth+9);let M=p(u+m);if(x(M)){const A=p(u-m);x(A)||(M=A)}const v=M-u,b=-this.terrain.getValleySlopeX(l-a*.5)*.72;this._addRail({...n,x:M,z:l,rotY:b});const T=M-Math.sin(b)*a,R=[{x:d,z:e,halfWidth:6.5},{x:d+v*.55,z:e-20,halfWidth:6.8},{x:M,z:l,halfWidth:7.4},{x:(M+T)*.5,z:(l+c)*.5,halfWidth:7.4},{x:T,z:c,halfWidth:8.4},{x:T-v*.35,z:c-24,halfWidth:8.2},{x:f,z:h,halfWidth:6.8}];this._addTrailRibbon(R),s.push(R);const S=d+v*.42,y=e-12;this._addSlalomGate(S,y,i>0,5.2,!1)}_canyonClampX(t,e,i=14){const n=this.terrain.getValleyCenterX(e),s=Math.max(8,jt.CANYON_HALF_WIDTH-i);return Math.max(n-s,Math.min(n+s,t))}_makeSwing(t,e,i,n){const s=t(e)*Math.PI*2,a=n*(.8+t(e+1)*.5),o=i*(.75+t(e+2)*.5),l=t(e+3)*Math.PI*2;return c=>o*Math.sin(c*a+s)+o*.35*Math.sin(c*a*2.3+l)}_minDistToTrail(t,e,i){if(!t||t.length===0)return 1/0;if(t.length===1)return Math.hypot(e-t[0].x,i-t[0].z);let n=1/0,s=0;for(let l=0;l<t.length-1;l++){const c=t[l],h=t[l+1],d=h.x-c.x,u=h.z-c.z,f=d*d+u*u||1;let m=((e-c.x)*d+(i-c.z)*u)/f;m=m<0?0:m>1?1:m;const _=Math.hypot(e-(c.x+d*m),i-(c.z+u*m));_<n&&(n=_,s=l)}const a=l=>{const c=Math.max(0,Math.min(t.length-2,l)),h=t[c],d=t[c+1];return(d.x-h.x)/Math.max(.01,h.z-d.z)},o=Math.abs(a(s+1)-a(s-1));return n-Math.min(2.6,o*3.2)}_makeSpacingGrid(){const e=new Map,i=(s,a)=>s==="rock"&&a==="rock"?5.6:s==="rock"||a==="rock"?5:4.6,n=(s,a)=>s*100003+a;return{canPlace(s,a,o,l=0){const c=Math.floor(s/12),h=Math.floor(a/12);for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++){const f=e.get(n(c+d,h+u));if(f)for(const m of f){const _=i(o,m.kind)+(l+(m.extra||0))*.6,g=m.x-s,p=m.z-a;if(g*g+p*p<_*_)return!1}}return!0},add(s,a,o,l=0){const c=n(Math.floor(s/12),Math.floor(a/12));let h=e.get(c);h||e.set(c,h=[]),h.push({x:s,z:a,kind:o,extra:l})}}}_sampleTrailX(t,e){if(!t||t.length===0)return this.terrain.getValleyCenterX(e);if(e>=t[0].z)return t[0].x;for(let i=0;i<t.length-1;i++){const n=t[i],s=t[i+1];if(e<=n.z&&e>=s.z){const a=(n.z-e)/Math.max(.01,n.z-s.z);return n.x+(s.x-n.x)*a}}return t[t.length-1].x}_pickWeighted(t,e){let i=0;for(const s of t)i+=s[1];let n=e*i;for(const s of t)if(n-=s[1],n<=0)return s[0];return t[t.length-1][0]}_pickScatterProp(t,e,i,n,s,a){let o=.24;t==="boulder_field"?o=.72:t==="dense_timber"?o=e?.1:.14:t==="chute_slalom"&&(o=.26);const l=n<o;let c;if(l){t==="boulder_field"?c=this._pickWeighted([["boulder_slab",3],["rock_cluster",3],["spire_rock",2],["boulder_round",3],["snow_mound",1.5],["ice_boulder",1.5]],a):t==="chute_slalom"?c=this._pickWeighted([["spire_rock",3],["boulder_slab",3],["rock_cluster",1]],a):t==="powder_bowl"?c=this._pickWeighted([["spire_rock",3],["rock_cluster",3],["ice_boulder",2.5],["boulder_round",1],["snow_mound",1]],a):e?c=this._pickWeighted([["rock_cluster",1],["boulder_round",1],["boulder_slab",1]],a):c=this._pickWeighted([["rock_cluster",3],["boulder_round",3],["boulder_slab",2],["snow_mound",2]],a);const u=.75+Math.pow(Math.min(1,s+(t==="boulder_field"?.35:0)*s),2.2)*3.05;return{isRock:!0,kind:c,scale:Math.min(3.8,u)}}t==="dense_timber"&&e?c=this._pickWeighted([["birch",55],["pine_tall",13],["pine_wide",12],["pine_dead",6],["stump",4]],a):t==="dense_timber"?c=this._pickWeighted([["pine_tall",30],["pine_wide",24],["pine_dead",8],["birch",10],["shrub",14],["stump",6]],a):t==="chute_slalom"?c=this._pickWeighted([["pine_tall",5],["pine_wide",3],["pine_dead",1.2]],a):t==="powder_bowl"?c=this._pickWeighted([["pine_tall",4],["pine_wide",3],["birch",3],["pine_dead",.6]],a):c=this._pickWeighted([["pine_tall",4],["pine_wide",3],["birch",1],["shrub",1]],a);let h=.6+Math.pow(s,1.5)*1.7;return t==="chute_slalom"&&(h=.9+Math.pow(s,1.2)*1.4),(c==="shrub"||c==="stump")&&(h=Math.min(h,1.6)),{isRock:!1,kind:c,scale:Math.min(2.3,h)}}_scatterTerrainStage(t,e,i,n){const{mode:s,stageIdx:a,diff:o=0}=n;let l=n.themeIdx??-1;if(l<0){const x=this.getChunkAtZ((t+e)*.5);l=x&&typeof x.downhillThemeIdx=="number"?x.downhillThemeIdx:-1}const c=l===9||typeof a=="number"&&a%11===9,h=this.graphicsMode==="enhanced",d=s==="dense_timber"||s==="chute_slalom"?Math.max(6.2,11-o*4.2):Math.max(7.8,12.2-o*3.6),u=s==="dense_timber"?Math.min(21,Math.round((6+o*7.5)*1.5)):s==="chute_slalom"?Math.min(19,Math.round((6+o*6.5)*1.5)):s==="boulder_field"?Math.min(15,Math.round((5+o*5)*1.5)):Math.round((5+o*3)*1.5),f=this._makeSpacingGrid(),_=Math.max(5.6,(s==="chute_slalom"?7.8:s==="dense_timber"?9.4:9.6)-o*2.8),g=(x,M,v)=>{for(const w of i)if(!(M>w[0].z+8||M<w[w.length-1].z-10)&&this._minDistToTrail(w,x,M)<v)return!0;return!1},p=(x,M,v)=>{const w=Math.sin(this.runSeed+x*v+M*57.7)*43758.5453;return w-Math.floor(w)};for(let x=t;x>e;x-=d){const M=this.terrain.getValleyCenterX(x);for(let w=0;w<u;w++){const b=Math.sin(this.runSeed+x*17.31+w*83.7)*43758.5453,T=b-Math.floor(b),R=Math.sin(this.runSeed+x*31.19+w*127.3)*43758.5453,S=R-Math.floor(R),y=p(x,w,11.93),A=p(x,w,23.41),L=p(x,w,5.57);let P=(T-.5)*(jt.CANYON_HALF_WIDTH*1.9);s==="powder_bowl"&&(P=(T>.5?1:-1)*(Math.max(15,25-o*8)+S*(jt.CANYON_HALF_WIDTH-16)));const I=M+P,k=x+(S-.5)*6.5,O=this._pickScatterProp(s,c,null,y,A,L),W=O.isRock?"rock":"tree",G=Math.max(0,(O.isRock?O.scale*.9:O.scale*.5)-1);if(g(I,k,_+G)||this._isNearAnyRamp(I,k,10))continue;const tt=Math.max(0,O.scale-1)*(O.isRock?.9:.6);if(!f.canPlace(I,k,W,tt))continue;f.add(I,k,W,tt);const nt=this.terrain.getHeight(I,k),q=T*6.283,mt=O.isRock?this.props.createRock(O.kind,O.scale,T,S,h):this.props.createTree(O.kind,O.scale,T,S,h);!mt||!mt.mesh||(mt.mesh.position.set(I,nt,k),mt.mesh.rotation.y===0&&(mt.mesh.rotation.y=q),this.scene.add(mt.mesh),this.obstacles.push({type:O.isRock?"rock":"tree",x:I,y:nt,z:k,radius:mt.radius,height:mt.height,mesh:mt.mesh}))}const v=s==="boulder_field"?3:2;for(let w=0;w<v;w++){const b=p(x,w,41.7),T=p(x,w,67.3),R=p(x,w,89.9);let S=(b-.5)*(jt.CANYON_HALF_WIDTH*1.9);s==="powder_bowl"&&(S=(b>.5?1:-1)*(14+T*(jt.CANYON_HALF_WIDTH-14)));const y=M+S,A=x+(T-.5)*d;if(g(y,A,_+1.5)||this._isNearAnyRamp(y,A,10))continue;let L;s==="boulder_field"?L=R<.45?"glacier_shard":"snow_drift":s==="dense_timber"?L=R<.4?"shrub":"snow_drift":L=R<.2?"glacier_shard":"snow_drift";const P=.8+b*1;let I=null;if(L==="shrub"){const k=this.props.createTree("shrub",P,b,T,h);I=k&&k.mesh}else I=this.props.createAmbientProp(L,P,b,T);I&&(I.position.set(y,this.terrain.getHeight(y,A),A),I.rotation.y=R*6.283,this.scene.add(I),this.decorations.push({z:A,mesh:I}))}}}_nextPatternName(t){if(t===0)return"opening_drop";if(this.patternBag.length===0){this.patternBag=[...this.map.patterns];for(let e=this.patternBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this.patternBag[e],this.patternBag[i]]=[this.patternBag[i],this.patternBag[e]]}}return this.patternBag.pop()}_spawnNextSetpiece(){const t=this.patternIndex++,e=this.nextSpawnZ,i=this.terrain.getValleyCenterX(e),n=l=>{const c=Math.sin(this.runSeed+t*91.7+l*41.3)*43758.5453;return c-Math.floor(c)},s=this._nextPatternName(t),a=n(9)>.5?1:-1;let o=130;if(s==="opening_drop"||s==="wedge_chain"){const l=s==="opening_drop",c=l?78:66+Math.round(n(1)*16),h=l?i+4.8:i+(n(2)-.5)*16;this._addRamp({type:"wedge",x:h,z:e,length:c,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(e-c*.5)*.72,lipLift:.95});const d=l?-1:a,u=e-c-17,f=this.terrain.getValleyCenterX(u)+d*6.5;this._addRing(f,this.terrain.getHeight(f,u)+8.8,u);const m=e-c-33,_=68+Math.round(n(3)*14),g=this.terrain.getValleyCenterX(m-_*.4)+d*12.5;this._addRamp({type:"wedge",x:g,z:m,length:_,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(m-_*.5)*.72,lipLift:1.05}),this._scatterForest(e-15,m-_-12),o=c+33+_+30}else if(s==="halfpipe_corridor"){const l=76+Math.round(n(1)*16),c=this.terrain.getValleyCenterX(e-l*.5),h=-this.terrain.getValleySlopeX(e-l*.5)*.72;this._addRamp({type:"right_ramp",x:c-21,z:e,length:l,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1.05}),this._addRamp({type:"left_ramp",x:c+21,z:e-8,length:l,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1.05});const d=e-26,u=this.terrain.getValleyCenterX(d);this._addRamp({type:"kicker",x:u,z:d,length:20,halfWidth:6,peakHeight:5.4,elevOffset:-.3,rotY:h,lipLift:0});const f=d-32,m=this.terrain.getValleyCenterX(f);this._addRing(m,this.terrain.getHeight(m,f)+9.4,f),this._scatterForest(e+5,e-l-22),o=l+38}else if(s==="slalom_weave"){let l=e,c=a;const h=this.map.id==="aurora"||this.map.id==="cyber"?4:3;for(let d=0;d<h;d++){const u=54+Math.round(n(d+2)*12),f=this.terrain.getValleyCenterX(l-u*.5),m=-this.terrain.getValleySlopeX(l-u*.5)*.7,_=f+c*(11.5+n(d+6)*3.5);if(this._addRamp({type:c>0?"left_ramp":"right_ramp",x:_,z:l,length:u,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:m+c*.06,lipLift:.95}),d<h-1){const g=l-u-14,p=this.terrain.getValleyCenterX(g);this._addRing(p,this.terrain.getHeight(p,g)+8.4,g)}l-=u+28,c*=-1}this._scatterForest(e+5,l-10),o=e-l+22}else if(s==="step_down_surf"){let l=e,c=a;const h=[3.6,1.4,-.4];for(let d=0;d<3;d++){const u=52+d*8,f=this.terrain.getValleyCenterX(l-u*.5),m=-this.terrain.getValleySlopeX(l-u*.5)*.72,_=d===2?"wedge":c>0?"left_ramp":"right_ramp",g=d===2?f:f+c*12;this._addRamp({type:_,x:g,z:l,length:u,halfWidth:10.2,peakHeight:12,elevOffset:h[d],rotY:m,lipLift:d===2?1.2:.75});const p=l-u-13,x=this.terrain.getValleyCenterX(p)-c*4;this._addRing(x,this.terrain.getHeight(x,p)+9.2+h[d]*.5,p),l-=u+26,c*=-1}this._scatterForest(e+5,l-10),o=e-l+20}else if(s==="sky_bridge"){const c=this.terrain.getValleyCenterX(e-23),h=-this.terrain.getValleySlopeX(e-46*.5)*.72;this._addRamp({type:"kicker",x:c,z:e,length:20,halfWidth:6.5,peakHeight:5.8,elevOffset:-.2,rotY:h,lipLift:0});const d=e-34,u=86,f=this.terrain.getValleyCenterX(d-u*.5),m=-this.terrain.getValleySlopeX(d-u*.5)*.72;this._addRamp({type:"wedge",x:f,z:d,length:u,halfWidth:9.6,peakHeight:11.4,elevOffset:3.4,rotY:m,lipLift:1.2});for(const p of[.35,.85]){const x=d-u*p,M=this.terrain.getValleyCenterX(x);this._addRing(M,this.terrain.getHeight(M,x)+14.5,x)}const _=d-32,g=this.terrain.getValleyCenterX(_)+a*22;this._addRamp({type:"kicker",x:g,z:_,length:19,halfWidth:6,peakHeight:5.5,elevOffset:-.3,rotY:m,lipLift:0}),this._scatterForest(e+5,d-u-18),o=34+u+36}else if(s==="ring_tunnel"){const c=a,h=this.terrain.getValleyCenterX(e-96*.5),d=-this.terrain.getValleySlopeX(e-96*.5)*.72;this._addRamp({type:c>0?"left_ramp":"right_ramp",x:h+c*12,z:e,length:96,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:d,lipLift:1.15});for(const u of[.22,.52,.82]){const f=96*u,m=e-f*Math.cos(d),_=h+c*12-c*4.5-f*Math.sin(d);this._addRing(_,this.terrain.getHeight(_,m)+7.2,m)}this._scatterForest(e+5,e-96-18),o=130}else if(s==="curved_spiral_surf"){const l=a;let c=this.terrain.getValleyCenterX(e)+l*14,h=e,d=-this.terrain.getValleySlopeX(h)*.7;const u=46;for(let f=0;f<3;f++){if(this._addRamp({type:l>0?"left_ramp":"right_ramp",x:c,z:h,length:u,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:d,lipLift:f===2?1.25:0}),f===1){const m=h-u*.5,_=c-l*4.8;this._addRing(_,this.terrain.getHeight(_,m)+8.5,m)}c-=Math.sin(d)*(u-2),h-=Math.cos(d)*(u-2),d-=l*.16}this._scatterForest(e+5,h-16),o=e-h+32}else if(s==="bridge_overpass"){const c=this.terrain.getValleyCenterX(e-42),h=-this.terrain.getValleySlopeX(e-84*.5)*.72;this._addRamp({type:"wedge",x:c,z:e-10,length:74,halfWidth:9.2,peakHeight:11,elevOffset:4.4,rotY:h,lipLift:1.2}),this._addRing(c,this.terrain.getHeight(c,e-48)+16.5,e-48),this._addRamp({type:"right_ramp",x:c-22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1}),this._addRamp({type:"left_ramp",x:c+22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1}),this._addRing(c,this.terrain.getHeight(c,e-78)+7.2,e-78),this._scatterForest(e+5,e-84-18),o=120}else if(s==="gap_transfer_chain"){let l=e,c=a;for(let h=0;h<4;h++){const u=this.terrain.getValleyCenterX(l-23);if(this._addRamp({type:"wedge",x:u+c*14,z:l,length:46,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:-this.terrain.getValleySlopeX(l-46*.5)*.72,lipLift:1.1}),h<3){const f=l-46-11,m=this.terrain.getValleyCenterX(f);this._addRing(m,this.terrain.getHeight(m,f)+8.8,f)}l-=68,c*=-1}this._scatterForest(e+5,l-14),o=e-l+22}else if(s==="double_decker_surf"){const c=a,h=this.terrain.getValleyCenterX(e-88*.5),d=-this.terrain.getValleySlopeX(e-88*.5)*.72;this._addRamp({type:c>0?"left_ramp":"right_ramp",x:h+c*14,z:e,length:88,halfWidth:11.4,peakHeight:13.6,elevOffset:-.5,rotY:d,lipLift:1.05}),this._addRamp({type:c>0?"left_ramp":"right_ramp",x:h+c*18,z:e-6,length:76,halfWidth:9,peakHeight:10.6,elevOffset:6.2,rotY:d,lipLift:1.2});for(const u of[.3,.72]){const f=e-88*u,m=h+c*12;this._addRing(m,this.terrain.getHeight(m,f)+14.5,f)}this._scatterForest(e+5,e-88-18),o=122}else if(s==="canyon_mega_kickers"){const l=-this.terrain.getValleySlopeX(e-35)*.72;for(let u=0;u<3;u++){const f=e-u*34,m=this.terrain.getValleyCenterX(f)+(u-1)*14*a;this._addRamp({type:"kicker",x:m,z:f,length:21,halfWidth:6.4,peakHeight:6,elevOffset:-.3,rotY:l,lipLift:0});const _=f-24,g=this.terrain.getValleyCenterX(_)+(u-1)*13*a;this._addRing(g,this.terrain.getHeight(g,_)+10.6,_)}const c=e-102,h=72,d=this.terrain.getValleyCenterX(c-h*.5);this._addRamp({type:"wedge",x:d,z:c,length:h,halfWidth:10.8,peakHeight:12.8,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(c-h*.5)*.72,lipLift:1.1}),this._scatterForest(e+5,c-h-15),o=102+h+34}else{const l=e,c=this.terrain.getValleyCenterX(l),h=-this.terrain.getValleySlopeX(l-20)*.72;this._addRamp({type:"kicker",x:c-15,z:l,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:h,lipLift:0}),this._addRamp({type:"kicker",x:c+15,z:l-10,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:h,lipLift:0});const d=l-46,u=90,f=this.terrain.getValleyCenterX(d-u*.5);this._addRamp({type:"wedge",x:f,z:d,length:u,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(d-u*.5)*.72,lipLift:1.25});const m=d-u-20,_=this.terrain.getValleyCenterX(m);this._addRing(_,this.terrain.getHeight(_,m)+9.8,m),this._scatterForest(e+5,m-15),o=46+u+42}this.nextSpawnZ-=o}_addRing(t,e,i){const n=new it(this.ringGeo,this.ringMat);n.position.set(t,e,i),this.scene.add(n),this.rings.push({x:t,y:e,z:i,radius:5.4,collected:!1,mesh:n})}_addRamp(t){const{type:e,x:i,z:n,length:s,halfWidth:a,peakHeight:o,elevOffset:l=-.5,rotY:c=0,lipLift:h=1,floating:d=!1,allowOverlap:u=!1}=t,f=i-Math.sin(c)*s,m=n-Math.cos(c)*s,_=this.map.slopeGrade??jt.SLOPE_GRADE,g=d?n*_+l:this.terrain.getHeight(i,n)+l;if(d&&!u&&e!=="kicker"&&this._wouldRampOverlap(i,n,f,m,s,a,g,o,d))return null;const x=((d?m*_+l:this.terrain.getHeight(f,m)+l)-g)/s,M={type:e,x:i,y:g,z:n,endZ:Math.min(n,m),length:s,halfWidth:a,peakHeight:o,rotY:c,cosY:Math.cos(c),sinY:Math.sin(c),slopePerM:x,lipLift:h,floating:d,minLx:e==="right_ramp"?0:-a,maxLx:e==="left_ramp"?0:a,mesh:null};return M.mesh=this._buildRampMesh(M),this.scene.add(M.mesh),this.ramps.push(M),M}_wouldRampOverlap(t,e,i,n,s,a,o,l,c){if(!c)return!1;const h=Math.min(e,n),d=Math.max(.01,s),u=(i-t)/d,f=(n-e)/d,m=-f,_=u;for(let g=0;g<this.ramps.length;g++){const p=this.ramps[g];if(!p.floating||p.type==="kicker"||h>p.z-2||e<p.endZ+2||Math.abs(o-p.y)>=5.5)continue;const x=a+.5;for(let M=2;M<=d-2;M+=4)for(let v=-1;v<=1;v++){const w=t+u*M+m*x*v,b=e+f*M+_*x*v,T=w-p.x,R=b-p.z,S=T*p.cosY-R*p.sinY,y=-(T*p.sinY+R*p.cosY);if(y>2&&y<p.length-2&&S>p.minLx-.5&&S<p.maxLx+.5)return!0}}return!1}_evalRampSurfaceY(t,e,i){const n=Math.max(0,Math.min(1,i/t.length)),s=t.y+i*t.slopePerM;if(t.type==="kicker")return s+t.peakHeight*Math.pow(n,1.65);let a=0;if(n>.82&&t.lipLift>0){const c=(n-.82)/.18;a=t.lipLift*c*c}const o=Math.min(1,Math.abs(e)/t.halfWidth),l=t.peakHeight*(1-o);return s+l+a}_buildRampMesh(t){const e=new Zt,i=20,n=t.type==="kicker",s=(l,c,h)=>{const d=n?4:3,u=[],f=[],m=[];for(let x=0;x<=i;x++){const M=x/i*t.length;for(let v=0;v<=d;v++){const w=l+v/d*(c-l),b=this._evalRampSurfaceY(t,w,M),T=t.x+w*t.cosY-M*t.sinY,R=t.z-w*t.sinY-M*t.cosY;u.push(T,b,R),f.push(v/d,M/16)}}const _=d+1;for(let x=0;x<i;x++)for(let M=0;M<d;M++){const v=x*_+M,w=v+1,b=(x+1)*_+M,T=b+1;m.push(v,w,b,w,T,b)}const g=new ae;g.setAttribute("position",new $t(u,3)),g.setAttribute("uv",new $t(f,2)),g.setIndex(m),g.computeVertexNormals();const p=new it(g,h);return p.castShadow=!0,p.receiveShadow=!0,p},a=(l,c)=>{const h=[],d=[];for(let f=0;f<=i;f++){const m=f/i*t.length,_=this._evalRampSurfaceY(t,l,m),g=_-c,p=t.x+l*t.cosY-m*t.sinY,x=t.z-l*t.sinY-m*t.cosY;h.push(p,_,x),h.push(p,g,x)}for(let f=0;f<i;f++){const m=f*2,_=m+1,g=m+2,p=m+3;d.push(m,_,g,_,p,g)}const u=new ae;return u.setAttribute("position",new $t(h,3)),u.setIndex(d),u.computeVertexNormals(),new it(u,n?this.kickerMat:this.surfBaseMat)},o=l=>{const c=t.type==="wedge"?[-t.halfWidth,0,t.halfWidth]:t.type==="right_ramp"?[0,t.halfWidth]:[-t.halfWidth,0],h=[],d=[],u=t.y+l*t.slopePerM-(t.floating?1.4:4);for(let m=0;m<c.length;m++){const _=c[m],g=this._evalRampSurfaceY(t,_,l),p=t.x+_*t.cosY-l*t.sinY,x=t.z-_*t.sinY-l*t.cosY;h.push(p,g,x),h.push(p,u,x)}for(let m=0;m<c.length-1;m++){const _=m*2,g=_+1,p=_+2,x=_+3;d.push(_,g,p,g,x,p)}const f=new ae;return f.setAttribute("position",new $t(h,3)),f.setIndex(d),f.computeVertexNormals(),new it(f,t.floating?this.floatingHullMat:this.surfBaseMat)};if(n){e.add(s(-t.halfWidth,t.halfWidth,this.kickerMat)),e.add(a(-t.halfWidth,9)),e.add(a(t.halfWidth,9));const l=t.length,c=this._evalRampSurfaceY(t,0,l),h=t.x-l*t.sinY,d=t.z-l*t.cosY,u=new it(new Gt(t.halfWidth*2,.35,.9),this.kickerLipMat);u.position.set(h,c-.1,d),u.rotation.y=t.rotY,e.add(u);for(const f of[-1,1]){const m=t.x+f*(t.halfWidth+.3)*t.cosY-l*t.sinY,_=t.z-f*(t.halfWidth+.3)*t.sinY-l*t.cosY,g=new it(new Ue(.08,.08,3.2,6),this.kickerLipMat);g.position.set(m,c+1.4,_),e.add(g)}}else{const l=t.floating?1.5:6;if((t.type==="wedge"||t.type==="right_ramp")&&(e.add(s(0,t.halfWidth,this.surfIceMat)),e.add(a(t.halfWidth,l))),(t.type==="wedge"||t.type==="left_ramp")&&(e.add(s(-t.halfWidth,0,this.surfIceMat)),e.add(a(-t.halfWidth,l))),t.type!=="wedge"&&e.add(a(0,t.floating?t.peakHeight+1.4:t.peakHeight+6)),e.add(o(0)),e.add(o(t.length)),t.floating){const u=[];for(let m=0;m<=i;m++){const _=m/i*t.length,g=t.y+_*t.slopePerM-1.3,p=t.x-_*t.sinY,x=t.z-_*t.cosY;u.push(new N(p,g,x))}const f=new it(new ei(new ti(u),16,.24,6,!1),this.surfEdgeMat);e.add(f)}const c=[];for(let u=0;u<=i;u++){const f=u/i*t.length,m=this._evalRampSurfaceY(t,0,f)+.08,_=t.x-f*t.sinY,g=t.z-f*t.cosY;c.push(new N(_,m,g))}const h=new ti(c),d=new it(new ei(h,22,.2,6,!1),this.surfEdgeMat);e.add(d)}return e}queryRampContact(t,e=.9){let i=null,n=1/0;for(let s=0;s<this.ramps.length;s++){const a=this.ramps[s];if(t.z>a.z+6||t.z<a.endZ-6)continue;const o=t.x-a.x,l=t.z-a.z,c=o*a.cosY-l*a.sinY,h=-(o*a.sinY+l*a.cosY);if(h<-.5||h>(a.type==="kicker"?a.length:a.length+.4)||c<a.minLx-.5||c>a.maxLx+.5)continue;const d=Math.max(0,Math.min(a.length,h)),u=Math.max(a.minLx,Math.min(a.maxLx,c)),f=this._evalRampSurfaceY(a,u,d),m=.25;let _=u,g=u;a.type==="wedge"?u>=0?(_=Math.max(0,u-m),g=Math.min(a.maxLx,u+m)):(_=Math.max(a.minLx,u-m),g=Math.min(0,u+m)):(_=Math.max(a.minLx,u-m),g=Math.min(a.maxLx,u+m));const p=Math.max(.01,g-_),x=(this._evalRampSurfaceY(a,g,d)-this._evalRampSurfaceY(a,_,d))/p,M=Math.max(0,d-m),v=Math.min(a.length,d+m),w=Math.max(.01,v-M),b=(this._evalRampSurfaceY(a,u,v)-this._evalRampSurfaceY(a,u,M))/w,T=a.cosY,R=x,S=-a.sinY,y=-a.sinY,A=b,L=-a.cosY,P=A*S-L*R,I=L*T-y*S,k=y*R-A*T,O=Math.hypot(P,I,k)||1,W=new N(P/O,I/O,k/O);W.y<0&&W.negate();const tt=(t.y-f)*W.y;if(tt<=e&&tt>=-2.4){const nt=Math.abs(tt);if(nt<n){n=nt;let q=0;a.type!=="kicker"&&(a.type==="right_ramp"?q=1:a.type==="left_ramp"?q=-1:q=u>=0?1:-1),i={ramp:a,normal:W,surfY:f,signedDist:tt,penetration:e-tt,u:d,lx:u,faceSide:q,isKicker:a.type==="kicker",nearExit:d>a.length*.88}}}}return i}checkRings(t){let e=null;for(const i of this.rings){if(i.collected)continue;if((t.x-i.x)**2+(t.y-i.y)**2+(t.z-i.z)**2<i.radius*i.radius){i.collected=!0,i.mesh.material=this.ringHitMat,e=i;break}}return e}checkObstacleCollision(t,e=.65){for(let i=0;i<this.obstacles.length;i++){const n=this.obstacles[i];if(Math.abs(t.z-n.z)>6||t.y>n.y+n.height)continue;const s=t.x-n.x,a=t.z-n.z,o=n.radius+e;if(s*s+a*a<o*o)return n}return null}_scatterForest(t,e){const i=this.getDifficultyAtZ((t+e)*.5),n=Math.max(9.5,16.5-i*5.5),s=this.map.treeDensity??4,a=Math.min(13,Math.round((Math.max(2,s-1)+i*4.5)*1.3)),o=this.map.obstacleTheme||"alpine",l=Math.max(9.5,14-i*3.5),c=this._makeSpacingGrid(),h=this.graphicsMode==="enhanced";for(let d=t;d>e;d-=n){const u=this.terrain.getValleyCenterX(d);for(let f=0;f<a;f++){const m=Math.sin(this.runSeed+d*13.37+f*71.1)*43758.5453,_=m-Math.floor(m),g=Math.sin(this.runSeed+d*29.73+f*113.9)*43758.5453,p=g-Math.floor(g),x=Math.sin(this.runSeed+d*7.91+f*59.3)*43758.5453,M=x-Math.floor(x),v=(_-.5)*(jt.CANYON_HALF_WIDTH*1.9),w=u+v,b=d+(p-.5)*10;if(b>-65&&Math.abs(v)<26||this._isNearAnyRamp(w,b,l))continue;const T=p>.76,R=.65+Math.pow(_,1.4)*1.45,S=.8+Math.pow(M,2)*2.6,y=T?Math.max(0,S-1)*.9:Math.max(0,R-1)*.6;if(!c.canPlace(w,b,T?"rock":"tree",y))continue;c.add(w,b,T?"rock":"tree",y);const A=this.terrain.getHeight(w,b);if(o==="crystal"&&!T){const L=.9+_*.95,P=new it(this.spireGeo,this.crystalMat);P.position.set(w,A+3.2*L,b),P.scale.set(L,L*1.15,L),P.rotation.y=p*Math.PI,P.castShadow=!0,this.scene.add(P),this.obstacles.push({type:"crystal",x:w,y:A,z:b,radius:1.05*L,height:8.5*L,mesh:P})}else if(o==="arctic"&&p>.55&&!T){const L=.85+_*.8,P=new it(this.spireGeo,this.iceCrystalMat);P.position.set(w,A+3*L,b),P.scale.set(L,L,L),P.rotation.y=p*Math.PI,P.castShadow=!0,this.scene.add(P),this.obstacles.push({type:"crystal",x:w,y:A,z:b,radius:1*L,height:8*L,mesh:P})}else if(T){let L;o==="canyon"?L=this._pickWeighted([["boulder_slab",3],["spire_rock",3],["rock_cluster",2],["boulder_round",1]],_):o==="arctic"||o==="crystal"?L=this._pickWeighted([["ice_boulder",3],["rock_cluster",2],["boulder_round",1],["snow_mound",1]],_):L=this._pickWeighted([["boulder_round",3],["rock_cluster",3],["boulder_slab",2],["snow_mound",1.5],["spire_rock",.8]],_);const P=this.props.createRock(L,S,_,p,h);P.mesh.position.set(w,A,b),P.mesh.rotation.y=p*6.283,this.scene.add(P.mesh),this.obstacles.push({type:"rock",x:w,y:A,z:b,radius:P.radius,height:P.height,mesh:P.mesh})}else{const L=o==="canyon"?this._pickWeighted([["pine_dead",3],["shrub",3],["stump",2],["pine_wide",1]],M):this._pickWeighted([["pine_tall",4],["pine_wide",3],["pine_dead",.8],["birch",1.5],["shrub",1.2],["stump",.6]],M),P=this.props.createTree(L,R,_,p,h);P.mesh.position.set(w,A,b),P.mesh.rotation.y=p*6.283,this.scene.add(P.mesh),this.obstacles.push({type:"tree",x:w,y:A,z:b,radius:P.radius,height:P.height,mesh:P.mesh})}}}}_isNearAnyRamp(t,e,i){for(let n=0;n<this.ramps.length;n++){const s=this.ramps[n];if(e>s.z+i+14||e<s.endZ-i-18)continue;const a=t-s.x,o=e-s.z,l=a*s.cosY-o*s.sinY,c=-(a*s.sinY+o*s.cosY);if(c>-i-12&&c<s.length+i+18&&l>s.minLx-i&&l<s.maxLx+i)return!0}for(let n=0;n<this.rails.length;n++){const s=this.rails[n];if(t<s.clearMinX||t>s.clearMaxX||e<s.clearMinZ||e>s.clearMaxZ)continue;const a=t-s.exitPt.x,o=e-s.exitPt.z,l=a*s.exitDirX+o*s.exitDirZ;if(l>=-2&&l<=s.exitRunwayLen){const f=Math.abs(-a*s.exitDirZ+o*s.exitDirX),m=7+l/s.exitRunwayLen*4.5;if(f<=m)return!0}const c=t-s.entryPt.x,h=e-s.entryPt.z,d=-(c*s.entryDirX+h*s.entryDirZ);if(d>=-2&&d<=s.entryRunwayLen&&Math.abs(-c*s.entryDirZ+h*s.entryDirX)<=6.5)return!0;const u=6.2*6.2;for(let f=0;f<s.segData.length;f++){const m=s.segData[f],_=m.b.x-m.a.x,g=m.b.z-m.a.z,p=_*_+g*g||1;let x=((t-m.a.x)*_+(e-m.a.z)*g)/p;x<0?x=0:x>1&&(x=1);const M=t-(m.a.x+_*x),v=e-(m.a.z+g*x);if(M*M+v*v<u)return!0}}return!1}_computeSlopeQuat(t,e){const n=this.terrain.getHeight(t-1.2,e),s=this.terrain.getHeight(t+1.2,e),a=this.terrain.getHeight(t,e-1.2),o=this.terrain.getHeight(t,e+1.2);return this._tmpNormal.set(n-s,1.2*2,a-o).normalize(),this._tmpQuat.setFromUnitVectors(this._upVec,this._tmpNormal)}_addContactShadow(t,e,i,n){const s=new it(this.shadowDiscGeo,this.contactShadowMat);s.position.set(t,e+.08,i),s.quaternion.copy(this._computeSlopeQuat(t,i));const a=n*2;return s.scale.set(a,1,a),s.userData.isContactShadow=!0,s.visible=this.graphicsMode==="enhanced",this.scene.add(s),this.decorations.push({z:i,mesh:s}),s}_createPineTree(t,e=null,i=null){const n=new Zt,s=this.graphicsMode==="enhanced",a=new it(this.trunkGeo,this.trunkMat);a.position.y=.7,a.castShadow=!0,n.add(a);const o=new it(this.cone0Geo,this.pineMatAlt);o.position.set(.06,2.65,-.05),o.rotation.y=.42,o.castShadow=!0,o.userData.enhancedOnly=!0,o.visible=s,n.add(o);const l=new it(this.cone1Geo,this.pineMat);l.position.y=4,l.castShadow=!0,n.add(l);const c=new it(this.cone2Geo,this.pineMatAlt);c.position.y=6.2,c.rotation.y=.78,c.castShadow=!0,n.add(c);const h=new it(this.cone3Geo,this.pineSnowMat);h.position.y=8.1,h.rotation.y=.25,h.castShadow=!0,n.add(h);const d=new it(this.shadowDiscGeo,this.contactShadowMat);return d.position.y=1.22/Math.max(.25,t),e!==null&&i!==null&&d.quaternion.copy(this._computeSlopeQuat(e,i)),d.scale.set(6,1,6),d.userData.isContactShadow=!0,d.visible=s,n.add(d),n.scale.setScalar(t),n}}class i0{constructor(t,e){this.terrain=t,this.course=e,this.profile=Ir.snowboard,this.pos=new N,this.vel=new N,this.surfaceNormal=new N(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.railYaw=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.grindSide=1,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.onStartDeck=!0,this.strafeSync=0,this.speed=0,this.horizSpeed=0,this.speedGainRate=0,this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason="",this.onEvent=null,this.reset("snowboard")}setProfile(t){this.profile=Ir[t]||Ir.snowboard}reset(t){t&&this.setProfile(t);const e=this.course.getSpawnPoint();this.pos.copy(e),this.vel.set(0,-1.6,-17.5),this.surfaceNormal.set(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.onStartDeck=!!this.course.startPlatform,this.strafeSync=0,this.speedGainRate=0,this._resetAirTricks(),this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason=""}_resetAirTricks(){this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[]}_emit(t,e={}){this.onEvent&&this.onEvent(t,e)}step(t,e){if(this.crashed){this.vel.y-=jt.GRAVITY*t,this.pos.addScaledVector(this.vel,t);const q=this.terrain.getHeight(this.pos.x,this.pos.z)+.65;this.pos.y<q&&(this.pos.y=q,this.vel.y=Math.max(0,-this.vel.y*.25),this.vel.x*=Math.max(0,1-4*t),this.vel.z*=Math.max(0,1-4*t)),this.speed=this.vel.length();return}this.prevState=this.state;const i=this.vel.length();this.difficulty=this.course.getDifficultyAtZ(this.pos.z),e.jumpPressed?this.jumpBuffer=Yt.JUMP_BUFFER_TIME:this.jumpBuffer>0&&(this.jumpBuffer=Math.max(0,this.jumpBuffer-t)),this.railCooldown>0&&(this.railCooldown=Math.max(0,this.railCooldown-t)),this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-t));const n=this.yaw;let s=0;e.mouseDeltaX!==0&&(s-=e.mouseDeltaX*Yt.MOUSE_SENSITIVITY);const a=(e.turnLeft?1:0)-(e.turnRight?1:0);a!==0&&(s+=a*Yt.TURN_BIND_YAWSPEED*t);let o=(e.right?1:0)-(e.left?1:0);e.touchActive&&Math.abs(e.touchX)>.08&&(o=e.touchX);const l=e.pointerLocked||e.mouseDrag||a!==0;if(!l&&Math.abs(o)>.05&&this.state!=="SURFING"&&this.state!=="GRINDING"){const q=this.state==="AIRBORNE"?e.touchActive?1.45:1.05:1.25;s-=o*q*t}this.yaw+=s,this.state!=="AIRBORNE"&&(this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)),this.yaw=Math.max(-1.42,Math.min(1.42,this.yaw)));const c=(this.yaw-n)/t,h=-Math.sin(this.yaw),d=-Math.cos(this.yaw),u=Math.cos(this.yaw),f=-Math.sin(this.yaw),m=this.railCooldown<=0?this.course.queryRailContact(this.pos,this.activeRail):null,_=m?null:this.course.queryStartPlatform(this.pos,.94),g=m||_?null:this.course.queryRampContact(this.pos,.94),p=this.terrain.getHeight(this.pos.x,this.pos.z),x=this.terrain.getNormal(this.pos.x,this.pos.z);let M=!1,v=!1,w=!1,b=!1;this.onStartDeck=!1;const T=this.state==="GRINDING"?14:5.5;if(m&&this.vel.y<=T){M=!0,this.activeRail=m.rail,this.railType=m.type,this.railShape=m.shape||"straight",this.railLabel=m.label||(m.type==="log"?"TIMBER LOG":"RAIL GRIND"),this.railPointsMult=m.pointsMult||1,this.railProgress=m.progress??0,this.railYaw=m.rotY;const q=Math.min(1,t*24);this.pos.x+=(m.centerX-this.pos.x)*q,this.pos.z+=(m.centerZ-this.pos.z)*q;const mt=m.railTopY+.88;this.state==="GRINDING"?this.pos.y=mt:this.pos.y+=(mt-this.pos.y)*Math.min(1,t*32),this.surfaceNormal.copy(m.normal)}else if(_&&this.vel.y<=6)b=!0,this.onStartDeck=!0,this.pos.y=_.surfY+.88,this.surfaceNormal.copy(_.normal);else if(g){const q=this.vel.dot(g.normal);g.isKicker&&this.kickerCooldown<=0?(q<8.5||this.prevOnKicker)&&(w=!0,b=!0,this.surfaceNormal.copy(g.normal),this.pos.y=g.surfY+.86,this._clipVelocity(g.normal,1)):!g.isKicker&&q<6.5&&(g.normal.y>=Yt.STANDABLE_NORMAL_Y?(b=!0,this.surfaceNormal.copy(g.normal),this.pos.y=Math.max(this.pos.y,g.surfY+.86)):(v=!0,this.surfaceNormal.copy(g.normal),this.surfFaceSide=g.faceSide,g.penetration>0&&this.pos.addScaledVector(g.normal,g.penetration)))}if(!M&&!v&&!b){const q=this.prevState==="GROUND"&&!this.onStartDeck&&this.vel.y<3.2,mt=q?Yt.GROUND_STICK_DIST:.96;if(this.pos.y<=p+mt&&this.vel.y<=6.5){b=!0,this.pos.y=p+.88,this.surfaceNormal.copy(x);const Nt=this.vel.dot(x);q&&Nt>0&&this.vel.addScaledVector(x,-Nt*.85)}}if(M){if(this.state==="AIRBORNE"&&this._handleLanding(!1,null),this.state!=="GRINDING"){this.grindTime=0,this.grindPoints=0,this.crouchBounce=Math.max(this.crouchBounce,.45);const q=this.pos.x-m.centerX;this.grindSide=q<0?-1:1,this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=4.5;const mt=Math.max(26,this.vel.length()+3);this.vel.copy(m.tangent).multiplyScalar(mt),this._emit("rail_start",{type:m.type})}this.surfaceNormal.copy(m.normal),this.state="GRINDING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0,this.grindTime+=t}else if(v)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!0,g),this.state="SURFING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime+=t;else if(b)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!1,g),this.state="GROUND",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0;else{if(this.state==="GRINDING"&&this._finishGrind(!0),this.prevOnKicker&&this.kickerCooldown<=0){const q=Math.hypot(this.vel.x,this.vel.z);this.vel.y=Math.min(Math.max(this.vel.y+1.8,q*.27),14.5),this.kickerCooldown=.18}if(this.state==="SURFING"&&this.surfTime>.14){const q=Math.hypot(this.vel.x,this.vel.z);this.vel.y>-2.5&&q>20&&(this.vel.y=Math.min(this.vel.y+Yt.SURF_LIP_LAUNCH_BOOST,11.5),this._emit("surf_launch",{speed:q}))}this.state="AIRBORNE",this.airTime+=t,this.surfTime=0,this.coyoteTimer=Math.max(0,this.coyoteTimer-t)}if(this.state==="GRINDING"&&m){const q=Math.min(Yt.MAX_SNOW_SPEED+10+this.difficulty*8,Math.max(26,this.vel.length()+6.5*t));this.vel.copy(m.tangent).multiplyScalar(q),this.pos.addScaledVector(this.vel,t),l||(this.yaw+=(this.railYaw-this.yaw)*Math.min(1,t*8)),this.grindPoints+=340*this.profile.trickMultiplier*this.railPointsMult*t,this.comboDecayTimer=4.5,this.strafeSync=Math.min(1,this.strafeSync+t*4),this.carveLean+=(o*.75-this.carveLean)*Math.min(1,t*10),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*10)}else if(this.state==="GROUND")this._stepGround(t,e,o,h,d,u,f,w),this.pos.addScaledVector(this.vel,t);else{this.vel.y-=.5*jt.GRAVITY*t,this._sourceAirAccelerate(t,o,c,u,f,v),v&&this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE),this.pos.addScaledVector(this.vel,t);const q=this.course.queryRampContact(this.pos,.94);if(q&&!q.isKicker&&q.normal.y<Yt.STANDABLE_NORMAL_Y&&(q.penetration>0&&this.pos.addScaledVector(q.normal,q.penetration),this._clipVelocity(q.normal,Yt.SURF_OVERBOUNCE),this.surfaceNormal.copy(q.normal),this.surfFaceSide=q.faceSide),this.vel.y-=.5*jt.GRAVITY*t,v||q&&!q.isKicker){const dt=q&&!q.isKicker?q.normal:this.surfaceNormal;this._clipVelocity(dt,Yt.SURF_OVERBOUNCE),this.strafeSync>.35&&(this.comboDecayTimer=Math.max(this.comboDecayTimer,3.5));const ct=-this.surfFaceSide*.85;this.carveLean+=(ct-this.carveLean)*Math.min(1,t*11),this.tuckAmount+=(.25-this.tuckAmount)*Math.min(1,t*8)}else this._stepAirTricks(t,e,o,c);const mt=Yt.AIR_DRAG_THRESHOLD-3+this.difficulty*9,Nt=Yt.MAX_VELOCITY-4+this.difficulty*14,Z=this.vel.length();if(Z>mt){const dt=Z-mt,ct=v?Yt.SURF_RAMP_DRAG*t:Yt.AIR_HIGH_SPEED_DRAG*dt*t;this.vel.multiplyScalar(Math.max(.5,1-ct))}const et=this.vel.length();et>Nt&&this.vel.multiplyScalar(Nt/et),this.vel.y>18.5&&(this.vel.y=18.5)}this.jumpBuffer>0&&this.coyoteTimer>0&&this._executeJump(w);const R=this.terrain.getValleyCenterX(this.pos.z),S=jt.CANYON_HALF_WIDTH+18,y=this.pos.x-R;Math.abs(y)>S&&(this.pos.x=R+Math.sign(y)*S,this.vel.x=-Math.sign(y)*Math.max(6,Math.abs(this.vel.x)*.55));const A=this.terrain.getHeight(this.pos.x,this.pos.z);if(!this.onStartDeck&&this.pos.y<A+.86&&(this.pos.y=A+.86,this.vel.y<0)){const q=this.terrain.getNormal(this.pos.x,this.pos.z);this._clipVelocity(q,1)}const L=this.course.checkStageTransition(this.pos.z);if(L){const q=L.zone==="downhill",Nt=Math.round((q?1200:500)*(1+this.difficulty*.85));this.score+=Nt,this.comboMultiplier=Math.min(8,this.comboMultiplier+(q?.5:.25)),this.comboDecayTimer=5.5,this._emit("stage_transition",{...L,bonus:Nt})}else if(this.course.map.mode!=="staged"){const q=Math.floor(this.distance/700)+1;if(q>this.lastEndlessZone){this.lastEndlessZone=q;const mt=Math.round(400*q);this.score+=mt,this._emit("zone_level_up",{level:q,bonus:mt})}}const P=this.course.checkRings(this.pos);if(P){const mt=this.vel.clone().normalize();this.vel.addScaledVector(mt,6.8),this.vel.y=Math.min(Math.max(this.vel.y+1.8,4.4),12),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5;const Nt=Math.round(400*this.comboMultiplier);this.score+=Nt,this._emit("ring",{points:Nt,pos:P})}const I=this.course.checkSlalomGates(this.pos);if(I)if(I.hit){this.trailStreak++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.15),this.comboDecayTimer=4.5;const q=140+Math.min(this.trailStreak,8)*45,mt=Math.round(q*this.comboMultiplier);this.score+=mt;const Nt=this.vel.length();if(Nt>4&&Nt<Yt.MAX_SNOW_SPEED+6){const Z=this.vel.clone().normalize();this.vel.addScaledVector(Z,2.2)}this._emit("trail_gate",{streak:this.trailStreak,points:mt})}else this.trailStreak=0;const k=this.course.getAbyssKillInfo(this.pos);if(k&&this.pos.y<k.killY){this._triggerCrash(k.reason);return}const O=this.course.checkObstacleCollision(this.pos,.62);if(O){const q=O.type==="tree"?"CLIPPED A PINE TREE":O.type==="crystal"?"SHATTERED A CRYSTAL SPIRE":"SMASHED A BOULDER";this._triggerCrash(q);return}this.speed=this.vel.length(),this.horizSpeed=Math.hypot(this.vel.x,this.vel.z);const W=(this.speed-i)/t*jt.UPS_SCALE;this.speedGainRate+=(W-this.speedGainRate)*Math.min(1,t*8);const G=this.speed*3.6;G>this.topSpeedKmh&&(this.topSpeedKmh=G);const tt=Math.max(this.distance,-this.pos.z),nt=tt-this.distance;if(this.distance=tt,nt>0){const q=this.state==="SURFING"?2.6:1;this.score+=nt*1.6*this.comboMultiplier*q}this.comboDecayTimer>0&&(this.comboDecayTimer-=t,this.comboDecayTimer<=0&&this.state==="GROUND"&&(this.comboMultiplier=Math.max(1,this.comboMultiplier-.35*t))),this.prevOnKicker=w,this.crouchBounce=Math.max(0,this.crouchBounce-t*3.8)}_sourceAirAccelerate(t,e,i,n,s,a){let o=!1;if(Math.abs(e)>.06){const l=Math.sign(e),c=Math.min(1,Math.abs(e));if(a){const h=c>.2?1:c/.2,d=n*l,u=s*l,f=Yt.AIR_WISH_SPEED*h,m=Math.min(f,Yt.AIR_SPEED_CAP),_=this.vel.x*d+this.vel.z*u,g=m-_;if(l===-this.surfFaceSide&&h>.45){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.5);const p=this.vel.length();if(p<Yt.GROOVE_SPEED){const x=1-p/Yt.GROOVE_SPEED,M=(.35+.65*x)*x*Yt.LOW_END_SURF_BOOST;let v=this.vel.x,w=this.vel.y,b=this.vel.z;p<6&&(v=0,w=-.25,b=-1);const T=Math.hypot(v,w,b)||1;this.vel.x+=v/T*M*t,this.vel.y+=w/T*M*t,this.vel.z+=b/T*M*t}}if(g>0){let x=Yt.SV_AIRACCELERATE*this.profile.airAccelScale*f*t;x>g&&(x=g),this.vel.x+=x*d,this.vel.z+=x*u}}else{const h=Math.hypot(this.vel.x,this.vel.z);if(h<8){const d=n*e,u=s*e;this.vel.x+=d*22*t,this.vel.z+=u*22*t}else{const d=l<0&&i>.06||l>0&&i<-.06,u=Math.abs(i),m=(.95+(d?Math.min(u,2.2)*.55:0))*this.profile.airAccelScale*c,_=-l*m*t,g=Math.cos(_),p=Math.sin(_),x=this.vel.x*g+this.vel.z*p,M=-this.vel.x*p+this.vel.z*g;if(this.vel.x=x,this.vel.z=M,d){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.2);const v=Math.min(1,u/.85)*(u>4.5?.5:1),T=6.4*(1+Math.max(0,1-h/Yt.GROOVE_SPEED)*Yt.LOW_END_AIR_BONUS)*v*c*this.profile.airAccelScale*t,R=1/h;this.vel.x+=this.vel.x*R*T,this.vel.z+=this.vel.z*R*T}}}}o||(this.strafeSync=Math.max(0,this.strafeSync-t*3))}_stepAirTricks(t,e,i,n){if(this.airTime>.08){this.trickSpinAccum+=Math.abs(n)*t;const a=(e.forward?1:0)-(e.back?1:0);if(a!==0)this.trickFlipDir=a,this.trickFlipAngle+=a*this.profile.flipRate*t;else{const l=Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle));Math.abs(l)<1.05&&(this.trickFlipAngle-=l*Math.min(1,t*9.5))}const o=Math.floor((Math.abs(this.trickFlipAngle)+.55)/(Math.PI*2));if(o>this.trickFlipsDone){this.trickFlipsDone=o;const l=this.trickFlipDir>0?"FRONTFLIP":"BACKFLIP";this.pendingTrickLabels.push(o>1?`${o}x ${l}`:l),this.pendingTrickPoints+=Math.round(450*this.profile.trickMultiplier),this._emit("trick_pop",{label:l})}if(e.grab){if(!this.isGrabbing){this.isGrabbing=!0;const l=this.profile.grabs,c=Math.floor(Math.abs(this.pos.z*.13+this.airTime*7))%l.length;this.activeGrabName=l[c],this.pendingTrickLabels.includes(this.activeGrabName)||this.pendingTrickLabels.push(this.activeGrabName),this._emit("trick_pop",{label:this.activeGrabName})}this.grabDuration+=t,this.pendingTrickPoints+=260*this.profile.trickMultiplier*t}else this.isGrabbing=!1}const s=i*.55;this.carveLean+=(s-this.carveLean)*Math.min(1,t*7),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*6)}_stepGround(t,e,i,n,s,a,o,l){const c=this.surfaceNormal;this.vel.y-=jt.GRAVITY*t,this._clipVelocity(c,1);const h=Yt.SNOW_CARVE_GRIP*this.profile.carveGrip,d=Yt.SNOW_STEER_ACCEL*this.profile.carveGrip;i!==0&&(this.vel.x+=a*i*d*t,this.vel.z+=o*i*d*t);const u=Math.hypot(this.vel.x,this.vel.z);if(u>2){const M=n*u,v=s*u,w=Math.min(1,h*.28*t);this.vel.x+=(M-this.vel.x)*w,this.vel.z+=(v-this.vel.z)*w}const f=Yt.GROOVE_SPEED-2+this.difficulty*7,m=Yt.MAX_SNOW_SPEED-3+this.difficulty*10,_=this.vel.length();if(!this.onStartDeck&&!e.back&&_<f){const M=1-_/f,v=Yt.LOW_END_SNOW_BOOST*Math.pow(M,.85);this.vel.x+=n*v*t,this.vel.z+=s*v*t}if(this.onStartDeck)this.vel.z-=7*t,this.vel.z<-23&&(this.vel.z=-23);else if(e.forward){const M=Yt.TUCK_BOOST*this.profile.tuckBonus;this.vel.x+=n*M*t,this.vel.z+=s*M*t}else if(e.back&&!l){const M=Math.max(0,1-Yt.BRAKE_DRAG*t);this.vel.x*=M,this.vel.z*=M}this.vel.z>-16&&(this.vel.z-=20*t),l&&(this.vel.x+=n*6.5*t,this.vel.z+=s*6.5*t),this._clipVelocity(c,1);const g=this.vel.length();if(g>18){const M=Math.min(1,(g-18)/18),v=Yt.SNOW_BASE_DRAG*g*M*t;this.vel.multiplyScalar(Math.max(0,1-v))}g>m&&!l&&this.vel.multiplyScalar(1-1.15*t),this.strafeSync=Math.max(0,this.strafeSync-t*4);const p=i*.78;this.carveLean+=(p-this.carveLean)*Math.min(1,t*11);const x=e.forward?1:e.back?-.35:0;this.tuckAmount+=(x-this.tuckAmount)*Math.min(1,t*9)}_finishGrind(t){const e=this.railShape==="rainbow"||this.railShape==="battleship";if(this.grindPoints>35){const i=Math.round(this.grindPoints*this.comboMultiplier);this.score+=i,i>this.bestCombo&&(this.bestCombo=i);const n=this.railLabel||(this.railType==="log"?"LOG SLIDE":"RAIL GRIND");this._emit("rail_end",{points:i,label:n,type:this.railType})}t&&this.grindTime>.12&&(this.vel.y=e?Math.max(this.vel.y+4,5.8):Math.max(this.vel.y+3.2,4.5)),this.railCooldown=Math.max(this.railCooldown,.24),this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0}_executeJump(t){this.jumpBuffer=0,this.coyoteTimer=0;const e=this.profile.jumpImpulse;if(this.state==="GRINDING"){const i=this.railProgress,n=this.railPointsMult||1;if(this._finishGrind(!1),this.railCooldown=.3,i>=.7){this.vel.y=Math.min(Math.max(this.vel.y+e*1.15,e*1.32),17.8);const s=Math.hypot(this.vel.x,this.vel.z);s>1&&(this.vel.x+=this.vel.x/s*4.2,this.vel.z+=this.vel.z/s*4.2),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5.5;const a=Math.round(600*this.comboMultiplier*n);this.score+=a,a>this.bestCombo&&(this.bestCombo=a),this._emit("rail_pop_bonus",{tier:"perfect",points:a})}else if(i>=.45){this.vel.y=Math.min(Math.max(this.vel.y+e*.96,e*1.12),15.8);const s=Math.round(250*this.comboMultiplier*n);this.score+=s,this._emit("rail_pop_bonus",{tier:"good",points:s})}else this.vel.y=Math.min(Math.max(this.vel.y+e*.85,e*.95),14.5)}else this.state==="SURFING"?(this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e*.8),14.8),this.vel.x+=this.surfaceNormal.x*3.5,this.vel.z+=this.surfaceNormal.z*1.6):t?(this.kickerCooldown=.24,this.prevOnKicker=!1,this.vel.y=Math.min(Math.max(this.vel.y+e*.62,e*1.02),16)):this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e),14);this.state="AIRBORNE",this.crouchBounce=.7,this._emit("jump",{speed:this.vel.length()})}_handleLanding(t,e){const i=this.airTime;this.crouchBounce=Math.min(1,.35+i*.45);const n=Math.abs(Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle)));if(i>.35&&n>1.22){this._triggerCrash("LANDED UPSIDE DOWN");return}const s=this.trickSpinAccum*180/Math.PI,a=Math.floor((s+40)/180)*180;if(a>=180&&i>.32&&(this.pendingTrickLabels.unshift(`${a}° SPIN`),this.pendingTrickPoints+=Math.round(a*1.35*this.profile.trickMultiplier)),t&&i>.24){const o=Math.abs(this.vel.dot(this.surfaceNormal)),l=this.vel.length();this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE);const c=this.vel.length();if(c>1&&o<l*.72){const h=Math.min(Yt.MAX_VELOCITY,l*.985+1.8);if(h>c&&this.vel.multiplyScalar(h/c),e&&e.ramp!==this.lastRampId){this.lastRampId=e.ramp,this.surfChainCount++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.35),this.comboDecayTimer=5;const u=Math.round(250*this.comboMultiplier);this.pendingTrickPoints+=u,this.pendingTrickLabels.push(this.surfChainCount>1?`SURF CHAIN x${this.surfChainCount}`:"CLEAN SURF BOARD"),this._emit("surf_catch",{chain:this.surfChainCount,points:u})}}}else t||(this._clipVelocity(this.surfaceNormal,1),this.surfChainCount=0,this.lastRampId=null);if(this.pendingTrickPoints>25){const o=Math.round(this.pendingTrickPoints*this.comboMultiplier);this.score+=o,o>this.bestCombo&&(this.bestCombo=o),this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=5.5,this._emit("trick_banked",{points:o,labels:[...this.pendingTrickLabels],multiplier:this.comboMultiplier})}else i>.45&&this._emit("land_soft",{airDuration:i});if(Math.abs(this.trickSpinAccum)>1.8){const o=Math.atan2(-this.vel.x,-this.vel.z);this.yaw=Math.max(-1.2,Math.min(1.2,o))}this._resetAirTricks()}_triggerCrash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.vel.y=Math.max(this.vel.y,7.5),this.vel.x*=.45,this.vel.z*=.45,this._emit("crash",{reason:t}))}_clipVelocity(t,e=1){const i=this.vel.dot(t)*e;i<0&&(this.vel.x-=t.x*i,this.vel.y-=t.y*i,this.vel.z-=t.z*i);const n=this.vel.dot(t);n<0&&(this.vel.x-=t.x*n,this.vel.y-=t.y*n,this.vel.z-=t.z*n)}getLiveTrickSummary(){if(this.state!=="AIRBORNE"||this.airTime<.2)return null;const t=[...this.pendingTrickLabels];let e=this.pendingTrickPoints;const i=this.trickSpinAccum*180/Math.PI,n=Math.floor((i+40)/180)*180;return n>=180&&(t.unshift(`${n}° SPIN`),e+=Math.round(n*1.35*this.profile.trickMultiplier)),e<20&&t.length===0?null:{points:Math.round(e*this.comboMultiplier),labels:t}}}class n0{constructor(t){this.scene=t,this.root=new Zt,this.tiltGroup=new Zt,this.spinGroup=new Zt,this.flipGroup=new Zt,this.flourishGroup=new Zt,this.root.add(this.tiltGroup),this.tiltGroup.add(this.spinGroup),this.spinGroup.add(this.flipGroup),this.flipGroup.add(this.flourishGroup),this.scene.add(this.root),this.riderType="snowboard",this.parts={},this._currentUp=new N(0,1,0),this._targetQuat=new tn,this._worldUp=new N(0,1,0),this._crashTumble=new N,this.ringTrick=null,this._trickBag=[],this._grindYaw=0,this._grindTime=0,this.setRiderType("snowboard")}triggerRingTrick(){if(this._trickBag.length===0){this._trickBag=[{id:"cork360",name:"CORK 360",duration:.48},{id:"barrelRoll",name:"BARREL ROLL",duration:.46},{id:"tailWhip",name:"TAIL WHIP",duration:.48},{id:"superman",name:"SUPERMAN",duration:.5},{id:"heli720",name:"HELI 720",duration:.52},{id:"mistyFlip",name:"MISTY FLIP",duration:.52}];for(let e=this._trickBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this._trickBag[e],this._trickBag[i]]=[this._trickBag[i],this._trickBag[e]]}}const t=this._trickBag.pop();return this.ringTrick={...t,elapsed:0,dir:Math.random()>.5?1:-1},t.name}clearRingTrick(){this.ringTrick=null,this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0)}setRiderType(t){for(this.riderType=t,this._grindYaw=0,this._grindTime=0,this.clearRingTrick();this.flourishGroup.children.length>0;){const e=this.flourishGroup.children[0];this.flourishGroup.remove(e)}t==="skier"?this._buildSkier():this._buildSnowboarder()}_buildSnowboarder(){const t=new Zt,e=new Ct({color:1055789,roughness:.25,metalness:.3}),i=new Ct({color:3729663,emissive:2017535,emissiveIntensity:.7,roughness:.2}),n=new Ct({color:16730460,roughness:.55,flatShading:!0}),s=new Ct({color:1977405,roughness:.75}),a=new Ct({color:16054524,roughness:.3}),o=new Ct({color:3729663,emissive:1681112,emissiveIntensity:.45,roughness:.1,metalness:.6}),l=new Ct({color:1318185,roughness:.7}),c=new Zt,h=new it(new Gt(.46,.08,1.95),e);h.position.y=.06,h.castShadow=!0,c.add(h);const d=new it(new Gt(.05,.09,1.92),i);d.position.set(-.23,.06,0),c.add(d);const u=new it(new Gt(.05,.09,1.92),i);u.position.set(.23,.06,0),c.add(u);const f=new it(new Gt(.44,.07,.34),i);f.position.set(0,.12,-1.08),f.rotation.x=.34,c.add(f);const m=new it(new Gt(.44,.07,.34),i);m.position.set(0,.12,1.08),m.rotation.x=-.34,c.add(m),t.add(c);const _=new Zt;_.rotation.y=1.08,t.add(_);const g=new Gt(.22,.62,.22),p=new it(g,s);p.position.set(-.22,.4,0),p.rotation.z=.12,p.castShadow=!0,_.add(p);const x=new it(g,s);x.position.set(.22,.4,0),x.rotation.z=-.12,x.castShadow=!0,_.add(x);const M=new Zt;M.position.set(0,.72,0),_.add(M);const v=new it(new Gt(.54,.62,.32),n);v.position.y=.32,v.castShadow=!0,M.add(v);const w=new it(new Gt(.36,.44,.18),s);w.position.set(0,.34,.22),M.add(w);const b=new Zt;b.position.set(0,.78,0),b.rotation.y=-.82,M.add(b);const T=new it(new Pn(.24,1),a);T.castShadow=!0,b.add(T);const R=new it(new Gt(.32,.12,.14),o);R.position.set(0,.02,-.18),b.add(R);const S=new Gt(.16,.54,.16),y=new Zt;y.position.set(-.34,.52,0);const A=new it(S,n);A.position.y=-.22,A.castShadow=!0;const L=new it(new Gt(.16,.14,.16),l);L.position.y=-.5,y.add(A,L),M.add(y);const P=new Zt;P.position.set(.34,.52,0);const I=new it(S,n);I.position.y=-.22,I.castShadow=!0;const k=new it(new Gt(.16,.14,.16),l);k.position.y=-.5,P.add(I,k),M.add(P),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,boardGroup:c,body:_,torsoGroup:M,armL:y,armR:P,headGroup:b}}_buildSkier(){const t=new Zt,e=new Ct({color:926781,roughness:.25,metalness:.35}),i=new Ct({color:16760379,emissive:16751872,emissiveIntensity:.5,roughness:.25}),n=new Ct({color:1745919,roughness:.45,flatShading:!0}),s=new Ct({color:1450544,roughness:.72}),a=new Ct({color:1318187,roughness:.3}),o=new Ct({color:16754470,emissive:16740096,emissiveIntensity:.55,roughness:.12,metalness:.5}),l=new Ct({color:14411765,metalness:.6,roughness:.3}),c=S=>{const y=new Zt;y.position.set(S,.05,0);const A=new it(new Gt(.15,.06,2.05),e);A.castShadow=!0,y.add(A);const L=new it(new Gt(.15,.05,.3),i);L.position.set(0,.06,-1.12),L.rotation.x=.38,y.add(L);const P=new it(new Gt(.15,.05,.24),i);return P.position.set(0,.05,1.08),P.rotation.x=-.32,y.add(P),y},h=c(-.22),d=c(.22);t.add(h,d);const u=new Zt;t.add(u);const f=new Gt(.2,.64,.22),m=new it(f,s);m.position.set(-.2,.4,.04),m.rotation.x=-.18,m.castShadow=!0,u.add(m);const _=new it(f,s);_.position.set(.2,.4,.04),_.rotation.x=-.18,_.castShadow=!0,u.add(_);const g=new Zt;g.position.set(0,.72,0),u.add(g);const p=new it(new Gt(.52,.6,.32),n);p.position.y=.32,p.castShadow=!0,g.add(p);const x=new it(new Gt(.54,.1,.34),i);x.position.y=.42,g.add(x);const M=new Zt;M.position.set(0,.76,-.04),g.add(M);const v=new it(new Pn(.23,1),a);v.castShadow=!0,M.add(v);const w=new it(new Gt(.32,.12,.14),o);w.position.set(0,.02,-.18),M.add(w);const b=S=>{const y=new Zt;y.position.set(S*.33,.52,0);const A=new it(new Gt(.15,.52,.15),n);A.position.y=-.22,A.castShadow=!0,y.add(A);const L=new it(new Ue(.018,.014,1.35,5),l);return L.position.set(0,-.45,.48),L.rotation.x=1.25,y.add(L),y},T=b(-1),R=b(1);g.add(T,R),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,skiL:h,skiR:d,body:u,torsoGroup:g,armL:T,armR:R,headGroup:M}}update(t,e){this.root.position.copy(t.pos);const i=t.state==="AIRBORNE"?this._worldUp:t.surfaceNormal,n=t.state==="GRINDING"?22:t.state==="SURFING"?14:9;this._currentUp.lerp(i,Math.min(1,e*n)).normalize(),this._targetQuat.setFromUnitVectors(this._worldUp,this._currentUp),this.tiltGroup.quaternion.copy(this._targetQuat);const s=t.state==="GRINDING";if(s)this._grindTime+=e,this._wasGrinding=!0,this._lastRailYaw=t.railYaw,this._railExitOffset=0;else{if(this._wasGrinding){const T=(this._lastRailYaw||0)-t.yaw;this._railExitOffset=Math.atan2(Math.sin(T),Math.cos(T)),this._wasGrinding=!1}this._railExitOffset&&(this._railExitOffset*=Math.exp(-12*e),Math.abs(this._railExitOffset)<.002&&(this._railExitOffset=0)),this._grindTime=0}const a=t.grindSide||1,o=s?this.riderType==="skier"?a*1.42:-1.36:0;this._grindYaw+=(o-this._grindYaw)*Math.min(1,e*(s?18:14));const l=s?t.railYaw:t.yaw;if(this.spinGroup.rotation.y=l+(this._railExitOffset||0)+this._grindYaw,t.crashed){this._grindYaw=0,this._wasGrinding=!1,this._railExitOffset=0,this.clearRingTrick(),this._crashTumble.x+=e*7.5,this._crashTumble.z+=e*5.2,this.flipGroup.rotation.set(this._crashTumble.x,0,this._crashTumble.z);return}else this._crashTumble.set(0,0,0);const c=t.state==="AIRBORNE"?-t.trickFlipAngle:0,h=s?0:-t.carveLean*.42;this.flipGroup.rotation.set(c,0,h);const{body:d,torsoGroup:u,armL:f,armR:m,skiL:_,skiR:g,boardGroup:p,headGroup:x}=this.parts,M=s?.18+Math.sin(this._grindTime*11)*.025:0,v=t.crouchBounce*.22+(t.isGrabbing?.26:0)+M;d.position.y=-v;const w=s?Math.sin(this._grindTime*9.5)*.13-t.carveLean*.26:0,b=-t.tuckAmount*(this.riderType==="skier"?.68:.35);if(s&&this.riderType==="skier"?(u.rotation.x=-.14+w*.85,u.rotation.z=a*.08+Math.sin(this._grindTime*7.5)*.07):(u.rotation.x=b-(t.isGrabbing?.45:0)-(s?.16:0),u.rotation.z=w),x)if(s){const T=this.riderType==="snowboard"?-(1.08+this._grindYaw):-this._grindYaw;x.rotation.y=Math.max(-1.45,Math.min(1.45,T))}else x.rotation.y=this.riderType==="snowboard"?-.82:0;if(this.riderType==="snowboard")if(p.rotation.set(0,0,0),s)f.rotation.set(.18+w*.5,0,-1.32+w*1.1),m.rotation.set(-.18-w*.5,0,1.32+w*1.1);else if(t.isGrabbing)f.rotation.set(.7,0,-.35),m.rotation.set(.9,0,.45),p.rotation.z=.28;else if(t.state==="SURFING")f.rotation.set(.15,0,-1.05),m.rotation.set(-.15,0,1.05);else{const T=t.carveLean*.45;f.rotation.set(0,0,-.55-T),m.rotation.set(0,0,.55-T)}else if(s)_.rotation.set(0,0,0),g.rotation.set(0,0,0),f.rotation.set(.14+w*.55,0,-1.28+w*1.1),m.rotation.set(-.14-w*.55,0,1.28+w*1.1);else if(t.isGrabbing)t.activeGrabName==="SPREAD EAGLE"?(f.rotation.set(0,0,-1.45),m.rotation.set(0,0,1.45),_.rotation.set(0,.28,-.35),g.rotation.set(0,-.28,.35)):(f.rotation.set(.85,0,-.2),m.rotation.set(.85,0,.2),_.rotation.set(.25,-.38,.15),g.rotation.set(-.15,.38,-.15));else{const T=Math.max(0,t.tuckAmount);f.rotation.set(.4+T*.5,0,-.35+T*.25),m.rotation.set(.4+T*.5,0,.35-T*.25);const R=-t.carveLean*.25;_.rotation.set(0,0,R),g.rotation.set(0,0,R)}this._applyRingTrickFlourish(e)}_applyRingTrickFlourish(t){if(!this.ringTrick){this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0);return}this.ringTrick.elapsed+=t;const e=this.ringTrick.elapsed/this.ringTrick.duration;if(e>=1){this.clearRingTrick();return}const i=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,n=Math.sin(e*Math.PI),s=this.ringTrick.dir,a=this.ringTrick.id,{body:o,torsoGroup:l,armL:c,armR:h,skiL:d,skiR:u,boardGroup:f}=this.parts;this.flourishGroup.position.set(0,n*.45,0),this.flourishGroup.rotation.set(0,0,0),a==="cork360"?(this.flourishGroup.rotation.set(n*.48,s*i*Math.PI*2,s*n*.55),c.rotation.set(.9*n,0,-.85*n),h.rotation.set(.9*n,0,.85*n),o.position.y-=n*.16):a==="barrelRoll"?(this.flourishGroup.rotation.set(0,0,s*i*Math.PI*2),o.position.y-=n*.22,c.rotation.set(.6,0,-.2),h.rotation.set(.6,0,.2)):a==="tailWhip"?(this.flourishGroup.rotation.set(0,0,s*n*.16),c.rotation.set(0,0,-1.35*n),h.rotation.set(0,0,1.35*n),o.position.y+=n*.12,this.riderType==="snowboard"&&f?(f.rotation.y=s*i*Math.PI*2,f.rotation.z=n*.22):d&&u&&(d.rotation.y=s*i*Math.PI*2,u.rotation.y=-s*i*Math.PI*2)):a==="superman"?(this.flourishGroup.rotation.set(-n*.92,0,0),l.rotation.x-=n*.55,c.rotation.set(-2.65*n,0,.18*n),h.rotation.set(-2.65*n,0,-.18*n),this.riderType==="snowboard"&&f?f.rotation.x=n*.55:d&&u&&(d.rotation.x=n*.65,u.rotation.x=n*.65)):a==="heli720"?(this.flourishGroup.rotation.set(0,s*i*Math.PI*4,0),c.rotation.set(-.3,0,1.4*n),h.rotation.set(-.3,0,-1.4*n),d&&u&&(d.rotation.z=-.35*n,u.rotation.z=.35*n)):a==="mistyFlip"&&(this.flourishGroup.rotation.set(-i*Math.PI*2,s*i*Math.PI*2,s*n*.42),o.position.y-=n*.25,c.rotation.set(-1.1*n,0,.4),h.rotation.set(-1.1*n,0,-.4))}}class s0{constructor(t){this.scene=t,this.graphicsMode="enhanced",this.maxParticles=420,this.particles=[],this.cursor=0;const e=new Float32Array(this.maxParticles*3),i=new Float32Array(this.maxParticles*3);for(let a=0;a<this.maxParticles;a++)this.particles.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),e[a*3+1]=-9999;this.geo=new ae,this.geo.setAttribute("position",new ge(e,3)),this.geo.setAttribute("color",new ge(i,3)),this.classicSpriteTex=this._createSoftCircleTexture(),this.powderSpriteTex=Nm(),this.sparkSpriteTex=Um(),this.spriteTex=this.classicSpriteTex,this.mat=new Gs({size:1.35,map:this.powderSpriteTex,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,alphaTest:.02,blending:Ji}),this.points=new Rr(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.maxSparks=220,this.sparks=[],this.sparkCursor=0;const n=new Float32Array(this.maxSparks*3),s=new Float32Array(this.maxSparks*3);for(let a=0;a<this.maxSparks;a++)this.sparks.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),n[a*3+1]=-9999;this.sparkGeo=new ae,this.sparkGeo.setAttribute("position",new ge(n,3)),this.sparkGeo.setAttribute("color",new ge(s,3)),this.sparkMat=new Gs({size:1.25,map:this.sparkSpriteTex,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:Jn}),this.sparkPoints=new Rr(this.sparkGeo,this.sparkMat),this.sparkPoints.frustumCulled=!1,this.sparkPoints.visible=!0,this.scene.add(this.sparkPoints),this._initSnowfall(),this.targetWeatherIntensity=0,this.weatherIntensity=0,this._initTrail(),this.surfSparkColor=3729663}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,e==="enhanced"?(this.mat.map=this.powderSpriteTex,this.mat.size=1.35,this.mat.needsUpdate=!0,this.sparkPoints.visible=!0):(this.mat.map=this.classicSpriteTex,this.mat.size=1.05,this.mat.needsUpdate=!0,this.sparkPoints.visible=!1)}setWeather(t){t==="clear"?this.targetWeatherIntensity=0:t==="light"?this.targetWeatherIntensity=.42:this.targetWeatherIntensity=1}setMapTheme(t){t&&(this.surfSparkColor=t.rampColors.edge,this.snowMat&&this.snowMat.color.setHex(t.snowColor??16777215))}_initSnowfall(){this.snowCount=650;const t=new Float32Array(this.snowCount*3);for(let e=0;e<this.snowCount;e++)t[e*3]=(Math.random()-.5)*115,t[e*3+1]=(Math.random()-.5)*62,t[e*3+2]=(Math.random()-.5)*115;this.snowGeo=new ae,this.snowGeo.setAttribute("position",new ge(t,3)),this.snowGeo.setDrawRange(0,0),this.snowMat=new Gs({color:16777215,map:this.spriteTex,size:.58,transparent:!0,opacity:0,depthWrite:!1,alphaTest:.02}),this.snowPoints=new Rr(this.snowGeo,this.snowMat),this.snowPoints.frustumCulled=!1,this.scene.add(this.snowPoints)}_createSoftCircleTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.45,"rgba(240,250,255,0.75)"),i.addColorStop(1,"rgba(220,245,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),new ss(t)}_initTrail(){this.trailMax=90,this.trailPts=new Array(this.trailMax);for(let e=0;e<this.trailMax;e++)this.trailPts[e]={x:0,y:0,z:0};this.trailHead=0,this.trailCount=0;const t=new Float32Array(this.trailMax*3);this.trailGeo=new ae,this.trailGeo.setAttribute("position",new ge(t,3)),this.trailMat=new Zl({color:7139071,transparent:!0,opacity:.55}),this.trailLine=new Jp(this.trailGeo,this.trailMat),this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this._trailTimer=0}reset(){const t=this.geo.attributes.position.array;for(let i=0;i<this.maxParticles;i++)this.particles[i].active=!1,t[i*3+1]=-9999;this.geo.attributes.position.needsUpdate=!0;const e=this.sparkGeo.attributes.position.array;for(let i=0;i<this.maxSparks;i++)this.sparks[i].active=!1,e[i*3+1]=-9999;this.sparkGeo.attributes.position.needsUpdate=!0,this.cursor=0,this.sparkCursor=0,this.trailHead=0,this.trailCount=0,this._trailTimer=0,this.trailGeo.setDrawRange(0,0)}spawn(t,e,i,n,s,a,o,l){const c=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,c.active=!0,c.x=t,c.y=e,c.z=i,c.vx=n,c.vy=s,c.vz=a,c.life=o,c.maxLife=o,c.r=(l>>16&255)/255,c.g=(l>>8&255)/255,c.b=(l&255)/255}spawnSpark(t,e,i,n,s,a,o,l){const c=this.sparks[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%this.maxSparks,c.active=!0,c.x=t,c.y=e,c.z=i,c.vx=n,c.vy=s,c.vz=a,c.life=o,c.maxLife=o,c.r=(l>>16&255)/255,c.g=(l>>8&255)/255,c.b=(l&255)/255}burstSparks(t,e,i,n=12){if(this.graphicsMode==="enhanced")for(let s=0;s<e;s++){const a=Math.random()*Math.PI*2,o=.2+Math.random()*.95,l=(.45+Math.random()*.9)*n;this.spawnSpark(t.x+(Math.random()-.5)*.65,t.y+(Math.random()-.5)*.45,t.z+(Math.random()-.5)*.65,Math.cos(a)*l,o*l,Math.sin(a)*l,.28+Math.random()*.36,s%3===0?16777215:i)}}burst(t,e,i,n=10){for(let s=0;s<e;s++){const a=Math.random()*Math.PI*2,o=.25+Math.random()*.9,l=(.35+Math.random()*.85)*n;this.spawn(t.x+(Math.random()-.5)*.8,t.y+(Math.random()-.5)*.5,t.z+(Math.random()-.5)*.8,Math.cos(a)*l,o*l,Math.sin(a)*l,.45+Math.random()*.55,i)}if(this.graphicsMode==="enhanced"&&i!==16777215&&i!==15661311){const s=Math.min(26,Math.max(8,Math.round(e*.65)));this.burstSparks(t,s,i,n*1.18)}}update(t,e){const i=t.pos,n=t.speed,s=this.graphicsMode==="enhanced";if(!t.crashed&&n>10){if(t.state==="GRINDING"){const c=t.railType==="log",h=c?14264179:16760379,d=c?16054783:16774064;for(let u=0;u<4;u++)this.spawn(i.x+(Math.random()-.5)*.25,i.y-.85,i.z+(Math.random()-.5)*.25,(Math.random()-.5)*7.5,2.2+Math.random()*4.2,t.vel.z*.15+3+Math.random()*4,.28+Math.random()*.24,u%2===0?h:d);if(s){const u=c?16757844:16764736,f=c?16771266:16775382;for(let m=0;m<4;m++)this.spawnSpark(i.x+(Math.random()-.5)*.22,i.y-.86,i.z+(Math.random()-.5)*.22,(Math.random()-.5)*10.5,3+Math.random()*5.8,t.vel.z*.2+4.5+Math.random()*6.5,.2+Math.random()*.22,m%2===0?u:f)}}else if(t.state==="SURFING"){const c=t.strafeSync>.35?4:2;for(let h=0;h<c;h++){const d=h%2===0?this.surfSparkColor:14088959;this.spawn(i.x+(Math.random()-.5)*.5,i.y-.65,i.z+.3,t.vel.x*.2+t.surfaceNormal.x*(3+Math.random()*4)+(Math.random()-.5)*3,t.surfaceNormal.y*(2+Math.random()*3.5),t.vel.z*.2+3+Math.random()*4,.35+Math.random()*.3,d)}if(s){const h=t.strafeSync>.35?3:2;for(let d=0;d<h;d++)this.spawnSpark(i.x+(Math.random()-.5)*.45,i.y-.66,i.z+.35,t.vel.x*.24+t.surfaceNormal.x*(4+Math.random()*4.5)+(Math.random()-.5)*3.5,t.surfaceNormal.y*(2.6+Math.random()*3.8),t.vel.z*.28+5+Math.random()*5.5,.24+Math.random()*.22,d%2===0?this.surfSparkColor:15006975)}}else if(t.state==="GROUND"){const c=Math.abs(t.carveLean),h=c>.35?3:1;for(let d=0;d<h;d++){const u=-Math.sign(t.carveLean||Math.random()-.5);this.spawn(i.x+(Math.random()-.5)*.7,i.y-.72,i.z+.4,t.vel.x*.15+u*(2.5+c*5.5)+(Math.random()-.5)*2,1.8+Math.random()*3,t.vel.z*.15+2.5+Math.random()*3,.35+Math.random()*.35,15661311)}}}const a=this.geo.attributes.position.array,o=this.geo.attributes.color.array;for(let c=0;c<this.maxParticles;c++){const h=this.particles[c];if(!h.active)continue;if(h.life-=e,h.life<=0){h.active=!1,a[c*3+1]=-9999;continue}h.vy-=14*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;const d=h.life/h.maxLife;a[c*3]=h.x,a[c*3+1]=h.y,a[c*3+2]=h.z,o[c*3]=h.r*d,o[c*3+1]=h.g*d,o[c*3+2]=h.b*d}if(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,s){const c=this.sparkGeo.attributes.position.array,h=this.sparkGeo.attributes.color.array,d=Math.max(0,1-1.8*e);let u=!1;for(let f=0;f<this.maxSparks;f++){const m=this.sparks[f];if(!m.active)continue;if(u=!0,m.life-=e,m.life<=0){m.active=!1,c[f*3+1]=-9999;continue}m.vx*=d,m.vz*=d,m.vy=m.vy*d-12.5*e,m.x+=m.vx*e,m.y+=m.vy*e,m.z+=m.vz*e;const _=m.life/m.maxLife,g=_*(.75+.55*_);c[f*3]=m.x,c[f*3+1]=m.y,c[f*3+2]=m.z,h[f*3]=m.r*g,h[f*3+1]=m.g*g,h[f*3+2]=m.b*g}u&&(this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0)}this.weatherIntensity+=(this.targetWeatherIntensity-this.weatherIntensity)*Math.min(1,e*.85);const l=Math.round(this.weatherIntensity*this.snowCount);if(this.snowGeo.setDrawRange(0,l),this.snowMat.opacity=Math.min(.85,this.weatherIntensity*.9),this.snowMat.size=.48+this.weatherIntensity*.24,l>0){const c=this.snowGeo.attributes.position.array,h=1.6+this.weatherIntensity*5.2,d=1+this.weatherIntensity*.85;for(let u=0;u<l;u++){let f=c[u*3],m=c[u*3+1],_=c[u*3+2];m-=(4.4+u%5*.65)*d*e,f+=(Math.sin(m*.25+u)*1.4-h)*e,f-i.x>57?f-=114:f-i.x<-57&&(f+=114),m-i.y>31?m-=62:m-i.y<-31&&(m+=62),_-i.z>57?_-=114:_-i.z<-57&&(_+=114),c[u*3]=f,c[u*3+1]=m,c[u*3+2]=_}this.snowGeo.attributes.position.needsUpdate=!0}if(this._trailTimer+=e,this._trailTimer>=.024&&!t.crashed){this._trailTimer=0;const c=this.trailPts[this.trailHead];c.x=i.x,c.y=i.y-.72,c.z=i.z,this.trailHead=(this.trailHead+1)%this.trailMax,this.trailCount<this.trailMax&&this.trailCount++;const h=this.trailGeo.attributes.position.array,d=this.trailCount<this.trailMax?0:this.trailHead;for(let u=0;u<this.trailCount;u++){const f=this.trailPts[(d+u)%this.trailMax];h[u*3]=f.x,h[u*3+1]=f.y,h[u*3+2]=f.z}this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.setDrawRange(0,this.trailCount),t.state==="GRINDING"?(this.trailMat.color.setHex(t.railType==="log"?14264179:16760379),this.trailMat.opacity=.88):t.state==="SURFING"?(this.trailMat.color.setHex(this.surfSparkColor),this.trailMat.opacity=.85):t.state==="AIRBORNE"&&t.strafeSync>.3?(this.trailMat.color.setHex(5111736),this.trailMat.opacity=.72):(this.trailMat.color.setHex(14085887),this.trailMat.opacity=.38)}}}class r0{constructor(){this.ctx=null,this.enabled=!0,this.initialized=!1,this.windGain=null,this.windFilter=null,this.carveGain=null,this.carveFilter=null,this.surfGain=null,this.surfOsc1=null,this.surfOsc2=null}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.5:0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let l=0;l<e;l++)n[l]=Math.random()*2-1;const s=this.ctx.createBufferSource();s.buffer=i,s.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=320,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,s.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),s.start();const a=this.ctx.createBufferSource();a.buffer=i,a.loop=!0,this.carveFilter=this.ctx.createBiquadFilter(),this.carveFilter.type="bandpass",this.carveFilter.frequency.value=1300,this.carveFilter.Q.value=1.4,this.carveGain=this.ctx.createGain(),this.carveGain.gain.value=0,a.connect(this.carveFilter),this.carveFilter.connect(this.carveGain),this.carveGain.connect(this.masterGain),a.start(),this.surfOsc1=this.ctx.createOscillator(),this.surfOsc2=this.ctx.createOscillator(),this.surfOsc1.type="triangle",this.surfOsc2.type="sine",this.surfOsc1.frequency.value=220,this.surfOsc2.frequency.value=330;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=950,this.surfGain=this.ctx.createGain(),this.surfGain.gain.value=0,this.surfOsc1.connect(o),this.surfOsc2.connect(o),o.connect(this.surfGain),this.surfGain.connect(this.masterGain),this.surfOsc1.start(),this.surfOsc2.start(),this.initialized=!0}setEnabled(t){this.enabled=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.05)}updateContinuous(t,e){if(!this.initialized||!this.ctx)return;const i=this.ctx.currentTime;if(!e||t.crashed){this.windGain.gain.setTargetAtTime(0,i,.12),this.carveGain.gain.setTargetAtTime(0,i,.08),this.surfGain.gain.setTargetAtTime(0,i,.08);return}const n=Math.min(1,t.speed/82);if(this.windGain.gain.setTargetAtTime(.03+n*.24,i,.08),this.windFilter.frequency.setTargetAtTime(240+n*1650,i,.08),t.state==="GRINDING"){const s=t.railType==="log";this.carveGain.gain.setTargetAtTime(.16,i,.04),this.carveFilter.frequency.setTargetAtTime(s?750:3200,i,.04);const a=s?145+n*60:410+n*190;this.surfOsc1.frequency.setTargetAtTime(a,i,.05),this.surfOsc2.frequency.setTargetAtTime(a*(s?1.2:1.5),i,.05),this.surfGain.gain.setTargetAtTime(s?.07:.11,i,.05)}else if(t.state==="GROUND"){const s=.2+Math.abs(t.carveLean)*.8;this.carveGain.gain.setTargetAtTime(n*s*.18,i,.05),this.carveFilter.frequency.setTargetAtTime(900+s*1400,i,.05),this.surfGain.gain.setTargetAtTime(0,i,.08)}else if(t.state==="SURFING"){const s=.45+t.strafeSync*.55;this.carveGain.gain.setTargetAtTime(n*.11,i,.05),this.carveFilter.frequency.setTargetAtTime(2400+n*1400,i,.05);const a=185+n*240+t.strafeSync*65;this.surfOsc1.frequency.setTargetAtTime(a,i,.06),this.surfOsc2.frequency.setTargetAtTime(a*1.498,i,.06),this.surfGain.gain.setTargetAtTime(.05+s*.12,i,.06)}else if(this.carveGain.gain.setTargetAtTime(0,i,.06),t.strafeSync>.25){const s=320+n*220;this.surfOsc1.frequency.setTargetAtTime(s,i,.06),this.surfOsc2.frequency.setTargetAtTime(s*1.25,i,.06),this.surfGain.gain.setTargetAtTime(t.strafeSync*.06,i,.08)}else this.surfGain.gain.setTargetAtTime(0,i,.08)}_playTone(t,e,i,n="sine",s=.16,a=0){if(!this.initialized||!this.enabled||!this.ctx)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+i),c.gain.setValueAtTime(.001,o),c.gain.linearRampToValueAtTime(s,o+.015),c.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c),c.connect(this.masterGain),l.start(o),l.stop(o+i+.02)}playJump(){this._playTone(150,320,.14,"triangle",.15)}playSurfCatch(t=1){const e=360*Math.pow(1.08,Math.min(t,6));this._playTone(e,e*1.25,.18,"sine",.16,0),this._playTone(e*1.5,e*1.5,.22,"triangle",.12,.05)}playRingBoost(){this._playTone(523.25,587.33,.14,"sine",.18,0),this._playTone(659.25,783.99,.18,"sine",.16,.05),this._playTone(1046.5,1174.6,.28,"triangle",.14,.1)}playTrickPop(){this._playTone(440,660,.11,"sine",.11)}playRailLock(t="steel"){t==="log"?this._playTone(170,120,.11,"triangle",.18,0):(this._playTone(620,880,.09,"triangle",.16,0),this._playTone(1240,960,.11,"sine",.1,.02))}playTrailGate(t=1){const e=[523.25,587.33,659.25,783.99,880,1046.5,1174.66],i=e[Math.min(t-1,e.length-1)];this._playTone(i,i*1.06,.14,"triangle",.14,0),this._playTone(i*1.5,i*1.5,.16,"sine",.08,.04)}playTrickBanked(t=1){const e=[392,493.88,587.33,783.99],i=Math.min(1.4,.95+t*.08);e.forEach((n,s)=>{this._playTone(n*i,n*i,.2,"triangle",.13,s*.045)})}playCrash(){this._playTone(140,36,.38,"sawtooth",.25),this._playTone(90,28,.45,"triangle",.22,.04)}}const ol="alpine_surf_records_v1";class a0{constructor(){this.currentMapId="glacier",this.graphicsMode="enhanced",this.el={hud:document.getElementById("hud"),menuOverlay:document.getElementById("menu-overlay"),pauseOverlay:document.getElementById("pause-overlay"),crashOverlay:document.getElementById("crash-overlay"),speedVignette:document.getElementById("speed-vignette"),speedLines:document.getElementById("speed-lines"),score:document.getElementById("hud-score"),best:document.getElementById("hud-best"),distance:document.getElementById("hud-distance"),mult:document.getElementById("hud-mult"),mapTag:document.getElementById("hud-map-tag"),riderTag:document.getElementById("hud-rider-tag"),surfBadge:document.getElementById("surf-badge"),surfBadgeText:document.getElementById("surf-badge-text"),stagePill:document.getElementById("stage-pill"),trickBanner:document.getElementById("trick-banner"),trickPoints:document.getElementById("trick-points"),trickNames:document.getElementById("trick-names"),railPopMeter:document.getElementById("rail-pop-meter"),railPopKey:document.getElementById("rail-pop-key"),railPopStatus:document.getElementById("rail-pop-status"),railPopFill:document.getElementById("rail-pop-fill"),railPopMarker:document.getElementById("rail-pop-marker"),eventFeed:document.getElementById("event-feed"),speedKmh:document.getElementById("hud-speed-kmh"),speedUps:document.getElementById("hud-speed-ups"),speedBar:document.getElementById("hud-speed-bar"),syncLabel:document.getElementById("hud-sync-label"),syncFill:document.getElementById("hud-sync-fill"),kvQ:document.getElementById("kv-q"),kvA:document.getElementById("kv-a"),kvW:document.getElementById("kv-w"),kvS:document.getElementById("kv-s"),kvD:document.getElementById("kv-d"),kvE:document.getElementById("kv-e"),kvSp:document.getElementById("kv-sp"),mouseLockHint:document.getElementById("mouse-lock-hint"),controlsMini:document.getElementById("controls-mini"),menuBestScore:document.getElementById("menu-best-score"),menuTopSpeed:document.getElementById("menu-top-speed"),btnRiderSnowboard:document.getElementById("btn-rider-snowboard"),btnRiderSkier:document.getElementById("btn-rider-skier"),btnGraphicsToggle:document.getElementById("btn-graphics-toggle"),btnSoundToggle:document.getElementById("btn-sound-toggle"),crashReason:document.getElementById("crash-reason"),crashHeadline:document.getElementById("crash-headline"),crashScore:document.getElementById("crash-score"),crashDistance:document.getElementById("crash-distance"),crashSpeed:document.getElementById("crash-speed"),crashCombo:document.getElementById("crash-combo"),newRecordBadge:document.getElementById("new-record-badge")},this.records=this._loadRecords(),this.syncMenuRecords()}_loadRecords(){const t={bestScore:0,topSpeedKmh:0,maps:{}};try{const e=localStorage.getItem(ol);if(e){const i=JSON.parse(e);t.bestScore=i.bestScore||0,t.topSpeedKmh=i.topSpeedKmh||0,t.maps=i.maps||{},!t.maps.glacier&&t.bestScore>0&&(t.maps.glacier={bestScore:t.bestScore,topSpeedKmh:t.topSpeedKmh})}}catch{}for(const e of el)t.maps[e]||(t.maps[e]={bestScore:0,topSpeedKmh:0});return t}_saveRecords(){try{localStorage.setItem(ol,JSON.stringify(this.records))}catch{}}getMapRecord(t=this.currentMapId){return this.records.maps[t]||(this.records.maps[t]={bestScore:0,topSpeedKmh:0}),this.records.maps[t]}setSelectedMap(t){this.currentMapId=t;const e=pe[t]||pe.glacier;this.el.mapTag&&(this.el.mapTag.textContent=e.name),document.querySelectorAll(".map-card").forEach(i=>{i.classList.toggle("active",i.dataset.map===t)}),this.syncMenuRecords()}syncMenuRecords(){const t=this.getMapRecord(this.currentMapId);this.el.menuBestScore.textContent=Math.floor(t.bestScore).toLocaleString(),this.el.menuTopSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.best.textContent=Math.floor(t.bestScore).toLocaleString();for(const e of el){const i=document.querySelector(`[data-map-best="${e}"]`);i&&(i.textContent=Math.floor(this.getMapRecord(e).bestScore).toLocaleString())}}setSelectedRider(t){this.el.btnRiderSnowboard.classList.toggle("active",t==="snowboard"),this.el.btnRiderSkier.classList.toggle("active",t==="skier"),this.el.riderTag.textContent=t==="skier"?"SKIER":"SNOWBOARD"}setSoundButton(t){this.el.btnSoundToggle.textContent=t?"🔊 AUDIO ON":"🔇 AUDIO OFF"}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced",i=e==="enhanced";this.graphicsMode=e,this.el.btnGraphicsToggle&&(this.el.btnGraphicsToggle.textContent=i?"✨ ENHANCED GFX":"🧱 CLASSIC GFX",this.el.btnGraphicsToggle.classList.toggle("is-enhanced",i)),this.el.speedLines&&(this.el.speedLines.classList.toggle("enhanced",i),i||(this.el.speedLines.style.opacity="0")),this.el.hud&&(this.el.hud.classList.toggle("gfx-enhanced",i),this.el.hud.classList.toggle("gfx-classic",!i)),document.body.classList.toggle("gfx-enhanced",i),document.body.classList.toggle("gfx-classic",!i)}showScreen(t){this.el.menuOverlay.classList.toggle("hidden",t!=="menu"),this.el.pauseOverlay.classList.toggle("hidden",t!=="paused"),this.el.crashOverlay.classList.toggle("hidden",t!=="crashed"),this.el.hud.classList.toggle("hidden",t==="menu"),t==="menu"&&(this.syncMenuRecords(),this.el.speedVignette.style.opacity="0",this.el.speedLines&&(this.el.speedLines.style.opacity="0"))}setPointerLocked(t){this.el.mouseLockHint.classList.toggle("locked",t),this.el.mouseLockHint.textContent=t?"Mouse Surf LOCKED (ESC to release)":"Click canvas for Mouse Surf"}toggleControlsHint(){this.el.controlsMini.classList.toggle("hidden")}pushToast(t,e="cyan"){const i=document.createElement("div");for(i.className=`event-toast ${e}`,i.textContent=t,this.el.eventFeed.appendChild(i);this.el.eventFeed.children.length>4;)this.el.eventFeed.removeChild(this.el.eventFeed.firstChild);setTimeout(()=>{i.remove()},1400)}showCrashSummary(t){const e=Math.floor(t.score),i=this.getMapRecord(this.currentMapId),n=e>i.bestScore&&e>0;e>i.bestScore&&(i.bestScore=e),t.topSpeedKmh>i.topSpeedKmh&&(i.topSpeedKmh=t.topSpeedKmh),e>this.records.bestScore&&(this.records.bestScore=e),t.topSpeedKmh>this.records.topSpeedKmh&&(this.records.topSpeedKmh=t.topSpeedKmh),this._saveRecords();const s=(pe[this.currentMapId]||pe.glacier).name,a=["YARD SALE!","POWDER NAP!","TOMAHAWKED!","EDGE CAUGHT!"];this.el.crashReason.textContent=`${s} · ${t.crashReason||"WIPEOUT"}`,this.el.crashHeadline.textContent=a[e%a.length],this.el.crashScore.textContent=e.toLocaleString(),this.el.crashDistance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.crashSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.crashCombo.textContent=t.bestCombo.toLocaleString(),this.el.newRecordBadge.classList.toggle("hidden",!n),this.showScreen("crashed")}update(t,e,i=null){const n=Math.floor(t.score),s=this.getMapRecord(this.currentMapId);if(this.el.score.textContent=n.toLocaleString(),this.el.best.textContent=Math.max(n,Math.floor(s.bestScore)).toLocaleString(),this.el.distance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.mult.textContent=`${t.comboMultiplier.toFixed(1)}x`,this.el.stagePill)if(i){this.el.stagePill.classList.remove("hidden");const d=i.weather==="medium"?" · ❄️ SNOWFALL":i.weather==="light"?" · 🌨️ FLURRIES":"";if(i.staged){const u=i.zone==="surf";if(this.el.stagePill.classList.toggle("is-surf",u),u){const f=i.surfTheme==="LAVA RIFT"?"🔥":i.surfTheme==="NEON VOID"?"⚡":i.surfTheme==="AURORA ABYSS"?"🌌":"☁️";this.el.stagePill.textContent=`${f} LV.${i.stageNum} · ${i.surfTheme}${d}`}else{const f=i.downhillTheme||"DOWNHILL",m=f==="TERRAIN PARK"?"🏂":f==="BOULDER RUN"?"🪨":f==="POWDER BOWL"?"🏔️":f==="CHUTE SLALOM"?"❄️":"🌲";this.el.stagePill.textContent=`${m} LV.${i.stageNum} · ${f}${d}`}}else this.el.stagePill.classList.toggle("is-surf",i.stageNum>=3),this.el.stagePill.textContent=`⛰️ ZONE LV.${i.stageNum}${d}`}else this.el.stagePill.classList.add("hidden");const a=Math.round(t.speed*3.6),o=Math.round(t.speed*jt.UPS_SCALE);this.el.speedKmh.textContent=a,this.el.speedUps.textContent=o;const l=Math.min(100,t.speed/76*100);this.el.speedBar.style.width=`${l}%`;const c=Math.max(0,Math.min(1,(t.speed-36)/38));if(this.el.speedVignette.style.opacity=c.toFixed(2),this.el.speedLines)if(this.graphicsMode==="enhanced"&&a>54){const d=Math.max(0,Math.min(.55,(a-54)/210));this.el.speedLines.style.opacity=d.toFixed(2)}else this.el.speedLines.style.opacity="0";if(t.state==="GRINDING"){if(this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent=`${t.railType==="log"?"🪵":"⚡"} ${t.railLabel||"RAIL GRIND"} · POP TO EXIT`,this.el.railPopMeter){const d=Math.max(0,Math.min(1,t.railProgress||0)),u=(d*100).toFixed(1),f=d>=.7,m=d>=.45&&!f;this.el.railPopMeter.classList.remove("hidden"),this.el.railPopMeter.classList.toggle("in-perfect",f),this.el.railPopMeter.classList.toggle("in-good",m),this.el.railPopKey.textContent=e.isMobile?"POP":"SPACE",this.el.railPopStatus.textContent=f?"★ PERFECT!":m?"GOOD!":"WAIT...",this.el.railPopFill.style.width=`${u}%`,this.el.railPopMarker.style.left=`${u}%`}}else if(t.state==="SURFING"){this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden");const d=e.isMobile?t.surfFaceSide>0?"HOLD LEFT ◀":"HOLD RIGHT ▶":t.surfFaceSide>0?"HOLD A ◀":"HOLD D ▶";this.el.surfBadgeText.textContent=t.strafeSync>.45?`SURF LOCKED · ${d}`:`SURF RAMP · ${d}`}else t.state==="AIRBORNE"&&t.strafeSync>.45?(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent="AIR-STRAFE BOOST"):(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.add("hidden"));if(t.state==="GRINDING"&&t.grindPoints>15){this.el.trickBanner.classList.remove("hidden");const d=Math.round(t.grindPoints*t.comboMultiplier);this.el.trickPoints.textContent=`+${d.toLocaleString()}`,this.el.trickNames.textContent=t.railLabel||(t.railType==="log"?"FOREST LOG SLIDE":"PARK RAIL GRIND")}else{const d=t.getLiveTrickSummary();d?(this.el.trickBanner.classList.remove("hidden"),this.el.trickPoints.textContent=`+${d.points.toLocaleString()}`,this.el.trickNames.textContent=d.labels.slice(-3).join(" · ")):this.el.trickBanner.classList.add("hidden")}const h=Math.round(t.strafeSync*100);this.el.syncFill.style.width=`${h}%`,t.state==="GRINDING"?this.el.syncLabel.textContent=t.railType==="log"?"LOG GRIND":"RAIL GRIND":t.state==="SURFING"?this.el.syncLabel.textContent=h>50?"RAMP LOCK":"STRAFE IN":t.state==="AIRBORNE"?this.el.syncLabel.textContent=h>35?`AIR SYNC ${h}%`:"AIRBORNE":this.el.syncLabel.textContent=t.tuckAmount>.5?"TUCKING":"CARVING",this.el.kvQ.classList.toggle("active",e.turnLeft),this.el.kvA.classList.toggle("active",e.left),this.el.kvW.classList.toggle("active",e.forward),this.el.kvS.classList.toggle("active",e.back),this.el.kvD.classList.toggle("active",e.right),this.el.kvE.classList.toggle("active",e.turnRight),this.el.kvSp.classList.toggle("active",e.jump)}}class o0{constructor(t,e){this.canvas=t,this.onModeChange=e,this.isMobile=this._detectMobile(),this.enabled=!1,this.stickTouchId=null,this.anchorX=0,this.anchorY=0,this.axisX=0,this.axisY=0,this.hasTouchedOnce=!1,this.lastTapTime=0,this.jumpQueued=!1,this.popHeld=!1,this.grabHeld=!1,this.maxRadius=56,this.deadzone=8,this.appEl=document.getElementById("app")||document.body,this.padEl=document.getElementById("touch-pad-visual"),this.knobEl=document.getElementById("touch-knob"),this.actionBtnsEl=document.getElementById("mobile-action-btns"),this.hintEl=document.getElementById("mobile-touch-hint"),this.btnPop=document.getElementById("btn-touch-pop"),this.btnGrab=document.getElementById("btn-touch-grab"),this._applyBodyClass(),this._bindEvents()}_detectMobile(){const t=window.matchMedia&&(window.matchMedia("(any-pointer: coarse)").matches||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches),e=!!(navigator.userAgentData&&navigator.userAgentData.mobile),i=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window,n=/Android|Pixel|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent||"");return!!(t||e||n||i&&Math.min(window.innerWidth,window.innerHeight)<=1024)}_applyBodyClass(){document.body.classList.toggle("is-mobile",this.isMobile),document.body.classList.toggle("force-desktop",!this.isMobile)}setMobileMode(t){this.isMobile!==t&&(this.isMobile=t,this._applyBodyClass(),this.setPlaying(this.enabled),this.onModeChange&&this.onModeChange(this.isMobile))}_activateMobileMode(){this.isMobile||this.setMobileMode(!0)}setPlaying(t){this.enabled=t,t||this.resetStick();const e=t&&this.isMobile;this.actionBtnsEl&&this.actionBtnsEl.classList.toggle("hidden",!e),this.hintEl&&this.hintEl.classList.toggle("hidden",!e||this.hasTouchedOnce)}resetStick(){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.popHeld=!1,this.grabHeld=!1,this.jumpQueued=!1,this.padEl&&this.padEl.classList.add("hidden"),this.btnPop&&this.btnPop.classList.remove("pressed"),this.btnGrab&&this.btnGrab.classList.remove("pressed")}_isInteractiveTarget(t){return!t||typeof t.closest!="function"?!1:!!t.closest("button, .overlay, .mobile-hud-actions, .mobile-action-btns")}_bindEvents(){window.addEventListener("touchstart",()=>this._activateMobileMode(),{passive:!0}),window.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&this._activateMobileMode()},{passive:!0}),this.appEl.addEventListener("touchstart",e=>{if(this._activateMobileMode(),!this.enabled||this._isInteractiveTarget(e.target))return;e.preventDefault(),this.hasTouchedOnce||(this.hasTouchedOnce=!0,this.hintEl&&this.hintEl.classList.add("hidden"));const i=performance.now();if(e.changedTouches.length>0&&this.stickTouchId===null){const n=e.changedTouches[0];this.stickTouchId=n.identifier,this.anchorX=n.clientX,this.anchorY=n.clientY,this.axisX=0,this.axisY=0,this._updateVisual(0,0),this.padEl&&this.padEl.classList.remove("hidden"),i-this.lastTapTime<260?(this.jumpQueued=!0,this.lastTapTime=0):this.lastTapTime=i}},{passive:!1}),this.appEl.addEventListener("touchmove",e=>{if(!(!this.enabled||this.stickTouchId===null)){e.preventDefault();for(let i=0;i<e.changedTouches.length;i++){const n=e.changedTouches[i];if(n.identifier!==this.stickTouchId)continue;let s=n.clientX-this.anchorX,a=n.clientY-this.anchorY;const o=Math.hypot(s,a);if(o>this.maxRadius){const c=o-this.maxRadius;this.anchorX+=s/o*c,this.anchorY+=a/o*c,s=n.clientX-this.anchorX,a=n.clientY-this.anchorY}const l=Math.min(o,this.maxRadius);if(l<=this.deadzone)this.axisX=0,this.axisY=0;else{const c=(l-this.deadzone)/(this.maxRadius-this.deadzone),h=s/(l||1),d=a/(l||1);this.axisX=Math.max(-1,Math.min(1,h*c)),this.axisY=Math.max(-1,Math.min(1,-d*c))}this._updateVisual(s,a);break}}},{passive:!1});const t=e=>{if(this.stickTouchId!==null){for(let i=0;i<e.changedTouches.length;i++)if(e.changedTouches[i].identifier===this.stickTouchId){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.padEl&&this.padEl.classList.add("hidden");break}}};if(window.addEventListener("touchend",t,{passive:!0}),window.addEventListener("touchcancel",t,{passive:!0}),this.btnPop){this.btnPop.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.popHeld=!0,this.jumpQueued=!0,this.btnPop.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.popHeld=!1,this.btnPop.classList.remove("pressed")};this.btnPop.addEventListener("touchend",e,{passive:!0}),this.btnPop.addEventListener("touchcancel",e,{passive:!0})}if(this.btnGrab){this.btnGrab.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.grabHeld=!0,this.btnGrab.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.grabHeld=!1,this.btnGrab.classList.remove("pressed")};this.btnGrab.addEventListener("touchend",e,{passive:!0}),this.btnGrab.addEventListener("touchcancel",e,{passive:!0})}}_updateVisual(t,e){!this.padEl||!this.knobEl||(this.padEl.style.left=`${this.anchorX}px`,this.padEl.style.top=`${this.anchorY}px`,this.knobEl.style.transform=`translate(${t}px, ${e}px)`)}consumeJump(){const t=this.jumpQueued;return this.jumpQueued=!1,t}}const Ql="alpine_surf_graphics_v1",ll={"TIMBERLINE GLADES":{top:1461908,mid:7125229,horizon:16769202,bg:8175081,fog:11195375,fogMul:1,hemiSky:15135999,hemiGround:6059409,hemiInt:.96,sun:16772048,sunInt:1.95,sunDir:[.46,.36,-.81],aurora:!1},"TERRAIN PARK":{top:1005240,mid:5813749,horizon:15136255,bg:6733045,fog:12444410,fogMul:.88,hemiSky:15792639,hemiGround:6192542,hemiInt:1.05,sun:16775920,sunInt:2.1,sunDir:[.34,.62,-.71],aurora:!1},"BOULDER RUN":{top:2503272,mid:12411492,horizon:16762493,bg:12087406,fog:14720386,fogMul:1.02,hemiSky:16767164,hemiGround:5849682,hemiInt:.94,sun:16757606,sunInt:2.05,sunDir:[.58,.24,-.78],aurora:!1},"POWDER BOWL":{top:1726105,mid:8571378,horizon:15399167,bg:9490677,fog:12773114,fogMul:.94,hemiSky:15137023,hemiGround:6195627,hemiInt:1.06,sun:15923967,sunInt:1.92,sunDir:[-.36,.52,-.77],aurora:!1},"CHUTE SLALOM":{top:794954,mid:2247813,horizon:8037583,bg:2444157,fog:4550300,fogMul:1.12,hemiSky:10405631,hemiGround:2572126,hemiInt:.88,sun:13362175,sunInt:1.48,sunDir:[-.48,.28,-.83],aurora:!1},"CLOUD CHASM":{top:1860536,mid:7718903,horizon:16774628,bg:9097463,fog:13232378,fogMul:.78,hemiSky:16120831,hemiGround:9418966,hemiInt:1.1,sun:16774880,sunInt:2.08,sunDir:[.28,.48,-.83],aurora:!1},"NEON VOID":{top:591652,mid:2495570,horizon:10891147,bg:1773371,fog:3545438,fogMul:1,hemiSky:9224959,hemiGround:4856417,hemiInt:.92,sun:16747744,sunInt:1.55,sunDir:[.22,.26,-.94],aurora:!1},"LAVA RIFT":{top:2034456,mid:8003358,horizon:16743209,bg:6035996,fog:9515298,fogMul:1.08,hemiSky:16757632,hemiGround:5511186,hemiInt:.96,sun:16749629,sunInt:1.95,sunDir:[.42,.22,-.88],aurora:!1},"AURORA ABYSS":{top:200476,mid:600635,horizon:1797483,bg:533040,fog:998218,fogMul:.98,hemiSky:9437151,hemiGround:1587274,hemiInt:.94,sun:7602132,sunInt:1.48,sunDir:[-.25,.34,-.91],aurora:!0},"HALFPIPE CANYON":{top:1724316,mid:14719594,horizon:16767400,bg:14262908,fog:15251600,fogMul:.96,hemiSky:16770764,hemiGround:7230532,hemiInt:.98,sun:16765082,sunInt:2,sunDir:[.5,.4,-.77],aurora:!1},"RAIL YARD":{top:2375802,mid:8365780,horizon:14674162,bg:9087176,fog:11847384,fogMul:.9,hemiSky:15397114,hemiGround:5925504,hemiInt:1,sun:16774368,sunInt:1.9,sunDir:[.3,.55,-.78],aurora:!1},"GLACIER MOGULS":{top:1007528,mid:7328498,horizon:15138047,bg:8838388,fog:12447480,fogMul:.92,hemiSky:14744575,hemiGround:5936816,hemiInt:1.08,sun:15793407,sunInt:2,sunDir:[-.3,.5,-.81],aurora:!1},"MEGA AIRLINE":{top:675008,mid:5223679,horizon:16777215,bg:6077695,fog:13495039,fogMul:.8,hemiSky:16317695,hemiGround:8037580,hemiInt:1.12,sun:16777215,sunInt:2.3,sunDir:[.2,.75,-.63],aurora:!1},"BIRCH RUN":{top:2775702,mid:14725232,horizon:16769696,bg:13611128,fog:14731416,fogMul:1,hemiSky:16773328,hemiGround:8022600,hemiInt:.98,sun:16767120,sunInt:1.98,sunDir:[.55,.32,-.77],aurora:!1},"NIGHT SLALOM":{top:265252,mid:1192042,horizon:4880568,bg:926800,fog:1850480,fogMul:1.1,hemiSky:10273023,hemiGround:1715276,hemiInt:.86,sun:12113151,sunInt:1.4,sunDir:[-.4,.4,-.82],aurora:!0},"SKY BRIDGE":{top:3829440,mid:16759178,horizon:16770216,bg:15775888,fog:16767144,fogMul:.8,hemiSky:16773336,hemiGround:11569784,hemiInt:1.08,sun:16767114,sunInt:2.1,sunDir:[.3,.42,-.85],aurora:!1},"CRYSTAL CANYON":{top:1707850,mid:5913264,horizon:8052976,bg:3811964,fog:5917336,fogMul:.95,hemiSky:13680895,hemiGround:3811944,hemiInt:.98,sun:15251711,sunInt:1.7,sunDir:[-.3,.45,-.84],aurora:!1},"STORM ABYSS":{top:461338,mid:1976912,horizon:4876952,bg:1317944,fog:2766936,fogMul:1.05,hemiSky:8035544,hemiGround:1712704,hemiInt:.85,sun:9230591,sunInt:1.35,sunDir:[.1,.3,-.95],aurora:!1},"GOLDEN SPIRAL":{top:3809376,mid:12607532,horizon:16758848,bg:12083248,fog:14714944,fogMul:.96,hemiSky:16763024,hemiGround:6961704,hemiInt:.98,sun:16754248,sunInt:2.05,sunDir:[.55,.2,-.81],aurora:!1},"ZERO-G RINGS":{top:131598,mid:1314922,horizon:2779802,bg:526394,fog:1315930,fogMul:1,hemiSky:10529023,hemiGround:1710666,hemiInt:.9,sun:12099839,sunInt:1.5,sunDir:[-.2,.35,-.91],aurora:!0}};function l0(){try{const r=localStorage.getItem(Ql);if(r==="classic"||r==="enhanced")return r}catch{}return"enhanced"}class c0{constructor(){var t,e,i,n;this.canvas=document.getElementById("game-canvas"),this.gameState="menu",this.selectedRider="snowboard",this.selectedMap="gauntlet",this.graphicsMode=l0(),this.currentEnvMap=null,this._activeMoodKey=null,this._targetTop=new pt,this._targetMid=new pt,this._targetHorizon=new pt,this._targetBg=new pt,this._targetFog=new pt,this._targetHemiSky=new pt,this._targetHemiGround=new pt,this._targetSun=new pt,this._targetSunDir=new N(.46,.36,-.81).normalize(),this._curSunDir=new N(.46,.36,-.81).normalize(),this.touch=new o0(this.canvas,s=>{this._applyMobilePerformanceTuning(),this._syncModeButton(s)}),this._initRendererAndScene(),this._initLightingAndSky(),this._initPostProcessing(),this.terrain=new qm(this.scene),this.course=new e0(this.scene,this.terrain),this.physics=new i0(this.terrain,this.course),this.rider=new n0(this.scene),this.particles=new s0(this.scene),this.sound=new r0,this.hud=new a0,this.keys=new Set,this.mouseButtons=new Set,this.mouseDeltaX=0,this.jumpQueued=!1,this.pointerLocked=!1,this.camPos=new N(0,12,16),this.camLookAt=new N(0,0,-25),this.camRoll=0,this.menuOrbitAngle=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeDuration=.001,this.camShakeMag=0,this.camShakePhase=0,this._bindPhysicsEvents(),this._bindInputs(),this._bindUI(),(t=this.terrain)!=null&&t.setGraphicsMode&&this.terrain.setGraphicsMode(this.graphicsMode),(e=this.course)!=null&&e.setGraphicsMode&&this.course.setGraphicsMode(this.graphicsMode),(i=this.particles)!=null&&i.setGraphicsMode&&this.particles.setGraphicsMode(this.graphicsMode),(n=this.hud)!=null&&n.setGraphicsMode&&this.hud.setGraphicsMode(this.graphicsMode),this._applyMapTheme(pe[this.selectedMap]),this.hud.setSelectedMap(this.selectedMap),this.course.reset(),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.lastTime=performance.now(),this.accumulator=0,this.fixedDt=1/120,requestAnimationFrame(s=>this._loop(s))}_initRendererAndScene(){this.renderer=new $p({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});const t=this.touch.isMobile?1.5:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ul,this.renderer.toneMapping=wa,this.renderer.toneMappingExposure=1.12,this.scene=new ql,this.scene.background=new pt(8963050),this.scene.fog=new ka(10408176,.0024),this.camera=new Ge(66,window.innerWidth/window.innerHeight,.2,1100);const e=()=>{const i=window.innerWidth,n=window.innerHeight,s=this.touch.isMobile?1.5:2,a=Math.min(window.devicePixelRatio||1,s);this.camera.aspect=i/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(a),this.renderer.setSize(i,n),this.composer&&(this.composer.setPixelRatio(a),this.composer.setSize(i,n)),this.bloomPass&&this.bloomPass.setSize(i,n)};window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,120))}_initPostProcessing(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.5:2;this.composer=new Tm(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),this.composer.setSize(t,e);const n=new wm(this.scene,this.camera);this.composer.addPass(n),this.bloomPass=new Dn(new yt(t,e),.24,.38,.86),this.composer.addPass(this.bloomPass),this.outputPass=new Rm,this.composer.addPass(this.outputPass)}_initLightingAndSky(){const t=new Ln(850,32,20),e=new ve({side:Ae,depthWrite:!1,uniforms:{topColor:{value:new pt(1461388)},midColor:{value:new pt(8045035)},horizonColor:{value:new pt(16769474)},uSunDir:{value:this._curSunDir.clone()},uSunColor:{value:new pt(16773596)},uEnhanced:{value:this.graphicsMode==="enhanced"?1:0},uTime:{value:0}},vertexShader:`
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
      `});this.skyMat=e,this.skyDome=new it(t,e),this.scene.add(this.skyDome),this._initAurora(),this.hemiLight=new pm(14414079,6061219,.95),this.scene.add(this.hemiLight),this.sunLight=new _m(16773596,1.85),this.sunLight.castShadow=!0;const i=this.touch.isMobile?1024:2048;this.sunLight.shadow.mapSize.width=i,this.sunLight.shadow.mapSize.height=i,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const n=85;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}_initAurora(){const t=new Un(520,90,32,4);this.auroraMat=new ve({transparent:!0,depthWrite:!1,side:Pe,blending:Jn,uniforms:{uTime:{value:0}},vertexShader:`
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
      `}),this.auroraMesh=new it(t,this.auroraMat),this.auroraMesh.visible=!1,this.scene.add(this.auroraMesh)}_updateSkyEnvMap(t){const e=this.currentEnvMap;if(this.graphicsMode!=="enhanced"){this.scene.environment=null,this.currentEnvMap=null,e&&typeof e.dispose=="function"&&e.dispose();return}const i=km(this.renderer,{top:t.top,mid:t.mid,horizon:t.horizon,sun:t.sun});this.scene.environment=i,this.currentEnvMap=i,e&&e!==i&&typeof e.dispose=="function"&&e.dispose()}_applyLightingAndEnv(t){const e=t.sky,i=t.lights;this._activeMoodKey=null,this.scene.background.setHex(e.bg),this.scene.fog.color.setHex(e.fog),this.scene.fog.density=e.fogDensity,this.skyMat&&(this.skyMat.uniforms.topColor.value.setHex(e.top),this.skyMat.uniforms.midColor.value.setHex(e.mid),this.skyMat.uniforms.horizonColor.value.setHex(e.horizon),this.skyMat.uniforms.uSunColor.value.setHex(i.sun),this._curSunDir.set(.46,.36,-.81).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.setHex(i.hemiSky),this.hemiLight.groundColor.setHex(i.hemiGround),this.hemiLight.intensity=i.hemiInt),this.sunLight&&(this.sunLight.color.setHex(i.sun),this.sunLight.intensity=i.sunInt),this.auroraMesh&&(this.auroraMesh.visible=!!t.aurora),this._updateSkyEnvMap({top:e.top,mid:e.mid,horizon:e.horizon,sun:i.sun})}_getCurrentMoodPalette(){var s,a;const t=pe[this.selectedMap]||pe.gauntlet;if(this.graphicsMode!=="enhanced"||t.mode!=="staged")return{key:null,mood:null,fogMul:1};const e=this.course?this.course.getChunkAtZ(this.physics.pos.z):null;let i="TIMBERLINE GLADES";if(e)i=e.kind==="surf"?e.surfTheme:e.downhillTheme;else if((s=this.course)!=null&&s.chunkLock){const o=this.course.chunkLock,l=o.kind==="surf"?ii.surf:ii.downhill;i=((a=l[o.themeIdx%l.length])==null?void 0:a.name)||i}const n=ll[i]||ll["TIMBERLINE GLADES"];return{key:i,mood:n,fogMul:n.fogMul||1}}_updateStageLighting(t,e=!1){const{key:i,mood:n,fogMul:s}=this._getCurrentMoodPalette();if(!n)return s;const a=e?1:1-Math.exp(-1.15*t);return this._targetTop.setHex(n.top),this._targetMid.setHex(n.mid),this._targetHorizon.setHex(n.horizon),this._targetBg.setHex(n.bg),this._targetFog.setHex(n.fog),this._targetHemiSky.setHex(n.hemiSky),this._targetHemiGround.setHex(n.hemiGround),this._targetSun.setHex(n.sun),this._targetSunDir.set(n.sunDir[0],n.sunDir[1],n.sunDir[2]).normalize(),this.scene.background.lerp(this._targetBg,a),this.scene.fog.color.lerp(this._targetFog,a),this.skyMat&&(this.skyMat.uniforms.topColor.value.lerp(this._targetTop,a),this.skyMat.uniforms.midColor.value.lerp(this._targetMid,a),this.skyMat.uniforms.horizonColor.value.lerp(this._targetHorizon,a),this.skyMat.uniforms.uSunColor.value.lerp(this._targetSun,a),this._curSunDir.lerp(this._targetSunDir,a).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.lerp(this._targetHemiSky,a),this.hemiLight.groundColor.lerp(this._targetHemiGround,a),this.hemiLight.intensity+=(n.hemiInt-this.hemiLight.intensity)*a),this.sunLight&&(this.sunLight.color.lerp(this._targetSun,a),this.sunLight.intensity+=(n.sunInt-this.sunLight.intensity)*a),this.auroraMesh&&(this.auroraMesh.visible=!!n.aurora),i!==this._activeMoodKey&&(this._activeMoodKey=i,this._updateSkyEnvMap({top:n.top,mid:n.mid,horizon:n.horizon,sun:n.sun})),s}_applyMapTheme(t){this._applyLightingAndEnv(t),this.terrain.setMap(t),this.course.setMap(t),this.particles.setMapTheme(t),this.graphicsMode==="enhanced"&&t.mode==="staged"&&this._updateStageLighting(1,!0)}setGraphicsMode(t,e=!0){const i=t==="classic"?"classic":"enhanced",n=i==="enhanced";if(this.graphicsMode=i,e)try{localStorage.setItem(Ql,i)}catch{}this.skyMat&&(this.skyMat.uniforms.uEnhanced.value=n?1:0),this.terrain&&typeof this.terrain.setGraphicsMode=="function"&&this.terrain.setGraphicsMode(i),this.course&&typeof this.course.setGraphicsMode=="function"&&this.course.setGraphicsMode(i),this.particles&&typeof this.particles.setGraphicsMode=="function"&&this.particles.setGraphicsMode(i),this.hud&&typeof this.hud.setGraphicsMode=="function"&&this.hud.setGraphicsMode(i),n||(this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0);const s=pe[this.selectedMap]||pe.gauntlet;this._applyLightingAndEnv(s),n&&s.mode==="staged"&&this._updateStageLighting(1,!0),this.gameState==="menu"&&this.terrain&&this.course&&this.physics&&(this.terrain.update(0),this.course.update(0,0),this.rider.update(this.physics,.016),this.particles.update(this.physics,.016))}_triggerCameraDip(t){this.graphicsMode==="enhanced"&&(this.camImpactVel=Math.max(this.camImpactVel,t*5.2))}_triggerCameraShake(t,e){this.graphicsMode==="enhanced"&&(this.camShakeMag=Math.max(this.camShakeMag,t),this.camShakeDuration=Math.max(e,.01),this.camShakeTime=Math.max(this.camShakeTime,e))}_bindPhysicsEvents(){this.physics.onEvent=(t,e)=>{if(t==="jump")this.sound.playJump(),this.particles.burst(this.physics.pos,14,16777215,7);else if(t==="surf_catch"){this.sound.playSurfCatch(e.chain),this.particles.burst(this.physics.pos,22,3729663,11);const i=e.chain>1?`SURF CHAIN x${e.chain}!`:"CLEAN SURF CATCH!";this.hud.pushToast(`${i} +${e.points}`,"cyan")}else if(t==="surf_launch")this.particles.burst(this.physics.pos,18,6484735,10);else if(t==="ring"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,32,16764736,14),this._triggerCameraShake(.13,.18);const i=this.rider.triggerRingTrick();this.hud.pushToast(`${i}! +${e.points}`,"gold")}else if(t==="rail_start")this.sound.playRailLock(e.type),this._triggerCameraShake(.11,.14),this.particles.burst(this.physics.pos,16,e.type==="log"?14264179:16760379,9);else if(t==="rail_end")this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,e.type==="log"?14264179:16760379,10),this.hud.pushToast(`${e.label}! +${e.points.toLocaleString()}`,"gold");else if(t==="rail_pop_bonus")if(e.tier==="perfect"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,34,5111736,15);const i=this.rider.triggerRingTrick();this.hud.pushToast(`★ PERFECT POP · ${i}! +${e.points.toLocaleString()}`,"mint")}else this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,3729663,11),this.hud.pushToast(`GOOD POP! +${e.points.toLocaleString()}`,"cyan");else if(t==="trail_gate"){this.sound.playTrailGate(e.streak),this.particles.burst(this.physics.pos,16,5111736,9);const i=e.streak>=3?`TRAIL STREAK x${e.streak}!`:`ON TRAIL x${e.streak}`;this.hud.pushToast(`${i} +${e.points}`,"mint")}else if(t==="stage_transition")if(this.sound.playTrickBanked(2),e.zone==="surf"){const i=e.surfTheme==="LAVA RIFT"?"🔥":e.surfTheme==="NEON VOID"?"⚡":e.surfTheme==="AURORA ABYSS"?"🌌":e.surfTheme==="SKY BRIDGE"?"🌉":e.surfTheme==="CRYSTAL CANYON"?"💎":e.surfTheme==="STORM ABYSS"?"⛈️":e.surfTheme==="GOLDEN SPIRAL"?"🌀":e.surfTheme==="ZERO-G RINGS"?"🪐":"☁️",n=e.surfTheme==="LAVA RIFT"?16734751:e.surfTheme==="NEON VOID"?16732120:e.surfTheme==="AURORA ABYSS"?5111736:3729663;this.particles.burst(this.physics.pos,36,n,15),this.hud.pushToast(`${i} STAGE ${e.stageNum} · ${e.surfTheme||"PURE SURF"}! +${e.bonus}`,e.surfTheme==="LAVA RIFT"?"coral":e.surfTheme==="AURORA ABYSS"?"mint":"cyan")}else{const i=e.downhillTheme||"DOWNHILL",n=i==="TERRAIN PARK"?"🏂":i==="BOULDER RUN"?"🪨":i==="POWDER BOWL"?"🏔️":i==="CHUTE SLALOM"?"❄️":i==="HALFPIPE CANYON"?"🛹":i==="RAIL YARD"?"🛠️":i==="GLACIER MOGULS"?"🧊":i==="MEGA AIRLINE"?"🚀":i==="BIRCH RUN"?"🍂":i==="NIGHT SLALOM"?"🌙":"🌲";this.particles.burst(this.physics.pos,36,16760379,15),this.hud.pushToast(`${n} STAGE ${e.stageNum} · ${i}! +${e.bonus}`,"gold")}else if(t==="zone_level_up")this.sound.playTrickBanked(1.8),this.particles.burst(this.physics.pos,26,16760379,13),this.hud.pushToast(`⚡ ZONE LV.${e.level} · PACE UP! +${e.bonus}`,"gold");else if(t==="trick_pop")this.sound.playTrickPop();else if(t==="trick_banked"){this.sound.playTrickBanked(e.multiplier),this.particles.burst(this.physics.pos,24,5111736,10),this._triggerCameraDip(.46);const i=e.labels.slice(0,2).join(" + ");this.hud.pushToast(`${i||"STYLISH LANDING"} +${e.points.toLocaleString()}`,"mint")}else t==="land_soft"?(this.particles.burst(this.physics.pos,14,15661311,7),this._triggerCameraDip(.28)):t==="crash"&&(this.sound.playCrash(),this.particles.burst(this.physics.pos,48,16777215,16),this.hud.pushToast(e.reason,"coral"),this._exitPointerLock(),setTimeout(()=>{this.physics.crashed&&this.gameState==="playing"&&(this.gameState="crashed",this.touch.setPlaying(!1),this.hud.showCrashSummary(this.physics))},680))}}_bindInputs(){window.addEventListener("keydown",t=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||(t.code==="Space"&&this.gameState==="playing"&&(this.jumpQueued=!0),t.code==="KeyR"&&(this.gameState==="playing"||this.gameState==="crashed"||this.gameState==="paused")&&this.startRun(),(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="playing"?(t.code==="KeyP"||!this.pointerLocked)&&this.pauseGame():(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="paused"&&this.resumeGame(),t.code==="KeyH"&&this.gameState==="playing"&&this.hud.toggleControlsHint()),this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("mousemove",t=>{this.gameState==="playing"&&!this.touch.isMobile&&(this.pointerLocked||this.mouseButtons.has(0))&&(this.mouseDeltaX+=t.movementX||0)}),this.canvas.addEventListener("mousedown",t=>{this.touch.isMobile||(this.mouseButtons.add(t.button),this.gameState==="playing"&&!this.pointerLocked&&t.button===0&&this._requestPointerLock())}),window.addEventListener("mouseup",t=>{this.mouseButtons.delete(t.button)}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.hud.setPointerLocked(this.pointerLocked)})}_bindUI(){const t=o=>{this.selectedRider=o,this.hud.setSelectedRider(o),this.rider.setRiderType(o),this.physics.setProfile(o)},e=o=>{var l;pe[o]&&(this.selectedMap=o,this._applyMapTheme(pe[o]),this.hud.setSelectedMap(o),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((l=pe[this.selectedMap])==null?void 0:l.mode)==="staged"&&this._updateStageLighting(1,!0))};document.querySelectorAll(".map-card").forEach(o=>{o.addEventListener("click",()=>e(o.dataset.map))}),this._bindAdvancedChunkSelector(),document.getElementById("btn-rider-snowboard").addEventListener("click",()=>t("snowboard")),document.getElementById("btn-rider-skier").addEventListener("click",()=>t("skier")),document.getElementById("btn-play").addEventListener("click",()=>{this.sound.init(),this.startRun(!0)});const i=document.getElementById("btn-graphics-toggle");i&&i.addEventListener("click",()=>{const o=this.graphicsMode==="enhanced"?"classic":"enhanced";this.setGraphicsMode(o,!0)}),document.getElementById("btn-sound-toggle").addEventListener("click",()=>{this.sound.init();const o=!this.sound.enabled;this.sound.setEnabled(o),this.hud.setSoundButton(o)}),document.getElementById("btn-resume").addEventListener("click",()=>this.resumeGame()),document.getElementById("btn-pause-restart").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-pause-menu").addEventListener("click",()=>this.returnToMenu()),document.getElementById("btn-retry").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-crash-menu").addEventListener("click",()=>this.returnToMenu());const n=document.getElementById("btn-mode-toggle");n&&(this._syncModeButton(this.touch.isMobile),n.addEventListener("click",()=>{this.touch.setMobileMode(!this.touch.isMobile)}));const s=document.getElementById("btn-mobile-pause");s&&s.addEventListener("click",()=>this.pauseGame());const a=document.getElementById("btn-mobile-restart");a&&a.addEventListener("click",()=>this.startRun(!1))}_bindAdvancedChunkSelector(){const t=document.getElementById("btn-advanced-toggle"),e=document.getElementById("advanced-chunk-panel"),i=document.getElementById("btn-chunk-all"),n=document.getElementById("adv-downhill-grid"),s=document.getElementById("adv-surf-grid"),a=document.getElementById("gauntlet-mode-badge");if(!t||!e||!i||!n||!s)return;t.addEventListener("click",()=>{const c=e.classList.toggle("hidden")===!1;t.classList.toggle("active",c)});const o=c=>{var h;if(this.course.setChunkLock(c),i.classList.toggle("active",!c),e.querySelectorAll(".chunk-pill[data-kind]").forEach(d=>{const u=c&&d.dataset.kind===c.kind&&Number(d.dataset.idx)===c.themeIdx;d.classList.toggle("active",!!u)}),a)if(!c)a.textContent="STAGE RUN · ALL CHUNKS";else{const u=(c.kind==="downhill"?ii.downhill:ii.surf)[c.themeIdx];a.textContent=`TEST · ${u?u.name:"CHUNK"}`}this.terrain.reset(),this.course.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((h=pe[this.selectedMap])==null?void 0:h.mode)==="staged"&&this._updateStageLighting(1,!0)},l=(c,h)=>{const d=document.createElement("button");return d.type="button",d.className=`chunk-pill ${c}`,d.dataset.kind=c,d.dataset.idx=String(h.idx),d.title=h.desc||h.name,d.textContent=`${h.icon} ${h.name}`,d.addEventListener("click",()=>o({kind:c,themeIdx:h.idx})),d};n.innerHTML="";for(const c of ii.downhill)n.appendChild(l("downhill",c));s.innerHTML="";for(const c of ii.surf)s.appendChild(l("surf",c));i.addEventListener("click",()=>o(null))}_syncModeButton(t){const e=document.getElementById("btn-mode-toggle");e&&(e.textContent=t?"📱 TOUCH MODE":"⌨️ DESKTOP MODE")}_applyMobilePerformanceTuning(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.5:2,n=Math.min(window.devicePixelRatio||1,i);this.renderer&&this.renderer.setPixelRatio(n),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,e)),this.bloomPass&&this.bloomPass.setSize(t,e)}_requestPointerLock(){if(!this.touch.isMobile)try{if(this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}catch{}}_exitPointerLock(){try{document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock()}catch{}}startRun(t=!1){var s,a,o;this.sound.init(),this.keys.clear(),this.mouseDeltaX=0,this.jumpQueued=!1,this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.camPos.set(this.physics.pos.x,this.physics.pos.y+4.8,this.physics.pos.z+11.5),this.camLookAt.set(this.physics.pos.x,this.physics.pos.y+.5,this.physics.pos.z-22),this.camRoll=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((s=pe[this.selectedMap])==null?void 0:s.mode)==="staged"&&this._updateStageLighting(1,!0),this.gameState="playing",this.touch.resetStick(),this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.hud.setSelectedMap(this.selectedMap),this.hud.setSelectedRider(this.selectedRider);const e=pe[this.selectedMap].name,i=this.course.chunkLock,n=i?(i.kind==="downhill"?(a=ii.downhill[i.themeIdx])==null?void 0:a.name:(o=ii.surf[i.themeIdx])==null?void 0:o.name)||"TEST CHUNK":null;this.hud.pushToast(n?`TEST · ${n}`:this.touch.isMobile?`${e} · HOLD & SLIDE!`:`${e} · DROP IN!`,n?"gold":"cyan"),t&&!this.touch.isMobile&&this._requestPointerLock()}pauseGame(){this.gameState="paused",this.touch.setPlaying(!1),this._exitPointerLock(),this.hud.showScreen("paused")}resumeGame(){this.gameState="playing",this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.touch.isMobile||this._requestPointerLock()}returnToMenu(){var t;this._exitPointerLock(),this.gameState="menu",this.touch.setPlaying(!1),this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((t=pe[this.selectedMap])==null?void 0:t.mode)==="staged"&&this._updateStageLighting(1,!0),this.hud.showScreen("menu")}_readInput(){const t=this.touch.stickTouchId!==null,e=this.touch.axisX,i=this.touch.axisY,n=this.touch.consumeJump(),s={left:this.keys.has("KeyA")||t&&e<-.2,right:this.keys.has("KeyD")||t&&e>.2,forward:this.keys.has("KeyW")||this.keys.has("ArrowUp")||t&&i>.35,back:this.keys.has("KeyS")||this.keys.has("ArrowDown")||t&&i<-.35,turnLeft:this.keys.has("ArrowLeft")||this.keys.has("KeyQ"),turnRight:this.keys.has("ArrowRight")||this.keys.has("KeyE"),jump:this.keys.has("Space")||this.touch.popHeld,jumpPressed:this.jumpQueued||n,grab:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyF")||this.mouseButtons.has(2)||this.touch.grabHeld,mouseDeltaX:this.mouseDeltaX,mouseDrag:this.mouseButtons.has(0),pointerLocked:this.pointerLocked,touchActive:t,touchX:e,touchY:i,isMobile:this.touch.isMobile};return this.mouseDeltaX=0,this.jumpQueued=!1,s}_updateCamera(t){if(this.gameState==="menu"){this.menuOrbitAngle+=t*.22;const g=this.physics.pos,p=Math.sin(this.menuOrbitAngle)*7.5,x=Math.cos(this.menuOrbitAngle)*7.5+3.5;this.camera.position.set(g.x+p,g.y+3.4,g.z+x),this.camera.lookAt(g.x,g.y+.4,g.z-14),this.camera.fov+=(60-this.camera.fov)*Math.min(1,t*4),this.camera.updateProjectionMatrix();return}const e=this.physics.pos,i=this.physics.speed,n=Math.atan2(-this.physics.vel.x,-this.physics.vel.z);let s=this.physics.yaw;if(this.physics.state==="AIRBORNE"){const g=Math.atan2(Math.sin(this.physics.yaw),Math.cos(this.physics.yaw));s=Math.abs(this.physics.trickSpinAccum)>1.5?n:g*.9+n*.1}else this.physics.state==="GRINDING"?s=this.physics.railYaw*.85+n*.15:this.physics.state==="SURFING"?s=this.physics.yaw*.92+n*.08:s=this.physics.yaw*.78+n*.22;const a=9.2+Math.min(3.8,i*.045)-(this.physics.state==="GRINDING"?.6:0),o=this.physics.state==="GRINDING"?3.35:3.8+(this.physics.state==="SURFING"?.5:0),l=new N(e.x+Math.sin(s)*a,e.y+o,e.z+Math.cos(s)*a),c=this.terrain.getHeight(l.x,l.z)+1.8;l.y<c&&(l.y=c);const h=1-Math.exp(-10.5*t);this.camPos.lerp(l,h);const d=new N(e.x-Math.sin(s)*22,e.y-1.6,e.z-Math.cos(s)*22),u=1-Math.exp(-13.5*t);if(this.camLookAt.lerp(d,u),this.camera.position.copy(this.camPos),this.graphicsMode==="enhanced"){const p=-140*this.camImpactDip-15*this.camImpactVel;if(this.camImpactVel+=p*t,this.camImpactDip+=this.camImpactVel*t,this.camera.position.y-=Math.max(-.22,Math.min(.42,this.camImpactDip)),this.camShakeTime>0){this.camShakeTime=Math.max(0,this.camShakeTime-t),this.camShakePhase+=t*58;const x=this.camShakeTime/this.camShakeDuration,M=this.camShakeMag*x;this.camera.position.x+=Math.sin(this.camShakePhase*1.13)*M,this.camera.position.y+=Math.cos(this.camShakePhase*1.47)*M*.72,this.camShakeTime===0&&(this.camShakeMag=0)}}this.camera.lookAt(this.camLookAt);const f=this.physics.state==="GRINDING"?0:this.physics.state==="SURFING"?this.physics.surfFaceSide*.095:-this.physics.carveLean*.045;this.camRoll+=(f-this.camRoll)*Math.min(1,t*7),this.camera.rotation.z+=this.camRoll;const _=(this.camera.aspect<.85?82:64)+Math.min(20,Math.max(0,(i-18)*.42));this.camera.fov+=(_-this.camera.fov)*Math.min(1,t*6),this.camera.updateProjectionMatrix()}_updateEnvironment(t){const e=this.physics.pos,i=t*.001;this.skyDome.position.copy(e),this.skyMat&&(this.skyMat.uniforms.uTime.value=i),this.auroraMesh&&this.auroraMesh.visible&&(this.auroraMesh.position.set(e.x,e.y+115,e.z-290),this.auroraMat.uniforms.uTime.value=i),this.sunLight.position.set(e.x+65,e.y+85,e.z+35),this.sunLight.target.position.set(e.x,e.y-10,e.z-35),this.sunLight.target.updateMatrixWorld()}_loop(t){requestAnimationFrame(i=>this._loop(i));const e=Math.min(.05,(t-this.lastTime)/1e3);if(this.lastTime=t,this.gameState==="playing"){const i=this._readInput();this.accumulator+=e;const n=Math.max(1,Math.floor(this.accumulator/this.fixedDt)),s=i.mouseDeltaX/n;let a=0;for(;this.accumulator>=this.fixedDt;){const d={...i,mouseDeltaX:s,jumpPressed:a===0&&i.jumpPressed};this.physics.step(this.fixedDt,d),this.accumulator-=this.fixedDt,a++}this.course.update(this.physics.pos.z,e),this.terrain.update(this.physics.pos.z);const o=this.course.getWeatherAtZ(this.physics.pos.z);this.particles.setWeather(o);const l=this._updateStageLighting(e,!1)||1,c=pe[this.selectedMap].sky.fogDensity*l,h=o==="medium"?c*1.48:o==="light"?c*1.15:c*.85;this.scene.fog.density+=(h-this.scene.fog.density)*Math.min(1,e*.8),this.rider.update(this.physics,e),this.particles.update(this.physics,e),this.hud.update(this.physics,i,this.course.getCurrentStageInfo(this.physics.pos.z)),this.sound.updateContinuous(this.physics,!0)}else this.sound.updateContinuous(this.physics,!1),this.gameState==="menu"&&(this.rider.update(this.physics,e),this.particles.update(this.physics,e));this._updateCamera(e),this._updateEnvironment(t),!this.touch.isMobile&&this.graphicsMode==="enhanced"&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}const cl=()=>new c0;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",cl):cl();
