(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jr="170",xl=0,ya=1,vl=2,Lo=1,Po=2,an=3,bn=0,be=1,Ce=2,En=0,zn=1,lr=2,Sa=3,Ea=4,Ml=5,Un=100,yl=101,Sl=102,El=103,Tl=104,bl=200,wl=201,Al=202,Rl=203,cr=204,hr=205,Cl=206,Ll=207,Pl=208,Il=209,Dl=210,Nl=211,Ul=212,Ol=213,Fl=214,ur=0,dr=1,fr=2,li=3,pr=4,mr=5,gr=6,_r=7,Io=0,kl=1,Bl=2,Tn=0,zl=1,Gl=2,Hl=3,Do=4,Vl=5,Wl=6,Xl=7,No=300,ci=301,hi=302,xr=303,vr=304,Ss=306,Pi=1e3,Fn=1001,Mr=1002,Xe=1003,Yl=1004,zi=1005,$e=1006,ws=1007,kn=1008,un=1009,Uo=1010,Oo=1011,Ii=1012,jr=1013,Gn=1014,ln=1015,Di=1016,Qr=1017,ta=1018,ui=1020,Fo=35902,ko=1021,Bo=1022,We=1023,zo=1024,Go=1025,ai=1026,di=1027,Ho=1028,ea=1029,Vo=1030,na=1031,ia=1033,ds=33776,fs=33777,ps=33778,ms=33779,yr=35840,Sr=35841,Er=35842,Tr=35843,br=36196,wr=37492,Ar=37496,Rr=37808,Cr=37809,Lr=37810,Pr=37811,Ir=37812,Dr=37813,Nr=37814,Ur=37815,Or=37816,Fr=37817,kr=37818,Br=37819,zr=37820,Gr=37821,gs=36492,Hr=36494,Vr=36495,Wo=36283,Wr=36284,Xr=36285,Yr=36286,ql=3200,Kl=3201,Xo=0,Zl=1,Sn="",Oe="srgb",mi="srgb-linear",Es="linear",ne="srgb",Xn=7680,Ta=519,$l=512,Jl=513,jl=514,Yo=515,Ql=516,tc=517,ec=518,nc=519,ba=35044,wa="300 es",cn=2e3,xs=2001;class gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],As=Math.PI/180,qr=180/Math.PI;function Ni(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[s&255]+ye[s>>8&255]+ye[s>>16&255]+ye[s>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function Ee(s,t,e){return Math.max(t,Math.min(e,s))}function ic(s,t){return(s%t+t)%t}function Rs(s,t,e){return(1-e)*s+e*t}function yi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,n,i,r,a,o,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],y=i[4],v=i[7],R=i[2],T=i[5],A=i[8];return r[0]=a*_+o*M+c*R,r[3]=a*m+o*y+c*T,r[6]=a*p+o*v+c*A,r[1]=l*_+h*M+u*R,r[4]=l*m+h*y+u*T,r[7]=l*p+h*v+u*A,r[2]=d*_+f*M+g*R,r[5]=d*m+f*y+g*T,r[8]=d*p+f*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Cs.makeScale(t,e)),this}rotate(t){return this.premultiply(Cs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Cs=new zt;function qo(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sc(){const s=vs("canvas");return s.style.display="block",s}const Aa={};function Ai(s){s in Aa||(Aa[s]=!0,console.warn(s))}function rc(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ac(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function oc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(s.r=hn(s.r),s.g=hn(s.g),s.b=hn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sn?Es:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function oi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Ra=[.64,.33,.3,.6,.15,.06],Ca=[.2126,.7152,.0722],La=[.3127,.329],Pa=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ia=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[mi]:{primaries:Ra,whitePoint:La,transfer:Es,toXYZ:Pa,fromXYZ:Ia,luminanceCoefficients:Ca,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:Ra,whitePoint:La,transfer:ne,toXYZ:Pa,fromXYZ:Ia,luminanceCoefficients:Ca,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});let Yn;class lc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yn===void 0&&(Yn=vs("canvas")),Yn.width=t.width,Yn.height=t.height;const n=Yn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=hn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hn(e[n]/255)*255):e[n]=hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cc=0;class Ko{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cc++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ls(i[a].image)):r.push(Ls(i[a]))}else r=Ls(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ls(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hc=0;class we extends gi{constructor(t=we.DEFAULT_IMAGE,e=we.DEFAULT_MAPPING,n=Fn,i=Fn,r=$e,a=kn,o=We,c=un,l=we.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hc++}),this.uuid=Ni(),this.name="",this.source=new Ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==No)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=No;we.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,R=(p+1)/2,T=(h+d)/4,A=(u+_)/4,C=(g+m)/4;return y>v&&y>R?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=A/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=C/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uc extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new we(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zo extends we{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dc extends we{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),T=Math.atan2(R,p*M);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}const v=o*M;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Da.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Da.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ps.copy(this).projectOnVector(t),this.sub(Ps)}reflect(t){return this.sub(Ps.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ps=new D,Da=new _i;class Ui{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ze):ze.fromBufferAttribute(r,a),ze.applyMatrix4(t.matrixWorld),this.expandByPoint(ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gi.copy(n.boundingBox)),Gi.applyMatrix4(t.matrixWorld),this.union(Gi)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ze),ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Si),Hi.subVectors(this.max,Si),qn.subVectors(t.a,Si),Kn.subVectors(t.b,Si),Zn.subVectors(t.c,Si),mn.subVectors(Kn,qn),gn.subVectors(Zn,Kn),An.subVectors(qn,Zn);let e=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-An.z,An.y,mn.z,0,-mn.x,gn.z,0,-gn.x,An.z,0,-An.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-An.y,An.x,0];return!Is(e,qn,Kn,Zn,Hi)||(e=[1,0,0,0,1,0,0,0,1],!Is(e,qn,Kn,Zn,Hi))?!1:(Vi.crossVectors(mn,gn),e=[Vi.x,Vi.y,Vi.z],Is(e,qn,Kn,Zn,Hi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const tn=[new D,new D,new D,new D,new D,new D,new D,new D],ze=new D,Gi=new Ui,qn=new D,Kn=new D,Zn=new D,mn=new D,gn=new D,An=new D,Si=new D,Hi=new D,Vi=new D,Rn=new D;function Is(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Rn.fromArray(s,r);const o=i.x*Math.abs(Rn.x)+i.y*Math.abs(Rn.y)+i.z*Math.abs(Rn.z),c=t.dot(Rn),l=e.dot(Rn),h=n.dot(Rn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const fc=new Ui,Ei=new D,Ds=new D;class Oi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ei.subVectors(t,this.center);const e=Ei.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ei,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ds.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ei.copy(t.center).add(Ds)),this.expandByPoint(Ei.copy(t.center).sub(Ds))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const en=new D,Ns=new D,Wi=new D,_n=new D,Us=new D,Xi=new D,Os=new D;class sa{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=en.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(en.copy(this.origin).addScaledVector(this.direction,e),en.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ns.copy(t).add(e).multiplyScalar(.5),Wi.copy(e).sub(t).normalize(),_n.copy(this.origin).sub(Ns);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Wi),o=_n.dot(this.direction),c=-_n.dot(Wi),l=_n.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ns).addScaledVector(Wi,d),f}intersectSphere(t,e){en.subVectors(t.center,this.origin);const n=en.dot(this.direction),i=en.dot(en)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,e,n,i,r){Us.subVectors(e,t),Xi.subVectors(n,t),Os.crossVectors(Us,Xi);let a=this.direction.dot(Os),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_n.subVectors(this.origin,t);const c=o*this.direction.dot(Xi.crossVectors(_n,Xi));if(c<0)return null;const l=o*this.direction.dot(Us.cross(_n));if(l<0||c+l>a)return null;const h=-o*_n.dot(Os);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,i,r,a,o,c,l,h,u,d,f,g,_,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,d,f,g,_,m)}set(t,e,n,i,r,a,o,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/$n.setFromMatrixColumn(t,0).length(),r=1/$n.setFromMatrixColumn(t,1).length(),a=1/$n.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pc,t,mc)}lookAt(t,e,n){const i=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),xn.crossVectors(n,Pe),xn.lengthSq()===0&&(Math.abs(n.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),xn.crossVectors(n,Pe)),xn.normalize(),Yi.crossVectors(Pe,xn),i[0]=xn.x,i[4]=Yi.x,i[8]=Pe.x,i[1]=xn.y,i[5]=Yi.y,i[9]=Pe.y,i[2]=xn.z,i[6]=Yi.z,i[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],y=n[7],v=n[11],R=n[15],T=i[0],A=i[4],C=i[8],S=i[12],x=i[1],w=i[5],P=i[9],N=i[13],U=i[2],H=i[6],B=i[10],Y=i[14],z=i[3],et=i[7],lt=i[11],K=i[15];return r[0]=a*T+o*x+c*U+l*z,r[4]=a*A+o*w+c*H+l*et,r[8]=a*C+o*P+c*B+l*lt,r[12]=a*S+o*N+c*Y+l*K,r[1]=h*T+u*x+d*U+f*z,r[5]=h*A+u*w+d*H+f*et,r[9]=h*C+u*P+d*B+f*lt,r[13]=h*S+u*N+d*Y+f*K,r[2]=g*T+_*x+m*U+p*z,r[6]=g*A+_*w+m*H+p*et,r[10]=g*C+_*P+m*B+p*lt,r[14]=g*S+_*N+m*Y+p*K,r[3]=M*T+y*x+v*U+R*z,r[7]=M*A+y*w+v*H+R*et,r[11]=M*C+y*P+v*B+R*lt,r[15]=M*S+y*N+v*Y+R*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,y=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,v=h*_*l-g*u*l+g*o*f-a*_*f-h*o*p+a*u*p,R=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,T=e*M+n*y+i*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*p+n*c*p)*A,t[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*A,t[4]=y*A,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*c*r-a*m*r-g*i*l+e*m*l+a*i*p-e*c*p)*A,t[7]=(a*d*r-h*c*r+h*i*l-e*d*l-a*i*f+e*c*f)*A,t[8]=v*A,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*A,t[12]=R*A,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*A,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,M=c*l,y=c*h,v=c*u,R=n.x,T=n.y,A=n.z;return i[0]=(1-(_+p))*R,i[1]=(f+v)*R,i[2]=(g-y)*R,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(d+p))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(m-M)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=$n.set(i[0],i[1],i[2]).length();const a=$n.set(i[4],i[5],i[6]).length(),o=$n.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ge.copy(this);const l=1/r,h=1/a,u=1/o;return Ge.elements[0]*=l,Ge.elements[1]*=l,Ge.elements[2]*=l,Ge.elements[4]*=h,Ge.elements[5]*=h,Ge.elements[6]*=h,Ge.elements[8]*=u,Ge.elements[9]*=u,Ge.elements[10]*=u,e.setFromRotationMatrix(Ge),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=cn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(o===cn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===xs)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=cn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*l,f=(n+i)*h;let g,_;if(o===cn)g=(a+r)*u,_=-2*u;else if(o===xs)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const $n=new D,Ge=new le,pc=new D(0,0,0),mc=new D(1,1,1),xn=new D,Yi=new D,Pe=new D,Na=new le,Ua=new _i;class Je{constructor(t=0,e=0,n=0,i=Je.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Na.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Na,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ua.setFromEuler(this),this.setFromQuaternion(Ua,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Je.DEFAULT_ORDER="XYZ";class $o{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gc=0;const Oa=new D,Jn=new _i,nn=new le,qi=new D,Ti=new D,_c=new D,xc=new _i,Fa=new D(1,0,0),ka=new D(0,1,0),Ba=new D(0,0,1),za={type:"added"},vc={type:"removed"},jn={type:"childadded",child:null},Fs={type:"childremoved",child:null};class me extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gc++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new D,e=new Je,n=new _i,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jn.setFromAxisAngle(t,e),this.quaternion.multiply(Jn),this}rotateOnWorldAxis(t,e){return Jn.setFromAxisAngle(t,e),this.quaternion.premultiply(Jn),this}rotateX(t){return this.rotateOnAxis(Fa,t)}rotateY(t){return this.rotateOnAxis(ka,t)}rotateZ(t){return this.rotateOnAxis(Ba,t)}translateOnAxis(t,e){return Oa.copy(t).applyQuaternion(this.quaternion),this.position.add(Oa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fa,t)}translateY(t){return this.translateOnAxis(ka,t)}translateZ(t){return this.translateOnAxis(Ba,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qi.copy(t):qi.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(Ti,qi,this.up):nn.lookAt(qi,Ti,this.up),this.quaternion.setFromRotationMatrix(nn),i&&(nn.extractRotation(i.matrixWorld),Jn.setFromRotationMatrix(nn),this.quaternion.premultiply(Jn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(za),jn.child=t,this.dispatchEvent(jn),jn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vc),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(za),jn.child=t,this.dispatchEvent(jn),jn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ti,t,_c),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ti,xc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}me.DEFAULT_UP=new D(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const He=new D,sn=new D,ks=new D,rn=new D,Qn=new D,ti=new D,Ga=new D,Bs=new D,zs=new D,Gs=new D,Hs=new fe,Vs=new fe,Ws=new fe;class Ve{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),He.subVectors(t,e),i.cross(He);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){He.subVectors(i,e),sn.subVectors(n,e),ks.subVectors(t,e);const a=He.dot(He),o=He.dot(sn),c=He.dot(ks),l=sn.dot(sn),h=sn.dot(ks),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rn.x),c.addScaledVector(a,rn.y),c.addScaledVector(o,rn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Hs.setScalar(0),Vs.setScalar(0),Ws.setScalar(0),Hs.fromBufferAttribute(t,e),Vs.fromBufferAttribute(t,n),Ws.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Hs,r.x),a.addScaledVector(Vs,r.y),a.addScaledVector(Ws,r.z),a}static isFrontFacing(t,e,n,i){return He.subVectors(n,e),sn.subVectors(t,e),He.cross(sn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return He.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),He.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ve.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ve.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ve.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ve.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ve.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Qn.subVectors(i,n),ti.subVectors(r,n),Bs.subVectors(t,n);const c=Qn.dot(Bs),l=ti.dot(Bs);if(c<=0&&l<=0)return e.copy(n);zs.subVectors(t,i);const h=Qn.dot(zs),u=ti.dot(zs);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Qn,a);Gs.subVectors(t,r);const f=Qn.dot(Gs),g=ti.dot(Gs);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ti,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ga.subVectors(r,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Ga,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Qn,a).addScaledVector(ti,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function Xs(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=ic(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xs(a,r,t+1/3),this.g=Xs(a,r,t),this.b=Xs(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,i),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=Jo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Kt.fromWorkingColorSpace(Se.copy(this),t),Math.round(Ee(Se.r*255,0,255))*65536+Math.round(Ee(Se.g*255,0,255))*256+Math.round(Ee(Se.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Se.copy(this),e);const n=Se.r,i=Se.g,r=Se.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=Oe){Kt.fromWorkingColorSpace(Se.copy(this),t);const e=Se.r,n=Se.g,i=Se.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(Ki);const n=Rs(vn.h,Ki.h,e),i=Rs(vn.s,Ki.s,e),r=Rs(vn.l,Ki.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Se=new Ct;Ct.NAMES=Jo;let Mc=0;class Vn extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=Ni(),this.name="",this.blending=zn,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cr,this.blendDst=hr,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ta,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xn,this.stencilZFail=Xn,this.stencilZPass=Xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zn&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cr&&(n.blendSrc=this.blendSrc),this.blendDst!==hr&&(n.blendDst=this.blendDst),this.blendEquation!==Un&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ta&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ra extends Vn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new D,Zi=new Pt;class Me{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zi.fromBufferAttribute(this,e),Zi.applyMatrix3(t),this.setXY(e,Zi.x,Zi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ba&&(t.usage=this.usage),t}}class jo extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qo extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yc=0;const Ue=new le,Ys=new me,ei=new D,Ie=new Ui,bi=new Ui,ve=new D;class he extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yc++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qo(t)?Qo:jo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ue.makeRotationFromQuaternion(t),this.applyMatrix4(Ue),this}rotateX(t){return Ue.makeRotationX(t),this.applyMatrix4(Ue),this}rotateY(t){return Ue.makeRotationY(t),this.applyMatrix4(Ue),this}rotateZ(t){return Ue.makeRotationZ(t),this.applyMatrix4(Ue),this}translate(t,e,n){return Ue.makeTranslation(t,e,n),this.applyMatrix4(Ue),this}scale(t,e,n){return Ue.makeScale(t,e,n),this.applyMatrix4(Ue),this}lookAt(t){return Ys.lookAt(t),Ys.updateMatrix(),this.applyMatrix4(Ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ei).negate(),this.translate(ei.x,ei.y,ei.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ie.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Ie.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];bi.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(Ie.min,bi.min),Ie.expandByPoint(ve),ve.addVectors(Ie.max,bi.max),Ie.expandByPoint(ve)):(Ie.expandByPoint(bi.min),Ie.expandByPoint(bi.max))}Ie.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ve.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ve.fromBufferAttribute(o,l),c&&(ei.fromBufferAttribute(t,l),ve.add(ei)),i=Math.max(i,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new D,c[C]=new D;const l=new D,h=new D,u=new D,d=new Pt,f=new Pt,g=new Pt,_=new D,m=new D;function p(C,S,x){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),o[C].add(_),o[S].add(_),o[x].add(_),c[C].add(m),c[S].add(m),c[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const x=M[C],w=x.start,P=x.count;for(let N=w,U=w+P;N<U;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new D,v=new D,R=new D,T=new D;function A(C){R.fromBufferAttribute(i,C),T.copy(R);const S=o[C];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(T,S);const w=v.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,w)}for(let C=0,S=M.length;C<S;++C){const x=M[C],w=x.start,P=x.count;for(let N=w,U=w+P;N<U;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Me(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ha=new le,Cn=new sa,$i=new Oi,Va=new D,Ji=new D,ji=new D,Qi=new D,qs=new D,ts=new D,Wa=new D,es=new D;class ot extends me{constructor(t=new he,e=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){ts.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(qs.fromBufferAttribute(u,t),a?ts.addScaledVector(qs,h):ts.addScaledVector(qs.sub(e),h))}e.add(ts)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$i.copy(n.boundingSphere),$i.applyMatrix4(r),Cn.copy(t.ray).recast(t.near),!($i.containsPoint(Cn.origin)===!1&&(Cn.intersectSphere($i,Va)===null||Cn.origin.distanceToSquared(Va)>(t.far-t.near)**2))&&(Ha.copy(r).invert(),Cn.copy(t.ray).applyMatrix4(Ha),!(n.boundingBox!==null&&Cn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,R=y;v<R;v+=3){const T=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);i=ns(this,p,t,n,l,h,u,T,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);i=ns(this,a,t,n,l,h,u,M,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,R=y;v<R;v+=3){const T=v,A=v+1,C=v+2;i=ns(this,p,t,n,l,h,u,T,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,y=m+1,v=m+2;i=ns(this,a,t,n,l,h,u,M,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Sc(s,t,e,n,i,r,a,o){let c;if(t.side===be?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===bn,o),c===null)return null;es.copy(o),es.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(es);return l<e.near||l>e.far?null:{distance:l,point:es.clone(),object:s}}function ns(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Ji),s.getVertexPosition(c,ji),s.getVertexPosition(l,Qi);const h=Sc(s,t,e,n,Ji,ji,Qi,Wa);if(h){const u=new D;Ve.getBarycoord(Wa,Ji,ji,Qi,u),i&&(h.uv=Ve.getInterpolatedAttribute(i,o,c,l,u,new Pt)),r&&(h.uv1=Ve.getInterpolatedAttribute(r,o,c,l,u,new Pt)),a&&(h.normal=Ve.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new D,materialIndex:0};Ve.getNormal(Ji,ji,Qi,d.normal),h.face=d,h.barycoord=u}return h}class Wt extends he{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,m,p,M,y,v,R,T,A,C,S){const x=v/A,w=R/C,P=v/2,N=R/2,U=T/2,H=A+1,B=C+1;let Y=0,z=0;const et=new D;for(let lt=0;lt<B;lt++){const K=lt*w-N;for(let yt=0;yt<H;yt++){const Dt=yt*x-P;et[_]=Dt*M,et[m]=K*y,et[p]=U,l.push(et.x,et.y,et.z),et[_]=0,et[m]=0,et[p]=T>0?1:-1,h.push(et.x,et.y,et.z),u.push(yt/A),u.push(1-lt/C),Y+=1}}for(let lt=0;lt<C;lt++)for(let K=0;K<A;K++){const yt=d+K+H*lt,Dt=d+K+H*(lt+1),q=d+(K+1)+H*(lt+1),tt=d+(K+1)+H*lt;c.push(yt,Dt,tt),c.push(Dt,q,tt),z+=6}o.addGroup(f,z,S),f+=z,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Te(s){const t={};for(let e=0;e<s.length;e++){const n=fi(s[e]);for(const i in n)t[i]=n[i]}return t}function Ec(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function tl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Tc={clone:fi,merge:Te};var bc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class je extends Vn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bc,this.fragmentShader=wc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fi(t.uniforms),this.uniformsGroups=Ec(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class el extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mn=new D,Xa=new Pt,Ya=new Pt;class Fe extends el{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z)}getViewSize(t,e){return this.getViewBounds(t,Xa,Ya),e.subVectors(Ya,Xa)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ni=-90,ii=1;class Ac extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Fe(ni,ii,t,e);i.layers=this.layers,this.add(i);const r=new Fe(ni,ii,t,e);r.layers=this.layers,this.add(r);const a=new Fe(ni,ii,t,e);a.layers=this.layers,this.add(a);const o=new Fe(ni,ii,t,e);o.layers=this.layers,this.add(o);const c=new Fe(ni,ii,t,e);c.layers=this.layers,this.add(c);const l=new Fe(ni,ii,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class nl extends we{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ci,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rc extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new nl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wt(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:be,blending:En});r.uniforms.tEquirect.value=e;const a=new ot(i,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=$e),new Ac(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Ks=new D,Cc=new D,Lc=new zt;class Dn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ks.subVectors(n,e).cross(Cc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ks),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Lc.getNormalMatrix(t),i=this.coplanarPoint(Ks).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ln=new Oi,is=new D;class aa{constructor(t=new Dn,e=new Dn,n=new Dn,i=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],M=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,m-f,v-p).normalize(),n[1].setComponents(c+r,d+l,m+f,v+p).normalize(),n[2].setComponents(c+a,d+h,m+g,v+M).normalize(),n[3].setComponents(c-a,d-h,m-g,v-M).normalize(),n[4].setComponents(c-o,d-u,m-_,v-y).normalize(),e===cn)n[5].setComponents(c+o,d+u,m+_,v+y).normalize();else if(e===xs)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ln.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ln.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ln)}intersectsSprite(t){return Ln.center.set(0,0,0),Ln.radius=.7071067811865476,Ln.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ln)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(is.x=i.normal.x>0?t.max.x:t.min.x,is.y=i.normal.y>0?t.max.y:t.min.y,is.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(is)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function il(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pc(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class Fi extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let y=0;y<l;y++){const v=y*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const y=M+l*p,v=M+l*(p+1),R=M+1+l*(p+1),T=M+1+l*p;f.push(y,v,T),f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ic=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dc=`#ifdef USE_ALPHAHASH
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
#endif`,Nc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Oc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kc=`#ifdef USE_AOMAP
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
#endif`,Bc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zc=`#ifdef USE_BATCHING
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
#endif`,Gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xc=`#ifdef USE_IRIDESCENCE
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
#endif`,Yc=`#ifdef USE_BUMPMAP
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
#endif`,qc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$c=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,th=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eh=`#define PI 3.141592653589793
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
} // validated`,nh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ih=`vec3 transformedNormal = objectNormal;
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
#endif`,sh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ah=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lh="gl_FragColor = linearToOutputTexel( gl_FragColor );",ch=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hh=`#ifdef USE_ENVMAP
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
#endif`,uh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dh=`#ifdef USE_ENVMAP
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
#endif`,fh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ph=`#ifdef USE_ENVMAP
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
#endif`,mh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_h=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vh=`#ifdef USE_GRADIENTMAP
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
}`,Mh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eh=`uniform bool receiveShadow;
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
#endif`,Th=`#ifdef USE_ENVMAP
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
#endif`,bh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ah=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ch=`PhysicalMaterial material;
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
#endif`,Lh=`struct PhysicalMaterial {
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
}`,Ph=`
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
#endif`,Ih=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gh=`#if defined( USE_POINTS_UV )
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
#endif`,Hh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qh=`#ifdef USE_MORPHTARGETS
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
#endif`,Kh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$h=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tu=`#ifdef USE_NORMALMAP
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
#endif`,eu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,su=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ru=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,au=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ou=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,du=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gu=`float getShadowMask() {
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
}`,_u=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xu=`#ifdef USE_SKINNING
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
#endif`,vu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mu=`#ifdef USE_SKINNING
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
#endif`,yu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Su=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bu=`#ifdef USE_TRANSMISSION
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
#endif`,wu=`#ifdef USE_TRANSMISSION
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
#endif`,Au=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iu=`uniform sampler2D t2D;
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
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ou=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fu=`#include <common>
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
}`,ku=`#if DEPTH_PACKING == 3200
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
}`,Bu=`#define DISTANCE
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
}`,zu=`#define DISTANCE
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
}`,Gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vu=`uniform float scale;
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
}`,Wu=`uniform vec3 diffuse;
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
}`,Xu=`#include <common>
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
}`,Yu=`uniform vec3 diffuse;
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
}`,qu=`#define LAMBERT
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
}`,Ku=`#define LAMBERT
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
}`,Zu=`#define MATCAP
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
}`,$u=`#define MATCAP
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
}`,Ju=`#define NORMAL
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
}`,ju=`#define NORMAL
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
}`,Qu=`#define PHONG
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
}`,td=`#define PHONG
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
}`,ed=`#define STANDARD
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
}`,nd=`#define STANDARD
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
}`,id=`#define TOON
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
}`,sd=`#define TOON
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
}`,rd=`uniform float size;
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
}`,ad=`uniform vec3 diffuse;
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
}`,od=`#include <common>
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
}`,ld=`uniform vec3 color;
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
}`,cd=`uniform float rotation;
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
}`,hd=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Ic,alphahash_pars_fragment:Dc,alphamap_fragment:Nc,alphamap_pars_fragment:Uc,alphatest_fragment:Oc,alphatest_pars_fragment:Fc,aomap_fragment:kc,aomap_pars_fragment:Bc,batching_pars_vertex:zc,batching_vertex:Gc,begin_vertex:Hc,beginnormal_vertex:Vc,bsdfs:Wc,iridescence_fragment:Xc,bumpmap_pars_fragment:Yc,clipping_planes_fragment:qc,clipping_planes_pars_fragment:Kc,clipping_planes_pars_vertex:Zc,clipping_planes_vertex:$c,color_fragment:Jc,color_pars_fragment:jc,color_pars_vertex:Qc,color_vertex:th,common:eh,cube_uv_reflection_fragment:nh,defaultnormal_vertex:ih,displacementmap_pars_vertex:sh,displacementmap_vertex:rh,emissivemap_fragment:ah,emissivemap_pars_fragment:oh,colorspace_fragment:lh,colorspace_pars_fragment:ch,envmap_fragment:hh,envmap_common_pars_fragment:uh,envmap_pars_fragment:dh,envmap_pars_vertex:fh,envmap_physical_pars_fragment:Th,envmap_vertex:ph,fog_vertex:mh,fog_pars_vertex:gh,fog_fragment:_h,fog_pars_fragment:xh,gradientmap_pars_fragment:vh,lightmap_pars_fragment:Mh,lights_lambert_fragment:yh,lights_lambert_pars_fragment:Sh,lights_pars_begin:Eh,lights_toon_fragment:bh,lights_toon_pars_fragment:wh,lights_phong_fragment:Ah,lights_phong_pars_fragment:Rh,lights_physical_fragment:Ch,lights_physical_pars_fragment:Lh,lights_fragment_begin:Ph,lights_fragment_maps:Ih,lights_fragment_end:Dh,logdepthbuf_fragment:Nh,logdepthbuf_pars_fragment:Uh,logdepthbuf_pars_vertex:Oh,logdepthbuf_vertex:Fh,map_fragment:kh,map_pars_fragment:Bh,map_particle_fragment:zh,map_particle_pars_fragment:Gh,metalnessmap_fragment:Hh,metalnessmap_pars_fragment:Vh,morphinstance_vertex:Wh,morphcolor_vertex:Xh,morphnormal_vertex:Yh,morphtarget_pars_vertex:qh,morphtarget_vertex:Kh,normal_fragment_begin:Zh,normal_fragment_maps:$h,normal_pars_fragment:Jh,normal_pars_vertex:jh,normal_vertex:Qh,normalmap_pars_fragment:tu,clearcoat_normal_fragment_begin:eu,clearcoat_normal_fragment_maps:nu,clearcoat_pars_fragment:iu,iridescence_pars_fragment:su,opaque_fragment:ru,packing:au,premultiplied_alpha_fragment:ou,project_vertex:lu,dithering_fragment:cu,dithering_pars_fragment:hu,roughnessmap_fragment:uu,roughnessmap_pars_fragment:du,shadowmap_pars_fragment:fu,shadowmap_pars_vertex:pu,shadowmap_vertex:mu,shadowmask_pars_fragment:gu,skinbase_vertex:_u,skinning_pars_vertex:xu,skinning_vertex:vu,skinnormal_vertex:Mu,specularmap_fragment:yu,specularmap_pars_fragment:Su,tonemapping_fragment:Eu,tonemapping_pars_fragment:Tu,transmission_fragment:bu,transmission_pars_fragment:wu,uv_pars_fragment:Au,uv_pars_vertex:Ru,uv_vertex:Cu,worldpos_vertex:Lu,background_vert:Pu,background_frag:Iu,backgroundCube_vert:Du,backgroundCube_frag:Nu,cube_vert:Uu,cube_frag:Ou,depth_vert:Fu,depth_frag:ku,distanceRGBA_vert:Bu,distanceRGBA_frag:zu,equirect_vert:Gu,equirect_frag:Hu,linedashed_vert:Vu,linedashed_frag:Wu,meshbasic_vert:Xu,meshbasic_frag:Yu,meshlambert_vert:qu,meshlambert_frag:Ku,meshmatcap_vert:Zu,meshmatcap_frag:$u,meshnormal_vert:Ju,meshnormal_frag:ju,meshphong_vert:Qu,meshphong_frag:td,meshphysical_vert:ed,meshphysical_frag:nd,meshtoon_vert:id,meshtoon_frag:sd,points_vert:rd,points_frag:ad,shadow_vert:od,shadow_frag:ld,sprite_vert:cd,sprite_frag:hd},dt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Ze={basic:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Te([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Te([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Te([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Te([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Te([dt.points,dt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Te([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Te([dt.common,dt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Te([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Te([dt.sprite,dt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Te([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Te([dt.lights,dt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Ze.physical={uniforms:Te([Ze.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const ss={r:0,b:0,g:0},Pn=new Je,ud=new le;function dd(s,t,e,n,i,r,a){const o=new Ct(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function _(M){let y=!1;const v=g(M);v===null?p(o,c):v&&v.isColor&&(p(v,1),y=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===Ss)?(h===void 0&&(h=new ot(new Wt(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:fi(Ze.backgroundCube.uniforms),vertexShader:Ze.backgroundCube.vertexShader,fragmentShader:Ze.backgroundCube.fragmentShader,side:be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Pn.copy(y.backgroundRotation),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ud.makeRotationFromEuler(Pn)),h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ne,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ot(new Fi(2,2),new je({name:"BackgroundMaterial",uniforms:fi(Ze.background.uniforms),vertexShader:Ze.background.vertexShader,fragmentShader:Ze.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(ss,tl(s)),n.buffers.color.setClear(ss.r,ss.g,ss.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:_,addToRenderList:m}}function fd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(x,w,P,N,U){let H=!1;const B=u(N,P,w);r!==B&&(r=B,l(r.object)),H=f(x,N,P,U),H&&g(x,N,P,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(x,w,P,N),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,w,P){const N=P.wireframe===!0;let U=n[x.id];U===void 0&&(U={},n[x.id]=U);let H=U[w.id];H===void 0&&(H={},U[w.id]=H);let B=H[N];return B===void 0&&(B=d(c()),H[N]=B),B}function d(x){const w=[],P=[],N=[];for(let U=0;U<e;U++)w[U]=0,P[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:N,object:x,attributes:{},index:null}}function f(x,w,P,N){const U=r.attributes,H=w.attributes;let B=0;const Y=P.getAttributes();for(const z in Y)if(Y[z].location>=0){const lt=U[z];let K=H[z];if(K===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),lt===void 0||lt.attribute!==K||K&&lt.data!==K.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(x,w,P,N){const U={},H=w.attributes;let B=0;const Y=P.getAttributes();for(const z in Y)if(Y[z].location>=0){let lt=H[z];lt===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor));const K={};K.attribute=lt,lt&&lt.data&&(K.data=lt.data),U[z]=K,B++}r.attributes=U,r.attributesNum=B,r.index=N}function _(){const x=r.newAttributes;for(let w=0,P=x.length;w<P;w++)x[w]=0}function m(x){p(x,0)}function p(x,w){const P=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;P[x]=1,N[x]===0&&(s.enableVertexAttribArray(x),N[x]=1),U[x]!==w&&(s.vertexAttribDivisor(x,w),U[x]=w)}function M(){const x=r.newAttributes,w=r.enabledAttributes;for(let P=0,N=w.length;P<N;P++)w[P]!==x[P]&&(s.disableVertexAttribArray(P),w[P]=0)}function y(x,w,P,N,U,H,B){B===!0?s.vertexAttribIPointer(x,w,P,U,H):s.vertexAttribPointer(x,w,P,N,U,H)}function v(x,w,P,N){_();const U=N.attributes,H=P.getAttributes(),B=w.defaultAttributeValues;for(const Y in H){const z=H[Y];if(z.location>=0){let et=U[Y];if(et===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),et!==void 0){const lt=et.normalized,K=et.itemSize,yt=t.get(et);if(yt===void 0)continue;const Dt=yt.buffer,q=yt.type,tt=yt.bytesPerElement,pt=q===s.INT||q===s.UNSIGNED_INT||et.gpuType===jr;if(et.isInterleavedBufferAttribute){const ct=et.data,It=ct.stride,Nt=et.offset;if(ct.isInstancedInterleavedBuffer){for(let kt=0;kt<z.locationSize;kt++)p(z.location+kt,ct.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let kt=0;kt<z.locationSize;kt++)m(z.location+kt);s.bindBuffer(s.ARRAY_BUFFER,Dt);for(let kt=0;kt<z.locationSize;kt++)y(z.location+kt,K/z.locationSize,q,lt,It*tt,(Nt+K/z.locationSize*kt)*tt,pt)}else{if(et.isInstancedBufferAttribute){for(let ct=0;ct<z.locationSize;ct++)p(z.location+ct,et.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ct=0;ct<z.locationSize;ct++)m(z.location+ct);s.bindBuffer(s.ARRAY_BUFFER,Dt);for(let ct=0;ct<z.locationSize;ct++)y(z.location+ct,K/z.locationSize,q,lt,K*tt,K/z.locationSize*ct*tt,pt)}}else if(B!==void 0){const lt=B[Y];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(z.location,lt);break;case 3:s.vertexAttrib3fv(z.location,lt);break;case 4:s.vertexAttrib4fv(z.location,lt);break;default:s.vertexAttrib1fv(z.location,lt)}}}}M()}function R(){C();for(const x in n){const w=n[x];for(const P in w){const N=w[P];for(const U in N)h(N[U].object),delete N[U];delete w[P]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const w=n[x.id];for(const P in w){const N=w[P];for(const U in N)h(N[U].object),delete N[U];delete w[P]}delete n[x.id]}function A(x){for(const w in n){const P=n[w];if(P[x.id]===void 0)continue;const N=P[x.id];for(const U in N)h(N[U].object),delete N[U];delete P[x.id]}}function C(){S(),a=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function pd(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function md(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==We&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ln&&!C)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function gd(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Dn,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,y=M*4;let v=p.clippingState||null;c.value=v,v=h(g,d,y,f);for(let R=0;R!==y;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function _d(s){let t=new WeakMap;function e(a,o){return o===xr?a.mapping=ci:o===vr&&(a.mapping=hi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===xr||o===vr)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Rc(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class sl extends el{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ri=4,qa=[.125,.215,.35,.446,.526,.582],On=20,Zs=new sl,Ka=new Ct;let $s=null,Js=0,js=0,Qs=!1;const Nn=(1+Math.sqrt(5))/2,si=1/Nn,Za=[new D(-Nn,si,0),new D(Nn,si,0),new D(-si,0,Nn),new D(si,0,Nn),new D(0,Nn,-si),new D(0,Nn,si),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class $a{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){$s=this._renderer.getRenderTarget(),Js=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ja(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($s,Js,js),this._renderer.xr.enabled=Qs,t.scissorTest=!1,rs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ci||t.mapping===hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$s=this._renderer.getRenderTarget(),Js=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Di,format:We,colorSpace:mi,depthBuffer:!1},i=Ja(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ja(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xd(r)),this._blurMaterial=vd(r,t,e)}return i}_compileMaterial(t){const e=new ot(this._lodPlanes[0],t);this._renderer.compile(e,Zs)}_sceneToCubeUV(t,e,n,i){const o=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ka),h.toneMapping=Tn,h.autoClear=!1;const f=new ra({name:"PMREM.Background",side:be,depthWrite:!1,depthTest:!1}),g=new ot(new Wt,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Ka),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):M===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const y=this._cubeSize;rs(i,M*y,p>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ci||t.mapping===hi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ja());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;rs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Zs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Za[(i-r-1)%Za.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ot(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*On-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):On;m>On&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${On}`);const p=[];let M=0;for(let A=0;A<On;++A){const C=A/_,S=Math.exp(-C*C/2);p.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const v=this._sizeLods[i],R=3*v*(i>y-ri?i-y+ri:0),T=4*(this._cubeSize-v);rs(e,R,T,3*v,2*v),c.setRenderTarget(e),c.render(u,Zs)}}function xd(s){const t=[],e=[],n=[];let i=s;const r=s-ri+1+qa.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-ri?c=qa[a-s+ri-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,C=T>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(S,_*g*T),y.set(d,m*g*T);const x=[T,T,T,T,T,T];v.set(x,p*g*T)}const R=new he;R.setAttribute("position",new Me(M,_)),R.setAttribute("uv",new Me(y,m)),R.setAttribute("faceIndex",new Me(v,p)),t.push(R),i>ri&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ja(s,t,e){const n=new Hn(s,t,e);return n.texture.mapping=Ss,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function vd(s,t,e){const n=new Float32Array(On),i=new D(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:On,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oa(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function ja(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oa(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Qa(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function oa(){return`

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
	`}function Md(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===xr||c===vr,h=c===ci||c===hi;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new $a(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new $a(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function yd(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ai("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Sd(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],s.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let y=0,v=M.length;y<v;y+=3){const R=M[y+0],T=M[y+1],A=M[y+2];d.push(R,T,T,A,A,R)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const R=y+0,T=y+1,A=y+2;d.push(R,T,T,A,A,R)}}else return;const m=new(qo(d)?Qo:jo)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Ed(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Td(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function bd(s,t,e){const n=new WeakMap,i=new fe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let x=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let R=o.attributes.position.count*v,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*T*4*u),C=new Zo(A,R,T,u);C.type=ln,C.needsUpdate=!0;const S=v*4;for(let w=0;w<u;w++){const P=p[w],N=M[w],U=y[w],H=R*T*4*w;for(let B=0;B<P.count;B++){const Y=B*S;g===!0&&(i.fromBufferAttribute(P,B),A[H+Y+0]=i.x,A[H+Y+1]=i.y,A[H+Y+2]=i.z,A[H+Y+3]=0),_===!0&&(i.fromBufferAttribute(N,B),A[H+Y+4]=i.x,A[H+Y+5]=i.y,A[H+Y+6]=i.z,A[H+Y+7]=0),m===!0&&(i.fromBufferAttribute(U,B),A[H+Y+8]=i.x,A[H+Y+9]=i.y,A[H+Y+10]=i.z,A[H+Y+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Pt(R,T)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function wd(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class rl extends we{constructor(t,e,n,i,r,a,o,c,l,h=ai){if(h!==ai&&h!==di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ai&&(n=Gn),n===void 0&&h===di&&(n=ui),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=c!==void 0?c:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const al=new we,to=new rl(1,1),ol=new Zo,ll=new dc,cl=new nl,eo=[],no=[],io=new Float32Array(16),so=new Float32Array(9),ro=new Float32Array(4);function xi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=eo[i];if(r===void 0&&(r=new Float32Array(i),eo[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function _e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ts(s,t){let e=no[t];e===void 0&&(e=new Int32Array(t),no[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ad(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2fv(this.addr,t),_e(e,t)}}function Cd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;s.uniform3fv(this.addr,t),_e(e,t)}}function Ld(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4fv(this.addr,t),_e(e,t)}}function Pd(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;ro.set(n),s.uniformMatrix2fv(this.addr,!1,ro),_e(e,n)}}function Id(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;so.set(n),s.uniformMatrix3fv(this.addr,!1,so),_e(e,n)}}function Dd(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;io.set(n),s.uniformMatrix4fv(this.addr,!1,io),_e(e,n)}}function Nd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ud(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2iv(this.addr,t),_e(e,t)}}function Od(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;s.uniform3iv(this.addr,t),_e(e,t)}}function Fd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4iv(this.addr,t),_e(e,t)}}function kd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Bd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2uiv(this.addr,t),_e(e,t)}}function zd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;s.uniform3uiv(this.addr,t),_e(e,t)}}function Gd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4uiv(this.addr,t),_e(e,t)}}function Hd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(to.compareFunction=Yo,r=to):r=al,e.setTexture2D(t||r,i)}function Vd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ll,i)}function Wd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cl,i)}function Xd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ol,i)}function Yd(s){switch(s){case 5126:return Ad;case 35664:return Rd;case 35665:return Cd;case 35666:return Ld;case 35674:return Pd;case 35675:return Id;case 35676:return Dd;case 5124:case 35670:return Nd;case 35667:case 35671:return Ud;case 35668:case 35672:return Od;case 35669:case 35673:return Fd;case 5125:return kd;case 36294:return Bd;case 36295:return zd;case 36296:return Gd;case 35678:case 36198:case 36298:case 36306:case 35682:return Hd;case 35679:case 36299:case 36307:return Vd;case 35680:case 36300:case 36308:case 36293:return Wd;case 36289:case 36303:case 36311:case 36292:return Xd}}function qd(s,t){s.uniform1fv(this.addr,t)}function Kd(s,t){const e=xi(t,this.size,2);s.uniform2fv(this.addr,e)}function Zd(s,t){const e=xi(t,this.size,3);s.uniform3fv(this.addr,e)}function $d(s,t){const e=xi(t,this.size,4);s.uniform4fv(this.addr,e)}function Jd(s,t){const e=xi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jd(s,t){const e=xi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Qd(s,t){const e=xi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function tf(s,t){s.uniform1iv(this.addr,t)}function ef(s,t){s.uniform2iv(this.addr,t)}function nf(s,t){s.uniform3iv(this.addr,t)}function sf(s,t){s.uniform4iv(this.addr,t)}function rf(s,t){s.uniform1uiv(this.addr,t)}function af(s,t){s.uniform2uiv(this.addr,t)}function of(s,t){s.uniform3uiv(this.addr,t)}function lf(s,t){s.uniform4uiv(this.addr,t)}function cf(s,t,e){const n=this.cache,i=t.length,r=Ts(e,i);ge(n,r)||(s.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||al,r[a])}function hf(s,t,e){const n=this.cache,i=t.length,r=Ts(e,i);ge(n,r)||(s.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ll,r[a])}function uf(s,t,e){const n=this.cache,i=t.length,r=Ts(e,i);ge(n,r)||(s.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||cl,r[a])}function df(s,t,e){const n=this.cache,i=t.length,r=Ts(e,i);ge(n,r)||(s.uniform1iv(this.addr,r),_e(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ol,r[a])}function ff(s){switch(s){case 5126:return qd;case 35664:return Kd;case 35665:return Zd;case 35666:return $d;case 35674:return Jd;case 35675:return jd;case 35676:return Qd;case 5124:case 35670:return tf;case 35667:case 35671:return ef;case 35668:case 35672:return nf;case 35669:case 35673:return sf;case 5125:return rf;case 36294:return af;case 36295:return of;case 36296:return lf;case 35678:case 36198:case 36298:case 36306:case 35682:return cf;case 35679:case 36299:case 36307:return hf;case 35680:case 36300:case 36308:case 36293:return uf;case 36289:case 36303:case 36311:case 36292:return df}}class pf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yd(e.type)}}class mf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ff(e.type)}}class gf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const tr=/(\w+)(\])?(\[|\.)?/g;function ao(s,t){s.seq.push(t),s.map[t.id]=t}function _f(s,t,e){const n=s.name,i=n.length;for(tr.lastIndex=0;;){const r=tr.exec(n),a=tr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){ao(e,l===void 0?new pf(o,s,t):new mf(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new gf(o),ao(e,u)),e=u}}}class _s{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);_f(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function oo(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const xf=37297;let vf=0;function Mf(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const lo=new zt;function yf(s){Kt._getMatrix(lo,Kt.workingColorSpace,s);const t=`mat3( ${lo.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case Es:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function co(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Mf(s.getShaderSource(t),a)}else return i}function Sf(s,t){const e=yf(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ef(s,t){let e;switch(t){case zl:e="Linear";break;case Gl:e="Reinhard";break;case Hl:e="Cineon";break;case Do:e="ACESFilmic";break;case Wl:e="AgX";break;case Xl:e="Neutral";break;case Vl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const as=new D;function Tf(){Kt.getLuminanceCoefficients(as);const s=as.x.toFixed(4),t=as.y.toFixed(4),e=as.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bf(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ri).join(`
`)}function wf(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Af(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ri(s){return s!==""}function ho(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uo(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kr(s){return s.replace(Rf,Lf)}const Cf=new Map;function Lf(s,t){let e=Gt[t];if(e===void 0){const n=Cf.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kr(e)}const Pf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fo(s){return s.replace(Pf,If)}function If(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function po(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Df(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Lo?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Po?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function Nf(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ci:case hi:t="ENVMAP_TYPE_CUBE";break;case Ss:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Uf(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case hi:t="ENVMAP_MODE_REFRACTION";break}return t}function Of(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Io:t="ENVMAP_BLENDING_MULTIPLY";break;case kl:t="ENVMAP_BLENDING_MIX";break;case Bl:t="ENVMAP_BLENDING_ADD";break}return t}function Ff(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kf(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Df(e),l=Nf(e),h=Uf(e),u=Of(e),d=Ff(e),f=bf(e),g=wf(r),_=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ri).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ri).join(`
`),p.length>0&&(p+=`
`)):(m=[po(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),p=[po(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Tn?Ef("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Sf("linearToOutputTexel",e.outputColorSpace),Tf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ri).join(`
`)),a=Kr(a),a=ho(a,e),a=uo(a,e),o=Kr(o),o=ho(o,e),o=uo(o,e),a=fo(a),o=fo(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+a,v=M+p+o,R=oo(i,i.VERTEX_SHADER,y),T=oo(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(w){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(R).trim(),U=i.getShaderInfoLog(T).trim();let H=!0,B=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,T);else{const Y=co(i,R,"vertex"),z=co(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+Y+`
`+z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(N===""||U==="")&&(B=!1);B&&(w.diagnostics={runnable:H,programLog:P,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(R),i.deleteShader(T),C=new _s(i,_),S=Af(i,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,xf)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}let Bf=0;class zf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Gf(t),e.set(t,n)),n}}class Gf{constructor(t){this.id=Bf++,this.code=t,this.usedTimes=0}}function Hf(s,t,e,n,i,r,a){const o=new $o,c=new zf,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,w,P,N){const U=P.fog,H=N.geometry,B=S.isMeshStandardMaterial?P.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),z=Y&&Y.mapping===Ss?Y.image.height:null,et=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const lt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,K=lt!==void 0?lt.length:0;let yt=0;H.morphAttributes.position!==void 0&&(yt=1),H.morphAttributes.normal!==void 0&&(yt=2),H.morphAttributes.color!==void 0&&(yt=3);let Dt,q,tt,pt;if(et){const Ft=Ze[et];Dt=Ft.vertexShader,q=Ft.fragmentShader}else Dt=S.vertexShader,q=S.fragmentShader,c.update(S),tt=c.getVertexShaderID(S),pt=c.getFragmentShaderID(S);const ct=s.getRenderTarget(),It=s.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,kt=N.isBatchedMesh===!0,ie=!!S.map,Xt=!!S.matcap,ue=!!Y,O=!!S.aoMap,xe=!!S.lightMap,Ht=!!S.bumpMap,Vt=!!S.normalMap,Lt=!!S.displacementMap,ee=!!S.emissiveMap,At=!!S.metalnessMap,L=!!S.roughnessMap,E=S.anisotropy>0,G=S.clearcoat>0,J=S.dispersion>0,Q=S.iridescence>0,Z=S.sheen>0,Mt=S.transmission>0,ft=E&&!!S.anisotropyMap,xt=G&&!!S.clearcoatMap,qt=G&&!!S.clearcoatNormalMap,nt=G&&!!S.clearcoatRoughnessMap,vt=Q&&!!S.iridescenceMap,ut=Q&&!!S.iridescenceThicknessMap,ht=Z&&!!S.sheenColorMap,rt=Z&&!!S.sheenRoughnessMap,_t=!!S.specularMap,gt=!!S.specularColorMap,bt=!!S.specularIntensityMap,I=Mt&&!!S.transmissionMap,j=Mt&&!!S.thicknessMap,V=!!S.gradientMap,$=!!S.alphaMap,it=S.alphaTest>0,st=!!S.alphaHash,Rt=!!S.extensions;let Zt=Tn;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Zt=s.toneMapping);const ce={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:q,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:kt,batchingColor:kt&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:mi,alphaToCoverage:!!S.alphaToCoverage,map:ie,matcap:Xt,envMap:ue,envMapMode:ue&&Y.mapping,envMapCubeUVHeight:z,aoMap:O,lightMap:xe,bumpMap:Ht,normalMap:Vt,displacementMap:d&&Lt,emissiveMap:ee,normalMapObjectSpace:Vt&&S.normalMapType===Zl,normalMapTangentSpace:Vt&&S.normalMapType===Xo,metalnessMap:At,roughnessMap:L,anisotropy:E,anisotropyMap:ft,clearcoat:G,clearcoatMap:xt,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:ut,sheen:Z,sheenColorMap:ht,sheenRoughnessMap:rt,specularMap:_t,specularColorMap:gt,specularIntensityMap:bt,transmission:Mt,transmissionMap:I,thicknessMap:j,gradientMap:V,opaque:S.transparent===!1&&S.blending===zn&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:it,alphaHash:st,combine:S.combine,mapUv:ie&&_(S.map.channel),aoMapUv:O&&_(S.aoMap.channel),lightMapUv:xe&&_(S.lightMap.channel),bumpMapUv:Ht&&_(S.bumpMap.channel),normalMapUv:Vt&&_(S.normalMap.channel),displacementMapUv:Lt&&_(S.displacementMap.channel),emissiveMapUv:ee&&_(S.emissiveMap.channel),metalnessMapUv:At&&_(S.metalnessMap.channel),roughnessMapUv:L&&_(S.roughnessMap.channel),anisotropyMapUv:ft&&_(S.anisotropyMap.channel),clearcoatMapUv:xt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:rt&&_(S.sheenRoughnessMap.channel),specularMapUv:_t&&_(S.specularMap.channel),specularColorMapUv:gt&&_(S.specularColorMap.channel),specularIntensityMapUv:bt&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:j&&_(S.thicknessMap.channel),alphaMapUv:$&&_(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Vt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(ie||$),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:yt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Zt,decodeVideoTexture:ie&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:ee&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ce,flipSided:S.side===be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&S.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const w in S.defines)x.push(w),x.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(M(x,S),y(x,S),x.push(s.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const x=g[S.type];let w;if(x){const P=Ze[x];w=Tc.clone(P.uniforms)}else w=S.uniforms;return w}function R(S,x){let w;for(let P=0,N=h.length;P<N;P++){const U=h[P];if(U.cacheKey===x){w=U,++w.usedTimes;break}}return w===void 0&&(w=new kf(s,x,S,r),h.push(w)),w}function T(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function Vf(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Wf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mo(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function go(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Wf),n.length>1&&n.sort(d||mo),i.length>1&&i.sort(d||mo)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Xf(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new go,s.set(n,[a])):i>=r.length?(a=new go,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Yf(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ct};break;case"SpotLight":e={position:new D,direction:new D,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function qf(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Kf=0;function Zf(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $f(s){const t=new Yf,e=qf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const i=new D,r=new le,a=new le;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,y=0,v=0,R=0,T=0,A=0;l.sort(Zf);for(let S=0,x=l.length;S<x;S++){const w=l[S],P=w.color,N=w.intensity,U=w.distance,H=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=P.r*N,u+=P.g*N,d+=P.b*N;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],N);A++}else if(w.isDirectionalLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Y=w.shadow,z=e.get(w);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=w.shadow.matrix,M++}n.directional[f]=B,f++}else if(w.isSpotLight){const B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(P).multiplyScalar(N),B.distance=U,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[_]=B;const Y=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,Y.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[_]=Y.matrix,w.castShadow){const z=e.get(w);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=H,v++}_++}else if(w.isRectAreaLight){const B=t.get(w);B.color.copy(P).multiplyScalar(N),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=B,m++}else if(w.isPointLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const Y=w.shadow,z=e.get(w);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=B,g++}else if(w.isHemisphereLight){const B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(N),B.groundColor.copy(w.groundColor).multiplyScalar(N),n.hemi[p]=B,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=R,C.numLightProbes=A,n.version=Kf++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function _o(s){const t=new $f(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Jf(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new _o(s),t.set(i,[o])):r>=a.length?(o=new _o(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class jf extends Vn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ql,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qf extends Vn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ep=`uniform sampler2D shadow_pass;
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
}`;function np(s,t,e){let n=new aa;const i=new Pt,r=new Pt,a=new fe,o=new jf({depthPacking:Kl}),c=new Qf,l={},h=e.maxTextureSize,u={[bn]:be,[be]:bn,[Ce]:Ce},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:tp,fragmentShader:ep}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new he;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ot(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let p=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=s.getRenderTarget(),x=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),P=s.state;P.setBlending(En),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=p!==an&&this.type===an,U=p===an&&this.type!==an;for(let H=0,B=T.length;H<B;H++){const Y=T[H],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const et=z.getFrameExtents();if(i.multiply(et),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/et.x),i.x=r.x*et.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/et.y),i.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||N===!0||U===!0){const K=this.type!==an?{minFilter:Xe,magFilter:Xe}:{};z.map!==null&&z.map.dispose(),z.map=new Hn(i.x,i.y,K),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const lt=z.getViewportCount();for(let K=0;K<lt;K++){const yt=z.getViewport(K);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),P.viewport(a),z.updateMatrices(Y,K),n=z.getFrustum(),v(A,C,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===an&&M(z,C),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,x,w)};function M(T,A){const C=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,C,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,C,f,_,null)}function y(T,A,C,S){let x=null;const w=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)x=w;else if(x=C.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const P=x.uuid,N=A.uuid;let U=l[P];U===void 0&&(U={},l[P]=U);let H=U[N];H===void 0&&(H=x.clone(),U[N]=H,A.addEventListener("dispose",R)),x=H}if(x.visible=A.visible,x.wireframe=A.wireframe,S===an?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const P=s.properties.get(x);P.light=C}return x}function v(T,A,C,S,x){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===an)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const N=t.update(T),U=T.material;if(Array.isArray(U)){const H=N.groups;for(let B=0,Y=H.length;B<Y;B++){const z=H[B],et=U[z.materialIndex];if(et&&et.visible){const lt=y(T,et,S,x);T.onBeforeShadow(s,T,A,C,N,lt,z),s.renderBufferDirect(C,null,N,lt,T,z),T.onAfterShadow(s,T,A,C,N,lt,z)}}}else if(U.visible){const H=y(T,U,S,x);T.onBeforeShadow(s,T,A,C,N,H,null),s.renderBufferDirect(C,null,N,H,T,null),T.onAfterShadow(s,T,A,C,N,H,null)}}const P=T.children;for(let N=0,U=P.length;N<U;N++)v(P[N],A,C,S,x)}function R(T){T.target.removeEventListener("dispose",R);for(const C in l){const S=l[C],x=T.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const ip={[ur]:dr,[fr]:gr,[pr]:_r,[li]:mr,[dr]:ur,[gr]:fr,[_r]:pr,[mr]:li};function sp(s,t){function e(){let I=!1;const j=new fe;let V=null;const $=new fe(0,0,0,0);return{setMask:function(it){V!==it&&!I&&(s.colorMask(it,it,it,it),V=it)},setLocked:function(it){I=it},setClear:function(it,st,Rt,Zt,ce){ce===!0&&(it*=Zt,st*=Zt,Rt*=Zt),j.set(it,st,Rt,Zt),$.equals(j)===!1&&(s.clearColor(it,st,Rt,Zt),$.copy(j))},reset:function(){I=!1,V=null,$.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,V=null,$=null,it=null;return{setReversed:function(st){if(j!==st){const Rt=t.get("EXT_clip_control");j?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);const Zt=it;it=null,this.setClear(Zt)}j=st},getReversed:function(){return j},setTest:function(st){st?ct(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(st){V!==st&&!I&&(s.depthMask(st),V=st)},setFunc:function(st){if(j&&(st=ip[st]),$!==st){switch(st){case ur:s.depthFunc(s.NEVER);break;case dr:s.depthFunc(s.ALWAYS);break;case fr:s.depthFunc(s.LESS);break;case li:s.depthFunc(s.LEQUAL);break;case pr:s.depthFunc(s.EQUAL);break;case mr:s.depthFunc(s.GEQUAL);break;case gr:s.depthFunc(s.GREATER);break;case _r:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=st}},setLocked:function(st){I=st},setClear:function(st){it!==st&&(j&&(st=1-st),s.clearDepth(st),it=st)},reset:function(){I=!1,V=null,$=null,it=null,j=!1}}}function i(){let I=!1,j=null,V=null,$=null,it=null,st=null,Rt=null,Zt=null,ce=null;return{setTest:function(Ft){I||(Ft?ct(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(Ft){j!==Ft&&!I&&(s.stencilMask(Ft),j=Ft)},setFunc:function(Ft,de,ke){(V!==Ft||$!==de||it!==ke)&&(s.stencilFunc(Ft,de,ke),V=Ft,$=de,it=ke)},setOp:function(Ft,de,ke){(st!==Ft||Rt!==de||Zt!==ke)&&(s.stencilOp(Ft,de,ke),st=Ft,Rt=de,Zt=ke)},setLocked:function(Ft){I=Ft},setClear:function(Ft){ce!==Ft&&(s.clearStencil(Ft),ce=Ft)},reset:function(){I=!1,j=null,V=null,$=null,it=null,st=null,Rt=null,Zt=null,ce=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,y=null,v=null,R=null,T=null,A=new Ct(0,0,0),C=0,S=!1,x=null,w=null,P=null,N=null,U=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=Y>=2);let et=null,lt={};const K=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),Dt=new fe().fromArray(K),q=new fe().fromArray(yt);function tt(I,j,V,$){const it=new Uint8Array(4),st=s.createTexture();s.bindTexture(I,st),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<V;Rt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(j+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return st}const pt={};pt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(li),Ht(!1),Vt(ya),ct(s.CULL_FACE),O(En);function ct(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function It(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Nt(I,j){return u[I]!==j?(s.bindFramebuffer(I,j),u[I]=j,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=j),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=j),!0):!1}function kt(I,j){let V=f,$=!1;if(I){V=d.get(j),V===void 0&&(V=[],d.set(j,V));const it=I.textures;if(V.length!==it.length||V[0]!==s.COLOR_ATTACHMENT0){for(let st=0,Rt=it.length;st<Rt;st++)V[st]=s.COLOR_ATTACHMENT0+st;V.length=it.length,$=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,$=!0);$&&s.drawBuffers(V)}function ie(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const Xt={[Un]:s.FUNC_ADD,[yl]:s.FUNC_SUBTRACT,[Sl]:s.FUNC_REVERSE_SUBTRACT};Xt[El]=s.MIN,Xt[Tl]=s.MAX;const ue={[bl]:s.ZERO,[wl]:s.ONE,[Al]:s.SRC_COLOR,[cr]:s.SRC_ALPHA,[Dl]:s.SRC_ALPHA_SATURATE,[Pl]:s.DST_COLOR,[Cl]:s.DST_ALPHA,[Rl]:s.ONE_MINUS_SRC_COLOR,[hr]:s.ONE_MINUS_SRC_ALPHA,[Il]:s.ONE_MINUS_DST_COLOR,[Ll]:s.ONE_MINUS_DST_ALPHA,[Nl]:s.CONSTANT_COLOR,[Ul]:s.ONE_MINUS_CONSTANT_COLOR,[Ol]:s.CONSTANT_ALPHA,[Fl]:s.ONE_MINUS_CONSTANT_ALPHA};function O(I,j,V,$,it,st,Rt,Zt,ce,Ft){if(I===En){_===!0&&(It(s.BLEND),_=!1);return}if(_===!1&&(ct(s.BLEND),_=!0),I!==Ml){if(I!==m||Ft!==S){if((p!==Un||v!==Un)&&(s.blendEquation(s.FUNC_ADD),p=Un,v=Un),Ft)switch(I){case zn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lr:s.blendFunc(s.ONE,s.ONE);break;case Sa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ea:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Sa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ea:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,y=null,R=null,T=null,A.set(0,0,0),C=0,m=I,S=Ft}return}it=it||j,st=st||V,Rt=Rt||$,(j!==p||it!==v)&&(s.blendEquationSeparate(Xt[j],Xt[it]),p=j,v=it),(V!==M||$!==y||st!==R||Rt!==T)&&(s.blendFuncSeparate(ue[V],ue[$],ue[st],ue[Rt]),M=V,y=$,R=st,T=Rt),(Zt.equals(A)===!1||ce!==C)&&(s.blendColor(Zt.r,Zt.g,Zt.b,ce),A.copy(Zt),C=ce),m=I,S=!1}function xe(I,j){I.side===Ce?It(s.CULL_FACE):ct(s.CULL_FACE);let V=I.side===be;j&&(V=!V),Ht(V),I.blending===zn&&I.transparent===!1?O(En):O(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const $=I.stencilWrite;o.setTest($),$&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(I){x!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),x=I)}function Vt(I){I!==xl?(ct(s.CULL_FACE),I!==w&&(I===ya?s.cullFace(s.BACK):I===vl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),w=I}function Lt(I){I!==P&&(B&&s.lineWidth(I),P=I)}function ee(I,j,V){I?(ct(s.POLYGON_OFFSET_FILL),(N!==j||U!==V)&&(s.polygonOffset(j,V),N=j,U=V)):It(s.POLYGON_OFFSET_FILL)}function At(I){I?ct(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function L(I){I===void 0&&(I=s.TEXTURE0+H-1),et!==I&&(s.activeTexture(I),et=I)}function E(I,j,V){V===void 0&&(et===null?V=s.TEXTURE0+H-1:V=et);let $=lt[V];$===void 0&&($={type:void 0,texture:void 0},lt[V]=$),($.type!==I||$.texture!==j)&&(et!==V&&(s.activeTexture(V),et=V),s.bindTexture(I,j||pt[I]),$.type=I,$.texture=j)}function G(){const I=lt[et];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(I){Dt.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Dt.copy(I))}function rt(I){q.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function _t(I,j){let V=l.get(j);V===void 0&&(V=new WeakMap,l.set(j,V));let $=V.get(I);$===void 0&&($=s.getUniformBlockIndex(j,I.name),V.set(I,$))}function gt(I,j){const $=l.get(j).get(I);c.get(j)!==$&&(s.uniformBlockBinding(j,$,I.__bindingPointIndex),c.set(j,$))}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},et=null,lt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,y=null,v=null,R=null,T=null,A=new Ct(0,0,0),C=0,S=!1,x=null,w=null,P=null,N=null,U=null,Dt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:It,bindFramebuffer:Nt,drawBuffers:kt,useProgram:ie,setBlending:O,setMaterial:xe,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Lt,setPolygonOffset:ee,setScissorTest:At,activeTexture:L,bindTexture:E,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:vt,texImage3D:ut,updateUBOMapping:_t,uniformBlockBinding:gt,texStorage2D:qt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:Mt,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:ht,viewport:rt,reset:bt}}function xo(s,t,e,n){const i=rp(n);switch(e){case ko:return s*t;case zo:return s*t;case Go:return s*t*2;case Ho:return s*t/i.components*i.byteLength;case ea:return s*t/i.components*i.byteLength;case Vo:return s*t*2/i.components*i.byteLength;case na:return s*t*2/i.components*i.byteLength;case Bo:return s*t*3/i.components*i.byteLength;case We:return s*t*4/i.components*i.byteLength;case ia:return s*t*4/i.components*i.byteLength;case ds:case fs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ps:case ms:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sr:case Tr:return Math.max(s,16)*Math.max(t,8)/4;case yr:case Er:return Math.max(s,8)*Math.max(t,8)/2;case br:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Dr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Or:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case kr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Br:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case zr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Gr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case gs:case Hr:case Vr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Wo:case Wr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xr:case Yr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rp(s){switch(s){case un:case Uo:return{byteLength:1,components:1};case Ii:case Oo:case Di:return{byteLength:2,components:1};case Qr:case ta:return{byteLength:2,components:4};case Gn:case jr:case ln:return{byteLength:4,components:1};case Fo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ap(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):vs("canvas")}function _(L,E,G){let J=1;const Q=At(L);if((Q.width>G||Q.height>G)&&(J=G/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(J*Q.width),Mt=Math.floor(J*Q.height);u===void 0&&(u=g(Z,Mt));const ft=E?g(Z,Mt):u;return ft.width=Z,ft.height=Mt,ft.getContext("2d").drawImage(L,0,0,Z,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Mt+")."),ft}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(L,E,G,J,Q=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=E;if(E===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),E===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),E===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),E===s.RGBA){const Mt=Q?Es:Kt.getTransfer(J);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=Mt===ne?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(L,E){let G;return L?E===null||E===Gn||E===ui?G=s.DEPTH24_STENCIL8:E===ln?G=s.DEPTH32F_STENCIL8:E===Ii&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gn||E===ui?G=s.DEPTH_COMPONENT24:E===ln?G=s.DEPTH_COMPONENT32F:E===Ii&&(G=s.DEPTH_COMPONENT16),G}function R(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xe&&L.minFilter!==$e?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function T(L){const E=L.target;E.removeEventListener("dispose",T),C(E),E.isVideoTexture&&h.delete(E)}function A(L){const E=L.target;E.removeEventListener("dispose",A),x(E)}function C(L){const E=n.get(L);if(E.__webglInit===void 0)return;const G=L.source,J=d.get(G);if(J){const Q=J[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(L),Object.keys(J).length===0&&d.delete(G)}n.remove(L)}function S(L){const E=n.get(L);s.deleteTexture(E.__webglTexture);const G=L.source,J=d.get(G);delete J[E.__cacheKey],a.memory.textures--}function x(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let Q=0;Q<E.__webglFramebuffer[J].length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[J][Q]);else s.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)s.deleteFramebuffer(E.__webglFramebuffer[J]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=L.textures;for(let J=0,Q=G.length;J<Q;J++){const Z=n.get(G[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(L)}let w=0;function P(){w=0}function N(){const L=w;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),w+=1,L}function U(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function H(L,E){const G=n.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,L,E);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function B(L,E){const G=n.get(L);if(L.version>0&&G.__version!==L.version){q(G,L,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function Y(L,E){const G=n.get(L);if(L.version>0&&G.__version!==L.version){q(G,L,E);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function z(L,E){const G=n.get(L);if(L.version>0&&G.__version!==L.version){tt(G,L,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}const et={[Pi]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[Mr]:s.MIRRORED_REPEAT},lt={[Xe]:s.NEAREST,[Yl]:s.NEAREST_MIPMAP_NEAREST,[zi]:s.NEAREST_MIPMAP_LINEAR,[$e]:s.LINEAR,[ws]:s.LINEAR_MIPMAP_NEAREST,[kn]:s.LINEAR_MIPMAP_LINEAR},K={[$l]:s.NEVER,[nc]:s.ALWAYS,[Jl]:s.LESS,[Yo]:s.LEQUAL,[jl]:s.EQUAL,[ec]:s.GEQUAL,[Ql]:s.GREATER,[tc]:s.NOTEQUAL};function yt(L,E){if(E.type===ln&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===$e||E.magFilter===ws||E.magFilter===zi||E.magFilter===kn||E.minFilter===$e||E.minFilter===ws||E.minFilter===zi||E.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,et[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,et[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,et[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,lt[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,lt[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xe||E.minFilter!==zi&&E.minFilter!==kn||E.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(L,E){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));const J=E.source;let Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));const Z=U(E);if(Z!==L.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[Z].usedTimes++;const Mt=Q[L.__cacheKey];Mt!==void 0&&(Q[L.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(E)),L.__cacheKey=Z,L.__webglTexture=Q[Z].texture}return G}function q(L,E,G){let J=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=s.TEXTURE_3D);const Q=Dt(L,E),Z=E.source;e.bindTexture(J,L.__webglTexture,s.TEXTURE0+G);const Mt=n.get(Z);if(Z.version!==Mt.__version||Q===!0){e.activeTexture(s.TEXTURE0+G);const ft=Kt.getPrimaries(Kt.workingColorSpace),xt=E.colorSpace===Sn?null:Kt.getPrimaries(E.colorSpace),qt=E.colorSpace===Sn||ft===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=_(E.image,!1,i.maxTextureSize);nt=ee(E,nt);const vt=r.convert(E.format,E.colorSpace),ut=r.convert(E.type);let ht=y(E.internalFormat,vt,ut,E.colorSpace,E.isVideoTexture);yt(J,E);let rt;const _t=E.mipmaps,gt=E.isVideoTexture!==!0,bt=Mt.__version===void 0||Q===!0,I=Z.dataReady,j=R(E,nt);if(E.isDepthTexture)ht=v(E.format===di,E.type),bt&&(gt?e.texStorage2D(s.TEXTURE_2D,1,ht,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,ht,nt.width,nt.height,0,vt,ut,null));else if(E.isDataTexture)if(_t.length>0){gt&&bt&&e.texStorage2D(s.TEXTURE_2D,j,ht,_t[0].width,_t[0].height);for(let V=0,$=_t.length;V<$;V++)rt=_t[V],gt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,rt.width,rt.height,vt,ut,rt.data):e.texImage2D(s.TEXTURE_2D,V,ht,rt.width,rt.height,0,vt,ut,rt.data);E.generateMipmaps=!1}else gt?(bt&&e.texStorage2D(s.TEXTURE_2D,j,ht,nt.width,nt.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,vt,ut,nt.data)):e.texImage2D(s.TEXTURE_2D,0,ht,nt.width,nt.height,0,vt,ut,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,j,ht,_t[0].width,_t[0].height,nt.depth);for(let V=0,$=_t.length;V<$;V++)if(rt=_t[V],E.format!==We)if(vt!==null)if(gt){if(I)if(E.layerUpdates.size>0){const it=xo(rt.width,rt.height,E.format,E.type);for(const st of E.layerUpdates){const Rt=rt.data.subarray(st*it/rt.data.BYTES_PER_ELEMENT,(st+1)*it/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,st,rt.width,rt.height,1,vt,Rt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,rt.width,rt.height,nt.depth,vt,rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,ht,rt.width,rt.height,nt.depth,0,rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,rt.width,rt.height,nt.depth,vt,ut,rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,ht,rt.width,rt.height,nt.depth,0,vt,ut,rt.data)}else{gt&&bt&&e.texStorage2D(s.TEXTURE_2D,j,ht,_t[0].width,_t[0].height);for(let V=0,$=_t.length;V<$;V++)rt=_t[V],E.format!==We?vt!==null?gt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,rt.width,rt.height,vt,rt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,ht,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,rt.width,rt.height,vt,ut,rt.data):e.texImage2D(s.TEXTURE_2D,V,ht,rt.width,rt.height,0,vt,ut,rt.data)}else if(E.isDataArrayTexture)if(gt){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,j,ht,nt.width,nt.height,nt.depth),I)if(E.layerUpdates.size>0){const V=xo(nt.width,nt.height,E.format,E.type);for(const $ of E.layerUpdates){const it=nt.data.subarray($*V/nt.data.BYTES_PER_ELEMENT,($+1)*V/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,nt.width,nt.height,1,vt,ut,it)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,ut,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,nt.width,nt.height,nt.depth,0,vt,ut,nt.data);else if(E.isData3DTexture)gt?(bt&&e.texStorage3D(s.TEXTURE_3D,j,ht,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,ut,nt.data)):e.texImage3D(s.TEXTURE_3D,0,ht,nt.width,nt.height,nt.depth,0,vt,ut,nt.data);else if(E.isFramebufferTexture){if(bt)if(gt)e.texStorage2D(s.TEXTURE_2D,j,ht,nt.width,nt.height);else{let V=nt.width,$=nt.height;for(let it=0;it<j;it++)e.texImage2D(s.TEXTURE_2D,it,ht,V,$,0,vt,ut,null),V>>=1,$>>=1}}else if(_t.length>0){if(gt&&bt){const V=At(_t[0]);e.texStorage2D(s.TEXTURE_2D,j,ht,V.width,V.height)}for(let V=0,$=_t.length;V<$;V++)rt=_t[V],gt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,vt,ut,rt):e.texImage2D(s.TEXTURE_2D,V,ht,vt,ut,rt);E.generateMipmaps=!1}else if(gt){if(bt){const V=At(nt);e.texStorage2D(s.TEXTURE_2D,j,ht,V.width,V.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,ut,nt)}else e.texImage2D(s.TEXTURE_2D,0,ht,vt,ut,nt);m(E)&&p(J),Mt.__version=Z.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function tt(L,E,G){if(E.image.length!==6)return;const J=Dt(L,E),Q=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);const Z=n.get(Q);if(Q.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+G);const Mt=Kt.getPrimaries(Kt.workingColorSpace),ft=E.colorSpace===Sn?null:Kt.getPrimaries(E.colorSpace),xt=E.colorSpace===Sn||Mt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const qt=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,vt=[];for(let $=0;$<6;$++)!qt&&!nt?vt[$]=_(E.image[$],!0,i.maxCubemapSize):vt[$]=nt?E.image[$].image:E.image[$],vt[$]=ee(E,vt[$]);const ut=vt[0],ht=r.convert(E.format,E.colorSpace),rt=r.convert(E.type),_t=y(E.internalFormat,ht,rt,E.colorSpace),gt=E.isVideoTexture!==!0,bt=Z.__version===void 0||J===!0,I=Q.dataReady;let j=R(E,ut);yt(s.TEXTURE_CUBE_MAP,E);let V;if(qt){gt&&bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,j,_t,ut.width,ut.height);for(let $=0;$<6;$++){V=vt[$].mipmaps;for(let it=0;it<V.length;it++){const st=V[it];E.format!==We?ht!==null?gt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it,0,0,st.width,st.height,ht,st.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it,_t,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it,0,0,st.width,st.height,ht,rt,st.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it,_t,st.width,st.height,0,ht,rt,st.data)}}}else{if(V=E.mipmaps,gt&&bt){V.length>0&&j++;const $=At(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,j,_t,$.width,$.height)}for(let $=0;$<6;$++)if(nt){gt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,vt[$].width,vt[$].height,ht,rt,vt[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_t,vt[$].width,vt[$].height,0,ht,rt,vt[$].data);for(let it=0;it<V.length;it++){const Rt=V[it].image[$].image;gt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it+1,0,0,Rt.width,Rt.height,ht,rt,Rt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it+1,_t,Rt.width,Rt.height,0,ht,rt,Rt.data)}}else{gt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ht,rt,vt[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,_t,ht,rt,vt[$]);for(let it=0;it<V.length;it++){const st=V[it];gt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it+1,0,0,ht,rt,st.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,it+1,_t,ht,rt,st.image[$])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),Z.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function pt(L,E,G,J,Q,Z){const Mt=r.convert(G.format,G.colorSpace),ft=r.convert(G.type),xt=y(G.internalFormat,Mt,ft,G.colorSpace),qt=n.get(E),nt=n.get(G);if(nt.__renderTarget=E,!qt.__hasExternalTextures){const vt=Math.max(1,E.width>>Z),ut=Math.max(1,E.height>>Z);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,xt,vt,ut,E.depth,0,Mt,ft,null):e.texImage2D(Q,Z,xt,vt,ut,0,Mt,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),Vt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Q,nt.__webglTexture,0,Ht(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Q,nt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(L,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){const J=E.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=v(E.stencilBuffer,Q),Mt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=Ht(E);Vt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,Z,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,L)}else{const J=E.textures;for(let Q=0;Q<J.length;Q++){const Z=J[Q],Mt=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),xt=y(Z.internalFormat,Mt,ft,Z.colorSpace),qt=Ht(E);G&&Vt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,xt,E.width,E.height):Vt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,xt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,xt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const Q=J.__webglTexture,Z=Ht(E);if(E.depthTexture.format===ai)Vt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(E.depthTexture.format===di)Vt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Nt(L){const E=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=J}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");It(E.__webglFramebuffer,L)}else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=s.createRenderbuffer(),ct(E.__webglDepthbuffer[J],L,!1);else{const Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ct(E.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(L,E,G){const J=n.get(L);E!==void 0&&pt(J.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Nt(L)}function ie(L){const E=L.texture,G=n.get(L),J=n.get(E);L.addEventListener("dispose",A);const Q=L.textures,Z=L.isWebGLCubeRenderTarget===!0,Mt=Q.length>1;if(Mt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=E.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let xt=0;xt<E.mipmaps.length;xt++)G.__webglFramebuffer[ft][xt]=s.createFramebuffer()}else G.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)G.__webglFramebuffer[ft]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let ft=0,xt=Q.length;ft<xt;ft++){const qt=n.get(Q[ft]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Vt(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<Q.length;ft++){const xt=Q[ft];G.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);const qt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),vt=y(xt.internalFormat,qt,nt,xt.colorSpace,L.isXRRenderTarget===!0),ut=Ht(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,vt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),yt(s.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)pt(G.__webglFramebuffer[ft][xt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else pt(G.__webglFramebuffer[ft],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ft=0,xt=Q.length;ft<xt;ft++){const qt=Q[ft],nt=n.get(qt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),yt(s.TEXTURE_2D,qt),pt(G.__webglFramebuffer,L,qt,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),m(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),yt(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)pt(G.__webglFramebuffer[xt],L,E,s.COLOR_ATTACHMENT0,ft,xt);else pt(G.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,ft,0);m(E)&&p(ft),e.unbindTexture()}L.depthBuffer&&Nt(L)}function Xt(L){const E=L.textures;for(let G=0,J=E.length;G<J;G++){const Q=E[G];if(m(Q)){const Z=M(L),Mt=n.get(Q).__webglTexture;e.bindTexture(Z,Mt),p(Z),e.unbindTexture()}}}const ue=[],O=[];function xe(L){if(L.samples>0){if(Vt(L)===!1){const E=L.textures,G=L.width,J=L.height;let Q=s.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(L),ft=E.length>1;if(ft)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const qt=n.get(E[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,G,J,0,0,G,J,Q,s.NEAREST),c===!0&&(ue.length=0,O.length=0,ue.push(s.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ue.push(Z),O.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);const qt=n.get(E[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ht(L){return Math.min(i.maxSamples,L.samples)}function Vt(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Lt(L){const E=a.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function ee(L,E){const G=L.colorSpace,J=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==mi&&G!==Sn&&(Kt.getTransfer(G)===ne?(J!==We||Q!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function At(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=kt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Vt}function op(s,t){function e(n,i=Sn){let r;const a=Kt.getTransfer(i);if(n===un)return s.UNSIGNED_BYTE;if(n===Qr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fo)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Uo)return s.BYTE;if(n===Oo)return s.SHORT;if(n===Ii)return s.UNSIGNED_SHORT;if(n===jr)return s.INT;if(n===Gn)return s.UNSIGNED_INT;if(n===ln)return s.FLOAT;if(n===Di)return s.HALF_FLOAT;if(n===ko)return s.ALPHA;if(n===Bo)return s.RGB;if(n===We)return s.RGBA;if(n===zo)return s.LUMINANCE;if(n===Go)return s.LUMINANCE_ALPHA;if(n===ai)return s.DEPTH_COMPONENT;if(n===di)return s.DEPTH_STENCIL;if(n===Ho)return s.RED;if(n===ea)return s.RED_INTEGER;if(n===Vo)return s.RG;if(n===na)return s.RG_INTEGER;if(n===ia)return s.RGBA_INTEGER;if(n===ds||n===fs||n===ps||n===ms)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ms)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yr||n===Sr||n===Er||n===Tr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Er)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===br||n===wr||n===Ar)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===br||n===wr)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ar)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rr||n===Cr||n===Lr||n===Pr||n===Ir||n===Dr||n===Nr||n===Ur||n===Or||n===Fr||n===kr||n===Br||n===zr||n===Gr)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ir)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ur)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Or)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Br)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gr)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gs||n===Hr||n===Vr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gs)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Wr||n===Xr||n===Yr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ui?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class lp extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qt extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cp={type:"move"};class er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const hp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,up=`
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

}`;class dp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new we,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new je({vertexShader:hp,fragmentShader:up,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ot(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fp extends gi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=new dp,m=e.getContextAttributes();let p=null,M=null;const y=[],v=[],R=new Pt;let T=null;const A=new Fe;A.viewport=new fe;const C=new Fe;C.viewport=new fe;const S=[A,C],x=new lp;let w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=y[q];return tt===void 0&&(tt=new er,y[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=y[q];return tt===void 0&&(tt=new er,y[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=y[q];return tt===void 0&&(tt=new er,y[q]=tt),tt.getHandSpace()};function N(q){const tt=v.indexOf(q.inputSource);if(tt===-1)return;const pt=y[tt];pt!==void 0&&(pt.update(q.inputSource,q.frame,l||a),pt.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let q=0;q<y.length;q++){const tt=v[q];tt!==null&&(v[q]=null,y[q].disconnect(tt))}w=null,P=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Hn(f.framebufferWidth,f.framebufferHeight,{format:We,type:un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,pt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?di:ai,pt=m.stencil?ui:Gn);const It={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(It),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Hn(d.textureWidth,d.textureHeight,{format:We,type:un,depthTexture:new rl(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Dt.setContext(i),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(q){for(let tt=0;tt<q.removed.length;tt++){const pt=q.removed[tt],ct=v.indexOf(pt);ct>=0&&(v[ct]=null,y[ct].disconnect(pt))}for(let tt=0;tt<q.added.length;tt++){const pt=q.added[tt];let ct=v.indexOf(pt);if(ct===-1){for(let Nt=0;Nt<y.length;Nt++)if(Nt>=v.length){v.push(pt),ct=Nt;break}else if(v[Nt]===null){v[Nt]=pt,ct=Nt;break}if(ct===-1)break}const It=y[ct];It&&It.connect(pt)}}const B=new D,Y=new D;function z(q,tt,pt){B.setFromMatrixPosition(tt.matrixWorld),Y.setFromMatrixPosition(pt.matrixWorld);const ct=B.distanceTo(Y),It=tt.projectionMatrix.elements,Nt=pt.projectionMatrix.elements,kt=It[14]/(It[10]-1),ie=It[14]/(It[10]+1),Xt=(It[9]+1)/It[5],ue=(It[9]-1)/It[5],O=(It[8]-1)/It[0],xe=(Nt[8]+1)/Nt[0],Ht=kt*O,Vt=kt*xe,Lt=ct/(-O+xe),ee=Lt*-O;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ee),q.translateZ(Lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),It[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const At=kt+Lt,L=ie+Lt,E=Ht-ee,G=Vt+(ct-ee),J=Xt*ie/L*At,Q=ue*ie/L*At;q.projectionMatrix.makePerspective(E,G,J,Q,At,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function et(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let tt=q.near,pt=q.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),x.near=C.near=A.near=tt,x.far=C.far=A.far=pt,(w!==x.near||P!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,P=x.far),A.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,x.layers.mask=A.layers.mask|C.layers.mask;const ct=q.parent,It=x.cameras;et(x,ct);for(let Nt=0;Nt<It.length;Nt++)et(It[Nt],ct);It.length===2?z(x,A,C):x.projectionMatrix.copy(A.projectionMatrix),lt(q,x,ct)};function lt(q,tt,pt){pt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(pt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=qr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let K=null;function yt(q,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){const pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ct=!1;pt.length!==x.cameras.length&&(x.cameras.length=0,ct=!0);for(let Nt=0;Nt<pt.length;Nt++){const kt=pt[Nt];let ie=null;if(f!==null)ie=f.getViewport(kt);else{const ue=u.getViewSubImage(d,kt);ie=ue.viewport,Nt===0&&(t.setRenderTargetTextures(M,ue.colorTexture,d.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(M))}let Xt=S[Nt];Xt===void 0&&(Xt=new Fe,Xt.layers.enable(Nt),Xt.viewport=new fe,S[Nt]=Xt),Xt.matrix.fromArray(kt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(kt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ie.x,ie.y,ie.width,ie.height),Nt===0&&(x.matrix.copy(Xt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ct===!0&&x.cameras.push(Xt)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){const Nt=u.getDepthInformation(pt[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,i.renderState)}}for(let pt=0;pt<y.length;pt++){const ct=v[pt],It=y[pt];ct!==null&&It!==void 0&&It.update(ct,tt,l||a)}K&&K(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const Dt=new il;Dt.setAnimationLoop(yt),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const In=new Je,pp=new le;function mp(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,tl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,In.copy(v),In.x*=-1,In.y*=-1,In.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(In.y*=-1,In.z*=-1),m.envMapRotation.value.setFromMatrix4(pp.makeRotationFromEuler(In)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gp(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const v=y.program;n.uniformBlockBinding(M,v)}function l(M,y){let v=i[M.id];v===void 0&&(g(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));const R=y.program;n.updateUBOMapping(M,R);const T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const y=u();M.__bindingPointIndex=y;const v=s.createBuffer(),R=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=i[M.id],v=M.uniforms,R=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){const C=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,x=C.length;S<x;S++){const w=C[S];if(f(w,T,S,R)===!0){const P=w.__offset,N=Array.isArray(w.value)?w.value:[w.value];let U=0;for(let H=0;H<N.length;H++){const B=N[H],Y=_(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,P+U,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,y,v,R){const T=M.value,A=y+"_"+v;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const C=R[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(M){const y=M.uniforms;let v=0;const R=16;for(let A=0,C=y.length;A<C;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,w=S.length;x<w;x++){const P=S[x],N=Array.isArray(P.value)?P.value:[P.value];for(let U=0,H=N.length;U<H;U++){const B=N[U],Y=_(B),z=v%R,et=z%Y.boundary,lt=z+et;v+=et,lt!==0&&R-lt<Y.storage&&(v+=R-lt),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Y.storage}}}const T=v%R;return T>0&&(v+=R-T),M.__size=v,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class _p{constructor(t={}){const{canvas:e=sc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Tn,this.toneMappingExposure=1;const v=this;let R=!1,T=0,A=0,C=null,S=-1,x=null;const w=new fe,P=new fe;let N=null;const U=new Ct(0);let H=0,B=e.width,Y=e.height,z=1,et=null,lt=null;const K=new fe(0,0,B,Y),yt=new fe(0,0,B,Y);let Dt=!1;const q=new aa;let tt=!1,pt=!1;const ct=new le,It=new le,Nt=new D,kt=new fe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function ue(){return C===null?z:1}let O=n;function xe(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jr}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",st,!1),O===null){const F="webgl2";if(O=xe(F,b),O===null)throw xe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ht,Vt,Lt,ee,At,L,E,G,J,Q,Z,Mt,ft,xt,qt,nt,vt,ut,ht,rt,_t,gt,bt,I;function j(){Ht=new yd(O),Ht.init(),gt=new op(O,Ht),Vt=new md(O,Ht,t,gt),Lt=new sp(O,Ht),Vt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),ee=new Td(O),At=new Vf,L=new ap(O,Ht,Lt,At,Vt,gt,ee),E=new _d(v),G=new Md(v),J=new Pc(O),bt=new fd(O,J),Q=new Sd(O,J,ee,bt),Z=new wd(O,Q,J,ee),ht=new bd(O,Vt,L),nt=new gd(At),Mt=new Hf(v,E,G,Ht,Vt,bt,nt),ft=new mp(v,At),xt=new Xf,qt=new Jf(Ht),ut=new dd(v,E,G,Lt,Z,f,c),vt=new np(v,Z,Vt),I=new gp(O,ee,Vt,Lt),rt=new pd(O,Ht,ee),_t=new Ed(O,Ht,ee),ee.programs=Mt.programs,v.capabilities=Vt,v.extensions=Ht,v.properties=At,v.renderLists=xt,v.shadowMap=vt,v.state=Lt,v.info=ee}j();const V=new fp(v,O);this.xr=V,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=Ht.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ht.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(B,Y,!1))},this.getSize=function(b){return b.set(B,Y)},this.setSize=function(b,F,W=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,Y=F,e.width=Math.floor(b*z),e.height=Math.floor(F*z),W===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(B*z,Y*z).floor()},this.setDrawingBufferSize=function(b,F,W){B=b,Y=F,z=W,e.width=Math.floor(b*W),e.height=Math.floor(F*W),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(w)},this.getViewport=function(b){return b.copy(K)},this.setViewport=function(b,F,W,X){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,F,W,X),Lt.viewport(w.copy(K).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(yt)},this.setScissor=function(b,F,W,X){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,F,W,X),Lt.scissor(P.copy(yt).multiplyScalar(z).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(b){Lt.setScissorTest(Dt=b)},this.setOpaqueSort=function(b){et=b},this.setTransparentSort=function(b){lt=b},this.getClearColor=function(b){return b.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(b=!0,F=!0,W=!0){let X=0;if(b){let k=!1;if(C!==null){const at=C.texture.format;k=at===ia||at===na||at===ea}if(k){const at=C.texture.type,mt=at===un||at===Gn||at===Ii||at===ui||at===Qr||at===ta,St=ut.getClearColor(),Et=ut.getClearAlpha(),Ut=St.r,Bt=St.g,Tt=St.b;mt?(g[0]=Ut,g[1]=Bt,g[2]=Tt,g[3]=Et,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Ut,_[1]=Bt,_[2]=Tt,_[3]=Et,O.clearBufferiv(O.COLOR,0,_))}else X|=O.COLOR_BUFFER_BIT}F&&(X|=O.DEPTH_BUFFER_BIT),W&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",st,!1),xt.dispose(),qt.dispose(),At.dispose(),E.dispose(),G.dispose(),Z.dispose(),bt.dispose(),I.dispose(),Mt.dispose(),V.dispose(),V.removeEventListener("sessionstart",fa),V.removeEventListener("sessionend",pa),wn.stop()};function $(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const b=ee.autoReset,F=vt.enabled,W=vt.autoUpdate,X=vt.needsUpdate,k=vt.type;j(),ee.autoReset=b,vt.enabled=F,vt.autoUpdate=W,vt.needsUpdate=X,vt.type=k}function st(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Rt(b){const F=b.target;F.removeEventListener("dispose",Rt),Zt(F)}function Zt(b){ce(b),At.remove(b)}function ce(b){const F=At.get(b).programs;F!==void 0&&(F.forEach(function(W){Mt.releaseProgram(W)}),b.isShaderMaterial&&Mt.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,W,X,k,at){F===null&&(F=ie);const mt=k.isMesh&&k.matrixWorld.determinant()<0,St=ml(b,F,W,X,k);Lt.setMaterial(X,mt);let Et=W.index,Ut=1;if(X.wireframe===!0){if(Et=Q.getWireframeAttribute(W),Et===void 0)return;Ut=2}const Bt=W.drawRange,Tt=W.attributes.position;let $t=Bt.start*Ut,se=(Bt.start+Bt.count)*Ut;at!==null&&($t=Math.max($t,at.start*Ut),se=Math.min(se,(at.start+at.count)*Ut)),Et!==null?($t=Math.max($t,0),se=Math.min(se,Et.count)):Tt!=null&&($t=Math.max($t,0),se=Math.min(se,Tt.count));const ae=se-$t;if(ae<0||ae===1/0)return;bt.setup(k,X,St,W,Et);let Ae,Jt=rt;if(Et!==null&&(Ae=J.get(Et),Jt=_t,Jt.setIndex(Ae)),k.isMesh)X.wireframe===!0?(Lt.setLineWidth(X.wireframeLinewidth*ue()),Jt.setMode(O.LINES)):Jt.setMode(O.TRIANGLES);else if(k.isLine){let wt=X.linewidth;wt===void 0&&(wt=1),Lt.setLineWidth(wt*ue()),k.isLineSegments?Jt.setMode(O.LINES):k.isLineLoop?Jt.setMode(O.LINE_LOOP):Jt.setMode(O.LINE_STRIP)}else k.isPoints?Jt.setMode(O.POINTS):k.isSprite&&Jt.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Jt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Jt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const wt=k._multiDrawStarts,Qe=k._multiDrawCounts,jt=k._multiDrawCount,Be=Et?J.get(Et).bytesPerElement:1,Wn=At.get(X).currentProgram.getUniforms();for(let Le=0;Le<jt;Le++)Wn.setValue(O,"_gl_DrawID",Le),Jt.render(wt[Le]/Be,Qe[Le])}else if(k.isInstancedMesh)Jt.renderInstances($t,ae,k.count);else if(W.isInstancedBufferGeometry){const wt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Qe=Math.min(W.instanceCount,wt);Jt.renderInstances($t,ae,Qe)}else Jt.render($t,ae)};function Ft(b,F,W){b.transparent===!0&&b.side===Ce&&b.forceSinglePass===!1?(b.side=be,b.needsUpdate=!0,Bi(b,F,W),b.side=bn,b.needsUpdate=!0,Bi(b,F,W),b.side=Ce):Bi(b,F,W)}this.compile=function(b,F,W=null){W===null&&(W=b),p=qt.get(W),p.init(F),y.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==W&&b.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const at=k.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){const St=at[mt];Ft(St,W,k),X.add(St)}else Ft(at,W,k),X.add(at)}),y.pop(),p=null,X},this.compileAsync=function(b,F,W=null){const X=this.compile(b,F,W);return new Promise(k=>{function at(){if(X.forEach(function(mt){At.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){k(b);return}setTimeout(at,10)}Ht.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let de=null;function ke(b){de&&de(b)}function fa(){wn.stop()}function pa(){wn.start()}const wn=new il;wn.setAnimationLoop(ke),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(b){de=b,V.setAnimationLoop(b),b===null?wn.stop():wn.start()},V.addEventListener("sessionstart",fa),V.addEventListener("sessionend",pa),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(F),F=V.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,C),p=qt.get(b,y.length),p.init(F),y.push(p),It.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(It),pt=this.localClippingEnabled,tt=nt.init(this.clippingPlanes,pt),m=xt.get(b,M.length),m.init(),M.push(m),V.enabled===!0&&V.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&bs(at,F,-1/0,v.sortObjects)}bs(b,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(et,lt),Xt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Xt&&ut.addToRenderList(m,b),this.info.render.frame++,tt===!0&&nt.beginShadows();const W=p.state.shadowsArray;vt.render(W,b,F),tt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(p.setupLights(),F.isArrayCamera){const at=F.cameras;if(k.length>0)for(let mt=0,St=at.length;mt<St;mt++){const Et=at[mt];ga(X,k,b,Et)}Xt&&ut.render(b);for(let mt=0,St=at.length;mt<St;mt++){const Et=at[mt];ma(m,b,Et,Et.viewport)}}else k.length>0&&ga(X,k,b,F),Xt&&ut.render(b),ma(m,b,F);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(v,b,F),bt.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],tt===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function bs(b,F,W,X){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){X&&kt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(It);const mt=Z.update(b),St=b.material;St.visible&&m.push(b,mt,St,W,kt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){const mt=Z.update(b),St=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),kt.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),kt.copy(mt.boundingSphere.center)),kt.applyMatrix4(b.matrixWorld).applyMatrix4(It)),Array.isArray(St)){const Et=mt.groups;for(let Ut=0,Bt=Et.length;Ut<Bt;Ut++){const Tt=Et[Ut],$t=St[Tt.materialIndex];$t&&$t.visible&&m.push(b,mt,$t,W,kt.z,Tt)}}else St.visible&&m.push(b,mt,St,W,kt.z,null)}}const at=b.children;for(let mt=0,St=at.length;mt<St;mt++)bs(at[mt],F,W,X)}function ma(b,F,W,X){const k=b.opaque,at=b.transmissive,mt=b.transparent;p.setupLightsView(W),tt===!0&&nt.setGlobalState(v.clippingPlanes,W),X&&Lt.viewport(w.copy(X)),k.length>0&&ki(k,F,W),at.length>0&&ki(at,F,W),mt.length>0&&ki(mt,F,W),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ga(b,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Hn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Di:un,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const at=p.state.transmissionRenderTarget[X.id],mt=X.viewport||w;at.setSize(mt.z,mt.w);const St=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(U),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),Xt&&ut.render(W);const Et=v.toneMapping;v.toneMapping=Tn;const Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),tt===!0&&nt.setGlobalState(v.clippingPlanes,X),ki(b,W,X),L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Tt=0,$t=F.length;Tt<$t;Tt++){const se=F[Tt],ae=se.object,Ae=se.geometry,Jt=se.material,wt=se.group;if(Jt.side===Ce&&ae.layers.test(X.layers)){const Qe=Jt.side;Jt.side=be,Jt.needsUpdate=!0,_a(ae,W,X,Ae,Jt,wt),Jt.side=Qe,Jt.needsUpdate=!0,Bt=!0}}Bt===!0&&(L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at))}v.setRenderTarget(St),v.setClearColor(U,H),Ut!==void 0&&(X.viewport=Ut),v.toneMapping=Et}function ki(b,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let k=0,at=b.length;k<at;k++){const mt=b[k],St=mt.object,Et=mt.geometry,Ut=X===null?mt.material:X,Bt=mt.group;St.layers.test(W.layers)&&_a(St,F,W,Et,Ut,Bt)}}function _a(b,F,W,X,k,at){b.onBeforeRender(v,F,W,X,k,at),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(v,F,W,X,b,at),k.transparent===!0&&k.side===Ce&&k.forceSinglePass===!1?(k.side=be,k.needsUpdate=!0,v.renderBufferDirect(W,F,X,k,b,at),k.side=bn,k.needsUpdate=!0,v.renderBufferDirect(W,F,X,k,b,at),k.side=Ce):v.renderBufferDirect(W,F,X,k,b,at),b.onAfterRender(v,F,W,X,k,at)}function Bi(b,F,W){F.isScene!==!0&&(F=ie);const X=At.get(b),k=p.state.lights,at=p.state.shadowsArray,mt=k.state.version,St=Mt.getParameters(b,k.state,at,F,W),Et=Mt.getProgramCacheKey(St);let Ut=X.programs;X.environment=b.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(b.isMeshStandardMaterial?G:E).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Rt),Ut=new Map,X.programs=Ut);let Bt=Ut.get(Et);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===mt)return va(b,St),Bt}else St.uniforms=Mt.getUniforms(b),b.onBeforeCompile(St,v),Bt=Mt.acquireProgram(St,Et),Ut.set(Et,Bt),X.uniforms=St.uniforms;const Tt=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Tt.clippingPlanes=nt.uniform),va(b,St),X.needsLights=_l(b),X.lightsStateVersion=mt,X.needsLights&&(Tt.ambientLightColor.value=k.state.ambient,Tt.lightProbe.value=k.state.probe,Tt.directionalLights.value=k.state.directional,Tt.directionalLightShadows.value=k.state.directionalShadow,Tt.spotLights.value=k.state.spot,Tt.spotLightShadows.value=k.state.spotShadow,Tt.rectAreaLights.value=k.state.rectArea,Tt.ltc_1.value=k.state.rectAreaLTC1,Tt.ltc_2.value=k.state.rectAreaLTC2,Tt.pointLights.value=k.state.point,Tt.pointLightShadows.value=k.state.pointShadow,Tt.hemisphereLights.value=k.state.hemi,Tt.directionalShadowMap.value=k.state.directionalShadowMap,Tt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Tt.spotShadowMap.value=k.state.spotShadowMap,Tt.spotLightMatrix.value=k.state.spotLightMatrix,Tt.spotLightMap.value=k.state.spotLightMap,Tt.pointShadowMap.value=k.state.pointShadowMap,Tt.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function xa(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=_s.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function va(b,F){const W=At.get(b);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function ml(b,F,W,X,k){F.isScene!==!0&&(F=ie),L.resetTextureUnits();const at=F.fog,mt=X.isMeshStandardMaterial?F.environment:null,St=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:mi,Et=(X.isMeshStandardMaterial?G:E).get(X.envMap||mt),Ut=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!W.morphAttributes.position,$t=!!W.morphAttributes.normal,se=!!W.morphAttributes.color;let ae=Tn;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ae=v.toneMapping);const Ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Jt=Ae!==void 0?Ae.length:0,wt=At.get(X),Qe=p.state.lights;if(tt===!0&&(pt===!0||b!==x)){const Ne=b===x&&X.id===S;nt.setState(X,b,Ne)}let jt=!1;X.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Qe.state.version||wt.outputColorSpace!==St||k.isBatchedMesh&&wt.batching===!1||!k.isBatchedMesh&&wt.batching===!0||k.isBatchedMesh&&wt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&wt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&wt.instancing===!1||!k.isInstancedMesh&&wt.instancing===!0||k.isSkinnedMesh&&wt.skinning===!1||!k.isSkinnedMesh&&wt.skinning===!0||k.isInstancedMesh&&wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&wt.instancingMorph===!1&&k.morphTexture!==null||wt.envMap!==Et||X.fog===!0&&wt.fog!==at||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==nt.numPlanes||wt.numIntersection!==nt.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Bt||wt.morphTargets!==Tt||wt.morphNormals!==$t||wt.morphColors!==se||wt.toneMapping!==ae||wt.morphTargetsCount!==Jt)&&(jt=!0):(jt=!0,wt.__version=X.version);let Be=wt.currentProgram;jt===!0&&(Be=Bi(X,F,k));let Wn=!1,Le=!1,vi=!1;const oe=Be.getUniforms(),Ye=wt.uniforms;if(Lt.useProgram(Be.program)&&(Wn=!0,Le=!0,vi=!0),X.id!==S&&(S=X.id,Le=!0),Wn||x!==b){Lt.buffers.depth.getReversed()?(ct.copy(b.projectionMatrix),ac(ct),oc(ct),oe.setValue(O,"projectionMatrix",ct)):oe.setValue(O,"projectionMatrix",b.projectionMatrix),oe.setValue(O,"viewMatrix",b.matrixWorldInverse);const fn=oe.map.cameraPosition;fn!==void 0&&fn.setValue(O,Nt.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&oe.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&oe.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Le=!0,vi=!0)}if(k.isSkinnedMesh){oe.setOptional(O,k,"bindMatrix"),oe.setOptional(O,k,"bindMatrixInverse");const Ne=k.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),oe.setValue(O,"boneTexture",Ne.boneTexture,L))}k.isBatchedMesh&&(oe.setOptional(O,k,"batchingTexture"),oe.setValue(O,"batchingTexture",k._matricesTexture,L),oe.setOptional(O,k,"batchingIdTexture"),oe.setValue(O,"batchingIdTexture",k._indirectTexture,L),oe.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&oe.setValue(O,"batchingColorTexture",k._colorsTexture,L));const Mi=W.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&ht.update(k,W,Be),(Le||wt.receiveShadow!==k.receiveShadow)&&(wt.receiveShadow=k.receiveShadow,oe.setValue(O,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ye.envMap.value=Et,Ye.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Ye.envMapIntensity.value=F.environmentIntensity),Le&&(oe.setValue(O,"toneMappingExposure",v.toneMappingExposure),wt.needsLights&&gl(Ye,vi),at&&X.fog===!0&&ft.refreshFogUniforms(Ye,at),ft.refreshMaterialUniforms(Ye,X,z,Y,p.state.transmissionRenderTarget[b.id]),_s.upload(O,xa(wt),Ye,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(_s.upload(O,xa(wt),Ye,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&oe.setValue(O,"center",k.center),oe.setValue(O,"modelViewMatrix",k.modelViewMatrix),oe.setValue(O,"normalMatrix",k.normalMatrix),oe.setValue(O,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ne=X.uniformsGroups;for(let fn=0,pn=Ne.length;fn<pn;fn++){const Ma=Ne[fn];I.update(Ma,Be),I.bind(Ma,Be)}}return Be}function gl(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function _l(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,F,W){At.get(b.texture).__webglTexture=F,At.get(b.depthTexture).__webglTexture=W;const X=At.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const W=At.get(b);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,W=0){C=b,T=F,A=W;let X=!0,k=null,at=!1,mt=!1;if(b){const Et=At.get(b);if(Et.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)L.setupRenderTarget(b);else if(Et.__hasExternalTextures)L.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Tt=b.depthTexture;if(Et.__boundDepthTexture!==Tt){if(Tt!==null&&At.has(Tt)&&(b.width!==Tt.image.width||b.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);const Bt=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?k=Bt[F][W]:k=Bt[F],at=!0):b.samples>0&&L.useMultisampledRTT(b)===!1?k=At.get(b).__webglMultisampledFramebuffer:Array.isArray(Bt)?k=Bt[W]:k=Bt,w.copy(b.viewport),P.copy(b.scissor),N=b.scissorTest}else w.copy(K).multiplyScalar(z).floor(),P.copy(yt).multiplyScalar(z).floor(),N=Dt;if(Lt.bindFramebuffer(O.FRAMEBUFFER,k)&&X&&Lt.drawBuffers(b,k),Lt.viewport(w),Lt.scissor(P),Lt.setScissorTest(N),at){const Et=At.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,W)}else if(mt){const Et=At.get(b.texture),Ut=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,W||0,Ut)}S=-1},this.readRenderTargetPixels=function(b,F,W,X,k,at,mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){Lt.bindFramebuffer(O.FRAMEBUFFER,St);try{const Et=b.texture,Ut=Et.format,Bt=Et.type;if(!Vt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-X&&W>=0&&W<=b.height-k&&O.readPixels(F,W,X,k,gt.convert(Ut),gt.convert(Bt),at)}finally{const Et=C!==null?At.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(b,F,W,X,k,at,mt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){const Et=b.texture,Ut=Et.format,Bt=Et.type;if(!Vt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-X&&W>=0&&W<=b.height-k){Lt.bindFramebuffer(O.FRAMEBUFFER,St);const Tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.bufferData(O.PIXEL_PACK_BUFFER,at.byteLength,O.STREAM_READ),O.readPixels(F,W,X,k,gt.convert(Ut),gt.convert(Bt),0);const $t=C!==null?At.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,$t);const se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rc(O,se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,at),O.deleteBuffer(Tt),O.deleteSync(se),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,W=0){b.isTexture!==!0&&(Ai("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-W),k=Math.floor(b.image.width*X),at=Math.floor(b.image.height*X),mt=F!==null?F.x:0,St=F!==null?F.y:0;L.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,mt,St,k,at),Lt.unbindTexture()},this.copyTextureToTexture=function(b,F,W=null,X=null,k=0){b.isTexture!==!0&&(Ai("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],F=arguments[2],k=arguments[3]||0,W=null);let at,mt,St,Et,Ut,Bt,Tt,$t,se;const ae=b.isCompressedTexture?b.mipmaps[k]:b.image;W!==null?(at=W.max.x-W.min.x,mt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,Et=W.min.x,Ut=W.min.y,Bt=W.isBox3?W.min.z:0):(at=ae.width,mt=ae.height,St=ae.depth||1,Et=0,Ut=0,Bt=0),X!==null?(Tt=X.x,$t=X.y,se=X.z):(Tt=0,$t=0,se=0);const Ae=gt.convert(F.format),Jt=gt.convert(F.type);let wt;F.isData3DTexture?(L.setTexture3D(F,0),wt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),wt=O.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),wt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const Qe=O.getParameter(O.UNPACK_ROW_LENGTH),jt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Be=O.getParameter(O.UNPACK_SKIP_PIXELS),Wn=O.getParameter(O.UNPACK_SKIP_ROWS),Le=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ae.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Et),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ut),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Bt);const vi=b.isDataArrayTexture||b.isData3DTexture,oe=F.isDataArrayTexture||F.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Ye=At.get(b),Mi=At.get(F),Ne=At.get(Ye.__renderTarget),fn=At.get(Mi.__renderTarget);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,Ne.__webglFramebuffer),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let pn=0;pn<St;pn++)vi&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,At.get(b).__webglTexture,k,Bt+pn),b.isDepthTexture?(oe&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,At.get(F).__webglTexture,k,se+pn),O.blitFramebuffer(Et,Ut,at,mt,Tt,$t,at,mt,O.DEPTH_BUFFER_BIT,O.NEAREST)):oe?O.copyTexSubImage3D(wt,k,Tt,$t,se+pn,Et,Ut,at,mt):O.copyTexSubImage2D(wt,k,Tt,$t,se+pn,Et,Ut,at,mt);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else oe?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(wt,k,Tt,$t,se,at,mt,St,Ae,Jt,ae.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,k,Tt,$t,se,at,mt,St,Ae,ae.data):O.texSubImage3D(wt,k,Tt,$t,se,at,mt,St,Ae,Jt,ae):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,k,Tt,$t,at,mt,Ae,Jt,ae.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,k,Tt,$t,ae.width,ae.height,Ae,ae.data):O.texSubImage2D(O.TEXTURE_2D,k,Tt,$t,at,mt,Ae,Jt,ae);O.pixelStorei(O.UNPACK_ROW_LENGTH,Qe),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,jt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),O.pixelStorei(O.UNPACK_SKIP_ROWS,Wn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Le),k===0&&F.generateMipmaps&&O.generateMipmap(wt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(b,F,W=null,X=null,k=0){return b.isTexture!==!0&&(Ai("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,b=arguments[2],F=arguments[3],k=arguments[4]||0),Ai('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,W,X,k)},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&L.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?L.setTextureCube(b,0):b.isData3DTexture?L.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?L.setTexture2DArray(b,0):L.setTexture2D(b,0),Lt.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,Lt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class la{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new la(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xp extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class hl extends Vn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ms=new D,ys=new D,vo=new le,wi=new sa,os=new Oi,nr=new D,Mo=new D;class vp extends me{constructor(t=new he,e=new hl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ms.fromBufferAttribute(e,i-1),ys.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ms.distanceTo(ys);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(i),os.radius+=r,t.ray.intersectsSphere(os)===!1)return;vo.copy(i).invert(),wi.copy(t.ray).applyMatrix4(vo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),M=h.getX(_+1),y=ls(this,t,wi,c,p,M);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=ls(this,t,wi,c,_,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=ls(this,t,wi,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=ls(this,t,wi,c,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ls(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Ms.fromBufferAttribute(a,i),ys.fromBufferAttribute(a,r),e.distanceSqToSegment(Ms,ys,nr,Mo)>n)return;nr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(nr);if(!(c<t.near||c>t.far))return{distance:c,point:Mo.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}class Zr extends Vn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yo=new le,$r=new sa,cs=new Oi,hs=new D;class So extends me{constructor(t=new he,e=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(i),cs.radius+=r,t.ray.intersectsSphere(cs)===!1)return;yo.copy(i).invert(),$r.copy(t.ray).applyMatrix4(yo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);hs.fromBufferAttribute(u,m),Eo(hs,m,c,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)hs.fromBufferAttribute(u,g),Eo(hs,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Eo(s,t,e,n,i,r,a){const o=$r.distanceSqToPoint(s);if(o<e){const c=new D;$r.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ul extends we{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new Pt:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,i=[],r=[],a=[],o=new D,c=new le;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ee(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dl extends dn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Pt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mp extends dl{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ca(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const us=new D,ir=new ca,sr=new ca,rr=new ca;class qe extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(us.subVectors(i[0],i[1]).add(i[0]),l=us);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(us.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=us),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ir.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),sr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),rr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ir.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),sr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),rr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ir.calc(c),sr.calc(c),rr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function To(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function yp(s,t){const e=1-s;return e*e*t}function Sp(s,t){return 2*(1-s)*s*t}function Ep(s,t){return s*s*t}function Ci(s,t,e,n){return yp(s,t)+Sp(s,e)+Ep(s,n)}function Tp(s,t){const e=1-s;return e*e*e*t}function bp(s,t){const e=1-s;return 3*e*e*s*t}function wp(s,t){return 3*(1-s)*s*s*t}function Ap(s,t){return s*s*s*t}function Li(s,t,e,n,i){return Tp(s,t)+bp(s,e)+wp(s,n)+Ap(s,i)}class Rp extends dn{constructor(t=new Pt,e=new Pt,n=new Pt,i=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Pt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Li(t,i.x,r.x,a.x,o.x),Li(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cp extends dn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Li(t,i.x,r.x,a.x,o.x),Li(t,i.y,r.y,a.y,o.y),Li(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lp extends dn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pp extends dn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ip extends dn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ci(t,i.x,r.x,a.x),Ci(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fl extends dn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ci(t,i.x,r.x,a.x),Ci(t,i.y,r.y,a.y),Ci(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dp extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(To(o,c.x,l.x,h.x,u.x),To(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Pt().fromArray(i))}return this}}var Np=Object.freeze({__proto__:null,ArcCurve:Mp,CatmullRomCurve3:qe,CubicBezierCurve:Rp,CubicBezierCurve3:Cp,EllipseCurve:dl,LineCurve:Lp,LineCurve3:Pp,QuadraticBezierCurve:Ip,QuadraticBezierCurve3:fl,SplineCurve:Dp});class on extends he{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function M(){const v=new D,R=new D;let T=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const S=[],x=C/r,w=x*(e-t)+t;for(let P=0;P<=i;P++){const N=P/i,U=N*c+o,H=Math.sin(U),B=Math.cos(U);R.x=w*H,R.y=-x*n+m,R.z=w*B,u.push(R.x,R.y,R.z),v.set(H,A,B).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-x),S.push(g++)}_.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const x=_[S][C],w=_[S+1][C],P=_[S+1][C+1],N=_[S][C+1];(t>0||S!==0)&&(h.push(x,w,N),T+=3),(e>0||S!==r-1)&&(h.push(w,P,N),T+=3)}l.addGroup(p,T,0),p+=T}function y(v){const R=g,T=new Pt,A=new D;let C=0;const S=v===!0?t:e,x=v===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const w=g;for(let P=0;P<=i;P++){const U=P/i*c+o,H=Math.cos(U),B=Math.sin(U);A.x=S*B,A.y=m*x,A.z=S*H,u.push(A.x,A.y,A.z),d.push(0,x,0),T.x=H*.5+.5,T.y=B*.5*x+.5,f.push(T.x,T.y),g++}for(let P=0;P<i;P++){const N=R+P,U=w+P;v===!0?h.push(U,U+1,N):h.push(U+1,U,N),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bn extends on{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Bn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ha extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new D,v=new D,R=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],v),f(e[T+2],R),c(y,v,R,M)}function c(M,y,v,R){const T=R+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const S=M.clone().lerp(v,C/T),x=y.clone().lerp(v,C/T),w=T-C;for(let P=0;P<=w;P++)P===0&&C===T?A[C][P]=S:A[C][P]=S.clone().lerp(x,P/w)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){const x=Math.floor(S/2);S%2===0?(d(A[C][x+1]),d(A[C+1][x]),d(A[C][x])):(d(A[C][x+1]),d(A[C+1][x+1]),d(A[C+1][x]))}}function l(M){const y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const M=new D;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const v=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;a.push(v,1-R)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const y=a[M+0],v=a[M+2],R=a[M+4],T=Math.max(y,v,R),A=Math.min(y,v,R);T>.9&&A<.1&&(y<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const M=new D,y=new D,v=new D,R=new D,T=new Pt,A=new Pt,C=new Pt;for(let S=0,x=0;S<r.length;S+=9,x+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),R.copy(M).add(y).add(v).divideScalar(3);const w=m(R);_(T,x+0,M,w),_(A,x+2,y,w),_(C,x+4,v,w)}}function _(M,y,v,R){R<0&&M.x===1&&(a[y]=M.x-1),v.x===0&&v.z===0&&(a[y]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ha(t.vertices,t.indices,t.radius,t.details)}}class pi extends ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pi(t.radius,t.detail)}}class ua extends he{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const T=R/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],v=h[p][M],R=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&f.push(y,v,T),(p!==n-1||c<Math.PI)&&f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class da extends he{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;a.push(_,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ke extends he{constructor(t=new fl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,c=new D,l=new Pt;let h=new D;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),p()}function m(y){h=t.getPointAt(y/e,h);const v=a.normals[y],R=a.binormals[y];for(let T=0;T<=i;T++){const A=T/i*Math.PI*2,C=Math.sin(A),S=-Math.cos(A);c.x=S*v.x+C*R.x,c.y=S*v.y+C*R.y,c.z=S*v.z+C*R.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){const R=(i+1)*(y-1)+(v-1),T=(i+1)*y+(v-1),A=(i+1)*y+v,C=(i+1)*(y-1)+v;g.push(R,T,C),g.push(T,A,C)}}function M(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)l.x=y/e,l.y=v/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ke(new Np[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ot extends Vn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pl extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Up extends pl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ar=new le,bo=new D,wo=new D;class Op{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bo.setFromMatrixPosition(t.matrixWorld),e.position.copy(bo),wo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wo),e.updateMatrixWorld(),ar.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ar),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ar)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Fp extends Op{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kp extends pl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Fp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);const re={SLOPE_GRADE:.215,CANYON_HALF_WIDTH:70,CHUNK_LENGTH:140,CHUNKS_AHEAD:6,CHUNKS_BEHIND:1,GRAVITY:33.5,UPS_SCALE:20},De={glacier:{id:"glacier",name:"GLACIER PEAK",tier:"TIER 1 · FLOW",icon:"🏔️",accent:"#38e8ff",desc:"Sunlit alpine valley with wide cyan surf wedges, twin half-pipes & pine freeride.",slopeGrade:.215,valleyAmp1:24,valleyAmp2:16,rollerScale:1,treeDensity:4,obstacleTheme:"alpine",sky:{top:1461388,mid:8045035,horizon:16769474,bg:8963050,fog:10408176,fogDensity:.0022},lights:{hemiSky:14414079,hemiGround:6061219,hemiInt:.95,sun:16773596,sunInt:1.85},terrainColors:{bright:16054783,shadow:13492983,track:12380415,rock:4939125,peakSnow:15660799,peakTint:16768964},rampColors:{grad0:"#0f5580",grad1:"#279cd6",grad2:"#82ebff",chevron:"rgba(225,252,255,0.44)",rail:"#c3fcff",emissive:803428,edge:6484735,edgeEmissive:2545919,base:6066099},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:["wedge_chain","halfpipe_corridor","slalom_weave","powder_park","step_down_surf","ring_tunnel","curved_spiral_surf","bridge_overpass"]},cyber:{id:"cyber",name:"NEON CITADEL",tier:"TIER 2 · PURE SURF",icon:"🌆",accent:"#ff4fd8",desc:"Kitsune-inspired twilight neon ramps, chained wall-rides & crystal monoliths.",slopeGrade:.222,valleyAmp1:28,valleyAmp2:20,rollerScale:.72,treeDensity:3,obstacleTheme:"crystal",sky:{top:526111,mid:2233421,horizon:9382264,bg:1510966,fog:2757965,fogDensity:.0023},lights:{hemiSky:8566783,hemiGround:4528727,hemiInt:.9,sun:16749794,sunInt:1.55},terrainColors:{bright:3488622,shadow:2171978,track:2770298,rock:1446958,peakSnow:6114460,peakTint:16735940},rampColors:{grad0:"#2d0c59",grad1:"#7e1fa2",grad2:"#ff4fd8",chevron:"rgba(80,245,255,0.62)",rail:"#4cf4ff",emissive:3672670,edge:5043455,edgeEmissive:2483455,base:2365770},ringColor:5043455,ringEmissive:1892607,snowColor:16759024,aurora:!1,patterns:["slalom_weave","sky_bridge","halfpipe_corridor","step_down_surf","curved_spiral_surf","gap_transfer_chain","double_decker_surf","ring_tunnel"]},canyon:{id:"canyon",name:"SUNSET CANYON",tier:"TIER 3 · BIG AIR",icon:"🌋",accent:"#ff9638",desc:"Steeper alpenglow gorge packed with monster kickers, canyon walls & gold spines.",slopeGrade:.236,valleyAmp1:22,valleyAmp2:14,rollerScale:1.25,treeDensity:4,obstacleTheme:"canyon",sky:{top:2759495,mid:12078162,horizon:16760427,bg:10898258,fog:14253410,fogDensity:.0021},lights:{hemiSky:16765352,hemiGround:6042432,hemiInt:.95,sun:16756306,sunInt:2},terrainColors:{bright:16771545,shadow:14264220,track:16764840,rock:5190968,peakSnow:16768708,peakTint:16747586},rampColors:{grad0:"#78290f",grad1:"#d96b1f",grad2:"#ffd166",chevron:"rgba(255,248,220,0.52)",rail:"#fff0b3",emissive:5841416,edge:16765286,edgeEmissive:16750868,base:6896949},ringColor:3729663,ringEmissive:1556479,snowColor:16770252,aurora:!1,patterns:["powder_park","canyon_mega_kickers","halfpipe_corridor","bridge_overpass","sky_bridge","step_down_surf","curved_spiral_surf"]},aurora:{id:"aurora",name:"AURORA SUMMIT",tier:"TIER 4 · EXPERT",icon:"🌌",accent:"#4dffb8",desc:"Northern lights arctic night with sweeping S-curves, high/low splits & emerald ice.",slopeGrade:.23,valleyAmp1:35,valleyAmp2:24,rollerScale:1.05,treeDensity:5,obstacleTheme:"arctic",sky:{top:266783,mid:667197,horizon:1928038,bg:599091,fog:998215,fogDensity:.0022},lights:{hemiSky:10092511,hemiGround:1916756,hemiInt:.92,sun:8323028,sunInt:1.5},terrainColors:{bright:14283511,shadow:9024452,track:10217692,rock:1848647,peakSnow:12775659,peakTint:5111736},rampColors:{grad0:"#084c45",grad1:"#149e82",grad2:"#6bffcc",chevron:"rgba(220,255,245,0.52)",rail:"#b5ffea",emissive:541239,edge:5111736,edgeEmissive:2025114,base:2116951},ringColor:16764736,ringEmissive:16755200,snowColor:13434864,aurora:!0,patterns:["slalom_weave","sky_bridge","step_down_surf","ring_tunnel","curved_spiral_surf","gap_transfer_chain","double_decker_surf","bridge_overpass"]},gauntlet:{id:"gauntlet",name:"ALPINE GAUNTLET",tier:"STAGE RUN",icon:"🏁",accent:"#ffbe3b",desc:"Alternating stages: dodge trees & slalom gates downhill, then launch into pure CS-surf chasms!",mode:"staged",slopeGrade:.222,valleyAmp1:26,valleyAmp2:18,rollerScale:1,treeDensity:6,obstacleTheme:"alpine",sky:{top:1129075,mid:6072806,horizon:16770232,bg:7255786,fog:9751022,fogDensity:.0021},lights:{hemiSky:14939391,hemiGround:5140118,hemiInt:.98,sun:16773332,sunInt:1.9},terrainColors:{bright:16251903,shadow:12967413,track:11724543,rock:4413038,peakSnow:15792383,peakTint:16766374},rampColors:{grad0:"#0b4f7d",grad1:"#1d9ae0",grad2:"#75eeff",chevron:"rgba(255,255,255,0.52)",rail:"#d4fcff",emissive:738409,edge:3729663,edgeEmissive:1823999,base:4947875},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:[]}},Ao=["gauntlet","glacier","cyber","canyon","aurora"],Yt={STANDABLE_NORMAL_Y:.7,SV_AIRACCELERATE:185,AIR_WISH_SPEED:16.5,AIR_SPEED_CAP:1.6,AIR_DRAG_THRESHOLD:46,AIR_HIGH_SPEED_DRAG:.0085,MAX_VELOCITY:78,TURN_BIND_YAWSPEED:1.55,MOUSE_SENSITIVITY:.0022,SNOW_BASE_DRAG:.0082,SNOW_CARVE_GRIP:10.5,SNOW_STEER_ACCEL:33,TUCK_BOOST:11.2,BRAKE_DRAG:4.5,MAX_SNOW_SPEED:42,GROUND_STICK_DIST:1.55,GROOVE_SPEED:38,LOW_END_SNOW_BOOST:16.5,LOW_END_SURF_BOOST:20,LOW_END_AIR_BONUS:1.35,SURF_LIP_LAUNCH_BOOST:2,SURF_OVERBOUNCE:1,SURF_RAMP_DRAG:.032,JUMP_COYOTE_TIME:.14,JUMP_BUFFER_TIME:.14},or={snowboard:{id:"snowboard",name:"SNOWBOARD",carveGrip:.98,tuckBonus:.94,jumpImpulse:13.4,airAccelScale:1.08,spinRate:5.4,flipRate:7.8,trickMultiplier:1.15,grabs:["INDY GRAB","MUTE GRAB","TAIL GRAB","METHOD AIR","MELON GRAB"]},skier:{id:"skier",name:"SKIER",carveGrip:1.24,tuckBonus:1.22,jumpImpulse:12.6,airAccelScale:1.16,spinRate:5,flipRate:7.3,trickMultiplier:1,grabs:["MUTE GRAB","SAFETY GRAB","JAPAN AIR","SPREAD EAGLE","TAIL GRAB"]}},yn={downhill:[{idx:0,id:"timberline",name:"TIMBERLINE GLADES",icon:"🌲",desc:"Dense pines, flagged trail & side-path logs"},{idx:1,id:"terrain_park",name:"TERRAIN PARK",icon:"🏂",desc:"All rail shapes, twin combos & kickers"},{idx:2,id:"boulder_run",name:"BOULDER RUN",icon:"🪨",desc:"Avalanche boulders & split dual lines"},{idx:3,id:"powder_bowl",name:"POWDER BOWL",icon:"🏔️",desc:"Open powder kickers & steel jibs"},{idx:4,id:"chute_slalom",name:"CHUTE SLALOM",icon:"❄️",desc:"Tight pine speed chute & slalom gates"}],surf:[{idx:0,id:"cloud_chasm",name:"CLOUD CHASM",icon:"☁️",desc:"Floating surf walls over clouds"},{idx:1,id:"neon_void",name:"NEON VOID",icon:"🟣",desc:"Curved spiral arcs over plasma abyss"},{idx:2,id:"lava_rift",name:"LAVA RIFT",icon:"🔥",desc:"Double-decker walls over magma"},{idx:3,id:"aurora_abyss",name:"AURORA ABYSS",icon:"🌌",desc:"Emerald surf canyon under northern lights"}]};class Bp{constructor(t){this.scene=t,this.map=De.glacier,this.chunkProvider=null,this.chunks=new Map,this.peakGroups=new Map,this.chunkLength=re.CHUNK_LENGTH,this.width=re.CANYON_HALF_WIDTH*2+120,this.segX=48,this.segZ=34,this.terrainMat=new Ot({vertexColors:!0,roughness:.72,metalness:.05,flatShading:!0}),this.peakMat=new Ot({vertexColors:!0,roughness:.85,metalness:.04,flatShading:!0})}setMap(t){this.map=t||De.glacier,this.reset()}setChunkProvider(t){this.chunkProvider=t}getValleyCenterX(t){const e=this.map.valleyAmp1??24,n=this.map.valleyAmp2??16;return Math.sin(t*.0042)*e+Math.sin(t*.0017+1.3)*n}getValleySlopeX(t){const e=this.map.valleyAmp1??24,n=this.map.valleyAmp2??16;return Math.cos(t*.0042)*e*.0042+Math.cos(t*.0017+1.3)*n*.0017}getHeight(t,e){const n=this.map.slopeGrade??re.SLOPE_GRADE,i=e*n,r=this.getValleyCenterX(e),a=t-r,o=Math.abs(a),c=this.map.rollerScale??1,l=(Math.sin(e*.018+a*.014)*1.05+Math.cos(a*.05+e*.012)*.8+Math.sin(a*.1-e*.025)*.28)*c,h=a/re.CANYON_HALF_WIDTH,u=h*h*7.5;let d=0;const f=re.CANYON_HALF_WIDTH-10;if(o>f){const p=o-f;d=Math.pow(p,1.52)*.42+Math.sin(e*.045+t*.08)*Math.min(p*.15,4.5)}const g=Math.exp(-Math.pow(e/30,2)),_=l*(1-g*.75);let m=0;if(this.map.mode==="staged"&&this.chunkProvider&&e<-20){const p=this.chunkProvider(e);if(p&&p.kind==="surf"){const M=p.zStart-e,y=e-p.zEnd;if(M>2&&y>6){const v=Math.min(1,(M-2)/12),R=Math.min(1,(y-6)/16),T=Math.min(v,R),A=T*T*(3-2*T),C=Math.max(0,1-Math.pow(a/(re.CANYON_HALF_WIDTH*1.15),4));m=-72*A*C}}}return i+_+u+d+m}getNormal(t,e,n=new D){const r=this.getHeight(t-.65,e),a=this.getHeight(t+.65,e),o=this.getHeight(t,e-.65),c=this.getHeight(t,e+.65);return n.set(r-a,2*.65,o-c).normalize(),n}update(t){const e=Math.floor(-t/this.chunkLength),n=e-re.CHUNKS_BEHIND,i=e+re.CHUNKS_AHEAD;for(const[r,a]of this.chunks.entries())if(r<n||r>i){this.scene.remove(a),a.geometry.dispose(),this.chunks.delete(r);const o=this.peakGroups.get(r);o&&(this.scene.remove(o),o.traverse(c=>{c.geometry&&c.geometry.dispose()}),this.peakGroups.delete(r))}for(let r=n;r<=i;r++)this.chunks.has(r)||this._createChunk(r)}_createChunk(t){const e=-t*this.chunkLength,n=e-this.chunkLength,i=(e+n)*.5,r=this.getValleyCenterX(i),a=new he,o=this.segX+1,c=this.segZ+1,l=o*c,h=new Float32Array(l*3),u=new Float32Array(l*3),d=this.map.terrainColors,f=new Ct(d.bright),g=new Ct(d.shadow),_=new Ct(d.track),m=new Ct(d.rock),p=new Ct(2045524),M=new Ct(1641267),y=new Ct(7018508),v=new Ct(604985),R=new Ct;let T=0;for(let x=0;x<c;x++){const w=x/this.segZ,P=e-w*this.chunkLength,N=this.getValleyCenterX(P),U=this.map.slopeGrade??re.SLOPE_GRADE;for(let H=0;H<o;H++){const Y=(H/this.segX-.5)*this.width,z=N+Y,et=this.getHeight(z,P);h[T*3]=z,h[T*3+1]=et,h[T*3+2]=P;const lt=Math.abs(Y),K=Math.sin(z*.17+P*.19)*.5+.5,Dt=P*U-et;if(this.map.mode==="staged"&&Dt>10){const q=this.chunkProvider?this.chunkProvider(P):null,tt=q&&q.surfThemeIdx!==void 0?q.surfThemeIdx:0,pt=tt===0?p:tt===1?M:tt===2?y:v,ct=Math.min(1,(Dt-10)/36);R.copy(m).lerp(pt,ct)}else if(lt>re.CANYON_HALF_WIDTH+6){const q=Math.min(1,(lt-(re.CANYON_HALF_WIDTH+6))/24);R.copy(g).lerp(m,q*(.55+K*.35))}else lt<14?R.copy(f).lerp(_,.2+K*.14):R.copy(f).lerp(g,K*.38);u[T*3]=R.r,u[T*3+1]=R.g,u[T*3+2]=R.b,T++}}const A=[];for(let x=0;x<this.segZ;x++)for(let w=0;w<this.segX;w++){const P=x*o+w,N=P+1,U=(x+1)*o+w,H=U+1;A.push(P,N,U),A.push(N,H,U)}a.setAttribute("position",new Me(h,3)),a.setAttribute("color",new Me(u,3)),a.setIndex(A),a.computeVertexNormals();const C=new ot(a,this.terrainMat);C.receiveShadow=!0,this.scene.add(C),this.chunks.set(t,C);const S=this._createFlankPeaks(t,i,r);this.scene.add(S),this.peakGroups.set(t,S)}_createFlankPeaks(t,e){const n=new Qt,i=Math.abs(t*73856093+19349663),r=this.map.slopeGrade??re.SLOPE_GRADE,a=this.map.terrainColors,o=c=>{const l=Math.sin(i+c*127.1)*43758.5453;return l-Math.floor(l)};for(let c=-1;c<=1;c+=2)for(let l=0;l<2;l++){const h=e+(o(c*10+l*3)-.5)*this.chunkLength,u=re.CANYON_HALF_WIDTH+95+o(c*20+l*7)*90,d=this.getValleyCenterX(h)+c*u,f=h*r-15,g=58+o(c*30+l*5)*48,_=115+o(c*40+l*11)*110,m=new Bn(g,_,6,3),p=m.attributes.position,M=new Float32Array(p.count*3),y=new Ct(a.peakSnow),v=new Ct(a.peakTint),R=new Ct(a.rock),T=new Ct;for(let C=0;C<p.count;C++){const S=p.getX(C),x=p.getY(C),w=p.getZ(C),P=(x+_*.5)/_;if(P<.96&&P>.05){const N=Math.sin(S*.13+w*.17+l)*.12*g*(1-P);p.setX(C,S+N),p.setZ(C,w-N*.7)}P>.58?T.copy(y).lerp(v,(P-.58)*.75):T.copy(R).lerp(y,Math.max(0,(P-.32)/.26)),M[C*3]=T.r,M[C*3+1]=T.g,M[C*3+2]=T.b}m.setAttribute("color",new Me(M,3)),m.computeVertexNormals();const A=new ot(m,this.peakMat);A.position.set(d,f+_*.42,h),A.rotation.y=o(c*50+l)*Math.PI,n.add(A)}return n}reset(){for(const t of this.chunks.values())this.scene.remove(t),t.geometry.dispose();this.chunks.clear();for(const t of this.peakGroups.values())this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose()});this.peakGroups.clear()}}class zp{constructor(t,e){this.scene=t,this.terrain=e,this.map=De.glacier,this.startPlatform=null,this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.chunkLock=null,this._weatherState="clear",this._weatherHoldLeft=1,this.nextSpawnZ=-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.random()*1e4,this._initMaterials(),this._initSharedGeometries(),this._applyMapMaterials(),this.terrain&&typeof this.terrain.setChunkProvider=="function"&&this.terrain.setChunkProvider(n=>this.getChunkAtZ(n))}setMap(t){this.map=t||De.glacier,this._applyMapMaterials(),this.reset()}setChunkLock(t){this.chunkLock=t||null}_buildSurfTexture(t){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,256,0);i.addColorStop(0,t.grad0),i.addColorStop(.5,t.grad1),i.addColorStop(1,t.grad2),n.fillStyle=i,n.fillRect(0,0,256,512),n.strokeStyle=t.chevron,n.lineWidth=6;for(let a=32;a<512;a+=64)n.beginPath(),n.moveTo(28,a+22),n.lineTo(128,a-14),n.lineTo(228,a+22),n.stroke();n.fillStyle=t.rail,n.fillRect(0,0,12,512),n.fillRect(244,0,12,512);const r=new ul(e);return r.wrapS=Pi,r.wrapT=Pi,r.repeat.set(1,3),r}_initMaterials(){this.surfTex=null,this.surfIceMat=new Ot({roughness:.15,metalness:.2,emissive:new Ct(803428),emissiveIntensity:.48}),this.surfEdgeMat=new Ot({color:6484735,emissive:2545919,emissiveIntensity:.9,roughness:.2}),this.surfBaseMat=new Ot({color:6066099,roughness:.65,metalness:.08,flatShading:!0,side:Ce}),this.deckMat=new Ot({color:14479103,roughness:.35,metalness:.15}),this.deckFrameMat=new Ot({color:1979727,roughness:.55,metalness:.35}),this.kickerMat=new Ot({color:15661055,roughness:.55,flatShading:!0,side:Ce}),this.kickerLipMat=new Ot({color:16747563,emissive:16736768,emissiveIntensity:.45,roughness:.35}),this.ringMat=new Ot({color:16764736,emissive:16751872,emissiveIntensity:.85,roughness:.2,metalness:.4}),this.ringHitMat=new Ot({color:5111736,emissive:2293674,emissiveIntensity:1,roughness:.2}),this.trunkMat=new Ot({color:4928550,roughness:.9}),this.pineMat=new Ot({color:1920318,roughness:.82,flatShading:!0}),this.pineSnowMat=new Ot({color:15661055,roughness:.72,flatShading:!0}),this.rockMat=new Ot({color:6056828,roughness:.88,flatShading:!0}),this.crystalMat=new Ot({color:16732120,emissive:8132008,emissiveIntensity:.55,roughness:.18,metalness:.35,flatShading:!0}),this.iceCrystalMat=new Ot({color:5636048,emissive:1014376,emissiveIntensity:.48,roughness:.18,metalness:.3,flatShading:!0}),this.cloudMat=new Ot({color:16054783,emissive:9222368,emissiveIntensity:.28,roughness:.9,flatShading:!0,transparent:!0,opacity:.88}),this.neonVoidMat=new Ot({color:2362186,emissive:12066815,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.82}),this.lavaMat=new Ot({color:16729344,emissive:16726784,emissiveIntensity:.92,roughness:.35}),this.auroraVoidMat=new Ot({color:736570,emissive:2025114,emissiveIntensity:.58,roughness:.25,transparent:!0,opacity:.82}),this.trailRibbonMat=new ra({color:6484735,transparent:!0,opacity:.28,side:Ce,depthWrite:!1}),this.floatingHullMat=new Ot({color:1452866,emissive:863045,emissiveIntensity:.35,roughness:.4,metalness:.45,flatShading:!0,side:Ce}),this.steelRailMat=new Ot({color:16762939,emissive:16747520,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.steelRailCyanMat=new Ot({color:6222591,emissive:1755391,emissiveIntensity:.65,roughness:.22,metalness:.72}),this.steelRailMagentaMat=new Ot({color:16735960,emissive:13115048,emissiveIntensity:.6,roughness:.22,metalness:.72}),this.steelRailMintMat=new Ot({color:5111736,emissive:1489020,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.boxDeckMat=new Ot({color:1846338,roughness:.28,metalness:.35}),this.steelPostMat=new Ot({color:2043458,roughness:.55,metalness:.6}),this.logBarkMat=new Ot({color:7030574,roughness:.88,flatShading:!0})}_applyMapMaterials(){const t=this.map.rampColors;this.surfTex&&this.surfTex.dispose(),this.surfTex=this._buildSurfTexture(t),this.surfIceMat.map=this.surfTex,this.surfIceMat.emissive.setHex(t.emissive),this.surfIceMat.needsUpdate=!0,this.surfEdgeMat.color.setHex(t.edge),this.surfEdgeMat.emissive.setHex(t.edgeEmissive),this.surfBaseMat.color.setHex(t.base),this.ringMat.color.setHex(this.map.ringColor),this.ringMat.emissive.setHex(this.map.ringEmissive),this.kickerMat.color.setHex(this.map.terrainColors.bright),this.deckMat.color.setHex(this.map.terrainColors.bright),this.rockMat.color.setHex(this.map.terrainColors.rock),this.pineSnowMat.color.setHex(this.map.terrainColors.bright),this.map.obstacleTheme==="canyon"?(this.pineMat.color.setHex(3820078),this.kickerLipMat.color.setHex(16765286),this.kickerLipMat.emissive.setHex(16746496)):this.map.obstacleTheme==="arctic"?(this.pineMat.color.setHex(1262154),this.kickerLipMat.color.setHex(5111736),this.kickerLipMat.emissive.setHex(1489020)):this.map.obstacleTheme==="crystal"?(this.pineMat.color.setHex(2955860),this.kickerLipMat.color.setHex(16732120),this.kickerLipMat.emissive.setHex(13115048)):(this.pineMat.color.setHex(1920318),this.kickerLipMat.color.setHex(16747563),this.kickerLipMat.emissive.setHex(16736768))}_initSharedGeometries(){this.ringGeo=new da(4.6,.32,10,28),this.trunkGeo=new on(.32,.62,5.4,6),this.cone1Geo=new Bn(2.6,4.4,7),this.cone2Geo=new Bn(2.05,3.8,7),this.cone3Geo=new Bn(1.35,3,7),this.rockGeo=new pi(1,0),this.spireGeo=new Bn(1.4,9.5,5)}reset(){this.startPlatform&&(this.scene.remove(this.startPlatform.mesh),this.startPlatform.mesh.traverse(e=>{e.geometry&&!this._isSharedGeo(e.geometry)&&e.geometry.dispose()}),this.startPlatform=null);for(const e of this.ramps)this.scene.remove(e.mesh),e.mesh.traverse(n=>{n.geometry&&!this._isSharedGeo(n.geometry)&&n.geometry.dispose()});for(const e of this.rails)this.scene.remove(e.mesh),e.mesh.traverse(n=>{n.geometry&&!this._isSharedGeo(n.geometry)&&n.geometry.dispose()});for(const e of this.rings)this.scene.remove(e.mesh);for(const e of this.obstacles)this.scene.remove(e.mesh);for(const e of this.decorations)this.scene.remove(e.mesh),e.mesh.traverse(n=>{n.geometry&&!this._isSharedGeo(n.geometry)&&n.geometry.dispose()});this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.nextSpawnZ=this.map.mode==="staged"?0:-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.floor(Math.random()*1e5);const t=Math.abs(Math.sin(this.runSeed*.37));if(this._weatherState=t>.55?"light":"clear",this._weatherHoldLeft=1,this.map.mode==="staged")if(this.chunkLock&&this.chunkLock.kind==="surf"){this.nextTimelineZ=-48,this._ensureTimelineToZ(-3400);const e=this.terrain.getValleyCenterX(-34);this._addRamp({type:"kicker",x:e,z:-20,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:-this.terrain.getValleySlopeX(-34)*.72,lipLift:0}),this._addStagePortal(this.terrain.getValleyCenterX(-48),-48,"surf")}else this._ensureTimelineToZ(-3400),this._addStagePortal(this.terrain.getValleyCenterX(-6),-6,"downhill");else this._buildStartPlatform()}_isSharedGeo(t){return t===this.ringGeo||t===this.trunkGeo||t===this.cone1Geo||t===this.cone2Geo||t===this.cone3Geo||t===this.rockGeo||t===this.spireGeo}_buildStartPlatform(){const t=this.terrain.getValleyCenterX(0),e=6,n=-15,i=e-n,r=6.2,o=this.terrain.getHeight(t,0)+10.6,c=-.12,l=T=>o+(e-T)*c,h=new Qt,u=l((e+n)*.5),d=Math.atan(-c),f=new ot(new Wt(r*2,.75,i),this.deckMat);f.position.set(t,u-.375,(e+n)*.5),f.rotation.x=-d,f.receiveShadow=!0,f.castShadow=!0,h.add(f);for(const T of[-1,1]){const A=new ot(new Wt(.24,.35,i),this.surfEdgeMat);A.position.set(t+T*(r-.12),u+.16,(e+n)*.5),A.rotation.x=-d,h.add(A)}const g=l(n),_=new ot(new Wt(r*2,.25,.5),this.surfEdgeMat);_.position.set(t,g+.04,n+.1),h.add(_);const m=new Wt(.95,24,.95);for(const T of[e-2.5,n+2.5]){const A=l(T);for(const C of[-1,1]){const S=t+C*(r-1),x=new ot(m,this.deckFrameMat);x.position.set(S,A-12.2,T),x.castShadow=!0,h.add(x)}}const p=n+1.5,M=l(p),y=new Wt(.42,5.2,.42);for(const T of[-1,1]){const A=new ot(y,this.deckFrameMat);A.position.set(t+T*(r-.2),M+2.5,p),h.add(A)}const v=new ot(new Wt(r*2,.45,.45),this.surfEdgeMat);v.position.set(t,M+5.1,p),h.add(v),this.scene.add(h);const R=new D(0,1,c).normalize();this.startPlatform={x:t,zStart:e,zEnd:n,halfWidth:r,yStart:o,slope:c,normal:R,evalY:l,mesh:h}}getSpawnPoint(){if(this.map.mode==="staged"){const n=this.terrain.getValleyCenterX(0),i=this.terrain.getHeight(n,0)+.92;return new D(n,i,2)}this.startPlatform||this._buildStartPlatform();const t=this.startPlatform,e=1.5;return new D(t.x,t.evalY(e)+.92,e)}_ensureTimelineToZ(t){if(this.map.mode!=="staged")return;const e=yn.downhill,n=yn.surf,i=["clear","light","medium"];for(;this.nextTimelineZ>t;){const r=this.nextChunkIdx++,a=this.chunkLock?this.chunkLock.kind==="downhill":r%2===0,o=Math.floor(r/2),c=o+1,l=Math.sin(this.runSeed+r*71.3+19.1)*43758.5453,h=l-Math.floor(l),u=Math.sin(this.runSeed+r*113.7+41.9)*43758.5453,d=u-Math.floor(u),f=Math.round(a?630+h*490:490+h*420),g=this.nextTimelineZ,_=g-f;if(this.nextTimelineZ=_,this._weatherHoldLeft<=0){const y=i.indexOf(this._weatherState),v=i.filter((R,T)=>T!==y);this._weatherState=v[d>.5?1:0],this._weatherHoldLeft=h>.45?2:1}this._weatherHoldLeft--;const m=Math.min(1.25,o*.16),p=this.chunkLock&&this.chunkLock.kind==="downhill"?this.chunkLock.themeIdx%e.length:o%e.length,M=this.chunkLock&&this.chunkLock.kind==="surf"?this.chunkLock.themeIdx%n.length:o%n.length;this.chunkTimeline.push({index:r,stageIdx:o,stageNum:c,kind:a?"downhill":"surf",zStart:g,zEnd:_,length:f,diff:m,downhillThemeIdx:p,downhillTheme:e[p].name,surfThemeIdx:M,surfTheme:n[M].name,weather:this._weatherState})}}getChunkAtZ(t){if(this.map.mode!=="staged")return null;if(t>0)return this._ensureTimelineToZ(-2400),this.chunkTimeline[0]&&t<=this.chunkTimeline[0].zStart?this.chunkTimeline[0]:null;if(this._ensureTimelineToZ(t-2200),this.chunkTimeline[0]&&t>this.chunkTimeline[0].zStart)return null;for(let e=0;e<this.chunkTimeline.length;e++){const n=this.chunkTimeline[e];if(t<=n.zStart&&t>n.zEnd)return n}return this.chunkTimeline[this.chunkTimeline.length-1]||null}getWeatherAtZ(t){if(this.map.mode==="staged"){const n=this.getChunkAtZ(t);return n?n.weather:"light"}const e=Math.floor(Math.max(0,-t)/900)%3;return["clear","light","medium"][e]}getDifficultyAtZ(t){const e=Math.max(0,-t);if(this.map.mode==="staged"){const n=this.getChunkAtZ(t);return n?n.diff:0}return Math.min(1.25,e/700*.18)}getCurrentStageInfo(t){const e=Math.max(0,-t);if(this.map.mode!=="staged")return{staged:!1,stageNum:Math.floor(e/700)+1,zone:"endless",weather:this.getWeatherAtZ(t),diffPct:Math.round(Math.min(100,this.getDifficultyAtZ(t)/1*100))};const n=this.getChunkAtZ(t);return n?{staged:!0,stageNum:n.stageNum,zone:n.kind,downhillTheme:n.downhillTheme,surfTheme:n.surfTheme,weather:n.weather,diffPct:Math.round(Math.min(100,n.diff/1*100))}:null}getAbyssKillInfo(t){if(this.map.mode!=="staged")return null;const e=this.getChunkAtZ(t.z);if(!e||e.kind!=="surf")return null;const n=e.zStart-t.z,i=t.z-e.zEnd;if(n<=10||i<=16)return null;const r=this.map.slopeGrade??re.SLOPE_GRADE;return{killY:t.z*r-19.5,reason:["LOST IN THE CLOUDS","FELL INTO THE NEON VOID","FELL INTO THE LAVA RIFT","FELL INTO THE AURORA ABYSS"][e.surfThemeIdx%4]}}checkSlalomGates(t){for(let e=0;e<this.slalomGates.length;e++){const n=this.slalomGates[e];if(n.passed||n.missed||t.z>n.z)continue;const i=[n];for(let a=e+1;a<this.slalomGates.length;a++){const o=this.slalomGates[a];!o.passed&&!o.missed&&Math.abs(o.z-n.z)<4&&i.push(o)}let r=null;for(const a of i)if(Math.abs(t.x-a.x)<=a.halfWidth+1.35){r=a;break}if(r){for(const a of i)a.passed=!0;for(const a of r.meshes)a.material=this.ringHitMat;return{hit:!0,gate:r}}else{for(const a of i)a.missed=!0;return{hit:!1,gate:n}}}return null}checkStageTransition(t){for(const e of this.stagePortals)if(!e.passed&&t<=e.z)return e.passed=!0,e;return null}queryStartPlatform(t,e=.9){const n=this.startPlatform;if(!n||t.z>n.zStart+.5||t.z<n.zEnd-.2||Math.abs(t.x-n.x)>n.halfWidth+.4)return null;const i=n.evalY(t.z),r=t.y-i;return r<=e&&r>=-2.2?{surfY:i,normal:n.normal}:null}update(t,e){const n=t-900;if(this.map.mode==="staged")for(this._ensureTimelineToZ(t-3200);this.nextSpawnChunkIdx<this.chunkTimeline.length&&this.chunkTimeline[this.nextSpawnChunkIdx].zStart>n;){const r=this.chunkTimeline[this.nextSpawnChunkIdx++];r.kind==="downhill"?this._buildDownhillChunk(r):this._buildSurfChunk(r)}else for(;this.nextSpawnZ>n;)this._spawnNextSetpiece();for(const r of this.rings)r.mesh.rotation.z+=e*(r.collected?6.5:1.5),r.collected&&r.mesh.scale.multiplyScalar(1+e*2.8);const i=t+120;this.ramps=this.ramps.filter(r=>r.endZ>i?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rails=this.rails.filter(r=>r.endZ>i?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rings=this.rings.filter(r=>r.z>i||r.collected&&r.mesh.scale.x>2.2?(this.scene.remove(r.mesh),!1):!0),this.obstacles=this.obstacles.filter(r=>r.z>i?(this.scene.remove(r.mesh),!1):!0),this.decorations=this.decorations.filter(r=>r.z>i?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.stagePortals=this.stagePortals.filter(r=>r.z<=i),this.slalomGates=this.slalomGates.filter(r=>r.z<=i)}_buildDownhillChunk(t){const{zStart:e,zEnd:n,length:i,stageIdx:r,stageNum:a,diff:o,downhillThemeIdx:c}=t,l=v=>{const R=Math.sin(this.runSeed+t.index*131.7+v*47.9)*43758.5453;return R-Math.floor(R)},h=i-34,u=e-h,d=t.index===0?36:22;let f=l(1)>.5?1:-1;const g=[];if(c===0){const v=[],R=Math.round(44-o*10),T=Math.max(4.8,7.6-o*2.2),A=7.5+o*8;for(let x=d;x<=h-22;x+=R){const w=e-x,N=this.terrain.getValleyCenterX(w)+f*(A+l(x)*(7+o*7));v.push({x:N,z:w,halfWidth:T}),this._addSlalomGate(N,w,f>0,T),f*=-1}this._addTrailRibbon(v),g.push(v);const C=i>=880?3:2,S=[];for(let x=0;x<C;x++){const w=C===2?x===0?.24:.68:x===0?.18:x===1?.48:.78,P=Math.round(Math.max(70,Math.min(h-200,h*w))),N=(x+Math.floor(l(71)*2))%2===0?1:-1,U=[15,22,32],H=U[Math.floor(l(P+5)*U.length)],B=l(P+13)>.5;this._addForestSideRailPath(v,e-P,N,{type:"log",shape:B?"c_rail":"straight",curveDir:l(P+19)>.5?1:-1,length:H,height:1.05},g),S.push({start:P-20,end:P+42+H+55})}for(let x=160;x<=h-110;x+=320){if(S.some(U=>x>=U.start-95&&x<=U.end+95))continue;const w=e-x,P=this._sampleTrailX(v,w),N=-this.terrain.getValleySlopeX(w-10)*.72;this._addRamp({type:"kicker",x:P,z:w,length:19,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.2,elevOffset:-.3,rotY:N,lipLift:0}),this._addRing(P,this.terrain.getHeight(P,w-25)+9.2,w-25)}this._scatterTerrainStage(e-(t.index===0?30:14),u,g,{mode:"dense_timber",stageIdx:r,diff:o})}else if(c===1){const v=[],R=Math.max(5.5,7.8-o*1.6);for(let w=d;w<=h-26;w+=76){const P=e-w,U=this.terrain.getValleyCenterX(P)+f*(6+l(w)*7);v.push({x:U,z:P,halfWidth:R}),this._addSlalomGate(U,P,f>0,R),f*=-1}this._addTrailRibbon(v),g.push(v);const T=["gold","cyan","magenta","mint"],C=[{shape:"rainbow",minL:24,maxL:32,h:1.15},{shape:"dfd",minL:30,maxL:38,h:1.25},{shape:"c_rail",minL:26,maxL:34,h:1.25},{shape:"s_rail",minL:32,maxL:40,h:1.25},{shape:"battleship",minL:28,maxL:36,h:1.1},{shape:"double_barrel",minL:24,maxL:34,h:1.3},{shape:"box",minL:18,maxL:26,h:1.1},{shape:"straight",minL:18,maxL:40,h:1.3}].map((w,P)=>({spec:w,key:l(P*17+31)})).sort((w,P)=>w.key-P.key).map(w=>w.spec);let S=0,x=0;for(let w=80;w<=h-90;w+=125){const P=e-w,N=this._sampleTrailX(v,P),U=-this.terrain.getValleySlopeX(P-14)*.72,H=S%3;if(H===0){const B=C[x%C.length],Y=Math.round(B.minL+l(w+7)*(B.maxL-B.minL)),z=T[(x+r)%T.length];this._addRail({type:"steel",shape:B.shape,colorVariant:z,curveDir:l(w+23)>.5?1:-1,x:N,z:P,length:Y,height:B.h,rotY:U}),x++}else if(H===1)this._addRamp({type:"kicker",x:N,z:P,length:20,halfWidth:7,peakHeight:5.8,elevOffset:-.3,rotY:U,lipLift:0}),this._addRing(N,this.terrain.getHeight(N,P-27)+10.2,P-27);else{const B=Math.floor(l(w+41)*4),Y=T[(S+1)%T.length],z=T[(S+2)%T.length];if(B===0)this._addRail({type:"steel",shape:"box",colorVariant:Y,x:N-5.2,z:P,length:20+Math.round(l(w+3)*6),height:1.05,rotY:U}),this._addRail({type:"steel",shape:"straight",colorVariant:z,x:N+5.4,z:P-3,length:30+Math.round(l(w+9)*8),height:1.4,rotY:U});else if(B===1){const et=28+Math.round(l(w+11)*6);this._addRail({type:"steel",shape:"c_rail",curveDir:-1,colorVariant:Y,x:N-4.2,z:P,length:et,height:1.25,rotY:U}),this._addRail({type:"steel",shape:"c_rail",curveDir:1,colorVariant:z,x:N+4.2,z:P,length:et,height:1.25,rotY:U})}else B===2?(this._addRail({type:"steel",shape:"double_barrel",colorVariant:Y,x:N-5.2,z:P,length:26+Math.round(l(w+15)*6),height:1.25,rotY:U}),this._addRail({type:"steel",shape:"rainbow",colorVariant:z,x:N+5.2,z:P-2,length:26+Math.round(l(w+17)*6),height:1.15,rotY:U})):(this._addRail({type:"steel",shape:"battleship",colorVariant:Y,x:N-5.6,z:P,length:30,height:1.1,rotY:U}),this._addRail({type:"steel",shape:"dfd",colorVariant:z,x:N+5.6,z:P-3,length:34,height:1.25,rotY:U}))}S++}this._scatterTerrainStage(e-16,u,g,{mode:"powder_bowl",stageIdx:r,diff:o})}else if(c===2){const v=[],R=[],T=Math.round(46-o*8),A=Math.max(4.8,7-o*1.8),C=Math.max(5.2,7.6-o*1.9);for(let x=d;x<=h-24;x+=T){const w=e-x,P=this.terrain.getValleyCenterX(w),U=11+Math.sin((x-d)/Math.max(1,h-24-d)*Math.PI)*(11+o*6),H=P-U+(l(x+2)-.5)*4,B=P+U+(l(x+7)-.5)*4;v.push({x:H,z:w,halfWidth:A}),R.push({x:B,z:w,halfWidth:C}),this._addSlalomGate(H,w,!0,A),this._addSlalomGate(B,w,!1,C)}this._addTrailRibbon(v),this._addTrailRibbon(R),g.push(v,R);let S=0;for(let x=140;x<=h-95;x+=185){const w=e-x,P=-this.terrain.getValleySlopeX(w)*.72;if(S%2===0){const N=this._sampleTrailX(v,w);this._addRamp({type:"kicker",x:N,z:w,length:18,halfWidth:Math.max(5.2,6.6-o*1.2),peakHeight:5.4,elevOffset:-.3,rotY:P,lipLift:0}),this._addRing(N,this.terrain.getHeight(N,w-24)+9.5,w-24)}else{const N=this._sampleTrailX(R,w),U=l(x+29);U>.68?this._addRail({type:"steel",shape:U>.84?"battleship":"rainbow",colorVariant:U>.84?"mint":"magenta",x:N,z:w,length:26+Math.round(l(x+13)*8),height:1.15,rotY:P}):this._addRail({type:"log",shape:U>.34?"c_rail":"straight",curveDir:l(x+19)>.5?1:-1,x:N,z:w,length:16+Math.round(l(x+5)*14),height:1.05,rotY:P})}S++}this._scatterTerrainStage(e-16,u,g,{mode:"boulder_field",stageIdx:r,diff:o})}else if(c===3){const v=[],R=Math.max(5.4,7.8-o*1.9);for(let S=d;S<=h-26;S+=48){const x=e-S,P=this.terrain.getValleyCenterX(x)+f*(7+o*5+l(S)*8);v.push({x:P,z:x,halfWidth:R}),this._addSlalomGate(P,x,f>0,R),f*=-1}this._addTrailRibbon(v),g.push(v);const T=["box","rainbow","double_barrel","c_rail","s_rail"],A=["cyan","gold","magenta","mint"];let C=0;for(let S=95;S<=h-85;S+=140){const x=e-S,w=this._sampleTrailX(v,x),P=-this.terrain.getValleySlopeX(x)*.72;if(C%3===2){const N=T[Math.floor(l(S+31)*T.length)],U=A[C%A.length];this._addRail({type:"steel",shape:N,colorVariant:U,curveDir:l(S+17)>.5?1:-1,x:w,z:x,length:20+Math.round(l(S+7)*16),height:N==="box"?1.05:1.25,rotY:P})}else this._addRamp({type:"kicker",x:w,z:x,length:20,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.8,elevOffset:-.3,rotY:P,lipLift:0}),this._addRing(w,this.terrain.getHeight(w,x-26)+10.2,x-26);C++}this._scatterTerrainStage(e-16,u,g,{mode:"powder_bowl",stageIdx:r,diff:o})}else{const v=[],R=Math.max(24,Math.round(32-o*6)),T=Math.max(4.6,6.4-o*1.5);for(let C=d;C<=h-22;C+=R){const S=e-C,w=this.terrain.getValleyCenterX(S)+f*(6+o*5+l(C)*7);v.push({x:w,z:S,halfWidth:T}),this._addSlalomGate(w,S,f>0,T),f*=-1}this._addTrailRibbon(v),g.push(v);const A=i>=840?2:1;for(let C=0;C<A;C++){const S=A===1?.45:C===0?.28:.68,x=Math.round(Math.max(70,Math.min(h-200,h*S))),w=(C+Math.floor(l(89)*2))%2===0?1:-1;this._addForestSideRailPath(v,e-x,w,{type:"log",shape:l(x+11)>.5?"c_rail":"straight",curveDir:l(x+23)>.5?1:-1,length:16+Math.round(l(x+5)*12),height:1},g)}this._scatterTerrainStage(e-16,u,g,{mode:"chute_slalom",stageIdx:r,diff:o})}const _=n+28,m=this.terrain.getValleyCenterX(_-14),p=-this.terrain.getValleySlopeX(_-14)*.72;this._addRamp({type:"kicker",x:m,z:_,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:p,lipLift:0});const M=this.chunkTimeline[t.index+1],y=n;this._addStagePortal(this.terrain.getValleyCenterX(y),y,"surf"),this.stagePortals.push({z:y,stageNum:a,zone:"surf",surfTheme:M?M.surfTheme:"CLOUD CHASM",passed:!1})}_buildSurfChunk(t){const{zStart:e,zEnd:n,stageNum:i,diff:r,surfThemeIdx:a}=t,o=N=>{const U=Math.sin(this.runSeed+t.index*97.3+N*37.1)*43758.5453;return U-Math.floor(U)},c=this.map.slopeGrade??re.SLOPE_GRADE,l=N=>N*c,h=e-4,u=this.terrain.getValleyCenterX(h);this._addRing(u,l(h)+9.2,h),this._addAbyssBackdrop(e-3,n+6,a,c);const d=Math.max(9.2,13.8-r*3.4),f=d*1.18,g=21+r*11,_=9.5+r*6.5;let m=e-11,p=o(17)>.5?1:-1;const M=Math.round(76-r*10),y=this.terrain.getValleyCenterX(m-M*.4)+p*4.5;this._addRamp({type:"wedge",x:y,z:m,length:M,halfWidth:Math.min(14,d+.6),peakHeight:Math.min(16.2,(d+.6)*1.16),elevOffset:-5.4,floating:!0,rotY:-this.terrain.getValleySlopeX(m-M*.5)*.72,lipLift:1.2});const v=m-M-g*.5,R=this.terrain.getValleyCenterX(v)-p*5;this._addRing(R,l(v)+7.2,v),m-=M+g,p*=-1;const T=n+92;let A=0;for(;m>T;){const N=m-T;if(a===0){const U=Math.min(Math.round(66-r*8),Math.max(44,N)),H=this.terrain.getValleyCenterX(m-U*.5),B=-this.terrain.getValleySlopeX(m-U*.5)*.72;this._addRamp({type:p>0?"left_ramp":"right_ramp",x:H+p*_,z:m,length:U,halfWidth:d,peakHeight:f,elevOffset:-6,floating:!0,rotY:B+p*(.03+r*.04),lipLift:1.15});const Y=m-U-g*.5;this._addRing(this.terrain.getValleyCenterX(Y),l(Y)+7.4,Y),m-=U+g,p*=-1}else if(a===1&&N>=120&&A%2===0){let U=this.terrain.getValleyCenterX(m)+p*(11.5+r*4),H=m,B=-this.terrain.getValleySlopeX(H)*.7;const Y=46,z=.13+r*.06;for(let lt=0;lt<3;lt++)this._addRamp({type:p>0?"left_ramp":"right_ramp",x:U,z:H,length:Y,halfWidth:d,peakHeight:f,elevOffset:-5.8,floating:!0,rotY:B,lipLift:lt===2?1.3:0}),lt===1&&this._addRing(U-p*5,l(H-Y*.5)+7,H-Y*.5),U-=Math.sin(B)*(Y-2),H-=Math.cos(B)*(Y-2),B-=p*z;const et=H-g*.5;this._addRing(this.terrain.getValleyCenterX(et),l(et)+7.4,et),m=H-g,p*=-1}else if(a===2&&N>=88&&A%2===0){const U=Math.min(92,N),H=this.terrain.getValleyCenterX(m-U*.5),B=-this.terrain.getValleySlopeX(m-U*.5)*.72;this._addRamp({type:p>0?"left_ramp":"right_ramp",x:H+p*(13+r*3),z:m,length:U,halfWidth:d+.4,peakHeight:(d+.4)*1.18,elevOffset:-6.8,floating:!0,rotY:B,lipLift:1.1}),this._addRamp({type:p>0?"left_ramp":"right_ramp",x:H+p*(17+r*3),z:m-6,length:U-12,halfWidth:Math.max(7.6,d-2.2),peakHeight:Math.max(9,(d-2.2)*1.18),elevOffset:1.6,floating:!0,rotY:B,lipLift:1.2});for(const Y of[.3,.75]){const z=m-U*Y;this._addRing(H+p*12,l(z)+9.2,z)}m-=U+g,p*=-1}else{const U=Math.min(52,Math.max(40,N)),H=Math.max(18,g-3),B=this.terrain.getValleyCenterX(m-U*.5)+p*(10.5+r*5);this._addRamp({type:"wedge",x:B,z:m,length:U,halfWidth:d,peakHeight:f,elevOffset:-5.8,floating:!0,rotY:-this.terrain.getValleySlopeX(m-U*.5)*.72,lipLift:1.15});const Y=m-U-H*.5;this._addRing(this.terrain.getValleyCenterX(Y),l(Y)+7.2,Y),m-=U+H,p*=-1}A++}const C=Math.max(54,Math.min(72,m-(n+18))),S=Math.max(m,n+C+18),x=this.terrain.getValleyCenterX(S-C*.5);this._addRamp({type:"wedge",x,z:S,length:C,halfWidth:Math.max(10.4,d+.5),peakHeight:Math.max(12.2,(d+.5)*1.18),elevOffset:-4.8,floating:!0,rotY:-this.terrain.getValleySlopeX(S-C*.5)*.72,lipLift:1.7});const w=this.chunkTimeline[t.index+1],P=n+4;this._addStagePortal(this.terrain.getValleyCenterX(P),P,"downhill"),this.stagePortals.push({z:P,stageNum:i+1,zone:"downhill",downhillTheme:w?w.downhillTheme:"TIMBERLINE GLADES",passed:!1})}_addRail(t){const{type:e="steel",shape:n="straight",colorVariant:i="gold",x:r,z:a,length:o=24,height:c=1.25,rotY:l=0,curveDir:h=1}=t,u={straight:{label:e==="log"?"TIMBER LOG":"RAIL GRIND",mult:1,width:e==="log"?.56:.34,latCapture:1.4},box:{label:"FUNBOX",mult:.95,width:1.5,latCapture:1.75},rainbow:{label:"RAINBOW RAIL",mult:1.4,width:.36,latCapture:1.45},dfd:{label:"DOWN-FLAT-DOWN",mult:1.5,width:.34,latCapture:1.45},battleship:{label:"BATTLESHIP",mult:1.35,width:.88,latCapture:1.55},c_rail:{label:e==="log"?"CURVED LOG":"C-RAIL",mult:1.45,width:e==="log"?.56:.36,latCapture:1.5},s_rail:{label:"S-RAIL",mult:1.65,width:.36,latCapture:1.55},double_barrel:{label:"DOUBLE BARREL",mult:1.3,width:.84,latCapture:1.55}},d={...u[n]||u.straight};e==="log"&&(d.latCapture=Math.max(d.latCapture,1.95));const f=Math.cos(l),g=Math.sin(l),_=n==="straight"||n==="box"||n==="double_barrel"?10:n==="dfd"||n==="battleship"?24:22,m=this.terrain.getHeight(r,a),p=r-g*o,M=a-f*o,y=this.terrain.getHeight(p,M),v=r-g*(o*.5),R=a-f*(o*.5),T=this.terrain.getHeight(v,R),A=(m+y)*.5,C=Math.max(0,T-A),S=[];let x=1/0,w=-1/0,P=1/0,N=-1/0;for(let ut=0;ut<=_;ut++){const ht=ut/_,rt=ht*o;let _t=0;n==="c_rail"?_t=h*Math.sin(ht*Math.PI)*(o*.17+1.4):n==="s_rail"&&(_t=h*Math.sin(ht*Math.PI*2)*(o*.1+1.1));const gt=r+_t*f-rt*g,bt=a-_t*g-rt*f,I=m+(y-m)*ht+C,j=this.terrain.getHeight(gt,bt);let V=c;if(n==="rainbow"){const it=Math.min(3.8,2.2+o*.045);V=c*.9+Math.sin(ht*Math.PI)*it}else if(n==="dfd"){const it=Math.max(0,m-y),st=.16*it;let Rt=0;ht<.34?Rt=-(ht/.34)*st:ht<=.66?Rt=(ht-.5)*it:Rt=(1-ht)/.34*st,V=c+.65+Rt}else if(n==="battleship"){const it=Math.min(3.5,Math.max(2.2,Math.abs(y-m)*.35+.8));let st=0;ht<.28?st=ht/.28*it:ht<=.72?st=it:st=(1-ht)/.28*it,V=c*.85+st}else n==="box"&&(V=Math.max(.75,c*.72));const $=Math.max(I+V,j+.62);S.push(new D(gt,$,bt)),gt<x&&(x=gt),gt>w&&(w=gt),bt<P&&(P=bt),bt>N&&(N=bt)}const U=new Qt,H=new qe(S),B=Math.max(14,_*2),Y=e==="log"?this.logBarkMat:i==="cyan"?this.steelRailCyanMat:i==="magenta"?this.steelRailMagentaMat:i==="mint"?this.steelRailMintMat:this.steelRailMat;if(e==="log"){const ht=S.map(j=>new D(j.x,j.y-.52,j.z)),rt=new qe(ht),_t=new ot(new Ke(rt,B,.52,8,!1),this.logBarkMat);_t.castShadow=!0,_t.receiveShadow=!0,U.add(_t);const gt=S.map(j=>new D(j.x,j.y-.05,j.z)),bt=new qe(gt),I=new ot(new Ke(bt,B,.16,5,!1),this.steelRailMat);U.add(I)}else if(n==="box"||n==="battleship"){const ut=d.width*.5,ht=n==="battleship"?.55:.48,rt=[],_t=[];for(let I=0;I<S.length;I++){const j=S[I],V=S[Math.max(0,I-1)],$=S[Math.min(S.length-1,I+1)],it=$.x-V.x,st=$.z-V.z,Rt=Math.hypot(it,st)||1,Zt=-st/Rt,ce=it/Rt;if(rt.push(j.x-Zt*ut,j.y,j.z-ce*ut),rt.push(j.x+Zt*ut,j.y,j.z+ce*ut),rt.push(j.x-Zt*ut,j.y-ht,j.z-ce*ut),rt.push(j.x+Zt*ut,j.y-ht,j.z+ce*ut),I>0){const Ft=(I-1)*4,de=I*4;_t.push(Ft,Ft+1,de,Ft+1,de+1,de),_t.push(Ft+2,Ft,de+2,Ft,de,de+2),_t.push(Ft+1,Ft+3,de+1,Ft+3,de+3,de+1)}}const gt=new he;gt.setAttribute("position",new te(rt,3)),gt.setIndex(_t),gt.computeVertexNormals();const bt=new ot(gt,this.boxDeckMat);bt.castShadow=!0,bt.receiveShadow=!0,U.add(bt);for(const I of[-1,1]){const j=S.map(($,it)=>{const st=S[Math.max(0,it-1)],Rt=S[Math.min(S.length-1,it+1)],Zt=Rt.x-st.x,ce=Rt.z-st.z,Ft=Math.hypot(Zt,ce)||1,de=-ce/Ft,ke=Zt/Ft;return new D($.x+de*I*ut,$.y-.05,$.z+ke*I*ut)}),V=new qe(j);U.add(new ot(new Ke(V,B,.09,6,!1),Y))}}else if(n==="double_barrel")for(const ht of[-1,1]){const rt=S.map((bt,I)=>{const j=S[Math.max(0,I-1)],V=S[Math.min(S.length-1,I+1)],$=V.x-j.x,it=V.z-j.z,st=Math.hypot($,it)||1,Rt=-it/st,Zt=$/st;return new D(bt.x+Rt*ht*.34,bt.y-.14,bt.z+Zt*ht*.34)}),_t=new qe(rt),gt=new ot(new Ke(_t,B,.14,7,!1),Y);gt.castShadow=!0,U.add(gt)}else{const ht=S.map(I=>new D(I.x,I.y-.16,I.z)),rt=new qe(ht),_t=new ot(new Ke(rt,B,.16,7,!1),Y);_t.castShadow=!0,U.add(_t);const gt=S.map(I=>new D(I.x,I.y-.02,I.z)),bt=new qe(gt);U.add(new ot(new Ke(bt,B,.06,5,!1),this.deckMat))}if(e!=="log"){const ut=Math.max(3,Math.floor(o/7));for(let ht=0;ht<=ut;ht++){const rt=Math.round(ht/ut*(S.length-1)),_t=S[rt],gt=this.terrain.getHeight(_t.x,_t.z)-.7,bt=_t.y-(n==="box"||n==="battleship"?.35:.18),I=Math.max(.5,bt-gt),j=new ot(new on(.08,.11,I,6),this.steelPostMat);j.position.set(_t.x,gt+I*.5,_t.z),U.add(j)}}const z=S[0],et=S[Math.min(1,S.length-1)],lt=et.x-z.x,K=et.z-z.z,yt=Math.hypot(lt,K)||1,Dt=lt/yt,q=K/yt,tt=Math.atan2(-Dt,-q),pt=e==="log",ct=pt?9:4.4,It=z.x-Dt*(ct*.48),Nt=z.z-q*(ct*.48),kt=this.terrain.getHeight(It,Nt),ie=z.y-.03,Xt=n==="box"||n==="battleship"?d.width+.5:pt?3.8:1.8,ue=Math.max(pt?.85:.42,(ie-kt)*.72),O=new ot(new Wt(Xt,ue,ct),this.kickerMat);if(O.position.set(It,(kt+ie)*.5-(pt?.18:.25),Nt),O.rotation.order="YXZ",O.rotation.y=tt,O.rotation.x=Math.atan2(Math.max(pt?.65:.28,ie-kt),ct),O.castShadow=pt,O.receiveShadow=!0,U.add(O),pt){const ut=new ot(new Wt(Xt+.12,.22,.55),this.kickerLipMat);ut.position.set(z.x,z.y-.06,z.z),ut.rotation.y=tt,U.add(ut);const ht=-q,rt=Dt;for(const _t of[-1,1]){const gt=z.x+ht*_t*(Xt*.54),bt=z.z+rt*_t*(Xt*.54),I=this.terrain.getHeight(gt,bt),j=new ot(new on(.11,.13,2.5,6),this.steelRailMat);j.position.set(gt,I+1.15,bt),U.add(j);const V=new ot(new Wt(.65,.42,.08),this.kickerLipMat);V.position.set(gt-ht*_t*.3,I+2.15,bt-rt*_t*.3),V.rotation.y=tt,U.add(V)}}this.scene.add(U);const xe=[];for(let ut=0;ut<S.length-1;ut++){const ht=S[ut],rt=S[ut+1],_t=new D().subVectors(rt,ht),gt=_t.length()||1,bt=_t.clone().divideScalar(gt),I=Math.atan2(-bt.x,-bt.z),j=new D(Math.cos(I),0,-Math.sin(I)),V=new D().crossVectors(j,bt).normalize();V.y<0&&V.negate(),xe.push({a:ht,b:rt,tangent:bt,normal:V,rotY:I})}const Ht=xe[0],Vt=xe[xe.length-1],Lt=Math.hypot(Ht.tangent.x,Ht.tangent.z)||1,ee=Ht.tangent.x/Lt,At=Ht.tangent.z/Lt,L=Math.hypot(Vt.tangent.x,Vt.tangent.z)||1,E=Vt.tangent.x/L,G=Vt.tangent.z/L,J=S[0],Q=S[S.length-1],Z=48,Mt=18,ft=Math.min(x,Q.x+E*Z,J.x-ee*Mt)-13,xt=Math.max(w,Q.x+E*Z,J.x-ee*Mt)+13,qt=Math.min(P,Q.z+G*Z,J.z-At*Mt)-13,nt=Math.max(N,Q.z+G*Z,J.z-At*Mt)+13,vt={type:e,shape:n,label:d.label,pointsMult:d.mult,latCapture:d.latCapture,x:r,z:a,minX:x-2.5,maxX:w+2.5,endZ:P,maxZ:N,clearMinX:ft,clearMaxX:xt,clearMinZ:qt,clearMaxZ:nt,entryPt:J,entryDirX:ee,entryDirZ:At,entryRunwayLen:Mt,exitPt:Q,exitDirX:E,exitDirZ:G,exitRunwayLen:Z,length:o,rotY:l,cosY:f,sinY:g,points:S,segData:xe,curve:H,mesh:U};return this.rails.push(vt),vt}queryRailContact(t,e=null){let n=null,i=1/0;for(let r=0;r<this.rails.length;r++){const a=this.rails[r];if(t.z>a.maxZ+2.5||t.z<a.endZ-2.5||t.x<a.minX||t.x>a.maxX||(t.x-a.exitPt.x)*a.exitDirX+(t.z-a.exitPt.z)*a.exitDirZ>=-.05||(t.x-a.entryPt.x)*a.entryDirX+(t.z-a.entryPt.z)*a.entryDirZ<(a.type==="log"?-1.2:-.45))continue;const l=e===a?a.latCapture+.5:a.latCapture,h=l*l;a.segData.length-1;const u=Math.max(1,a.segData.length);for(let d=0;d<a.segData.length;d++){const f=a.segData[d],g=f.b.x-f.a.x,_=f.b.z-f.a.z,m=g*g+_*_;if(m<1e-6)continue;let p=((t.x-f.a.x)*g+(t.z-f.a.z)*_)/m;p<0?p=0:p>1&&(p=1);const M=f.a.x+g*p,y=f.a.z+_*p,v=t.x-M,R=t.z-y,T=v*v+R*R;if(T>h)continue;const A=f.a.y+(f.b.y-f.a.y)*p,C=t.y-A;C>1.6||C<-.78||T<i&&(i=T,n={rail:a,type:a.type,shape:a.shape,label:a.label,pointsMult:a.pointsMult,progress:Math.max(0,Math.min(1,(d+p)/u)),railTopY:A,centerX:M,centerZ:y,tangent:f.tangent,normal:f.normal,rotY:f.rotY})}}return n}_buildAbyssFloorMesh(t,e,n,i,r,a){const c=[],l=[];for(let u=0;u<=24;u++){const d=u/24,f=t-d*(t-e),g=this.terrain.getValleyCenterX(f),_=f*n-i;if(c.push(g-r,_,f),c.push(g+r,_,f),u>0){const m=(u-1)*2,p=m+1,M=m+2,y=m+3;l.push(m,p,M,p,y,M)}}const h=new he;return h.setAttribute("position",new te(c,3)),h.setIndex(l),h.computeVertexNormals(),new ot(h,a)}_addAbyssBackdrop(t,e,n,i){const r=new Qt,a=t-e;if(n===0){const o=new pi(1,1);for(let c=0;c<24;c++){const l=Math.sin(this.runSeed+c*37.1)*43758.5453,h=l-Math.floor(l),u=Math.sin(this.runSeed+c*91.3)*43758.5453,d=u-Math.floor(u),f=t-c/24*a,g=this.terrain.getValleyCenterX(f)+(h-.5)*115,_=f*i-34-d*16,m=new ot(o,this.cloudMat);m.position.set(g,_,f),m.scale.set(16+h*18,5+d*4.5,14+d*16),r.add(m)}}else if(n===1){r.add(this._buildAbyssFloorMesh(t+10,e-10,i,48,78,this.neonVoidMat));for(let o=0;o<16;o++){const c=Math.sin(this.runSeed+o*53.7)*43758.5453,l=c-Math.floor(c),h=t-o/16*a,u=o%2===0?1:-1,d=this.terrain.getValleyCenterX(h)+u*(32+l*28),f=h*i-38-l*10,g=new ot(this.spireGeo,this.crystalMat);g.position.set(d,f,h),g.scale.set(2.4,2.8,2.4),g.rotation.set(l*.3,l*3,u*.2),r.add(g)}}else if(n===2){r.add(this._buildAbyssFloorMesh(t+10,e-10,i,48,78,this.lavaMat));for(let o=0;o<14;o++){const c=Math.sin(this.runSeed+o*73.1)*43758.5453,l=c-Math.floor(c),h=t-o/14*a,u=o%2===0?1:-1,d=this.terrain.getValleyCenterX(h)+u*(32+l*26),f=h*i-40,g=new ot(this.spireGeo,this.rockMat);g.position.set(d,f,h),g.scale.set(3.2,3,3.2),r.add(g)}}else{r.add(this._buildAbyssFloorMesh(t+10,e-10,i,48,78,this.auroraVoidMat));for(let o=0;o<18;o++){const c=Math.sin(this.runSeed+o*61.9)*43758.5453,l=c-Math.floor(c),h=t-o/18*a,u=o%2===0?1:-1,d=this.terrain.getValleyCenterX(h)+u*(32+l*28),f=h*i-38-l*10,g=new ot(this.spireGeo,this.iceCrystalMat);g.position.set(d,f,h),g.scale.set(2.3,3.1,2.3),g.rotation.set(l*.25,l*3.1,u*.18),r.add(g)}}this.scene.add(r),this.decorations.push({z:e,mesh:r})}_addStagePortal(t,e,n){const i=this.terrain.getHeight(t,e),r=new Qt,a=16,o=13.5,c=n==="surf"?this.surfEdgeMat:this.kickerLipMat,l=new Wt(.95,o+6,.95);for(const u of[-1,1]){const d=new ot(l,this.deckFrameMat);d.position.set(t+u*a,i+o*.5-2,e),r.add(d);const f=new ot(new Wt(.35,o,1.05),c);f.position.set(t+u*(a-.35),i+o*.5,e),r.add(f)}const h=new ot(new Wt(a*2+1.2,1.1,1.1),c);h.position.set(t,i+o,e),r.add(h),this.scene.add(r),this.decorations.push({z:e,mesh:r})}_addSlalomGate(t,e,n,i=6.2,r=!0){const a=new Qt,o=r?n?this.kickerLipMat:this.surfEdgeMat:this.steelRailMat,c=[];for(const l of[-1,1]){const h=t+l*i,u=this.terrain.getHeight(h,e),d=new ot(new on(.12,.12,4.4,6),o);d.position.set(h,u+2,e),a.add(d),c.push(d);const f=new ot(new Wt(1.25,.82,.09),o);f.position.set(h-l*.62,u+3.6,e),a.add(f),c.push(f)}this.scene.add(a),this.decorations.push({z:e,mesh:a}),r&&this.slalomGates.push({x:t,z:e,halfWidth:i,passed:!1,missed:!1,meshes:c})}_addTrailRibbon(t){if(!t||t.length<2)return;const e=[],n=[],i=3.2;let r=0;for(let c=0;c<t.length-1;c++){const l=t[c],h=t[c+1],u=6;for(let d=0;d<=u;d++){if(c>0&&d===0)continue;const f=d/u,g=l.x+(h.x-l.x)*f,_=l.z+(h.z-l.z)*f,m=this.terrain.getHeight(g-i,_)+.14,p=this.terrain.getHeight(g+i,_)+.14;e.push(g-i,m,_),e.push(g+i,p,_),r>=2&&n.push(r-2,r-1,r,r-1,r+1,r),r+=2}}const a=new he;a.setAttribute("position",new te(e,3)),a.setIndex(n);const o=new ot(a,this.trailRibbonMat);this.scene.add(o),this.decorations.push({z:t[t.length-1].z,mesh:o})}_addForestSideRailPath(t,e,n,i,r){const a=i.length||22,c=e-42,l=c-a,h=l-52,u=this._sampleTrailX(t,e),d=this._sampleTrailX(t,(c+l)*.5),f=this._sampleTrailX(t,h),g=n*(16+Math.min(4,Math.max(0,(30-a)*.15))),_=d+g,p=-this.terrain.getValleySlopeX(c-a*.5)*.72;this._addRail({...i,x:_,z:c,rotY:p});const M=_-Math.sin(p)*a,y=[{x:u,z:e,halfWidth:6.5},{x:u+g*.55,z:e-20,halfWidth:6.8},{x:_,z:c,halfWidth:7.4},{x:(_+M)*.5,z:(c+l)*.5,halfWidth:7.4},{x:M,z:l,halfWidth:8.4},{x:M-g*.35,z:l-24,halfWidth:8.2},{x:f,z:h,halfWidth:6.8}];this._addTrailRibbon(y),r.push(y);const v=u+g*.42,R=e-12;this._addSlalomGate(v,R,n>0,5.2,!1)}_sampleTrailX(t,e){if(!t||t.length===0)return this.terrain.getValleyCenterX(e);if(e>=t[0].z)return t[0].x;for(let n=0;n<t.length-1;n++){const i=t[n],r=t[n+1];if(e<=i.z&&e>=r.z){const a=(i.z-e)/Math.max(.01,i.z-r.z);return i.x+(r.x-i.x)*a}}return t[t.length-1].x}_scatterTerrainStage(t,e,n,i){const{mode:r,stageIdx:a,diff:o=0}=i,c=r==="dense_timber"||r==="chute_slalom"?Math.max(6.2,11-o*4.2):Math.max(7.8,12.2-o*3.6),l=r==="dense_timber"?Math.min(14,Math.round(6+o*7.5)):r==="chute_slalom"?Math.min(13,Math.round(6+o*6.5)):r==="boulder_field"?Math.min(10,Math.round(5+o*5)):Math.round(5+o*3);for(let h=t;h>e;h-=c){const u=this.terrain.getValleyCenterX(h);for(let d=0;d<l;d++){const f=Math.sin(this.runSeed+h*17.31+d*83.7)*43758.5453,g=f-Math.floor(f),_=Math.sin(this.runSeed+h*31.19+d*127.3)*43758.5453,m=_-Math.floor(_);let p=(g-.5)*(re.CANYON_HALF_WIDTH*1.9);r==="powder_bowl"&&(p=(g>.5?1:-1)*(Math.max(15,25-o*8)+m*(re.CANYON_HALF_WIDTH-16)));const M=u+p,y=h+(m-.5)*6.5;let v=!1;const T=Math.max(5.6,(r==="chute_slalom"?7.8:r==="dense_timber"?9.4:9.6)-o*2.8);for(const x of n){if(y>x[0].z+8||y<x[x.length-1].z-10)continue;const w=this._sampleTrailX(x,y);if(Math.abs(M-w)<T){v=!0;break}}if(v||this._isNearAnyRamp(M,y,10))continue;const A=this.terrain.getHeight(M,y);if(m<(r==="boulder_field"?.68:r==="dense_timber"?.14:.24)){const x=r==="boulder_field"?1.8+g*2.8:1.4+g*1.9,w=new ot(this.rockGeo,this.rockMat);w.position.set(M,A+x*.45,y),w.scale.set(x*1.25,x*.95,x),w.rotation.set(g*3,m*6,g*2),w.castShadow=!0,w.receiveShadow=!0,this.scene.add(w),this.obstacles.push({type:"rock",x:M,y:A,z:y,radius:x*.88,height:x*1.15,mesh:w})}else{const x=this._createPineTree(.95+g*.85);x.position.set(M,A-1.15,y),this.scene.add(x),this.obstacles.push({type:"tree",x:M,y:A,z:y,radius:.95,height:7.5*(.95+g*.85),mesh:x})}}}}_nextPatternName(t){if(t===0)return"opening_drop";if(this.patternBag.length===0){this.patternBag=[...this.map.patterns];for(let e=this.patternBag.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[this.patternBag[e],this.patternBag[n]]=[this.patternBag[n],this.patternBag[e]]}}return this.patternBag.pop()}_spawnNextSetpiece(){const t=this.patternIndex++,e=this.nextSpawnZ,n=this.terrain.getValleyCenterX(e),i=c=>{const l=Math.sin(this.runSeed+t*91.7+c*41.3)*43758.5453;return l-Math.floor(l)},r=this._nextPatternName(t),a=i(9)>.5?1:-1;let o=130;if(r==="opening_drop"||r==="wedge_chain"){const c=r==="opening_drop",l=c?78:66+Math.round(i(1)*16),h=c?n+4.8:n+(i(2)-.5)*16;this._addRamp({type:"wedge",x:h,z:e,length:l,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(e-l*.5)*.72,lipLift:.95});const u=c?-1:a,d=e-l-17,f=this.terrain.getValleyCenterX(d)+u*6.5;this._addRing(f,this.terrain.getHeight(f,d)+8.8,d);const g=e-l-33,_=68+Math.round(i(3)*14),m=this.terrain.getValleyCenterX(g-_*.4)+u*12.5;this._addRamp({type:"wedge",x:m,z:g,length:_,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(g-_*.5)*.72,lipLift:1.05}),this._scatterForest(e-15,g-_-12),o=l+33+_+30}else if(r==="halfpipe_corridor"){const c=76+Math.round(i(1)*16),l=this.terrain.getValleyCenterX(e-c*.5),h=-this.terrain.getValleySlopeX(e-c*.5)*.72;this._addRamp({type:"right_ramp",x:l-21,z:e,length:c,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1.05}),this._addRamp({type:"left_ramp",x:l+21,z:e-8,length:c,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1.05});const u=e-26,d=this.terrain.getValleyCenterX(u);this._addRamp({type:"kicker",x:d,z:u,length:20,halfWidth:6,peakHeight:5.4,elevOffset:-.3,rotY:h,lipLift:0});const f=u-32,g=this.terrain.getValleyCenterX(f);this._addRing(g,this.terrain.getHeight(g,f)+9.4,f),this._scatterForest(e+5,e-c-22),o=c+38}else if(r==="slalom_weave"){let c=e,l=a;const h=this.map.id==="aurora"||this.map.id==="cyber"?4:3;for(let u=0;u<h;u++){const d=54+Math.round(i(u+2)*12),f=this.terrain.getValleyCenterX(c-d*.5),g=-this.terrain.getValleySlopeX(c-d*.5)*.7,_=f+l*(11.5+i(u+6)*3.5);if(this._addRamp({type:l>0?"left_ramp":"right_ramp",x:_,z:c,length:d,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:g+l*.06,lipLift:.95}),u<h-1){const m=c-d-14,p=this.terrain.getValleyCenterX(m);this._addRing(p,this.terrain.getHeight(p,m)+8.4,m)}c-=d+28,l*=-1}this._scatterForest(e+5,c-10),o=e-c+22}else if(r==="step_down_surf"){let c=e,l=a;const h=[3.6,1.4,-.4];for(let u=0;u<3;u++){const d=52+u*8,f=this.terrain.getValleyCenterX(c-d*.5),g=-this.terrain.getValleySlopeX(c-d*.5)*.72,_=u===2?"wedge":l>0?"left_ramp":"right_ramp",m=u===2?f:f+l*12;this._addRamp({type:_,x:m,z:c,length:d,halfWidth:10.2,peakHeight:12,elevOffset:h[u],rotY:g,lipLift:u===2?1.2:.75});const p=c-d-13,M=this.terrain.getValleyCenterX(p)-l*4;this._addRing(M,this.terrain.getHeight(M,p)+9.2+h[u]*.5,p),c-=d+26,l*=-1}this._scatterForest(e+5,c-10),o=e-c+20}else if(r==="sky_bridge"){const l=this.terrain.getValleyCenterX(e-23),h=-this.terrain.getValleySlopeX(e-46*.5)*.72;this._addRamp({type:"kicker",x:l,z:e,length:20,halfWidth:6.5,peakHeight:5.8,elevOffset:-.2,rotY:h,lipLift:0});const u=e-34,d=86,f=this.terrain.getValleyCenterX(u-d*.5),g=-this.terrain.getValleySlopeX(u-d*.5)*.72;this._addRamp({type:"wedge",x:f,z:u,length:d,halfWidth:9.6,peakHeight:11.4,elevOffset:3.4,rotY:g,lipLift:1.2});for(const p of[.35,.85]){const M=u-d*p,y=this.terrain.getValleyCenterX(M);this._addRing(y,this.terrain.getHeight(y,M)+14.5,M)}const _=u-32,m=this.terrain.getValleyCenterX(_)+a*22;this._addRamp({type:"kicker",x:m,z:_,length:19,halfWidth:6,peakHeight:5.5,elevOffset:-.3,rotY:g,lipLift:0}),this._scatterForest(e+5,u-d-18),o=34+d+36}else if(r==="ring_tunnel"){const l=a,h=this.terrain.getValleyCenterX(e-96*.5),u=-this.terrain.getValleySlopeX(e-96*.5)*.72;this._addRamp({type:l>0?"left_ramp":"right_ramp",x:h+l*12,z:e,length:96,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:u,lipLift:1.15});for(const d of[.22,.52,.82]){const f=96*d,g=e-f*Math.cos(u),_=h+l*12-l*4.5-f*Math.sin(u);this._addRing(_,this.terrain.getHeight(_,g)+7.2,g)}this._scatterForest(e+5,e-96-18),o=130}else if(r==="curved_spiral_surf"){const c=a;let l=this.terrain.getValleyCenterX(e)+c*14,h=e,u=-this.terrain.getValleySlopeX(h)*.7;const d=46;for(let f=0;f<3;f++){if(this._addRamp({type:c>0?"left_ramp":"right_ramp",x:l,z:h,length:d,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:u,lipLift:f===2?1.25:0}),f===1){const g=h-d*.5,_=l-c*4.8;this._addRing(_,this.terrain.getHeight(_,g)+8.5,g)}l-=Math.sin(u)*(d-2),h-=Math.cos(u)*(d-2),u-=c*.16}this._scatterForest(e+5,h-16),o=e-h+32}else if(r==="bridge_overpass"){const l=this.terrain.getValleyCenterX(e-42),h=-this.terrain.getValleySlopeX(e-84*.5)*.72;this._addRamp({type:"wedge",x:l,z:e-10,length:74,halfWidth:9.2,peakHeight:11,elevOffset:4.4,rotY:h,lipLift:1.2}),this._addRing(l,this.terrain.getHeight(l,e-48)+16.5,e-48),this._addRamp({type:"right_ramp",x:l-22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1}),this._addRamp({type:"left_ramp",x:l+22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:h,lipLift:1}),this._addRing(l,this.terrain.getHeight(l,e-78)+7.2,e-78),this._scatterForest(e+5,e-84-18),o=120}else if(r==="gap_transfer_chain"){let c=e,l=a;for(let h=0;h<4;h++){const d=this.terrain.getValleyCenterX(c-23);if(this._addRamp({type:"wedge",x:d+l*14,z:c,length:46,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:-this.terrain.getValleySlopeX(c-46*.5)*.72,lipLift:1.1}),h<3){const f=c-46-11,g=this.terrain.getValleyCenterX(f);this._addRing(g,this.terrain.getHeight(g,f)+8.8,f)}c-=68,l*=-1}this._scatterForest(e+5,c-14),o=e-c+22}else if(r==="double_decker_surf"){const l=a,h=this.terrain.getValleyCenterX(e-88*.5),u=-this.terrain.getValleySlopeX(e-88*.5)*.72;this._addRamp({type:l>0?"left_ramp":"right_ramp",x:h+l*14,z:e,length:88,halfWidth:11.4,peakHeight:13.6,elevOffset:-.5,rotY:u,lipLift:1.05}),this._addRamp({type:l>0?"left_ramp":"right_ramp",x:h+l*18,z:e-6,length:76,halfWidth:9,peakHeight:10.6,elevOffset:6.2,rotY:u,lipLift:1.2});for(const d of[.3,.72]){const f=e-88*d,g=h+l*12;this._addRing(g,this.terrain.getHeight(g,f)+14.5,f)}this._scatterForest(e+5,e-88-18),o=122}else if(r==="canyon_mega_kickers"){const c=-this.terrain.getValleySlopeX(e-35)*.72;for(let d=0;d<3;d++){const f=e-d*34,g=this.terrain.getValleyCenterX(f)+(d-1)*14*a;this._addRamp({type:"kicker",x:g,z:f,length:21,halfWidth:6.4,peakHeight:6,elevOffset:-.3,rotY:c,lipLift:0});const _=f-24,m=this.terrain.getValleyCenterX(_)+(d-1)*13*a;this._addRing(m,this.terrain.getHeight(m,_)+10.6,_)}const l=e-102,h=72,u=this.terrain.getValleyCenterX(l-h*.5);this._addRamp({type:"wedge",x:u,z:l,length:h,halfWidth:10.8,peakHeight:12.8,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(l-h*.5)*.72,lipLift:1.1}),this._scatterForest(e+5,l-h-15),o=102+h+34}else{const c=e,l=this.terrain.getValleyCenterX(c),h=-this.terrain.getValleySlopeX(c-20)*.72;this._addRamp({type:"kicker",x:l-15,z:c,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:h,lipLift:0}),this._addRamp({type:"kicker",x:l+15,z:c-10,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:h,lipLift:0});const u=c-46,d=90,f=this.terrain.getValleyCenterX(u-d*.5);this._addRamp({type:"wedge",x:f,z:u,length:d,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(u-d*.5)*.72,lipLift:1.25});const g=u-d-20,_=this.terrain.getValleyCenterX(g);this._addRing(_,this.terrain.getHeight(_,g)+9.8,g),this._scatterForest(e+5,g-15),o=46+d+42}this.nextSpawnZ-=o}_addRing(t,e,n){const i=new ot(this.ringGeo,this.ringMat);i.position.set(t,e,n),this.scene.add(i),this.rings.push({x:t,y:e,z:n,radius:5.4,collected:!1,mesh:i})}_addRamp(t){const{type:e,x:n,z:i,length:r,halfWidth:a,peakHeight:o,elevOffset:c=-.5,rotY:l=0,lipLift:h=1,floating:u=!1}=t,d=n-Math.sin(l)*r,f=i-Math.cos(l)*r,g=this.map.slopeGrade??re.SLOPE_GRADE,_=u?i*g+c:this.terrain.getHeight(n,i)+c,p=((u?f*g+c:this.terrain.getHeight(d,f)+c)-_)/r,M={type:e,x:n,y:_,z:i,endZ:Math.min(i,f),length:r,halfWidth:a,peakHeight:o,rotY:l,cosY:Math.cos(l),sinY:Math.sin(l),slopePerM:p,lipLift:h,floating:u,minLx:e==="right_ramp"?0:-a,maxLx:e==="left_ramp"?0:a,mesh:null};return M.mesh=this._buildRampMesh(M),this.scene.add(M.mesh),this.ramps.push(M),M}_evalRampSurfaceY(t,e,n){const i=Math.max(0,Math.min(1,n/t.length)),r=t.y+n*t.slopePerM;if(t.type==="kicker")return r+t.peakHeight*Math.pow(i,1.65);let a=0;if(i>.82&&t.lipLift>0){const l=(i-.82)/.18;a=t.lipLift*l*l}const o=Math.min(1,Math.abs(e)/t.halfWidth),c=t.peakHeight*(1-o);return r+c+a}_buildRampMesh(t){const e=new Qt,n=20,i=t.type==="kicker",r=(c,l,h)=>{const u=i?4:3,d=[],f=[],g=[];for(let M=0;M<=n;M++){const y=M/n*t.length;for(let v=0;v<=u;v++){const R=c+v/u*(l-c),T=this._evalRampSurfaceY(t,R,y),A=t.x+R*t.cosY-y*t.sinY,C=t.z-R*t.sinY-y*t.cosY;d.push(A,T,C),f.push(v/u,y/16)}}const _=u+1;for(let M=0;M<n;M++)for(let y=0;y<u;y++){const v=M*_+y,R=v+1,T=(M+1)*_+y,A=T+1;g.push(v,R,T,R,A,T)}const m=new he;m.setAttribute("position",new te(d,3)),m.setAttribute("uv",new te(f,2)),m.setIndex(g),m.computeVertexNormals();const p=new ot(m,h);return p.castShadow=!0,p.receiveShadow=!0,p},a=(c,l)=>{const h=[],u=[];for(let f=0;f<=n;f++){const g=f/n*t.length,_=this._evalRampSurfaceY(t,c,g),m=_-l,p=t.x+c*t.cosY-g*t.sinY,M=t.z-c*t.sinY-g*t.cosY;h.push(p,_,M),h.push(p,m,M)}for(let f=0;f<n;f++){const g=f*2,_=g+1,m=g+2,p=g+3;u.push(g,_,m,_,p,m)}const d=new he;return d.setAttribute("position",new te(h,3)),d.setIndex(u),d.computeVertexNormals(),new ot(d,i?this.kickerMat:this.surfBaseMat)},o=c=>{const l=t.type==="wedge"?[-t.halfWidth,0,t.halfWidth]:t.type==="right_ramp"?[0,t.halfWidth]:[-t.halfWidth,0],h=[],u=[],d=t.y+c*t.slopePerM-(t.floating?1.4:4);for(let g=0;g<l.length;g++){const _=l[g],m=this._evalRampSurfaceY(t,_,c),p=t.x+_*t.cosY-c*t.sinY,M=t.z-_*t.sinY-c*t.cosY;h.push(p,m,M),h.push(p,d,M)}for(let g=0;g<l.length-1;g++){const _=g*2,m=_+1,p=_+2,M=_+3;u.push(_,m,p,m,M,p)}const f=new he;return f.setAttribute("position",new te(h,3)),f.setIndex(u),f.computeVertexNormals(),new ot(f,t.floating?this.floatingHullMat:this.surfBaseMat)};if(i){e.add(r(-t.halfWidth,t.halfWidth,this.kickerMat)),e.add(a(-t.halfWidth,9)),e.add(a(t.halfWidth,9));const c=t.length,l=this._evalRampSurfaceY(t,0,c),h=t.x-c*t.sinY,u=t.z-c*t.cosY,d=new ot(new Wt(t.halfWidth*2,.35,.9),this.kickerLipMat);d.position.set(h,l-.1,u),d.rotation.y=t.rotY,e.add(d);for(const f of[-1,1]){const g=t.x+f*(t.halfWidth+.3)*t.cosY-c*t.sinY,_=t.z-f*(t.halfWidth+.3)*t.sinY-c*t.cosY,m=new ot(new on(.08,.08,3.2,6),this.kickerLipMat);m.position.set(g,l+1.4,_),e.add(m)}}else{const c=t.floating?1.5:6;if((t.type==="wedge"||t.type==="right_ramp")&&(e.add(r(0,t.halfWidth,this.surfIceMat)),e.add(a(t.halfWidth,c))),(t.type==="wedge"||t.type==="left_ramp")&&(e.add(r(-t.halfWidth,0,this.surfIceMat)),e.add(a(-t.halfWidth,c))),t.type!=="wedge"&&e.add(a(0,t.floating?t.peakHeight+1.4:t.peakHeight+6)),e.add(o(0)),e.add(o(t.length)),t.floating){const d=[];for(let g=0;g<=n;g++){const _=g/n*t.length,m=t.y+_*t.slopePerM-1.3,p=t.x-_*t.sinY,M=t.z-_*t.cosY;d.push(new D(p,m,M))}const f=new ot(new Ke(new qe(d),16,.24,6,!1),this.surfEdgeMat);e.add(f)}const l=[];for(let d=0;d<=n;d++){const f=d/n*t.length,g=this._evalRampSurfaceY(t,0,f)+.08,_=t.x-f*t.sinY,m=t.z-f*t.cosY;l.push(new D(_,g,m))}const h=new qe(l),u=new ot(new Ke(h,22,.2,6,!1),this.surfEdgeMat);e.add(u)}return e}queryRampContact(t,e=.9){let n=null,i=1/0;for(let r=0;r<this.ramps.length;r++){const a=this.ramps[r];if(t.z>a.z+6||t.z<a.endZ-6)continue;const o=t.x-a.x,c=t.z-a.z,l=o*a.cosY-c*a.sinY,h=-(o*a.sinY+c*a.cosY);if(h<-.5||h>(a.type==="kicker"?a.length:a.length+.4)||l<a.minLx-.5||l>a.maxLx+.5)continue;const u=Math.max(0,Math.min(a.length,h)),d=Math.max(a.minLx,Math.min(a.maxLx,l)),f=this._evalRampSurfaceY(a,d,u),g=.25;let _=d,m=d;a.type==="wedge"?d>=0?(_=Math.max(0,d-g),m=Math.min(a.maxLx,d+g)):(_=Math.max(a.minLx,d-g),m=Math.min(0,d+g)):(_=Math.max(a.minLx,d-g),m=Math.min(a.maxLx,d+g));const p=Math.max(.01,m-_),M=(this._evalRampSurfaceY(a,m,u)-this._evalRampSurfaceY(a,_,u))/p,y=Math.max(0,u-g),v=Math.min(a.length,u+g),R=Math.max(.01,v-y),T=(this._evalRampSurfaceY(a,d,v)-this._evalRampSurfaceY(a,d,y))/R,A=a.cosY,C=M,S=-a.sinY,x=-a.sinY,w=T,P=-a.cosY,N=w*S-P*C,U=P*A-x*S,H=x*C-w*A,B=Math.hypot(N,U,H)||1,Y=new D(N/B,U/B,H/B);Y.y<0&&Y.negate();const et=(t.y-f)*Y.y;if(et<=e&&et>=-2.4){const lt=Math.abs(et);if(lt<i){i=lt;let K=0;a.type!=="kicker"&&(a.type==="right_ramp"?K=1:a.type==="left_ramp"?K=-1:K=d>=0?1:-1),n={ramp:a,normal:Y,surfY:f,signedDist:et,penetration:e-et,u,lx:d,faceSide:K,isKicker:a.type==="kicker",nearExit:u>a.length*.88}}}}return n}checkRings(t){let e=null;for(const n of this.rings){if(n.collected)continue;if((t.x-n.x)**2+(t.y-n.y)**2+(t.z-n.z)**2<n.radius*n.radius){n.collected=!0,n.mesh.material=this.ringHitMat,e=n;break}}return e}checkObstacleCollision(t,e=.65){for(let n=0;n<this.obstacles.length;n++){const i=this.obstacles[n];if(Math.abs(t.z-i.z)>6||t.y>i.y+i.height)continue;const r=t.x-i.x,a=t.z-i.z,o=i.radius+e;if(r*r+a*a<o*o)return i}return null}_scatterForest(t,e){const n=this.getDifficultyAtZ((t+e)*.5),i=Math.max(9.5,16.5-n*5.5),r=this.map.treeDensity??4,a=Math.min(10,Math.round(Math.max(2,r-1)+n*4.5)),o=this.map.obstacleTheme||"alpine",c=Math.max(9.5,14-n*3.5);for(let l=t;l>e;l-=i){const h=this.terrain.getValleyCenterX(l);for(let u=0;u<a;u++){const d=Math.sin(this.runSeed+l*13.37+u*71.1)*43758.5453,f=d-Math.floor(d),g=Math.sin(this.runSeed+l*29.73+u*113.9)*43758.5453,_=g-Math.floor(g),m=(f-.5)*(re.CANYON_HALF_WIDTH*1.9),p=h+m,M=l+(_-.5)*10;if(M>-65&&Math.abs(m)<26||this._isNearAnyRamp(p,M,c))continue;const y=this.terrain.getHeight(p,M),v=_>.76;if(o==="crystal"&&!v){const R=.9+f*.95,T=new ot(this.spireGeo,this.crystalMat);T.position.set(p,y+3.2*R,M),T.scale.set(R,R*1.15,R),T.rotation.y=_*Math.PI,T.castShadow=!0,this.scene.add(T),this.obstacles.push({type:"crystal",x:p,y,z:M,radius:1.05*R,height:8.5*R,mesh:T})}else if(o==="arctic"&&_>.55&&!v){const R=.85+f*.8,T=new ot(this.spireGeo,this.iceCrystalMat);T.position.set(p,y+3*R,M),T.scale.set(R,R,R),T.rotation.y=_*Math.PI,T.castShadow=!0,this.scene.add(T),this.obstacles.push({type:"crystal",x:p,y,z:M,radius:1*R,height:8*R,mesh:T})}else if(v){const R=1.4+f*1.9,T=new ot(this.rockGeo,this.rockMat);T.position.set(p,y+R*.45,M),T.scale.set(R*1.2,R*(o==="canyon"?1.4:.85),R),T.rotation.set(f*3,_*6,f*2),T.castShadow=!0,T.receiveShadow=!0,this.scene.add(T),this.obstacles.push({type:"rock",x:p,y,z:M,radius:R*.9,height:R*(o==="canyon"?1.6:1.1),mesh:T})}else{const R=this._createPineTree(.85+f*.65);R.position.set(p,y-1.15,M),this.scene.add(R),this.obstacles.push({type:"tree",x:p,y,z:M,radius:.95,height:7.5*(.85+f*.65),mesh:R})}}}}_isNearAnyRamp(t,e,n){for(let i=0;i<this.ramps.length;i++){const r=this.ramps[i];if(e>r.z+n+14||e<r.endZ-n-18)continue;const a=t-r.x,o=e-r.z,c=a*r.cosY-o*r.sinY,l=-(a*r.sinY+o*r.cosY);if(l>-n-12&&l<r.length+n+18&&c>r.minLx-n&&c<r.maxLx+n)return!0}for(let i=0;i<this.rails.length;i++){const r=this.rails[i];if(t<r.clearMinX||t>r.clearMaxX||e<r.clearMinZ||e>r.clearMaxZ)continue;const a=t-r.exitPt.x,o=e-r.exitPt.z,c=a*r.exitDirX+o*r.exitDirZ;if(c>=-2&&c<=r.exitRunwayLen){const f=Math.abs(-a*r.exitDirZ+o*r.exitDirX),g=7+c/r.exitRunwayLen*4.5;if(f<=g)return!0}const l=t-r.entryPt.x,h=e-r.entryPt.z,u=-(l*r.entryDirX+h*r.entryDirZ);if(u>=-2&&u<=r.entryRunwayLen&&Math.abs(-l*r.entryDirZ+h*r.entryDirX)<=6.5)return!0;const d=6.2*6.2;for(let f=0;f<r.segData.length;f++){const g=r.segData[f],_=g.b.x-g.a.x,m=g.b.z-g.a.z,p=_*_+m*m||1;let M=((t-g.a.x)*_+(e-g.a.z)*m)/p;M<0?M=0:M>1&&(M=1);const y=t-(g.a.x+_*M),v=e-(g.a.z+m*M);if(y*y+v*v<d)return!0}}return!1}_createPineTree(t){const e=new Qt,n=new ot(this.trunkGeo,this.trunkMat);n.position.y=.7,n.castShadow=!0,e.add(n);const i=new ot(this.cone1Geo,this.pineMat);i.position.y=4,i.castShadow=!0,e.add(i);const r=new ot(this.cone2Geo,this.pineMat);r.position.y=6.2,r.castShadow=!0,e.add(r);const a=new ot(this.cone3Geo,this.pineSnowMat);return a.position.y=8.1,a.castShadow=!0,e.add(a),e.scale.setScalar(t),e}}class Gp{constructor(t,e){this.terrain=t,this.course=e,this.profile=or.snowboard,this.pos=new D,this.vel=new D,this.surfaceNormal=new D(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.railYaw=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.grindSide=1,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.onStartDeck=!0,this.strafeSync=0,this.speed=0,this.horizSpeed=0,this.speedGainRate=0,this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason="",this.onEvent=null,this.reset("snowboard")}setProfile(t){this.profile=or[t]||or.snowboard}reset(t){t&&this.setProfile(t);const e=this.course.getSpawnPoint();this.pos.copy(e),this.vel.set(0,-1.6,-17.5),this.surfaceNormal.set(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.onStartDeck=!!this.course.startPlatform,this.strafeSync=0,this.speedGainRate=0,this._resetAirTricks(),this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason=""}_resetAirTricks(){this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[]}_emit(t,e={}){this.onEvent&&this.onEvent(t,e)}step(t,e){if(this.crashed){this.vel.y-=re.GRAVITY*t,this.pos.addScaledVector(this.vel,t);const K=this.terrain.getHeight(this.pos.x,this.pos.z)+.65;this.pos.y<K&&(this.pos.y=K,this.vel.y=Math.max(0,-this.vel.y*.25),this.vel.x*=Math.max(0,1-4*t),this.vel.z*=Math.max(0,1-4*t)),this.speed=this.vel.length();return}this.prevState=this.state;const n=this.vel.length();this.difficulty=this.course.getDifficultyAtZ(this.pos.z),e.jumpPressed?this.jumpBuffer=Yt.JUMP_BUFFER_TIME:this.jumpBuffer>0&&(this.jumpBuffer=Math.max(0,this.jumpBuffer-t)),this.railCooldown>0&&(this.railCooldown=Math.max(0,this.railCooldown-t)),this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-t));const i=this.yaw;let r=0;e.mouseDeltaX!==0&&(r-=e.mouseDeltaX*Yt.MOUSE_SENSITIVITY);const a=(e.turnLeft?1:0)-(e.turnRight?1:0);a!==0&&(r+=a*Yt.TURN_BIND_YAWSPEED*t);let o=(e.right?1:0)-(e.left?1:0);e.touchActive&&Math.abs(e.touchX)>.08&&(o=e.touchX);const c=e.pointerLocked||e.mouseDrag||a!==0;if(!c&&Math.abs(o)>.05&&this.state!=="SURFING"&&this.state!=="GRINDING"){const K=this.state==="AIRBORNE"?e.touchActive?1.45:1.05:1.25;r-=o*K*t}this.yaw+=r,this.state!=="AIRBORNE"&&(this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)),this.yaw=Math.max(-1.42,Math.min(1.42,this.yaw)));const l=(this.yaw-i)/t,h=-Math.sin(this.yaw),u=-Math.cos(this.yaw),d=Math.cos(this.yaw),f=-Math.sin(this.yaw),g=this.railCooldown<=0?this.course.queryRailContact(this.pos,this.activeRail):null,_=g?null:this.course.queryStartPlatform(this.pos,.94),m=g||_?null:this.course.queryRampContact(this.pos,.94),p=this.terrain.getHeight(this.pos.x,this.pos.z),M=this.terrain.getNormal(this.pos.x,this.pos.z);let y=!1,v=!1,R=!1,T=!1;this.onStartDeck=!1;const A=this.state==="GRINDING"?14:5.5;if(g&&this.vel.y<=A){y=!0,this.activeRail=g.rail,this.railType=g.type,this.railShape=g.shape||"straight",this.railLabel=g.label||(g.type==="log"?"TIMBER LOG":"RAIL GRIND"),this.railPointsMult=g.pointsMult||1,this.railProgress=g.progress??0,this.railYaw=g.rotY;const K=Math.min(1,t*24);this.pos.x+=(g.centerX-this.pos.x)*K,this.pos.z+=(g.centerZ-this.pos.z)*K;const yt=g.railTopY+.88;this.state==="GRINDING"?this.pos.y=yt:this.pos.y+=(yt-this.pos.y)*Math.min(1,t*32),this.surfaceNormal.copy(g.normal)}else if(_&&this.vel.y<=6)T=!0,this.onStartDeck=!0,this.pos.y=_.surfY+.88,this.surfaceNormal.copy(_.normal);else if(m){const K=this.vel.dot(m.normal);m.isKicker&&this.kickerCooldown<=0?(K<8.5||this.prevOnKicker)&&(R=!0,T=!0,this.surfaceNormal.copy(m.normal),this.pos.y=m.surfY+.86,this._clipVelocity(m.normal,1)):!m.isKicker&&K<6.5&&(m.normal.y>=Yt.STANDABLE_NORMAL_Y?(T=!0,this.surfaceNormal.copy(m.normal),this.pos.y=Math.max(this.pos.y,m.surfY+.86)):(v=!0,this.surfaceNormal.copy(m.normal),this.surfFaceSide=m.faceSide,m.penetration>0&&this.pos.addScaledVector(m.normal,m.penetration)))}if(!y&&!v&&!T){const K=this.prevState==="GROUND"&&!this.onStartDeck&&this.vel.y<3.2,yt=K?Yt.GROUND_STICK_DIST:.96;if(this.pos.y<=p+yt&&this.vel.y<=6.5){T=!0,this.pos.y=p+.88,this.surfaceNormal.copy(M);const Dt=this.vel.dot(M);K&&Dt>0&&this.vel.addScaledVector(M,-Dt*.85)}}if(y){if(this.state==="AIRBORNE"&&this._handleLanding(!1,null),this.state!=="GRINDING"){this.grindTime=0,this.grindPoints=0,this.crouchBounce=Math.max(this.crouchBounce,.45);const K=this.pos.x-g.centerX;this.grindSide=K<0?-1:1,this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=4.5;const yt=Math.max(26,this.vel.length()+3);this.vel.copy(g.tangent).multiplyScalar(yt),this._emit("rail_start",{type:g.type})}this.surfaceNormal.copy(g.normal),this.state="GRINDING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0,this.grindTime+=t}else if(v)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!0,m),this.state="SURFING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime+=t;else if(T)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!1,m),this.state="GROUND",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0;else{if(this.state==="GRINDING"&&this._finishGrind(!0),this.prevOnKicker&&this.kickerCooldown<=0){const K=Math.hypot(this.vel.x,this.vel.z);this.vel.y=Math.min(Math.max(this.vel.y+1.8,K*.27),14.5),this.kickerCooldown=.18}if(this.state==="SURFING"&&this.surfTime>.14){const K=Math.hypot(this.vel.x,this.vel.z);this.vel.y>-2.5&&K>20&&(this.vel.y=Math.min(this.vel.y+Yt.SURF_LIP_LAUNCH_BOOST,11.5),this._emit("surf_launch",{speed:K}))}this.state="AIRBORNE",this.airTime+=t,this.surfTime=0,this.coyoteTimer=Math.max(0,this.coyoteTimer-t)}if(this.state==="GRINDING"&&g){const K=Math.min(Yt.MAX_SNOW_SPEED+10+this.difficulty*8,Math.max(26,this.vel.length()+6.5*t));this.vel.copy(g.tangent).multiplyScalar(K),this.pos.addScaledVector(this.vel,t),c||(this.yaw+=(this.railYaw-this.yaw)*Math.min(1,t*8)),this.grindPoints+=340*this.profile.trickMultiplier*this.railPointsMult*t,this.comboDecayTimer=4.5,this.strafeSync=Math.min(1,this.strafeSync+t*4),this.carveLean+=(o*.75-this.carveLean)*Math.min(1,t*10),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*10)}else if(this.state==="GROUND")this._stepGround(t,e,o,h,u,d,f,R),this.pos.addScaledVector(this.vel,t);else{this.vel.y-=.5*re.GRAVITY*t,this._sourceAirAccelerate(t,o,l,d,f,v),v&&this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE),this.pos.addScaledVector(this.vel,t);const K=this.course.queryRampContact(this.pos,.94);if(K&&!K.isKicker&&K.normal.y<Yt.STANDABLE_NORMAL_Y&&(K.penetration>0&&this.pos.addScaledVector(K.normal,K.penetration),this._clipVelocity(K.normal,Yt.SURF_OVERBOUNCE),this.surfaceNormal.copy(K.normal),this.surfFaceSide=K.faceSide),this.vel.y-=.5*re.GRAVITY*t,v||K&&!K.isKicker){const pt=K&&!K.isKicker?K.normal:this.surfaceNormal;this._clipVelocity(pt,Yt.SURF_OVERBOUNCE),this.strafeSync>.35&&(this.comboDecayTimer=Math.max(this.comboDecayTimer,3.5));const ct=-this.surfFaceSide*.85;this.carveLean+=(ct-this.carveLean)*Math.min(1,t*11),this.tuckAmount+=(.25-this.tuckAmount)*Math.min(1,t*8)}else this._stepAirTricks(t,e,o,l);const yt=Yt.AIR_DRAG_THRESHOLD-3+this.difficulty*9,Dt=Yt.MAX_VELOCITY-4+this.difficulty*14,q=this.vel.length();if(q>yt){const pt=q-yt,ct=v?Yt.SURF_RAMP_DRAG*t:Yt.AIR_HIGH_SPEED_DRAG*pt*t;this.vel.multiplyScalar(Math.max(.5,1-ct))}const tt=this.vel.length();tt>Dt&&this.vel.multiplyScalar(Dt/tt),this.vel.y>18.5&&(this.vel.y=18.5)}this.jumpBuffer>0&&this.coyoteTimer>0&&this._executeJump(R);const C=this.terrain.getValleyCenterX(this.pos.z),S=re.CANYON_HALF_WIDTH+18,x=this.pos.x-C;Math.abs(x)>S&&(this.pos.x=C+Math.sign(x)*S,this.vel.x=-Math.sign(x)*Math.max(6,Math.abs(this.vel.x)*.55));const w=this.terrain.getHeight(this.pos.x,this.pos.z);if(!this.onStartDeck&&this.pos.y<w+.86&&(this.pos.y=w+.86,this.vel.y<0)){const K=this.terrain.getNormal(this.pos.x,this.pos.z);this._clipVelocity(K,1)}const P=this.course.checkStageTransition(this.pos.z);if(P){const K=P.zone==="downhill",Dt=Math.round((K?1200:500)*(1+this.difficulty*.85));this.score+=Dt,this.comboMultiplier=Math.min(8,this.comboMultiplier+(K?.5:.25)),this.comboDecayTimer=5.5,this._emit("stage_transition",{...P,bonus:Dt})}else if(this.course.map.mode!=="staged"){const K=Math.floor(this.distance/700)+1;if(K>this.lastEndlessZone){this.lastEndlessZone=K;const yt=Math.round(400*K);this.score+=yt,this._emit("zone_level_up",{level:K,bonus:yt})}}const N=this.course.checkRings(this.pos);if(N){const yt=this.vel.clone().normalize();this.vel.addScaledVector(yt,6.8),this.vel.y=Math.min(Math.max(this.vel.y+1.8,4.4),12),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5;const Dt=Math.round(400*this.comboMultiplier);this.score+=Dt,this._emit("ring",{points:Dt,pos:N})}const U=this.course.checkSlalomGates(this.pos);if(U)if(U.hit){this.trailStreak++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.15),this.comboDecayTimer=4.5;const K=140+Math.min(this.trailStreak,8)*45,yt=Math.round(K*this.comboMultiplier);this.score+=yt;const Dt=this.vel.length();if(Dt>4&&Dt<Yt.MAX_SNOW_SPEED+6){const q=this.vel.clone().normalize();this.vel.addScaledVector(q,2.2)}this._emit("trail_gate",{streak:this.trailStreak,points:yt})}else this.trailStreak=0;const H=this.course.getAbyssKillInfo(this.pos);if(H&&this.pos.y<H.killY){this._triggerCrash(H.reason);return}const B=this.course.checkObstacleCollision(this.pos,.62);if(B){const K=B.type==="tree"?"CLIPPED A PINE TREE":B.type==="crystal"?"SHATTERED A CRYSTAL SPIRE":"SMASHED A BOULDER";this._triggerCrash(K);return}this.speed=this.vel.length(),this.horizSpeed=Math.hypot(this.vel.x,this.vel.z);const Y=(this.speed-n)/t*re.UPS_SCALE;this.speedGainRate+=(Y-this.speedGainRate)*Math.min(1,t*8);const z=this.speed*3.6;z>this.topSpeedKmh&&(this.topSpeedKmh=z);const et=Math.max(this.distance,-this.pos.z),lt=et-this.distance;if(this.distance=et,lt>0){const K=this.state==="SURFING"?2.6:1;this.score+=lt*1.6*this.comboMultiplier*K}this.comboDecayTimer>0&&(this.comboDecayTimer-=t,this.comboDecayTimer<=0&&this.state==="GROUND"&&(this.comboMultiplier=Math.max(1,this.comboMultiplier-.35*t))),this.prevOnKicker=R,this.crouchBounce=Math.max(0,this.crouchBounce-t*3.8)}_sourceAirAccelerate(t,e,n,i,r,a){let o=!1;if(Math.abs(e)>.06){const c=Math.sign(e),l=Math.min(1,Math.abs(e));if(a){const h=l>.2?1:l/.2,u=i*c,d=r*c,f=Yt.AIR_WISH_SPEED*h,g=Math.min(f,Yt.AIR_SPEED_CAP),_=this.vel.x*u+this.vel.z*d,m=g-_;if(c===-this.surfFaceSide&&h>.45){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.5);const p=this.vel.length();if(p<Yt.GROOVE_SPEED){const M=1-p/Yt.GROOVE_SPEED,y=(.35+.65*M)*M*Yt.LOW_END_SURF_BOOST;let v=this.vel.x,R=this.vel.y,T=this.vel.z;p<6&&(v=0,R=-.25,T=-1);const A=Math.hypot(v,R,T)||1;this.vel.x+=v/A*y*t,this.vel.y+=R/A*y*t,this.vel.z+=T/A*y*t}}if(m>0){let M=Yt.SV_AIRACCELERATE*this.profile.airAccelScale*f*t;M>m&&(M=m),this.vel.x+=M*u,this.vel.z+=M*d}}else{const h=Math.hypot(this.vel.x,this.vel.z);if(h<8){const u=i*e,d=r*e;this.vel.x+=u*22*t,this.vel.z+=d*22*t}else{const u=c<0&&n>.06||c>0&&n<-.06,d=Math.abs(n),g=(.95+(u?Math.min(d,2.2)*.55:0))*this.profile.airAccelScale*l,_=-c*g*t,m=Math.cos(_),p=Math.sin(_),M=this.vel.x*m+this.vel.z*p,y=-this.vel.x*p+this.vel.z*m;if(this.vel.x=M,this.vel.z=y,u){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.2);const v=Math.min(1,d/.85)*(d>4.5?.5:1),A=6.4*(1+Math.max(0,1-h/Yt.GROOVE_SPEED)*Yt.LOW_END_AIR_BONUS)*v*l*this.profile.airAccelScale*t,C=1/h;this.vel.x+=this.vel.x*C*A,this.vel.z+=this.vel.z*C*A}}}}o||(this.strafeSync=Math.max(0,this.strafeSync-t*3))}_stepAirTricks(t,e,n,i){if(this.airTime>.08){this.trickSpinAccum+=Math.abs(i)*t;const a=(e.forward?1:0)-(e.back?1:0);if(a!==0)this.trickFlipDir=a,this.trickFlipAngle+=a*this.profile.flipRate*t;else{const c=Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle));Math.abs(c)<1.05&&(this.trickFlipAngle-=c*Math.min(1,t*9.5))}const o=Math.floor((Math.abs(this.trickFlipAngle)+.55)/(Math.PI*2));if(o>this.trickFlipsDone){this.trickFlipsDone=o;const c=this.trickFlipDir>0?"FRONTFLIP":"BACKFLIP";this.pendingTrickLabels.push(o>1?`${o}x ${c}`:c),this.pendingTrickPoints+=Math.round(450*this.profile.trickMultiplier),this._emit("trick_pop",{label:c})}if(e.grab){if(!this.isGrabbing){this.isGrabbing=!0;const c=this.profile.grabs,l=Math.floor(Math.abs(this.pos.z*.13+this.airTime*7))%c.length;this.activeGrabName=c[l],this.pendingTrickLabels.includes(this.activeGrabName)||this.pendingTrickLabels.push(this.activeGrabName),this._emit("trick_pop",{label:this.activeGrabName})}this.grabDuration+=t,this.pendingTrickPoints+=260*this.profile.trickMultiplier*t}else this.isGrabbing=!1}const r=n*.55;this.carveLean+=(r-this.carveLean)*Math.min(1,t*7),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*6)}_stepGround(t,e,n,i,r,a,o,c){const l=this.surfaceNormal;this.vel.y-=re.GRAVITY*t,this._clipVelocity(l,1);const h=Yt.SNOW_CARVE_GRIP*this.profile.carveGrip,u=Yt.SNOW_STEER_ACCEL*this.profile.carveGrip;n!==0&&(this.vel.x+=a*n*u*t,this.vel.z+=o*n*u*t);const d=Math.hypot(this.vel.x,this.vel.z);if(d>2){const y=i*d,v=r*d,R=Math.min(1,h*.28*t);this.vel.x+=(y-this.vel.x)*R,this.vel.z+=(v-this.vel.z)*R}const f=Yt.GROOVE_SPEED-2+this.difficulty*7,g=Yt.MAX_SNOW_SPEED-3+this.difficulty*10,_=this.vel.length();if(!this.onStartDeck&&!e.back&&_<f){const y=1-_/f,v=Yt.LOW_END_SNOW_BOOST*Math.pow(y,.85);this.vel.x+=i*v*t,this.vel.z+=r*v*t}if(this.onStartDeck)this.vel.z-=7*t,this.vel.z<-23&&(this.vel.z=-23);else if(e.forward){const y=Yt.TUCK_BOOST*this.profile.tuckBonus;this.vel.x+=i*y*t,this.vel.z+=r*y*t}else if(e.back&&!c){const y=Math.max(0,1-Yt.BRAKE_DRAG*t);this.vel.x*=y,this.vel.z*=y}this.vel.z>-16&&(this.vel.z-=20*t),c&&(this.vel.x+=i*6.5*t,this.vel.z+=r*6.5*t),this._clipVelocity(l,1);const m=this.vel.length();if(m>18){const y=Math.min(1,(m-18)/18),v=Yt.SNOW_BASE_DRAG*m*y*t;this.vel.multiplyScalar(Math.max(0,1-v))}m>g&&!c&&this.vel.multiplyScalar(1-1.15*t),this.strafeSync=Math.max(0,this.strafeSync-t*4);const p=n*.78;this.carveLean+=(p-this.carveLean)*Math.min(1,t*11);const M=e.forward?1:e.back?-.35:0;this.tuckAmount+=(M-this.tuckAmount)*Math.min(1,t*9)}_finishGrind(t){const e=this.railShape==="rainbow"||this.railShape==="battleship";if(this.grindPoints>35){const n=Math.round(this.grindPoints*this.comboMultiplier);this.score+=n,n>this.bestCombo&&(this.bestCombo=n);const i=this.railLabel||(this.railType==="log"?"LOG SLIDE":"RAIL GRIND");this._emit("rail_end",{points:n,label:i,type:this.railType})}t&&this.grindTime>.12&&(this.vel.y=e?Math.max(this.vel.y+4,5.8):Math.max(this.vel.y+3.2,4.5)),this.railCooldown=Math.max(this.railCooldown,.24),this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0}_executeJump(t){this.jumpBuffer=0,this.coyoteTimer=0;const e=this.profile.jumpImpulse;if(this.state==="GRINDING"){const n=this.railProgress,i=this.railPointsMult||1;if(this._finishGrind(!1),this.railCooldown=.3,n>=.7){this.vel.y=Math.min(Math.max(this.vel.y+e*1.15,e*1.32),17.8);const r=Math.hypot(this.vel.x,this.vel.z);r>1&&(this.vel.x+=this.vel.x/r*4.2,this.vel.z+=this.vel.z/r*4.2),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5.5;const a=Math.round(600*this.comboMultiplier*i);this.score+=a,a>this.bestCombo&&(this.bestCombo=a),this._emit("rail_pop_bonus",{tier:"perfect",points:a})}else if(n>=.45){this.vel.y=Math.min(Math.max(this.vel.y+e*.96,e*1.12),15.8);const r=Math.round(250*this.comboMultiplier*i);this.score+=r,this._emit("rail_pop_bonus",{tier:"good",points:r})}else this.vel.y=Math.min(Math.max(this.vel.y+e*.85,e*.95),14.5)}else this.state==="SURFING"?(this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e*.8),14.8),this.vel.x+=this.surfaceNormal.x*3.5,this.vel.z+=this.surfaceNormal.z*1.6):t?(this.kickerCooldown=.24,this.prevOnKicker=!1,this.vel.y=Math.min(Math.max(this.vel.y+e*.62,e*1.02),16)):this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e),14);this.state="AIRBORNE",this.crouchBounce=.7,this._emit("jump",{speed:this.vel.length()})}_handleLanding(t,e){const n=this.airTime;this.crouchBounce=Math.min(1,.35+n*.45);const i=Math.abs(Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle)));if(n>.35&&i>1.22){this._triggerCrash("LANDED UPSIDE DOWN");return}const r=this.trickSpinAccum*180/Math.PI,a=Math.floor((r+40)/180)*180;if(a>=180&&n>.32&&(this.pendingTrickLabels.unshift(`${a}° SPIN`),this.pendingTrickPoints+=Math.round(a*1.35*this.profile.trickMultiplier)),t&&n>.24){const o=Math.abs(this.vel.dot(this.surfaceNormal)),c=this.vel.length();this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE);const l=this.vel.length();if(l>1&&o<c*.72){const h=Math.min(Yt.MAX_VELOCITY,c*.985+1.8);if(h>l&&this.vel.multiplyScalar(h/l),e&&e.ramp!==this.lastRampId){this.lastRampId=e.ramp,this.surfChainCount++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.35),this.comboDecayTimer=5;const d=Math.round(250*this.comboMultiplier);this.pendingTrickPoints+=d,this.pendingTrickLabels.push(this.surfChainCount>1?`SURF CHAIN x${this.surfChainCount}`:"CLEAN SURF BOARD"),this._emit("surf_catch",{chain:this.surfChainCount,points:d})}}}else t||(this._clipVelocity(this.surfaceNormal,1),this.surfChainCount=0,this.lastRampId=null);if(this.pendingTrickPoints>25){const o=Math.round(this.pendingTrickPoints*this.comboMultiplier);this.score+=o,o>this.bestCombo&&(this.bestCombo=o),this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=5.5,this._emit("trick_banked",{points:o,labels:[...this.pendingTrickLabels],multiplier:this.comboMultiplier})}else n>.45&&this._emit("land_soft",{airDuration:n});if(Math.abs(this.trickSpinAccum)>1.8){const o=Math.atan2(-this.vel.x,-this.vel.z);this.yaw=Math.max(-1.2,Math.min(1.2,o))}this._resetAirTricks()}_triggerCrash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.vel.y=Math.max(this.vel.y,7.5),this.vel.x*=.45,this.vel.z*=.45,this._emit("crash",{reason:t}))}_clipVelocity(t,e=1){const n=this.vel.dot(t)*e;n<0&&(this.vel.x-=t.x*n,this.vel.y-=t.y*n,this.vel.z-=t.z*n);const i=this.vel.dot(t);i<0&&(this.vel.x-=t.x*i,this.vel.y-=t.y*i,this.vel.z-=t.z*i)}getLiveTrickSummary(){if(this.state!=="AIRBORNE"||this.airTime<.2)return null;const t=[...this.pendingTrickLabels];let e=this.pendingTrickPoints;const n=this.trickSpinAccum*180/Math.PI,i=Math.floor((n+40)/180)*180;return i>=180&&(t.unshift(`${i}° SPIN`),e+=Math.round(i*1.35*this.profile.trickMultiplier)),e<20&&t.length===0?null:{points:Math.round(e*this.comboMultiplier),labels:t}}}class Hp{constructor(t){this.scene=t,this.root=new Qt,this.tiltGroup=new Qt,this.spinGroup=new Qt,this.flipGroup=new Qt,this.flourishGroup=new Qt,this.root.add(this.tiltGroup),this.tiltGroup.add(this.spinGroup),this.spinGroup.add(this.flipGroup),this.flipGroup.add(this.flourishGroup),this.scene.add(this.root),this.riderType="snowboard",this.parts={},this._currentUp=new D(0,1,0),this._targetQuat=new _i,this._worldUp=new D(0,1,0),this._crashTumble=new D,this.ringTrick=null,this._trickBag=[],this._grindYaw=0,this._grindTime=0,this.setRiderType("snowboard")}triggerRingTrick(){if(this._trickBag.length===0){this._trickBag=[{id:"cork360",name:"CORK 360",duration:.48},{id:"barrelRoll",name:"BARREL ROLL",duration:.46},{id:"tailWhip",name:"TAIL WHIP",duration:.48},{id:"superman",name:"SUPERMAN",duration:.5},{id:"heli720",name:"HELI 720",duration:.52},{id:"mistyFlip",name:"MISTY FLIP",duration:.52}];for(let e=this._trickBag.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[this._trickBag[e],this._trickBag[n]]=[this._trickBag[n],this._trickBag[e]]}}const t=this._trickBag.pop();return this.ringTrick={...t,elapsed:0,dir:Math.random()>.5?1:-1},t.name}clearRingTrick(){this.ringTrick=null,this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0)}setRiderType(t){for(this.riderType=t,this._grindYaw=0,this._grindTime=0,this.clearRingTrick();this.flourishGroup.children.length>0;){const e=this.flourishGroup.children[0];this.flourishGroup.remove(e)}t==="skier"?this._buildSkier():this._buildSnowboarder()}_buildSnowboarder(){const t=new Qt,e=new Ot({color:1055789,roughness:.25,metalness:.3}),n=new Ot({color:3729663,emissive:2017535,emissiveIntensity:.7,roughness:.2}),i=new Ot({color:16730460,roughness:.55,flatShading:!0}),r=new Ot({color:1977405,roughness:.75}),a=new Ot({color:16054524,roughness:.3}),o=new Ot({color:3729663,emissive:1681112,emissiveIntensity:.45,roughness:.1,metalness:.6}),c=new Ot({color:1318185,roughness:.7}),l=new Qt,h=new ot(new Wt(.46,.08,1.95),e);h.position.y=.06,h.castShadow=!0,l.add(h);const u=new ot(new Wt(.05,.09,1.92),n);u.position.set(-.23,.06,0),l.add(u);const d=new ot(new Wt(.05,.09,1.92),n);d.position.set(.23,.06,0),l.add(d);const f=new ot(new Wt(.44,.07,.34),n);f.position.set(0,.12,-1.08),f.rotation.x=.34,l.add(f);const g=new ot(new Wt(.44,.07,.34),n);g.position.set(0,.12,1.08),g.rotation.x=-.34,l.add(g),t.add(l);const _=new Qt;_.rotation.y=1.08,t.add(_);const m=new Wt(.22,.62,.22),p=new ot(m,r);p.position.set(-.22,.4,0),p.rotation.z=.12,p.castShadow=!0,_.add(p);const M=new ot(m,r);M.position.set(.22,.4,0),M.rotation.z=-.12,M.castShadow=!0,_.add(M);const y=new Qt;y.position.set(0,.72,0),_.add(y);const v=new ot(new Wt(.54,.62,.32),i);v.position.y=.32,v.castShadow=!0,y.add(v);const R=new ot(new Wt(.36,.44,.18),r);R.position.set(0,.34,.22),y.add(R);const T=new Qt;T.position.set(0,.78,0),T.rotation.y=-.82,y.add(T);const A=new ot(new pi(.24,1),a);A.castShadow=!0,T.add(A);const C=new ot(new Wt(.32,.12,.14),o);C.position.set(0,.02,-.18),T.add(C);const S=new Wt(.16,.54,.16),x=new Qt;x.position.set(-.34,.52,0);const w=new ot(S,i);w.position.y=-.22,w.castShadow=!0;const P=new ot(new Wt(.16,.14,.16),c);P.position.y=-.5,x.add(w,P),y.add(x);const N=new Qt;N.position.set(.34,.52,0);const U=new ot(S,i);U.position.y=-.22,U.castShadow=!0;const H=new ot(new Wt(.16,.14,.16),c);H.position.y=-.5,N.add(U,H),y.add(N),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,boardGroup:l,body:_,torsoGroup:y,armL:x,armR:N,headGroup:T}}_buildSkier(){const t=new Qt,e=new Ot({color:926781,roughness:.25,metalness:.35}),n=new Ot({color:16760379,emissive:16751872,emissiveIntensity:.5,roughness:.25}),i=new Ot({color:1745919,roughness:.45,flatShading:!0}),r=new Ot({color:1450544,roughness:.72}),a=new Ot({color:1318187,roughness:.3}),o=new Ot({color:16754470,emissive:16740096,emissiveIntensity:.55,roughness:.12,metalness:.5}),c=new Ot({color:14411765,metalness:.6,roughness:.3}),l=S=>{const x=new Qt;x.position.set(S,.05,0);const w=new ot(new Wt(.15,.06,2.05),e);w.castShadow=!0,x.add(w);const P=new ot(new Wt(.15,.05,.3),n);P.position.set(0,.06,-1.12),P.rotation.x=.38,x.add(P);const N=new ot(new Wt(.15,.05,.24),n);return N.position.set(0,.05,1.08),N.rotation.x=-.32,x.add(N),x},h=l(-.22),u=l(.22);t.add(h,u);const d=new Qt;t.add(d);const f=new Wt(.2,.64,.22),g=new ot(f,r);g.position.set(-.2,.4,.04),g.rotation.x=-.18,g.castShadow=!0,d.add(g);const _=new ot(f,r);_.position.set(.2,.4,.04),_.rotation.x=-.18,_.castShadow=!0,d.add(_);const m=new Qt;m.position.set(0,.72,0),d.add(m);const p=new ot(new Wt(.52,.6,.32),i);p.position.y=.32,p.castShadow=!0,m.add(p);const M=new ot(new Wt(.54,.1,.34),n);M.position.y=.42,m.add(M);const y=new Qt;y.position.set(0,.76,-.04),m.add(y);const v=new ot(new pi(.23,1),a);v.castShadow=!0,y.add(v);const R=new ot(new Wt(.32,.12,.14),o);R.position.set(0,.02,-.18),y.add(R);const T=S=>{const x=new Qt;x.position.set(S*.33,.52,0);const w=new ot(new Wt(.15,.52,.15),i);w.position.y=-.22,w.castShadow=!0,x.add(w);const P=new ot(new on(.018,.014,1.35,5),c);return P.position.set(0,-.45,.48),P.rotation.x=1.25,x.add(P),x},A=T(-1),C=T(1);m.add(A,C),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,skiL:h,skiR:u,body:d,torsoGroup:m,armL:A,armR:C,headGroup:y}}update(t,e){this.root.position.copy(t.pos);const n=t.state==="AIRBORNE"?this._worldUp:t.surfaceNormal,i=t.state==="GRINDING"?22:t.state==="SURFING"?14:9;this._currentUp.lerp(n,Math.min(1,e*i)).normalize(),this._targetQuat.setFromUnitVectors(this._worldUp,this._currentUp),this.tiltGroup.quaternion.copy(this._targetQuat);const r=t.state==="GRINDING";if(r)this._grindTime+=e,this._wasGrinding=!0,this._lastRailYaw=t.railYaw,this._railExitOffset=0;else{if(this._wasGrinding){const A=(this._lastRailYaw||0)-t.yaw;this._railExitOffset=Math.atan2(Math.sin(A),Math.cos(A)),this._wasGrinding=!1}this._railExitOffset&&(this._railExitOffset*=Math.exp(-12*e),Math.abs(this._railExitOffset)<.002&&(this._railExitOffset=0)),this._grindTime=0}const a=t.grindSide||1,o=r?this.riderType==="skier"?a*1.42:-1.36:0;this._grindYaw+=(o-this._grindYaw)*Math.min(1,e*(r?18:14));const c=r?t.railYaw:t.yaw;if(this.spinGroup.rotation.y=c+(this._railExitOffset||0)+this._grindYaw,t.crashed){this._grindYaw=0,this._wasGrinding=!1,this._railExitOffset=0,this.clearRingTrick(),this._crashTumble.x+=e*7.5,this._crashTumble.z+=e*5.2,this.flipGroup.rotation.set(this._crashTumble.x,0,this._crashTumble.z);return}else this._crashTumble.set(0,0,0);const l=t.state==="AIRBORNE"?-t.trickFlipAngle:0,h=r?0:-t.carveLean*.42;this.flipGroup.rotation.set(l,0,h);const{body:u,torsoGroup:d,armL:f,armR:g,skiL:_,skiR:m,boardGroup:p,headGroup:M}=this.parts,y=r?.18+Math.sin(this._grindTime*11)*.025:0,v=t.crouchBounce*.22+(t.isGrabbing?.26:0)+y;u.position.y=-v;const R=r?Math.sin(this._grindTime*9.5)*.13-t.carveLean*.26:0,T=-t.tuckAmount*(this.riderType==="skier"?.68:.35);if(r&&this.riderType==="skier"?(d.rotation.x=-.14+R*.85,d.rotation.z=a*.08+Math.sin(this._grindTime*7.5)*.07):(d.rotation.x=T-(t.isGrabbing?.45:0)-(r?.16:0),d.rotation.z=R),M)if(r){const A=this.riderType==="snowboard"?-(1.08+this._grindYaw):-this._grindYaw;M.rotation.y=Math.max(-1.45,Math.min(1.45,A))}else M.rotation.y=this.riderType==="snowboard"?-.82:0;if(this.riderType==="snowboard")if(p.rotation.set(0,0,0),r)f.rotation.set(.18+R*.5,0,-1.32+R*1.1),g.rotation.set(-.18-R*.5,0,1.32+R*1.1);else if(t.isGrabbing)f.rotation.set(.7,0,-.35),g.rotation.set(.9,0,.45),p.rotation.z=.28;else if(t.state==="SURFING")f.rotation.set(.15,0,-1.05),g.rotation.set(-.15,0,1.05);else{const A=t.carveLean*.45;f.rotation.set(0,0,-.55-A),g.rotation.set(0,0,.55-A)}else if(r)_.rotation.set(0,0,0),m.rotation.set(0,0,0),f.rotation.set(.14+R*.55,0,-1.28+R*1.1),g.rotation.set(-.14-R*.55,0,1.28+R*1.1);else if(t.isGrabbing)t.activeGrabName==="SPREAD EAGLE"?(f.rotation.set(0,0,-1.45),g.rotation.set(0,0,1.45),_.rotation.set(0,.28,-.35),m.rotation.set(0,-.28,.35)):(f.rotation.set(.85,0,-.2),g.rotation.set(.85,0,.2),_.rotation.set(.25,-.38,.15),m.rotation.set(-.15,.38,-.15));else{const A=Math.max(0,t.tuckAmount);f.rotation.set(.4+A*.5,0,-.35+A*.25),g.rotation.set(.4+A*.5,0,.35-A*.25);const C=-t.carveLean*.25;_.rotation.set(0,0,C),m.rotation.set(0,0,C)}this._applyRingTrickFlourish(e)}_applyRingTrickFlourish(t){if(!this.ringTrick){this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0);return}this.ringTrick.elapsed+=t;const e=this.ringTrick.elapsed/this.ringTrick.duration;if(e>=1){this.clearRingTrick();return}const n=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,i=Math.sin(e*Math.PI),r=this.ringTrick.dir,a=this.ringTrick.id,{body:o,torsoGroup:c,armL:l,armR:h,skiL:u,skiR:d,boardGroup:f}=this.parts;this.flourishGroup.position.set(0,i*.45,0),this.flourishGroup.rotation.set(0,0,0),a==="cork360"?(this.flourishGroup.rotation.set(i*.48,r*n*Math.PI*2,r*i*.55),l.rotation.set(.9*i,0,-.85*i),h.rotation.set(.9*i,0,.85*i),o.position.y-=i*.16):a==="barrelRoll"?(this.flourishGroup.rotation.set(0,0,r*n*Math.PI*2),o.position.y-=i*.22,l.rotation.set(.6,0,-.2),h.rotation.set(.6,0,.2)):a==="tailWhip"?(this.flourishGroup.rotation.set(0,0,r*i*.16),l.rotation.set(0,0,-1.35*i),h.rotation.set(0,0,1.35*i),o.position.y+=i*.12,this.riderType==="snowboard"&&f?(f.rotation.y=r*n*Math.PI*2,f.rotation.z=i*.22):u&&d&&(u.rotation.y=r*n*Math.PI*2,d.rotation.y=-r*n*Math.PI*2)):a==="superman"?(this.flourishGroup.rotation.set(-i*.92,0,0),c.rotation.x-=i*.55,l.rotation.set(-2.65*i,0,.18*i),h.rotation.set(-2.65*i,0,-.18*i),this.riderType==="snowboard"&&f?f.rotation.x=i*.55:u&&d&&(u.rotation.x=i*.65,d.rotation.x=i*.65)):a==="heli720"?(this.flourishGroup.rotation.set(0,r*n*Math.PI*4,0),l.rotation.set(-.3,0,1.4*i),h.rotation.set(-.3,0,-1.4*i),u&&d&&(u.rotation.z=-.35*i,d.rotation.z=.35*i)):a==="mistyFlip"&&(this.flourishGroup.rotation.set(-n*Math.PI*2,r*n*Math.PI*2,r*i*.42),o.position.y-=i*.25,l.rotation.set(-1.1*i,0,.4),h.rotation.set(-1.1*i,0,-.4))}}class Vp{constructor(t){this.scene=t,this.maxParticles=420,this.particles=[],this.cursor=0;const e=new Float32Array(this.maxParticles*3),n=new Float32Array(this.maxParticles*3);new Float32Array(this.maxParticles);for(let i=0;i<this.maxParticles;i++)this.particles.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1,size:1}),e[i*3+1]=-9999;this.geo=new he,this.geo.setAttribute("position",new Me(e,3)),this.geo.setAttribute("color",new Me(n,3)),this.spriteTex=this._createSoftCircleTexture(),this.mat=new Zr({size:1.05,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,alphaTest:.02,blending:zn}),this.points=new So(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this._initSnowfall(),this.targetWeatherIntensity=0,this.weatherIntensity=0,this._initTrail(),this.surfSparkColor=3729663}setWeather(t){t==="clear"?this.targetWeatherIntensity=0:t==="light"?this.targetWeatherIntensity=.42:this.targetWeatherIntensity=1}setMapTheme(t){t&&(this.surfSparkColor=t.rampColors.edge,this.snowMat&&this.snowMat.color.setHex(t.snowColor??16777215))}_initSnowfall(){this.snowCount=650;const t=new Float32Array(this.snowCount*3);for(let e=0;e<this.snowCount;e++)t[e*3]=(Math.random()-.5)*115,t[e*3+1]=(Math.random()-.5)*62,t[e*3+2]=(Math.random()-.5)*115;this.snowGeo=new he,this.snowGeo.setAttribute("position",new Me(t,3)),this.snowGeo.setDrawRange(0,0),this.snowMat=new Zr({color:16777215,map:this.spriteTex,size:.58,transparent:!0,opacity:0,depthWrite:!1,alphaTest:.02}),this.snowPoints=new So(this.snowGeo,this.snowMat),this.snowPoints.frustumCulled=!1,this.scene.add(this.snowPoints)}_createSoftCircleTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,30);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.45,"rgba(240,250,255,0.75)"),n.addColorStop(1,"rgba(220,245,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new ul(t)}_initTrail(){this.trailMax=90,this.trailPts=[];const t=new Float32Array(this.trailMax*3);this.trailGeo=new he,this.trailGeo.setAttribute("position",new Me(t,3)),this.trailMat=new hl({color:7139071,transparent:!0,opacity:.55}),this.trailLine=new vp(this.trailGeo,this.trailMat),this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this._trailTimer=0}reset(){for(let t=0;t<this.maxParticles;t++)this.particles[t].active=!1,this.geo.attributes.position.array[t*3+1]=-9999;this.geo.attributes.position.needsUpdate=!0,this.trailPts=[],this.trailGeo.setDrawRange(0,0)}spawn(t,e,n,i,r,a,o,c){const l=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.x=t,l.y=e,l.z=n,l.vx=i,l.vy=r,l.vz=a,l.life=o,l.maxLife=o,l.r=(c>>16&255)/255,l.g=(c>>8&255)/255,l.b=(c&255)/255}burst(t,e,n,i=10){for(let r=0;r<e;r++){const a=Math.random()*Math.PI*2,o=.25+Math.random()*.9,c=(.35+Math.random()*.85)*i;this.spawn(t.x+(Math.random()-.5)*.8,t.y+(Math.random()-.5)*.5,t.z+(Math.random()-.5)*.8,Math.cos(a)*c,o*c,Math.sin(a)*c,.45+Math.random()*.55,n)}}update(t,e){const n=t.pos,i=t.speed;if(!t.crashed&&i>10){if(t.state==="GRINDING"){const c=t.railType==="log",l=c?14264179:16760379,h=c?16054783:16774064;for(let u=0;u<4;u++)this.spawn(n.x+(Math.random()-.5)*.25,n.y-.85,n.z+(Math.random()-.5)*.25,(Math.random()-.5)*7.5,2.2+Math.random()*4.2,t.vel.z*.15+3+Math.random()*4,.28+Math.random()*.24,u%2===0?l:h)}else if(t.state==="SURFING"){const c=t.strafeSync>.35?4:2;for(let l=0;l<c;l++){const h=l%2===0?this.surfSparkColor:14088959;this.spawn(n.x+(Math.random()-.5)*.5,n.y-.65,n.z+.3,t.vel.x*.2+t.surfaceNormal.x*(3+Math.random()*4)+(Math.random()-.5)*3,t.surfaceNormal.y*(2+Math.random()*3.5),t.vel.z*.2+3+Math.random()*4,.35+Math.random()*.3,h)}}else if(t.state==="GROUND"){const c=Math.abs(t.carveLean),l=c>.35?3:1;for(let h=0;h<l;h++){const u=-Math.sign(t.carveLean||Math.random()-.5);this.spawn(n.x+(Math.random()-.5)*.7,n.y-.72,n.z+.4,t.vel.x*.15+u*(2.5+c*5.5)+(Math.random()-.5)*2,1.8+Math.random()*3,t.vel.z*.15+2.5+Math.random()*3,.35+Math.random()*.35,15661311)}}}const r=this.geo.attributes.position.array,a=this.geo.attributes.color.array;for(let c=0;c<this.maxParticles;c++){const l=this.particles[c];if(!l.active)continue;if(l.life-=e,l.life<=0){l.active=!1,r[c*3+1]=-9999;continue}l.vy-=14*e,l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e;const h=l.life/l.maxLife;r[c*3]=l.x,r[c*3+1]=l.y,r[c*3+2]=l.z,a[c*3]=l.r*h,a[c*3+1]=l.g*h,a[c*3+2]=l.b*h}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.weatherIntensity+=(this.targetWeatherIntensity-this.weatherIntensity)*Math.min(1,e*.85);const o=Math.round(this.weatherIntensity*this.snowCount);if(this.snowGeo.setDrawRange(0,o),this.snowMat.opacity=Math.min(.85,this.weatherIntensity*.9),this.snowMat.size=.48+this.weatherIntensity*.24,o>0){const c=this.snowGeo.attributes.position.array,l=1.6+this.weatherIntensity*5.2,h=1+this.weatherIntensity*.85;for(let u=0;u<o;u++){let d=c[u*3],f=c[u*3+1],g=c[u*3+2];f-=(4.4+u%5*.65)*h*e,d+=(Math.sin(f*.25+u)*1.4-l)*e,d-n.x>57?d-=114:d-n.x<-57&&(d+=114),f-n.y>31?f-=62:f-n.y<-31&&(f+=62),g-n.z>57?g-=114:g-n.z<-57&&(g+=114),c[u*3]=d,c[u*3+1]=f,c[u*3+2]=g}this.snowGeo.attributes.position.needsUpdate=!0}if(this._trailTimer+=e,this._trailTimer>=.024&&!t.crashed){this._trailTimer=0,this.trailPts.push(new D(n.x,n.y-.72,n.z)),this.trailPts.length>this.trailMax&&this.trailPts.shift();const c=this.trailGeo.attributes.position.array;for(let l=0;l<this.trailPts.length;l++)c[l*3]=this.trailPts[l].x,c[l*3+1]=this.trailPts[l].y,c[l*3+2]=this.trailPts[l].z;this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.setDrawRange(0,this.trailPts.length),t.state==="GRINDING"?(this.trailMat.color.setHex(t.railType==="log"?14264179:16760379),this.trailMat.opacity=.88):t.state==="SURFING"?(this.trailMat.color.setHex(this.surfSparkColor),this.trailMat.opacity=.85):t.state==="AIRBORNE"&&t.strafeSync>.3?(this.trailMat.color.setHex(5111736),this.trailMat.opacity=.72):(this.trailMat.color.setHex(14085887),this.trailMat.opacity=.38)}}}class Wp{constructor(){this.ctx=null,this.enabled=!0,this.initialized=!1,this.windGain=null,this.windFilter=null,this.carveGain=null,this.carveFilter=null,this.surfGain=null,this.surfOsc1=null,this.surfOsc2=null}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.5:0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let c=0;c<e;c++)i[c]=Math.random()*2-1;const r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=320,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,r.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),r.start();const a=this.ctx.createBufferSource();a.buffer=n,a.loop=!0,this.carveFilter=this.ctx.createBiquadFilter(),this.carveFilter.type="bandpass",this.carveFilter.frequency.value=1300,this.carveFilter.Q.value=1.4,this.carveGain=this.ctx.createGain(),this.carveGain.gain.value=0,a.connect(this.carveFilter),this.carveFilter.connect(this.carveGain),this.carveGain.connect(this.masterGain),a.start(),this.surfOsc1=this.ctx.createOscillator(),this.surfOsc2=this.ctx.createOscillator(),this.surfOsc1.type="triangle",this.surfOsc2.type="sine",this.surfOsc1.frequency.value=220,this.surfOsc2.frequency.value=330;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=950,this.surfGain=this.ctx.createGain(),this.surfGain.gain.value=0,this.surfOsc1.connect(o),this.surfOsc2.connect(o),o.connect(this.surfGain),this.surfGain.connect(this.masterGain),this.surfOsc1.start(),this.surfOsc2.start(),this.initialized=!0}setEnabled(t){this.enabled=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.05)}updateContinuous(t,e){if(!this.initialized||!this.ctx)return;const n=this.ctx.currentTime;if(!e||t.crashed){this.windGain.gain.setTargetAtTime(0,n,.12),this.carveGain.gain.setTargetAtTime(0,n,.08),this.surfGain.gain.setTargetAtTime(0,n,.08);return}const i=Math.min(1,t.speed/82);if(this.windGain.gain.setTargetAtTime(.03+i*.24,n,.08),this.windFilter.frequency.setTargetAtTime(240+i*1650,n,.08),t.state==="GRINDING"){const r=t.railType==="log";this.carveGain.gain.setTargetAtTime(.16,n,.04),this.carveFilter.frequency.setTargetAtTime(r?750:3200,n,.04);const a=r?145+i*60:410+i*190;this.surfOsc1.frequency.setTargetAtTime(a,n,.05),this.surfOsc2.frequency.setTargetAtTime(a*(r?1.2:1.5),n,.05),this.surfGain.gain.setTargetAtTime(r?.07:.11,n,.05)}else if(t.state==="GROUND"){const r=.2+Math.abs(t.carveLean)*.8;this.carveGain.gain.setTargetAtTime(i*r*.18,n,.05),this.carveFilter.frequency.setTargetAtTime(900+r*1400,n,.05),this.surfGain.gain.setTargetAtTime(0,n,.08)}else if(t.state==="SURFING"){const r=.45+t.strafeSync*.55;this.carveGain.gain.setTargetAtTime(i*.11,n,.05),this.carveFilter.frequency.setTargetAtTime(2400+i*1400,n,.05);const a=185+i*240+t.strafeSync*65;this.surfOsc1.frequency.setTargetAtTime(a,n,.06),this.surfOsc2.frequency.setTargetAtTime(a*1.498,n,.06),this.surfGain.gain.setTargetAtTime(.05+r*.12,n,.06)}else if(this.carveGain.gain.setTargetAtTime(0,n,.06),t.strafeSync>.25){const r=320+i*220;this.surfOsc1.frequency.setTargetAtTime(r,n,.06),this.surfOsc2.frequency.setTargetAtTime(r*1.25,n,.06),this.surfGain.gain.setTargetAtTime(t.strafeSync*.06,n,.08)}else this.surfGain.gain.setTargetAtTime(0,n,.08)}_playTone(t,e,n,i="sine",r=.16,a=0){if(!this.initialized||!this.enabled||!this.ctx)return;const o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=i,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),l.gain.setValueAtTime(.001,o),l.gain.linearRampToValueAtTime(r,o+.015),l.gain.exponentialRampToValueAtTime(.001,o+n),c.connect(l),l.connect(this.masterGain),c.start(o),c.stop(o+n+.02)}playJump(){this._playTone(150,320,.14,"triangle",.15)}playSurfCatch(t=1){const e=360*Math.pow(1.08,Math.min(t,6));this._playTone(e,e*1.25,.18,"sine",.16,0),this._playTone(e*1.5,e*1.5,.22,"triangle",.12,.05)}playRingBoost(){this._playTone(523.25,587.33,.14,"sine",.18,0),this._playTone(659.25,783.99,.18,"sine",.16,.05),this._playTone(1046.5,1174.6,.28,"triangle",.14,.1)}playTrickPop(){this._playTone(440,660,.11,"sine",.11)}playRailLock(t="steel"){t==="log"?this._playTone(170,120,.11,"triangle",.18,0):(this._playTone(620,880,.09,"triangle",.16,0),this._playTone(1240,960,.11,"sine",.1,.02))}playTrailGate(t=1){const e=[523.25,587.33,659.25,783.99,880,1046.5,1174.66],n=e[Math.min(t-1,e.length-1)];this._playTone(n,n*1.06,.14,"triangle",.14,0),this._playTone(n*1.5,n*1.5,.16,"sine",.08,.04)}playTrickBanked(t=1){const e=[392,493.88,587.33,783.99],n=Math.min(1.4,.95+t*.08);e.forEach((i,r)=>{this._playTone(i*n,i*n,.2,"triangle",.13,r*.045)})}playCrash(){this._playTone(140,36,.38,"sawtooth",.25),this._playTone(90,28,.45,"triangle",.22,.04)}}const Ro="alpine_surf_records_v1";class Xp{constructor(){this.currentMapId="glacier",this.el={hud:document.getElementById("hud"),menuOverlay:document.getElementById("menu-overlay"),pauseOverlay:document.getElementById("pause-overlay"),crashOverlay:document.getElementById("crash-overlay"),speedVignette:document.getElementById("speed-vignette"),score:document.getElementById("hud-score"),best:document.getElementById("hud-best"),distance:document.getElementById("hud-distance"),mult:document.getElementById("hud-mult"),mapTag:document.getElementById("hud-map-tag"),riderTag:document.getElementById("hud-rider-tag"),surfBadge:document.getElementById("surf-badge"),surfBadgeText:document.getElementById("surf-badge-text"),stagePill:document.getElementById("stage-pill"),trickBanner:document.getElementById("trick-banner"),trickPoints:document.getElementById("trick-points"),trickNames:document.getElementById("trick-names"),railPopMeter:document.getElementById("rail-pop-meter"),railPopKey:document.getElementById("rail-pop-key"),railPopStatus:document.getElementById("rail-pop-status"),railPopFill:document.getElementById("rail-pop-fill"),railPopMarker:document.getElementById("rail-pop-marker"),eventFeed:document.getElementById("event-feed"),speedKmh:document.getElementById("hud-speed-kmh"),speedUps:document.getElementById("hud-speed-ups"),speedBar:document.getElementById("hud-speed-bar"),syncLabel:document.getElementById("hud-sync-label"),syncFill:document.getElementById("hud-sync-fill"),kvQ:document.getElementById("kv-q"),kvA:document.getElementById("kv-a"),kvW:document.getElementById("kv-w"),kvS:document.getElementById("kv-s"),kvD:document.getElementById("kv-d"),kvE:document.getElementById("kv-e"),kvSp:document.getElementById("kv-sp"),mouseLockHint:document.getElementById("mouse-lock-hint"),controlsMini:document.getElementById("controls-mini"),menuBestScore:document.getElementById("menu-best-score"),menuTopSpeed:document.getElementById("menu-top-speed"),btnRiderSnowboard:document.getElementById("btn-rider-snowboard"),btnRiderSkier:document.getElementById("btn-rider-skier"),btnSoundToggle:document.getElementById("btn-sound-toggle"),crashReason:document.getElementById("crash-reason"),crashHeadline:document.getElementById("crash-headline"),crashScore:document.getElementById("crash-score"),crashDistance:document.getElementById("crash-distance"),crashSpeed:document.getElementById("crash-speed"),crashCombo:document.getElementById("crash-combo"),newRecordBadge:document.getElementById("new-record-badge")},this.records=this._loadRecords(),this.syncMenuRecords()}_loadRecords(){const t={bestScore:0,topSpeedKmh:0,maps:{}};try{const e=localStorage.getItem(Ro);if(e){const n=JSON.parse(e);t.bestScore=n.bestScore||0,t.topSpeedKmh=n.topSpeedKmh||0,t.maps=n.maps||{},!t.maps.glacier&&t.bestScore>0&&(t.maps.glacier={bestScore:t.bestScore,topSpeedKmh:t.topSpeedKmh})}}catch{}for(const e of Ao)t.maps[e]||(t.maps[e]={bestScore:0,topSpeedKmh:0});return t}_saveRecords(){try{localStorage.setItem(Ro,JSON.stringify(this.records))}catch{}}getMapRecord(t=this.currentMapId){return this.records.maps[t]||(this.records.maps[t]={bestScore:0,topSpeedKmh:0}),this.records.maps[t]}setSelectedMap(t){this.currentMapId=t;const e=De[t]||De.glacier;this.el.mapTag&&(this.el.mapTag.textContent=e.name),document.querySelectorAll(".map-card").forEach(n=>{n.classList.toggle("active",n.dataset.map===t)}),this.syncMenuRecords()}syncMenuRecords(){const t=this.getMapRecord(this.currentMapId);this.el.menuBestScore.textContent=Math.floor(t.bestScore).toLocaleString(),this.el.menuTopSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.best.textContent=Math.floor(t.bestScore).toLocaleString();for(const e of Ao){const n=document.querySelector(`[data-map-best="${e}"]`);n&&(n.textContent=Math.floor(this.getMapRecord(e).bestScore).toLocaleString())}}setSelectedRider(t){this.el.btnRiderSnowboard.classList.toggle("active",t==="snowboard"),this.el.btnRiderSkier.classList.toggle("active",t==="skier"),this.el.riderTag.textContent=t==="skier"?"SKIER":"SNOWBOARD"}setSoundButton(t){this.el.btnSoundToggle.textContent=t?"🔊 AUDIO ON":"🔇 AUDIO OFF"}showScreen(t){this.el.menuOverlay.classList.toggle("hidden",t!=="menu"),this.el.pauseOverlay.classList.toggle("hidden",t!=="paused"),this.el.crashOverlay.classList.toggle("hidden",t!=="crashed"),this.el.hud.classList.toggle("hidden",t==="menu"),t==="menu"&&(this.syncMenuRecords(),this.el.speedVignette.style.opacity="0")}setPointerLocked(t){this.el.mouseLockHint.classList.toggle("locked",t),this.el.mouseLockHint.textContent=t?"Mouse Surf LOCKED (ESC to release)":"Click canvas for Mouse Surf"}toggleControlsHint(){this.el.controlsMini.classList.toggle("hidden")}pushToast(t,e="cyan"){const n=document.createElement("div");for(n.className=`event-toast ${e}`,n.textContent=t,this.el.eventFeed.appendChild(n);this.el.eventFeed.children.length>4;)this.el.eventFeed.removeChild(this.el.eventFeed.firstChild);setTimeout(()=>{n.remove()},1400)}showCrashSummary(t){const e=Math.floor(t.score),n=this.getMapRecord(this.currentMapId),i=e>n.bestScore&&e>0;e>n.bestScore&&(n.bestScore=e),t.topSpeedKmh>n.topSpeedKmh&&(n.topSpeedKmh=t.topSpeedKmh),e>this.records.bestScore&&(this.records.bestScore=e),t.topSpeedKmh>this.records.topSpeedKmh&&(this.records.topSpeedKmh=t.topSpeedKmh),this._saveRecords();const r=(De[this.currentMapId]||De.glacier).name,a=["YARD SALE!","POWDER NAP!","TOMAHAWKED!","EDGE CAUGHT!"];this.el.crashReason.textContent=`${r} · ${t.crashReason||"WIPEOUT"}`,this.el.crashHeadline.textContent=a[e%a.length],this.el.crashScore.textContent=e.toLocaleString(),this.el.crashDistance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.crashSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.crashCombo.textContent=t.bestCombo.toLocaleString(),this.el.newRecordBadge.classList.toggle("hidden",!i),this.showScreen("crashed")}update(t,e,n=null){const i=Math.floor(t.score),r=this.getMapRecord(this.currentMapId);if(this.el.score.textContent=i.toLocaleString(),this.el.best.textContent=Math.max(i,Math.floor(r.bestScore)).toLocaleString(),this.el.distance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.mult.textContent=`${t.comboMultiplier.toFixed(1)}x`,this.el.stagePill)if(n){this.el.stagePill.classList.remove("hidden");const u=n.weather==="medium"?" · ❄️ SNOWFALL":n.weather==="light"?" · 🌨️ FLURRIES":"";if(n.staged){const d=n.zone==="surf";if(this.el.stagePill.classList.toggle("is-surf",d),d){const f=n.surfTheme==="LAVA RIFT"?"🔥":n.surfTheme==="NEON VOID"?"⚡":n.surfTheme==="AURORA ABYSS"?"🌌":"☁️";this.el.stagePill.textContent=`${f} LV.${n.stageNum} · ${n.surfTheme}${u}`}else{const f=n.downhillTheme||"DOWNHILL",g=f==="TERRAIN PARK"?"🏂":f==="BOULDER RUN"?"🪨":f==="POWDER BOWL"?"🏔️":f==="CHUTE SLALOM"?"❄️":"🌲";this.el.stagePill.textContent=`${g} LV.${n.stageNum} · ${f}${u}`}}else this.el.stagePill.classList.toggle("is-surf",n.stageNum>=3),this.el.stagePill.textContent=`⛰️ ZONE LV.${n.stageNum}${u}`}else this.el.stagePill.classList.add("hidden");const a=Math.round(t.speed*3.6),o=Math.round(t.speed*re.UPS_SCALE);this.el.speedKmh.textContent=a,this.el.speedUps.textContent=o;const c=Math.min(100,t.speed/76*100);this.el.speedBar.style.width=`${c}%`;const l=Math.max(0,Math.min(1,(t.speed-36)/38));if(this.el.speedVignette.style.opacity=l.toFixed(2),t.state==="GRINDING"){if(this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent=`${t.railType==="log"?"🪵":"⚡"} ${t.railLabel||"RAIL GRIND"} · POP TO EXIT`,this.el.railPopMeter){const u=Math.max(0,Math.min(1,t.railProgress||0)),d=(u*100).toFixed(1),f=u>=.7,g=u>=.45&&!f;this.el.railPopMeter.classList.remove("hidden"),this.el.railPopMeter.classList.toggle("in-perfect",f),this.el.railPopMeter.classList.toggle("in-good",g),this.el.railPopKey.textContent=e.isMobile?"POP":"SPACE",this.el.railPopStatus.textContent=f?"★ PERFECT!":g?"GOOD!":"WAIT...",this.el.railPopFill.style.width=`${d}%`,this.el.railPopMarker.style.left=`${d}%`}}else if(t.state==="SURFING"){this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden");const u=e.isMobile?t.surfFaceSide>0?"HOLD LEFT ◀":"HOLD RIGHT ▶":t.surfFaceSide>0?"HOLD A ◀":"HOLD D ▶";this.el.surfBadgeText.textContent=t.strafeSync>.45?`SURF LOCKED · ${u}`:`SURF RAMP · ${u}`}else t.state==="AIRBORNE"&&t.strafeSync>.45?(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent="AIR-STRAFE BOOST"):(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.add("hidden"));if(t.state==="GRINDING"&&t.grindPoints>15){this.el.trickBanner.classList.remove("hidden");const u=Math.round(t.grindPoints*t.comboMultiplier);this.el.trickPoints.textContent=`+${u.toLocaleString()}`,this.el.trickNames.textContent=t.railLabel||(t.railType==="log"?"FOREST LOG SLIDE":"PARK RAIL GRIND")}else{const u=t.getLiveTrickSummary();u?(this.el.trickBanner.classList.remove("hidden"),this.el.trickPoints.textContent=`+${u.points.toLocaleString()}`,this.el.trickNames.textContent=u.labels.slice(-3).join(" · ")):this.el.trickBanner.classList.add("hidden")}const h=Math.round(t.strafeSync*100);this.el.syncFill.style.width=`${h}%`,t.state==="GRINDING"?this.el.syncLabel.textContent=t.railType==="log"?"LOG GRIND":"RAIL GRIND":t.state==="SURFING"?this.el.syncLabel.textContent=h>50?"RAMP LOCK":"STRAFE IN":t.state==="AIRBORNE"?this.el.syncLabel.textContent=h>35?`AIR SYNC ${h}%`:"AIRBORNE":this.el.syncLabel.textContent=t.tuckAmount>.5?"TUCKING":"CARVING",this.el.kvQ.classList.toggle("active",e.turnLeft),this.el.kvA.classList.toggle("active",e.left),this.el.kvW.classList.toggle("active",e.forward),this.el.kvS.classList.toggle("active",e.back),this.el.kvD.classList.toggle("active",e.right),this.el.kvE.classList.toggle("active",e.turnRight),this.el.kvSp.classList.toggle("active",e.jump)}}class Yp{constructor(t,e){this.canvas=t,this.onModeChange=e,this.isMobile=this._detectMobile(),this.enabled=!1,this.stickTouchId=null,this.anchorX=0,this.anchorY=0,this.axisX=0,this.axisY=0,this.hasTouchedOnce=!1,this.lastTapTime=0,this.jumpQueued=!1,this.popHeld=!1,this.grabHeld=!1,this.maxRadius=56,this.deadzone=8,this.appEl=document.getElementById("app")||document.body,this.padEl=document.getElementById("touch-pad-visual"),this.knobEl=document.getElementById("touch-knob"),this.actionBtnsEl=document.getElementById("mobile-action-btns"),this.hintEl=document.getElementById("mobile-touch-hint"),this.btnPop=document.getElementById("btn-touch-pop"),this.btnGrab=document.getElementById("btn-touch-grab"),this._applyBodyClass(),this._bindEvents()}_detectMobile(){const t=window.matchMedia&&(window.matchMedia("(any-pointer: coarse)").matches||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches),e=!!(navigator.userAgentData&&navigator.userAgentData.mobile),n=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window,i=/Android|Pixel|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent||"");return!!(t||e||i||n&&Math.min(window.innerWidth,window.innerHeight)<=1024)}_applyBodyClass(){document.body.classList.toggle("is-mobile",this.isMobile),document.body.classList.toggle("force-desktop",!this.isMobile)}setMobileMode(t){this.isMobile!==t&&(this.isMobile=t,this._applyBodyClass(),this.setPlaying(this.enabled),this.onModeChange&&this.onModeChange(this.isMobile))}_activateMobileMode(){this.isMobile||this.setMobileMode(!0)}setPlaying(t){this.enabled=t,t||this.resetStick();const e=t&&this.isMobile;this.actionBtnsEl&&this.actionBtnsEl.classList.toggle("hidden",!e),this.hintEl&&this.hintEl.classList.toggle("hidden",!e||this.hasTouchedOnce)}resetStick(){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.popHeld=!1,this.grabHeld=!1,this.jumpQueued=!1,this.padEl&&this.padEl.classList.add("hidden"),this.btnPop&&this.btnPop.classList.remove("pressed"),this.btnGrab&&this.btnGrab.classList.remove("pressed")}_isInteractiveTarget(t){return!t||typeof t.closest!="function"?!1:!!t.closest("button, .overlay, .mobile-hud-actions, .mobile-action-btns")}_bindEvents(){window.addEventListener("touchstart",()=>this._activateMobileMode(),{passive:!0}),window.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&this._activateMobileMode()},{passive:!0}),this.appEl.addEventListener("touchstart",e=>{if(this._activateMobileMode(),!this.enabled||this._isInteractiveTarget(e.target))return;e.preventDefault(),this.hasTouchedOnce||(this.hasTouchedOnce=!0,this.hintEl&&this.hintEl.classList.add("hidden"));const n=performance.now();if(e.changedTouches.length>0&&this.stickTouchId===null){const i=e.changedTouches[0];this.stickTouchId=i.identifier,this.anchorX=i.clientX,this.anchorY=i.clientY,this.axisX=0,this.axisY=0,this._updateVisual(0,0),this.padEl&&this.padEl.classList.remove("hidden"),n-this.lastTapTime<260?(this.jumpQueued=!0,this.lastTapTime=0):this.lastTapTime=n}},{passive:!1}),this.appEl.addEventListener("touchmove",e=>{if(!(!this.enabled||this.stickTouchId===null)){e.preventDefault();for(let n=0;n<e.changedTouches.length;n++){const i=e.changedTouches[n];if(i.identifier!==this.stickTouchId)continue;let r=i.clientX-this.anchorX,a=i.clientY-this.anchorY;const o=Math.hypot(r,a);if(o>this.maxRadius){const l=o-this.maxRadius;this.anchorX+=r/o*l,this.anchorY+=a/o*l,r=i.clientX-this.anchorX,a=i.clientY-this.anchorY}const c=Math.min(o,this.maxRadius);if(c<=this.deadzone)this.axisX=0,this.axisY=0;else{const l=(c-this.deadzone)/(this.maxRadius-this.deadzone),h=r/(c||1),u=a/(c||1);this.axisX=Math.max(-1,Math.min(1,h*l)),this.axisY=Math.max(-1,Math.min(1,-u*l))}this._updateVisual(r,a);break}}},{passive:!1});const t=e=>{if(this.stickTouchId!==null){for(let n=0;n<e.changedTouches.length;n++)if(e.changedTouches[n].identifier===this.stickTouchId){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.padEl&&this.padEl.classList.add("hidden");break}}};if(window.addEventListener("touchend",t,{passive:!0}),window.addEventListener("touchcancel",t,{passive:!0}),this.btnPop){this.btnPop.addEventListener("touchstart",n=>{n.preventDefault(),n.stopPropagation(),this.popHeld=!0,this.jumpQueued=!0,this.btnPop.classList.add("pressed")},{passive:!1});const e=n=>{n.stopPropagation(),this.popHeld=!1,this.btnPop.classList.remove("pressed")};this.btnPop.addEventListener("touchend",e,{passive:!0}),this.btnPop.addEventListener("touchcancel",e,{passive:!0})}if(this.btnGrab){this.btnGrab.addEventListener("touchstart",n=>{n.preventDefault(),n.stopPropagation(),this.grabHeld=!0,this.btnGrab.classList.add("pressed")},{passive:!1});const e=n=>{n.stopPropagation(),this.grabHeld=!1,this.btnGrab.classList.remove("pressed")};this.btnGrab.addEventListener("touchend",e,{passive:!0}),this.btnGrab.addEventListener("touchcancel",e,{passive:!0})}}_updateVisual(t,e){!this.padEl||!this.knobEl||(this.padEl.style.left=`${this.anchorX}px`,this.padEl.style.top=`${this.anchorY}px`,this.knobEl.style.transform=`translate(${t}px, ${e}px)`)}consumeJump(){const t=this.jumpQueued;return this.jumpQueued=!1,t}}class qp{constructor(){this.canvas=document.getElementById("game-canvas"),this.gameState="menu",this.selectedRider="snowboard",this.selectedMap="gauntlet",this.touch=new Yp(this.canvas,t=>{this._applyMobilePerformanceTuning(),this._syncModeButton(t)}),this._initRendererAndScene(),this._initLightingAndSky(),this.terrain=new Bp(this.scene),this.course=new zp(this.scene,this.terrain),this.physics=new Gp(this.terrain,this.course),this.rider=new Hp(this.scene),this.particles=new Vp(this.scene),this.sound=new Wp,this.hud=new Xp,this.keys=new Set,this.mouseButtons=new Set,this.mouseDeltaX=0,this.jumpQueued=!1,this.pointerLocked=!1,this.camPos=new D(0,12,16),this.camLookAt=new D(0,0,-25),this.camRoll=0,this.menuOrbitAngle=0,this._bindPhysicsEvents(),this._bindInputs(),this._bindUI(),this._applyMapTheme(De[this.selectedMap]),this.hud.setSelectedMap(this.selectedMap),this.course.reset(),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.lastTime=performance.now(),this.accumulator=0,this.fixedDt=1/120,requestAnimationFrame(t=>this._loop(t))}_initRendererAndScene(){this.renderer=new _p({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});const t=this.touch.isMobile?1.5:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Po,this.renderer.toneMapping=Do,this.renderer.toneMappingExposure=1.12,this.scene=new xp,this.scene.background=new Ct(8963050),this.scene.fog=new la(10408176,.0024),this.camera=new Fe(66,window.innerWidth/window.innerHeight,.2,1100);const e=()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,120))}_initLightingAndSky(){const t=new ua(850,24,16),e=new je({side:be,depthWrite:!1,uniforms:{topColor:{value:new Ct(1461388)},midColor:{value:new Ct(8045035)},horizonColor:{value:new Ct(16769474)}},vertexShader:`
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
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(horizonColor, midColor, smoothstep(-0.08, 0.28, h));
          col = mix(col, topColor, smoothstep(0.24, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyMat=e,this.skyDome=new ot(t,e),this.scene.add(this.skyDome),this._initAurora(),this.hemiLight=new Up(14414079,6061219,.95),this.scene.add(this.hemiLight),this.sunLight=new kp(16773596,1.85),this.sunLight.castShadow=!0;const n=this.touch.isMobile?1024:2048;this.sunLight.shadow.mapSize.width=n,this.sunLight.shadow.mapSize.height=n,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const i=85;this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}_initAurora(){const t=new Fi(520,90,32,4);this.auroraMat=new je({transparent:!0,depthWrite:!1,side:Ce,blending:lr,uniforms:{uTime:{value:0}},vertexShader:`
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
      `}),this.auroraMesh=new ot(t,this.auroraMat),this.auroraMesh.visible=!1,this.scene.add(this.auroraMesh)}_applyMapTheme(t){const e=t.sky;this.scene.background.setHex(e.bg),this.scene.fog.color.setHex(e.fog),this.scene.fog.density=e.fogDensity,this.skyMat&&(this.skyMat.uniforms.topColor.value.setHex(e.top),this.skyMat.uniforms.midColor.value.setHex(e.mid),this.skyMat.uniforms.horizonColor.value.setHex(e.horizon));const n=t.lights;this.hemiLight&&(this.hemiLight.color.setHex(n.hemiSky),this.hemiLight.groundColor.setHex(n.hemiGround),this.hemiLight.intensity=n.hemiInt),this.sunLight&&(this.sunLight.color.setHex(n.sun),this.sunLight.intensity=n.sunInt),this.auroraMesh&&(this.auroraMesh.visible=!!t.aurora),this.terrain.setMap(t),this.course.setMap(t),this.particles.setMapTheme(t)}_bindPhysicsEvents(){this.physics.onEvent=(t,e)=>{if(t==="jump")this.sound.playJump(),this.particles.burst(this.physics.pos,14,16777215,7);else if(t==="surf_catch"){this.sound.playSurfCatch(e.chain),this.particles.burst(this.physics.pos,22,3729663,11);const n=e.chain>1?`SURF CHAIN x${e.chain}!`:"CLEAN SURF CATCH!";this.hud.pushToast(`${n} +${e.points}`,"cyan")}else if(t==="surf_launch")this.particles.burst(this.physics.pos,18,6484735,10);else if(t==="ring"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,32,16764736,14);const n=this.rider.triggerRingTrick();this.hud.pushToast(`${n}! +${e.points}`,"gold")}else if(t==="rail_start")this.sound.playRailLock(e.type),this.particles.burst(this.physics.pos,16,e.type==="log"?14264179:16760379,9);else if(t==="rail_end")this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,e.type==="log"?14264179:16760379,10),this.hud.pushToast(`${e.label}! +${e.points.toLocaleString()}`,"gold");else if(t==="rail_pop_bonus")if(e.tier==="perfect"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,34,5111736,15);const n=this.rider.triggerRingTrick();this.hud.pushToast(`★ PERFECT POP · ${n}! +${e.points.toLocaleString()}`,"mint")}else this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,3729663,11),this.hud.pushToast(`GOOD POP! +${e.points.toLocaleString()}`,"cyan");else if(t==="trail_gate"){this.sound.playTrailGate(e.streak),this.particles.burst(this.physics.pos,16,5111736,9);const n=e.streak>=3?`TRAIL STREAK x${e.streak}!`:`ON TRAIL x${e.streak}`;this.hud.pushToast(`${n} +${e.points}`,"mint")}else if(t==="stage_transition")if(this.sound.playTrickBanked(2),e.zone==="surf"){const n=e.surfTheme==="LAVA RIFT"?"🔥":e.surfTheme==="NEON VOID"?"⚡":e.surfTheme==="AURORA ABYSS"?"🌌":"☁️",i=e.surfTheme==="LAVA RIFT"?16734751:e.surfTheme==="NEON VOID"?16732120:e.surfTheme==="AURORA ABYSS"?5111736:3729663;this.particles.burst(this.physics.pos,36,i,15),this.hud.pushToast(`${n} STAGE ${e.stageNum} · ${e.surfTheme||"PURE SURF"}! +${e.bonus}`,e.surfTheme==="LAVA RIFT"?"coral":e.surfTheme==="AURORA ABYSS"?"mint":"cyan")}else{const n=e.downhillTheme||"DOWNHILL",i=n==="TERRAIN PARK"?"🏂":n==="BOULDER RUN"?"🪨":n==="POWDER BOWL"?"🏔️":n==="CHUTE SLALOM"?"❄️":"🌲";this.particles.burst(this.physics.pos,36,16760379,15),this.hud.pushToast(`${i} STAGE ${e.stageNum} · ${n}! +${e.bonus}`,"gold")}else if(t==="zone_level_up")this.sound.playTrickBanked(1.8),this.particles.burst(this.physics.pos,26,16760379,13),this.hud.pushToast(`⚡ ZONE LV.${e.level} · PACE UP! +${e.bonus}`,"gold");else if(t==="trick_pop")this.sound.playTrickPop();else if(t==="trick_banked"){this.sound.playTrickBanked(e.multiplier),this.particles.burst(this.physics.pos,24,5111736,10);const n=e.labels.slice(0,2).join(" + ");this.hud.pushToast(`${n||"STYLISH LANDING"} +${e.points.toLocaleString()}`,"mint")}else t==="land_soft"?this.particles.burst(this.physics.pos,14,15661311,7):t==="crash"&&(this.sound.playCrash(),this.particles.burst(this.physics.pos,48,16777215,16),this.hud.pushToast(e.reason,"coral"),this._exitPointerLock(),setTimeout(()=>{this.physics.crashed&&this.gameState==="playing"&&(this.gameState="crashed",this.touch.setPlaying(!1),this.hud.showCrashSummary(this.physics))},680))}}_bindInputs(){window.addEventListener("keydown",t=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||(t.code==="Space"&&this.gameState==="playing"&&(this.jumpQueued=!0),t.code==="KeyR"&&(this.gameState==="playing"||this.gameState==="crashed"||this.gameState==="paused")&&this.startRun(),(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="playing"?(t.code==="KeyP"||!this.pointerLocked)&&this.pauseGame():(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="paused"&&this.resumeGame(),t.code==="KeyH"&&this.gameState==="playing"&&this.hud.toggleControlsHint()),this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("mousemove",t=>{this.gameState==="playing"&&!this.touch.isMobile&&(this.pointerLocked||this.mouseButtons.has(0))&&(this.mouseDeltaX+=t.movementX||0)}),this.canvas.addEventListener("mousedown",t=>{this.touch.isMobile||(this.mouseButtons.add(t.button),this.gameState==="playing"&&!this.pointerLocked&&t.button===0&&this._requestPointerLock())}),window.addEventListener("mouseup",t=>{this.mouseButtons.delete(t.button)}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.hud.setPointerLocked(this.pointerLocked)})}_bindUI(){const t=a=>{this.selectedRider=a,this.hud.setSelectedRider(a),this.rider.setRiderType(a),this.physics.setProfile(a)},e=a=>{De[a]&&(this.selectedMap=a,this._applyMapTheme(De[a]),this.hud.setSelectedMap(a),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016))};document.querySelectorAll(".map-card").forEach(a=>{a.addEventListener("click",()=>e(a.dataset.map))}),this._bindAdvancedChunkSelector(),document.getElementById("btn-rider-snowboard").addEventListener("click",()=>t("snowboard")),document.getElementById("btn-rider-skier").addEventListener("click",()=>t("skier")),document.getElementById("btn-play").addEventListener("click",()=>{this.sound.init(),this.startRun(!0)}),document.getElementById("btn-sound-toggle").addEventListener("click",()=>{this.sound.init();const a=!this.sound.enabled;this.sound.setEnabled(a),this.hud.setSoundButton(a)}),document.getElementById("btn-resume").addEventListener("click",()=>this.resumeGame()),document.getElementById("btn-pause-restart").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-pause-menu").addEventListener("click",()=>this.returnToMenu()),document.getElementById("btn-retry").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-crash-menu").addEventListener("click",()=>this.returnToMenu());const n=document.getElementById("btn-mode-toggle");n&&(this._syncModeButton(this.touch.isMobile),n.addEventListener("click",()=>{this.touch.setMobileMode(!this.touch.isMobile)}));const i=document.getElementById("btn-mobile-pause");i&&i.addEventListener("click",()=>this.pauseGame());const r=document.getElementById("btn-mobile-restart");r&&r.addEventListener("click",()=>this.startRun(!1))}_bindAdvancedChunkSelector(){const t=document.getElementById("btn-advanced-toggle"),e=document.getElementById("advanced-chunk-panel"),n=document.getElementById("btn-chunk-all"),i=document.getElementById("adv-downhill-grid"),r=document.getElementById("adv-surf-grid"),a=document.getElementById("gauntlet-mode-badge");if(!t||!e||!n||!i||!r)return;t.addEventListener("click",()=>{const l=e.classList.toggle("hidden")===!1;t.classList.toggle("active",l)});const o=l=>{if(this.course.setChunkLock(l),n.classList.toggle("active",!l),e.querySelectorAll(".chunk-pill[data-kind]").forEach(h=>{const u=l&&h.dataset.kind===l.kind&&Number(h.dataset.idx)===l.themeIdx;h.classList.toggle("active",!!u)}),a)if(!l)a.textContent="STAGE RUN · ALL CHUNKS";else{const u=(l.kind==="downhill"?yn.downhill:yn.surf)[l.themeIdx];a.textContent=`TEST · ${u?u.name:"CHUNK"}`}this.terrain.reset(),this.course.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016)},c=(l,h)=>{const u=document.createElement("button");return u.type="button",u.className=`chunk-pill ${l}`,u.dataset.kind=l,u.dataset.idx=String(h.idx),u.title=h.desc||h.name,u.textContent=`${h.icon} ${h.name}`,u.addEventListener("click",()=>o({kind:l,themeIdx:h.idx})),u};i.innerHTML="";for(const l of yn.downhill)i.appendChild(c("downhill",l));r.innerHTML="";for(const l of yn.surf)r.appendChild(c("surf",l));n.addEventListener("click",()=>o(null))}_syncModeButton(t){const e=document.getElementById("btn-mode-toggle");e&&(e.textContent=t?"📱 TOUCH MODE":"⌨️ DESKTOP MODE")}_applyMobilePerformanceTuning(){this.renderer&&this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5))}_requestPointerLock(){if(!this.touch.isMobile)try{if(this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}catch{}}_exitPointerLock(){try{document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock()}catch{}}startRun(t=!1){var r,a;this.sound.init(),this.keys.clear(),this.mouseDeltaX=0,this.jumpQueued=!1,this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.camPos.set(this.physics.pos.x,this.physics.pos.y+4.8,this.physics.pos.z+11.5),this.camLookAt.set(this.physics.pos.x,this.physics.pos.y+.5,this.physics.pos.z-22),this.camRoll=0,this.gameState="playing",this.touch.resetStick(),this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.hud.setSelectedMap(this.selectedMap),this.hud.setSelectedRider(this.selectedRider);const e=De[this.selectedMap].name,n=this.course.chunkLock,i=n?(n.kind==="downhill"?(r=yn.downhill[n.themeIdx])==null?void 0:r.name:(a=yn.surf[n.themeIdx])==null?void 0:a.name)||"TEST CHUNK":null;this.hud.pushToast(i?`TEST · ${i}`:this.touch.isMobile?`${e} · HOLD & SLIDE!`:`${e} · DROP IN!`,i?"gold":"cyan"),t&&!this.touch.isMobile&&this._requestPointerLock()}pauseGame(){this.gameState="paused",this.touch.setPlaying(!1),this._exitPointerLock(),this.hud.showScreen("paused")}resumeGame(){this.gameState="playing",this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.touch.isMobile||this._requestPointerLock()}returnToMenu(){this._exitPointerLock(),this.gameState="menu",this.touch.setPlaying(!1),this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.hud.showScreen("menu")}_readInput(){const t=this.touch.stickTouchId!==null,e=this.touch.axisX,n=this.touch.axisY,i=this.touch.consumeJump(),r={left:this.keys.has("KeyA")||t&&e<-.2,right:this.keys.has("KeyD")||t&&e>.2,forward:this.keys.has("KeyW")||this.keys.has("ArrowUp")||t&&n>.35,back:this.keys.has("KeyS")||this.keys.has("ArrowDown")||t&&n<-.35,turnLeft:this.keys.has("ArrowLeft")||this.keys.has("KeyQ"),turnRight:this.keys.has("ArrowRight")||this.keys.has("KeyE"),jump:this.keys.has("Space")||this.touch.popHeld,jumpPressed:this.jumpQueued||i,grab:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyF")||this.mouseButtons.has(2)||this.touch.grabHeld,mouseDeltaX:this.mouseDeltaX,mouseDrag:this.mouseButtons.has(0),pointerLocked:this.pointerLocked,touchActive:t,touchX:e,touchY:n,isMobile:this.touch.isMobile};return this.mouseDeltaX=0,this.jumpQueued=!1,r}_updateCamera(t){if(this.gameState==="menu"){this.menuOrbitAngle+=t*.22;const m=this.physics.pos,p=Math.sin(this.menuOrbitAngle)*7.5,M=Math.cos(this.menuOrbitAngle)*7.5+3.5;this.camera.position.set(m.x+p,m.y+3.4,m.z+M),this.camera.lookAt(m.x,m.y+.4,m.z-14),this.camera.fov+=(60-this.camera.fov)*Math.min(1,t*4),this.camera.updateProjectionMatrix();return}const e=this.physics.pos,n=this.physics.speed,i=Math.atan2(-this.physics.vel.x,-this.physics.vel.z);let r=this.physics.yaw;if(this.physics.state==="AIRBORNE"){const m=Math.atan2(Math.sin(this.physics.yaw),Math.cos(this.physics.yaw));r=Math.abs(this.physics.trickSpinAccum)>1.5?i:m*.9+i*.1}else this.physics.state==="GRINDING"?r=this.physics.railYaw*.85+i*.15:this.physics.state==="SURFING"?r=this.physics.yaw*.92+i*.08:r=this.physics.yaw*.78+i*.22;const a=9.2+Math.min(3.8,n*.045)-(this.physics.state==="GRINDING"?.6:0),o=this.physics.state==="GRINDING"?3.35:3.8+(this.physics.state==="SURFING"?.5:0),c=new D(e.x+Math.sin(r)*a,e.y+o,e.z+Math.cos(r)*a),l=this.terrain.getHeight(c.x,c.z)+1.8;c.y<l&&(c.y=l);const h=1-Math.exp(-10.5*t);this.camPos.lerp(c,h);const u=new D(e.x-Math.sin(r)*22,e.y-1.6,e.z-Math.cos(r)*22),d=1-Math.exp(-13.5*t);this.camLookAt.lerp(u,d),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLookAt);const f=this.physics.state==="GRINDING"?0:this.physics.state==="SURFING"?this.physics.surfFaceSide*.095:-this.physics.carveLean*.045;this.camRoll+=(f-this.camRoll)*Math.min(1,t*7),this.camera.rotation.z+=this.camRoll;const _=(this.camera.aspect<.85?82:64)+Math.min(20,Math.max(0,(n-18)*.42));this.camera.fov+=(_-this.camera.fov)*Math.min(1,t*6),this.camera.updateProjectionMatrix()}_updateEnvironment(t){const e=this.physics.pos;this.skyDome.position.copy(e),this.auroraMesh&&this.auroraMesh.visible&&(this.auroraMesh.position.set(e.x,e.y+115,e.z-290),this.auroraMat.uniforms.uTime.value=t*.001),this.sunLight.position.set(e.x+65,e.y+85,e.z+35),this.sunLight.target.position.set(e.x,e.y-10,e.z-35),this.sunLight.target.updateMatrixWorld()}_loop(t){requestAnimationFrame(n=>this._loop(n));const e=Math.min(.05,(t-this.lastTime)/1e3);if(this.lastTime=t,this.gameState==="playing"){const n=this._readInput();this.accumulator+=e;const i=Math.max(1,Math.floor(this.accumulator/this.fixedDt)),r=n.mouseDeltaX/i;let a=0;for(;this.accumulator>=this.fixedDt;){const h={...n,mouseDeltaX:r,jumpPressed:a===0&&n.jumpPressed};this.physics.step(this.fixedDt,h),this.accumulator-=this.fixedDt,a++}this.course.update(this.physics.pos.z,e),this.terrain.update(this.physics.pos.z);const o=this.course.getWeatherAtZ(this.physics.pos.z);this.particles.setWeather(o);const c=De[this.selectedMap].sky.fogDensity,l=o==="medium"?c*1.48:o==="light"?c*1.15:c*.85;this.scene.fog.density+=(l-this.scene.fog.density)*Math.min(1,e*.8),this.rider.update(this.physics,e),this.particles.update(this.physics,e),this.hud.update(this.physics,n,this.course.getCurrentStageInfo(this.physics.pos.z)),this.sound.updateContinuous(this.physics,!0)}else this.sound.updateContinuous(this.physics,!1),this.gameState==="menu"&&(this.rider.update(this.physics,e),this.particles.update(this.physics,e));this._updateCamera(e),this._updateEnvironment(t),this.renderer.render(this.scene,this.camera)}}const Co=()=>new qp;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",Co):Co();
