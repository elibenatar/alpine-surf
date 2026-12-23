(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ya="170",ic=0,Za=1,nc=2,cl=1,hl=2,di=3,Ui=0,Ae=1,Ce=2,vi=0,$i=1,Kn=2,Ka=3,$a=4,sc=5,qi=100,rc=101,ac=102,oc=103,lc=104,cc=200,hc=201,uc=202,dc=203,Nr=204,Ur=205,fc=206,pc=207,mc=208,gc=209,_c=210,vc=211,xc=212,Mc=213,Sc=214,kr=0,Or=1,Fr=2,En=3,zr=4,Br=5,Gr=6,Hr=7,ul=0,yc=1,bc=2,Ii=0,dl=1,fl=2,pl=3,ba=4,Ec=5,ml=6,gl=7,_l=300,Tn=301,wn=302,Vr=303,Wr=304,Vs=306,Ji=1e3,mi=1001,Xr=1002,Ze=1003,Tc=1004,ss=1005,ii=1006,Ks=1007,Ki=1008,Si=1009,vl=1010,xl=1011,$n=1012,Ea=1013,ji=1014,gi=1015,xi=1016,Ta=1017,wa=1018,An=1020,Ml=35902,Sl=1021,yl=1022,qe=1023,bl=1024,El=1025,yn=1026,Rn=1027,Tl=1028,Aa=1029,wl=1030,Ra=1031,Ca=1033,Ds=33776,Is=33777,Ns=33778,Us=33779,Yr=35840,qr=35841,Zr=35842,Kr=35843,$r=36196,Jr=37492,jr=37496,Qr=37808,ta=37809,ea=37810,ia=37811,na=37812,sa=37813,ra=37814,aa=37815,oa=37816,la=37817,ca=37818,ha=37819,ua=37820,da=37821,ks=36492,fa=36494,pa=36495,Al=36283,ma=36284,ga=36285,_a=36286,wc=3200,Ac=3201,Rl=0,Rc=1,fi="",Ne="srgb",Dn="srgb-linear",Ws="linear",ie="srgb",sn=7680,Ja=519,Cc=512,Pc=513,Lc=514,Cl=515,Dc=516,Ic=517,Nc=518,Uc=519,ja=35044,Qa="300 es",_i=2e3,zs=2001;class In{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$s=Math.PI/180,va=180/Math.PI;function Qn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ee[r&255]+Ee[r>>8&255]+Ee[r>>16&255]+Ee[r>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]).toLowerCase()}function we(r,t,e){return Math.max(t,Math.min(e,r))}function kc(r,t){return(r%t+t)%t}function Js(r,t,e){return(1-e)*r+e*t}function zn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ie(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,i,n,s,a,o,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,c,l)}set(t,e,i,n,s,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],_=n[0],g=n[3],p=n[6],x=n[1],M=n[4],v=n[7],C=n[2],b=n[5],E=n[8];return s[0]=a*_+o*x+c*C,s[3]=a*g+o*M+c*b,s[6]=a*p+o*v+c*E,s[1]=l*_+u*x+d*C,s[4]=l*g+u*M+d*b,s[7]=l*p+u*v+d*E,s[2]=h*_+f*x+m*C,s[5]=h*g+f*M+m*b,s[8]=h*p+f*v+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*s*u+i*o*c+n*s*l-n*a*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*s,f=l*s-a*c,m=e*d+i*h+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(n*l-u*i)*_,t[2]=(o*i-n*a)*_,t[3]=h*_,t[4]=(u*e-n*c)*_,t[5]=(n*s-o*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(js.makeScale(t,e)),this}rotate(t){return this.premultiply(js.makeRotation(-t)),this}translate(t,e){return this.premultiply(js.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const js=new zt;function Pl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Bs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Oc(){const r=Bs("canvas");return r.style.display="block",r}const to={};function Xn(r){r in to||(to[r]=!0,console.warn(r))}function Fc(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function zc(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bc(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(r.r=bn(r.r),r.g=bn(r.g),r.b=bn(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fi?Ws:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Mi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function bn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const eo=[.64,.33,.3,.6,.15,.06],io=[.2126,.7152,.0722],no=[.3127,.329],so=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ro=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Dn]:{primaries:eo,whitePoint:no,transfer:Ws,toXYZ:so,fromXYZ:ro,luminanceCoefficients:io,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:eo,whitePoint:no,transfer:ie,toXYZ:so,fromXYZ:ro,luminanceCoefficients:io,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let rn;class Gc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rn===void 0&&(rn=Bs("canvas")),rn.width=t.width,rn.height=t.height;const i=rn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Mi(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hc=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Qs(n[a].image)):s.push(Qs(n[a]))}else s=Qs(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Qs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Gc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vc=0;class Pe extends In{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,i=mi,n=mi,s=ii,a=Ki,o=qe,c=Si,l=Pe.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=Qn(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=_l;Pe.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,n=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(f+1)/2,C=(p+1)/2,b=(u+h)/4,E=(d+_)/4,R=(m+g)/4;return M>v&&M>C?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=b/i,s=E/i):v>C?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=b/n,s=R/n):C<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(C),i=E/s,n=R/s),this.set(i,n,s,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wc extends In{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Pe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ll(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ke extends Wc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Dl extends Pe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xc extends Pe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let c=i[n+0],l=i[n+1],u=i[n+2],d=i[n+3];const h=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||c!==h||l!==f||u!==m){let g=1-o;const p=c*h+l*f+u*m+d*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),b=Math.atan2(C,p*x);g=Math.sin(g*b)/C,o=Math.sin(o*b)/C}const v=o*x;if(c=c*g+h*v,l=l*g+f*v,u=u*g+m*v,d=d*g+_*v,g===1-o){const C=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=C,l*=C,u*=C,d*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){const o=i[n],c=i[n+1],l=i[n+2],u=i[n+3],d=s[a],h=s[a+1],f=s[a+2],m=s[a+3];return t[e]=o*m+u*d+c*f-l*h,t[e+1]=c*m+u*h+l*d-o*f,t[e+2]=l*m+u*f+o*h-c*d,t[e+3]=u*m-o*d-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(n/2),d=o(s/2),h=c(i/2),f=c(n/2),m=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d+h*f*m;break;case"YZX":this._x=h*u*d+l*f*m,this._y=l*f*d+h*u*m,this._z=l*u*m-h*f*d,this._w=l*u*d-h*f*m;break;case"XZY":this._x=h*u*d-l*f*m,this._y=l*f*d-h*u*m,this._z=l*u*m+h*f*d,this._w=l*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+n*l-s*c,this._y=n*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-n*o,this._w=a*u-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=n*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ao.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ao.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),u=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+c*l+a*d-o*u,this.y=i+c*u+o*l-s*d,this.z=n+c*d+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tr.copy(this).projectOnVector(t),this.sub(tr)}reflect(t){return this.sub(tr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tr=new N,ao=new tn;class ts{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ve.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ve.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ve.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ve):Ve.fromBufferAttribute(s,a),Ve.applyMatrix4(t.matrixWorld),this.expandByPoint(Ve);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rs.copy(i.boundingBox)),rs.applyMatrix4(t.matrixWorld),this.union(rs)}const n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ve),Ve.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bn),as.subVectors(this.max,Bn),an.subVectors(t.a,Bn),on.subVectors(t.b,Bn),ln.subVectors(t.c,Bn),wi.subVectors(on,an),Ai.subVectors(ln,on),Fi.subVectors(an,ln);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Fi.z,Fi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Fi.z,0,-Fi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Fi.y,Fi.x,0];return!er(e,an,on,ln,as)||(e=[1,0,0,0,1,0,0,0,1],!er(e,an,on,ln,as))?!1:(os.crossVectors(wi,Ai),e=[os.x,os.y,os.z],er(e,an,on,ln,as))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ve).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ve).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new N,new N,new N,new N,new N,new N,new N,new N],Ve=new N,rs=new ts,an=new N,on=new N,ln=new N,wi=new N,Ai=new N,Fi=new N,Bn=new N,as=new N,os=new N,zi=new N;function er(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){zi.fromArray(r,s);const o=n.x*Math.abs(zi.x)+n.y*Math.abs(zi.y)+n.z*Math.abs(zi.z),c=t.dot(zi),l=e.dot(zi),u=i.dot(zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Yc=new ts,Gn=new N,ir=new N;class es{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Yc.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gn.subVectors(t,this.center);const e=Gn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Gn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ir.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gn.copy(t.center).add(ir)),this.expandByPoint(Gn.copy(t.center).sub(ir))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new N,nr=new N,ls=new N,Ri=new N,sr=new N,cs=new N,rr=new N;class Pa{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){nr.copy(t).add(e).multiplyScalar(.5),ls.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(nr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ls),o=Ri.dot(this.direction),c=-Ri.dot(ls),l=Ri.lengthSq(),u=Math.abs(1-a*a);let d,h,f,m;if(u>0)if(d=a*c-o,h=a*o-c,m=s*u,d>=0)if(h>=-m)if(h<=m){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(nr).addScaledVector(ls,h),f}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const i=ai.dot(this.direction),n=ai.dot(ai)-i*i,s=t.radius*t.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,n=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,n=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,n,s){sr.subVectors(e,t),cs.subVectors(i,t),rr.crossVectors(sr,cs);let a=this.direction.dot(rr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,t);const c=o*this.direction.dot(cs.crossVectors(Ri,cs));if(c<0)return null;const l=o*this.direction.dot(sr.cross(Ri));if(l<0||c+l>a)return null;const u=-o*Ri.dot(rr);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,n,s,a,o,c,l,u,d,h,f,m,_,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,c,l,u,d,h,f,m,_,g)}set(t,e,i,n,s,a,o,c,l,u,d,h,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/cn.setFromMatrixColumn(t,0).length(),s=1/cn.setFromMatrixColumn(t,1).length(),a=1/cn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const h=a*u,f=a*d,m=o*u,_=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=h-_*l,e[9]=-o*c,e[2]=_-h*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const h=c*u,f=c*d,m=l*u,_=l*d;e[0]=h+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=_+h*o,e[10]=a*c}else if(t.order==="ZXY"){const h=c*u,f=c*d,m=l*u,_=l*d;e[0]=h-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const h=a*u,f=a*d,m=o*u,_=o*d;e[0]=c*u,e[4]=m*l-f,e[8]=h*l+_,e[1]=c*d,e[5]=_*l+h,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const h=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*u,e[4]=_-h*d,e[8]=m*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*d+m,e[10]=h-_*d}else if(t.order==="XZY"){const h=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+_,e[5]=a*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qc,t,Zc)}lookAt(t,e,i){const n=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Ci.crossVectors(i,ke),Ci.lengthSq()===0&&(Math.abs(i.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Ci.crossVectors(i,ke)),Ci.normalize(),hs.crossVectors(ke,Ci),n[0]=Ci.x,n[4]=hs.x,n[8]=ke.x,n[1]=Ci.y,n[5]=hs.y,n[9]=ke.y,n[2]=Ci.z,n[6]=hs.z,n[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],M=i[7],v=i[11],C=i[15],b=n[0],E=n[4],R=n[8],y=n[12],S=n[1],w=n[5],P=n[9],L=n[13],I=n[2],k=n[6],B=n[10],W=n[14],H=n[3],tt=n[7],ot=n[11],Z=n[15];return s[0]=a*b+o*S+c*I+l*H,s[4]=a*E+o*w+c*k+l*tt,s[8]=a*R+o*P+c*B+l*ot,s[12]=a*y+o*L+c*W+l*Z,s[1]=u*b+d*S+h*I+f*H,s[5]=u*E+d*w+h*k+f*tt,s[9]=u*R+d*P+h*B+f*ot,s[13]=u*y+d*L+h*W+f*Z,s[2]=m*b+_*S+g*I+p*H,s[6]=m*E+_*w+g*k+p*tt,s[10]=m*R+_*P+g*B+p*ot,s[14]=m*y+_*L+g*W+p*Z,s[3]=x*b+M*S+v*I+C*H,s[7]=x*E+M*w+v*k+C*tt,s[11]=x*R+M*P+v*B+C*ot,s[15]=x*y+M*L+v*W+C*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+s*c*d-n*l*d-s*o*h+i*l*h+n*o*f-i*c*f)+_*(+e*c*f-e*l*h+s*a*h-n*a*f+n*l*u-s*c*u)+g*(+e*l*d-e*o*f-s*a*d+i*a*f+s*o*u-i*l*u)+p*(-n*o*u-e*c*d+e*o*h+n*a*d-i*a*h+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=d*g*l-_*h*l+_*c*f-o*g*f-d*c*p+o*h*p,M=m*h*l-u*g*l-m*c*f+a*g*f+u*c*p-a*h*p,v=u*_*l-m*d*l+m*o*f-a*_*f-u*o*p+a*d*p,C=m*d*c-u*_*c-m*o*h+a*_*h+u*o*g-a*d*g,b=e*x+i*M+n*v+s*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=x*E,t[1]=(_*h*s-d*g*s-_*n*f+i*g*f+d*n*p-i*h*p)*E,t[2]=(o*g*s-_*c*s+_*n*l-i*g*l-o*n*p+i*c*p)*E,t[3]=(d*c*s-o*h*s-d*n*l+i*h*l+o*n*f-i*c*f)*E,t[4]=M*E,t[5]=(u*g*s-m*h*s+m*n*f-e*g*f-u*n*p+e*h*p)*E,t[6]=(m*c*s-a*g*s-m*n*l+e*g*l+a*n*p-e*c*p)*E,t[7]=(a*h*s-u*c*s+u*n*l-e*h*l-a*n*f+e*c*f)*E,t[8]=v*E,t[9]=(m*d*s-u*_*s-m*i*f+e*_*f+u*i*p-e*d*p)*E,t[10]=(a*_*s-m*o*s+m*i*l-e*_*l-a*i*p+e*o*p)*E,t[11]=(u*o*s-a*d*s-u*i*l+e*d*l+a*i*f-e*o*f)*E,t[12]=C*E,t[13]=(u*_*n-m*d*n+m*i*h-e*_*h-u*i*g+e*d*g)*E,t[14]=(m*o*n-a*_*n-m*i*c+e*_*c+a*i*g-e*o*g)*E,t[15]=(a*d*n-u*o*n+u*i*c-e*d*c-a*i*h+e*o*h)*E,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,u*o+i,u*c-n*a,0,l*c-n*o,u*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,d=o+o,h=s*l,f=s*u,m=s*d,_=a*u,g=a*d,p=o*d,x=c*l,M=c*u,v=c*d,C=i.x,b=i.y,E=i.z;return n[0]=(1-(_+p))*C,n[1]=(f+v)*C,n[2]=(m-M)*C,n[3]=0,n[4]=(f-v)*b,n[5]=(1-(h+p))*b,n[6]=(g+x)*b,n[7]=0,n[8]=(m+M)*E,n[9]=(g-x)*E,n[10]=(1-(h+_))*E,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=cn.set(n[0],n[1],n[2]).length();const a=cn.set(n[4],n[5],n[6]).length(),o=cn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],We.copy(this);const l=1/s,u=1/a,d=1/o;return We.elements[0]*=l,We.elements[1]*=l,We.elements[2]*=l,We.elements[4]*=u,We.elements[5]*=u,We.elements[6]*=u,We.elements[8]*=d,We.elements[9]*=d,We.elements[10]*=d,e.setFromRotationMatrix(We),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=_i){const c=this.elements,l=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),h=(i+n)/(i-n);let f,m;if(o===_i)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===zs)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=_i){const c=this.elements,l=1/(e-t),u=1/(i-n),d=1/(a-s),h=(e+t)*l,f=(i+n)*u;let m,_;if(o===_i)m=(a+s)*d,_=-2*d;else if(o===zs)m=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cn=new N,We=new ce,qc=new N(0,0,0),Zc=new N(1,1,1),Ci=new N,hs=new N,ke=new N,oo=new ce,lo=new tn;class ni{constructor(t=0,e=0,i=0,n=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],u=n[9],d=n[2],h=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return oo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lo.setFromEuler(this),this.setFromQuaternion(lo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Il{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kc=0;const co=new N,hn=new tn,oi=new ce,us=new N,Hn=new N,$c=new N,Jc=new tn,ho=new N(1,0,0),uo=new N(0,1,0),fo=new N(0,0,1),po={type:"added"},jc={type:"removed"},un={type:"childadded",child:null},ar={type:"childremoved",child:null};class xe extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new N,e=new ni,i=new tn,n=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ce},normalMatrix:{value:new zt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hn.setFromAxisAngle(t,e),this.quaternion.multiply(hn),this}rotateOnWorldAxis(t,e){return hn.setFromAxisAngle(t,e),this.quaternion.premultiply(hn),this}rotateX(t){return this.rotateOnAxis(ho,t)}rotateY(t){return this.rotateOnAxis(uo,t)}rotateZ(t){return this.rotateOnAxis(fo,t)}translateOnAxis(t,e){return co.copy(t).applyQuaternion(this.quaternion),this.position.add(co.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ho,t)}translateY(t){return this.translateOnAxis(uo,t)}translateZ(t){return this.translateOnAxis(fo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?us.copy(t):us.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Hn,us,this.up):oi.lookAt(us,Hn,this.up),this.quaternion.setFromRotationMatrix(oi),n&&(oi.extractRotation(n.matrixWorld),hn.setFromRotationMatrix(oi),this.quaternion.premultiply(hn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(po),un.child=t,this.dispatchEvent(un),un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jc),ar.child=t,this.dispatchEvent(ar),ar.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(po),un.child=t,this.dispatchEvent(un),un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hn,t,$c),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hn,Jc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}xe.DEFAULT_UP=new N(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xe=new N,li=new N,or=new N,ci=new N,dn=new N,fn=new N,mo=new N,lr=new N,cr=new N,hr=new N,ur=new de,dr=new de,fr=new de;class Ye{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Xe.subVectors(t,e),n.cross(Xe);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Xe.subVectors(n,e),li.subVectors(i,e),or.subVectors(t,e);const a=Xe.dot(Xe),o=Xe.dot(li),c=Xe.dot(or),l=li.dot(li),u=li.dot(or),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,m=(a*u-o*c)*h;return s.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,n,s,a,o,c){return this.getBarycoord(t,e,i,n,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(t,e,i,n,s,a){return ur.setScalar(0),dr.setScalar(0),fr.setScalar(0),ur.fromBufferAttribute(t,e),dr.fromBufferAttribute(t,i),fr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ur,s.x),a.addScaledVector(dr,s.y),a.addScaledVector(fr,s.z),a}static isFrontFacing(t,e,i,n){return Xe.subVectors(i,e),li.subVectors(t,e),Xe.cross(li).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xe.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Xe.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ye.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ye.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Ye.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Ye.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ye.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let a,o;dn.subVectors(n,i),fn.subVectors(s,i),lr.subVectors(t,i);const c=dn.dot(lr),l=fn.dot(lr);if(c<=0&&l<=0)return e.copy(i);cr.subVectors(t,n);const u=dn.dot(cr),d=fn.dot(cr);if(u>=0&&d<=u)return e.copy(n);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(dn,a);hr.subVectors(t,s);const f=dn.dot(hr),m=fn.dot(hr);if(m>=0&&f<=m)return e.copy(s);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(fn,o);const g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return mo.subVectors(s,n),o=(d-u)/(d-u+(f-m)),e.copy(n).addScaledVector(mo,o);const p=1/(g+_+h);return a=_*p,o=h*p,e.copy(i).addScaledVector(dn,a).addScaledVector(fn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ds={h:0,s:0,l:0};function pr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class pt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=kc(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=pr(a,s,t+1/3),this.g=pr(a,s,t),this.b=pr(a,s,t-1/3)}return Zt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ne){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=Nl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Zt.fromWorkingColorSpace(Te.copy(this),t),Math.round(we(Te.r*255,0,255))*65536+Math.round(we(Te.g*255,0,255))*256+Math.round(we(Te.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Te.copy(this),e);const i=Te.r,n=Te.g,s=Te.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(n-s)/d+(n<s?6:0);break;case n:c=(s-i)/d+2;break;case s:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Ne){Zt.fromWorkingColorSpace(Te.copy(this),t);const e=Te.r,i=Te.g,n=Te.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(ds);const i=Js(Pi.h,ds.h,e),n=Js(Pi.s,ds.s,e),s=Js(Pi.l,ds.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Te=new pt;pt.NAMES=Nl;let Qc=0;class en extends In{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Qn(),this.name="",this.blending=$i,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Ur,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=En,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sn,this.stencilZFail=sn,this.stencilZPass=sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nr&&(i.blendSrc=this.blendSrc),this.blendDst!==Ur&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==En&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ja&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jn extends en{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new N,fs=new yt;class ge{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ja,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fs.fromBufferAttribute(this,e),fs.applyMatrix3(t),this.setXY(e,fs.x,fs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ie(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ja&&(t.usage=this.usage),t}}class Ul extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class kl extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Kt extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}}let th=0;const ze=new ce,mr=new xe,pn=new N,Oe=new ts,Vn=new ts,be=new N;class ae extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pl(t)?kl:Ul)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,i){return ze.makeTranslation(t,e,i),this.applyMatrix4(ze),this}scale(t,e,i){return ze.makeScale(t,e,i),this.applyMatrix4(ze),this}lookAt(t){return mr.lookAt(t),mr.updateMatrix(),this.applyMatrix4(mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pn).negate(),this.translate(pn.x,pn.y,pn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Oe.setFromBufferAttribute(s),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Vn.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Oe.min,Vn.min),Oe.expandByPoint(be),be.addVectors(Oe.max,Vn.max),Oe.expandByPoint(be)):(Oe.expandByPoint(Vn.min),Oe.expandByPoint(Vn.max))}Oe.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)be.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(be));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)be.fromBufferAttribute(o,l),c&&(pn.fromBufferAttribute(t,l),be.add(pn)),n=Math.max(n,i.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new N,c[R]=new N;const l=new N,u=new N,d=new N,h=new yt,f=new yt,m=new yt,_=new N,g=new N;function p(R,y,S){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,y),d.fromBufferAttribute(i,S),h.fromBufferAttribute(s,R),f.fromBufferAttribute(s,y),m.fromBufferAttribute(s,S),u.sub(l),d.sub(l),f.sub(h),m.sub(h);const w=1/(f.x*m.y-m.x*f.y);isFinite(w)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(w),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(w),o[R].add(_),o[y].add(_),o[S].add(_),c[R].add(g),c[y].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,y=x.length;R<y;++R){const S=x[R],w=S.start,P=S.count;for(let L=w,I=w+P;L<I;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new N,v=new N,C=new N,b=new N;function E(R){C.fromBufferAttribute(n,R),b.copy(C);const y=o[R];M.copy(y),M.sub(C.multiplyScalar(C.dot(y))).normalize(),v.crossVectors(b,y);const w=v.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,w)}for(let R=0,y=x.length;R<y;++R){const S=x[R],w=S.start,P=S.count;for(let L=w,I=w+P;L<I;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const n=new N,s=new N,a=new N,o=new N,c=new N,l=new N,u=new N,d=new N;if(t)for(let h=0,f=t.count;h<f;h+=3){const m=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,s),d.subVectors(n,s),u.cross(d),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)n.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,s),d.subVectors(n,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)h[m++]=l[f++]}return new ge(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,i);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=t(h,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(n[c]=u,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const l in n){const u=n[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const go=new ce,Bi=new Pa,ps=new es,_o=new N,ms=new N,gs=new N,_s=new N,gr=new N,vs=new N,vo=new N,xs=new N;class it extends xe{constructor(t=new ae,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){vs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],d=s[c];u!==0&&(gr.fromBufferAttribute(d,t),a?vs.addScaledVector(gr,u):vs.addScaledVector(gr.sub(e),u))}e.add(vs)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ps.copy(i.boundingSphere),ps.applyMatrix4(s),Bi.copy(t.ray).recast(t.near),!(ps.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ps,_o)===null||Bi.origin.distanceToSquared(_o)>(t.far-t.near)**2))&&(go.copy(s).invert(),Bi.copy(t.ray).applyMatrix4(go),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let n;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,C=M;v<C;v+=3){const b=o.getX(v),E=o.getX(v+1),R=o.getX(v+2);n=Ms(this,p,t,i,l,u,d,b,E,R),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);n=Ms(this,a,t,i,l,u,d,x,M,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,C=M;v<C;v+=3){const b=v,E=v+1,R=v+2;n=Ms(this,p,t,i,l,u,d,b,E,R),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=g,M=g+1,v=g+2;n=Ms(this,a,t,i,l,u,d,x,M,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function eh(r,t,e,i,n,s,a,o){let c;if(t.side===Ae?c=i.intersectTriangle(a,s,n,!0,o):c=i.intersectTriangle(n,s,a,t.side===Ui,o),c===null)return null;xs.copy(o),xs.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(xs);return l<e.near||l>e.far?null:{distance:l,point:xs.clone(),object:r}}function Ms(r,t,e,i,n,s,a,o,c,l){r.getVertexPosition(o,ms),r.getVertexPosition(c,gs),r.getVertexPosition(l,_s);const u=eh(r,t,e,i,ms,gs,_s,vo);if(u){const d=new N;Ye.getBarycoord(vo,ms,gs,_s,d),n&&(u.uv=Ye.getInterpolatedAttribute(n,o,c,l,d,new yt)),s&&(u.uv1=Ye.getInterpolatedAttribute(s,o,c,l,d,new yt)),a&&(u.normal=Ye.getInterpolatedAttribute(a,o,c,l,d,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new N,materialIndex:0};Ye.getNormal(ms,gs,_s,h.normal),u.face=h,u.barycoord=d}return u}class Vt extends ae{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,i,e,t,a,s,0),m("z","y","x",1,-1,i,e,-t,a,s,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function m(_,g,p,x,M,v,C,b,E,R,y){const S=v/E,w=C/R,P=v/2,L=C/2,I=b/2,k=E+1,B=R+1;let W=0,H=0;const tt=new N;for(let ot=0;ot<B;ot++){const Z=ot*w-L;for(let St=0;St<k;St++){const It=St*S-P;tt[_]=It*x,tt[g]=Z*M,tt[p]=I,l.push(tt.x,tt.y,tt.z),tt[_]=0,tt[g]=0,tt[p]=b>0?1:-1,u.push(tt.x,tt.y,tt.z),d.push(St/E),d.push(1-ot/R),W+=1}}for(let ot=0;ot<R;ot++)for(let Z=0;Z<E;Z++){const St=h+Z+k*ot,It=h+Z+k*(ot+1),q=h+(Z+1)+k*(ot+1),et=h+(Z+1)+k*ot;c.push(St,It,et),c.push(It,q,et),H+=6}o.addGroup(f,H,y),f+=H,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cn(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Re(r){const t={};for(let e=0;e<r.length;e++){const i=Cn(r[e]);for(const n in i)t[n]=i[n]}return t}function ih(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ol(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const jn={clone:Cn,merge:Re};var nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends en{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nh,this.fragmentShader=sh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cn(t.uniforms),this.uniformsGroups=ih(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Fl extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new N,xo=new yt,Mo=new yt;class Be extends Fl{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,xo,Mo),e.subVectors(Mo,xo)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mn=-90,gn=1;class rh extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Be(mn,gn,t,e);n.layers=this.layers,this.add(n);const s=new Be(mn,gn,t,e);s.layers=this.layers,this.add(s);const a=new Be(mn,gn,t,e);a.layers=this.layers,this.add(a);const o=new Be(mn,gn,t,e);o.layers=this.layers,this.add(o);const c=new Be(mn,gn,t,e);c.layers=this.layers,this.add(c);const l=new Be(mn,gn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class zl extends Pe{constructor(t,e,i,n,s,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Tn,super(t,e,i,n,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ah extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new zl(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Vt(5,5,5),s=new ve({name:"CubemapFromEquirect",uniforms:Cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ae,blending:vi});s.uniforms.tEquirect.value=e;const a=new it(n,s),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=ii),new rh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}}const _r=new N,oh=new N,lh=new zt;class Xi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=_r.subVectors(i,e).cross(oh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(_r),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||lh.getNormalMatrix(t),n=this.coplanarPoint(_r).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new es,Ss=new N;class La{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,s=new Xi,a=new Xi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i){const i=this.planes,n=t.elements,s=n[0],a=n[1],o=n[2],c=n[3],l=n[4],u=n[5],d=n[6],h=n[7],f=n[8],m=n[9],_=n[10],g=n[11],p=n[12],x=n[13],M=n[14],v=n[15];if(i[0].setComponents(c-s,h-l,g-f,v-p).normalize(),i[1].setComponents(c+s,h+l,g+f,v+p).normalize(),i[2].setComponents(c+a,h+u,g+m,v+x).normalize(),i[3].setComponents(c-a,h-u,g-m,v-x).normalize(),i[4].setComponents(c-o,h-d,g-_,v-M).normalize(),e===_i)i[5].setComponents(c+o,h+d,g+_,v+M).normalize();else if(e===zs)i[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ss.x=n.normal.x>0?t.max.x:t.min.x,Ss.y=n.normal.y>0?t.max.y:t.min.y,Ss.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bl(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ch(r){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const u=c.array,d=c.updateRanges;if(r.bindBuffer(l,o),d.length===0)r.bufferSubData(l,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];r.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:s,update:a}}class Nn extends ae{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,u=c+1,d=t/o,h=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const x=p*h-a;for(let M=0;M<l;M++){const v=M*d-s;m.push(v,-x,0),_.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const M=x+l*p,v=x+l*(p+1),C=x+1+l*(p+1),b=x+1+l*p;f.push(M,v,b),f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.width,t.height,t.widthSegments,t.heightSegments)}}var hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uh=`#ifdef USE_ALPHAHASH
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
#endif`,dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ph=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gh=`#ifdef USE_AOMAP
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
#endif`,_h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vh=`#ifdef USE_BATCHING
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
#endif`,xh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bh=`#ifdef USE_IRIDESCENCE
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
#endif`,Eh=`#ifdef USE_BUMPMAP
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
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ch=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ih=`#define PI 3.141592653589793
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
} // validated`,Nh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uh=`vec3 transformedNormal = objectNormal;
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
#endif`,kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Vh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yh=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$h=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jh=`#ifdef USE_GRADIENTMAP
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
}`,jh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eu=`uniform bool receiveShadow;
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
#endif`,iu=`#ifdef USE_ENVMAP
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
#endif`,nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ru=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ou=`PhysicalMaterial material;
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
#endif`,lu=`struct PhysicalMaterial {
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
}`,cu=`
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
#endif`,hu=`#if defined( RE_IndirectDiffuse )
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,du=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xu=`#if defined( USE_POINTS_UV )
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
#endif`,Mu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`#ifdef USE_MORPHTARGETS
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
#endif`,wu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Du=`#ifdef USE_NORMALMAP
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
#endif`,Iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ku=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ou=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zu=`float getShadowMask() {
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
}`,Ku=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$u=`#ifdef USE_SKINNING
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
#endif`,Ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ju=`#ifdef USE_SKINNING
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
#endif`,Qu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ed=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,id=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nd=`#ifdef USE_TRANSMISSION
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
#endif`,sd=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hd=`uniform sampler2D t2D;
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`#include <common>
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
}`,gd=`#if DEPTH_PACKING == 3200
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
}`,_d=`#define DISTANCE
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
}`,vd=`#define DISTANCE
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Md=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sd=`uniform float scale;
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
}`,yd=`uniform vec3 diffuse;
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
}`,bd=`#include <common>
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
}`,Ed=`uniform vec3 diffuse;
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
}`,Td=`#define LAMBERT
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
}`,wd=`#define LAMBERT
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
}`,Ad=`#define MATCAP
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
}`,Cd=`#define NORMAL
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
}`,Pd=`#define NORMAL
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
}`,Ld=`#define PHONG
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
}`,Dd=`#define PHONG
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
}`,Id=`#define STANDARD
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
}`,Nd=`#define STANDARD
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
}`,Ud=`#define TOON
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
}`,kd=`#define TOON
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
}`,Od=`uniform float size;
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
}`,Fd=`uniform vec3 diffuse;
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
}`,zd=`#include <common>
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
}`,Bd=`uniform vec3 color;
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
}`,Gd=`uniform float rotation;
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
}`,Hd=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:hh,alphahash_pars_fragment:uh,alphamap_fragment:dh,alphamap_pars_fragment:fh,alphatest_fragment:ph,alphatest_pars_fragment:mh,aomap_fragment:gh,aomap_pars_fragment:_h,batching_pars_vertex:vh,batching_vertex:xh,begin_vertex:Mh,beginnormal_vertex:Sh,bsdfs:yh,iridescence_fragment:bh,bumpmap_pars_fragment:Eh,clipping_planes_fragment:Th,clipping_planes_pars_fragment:wh,clipping_planes_pars_vertex:Ah,clipping_planes_vertex:Rh,color_fragment:Ch,color_pars_fragment:Ph,color_pars_vertex:Lh,color_vertex:Dh,common:Ih,cube_uv_reflection_fragment:Nh,defaultnormal_vertex:Uh,displacementmap_pars_vertex:kh,displacementmap_vertex:Oh,emissivemap_fragment:Fh,emissivemap_pars_fragment:zh,colorspace_fragment:Bh,colorspace_pars_fragment:Gh,envmap_fragment:Hh,envmap_common_pars_fragment:Vh,envmap_pars_fragment:Wh,envmap_pars_vertex:Xh,envmap_physical_pars_fragment:iu,envmap_vertex:Yh,fog_vertex:qh,fog_pars_vertex:Zh,fog_fragment:Kh,fog_pars_fragment:$h,gradientmap_pars_fragment:Jh,lightmap_pars_fragment:jh,lights_lambert_fragment:Qh,lights_lambert_pars_fragment:tu,lights_pars_begin:eu,lights_toon_fragment:nu,lights_toon_pars_fragment:su,lights_phong_fragment:ru,lights_phong_pars_fragment:au,lights_physical_fragment:ou,lights_physical_pars_fragment:lu,lights_fragment_begin:cu,lights_fragment_maps:hu,lights_fragment_end:uu,logdepthbuf_fragment:du,logdepthbuf_pars_fragment:fu,logdepthbuf_pars_vertex:pu,logdepthbuf_vertex:mu,map_fragment:gu,map_pars_fragment:_u,map_particle_fragment:vu,map_particle_pars_fragment:xu,metalnessmap_fragment:Mu,metalnessmap_pars_fragment:Su,morphinstance_vertex:yu,morphcolor_vertex:bu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Tu,morphtarget_vertex:wu,normal_fragment_begin:Au,normal_fragment_maps:Ru,normal_pars_fragment:Cu,normal_pars_vertex:Pu,normal_vertex:Lu,normalmap_pars_fragment:Du,clearcoat_normal_fragment_begin:Iu,clearcoat_normal_fragment_maps:Nu,clearcoat_pars_fragment:Uu,iridescence_pars_fragment:ku,opaque_fragment:Ou,packing:Fu,premultiplied_alpha_fragment:zu,project_vertex:Bu,dithering_fragment:Gu,dithering_pars_fragment:Hu,roughnessmap_fragment:Vu,roughnessmap_pars_fragment:Wu,shadowmap_pars_fragment:Xu,shadowmap_pars_vertex:Yu,shadowmap_vertex:qu,shadowmask_pars_fragment:Zu,skinbase_vertex:Ku,skinning_pars_vertex:$u,skinning_vertex:Ju,skinnormal_vertex:ju,specularmap_fragment:Qu,specularmap_pars_fragment:td,tonemapping_fragment:ed,tonemapping_pars_fragment:id,transmission_fragment:nd,transmission_pars_fragment:sd,uv_pars_fragment:rd,uv_pars_vertex:ad,uv_vertex:od,worldpos_vertex:ld,background_vert:cd,background_frag:hd,backgroundCube_vert:ud,backgroundCube_frag:dd,cube_vert:fd,cube_frag:pd,depth_vert:md,depth_frag:gd,distanceRGBA_vert:_d,distanceRGBA_frag:vd,equirect_vert:xd,equirect_frag:Md,linedashed_vert:Sd,linedashed_frag:yd,meshbasic_vert:bd,meshbasic_frag:Ed,meshlambert_vert:Td,meshlambert_frag:wd,meshmatcap_vert:Ad,meshmatcap_frag:Rd,meshnormal_vert:Cd,meshnormal_frag:Pd,meshphong_vert:Ld,meshphong_frag:Dd,meshphysical_vert:Id,meshphysical_frag:Nd,meshtoon_vert:Ud,meshtoon_frag:kd,points_vert:Od,points_frag:Fd,shadow_vert:zd,shadow_frag:Bd,sprite_vert:Gd,sprite_frag:Hd},ft={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ei={basic:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Re([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Re([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Re([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Re([ft.points,ft.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Re([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Re([ft.common,ft.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Re([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Re([ft.sprite,ft.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Re([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Re([ft.lights,ft.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};ei.physical={uniforms:Re([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const ys={r:0,b:0,g:0},Hi=new ni,Vd=new ce;function Wd(r,t,e,i,n,s,a){const o=new pt(0);let c=s===!0?0:1,l,u,d=null,h=0,f=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=m(x);v===null?p(o,c):v&&v.isColor&&(p(v,1),M=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(x,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===Vs)?(u===void 0&&(u=new it(new Vt(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Cn(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Hi.copy(M.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vd.makeRotationFromEuler(Hi)),u.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ie,(d!==v||h!==v.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,d=v,h=v.version,f=r.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new it(new Nn(2,2),new ve({name:"BackgroundMaterial",uniforms:Cn(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,d=v,h=v.version,f=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(ys,Ol(r)),i.buffers.color.setClear(ys.r,ys.g,ys.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:_,addToRenderList:g}}function Xd(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null);let s=n,a=!1;function o(S,w,P,L,I){let k=!1;const B=d(L,P,w);s!==B&&(s=B,l(s.object)),k=f(S,L,P,I),k&&m(S,L,P,I),I!==null&&t.update(I,r.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(S,w,P,L),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function u(S){return r.deleteVertexArray(S)}function d(S,w,P){const L=P.wireframe===!0;let I=i[S.id];I===void 0&&(I={},i[S.id]=I);let k=I[w.id];k===void 0&&(k={},I[w.id]=k);let B=k[L];return B===void 0&&(B=h(c()),k[L]=B),B}function h(S){const w=[],P=[],L=[];for(let I=0;I<e;I++)w[I]=0,P[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:L,object:S,attributes:{},index:null}}function f(S,w,P,L){const I=s.attributes,k=w.attributes;let B=0;const W=P.getAttributes();for(const H in W)if(W[H].location>=0){const ot=I[H];let Z=k[H];if(Z===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),ot===void 0||ot.attribute!==Z||Z&&ot.data!==Z.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function m(S,w,P,L){const I={},k=w.attributes;let B=0;const W=P.getAttributes();for(const H in W)if(W[H].location>=0){let ot=k[H];ot===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));const Z={};Z.attribute=ot,ot&&ot.data&&(Z.data=ot.data),I[H]=Z,B++}s.attributes=I,s.attributesNum=B,s.index=L}function _(){const S=s.newAttributes;for(let w=0,P=S.length;w<P;w++)S[w]=0}function g(S){p(S,0)}function p(S,w){const P=s.newAttributes,L=s.enabledAttributes,I=s.attributeDivisors;P[S]=1,L[S]===0&&(r.enableVertexAttribArray(S),L[S]=1),I[S]!==w&&(r.vertexAttribDivisor(S,w),I[S]=w)}function x(){const S=s.newAttributes,w=s.enabledAttributes;for(let P=0,L=w.length;P<L;P++)w[P]!==S[P]&&(r.disableVertexAttribArray(P),w[P]=0)}function M(S,w,P,L,I,k,B){B===!0?r.vertexAttribIPointer(S,w,P,I,k):r.vertexAttribPointer(S,w,P,L,I,k)}function v(S,w,P,L){_();const I=L.attributes,k=P.getAttributes(),B=w.defaultAttributeValues;for(const W in k){const H=k[W];if(H.location>=0){let tt=I[W];if(tt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){const ot=tt.normalized,Z=tt.itemSize,St=t.get(tt);if(St===void 0)continue;const It=St.buffer,q=St.type,et=St.bytesPerElement,dt=q===r.INT||q===r.UNSIGNED_INT||tt.gpuType===Ea;if(tt.isInterleavedBufferAttribute){const ct=tt.data,Lt=ct.stride,Nt=tt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ot=0;Ot<H.locationSize;Ot++)p(H.location+Ot,ct.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<H.locationSize;Ot++)g(H.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,It);for(let Ot=0;Ot<H.locationSize;Ot++)M(H.location+Ot,Z/H.locationSize,q,ot,Lt*et,(Nt+Z/H.locationSize*Ot)*et,dt)}else{if(tt.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)p(H.location+ct,tt.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<H.locationSize;ct++)g(H.location+ct);r.bindBuffer(r.ARRAY_BUFFER,It);for(let ct=0;ct<H.locationSize;ct++)M(H.location+ct,Z/H.locationSize,q,ot,Z*et,Z/H.locationSize*ct*et,dt)}}else if(B!==void 0){const ot=B[W];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(H.location,ot);break;case 3:r.vertexAttrib3fv(H.location,ot);break;case 4:r.vertexAttrib4fv(H.location,ot);break;default:r.vertexAttrib1fv(H.location,ot)}}}}x()}function C(){R();for(const S in i){const w=i[S];for(const P in w){const L=w[P];for(const I in L)u(L[I].object),delete L[I];delete w[P]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const w=i[S.id];for(const P in w){const L=w[P];for(const I in L)u(L[I].object),delete L[I];delete w[P]}delete i[S.id]}function E(S){for(const w in i){const P=i[w];if(P[S.id]===void 0)continue;const L=P[S.id];for(const I in L)u(L[I].object),delete L[I];delete P[S.id]}}function R(){y(),a=!0,s!==n&&(s=n,l(s.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Yd(r,t,e){let i;function n(l){i=l}function s(l,u){r.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,d){d!==0&&(r.drawArraysInstanced(i,l,u,d),e.update(u,i,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];e.update(f,i,1)}function c(l,u,d,h){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_]*h[_];e.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function qd(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==qe&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Si&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gi&&!R)}function c(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function Zd(r){const t=this;let e=null,i=0,n=!1,s=!1;const a=new Xi,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||n;return n=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!n||m===null||m.length===0||s&&!g)s?u(null):l();else{const x=s?0:i,M=x*4;let v=p.clippingState||null;c.value=v,v=u(m,h,M,f);for(let C=0;C!==M;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(d[M]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Kd(r){let t=new WeakMap;function e(a,o){return o===Vr?a.mapping=Tn:o===Wr&&(a.mapping=wn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Vr||o===Wr)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new ah(c.height);return l.fromEquirectangularTexture(r,a),t.set(a,l),a.addEventListener("dispose",n),e(l.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Da extends Fl{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Sn=4,So=[.125,.215,.35,.446,.526,.582],Zi=20,vr=new Da,yo=new pt;let xr=null,Mr=0,Sr=0,yr=!1;const Yi=(1+Math.sqrt(5))/2,_n=1/Yi,bo=[new N(-Yi,_n,0),new N(Yi,_n,0),new N(-_n,0,Yi),new N(_n,0,Yi),new N(0,Yi,-_n),new N(0,Yi,_n),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class xa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){xr=this._renderer.getRenderTarget(),Mr=this._renderer.getActiveCubeFace(),Sr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=To(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xr,Mr,Sr),this._renderer.xr.enabled=yr,t.scissorTest=!1,bs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tn||t.mapping===wn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xr=this._renderer.getRenderTarget(),Mr=this._renderer.getActiveCubeFace(),Sr=this._renderer.getActiveMipmapLevel(),yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:xi,format:qe,colorSpace:Dn,depthBuffer:!1},n=Eo(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eo(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$d(s)),this._blurMaterial=Jd(s,t,e)}return n}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,vr)}_sceneToCubeUV(t,e,i,n){const o=new Be(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(yo),u.toneMapping=Ii,u.autoClear=!1;const f=new Jn({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),m=new it(new Vt,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(yo),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const M=this._cubeSize;bs(n,x*M,p>2?M:0,M,M),u.setRenderTarget(n),_&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Tn||t.mapping===wn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=wo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=To());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;bs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,vr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bo[(n-s-1)%bo.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new it(this._lodPlanes[n],l),h=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),_=s/m,g=isFinite(s)?1+Math.floor(u*_):Zi;g>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zi}`);const p=[];let x=0;for(let E=0;E<Zi;++E){const R=E/_,y=Math.exp(-R*R/2);p.push(y),E===0?x+=y:E<g&&(x+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:M}=this;h.dTheta.value=m,h.mipInt.value=M-i;const v=this._sizeLods[n],C=3*v*(n>M-Sn?n-M+Sn:0),b=4*(this._cubeSize-v);bs(e,C,b,3*v,2*v),c.setRenderTarget(e),c.render(d,vr)}}function $d(r){const t=[],e=[],i=[];let n=r;const s=r-Sn+1+So.length;for(let a=0;a<s;a++){const o=Math.pow(2,n);e.push(o);let c=1/o;a>r-Sn?c=So[a-r+Sn-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,R=b>2?0:-1,y=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(y,_*m*b),M.set(h,g*m*b);const S=[b,b,b,b,b,b];v.set(S,p*m*b)}const C=new ae;C.setAttribute("position",new ge(x,_)),C.setAttribute("uv",new ge(M,g)),C.setAttribute("faceIndex",new ge(v,p)),t.push(C),n>Sn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Eo(r,t,e){const i=new Ke(r,t,e);return i.texture.mapping=Vs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bs(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Jd(r,t,e){const i=new Float32Array(Zi),n=new N(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function To(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function wo(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ia(){return`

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
	`}function jd(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Vr||c===Wr,u=c===Tn||c===wn;if(l||u){let d=t.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new xa(r)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&n(f)?(e===null&&(e=new xa(r)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function n(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Qd(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Xn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function tf(r,t,e,i){const n={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);for(const m in h.morphAttributes){const _=h.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}h.removeEventListener("dispose",a),delete n[h.id];const f=s.get(h);f&&(t.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,e.memory.geometries++),h}function c(d){const h=d.attributes;for(const m in h)t.update(h[m],r.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],r.ARRAY_BUFFER)}}function l(d){const h=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const C=x[M+0],b=x[M+1],E=x[M+2];h.push(C,b,b,E,E,C)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const C=M+0,b=M+1,E=M+2;h.push(C,b,b,E,E,C)}}else return;const g=new(Pl(h)?kl:Ul)(h,1);g.version=_;const p=s.get(d);p&&t.remove(p),s.set(d,g)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function ef(r,t,e){let i;function n(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,f){r.drawElements(i,f,s,h*a),e.update(f,i,1)}function l(h,f,m){m!==0&&(r.drawElementsInstanced(i,f,s,h*a,m),e.update(f,i,m))}function u(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(h,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*_[x];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function nf(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function sf(r,t,e){const i=new WeakMap,n=new de;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let S=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let C=o.attributes.position.count*v,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*b*4*d),R=new Dl(E,C,b,d);R.type=gi,R.needsUpdate=!0;const y=v*4;for(let w=0;w<d;w++){const P=p[w],L=x[w],I=M[w],k=C*b*4*w;for(let B=0;B<P.count;B++){const W=B*y;m===!0&&(n.fromBufferAttribute(P,B),E[k+W+0]=n.x,E[k+W+1]=n.y,E[k+W+2]=n.z,E[k+W+3]=0),_===!0&&(n.fromBufferAttribute(L,B),E[k+W+4]=n.x,E[k+W+5]=n.y,E[k+W+6]=n.z,E[k+W+7]=0),g===!0&&(n.fromBufferAttribute(I,B),E[k+W+8]=n.x,E[k+W+9]=n.y,E[k+W+10]=n.z,E[k+W+11]=I.itemSize===4?n.w:1)}}h={count:d,texture:R,size:new yt(C,b)},i.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(r,"morphTargetBaseInfluence",_),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function rf(r,t,e,i){let n=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,d=t.get(c,u);if(n.get(d)!==l&&(t.update(d),n.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;n.get(h)!==l&&(h.update(),n.set(h,l))}return d}function a(){n=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}class Gl extends Pe{constructor(t,e,i,n,s,a,o,c,l,u=yn){if(u!==yn&&u!==Rn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===yn&&(i=ji),i===void 0&&u===Rn&&(i=An),super(null,n,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ze,this.minFilter=c!==void 0?c:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hl=new Pe,Ao=new Gl(1,1),Vl=new Dl,Wl=new Xc,Xl=new zl,Ro=[],Co=[],Po=new Float32Array(16),Lo=new Float32Array(9),Do=new Float32Array(4);function Un(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=Ro[n];if(s===void 0&&(s=new Float32Array(n),Ro[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Me(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Se(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Xs(r,t){let e=Co[t];e===void 0&&(e=new Int32Array(t),Co[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function af(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function of(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2fv(this.addr,t),Se(e,t)}}function lf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;r.uniform3fv(this.addr,t),Se(e,t)}}function cf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4fv(this.addr,t),Se(e,t)}}function hf(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Do.set(i),r.uniformMatrix2fv(this.addr,!1,Do),Se(e,i)}}function uf(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Lo.set(i),r.uniformMatrix3fv(this.addr,!1,Lo),Se(e,i)}}function df(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Po.set(i),r.uniformMatrix4fv(this.addr,!1,Po),Se(e,i)}}function ff(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function pf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2iv(this.addr,t),Se(e,t)}}function mf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3iv(this.addr,t),Se(e,t)}}function gf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4iv(this.addr,t),Se(e,t)}}function _f(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function vf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;r.uniform2uiv(this.addr,t),Se(e,t)}}function xf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;r.uniform3uiv(this.addr,t),Se(e,t)}}function Mf(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;r.uniform4uiv(this.addr,t),Se(e,t)}}function Sf(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Ao.compareFunction=Cl,s=Ao):s=Hl,e.setTexture2D(t||s,n)}function yf(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Wl,n)}function bf(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Xl,n)}function Ef(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Vl,n)}function Tf(r){switch(r){case 5126:return af;case 35664:return of;case 35665:return lf;case 35666:return cf;case 35674:return hf;case 35675:return uf;case 35676:return df;case 5124:case 35670:return ff;case 35667:case 35671:return pf;case 35668:case 35672:return mf;case 35669:case 35673:return gf;case 5125:return _f;case 36294:return vf;case 36295:return xf;case 36296:return Mf;case 35678:case 36198:case 36298:case 36306:case 35682:return Sf;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return bf;case 36289:case 36303:case 36311:case 36292:return Ef}}function wf(r,t){r.uniform1fv(this.addr,t)}function Af(r,t){const e=Un(t,this.size,2);r.uniform2fv(this.addr,e)}function Rf(r,t){const e=Un(t,this.size,3);r.uniform3fv(this.addr,e)}function Cf(r,t){const e=Un(t,this.size,4);r.uniform4fv(this.addr,e)}function Pf(r,t){const e=Un(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Lf(r,t){const e=Un(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Df(r,t){const e=Un(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function If(r,t){r.uniform1iv(this.addr,t)}function Nf(r,t){r.uniform2iv(this.addr,t)}function Uf(r,t){r.uniform3iv(this.addr,t)}function kf(r,t){r.uniform4iv(this.addr,t)}function Of(r,t){r.uniform1uiv(this.addr,t)}function Ff(r,t){r.uniform2uiv(this.addr,t)}function zf(r,t){r.uniform3uiv(this.addr,t)}function Bf(r,t){r.uniform4uiv(this.addr,t)}function Gf(r,t,e){const i=this.cache,n=t.length,s=Xs(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),Se(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Hl,s[a])}function Hf(r,t,e){const i=this.cache,n=t.length,s=Xs(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),Se(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Wl,s[a])}function Vf(r,t,e){const i=this.cache,n=t.length,s=Xs(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),Se(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Xl,s[a])}function Wf(r,t,e){const i=this.cache,n=t.length,s=Xs(e,n);Me(i,s)||(r.uniform1iv(this.addr,s),Se(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Vl,s[a])}function Xf(r){switch(r){case 5126:return wf;case 35664:return Af;case 35665:return Rf;case 35666:return Cf;case 35674:return Pf;case 35675:return Lf;case 35676:return Df;case 5124:case 35670:return If;case 35667:case 35671:return Nf;case 35668:case 35672:return Uf;case 35669:case 35673:return kf;case 5125:return Of;case 36294:return Ff;case 36295:return zf;case 36296:return Bf;case 35678:case 36198:case 36298:case 36306:case 35682:return Gf;case 35679:case 36299:case 36307:return Hf;case 35680:case 36300:case 36308:case 36293:return Vf;case 36289:case 36303:case 36311:case 36292:return Wf}}class Yf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tf(e.type)}}class qf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xf(e.type)}}class Zf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const br=/(\w+)(\])?(\[|\.)?/g;function Io(r,t){r.seq.push(t),r.map[t.id]=t}function Kf(r,t,e){const i=r.name,n=i.length;for(br.lastIndex=0;;){const s=br.exec(i),a=br.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Io(e,l===void 0?new Yf(o,r,t):new qf(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Zf(o),Io(e,d)),e=d}}}class Os{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);Kf(s,a,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function No(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const $f=37297;let Jf=0;function jf(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Uo=new zt;function Qf(r){Zt._getMatrix(Uo,Zt.workingColorSpace,r);const t=`mat3( ${Uo.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case Ws:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ko(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+jf(r.getShaderSource(t),a)}else return n}function tp(r,t){const e=Qf(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ep(r,t){let e;switch(t){case dl:e="Linear";break;case fl:e="Reinhard";break;case pl:e="Cineon";break;case ba:e="ACESFilmic";break;case ml:e="AgX";break;case gl:e="Neutral";break;case Ec:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Es=new N;function ip(){Zt.getLuminanceCoefficients(Es);const r=Es.x.toFixed(4),t=Es.y.toFixed(4),e=Es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function np(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function sp(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function rp(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Yn(r){return r!==""}function Oo(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fo(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ap=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(r){return r.replace(ap,lp)}const op=new Map;function lp(r,t){let e=Bt[t];if(e===void 0){const i=op.get(t);if(i!==void 0)e=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ma(e)}const cp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zo(r){return r.replace(cp,hp)}function hp(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Bo(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function up(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===hl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function dp(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Tn:case wn:t="ENVMAP_TYPE_CUBE";break;case Vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fp(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case wn:t="ENVMAP_MODE_REFRACTION";break}return t}function pp(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ul:t="ENVMAP_BLENDING_MULTIPLY";break;case yc:t="ENVMAP_BLENDING_MIX";break;case bc:t="ENVMAP_BLENDING_ADD";break}return t}function mp(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function gp(r,t,e,i){const n=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=up(e),l=dp(e),u=fp(e),d=pp(e),h=mp(e),f=np(e),m=sp(s),_=n.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yn).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yn).join(`
`),p.length>0&&(p+=`
`)):(g=[Bo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),p=[Bo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?ep("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,tp("linearToOutputTexel",e.outputColorSpace),ip(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yn).join(`
`)),a=Ma(a),a=Oo(a,e),a=Fo(a,e),o=Ma(o),o=Oo(o,e),o=Fo(o,e),a=zo(a),o=zo(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+a,v=x+p+o,C=No(n,n.VERTEX_SHADER,M),b=No(n,n.FRAGMENT_SHADER,v);n.attachShader(_,C),n.attachShader(_,b),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function E(w){if(r.debug.checkShaderErrors){const P=n.getProgramInfoLog(_).trim(),L=n.getShaderInfoLog(C).trim(),I=n.getShaderInfoLog(b).trim();let k=!0,B=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,_,C,b);else{const W=ko(n,C,"vertex"),H=ko(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+W+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||I==="")&&(B=!1);B&&(w.diagnostics={runnable:k,programLog:P,vertexShader:{log:L,prefix:g},fragmentShader:{log:I,prefix:p}})}n.deleteShader(C),n.deleteShader(b),R=new Os(n,_),y=rp(n,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(_,$f)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=b,this}let _p=0;class vp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new xp(t),e.set(t,i)),i}}class xp{constructor(t){this.id=_p++,this.code=t,this.usedTimes=0}}function Mp(r,t,e,i,n,s,a){const o=new Il,c=new vp,l=new Set,u=[],d=n.logarithmicDepthBuffer,h=n.vertexTextures;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,w,P,L){const I=P.fog,k=L.geometry,B=y.isMeshStandardMaterial?P.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),H=W&&W.mapping===Vs?W.image.height:null,tt=m[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ot=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=ot!==void 0?ot.length:0;let St=0;k.morphAttributes.position!==void 0&&(St=1),k.morphAttributes.normal!==void 0&&(St=2),k.morphAttributes.color!==void 0&&(St=3);let It,q,et,dt;if(tt){const Xt=ei[tt];It=Xt.vertexShader,q=Xt.fragmentShader}else It=y.vertexShader,q=y.fragmentShader,c.update(y),et=c.getVertexShaderID(y),dt=c.getFragmentShaderID(y);const ct=r.getRenderTarget(),Lt=r.state.buffers.depth.getReversed(),Nt=L.isInstancedMesh===!0,Ot=L.isBatchedMesh===!0,se=!!y.map,Wt=!!y.matcap,ue=!!W,O=!!y.aoMap,ye=!!y.lightMap,Gt=!!y.bumpMap,Ht=!!y.normalMap,Dt=!!y.displacementMap,ee=!!y.emissiveMap,Ct=!!y.metalnessMap,D=!!y.roughnessMap,T=y.anisotropy>0,V=y.clearcoat>0,J=y.dispersion>0,Q=y.iridescence>0,K=y.sheen>0,bt=y.transmission>0,mt=T&&!!y.anisotropyMap,vt=V&&!!y.clearcoatMap,qt=V&&!!y.clearcoatNormalMap,nt=V&&!!y.clearcoatRoughnessMap,xt=Q&&!!y.iridescenceMap,ut=Q&&!!y.iridescenceThicknessMap,ht=K&&!!y.sheenColorMap,at=K&&!!y.sheenRoughnessMap,Mt=!!y.specularMap,_t=!!y.specularColorMap,Et=!!y.specularIntensityMap,U=bt&&!!y.transmissionMap,j=bt&&!!y.thicknessMap,G=!!y.gradientMap,$=!!y.alphaMap,st=y.alphaTest>0,rt=!!y.alphaHash,Pt=!!y.extensions;let Jt=Ii;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Jt=r.toneMapping);const he={shaderID:tt,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:q,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:dt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&L._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&L.instanceColor!==null,instancingMorph:Nt&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Dn,alphaToCoverage:!!y.alphaToCoverage,map:se,matcap:Wt,envMap:ue,envMapMode:ue&&W.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:ye,bumpMap:Gt,normalMap:Ht,displacementMap:h&&Dt,emissiveMap:ee,normalMapObjectSpace:Ht&&y.normalMapType===Rc,normalMapTangentSpace:Ht&&y.normalMapType===Rl,metalnessMap:Ct,roughnessMap:D,anisotropy:T,anisotropyMap:mt,clearcoat:V,clearcoatMap:vt,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:ut,sheen:K,sheenColorMap:ht,sheenRoughnessMap:at,specularMap:Mt,specularColorMap:_t,specularIntensityMap:Et,transmission:bt,transmissionMap:U,thicknessMap:j,gradientMap:G,opaque:y.transparent===!1&&y.blending===$i&&y.alphaToCoverage===!1,alphaMap:$,alphaTest:st,alphaHash:rt,combine:y.combine,mapUv:se&&_(y.map.channel),aoMapUv:O&&_(y.aoMap.channel),lightMapUv:ye&&_(y.lightMap.channel),bumpMapUv:Gt&&_(y.bumpMap.channel),normalMapUv:Ht&&_(y.normalMap.channel),displacementMapUv:Dt&&_(y.displacementMap.channel),emissiveMapUv:ee&&_(y.emissiveMap.channel),metalnessMapUv:Ct&&_(y.metalnessMap.channel),roughnessMapUv:D&&_(y.roughnessMap.channel),anisotropyMapUv:mt&&_(y.anisotropyMap.channel),clearcoatMapUv:vt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(y.sheenRoughnessMap.channel),specularMapUv:Mt&&_(y.specularMap.channel),specularColorMapUv:_t&&_(y.specularColorMap.channel),specularIntensityMapUv:Et&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:j&&_(y.thicknessMap.channel),alphaMapUv:$&&_(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ht||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(se||$),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:St,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&w.length>0,shadowMapType:r.shadowMap.type,toneMapping:Jt,decodeVideoTexture:se&&y.map.isVideoTexture===!0&&Zt.getTransfer(y.map.colorSpace)===ie,decodeVideoTextureEmissive:ee&&y.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(y.emissiveMap.colorSpace)===ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ce,flipSided:y.side===Ae,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&y.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const w in y.defines)S.push(w),S.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(r.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const S=m[y.type];let w;if(S){const P=ei[S];w=jn.clone(P.uniforms)}else w=y.uniforms;return w}function C(y,S){let w;for(let P=0,L=u.length;P<L;P++){const I=u[P];if(I.cacheKey===S){w=I,++w.usedTimes;break}}return w===void 0&&(w=new gp(r,S,y,s),u.push(w)),w}function b(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function E(y){c.remove(y)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:R}}function Sp(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function yp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Go(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ho(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d,h,f,m,_,g){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},r[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function o(d,h,f,m,_,g){const p=a(d,h,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function c(d,h,f,m,_,g){const p=a(d,h,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function l(d,h){e.length>1&&e.sort(d||yp),i.length>1&&i.sort(h||Go),n.length>1&&n.sort(h||Go)}function u(){for(let d=t,h=r.length;d<h;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:c,finish:u,sort:l}}function bp(){let r=new WeakMap;function t(i,n){const s=r.get(i);let a;return s===void 0?(a=new Ho,r.set(i,[a])):n>=s.length?(a=new Ho,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ep(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new pt};break;case"SpotLight":e={position:new N,direction:new N,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function Tp(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let wp=0;function Ap(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Rp(r){const t=new Ep,e=Tp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const n=new N,s=new ce,a=new ce;function o(l){let u=0,d=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,M=0,v=0,C=0,b=0,E=0;l.sort(Ap);for(let y=0,S=l.length;y<S;y++){const w=l[y],P=w.color,L=w.intensity,I=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=P.r*L,d+=P.g*L,h+=P.b*L;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],L);E++}else if(w.isDirectionalLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const W=w.shadow,H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=w.shadow.matrix,x++}i.directional[f]=B,f++}else if(w.isSpotLight){const B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(P).multiplyScalar(L),B.distance=I,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[_]=B;const W=w.shadow;if(w.map&&(i.spotLightMap[C]=w.map,C++,W.updateMatrices(w),w.castShadow&&b++),i.spotLightMatrix[_]=W.matrix,w.castShadow){const H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=k,v++}_++}else if(w.isRectAreaLight){const B=t.get(w);B.color.copy(P).multiplyScalar(L),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=B,g++}else if(w.isPointLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const W=w.shadow,H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=w.shadow.matrix,M++}i.point[m]=B,m++}else if(w.isHemisphereLight){const B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(L),B.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[p]=B,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==C||R.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+C-b,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=C,R.numLightProbes=E,i.version=wp++)}function c(l,u){let d=0,h=0,f=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),d++}else if(M.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:i}}function Vo(r){const t=new Rp(r),e=[],i=[];function n(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Cp(r){let t=new WeakMap;function e(n,s=0){const a=t.get(n);let o;return a===void 0?(o=new Vo(r),t.set(n,[o])):s>=a.length?(o=new Vo(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Pp extends en{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lp extends en{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Dp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ip=`uniform sampler2D shadow_pass;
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
}`;function Np(r,t,e){let i=new La;const n=new yt,s=new yt,a=new de,o=new Pp({depthPacking:Ac}),c=new Lp,l={},u=e.maxTextureSize,d={[Ui]:Ae,[Ae]:Ui,[Ce]:Ce},h=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Dp,fragmentShader:Ip}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new ae;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new it(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let p=this.type;this.render=function(b,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const y=r.getRenderTarget(),S=r.getActiveCubeFace(),w=r.getActiveMipmapLevel(),P=r.state;P.setBlending(vi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=p!==di&&this.type===di,I=p===di&&this.type!==di;for(let k=0,B=b.length;k<B;k++){const W=b[k],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const tt=H.getFrameExtents();if(n.multiply(tt),s.copy(H.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/tt.x),n.x=s.x*tt.x,H.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/tt.y),n.y=s.y*tt.y,H.mapSize.y=s.y)),H.map===null||L===!0||I===!0){const Z=this.type!==di?{minFilter:Ze,magFilter:Ze}:{};H.map!==null&&H.map.dispose(),H.map=new Ke(n.x,n.y,Z),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const ot=H.getViewportCount();for(let Z=0;Z<ot;Z++){const St=H.getViewport(Z);a.set(s.x*St.x,s.y*St.y,s.x*St.z,s.y*St.w),P.viewport(a),H.updateMatrices(W,Z),i=H.getFrustum(),v(E,R,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===di&&x(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(y,S,w)};function x(b,E){const R=t.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ke(n.x,n.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,R,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,R,f,_,null)}function M(b,E,R,y){let S=null;const w=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)S=w;else if(S=R.isPointLight===!0?c:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const P=S.uuid,L=E.uuid;let I=l[P];I===void 0&&(I={},l[P]=I);let k=I[L];k===void 0&&(k=S.clone(),I[L]=k,E.addEventListener("dispose",C)),S=k}if(S.visible=E.visible,S.wireframe=E.wireframe,y===di?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:d[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=r.properties.get(S);P.light=R}return S}function v(b,E,R,y,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===di)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const L=t.update(b),I=b.material;if(Array.isArray(I)){const k=L.groups;for(let B=0,W=k.length;B<W;B++){const H=k[B],tt=I[H.materialIndex];if(tt&&tt.visible){const ot=M(b,tt,y,S);b.onBeforeShadow(r,b,E,R,L,ot,H),r.renderBufferDirect(R,null,L,ot,b,H),b.onAfterShadow(r,b,E,R,L,ot,H)}}}else if(I.visible){const k=M(b,I,y,S);b.onBeforeShadow(r,b,E,R,L,k,null),r.renderBufferDirect(R,null,L,k,b,null),b.onAfterShadow(r,b,E,R,L,k,null)}}const P=b.children;for(let L=0,I=P.length;L<I;L++)v(P[L],E,R,y,S)}function C(b){b.target.removeEventListener("dispose",C);for(const R in l){const y=l[R],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Up={[kr]:Or,[Fr]:Gr,[zr]:Hr,[En]:Br,[Or]:kr,[Gr]:Fr,[Hr]:zr,[Br]:En};function kp(r,t){function e(){let U=!1;const j=new de;let G=null;const $=new de(0,0,0,0);return{setMask:function(st){G!==st&&!U&&(r.colorMask(st,st,st,st),G=st)},setLocked:function(st){U=st},setClear:function(st,rt,Pt,Jt,he){he===!0&&(st*=Jt,rt*=Jt,Pt*=Jt),j.set(st,rt,Pt,Jt),$.equals(j)===!1&&(r.clearColor(st,rt,Pt,Jt),$.copy(j))},reset:function(){U=!1,G=null,$.set(-1,0,0,0)}}}function i(){let U=!1,j=!1,G=null,$=null,st=null;return{setReversed:function(rt){if(j!==rt){const Pt=t.get("EXT_clip_control");j?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);const Jt=st;st=null,this.setClear(Jt)}j=rt},getReversed:function(){return j},setTest:function(rt){rt?ct(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(rt){G!==rt&&!U&&(r.depthMask(rt),G=rt)},setFunc:function(rt){if(j&&(rt=Up[rt]),$!==rt){switch(rt){case kr:r.depthFunc(r.NEVER);break;case Or:r.depthFunc(r.ALWAYS);break;case Fr:r.depthFunc(r.LESS);break;case En:r.depthFunc(r.LEQUAL);break;case zr:r.depthFunc(r.EQUAL);break;case Br:r.depthFunc(r.GEQUAL);break;case Gr:r.depthFunc(r.GREATER);break;case Hr:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}$=rt}},setLocked:function(rt){U=rt},setClear:function(rt){st!==rt&&(j&&(rt=1-rt),r.clearDepth(rt),st=rt)},reset:function(){U=!1,G=null,$=null,st=null,j=!1}}}function n(){let U=!1,j=null,G=null,$=null,st=null,rt=null,Pt=null,Jt=null,he=null;return{setTest:function(Xt){U||(Xt?ct(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(Xt){j!==Xt&&!U&&(r.stencilMask(Xt),j=Xt)},setFunc:function(Xt,_e,fe){(G!==Xt||$!==_e||st!==fe)&&(r.stencilFunc(Xt,_e,fe),G=Xt,$=_e,st=fe)},setOp:function(Xt,_e,fe){(rt!==Xt||Pt!==_e||Jt!==fe)&&(r.stencilOp(Xt,_e,fe),rt=Xt,Pt=_e,Jt=fe)},setLocked:function(Xt){U=Xt},setClear:function(Xt){he!==Xt&&(r.clearStencil(Xt),he=Xt)},reset:function(){U=!1,j=null,G=null,$=null,st=null,rt=null,Pt=null,Jt=null,he=null}}}const s=new e,a=new i,o=new n,c=new WeakMap,l=new WeakMap;let u={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,C=null,b=null,E=new pt(0,0,0),R=0,y=!1,S=null,w=null,P=null,L=null,I=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=W>=2);let tt=null,ot={};const Z=r.getParameter(r.SCISSOR_BOX),St=r.getParameter(r.VIEWPORT),It=new de().fromArray(Z),q=new de().fromArray(St);function et(U,j,G,$){const st=new Uint8Array(4),rt=r.createTexture();r.bindTexture(U,rt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pt=0;Pt<G;Pt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,st):r.texImage2D(j+Pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,st);return rt}const dt={};dt[r.TEXTURE_2D]=et(r.TEXTURE_2D,r.TEXTURE_2D,1),dt[r.TEXTURE_CUBE_MAP]=et(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[r.TEXTURE_2D_ARRAY]=et(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),dt[r.TEXTURE_3D]=et(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(r.DEPTH_TEST),a.setFunc(En),Gt(!1),Ht(Za),ct(r.CULL_FACE),O(vi);function ct(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function Lt(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function Nt(U,j){return d[U]!==j?(r.bindFramebuffer(U,j),d[U]=j,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=j),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=j),!0):!1}function Ot(U,j){let G=f,$=!1;if(U){G=h.get(j),G===void 0&&(G=[],h.set(j,G));const st=U.textures;if(G.length!==st.length||G[0]!==r.COLOR_ATTACHMENT0){for(let rt=0,Pt=st.length;rt<Pt;rt++)G[rt]=r.COLOR_ATTACHMENT0+rt;G.length=st.length,$=!0}}else G[0]!==r.BACK&&(G[0]=r.BACK,$=!0);$&&r.drawBuffers(G)}function se(U){return m!==U?(r.useProgram(U),m=U,!0):!1}const Wt={[qi]:r.FUNC_ADD,[rc]:r.FUNC_SUBTRACT,[ac]:r.FUNC_REVERSE_SUBTRACT};Wt[oc]=r.MIN,Wt[lc]=r.MAX;const ue={[cc]:r.ZERO,[hc]:r.ONE,[uc]:r.SRC_COLOR,[Nr]:r.SRC_ALPHA,[_c]:r.SRC_ALPHA_SATURATE,[mc]:r.DST_COLOR,[fc]:r.DST_ALPHA,[dc]:r.ONE_MINUS_SRC_COLOR,[Ur]:r.ONE_MINUS_SRC_ALPHA,[gc]:r.ONE_MINUS_DST_COLOR,[pc]:r.ONE_MINUS_DST_ALPHA,[vc]:r.CONSTANT_COLOR,[xc]:r.ONE_MINUS_CONSTANT_COLOR,[Mc]:r.CONSTANT_ALPHA,[Sc]:r.ONE_MINUS_CONSTANT_ALPHA};function O(U,j,G,$,st,rt,Pt,Jt,he,Xt){if(U===vi){_===!0&&(Lt(r.BLEND),_=!1);return}if(_===!1&&(ct(r.BLEND),_=!0),U!==sc){if(U!==g||Xt!==y){if((p!==qi||v!==qi)&&(r.blendEquation(r.FUNC_ADD),p=qi,v=qi),Xt)switch(U){case $i:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kn:r.blendFunc(r.ONE,r.ONE);break;case Ka:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $a:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $i:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Ka:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $a:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,M=null,C=null,b=null,E.set(0,0,0),R=0,g=U,y=Xt}return}st=st||j,rt=rt||G,Pt=Pt||$,(j!==p||st!==v)&&(r.blendEquationSeparate(Wt[j],Wt[st]),p=j,v=st),(G!==x||$!==M||rt!==C||Pt!==b)&&(r.blendFuncSeparate(ue[G],ue[$],ue[rt],ue[Pt]),x=G,M=$,C=rt,b=Pt),(Jt.equals(E)===!1||he!==R)&&(r.blendColor(Jt.r,Jt.g,Jt.b,he),E.copy(Jt),R=he),g=U,y=!1}function ye(U,j){U.side===Ce?Lt(r.CULL_FACE):ct(r.CULL_FACE);let G=U.side===Ae;j&&(G=!G),Gt(G),U.blending===$i&&U.transparent===!1?O(vi):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const $=U.stencilWrite;o.setTest($),$&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(U){S!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),S=U)}function Ht(U){U!==ic?(ct(r.CULL_FACE),U!==w&&(U===Za?r.cullFace(r.BACK):U===nc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),w=U}function Dt(U){U!==P&&(B&&r.lineWidth(U),P=U)}function ee(U,j,G){U?(ct(r.POLYGON_OFFSET_FILL),(L!==j||I!==G)&&(r.polygonOffset(j,G),L=j,I=G)):Lt(r.POLYGON_OFFSET_FILL)}function Ct(U){U?ct(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function D(U){U===void 0&&(U=r.TEXTURE0+k-1),tt!==U&&(r.activeTexture(U),tt=U)}function T(U,j,G){G===void 0&&(tt===null?G=r.TEXTURE0+k-1:G=tt);let $=ot[G];$===void 0&&($={type:void 0,texture:void 0},ot[G]=$),($.type!==U||$.texture!==j)&&(tt!==G&&(r.activeTexture(G),tt=G),r.bindTexture(U,j||dt[U]),$.type=U,$.texture=j)}function V(){const U=ot[tt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(U){It.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),It.copy(U))}function at(U){q.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),q.copy(U))}function Mt(U,j){let G=l.get(j);G===void 0&&(G=new WeakMap,l.set(j,G));let $=G.get(U);$===void 0&&($=r.getUniformBlockIndex(j,U.name),G.set(U,$))}function _t(U,j){const $=l.get(j).get(U);c.get(j)!==$&&(r.uniformBlockBinding(j,$,U.__bindingPointIndex),c.set(j,$))}function Et(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},tt=null,ot={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,M=null,v=null,C=null,b=null,E=new pt(0,0,0),R=0,y=!1,S=null,w=null,P=null,L=null,I=null,It.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ct,disable:Lt,bindFramebuffer:Nt,drawBuffers:Ot,useProgram:se,setBlending:O,setMaterial:ye,setFlipSided:Gt,setCullFace:Ht,setLineWidth:Dt,setPolygonOffset:ee,setScissorTest:Ct,activeTexture:D,bindTexture:T,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:xt,texImage3D:ut,updateUBOMapping:Mt,uniformBlockBinding:_t,texStorage2D:qt,texStorage3D:nt,texSubImage2D:K,texSubImage3D:bt,compressedTexSubImage2D:mt,compressedTexSubImage3D:vt,scissor:ht,viewport:at,reset:Et}}function Wo(r,t,e,i){const n=Op(i);switch(e){case Sl:return r*t;case bl:return r*t;case El:return r*t*2;case Tl:return r*t/n.components*n.byteLength;case Aa:return r*t/n.components*n.byteLength;case wl:return r*t*2/n.components*n.byteLength;case Ra:return r*t*2/n.components*n.byteLength;case yl:return r*t*3/n.components*n.byteLength;case qe:return r*t*4/n.components*n.byteLength;case Ca:return r*t*4/n.components*n.byteLength;case Ds:case Is:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ns:case Us:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case qr:case Kr:return Math.max(r,16)*Math.max(t,8)/4;case Yr:case Zr:return Math.max(r,8)*Math.max(t,8)/2;case $r:case Jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ia:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case na:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ra:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case oa:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ks:case fa:case pa:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Al:case ma:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ga:case _a:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Op(r){switch(r){case Si:case vl:return{byteLength:1,components:1};case $n:case xl:case xi:return{byteLength:2,components:1};case Ta:case wa:return{byteLength:2,components:4};case ji:case Ea:case gi:return{byteLength:4,components:1};case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Fp(r,t,e,i,n,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return f?new OffscreenCanvas(D,T):Bs("canvas")}function _(D,T,V){let J=1;const Q=Ct(D);if((Q.width>V||Q.height>V)&&(J=V/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(J*Q.width),bt=Math.floor(J*Q.height);d===void 0&&(d=m(K,bt));const mt=T?m(K,bt):d;return mt.width=K,mt.height=bt,mt.getContext("2d").drawImage(D,0,0,K,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+bt+")."),mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(D,T,V,J,Q=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=T;if(T===r.RED&&(V===r.FLOAT&&(K=r.R32F),V===r.HALF_FLOAT&&(K=r.R16F),V===r.UNSIGNED_BYTE&&(K=r.R8)),T===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.R8UI),V===r.UNSIGNED_SHORT&&(K=r.R16UI),V===r.UNSIGNED_INT&&(K=r.R32UI),V===r.BYTE&&(K=r.R8I),V===r.SHORT&&(K=r.R16I),V===r.INT&&(K=r.R32I)),T===r.RG&&(V===r.FLOAT&&(K=r.RG32F),V===r.HALF_FLOAT&&(K=r.RG16F),V===r.UNSIGNED_BYTE&&(K=r.RG8)),T===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RG8UI),V===r.UNSIGNED_SHORT&&(K=r.RG16UI),V===r.UNSIGNED_INT&&(K=r.RG32UI),V===r.BYTE&&(K=r.RG8I),V===r.SHORT&&(K=r.RG16I),V===r.INT&&(K=r.RG32I)),T===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGB8UI),V===r.UNSIGNED_SHORT&&(K=r.RGB16UI),V===r.UNSIGNED_INT&&(K=r.RGB32UI),V===r.BYTE&&(K=r.RGB8I),V===r.SHORT&&(K=r.RGB16I),V===r.INT&&(K=r.RGB32I)),T===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),V===r.UNSIGNED_INT&&(K=r.RGBA32UI),V===r.BYTE&&(K=r.RGBA8I),V===r.SHORT&&(K=r.RGBA16I),V===r.INT&&(K=r.RGBA32I)),T===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),T===r.RGBA){const bt=Q?Ws:Zt.getTransfer(J);V===r.FLOAT&&(K=r.RGBA32F),V===r.HALF_FLOAT&&(K=r.RGBA16F),V===r.UNSIGNED_BYTE&&(K=bt===ie?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(D,T){let V;return D?T===null||T===ji||T===An?V=r.DEPTH24_STENCIL8:T===gi?V=r.DEPTH32F_STENCIL8:T===$n&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===An?V=r.DEPTH_COMPONENT24:T===gi?V=r.DEPTH_COMPONENT32F:T===$n&&(V=r.DEPTH_COMPONENT16),V}function C(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ze&&D.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function b(D){const T=D.target;T.removeEventListener("dispose",b),R(T),T.isVideoTexture&&u.delete(T)}function E(D){const T=D.target;T.removeEventListener("dispose",E),S(T)}function R(D){const T=i.get(D);if(T.__webglInit===void 0)return;const V=D.source,J=h.get(V);if(J){const Q=J[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(D),Object.keys(J).length===0&&h.delete(V)}i.remove(D)}function y(D){const T=i.get(D);r.deleteTexture(T.__webglTexture);const V=D.source,J=h.get(V);delete J[T.__cacheKey],a.memory.textures--}function S(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let Q=0;Q<T.__webglFramebuffer[J].length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[J][Q]);else r.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)r.deleteFramebuffer(T.__webglFramebuffer[J]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=D.textures;for(let J=0,Q=V.length;J<Q;J++){const K=i.get(V[J]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(D)}let w=0;function P(){w=0}function L(){const D=w;return D>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+n.maxTextures),w+=1,D}function I(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function k(D,T){const V=i.get(D);if(D.isVideoTexture&&Dt(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){const J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,D,T);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+T)}function B(D,T){const V=i.get(D);if(D.version>0&&V.__version!==D.version){q(V,D,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+T)}function W(D,T){const V=i.get(D);if(D.version>0&&V.__version!==D.version){q(V,D,T);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+T)}function H(D,T){const V=i.get(D);if(D.version>0&&V.__version!==D.version){et(V,D,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+T)}const tt={[Ji]:r.REPEAT,[mi]:r.CLAMP_TO_EDGE,[Xr]:r.MIRRORED_REPEAT},ot={[Ze]:r.NEAREST,[Tc]:r.NEAREST_MIPMAP_NEAREST,[ss]:r.NEAREST_MIPMAP_LINEAR,[ii]:r.LINEAR,[Ks]:r.LINEAR_MIPMAP_NEAREST,[Ki]:r.LINEAR_MIPMAP_LINEAR},Z={[Cc]:r.NEVER,[Uc]:r.ALWAYS,[Pc]:r.LESS,[Cl]:r.LEQUAL,[Lc]:r.EQUAL,[Nc]:r.GEQUAL,[Dc]:r.GREATER,[Ic]:r.NOTEQUAL};function St(D,T){if(T.type===gi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===Ks||T.magFilter===ss||T.magFilter===Ki||T.minFilter===ii||T.minFilter===Ks||T.minFilter===ss||T.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,tt[T.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,tt[T.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,tt[T.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,ot[T.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ze||T.minFilter!==ss&&T.minFilter!==Ki||T.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function It(D,T){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",b));const J=T.source;let Q=h.get(J);Q===void 0&&(Q={},h.set(J,Q));const K=I(T);if(K!==D.__cacheKey){Q[K]===void 0&&(Q[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[K].usedTimes++;const bt=Q[D.__cacheKey];bt!==void 0&&(Q[D.__cacheKey].usedTimes--,bt.usedTimes===0&&y(T)),D.__cacheKey=K,D.__webglTexture=Q[K].texture}return V}function q(D,T,V){let J=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=r.TEXTURE_3D);const Q=It(D,T),K=T.source;e.bindTexture(J,D.__webglTexture,r.TEXTURE0+V);const bt=i.get(K);if(K.version!==bt.__version||Q===!0){e.activeTexture(r.TEXTURE0+V);const mt=Zt.getPrimaries(Zt.workingColorSpace),vt=T.colorSpace===fi?null:Zt.getPrimaries(T.colorSpace),qt=T.colorSpace===fi||mt===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=_(T.image,!1,n.maxTextureSize);nt=ee(T,nt);const xt=s.convert(T.format,T.colorSpace),ut=s.convert(T.type);let ht=M(T.internalFormat,xt,ut,T.colorSpace,T.isVideoTexture);St(J,T);let at;const Mt=T.mipmaps,_t=T.isVideoTexture!==!0,Et=bt.__version===void 0||Q===!0,U=K.dataReady,j=C(T,nt);if(T.isDepthTexture)ht=v(T.format===Rn,T.type),Et&&(_t?e.texStorage2D(r.TEXTURE_2D,1,ht,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,ht,nt.width,nt.height,0,xt,ut,null));else if(T.isDataTexture)if(Mt.length>0){_t&&Et&&e.texStorage2D(r.TEXTURE_2D,j,ht,Mt[0].width,Mt[0].height);for(let G=0,$=Mt.length;G<$;G++)at=Mt[G],_t?U&&e.texSubImage2D(r.TEXTURE_2D,G,0,0,at.width,at.height,xt,ut,at.data):e.texImage2D(r.TEXTURE_2D,G,ht,at.width,at.height,0,xt,ut,at.data);T.generateMipmaps=!1}else _t?(Et&&e.texStorage2D(r.TEXTURE_2D,j,ht,nt.width,nt.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,ut,nt.data)):e.texImage2D(r.TEXTURE_2D,0,ht,nt.width,nt.height,0,xt,ut,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&Et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,j,ht,Mt[0].width,Mt[0].height,nt.depth);for(let G=0,$=Mt.length;G<$;G++)if(at=Mt[G],T.format!==qe)if(xt!==null)if(_t){if(U)if(T.layerUpdates.size>0){const st=Wo(at.width,at.height,T.format,T.type);for(const rt of T.layerUpdates){const Pt=at.data.subarray(rt*st/at.data.BYTES_PER_ELEMENT,(rt+1)*st/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,rt,at.width,at.height,1,xt,Pt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,0,at.width,at.height,nt.depth,xt,at.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,G,ht,at.width,at.height,nt.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,G,0,0,0,at.width,at.height,nt.depth,xt,ut,at.data):e.texImage3D(r.TEXTURE_2D_ARRAY,G,ht,at.width,at.height,nt.depth,0,xt,ut,at.data)}else{_t&&Et&&e.texStorage2D(r.TEXTURE_2D,j,ht,Mt[0].width,Mt[0].height);for(let G=0,$=Mt.length;G<$;G++)at=Mt[G],T.format!==qe?xt!==null?_t?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,G,0,0,at.width,at.height,xt,at.data):e.compressedTexImage2D(r.TEXTURE_2D,G,ht,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?U&&e.texSubImage2D(r.TEXTURE_2D,G,0,0,at.width,at.height,xt,ut,at.data):e.texImage2D(r.TEXTURE_2D,G,ht,at.width,at.height,0,xt,ut,at.data)}else if(T.isDataArrayTexture)if(_t){if(Et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,j,ht,nt.width,nt.height,nt.depth),U)if(T.layerUpdates.size>0){const G=Wo(nt.width,nt.height,T.format,T.type);for(const $ of T.layerUpdates){const st=nt.data.subarray($*G/nt.data.BYTES_PER_ELEMENT,($+1)*G/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,nt.width,nt.height,1,xt,ut,st)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,ut,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ht,nt.width,nt.height,nt.depth,0,xt,ut,nt.data);else if(T.isData3DTexture)_t?(Et&&e.texStorage3D(r.TEXTURE_3D,j,ht,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,ut,nt.data)):e.texImage3D(r.TEXTURE_3D,0,ht,nt.width,nt.height,nt.depth,0,xt,ut,nt.data);else if(T.isFramebufferTexture){if(Et)if(_t)e.texStorage2D(r.TEXTURE_2D,j,ht,nt.width,nt.height);else{let G=nt.width,$=nt.height;for(let st=0;st<j;st++)e.texImage2D(r.TEXTURE_2D,st,ht,G,$,0,xt,ut,null),G>>=1,$>>=1}}else if(Mt.length>0){if(_t&&Et){const G=Ct(Mt[0]);e.texStorage2D(r.TEXTURE_2D,j,ht,G.width,G.height)}for(let G=0,$=Mt.length;G<$;G++)at=Mt[G],_t?U&&e.texSubImage2D(r.TEXTURE_2D,G,0,0,xt,ut,at):e.texImage2D(r.TEXTURE_2D,G,ht,xt,ut,at);T.generateMipmaps=!1}else if(_t){if(Et){const G=Ct(nt);e.texStorage2D(r.TEXTURE_2D,j,ht,G.width,G.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,ut,nt)}else e.texImage2D(r.TEXTURE_2D,0,ht,xt,ut,nt);g(T)&&p(J),bt.__version=K.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function et(D,T,V){if(T.image.length!==6)return;const J=It(D,T),Q=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+V);const K=i.get(Q);if(Q.version!==K.__version||J===!0){e.activeTexture(r.TEXTURE0+V);const bt=Zt.getPrimaries(Zt.workingColorSpace),mt=T.colorSpace===fi?null:Zt.getPrimaries(T.colorSpace),vt=T.colorSpace===fi||bt===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const qt=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,xt=[];for(let $=0;$<6;$++)!qt&&!nt?xt[$]=_(T.image[$],!0,n.maxCubemapSize):xt[$]=nt?T.image[$].image:T.image[$],xt[$]=ee(T,xt[$]);const ut=xt[0],ht=s.convert(T.format,T.colorSpace),at=s.convert(T.type),Mt=M(T.internalFormat,ht,at,T.colorSpace),_t=T.isVideoTexture!==!0,Et=K.__version===void 0||J===!0,U=Q.dataReady;let j=C(T,ut);St(r.TEXTURE_CUBE_MAP,T);let G;if(qt){_t&&Et&&e.texStorage2D(r.TEXTURE_CUBE_MAP,j,Mt,ut.width,ut.height);for(let $=0;$<6;$++){G=xt[$].mipmaps;for(let st=0;st<G.length;st++){const rt=G[st];T.format!==qe?ht!==null?_t?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,st,0,0,rt.width,rt.height,ht,rt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,st,Mt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,st,0,0,rt.width,rt.height,ht,at,rt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,st,Mt,rt.width,rt.height,0,ht,at,rt.data)}}}else{if(G=T.mipmaps,_t&&Et){G.length>0&&j++;const $=Ct(xt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,j,Mt,$.width,$.height)}for(let $=0;$<6;$++)if(nt){_t?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,xt[$].width,xt[$].height,ht,at,xt[$].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Mt,xt[$].width,xt[$].height,0,ht,at,xt[$].data);for(let st=0;st<G.length;st++){const Pt=G[st].image[$].image;_t?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,st+1,0,0,Pt.width,Pt.height,ht,at,Pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,st+1,Mt,Pt.width,Pt.height,0,ht,at,Pt.data)}}else{_t?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ht,at,xt[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Mt,ht,at,xt[$]);for(let st=0;st<G.length;st++){const rt=G[st];_t?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,st+1,0,0,ht,at,rt.image[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,st+1,Mt,ht,at,rt.image[$])}}}g(T)&&p(r.TEXTURE_CUBE_MAP),K.__version=Q.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function dt(D,T,V,J,Q,K){const bt=s.convert(V.format,V.colorSpace),mt=s.convert(V.type),vt=M(V.internalFormat,bt,mt,V.colorSpace),qt=i.get(T),nt=i.get(V);if(nt.__renderTarget=T,!qt.__hasExternalTextures){const xt=Math.max(1,T.width>>K),ut=Math.max(1,T.height>>K);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,vt,xt,ut,T.depth,0,bt,mt,null):e.texImage2D(Q,K,vt,xt,ut,0,bt,mt,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),Ht(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,Q,nt.__webglTexture,0,Gt(T)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,Q,nt.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(D,T,V){if(r.bindRenderbuffer(r.RENDERBUFFER,D),T.depthBuffer){const J=T.depthTexture,Q=J&&J.isDepthTexture?J.type:null,K=v(T.stencilBuffer,Q),bt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=Gt(T);Ht(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,K,T.width,T.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,K,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,K,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,D)}else{const J=T.textures;for(let Q=0;Q<J.length;Q++){const K=J[Q],bt=s.convert(K.format,K.colorSpace),mt=s.convert(K.type),vt=M(K.internalFormat,bt,mt,K.colorSpace),qt=Gt(T);V&&Ht(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,vt,T.width,T.height):Ht(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,vt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,vt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Lt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);const Q=J.__webglTexture,K=Gt(T);if(T.depthTexture.format===yn)Ht(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Rn)Ht(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Nt(D){const T=i.get(D),V=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const J=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=J}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Lt(T.__webglFramebuffer,D)}else if(V){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=r.createRenderbuffer(),ct(T.__webglDepthbuffer[J],D,!1);else{const Q=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ct(T.__webglDepthbuffer,D,!1);else{const J=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Q)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(D,T,V){const J=i.get(D);T!==void 0&&dt(J.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Nt(D)}function se(D){const T=D.texture,V=i.get(D),J=i.get(T);D.addEventListener("dispose",E);const Q=D.textures,K=D.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=T.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let vt=0;vt<T.mipmaps.length;vt++)V.__webglFramebuffer[mt][vt]=r.createFramebuffer()}else V.__webglFramebuffer[mt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)V.__webglFramebuffer[mt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(bt)for(let mt=0,vt=Q.length;mt<vt;mt++){const qt=i.get(Q[mt]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&Ht(D)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<Q.length;mt++){const vt=Q[mt];V.__webglColorRenderbuffer[mt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);const qt=s.convert(vt.format,vt.colorSpace),nt=s.convert(vt.type),xt=M(vt.internalFormat,qt,nt,vt.colorSpace,D.isXRRenderTarget===!0),ut=Gt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,xt,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),St(r.TEXTURE_CUBE_MAP,T);for(let mt=0;mt<6;mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)dt(V.__webglFramebuffer[mt][vt],D,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt);else dt(V.__webglFramebuffer[mt],D,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let mt=0,vt=Q.length;mt<vt;mt++){const qt=Q[mt],nt=i.get(qt);e.bindTexture(r.TEXTURE_2D,nt.__webglTexture),St(r.TEXTURE_2D,qt),dt(V.__webglFramebuffer,D,qt,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,0),g(qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let mt=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(mt,J.__webglTexture),St(mt,T),T.mipmaps&&T.mipmaps.length>0)for(let vt=0;vt<T.mipmaps.length;vt++)dt(V.__webglFramebuffer[vt],D,T,r.COLOR_ATTACHMENT0,mt,vt);else dt(V.__webglFramebuffer,D,T,r.COLOR_ATTACHMENT0,mt,0);g(T)&&p(mt),e.unbindTexture()}D.depthBuffer&&Nt(D)}function Wt(D){const T=D.textures;for(let V=0,J=T.length;V<J;V++){const Q=T[V];if(g(Q)){const K=x(D),bt=i.get(Q).__webglTexture;e.bindTexture(K,bt),p(K),e.unbindTexture()}}}const ue=[],O=[];function ye(D){if(D.samples>0){if(Ht(D)===!1){const T=D.textures,V=D.width,J=D.height;let Q=r.COLOR_BUFFER_BIT;const K=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=i.get(D),mt=T.length>1;if(mt)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),mt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const qt=i.get(T[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qt,0)}r.blitFramebuffer(0,0,V,J,0,0,V,J,Q,r.NEAREST),c===!0&&(ue.length=0,O.length=0,ue.push(r.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ue.push(K),O.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),mt)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const qt=i.get(T[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const T=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Gt(D){return Math.min(n.maxSamples,D.samples)}function Ht(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Dt(D){const T=a.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function ee(D,T){const V=D.colorSpace,J=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==Dn&&V!==fi&&(Zt.getTransfer(V)===ie?(J!==qe||Q!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Ot,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Ht}function zp(r,t){function e(i,n=fi){let s;const a=Zt.getTransfer(n);if(i===Si)return r.UNSIGNED_BYTE;if(i===Ta)return r.UNSIGNED_SHORT_4_4_4_4;if(i===wa)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Ml)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===vl)return r.BYTE;if(i===xl)return r.SHORT;if(i===$n)return r.UNSIGNED_SHORT;if(i===Ea)return r.INT;if(i===ji)return r.UNSIGNED_INT;if(i===gi)return r.FLOAT;if(i===xi)return r.HALF_FLOAT;if(i===Sl)return r.ALPHA;if(i===yl)return r.RGB;if(i===qe)return r.RGBA;if(i===bl)return r.LUMINANCE;if(i===El)return r.LUMINANCE_ALPHA;if(i===yn)return r.DEPTH_COMPONENT;if(i===Rn)return r.DEPTH_STENCIL;if(i===Tl)return r.RED;if(i===Aa)return r.RED_INTEGER;if(i===wl)return r.RG;if(i===Ra)return r.RG_INTEGER;if(i===Ca)return r.RGBA_INTEGER;if(i===Ds||i===Is||i===Ns||i===Us)if(a===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Is)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Us)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yr||i===qr||i===Zr||i===Kr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Yr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$r||i===Jr||i===jr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$r||i===Jr)return a===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===jr)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qr||i===ta||i===ea||i===ia||i===na||i===sa||i===ra||i===aa||i===oa||i===la||i===ca||i===ha||i===ua||i===da)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Qr)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ta)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ea)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ia)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===na)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sa)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ra)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===aa)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oa)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===la)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ca)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ha)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ua)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===da)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ks||i===fa||i===pa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ks)return a===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Al||i===ma||i===ga||i===_a)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ks)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ma)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_a)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===An?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}class Bp extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class te extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gp={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Hp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vp=`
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

}`;class Wp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Pe,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ve({vertexShader:Hp,fragmentShader:Vp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xp extends In{constructor(t,e){super();const i=this;let n=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,m=null;const _=new Wp,g=e.getContextAttributes();let p=null,x=null;const M=[],v=[],C=new yt;let b=null;const E=new Be;E.viewport=new de;const R=new Be;R.viewport=new de;const y=[E,R],S=new Bp;let w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=M[q];return et===void 0&&(et=new Er,M[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=M[q];return et===void 0&&(et=new Er,M[q]=et),et.getGripSpace()},this.getHand=function(q){let et=M[q];return et===void 0&&(et=new Er,M[q]=et),et.getHandSpace()};function L(q){const et=v.indexOf(q.inputSource);if(et===-1)return;const dt=M[et];dt!==void 0&&(dt.update(q.inputSource,q.frame,l||a),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",I),n.removeEventListener("inputsourceschange",k);for(let q=0;q<M.length;q++){const et=v[q];et!==null&&(v[q]=null,M[q].disconnect(et))}w=null,P=null,_.reset(),t.setRenderTarget(p),f=null,h=null,d=null,n=null,x=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",I),n.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),n.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ke(f.framebufferWidth,f.framebufferHeight,{format:qe,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,dt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Rn:yn,dt=g.stencil?An:ji);const Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};d=new XRWebGLBinding(n,e),h=d.createProjectionLayer(Lt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Ke(h.textureWidth,h.textureHeight,{format:qe,type:Si,depthTexture:new Gl(h.textureWidth,h.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),It.setContext(n),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(q){for(let et=0;et<q.removed.length;et++){const dt=q.removed[et],ct=v.indexOf(dt);ct>=0&&(v[ct]=null,M[ct].disconnect(dt))}for(let et=0;et<q.added.length;et++){const dt=q.added[et];let ct=v.indexOf(dt);if(ct===-1){for(let Nt=0;Nt<M.length;Nt++)if(Nt>=v.length){v.push(dt),ct=Nt;break}else if(v[Nt]===null){v[Nt]=dt,ct=Nt;break}if(ct===-1)break}const Lt=M[ct];Lt&&Lt.connect(dt)}}const B=new N,W=new N;function H(q,et,dt){B.setFromMatrixPosition(et.matrixWorld),W.setFromMatrixPosition(dt.matrixWorld);const ct=B.distanceTo(W),Lt=et.projectionMatrix.elements,Nt=dt.projectionMatrix.elements,Ot=Lt[14]/(Lt[10]-1),se=Lt[14]/(Lt[10]+1),Wt=(Lt[9]+1)/Lt[5],ue=(Lt[9]-1)/Lt[5],O=(Lt[8]-1)/Lt[0],ye=(Nt[8]+1)/Nt[0],Gt=Ot*O,Ht=Ot*ye,Dt=ct/(-O+ye),ee=Dt*-O;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ee),q.translateZ(Dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Lt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ct=Ot+Dt,D=se+Dt,T=Gt-ee,V=Ht+(ct-ee),J=Wt*se/D*Ct,Q=ue*se/D*Ct;q.projectionMatrix.makePerspective(T,V,J,Q,Ct,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let et=q.near,dt=q.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(dt=_.depthFar)),S.near=R.near=E.near=et,S.far=R.far=E.far=dt,(w!==S.near||P!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),w=S.near,P=S.far),E.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,S.layers.mask=E.layers.mask|R.layers.mask;const ct=q.parent,Lt=S.cameras;tt(S,ct);for(let Nt=0;Nt<Lt.length;Nt++)tt(Lt[Nt],ct);Lt.length===2?H(S,E,R):S.projectionMatrix.copy(E.projectionMatrix),ot(q,S,ct)};function ot(q,et,dt){dt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=va*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Z=null;function St(q,et){if(u=et.getViewerPose(l||a),m=et,u!==null){const dt=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;dt.length!==S.cameras.length&&(S.cameras.length=0,ct=!0);for(let Nt=0;Nt<dt.length;Nt++){const Ot=dt[Nt];let se=null;if(f!==null)se=f.getViewport(Ot);else{const ue=d.getViewSubImage(h,Ot);se=ue.viewport,Nt===0&&(t.setRenderTargetTextures(x,ue.colorTexture,h.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(x))}let Wt=y[Nt];Wt===void 0&&(Wt=new Be,Wt.layers.enable(Nt),Wt.viewport=new de,y[Nt]=Wt),Wt.matrix.fromArray(Ot.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ot.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(se.x,se.y,se.width,se.height),Nt===0&&(S.matrix.copy(Wt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ct===!0&&S.cameras.push(Wt)}const Lt=n.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Nt=d.getDepthInformation(dt[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,n.renderState)}}for(let dt=0;dt<M.length;dt++){const ct=v[dt],Lt=M[dt];ct!==null&&Lt!==void 0&&Lt.update(ct,et,l||a)}Z&&Z(q,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),m=null}const It=new Bl;It.setAnimationLoop(St),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}}const Vi=new ni,Yp=new ce;function qp(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ol(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ae&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ae&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),g.envMapRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(Vi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ae&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Zp(r,t,e,i){let n={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;i.uniformBlockBinding(x,v)}function l(x,M){let v=n[x.id];v===void 0&&(m(x),v=u(x),n[x.id]=v,x.addEventListener("dispose",g));const C=M.program;i.updateUBOMapping(x,C);const b=t.render.frame;s[x.id]!==b&&(h(x),s[x.id]=b)}function u(x){const M=d();x.__bindingPointIndex=M;const v=r.createBuffer(),C=x.__size,b=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,C,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const M=n[x.id],v=x.uniforms,C=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let b=0,E=v.length;b<E;b++){const R=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,S=R.length;y<S;y++){const w=R[y];if(f(w,b,y,C)===!0){const P=w.__offset,L=Array.isArray(w.value)?w.value:[w.value];let I=0;for(let k=0;k<L.length;k++){const B=L[k],W=_(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,P+I,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,w.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,M,v,C){const b=x.value,E=M+"_"+v;if(C[E]===void 0)return typeof b=="number"||typeof b=="boolean"?C[E]=b:C[E]=b.clone(),!0;{const R=C[E];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return C[E]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function m(x){const M=x.uniforms;let v=0;const C=16;for(let E=0,R=M.length;E<R;E++){const y=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,w=y.length;S<w;S++){const P=y[S],L=Array.isArray(P.value)?P.value:[P.value];for(let I=0,k=L.length;I<k;I++){const B=L[I],W=_(B),H=v%C,tt=H%W.boundary,ot=H+tt;v+=tt,ot!==0&&C-ot<W.storage&&(v+=C-ot),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=W.storage}}}const b=v%C;return b>0&&(v+=C-b),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(const x in n)r.deleteBuffer(n[x]);a=[],n={},s={}}return{bind:c,update:l,dispose:p}}class Kp{constructor(t={}){const{canvas:e=Oc(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Ii,this.toneMappingExposure=1;const v=this;let C=!1,b=0,E=0,R=null,y=-1,S=null;const w=new de,P=new de;let L=null;const I=new pt(0);let k=0,B=e.width,W=e.height,H=1,tt=null,ot=null;const Z=new de(0,0,B,W),St=new de(0,0,B,W);let It=!1;const q=new La;let et=!1,dt=!1;const ct=new ce,Lt=new ce,Nt=new N,Ot=new de,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ue(){return R===null?H:1}let O=i;function ye(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ya}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",rt,!1),O===null){const F="webgl2";if(O=ye(F,A),O===null)throw ye(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Gt,Ht,Dt,ee,Ct,D,T,V,J,Q,K,bt,mt,vt,qt,nt,xt,ut,ht,at,Mt,_t,Et,U;function j(){Gt=new Qd(O),Gt.init(),_t=new zp(O,Gt),Ht=new qd(O,Gt,t,_t),Dt=new kp(O,Gt),Ht.reverseDepthBuffer&&h&&Dt.buffers.depth.setReversed(!0),ee=new nf(O),Ct=new Sp,D=new Fp(O,Gt,Dt,Ct,Ht,_t,ee),T=new Kd(v),V=new jd(v),J=new ch(O),Et=new Xd(O,J),Q=new tf(O,J,ee,Et),K=new rf(O,Q,J,ee),ht=new sf(O,Ht,D),nt=new Zd(Ct),bt=new Mp(v,T,V,Gt,Ht,Et,nt),mt=new qp(v,Ct),vt=new bp,qt=new Cp(Gt),ut=new Wd(v,T,V,Dt,K,f,c),xt=new Np(v,K,Ht),U=new Zp(O,ee,Ht,Dt),at=new Yd(O,Gt,ee),Mt=new ef(O,Gt,ee),ee.programs=bt.programs,v.capabilities=Ht,v.extensions=Gt,v.properties=Ct,v.renderLists=vt,v.shadowMap=xt,v.state=Dt,v.info=ee}j();const G=new Xp(v,O);this.xr=G,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=Gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(B,W,!1))},this.getSize=function(A){return A.set(B,W)},this.setSize=function(A,F,X=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,W=F,e.width=Math.floor(A*H),e.height=Math.floor(F*H),X===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(B*H,W*H).floor()},this.setDrawingBufferSize=function(A,F,X){B=A,W=F,H=X,e.width=Math.floor(A*X),e.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(Z)},this.setViewport=function(A,F,X,Y){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,F,X,Y),Dt.viewport(w.copy(Z).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(St)},this.setScissor=function(A,F,X,Y){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,F,X,Y),Dt.scissor(P.copy(St).multiplyScalar(H).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(A){Dt.setScissorTest(It=A)},this.setOpaqueSort=function(A){tt=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(A=!0,F=!0,X=!0){let Y=0;if(A){let z=!1;if(R!==null){const lt=R.texture.format;z=lt===Ca||lt===Ra||lt===Aa}if(z){const lt=R.texture.type,gt=lt===Si||lt===ji||lt===$n||lt===An||lt===Ta||lt===wa,Tt=ut.getClearColor(),wt=ut.getClearAlpha(),kt=Tt.r,Ft=Tt.g,At=Tt.b;gt?(m[0]=kt,m[1]=Ft,m[2]=At,m[3]=wt,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=kt,_[1]=Ft,_[2]=At,_[3]=wt,O.clearBufferiv(O.COLOR,0,_))}else Y|=O.COLOR_BUFFER_BIT}F&&(Y|=O.DEPTH_BUFFER_BIT),X&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),vt.dispose(),qt.dispose(),Ct.dispose(),T.dispose(),V.dispose(),K.dispose(),Et.dispose(),U.dispose(),bt.dispose(),G.dispose(),G.removeEventListener("sessionstart",Le),G.removeEventListener("sessionend",Ga),Oi.stop()};function $(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=ee.autoReset,F=xt.enabled,X=xt.autoUpdate,Y=xt.needsUpdate,z=xt.type;j(),ee.autoReset=A,xt.enabled=F,xt.autoUpdate=X,xt.needsUpdate=Y,xt.type=z}function rt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pt(A){const F=A.target;F.removeEventListener("dispose",Pt),Jt(F)}function Jt(A){he(A),Ct.remove(A)}function he(A){const F=Ct.get(A).programs;F!==void 0&&(F.forEach(function(X){bt.releaseProgram(X)}),A.isShaderMaterial&&bt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,Y,z,lt){F===null&&(F=se);const gt=z.isMesh&&z.matrixWorld.determinant()<0,Tt=Ql(A,F,X,Y,z);Dt.setMaterial(Y,gt);let wt=X.index,kt=1;if(Y.wireframe===!0){if(wt=Q.getWireframeAttribute(X),wt===void 0)return;kt=2}const Ft=X.drawRange,At=X.attributes.position;let $t=Ft.start*kt,re=(Ft.start+Ft.count)*kt;lt!==null&&($t=Math.max($t,lt.start*kt),re=Math.min(re,(lt.start+lt.count)*kt)),wt!==null?($t=Math.max($t,0),re=Math.min(re,wt.count)):At!=null&&($t=Math.max($t,0),re=Math.min(re,At.count));const oe=re-$t;if(oe<0||oe===1/0)return;Et.setup(z,Y,Tt,X,wt);let De,jt=at;if(wt!==null&&(De=J.get(wt),jt=Mt,jt.setIndex(De)),z.isMesh)Y.wireframe===!0?(Dt.setLineWidth(Y.wireframeLinewidth*ue()),jt.setMode(O.LINES)):jt.setMode(O.TRIANGLES);else if(z.isLine){let Rt=Y.linewidth;Rt===void 0&&(Rt=1),Dt.setLineWidth(Rt*ue()),z.isLineSegments?jt.setMode(O.LINES):z.isLineLoop?jt.setMode(O.LINE_LOOP):jt.setMode(O.LINE_STRIP)}else z.isPoints?jt.setMode(O.POINTS):z.isSprite&&jt.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)jt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Rt=z._multiDrawStarts,si=z._multiDrawCounts,Qt=z._multiDrawCount,He=wt?J.get(wt).bytesPerElement:1,nn=Ct.get(Y).currentProgram.getUniforms();for(let Ue=0;Ue<Qt;Ue++)nn.setValue(O,"_gl_DrawID",Ue),jt.render(Rt[Ue]/He,si[Ue])}else if(z.isInstancedMesh)jt.renderInstances($t,oe,z.count);else if(X.isInstancedBufferGeometry){const Rt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,si=Math.min(X.instanceCount,Rt);jt.renderInstances($t,oe,si)}else jt.render($t,oe)};function Xt(A,F,X){A.transparent===!0&&A.side===Ce&&A.forceSinglePass===!1?(A.side=Ae,A.needsUpdate=!0,ns(A,F,X),A.side=Ui,A.needsUpdate=!0,ns(A,F,X),A.side=Ce):ns(A,F,X)}this.compile=function(A,F,X=null){X===null&&(X=A),p=qt.get(X),p.init(F),M.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==X&&A.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const Y=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const lt=z.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){const Tt=lt[gt];Xt(Tt,X,z),Y.add(Tt)}else Xt(lt,X,z),Y.add(lt)}),M.pop(),p=null,Y},this.compileAsync=function(A,F,X=null){const Y=this.compile(A,F,X);return new Promise(z=>{function lt(){if(Y.forEach(function(gt){Ct.get(gt).currentProgram.isReady()&&Y.delete(gt)}),Y.size===0){z(A);return}setTimeout(lt,10)}Gt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let _e=null;function fe(A){_e&&_e(A)}function Le(){Oi.stop()}function Ga(){Oi.start()}const Oi=new Bl;Oi.setAnimationLoop(fe),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){_e=A,G.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},G.addEventListener("sessionstart",Le),G.addEventListener("sessionend",Ga),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(F),F=G.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,R),p=qt.get(A,M.length),p.init(F),M.push(p),Lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(Lt),dt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,dt),g=vt.get(A,x.length),g.init(),x.push(g),G.enabled===!0&&G.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&Zs(lt,F,-1/0,v.sortObjects)}Zs(A,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(tt,ot),Wt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Wt&&ut.addToRenderList(g,A),this.info.render.frame++,et===!0&&nt.beginShadows();const X=p.state.shadowsArray;xt.render(X,A,F),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){const lt=F.cameras;if(z.length>0)for(let gt=0,Tt=lt.length;gt<Tt;gt++){const wt=lt[gt];Va(Y,z,A,wt)}Wt&&ut.render(A);for(let gt=0,Tt=lt.length;gt<Tt;gt++){const wt=lt[gt];Ha(g,A,wt,wt.viewport)}}else z.length>0&&Va(Y,z,A,F),Wt&&ut.render(A),Ha(g,A,F);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,F),Et.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Zs(A,F,X,Y){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){Y&&Ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Lt);const gt=K.update(A),Tt=A.material;Tt.visible&&g.push(A,gt,Tt,X,Ot.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){const gt=K.update(A),Tt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ot.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ot.copy(gt.boundingSphere.center)),Ot.applyMatrix4(A.matrixWorld).applyMatrix4(Lt)),Array.isArray(Tt)){const wt=gt.groups;for(let kt=0,Ft=wt.length;kt<Ft;kt++){const At=wt[kt],$t=Tt[At.materialIndex];$t&&$t.visible&&g.push(A,gt,$t,X,Ot.z,At)}}else Tt.visible&&g.push(A,gt,Tt,X,Ot.z,null)}}const lt=A.children;for(let gt=0,Tt=lt.length;gt<Tt;gt++)Zs(lt[gt],F,X,Y)}function Ha(A,F,X,Y){const z=A.opaque,lt=A.transmissive,gt=A.transparent;p.setupLightsView(X),et===!0&&nt.setGlobalState(v.clippingPlanes,X),Y&&Dt.viewport(w.copy(Y)),z.length>0&&is(z,F,X),lt.length>0&&is(lt,F,X),gt.length>0&&is(gt,F,X),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Va(A,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Ke(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?xi:Si,minFilter:Ki,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const lt=p.state.transmissionRenderTarget[Y.id],gt=Y.viewport||w;lt.setSize(gt.z,gt.w);const Tt=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(I),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&ut.render(X);const wt=v.toneMapping;v.toneMapping=Ii;const kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),et===!0&&nt.setGlobalState(v.clippingPlanes,Y),is(A,X,Y),D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let At=0,$t=F.length;At<$t;At++){const re=F[At],oe=re.object,De=re.geometry,jt=re.material,Rt=re.group;if(jt.side===Ce&&oe.layers.test(Y.layers)){const si=jt.side;jt.side=Ae,jt.needsUpdate=!0,Wa(oe,X,Y,De,jt,Rt),jt.side=si,jt.needsUpdate=!0,Ft=!0}}Ft===!0&&(D.updateMultisampleRenderTarget(lt),D.updateRenderTargetMipmap(lt))}v.setRenderTarget(Tt),v.setClearColor(I,k),kt!==void 0&&(Y.viewport=kt),v.toneMapping=wt}function is(A,F,X){const Y=F.isScene===!0?F.overrideMaterial:null;for(let z=0,lt=A.length;z<lt;z++){const gt=A[z],Tt=gt.object,wt=gt.geometry,kt=Y===null?gt.material:Y,Ft=gt.group;Tt.layers.test(X.layers)&&Wa(Tt,F,X,wt,kt,Ft)}}function Wa(A,F,X,Y,z,lt){A.onBeforeRender(v,F,X,Y,z,lt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(v,F,X,Y,A,lt),z.transparent===!0&&z.side===Ce&&z.forceSinglePass===!1?(z.side=Ae,z.needsUpdate=!0,v.renderBufferDirect(X,F,Y,z,A,lt),z.side=Ui,z.needsUpdate=!0,v.renderBufferDirect(X,F,Y,z,A,lt),z.side=Ce):v.renderBufferDirect(X,F,Y,z,A,lt),A.onAfterRender(v,F,X,Y,z,lt)}function ns(A,F,X){F.isScene!==!0&&(F=se);const Y=Ct.get(A),z=p.state.lights,lt=p.state.shadowsArray,gt=z.state.version,Tt=bt.getParameters(A,z.state,lt,F,X),wt=bt.getProgramCacheKey(Tt);let kt=Y.programs;Y.environment=A.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(A.isMeshStandardMaterial?V:T).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",Pt),kt=new Map,Y.programs=kt);let Ft=kt.get(wt);if(Ft!==void 0){if(Y.currentProgram===Ft&&Y.lightsStateVersion===gt)return Ya(A,Tt),Ft}else Tt.uniforms=bt.getUniforms(A),A.onBeforeCompile(Tt,v),Ft=bt.acquireProgram(Tt,wt),kt.set(wt,Ft),Y.uniforms=Tt.uniforms;const At=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(At.clippingPlanes=nt.uniform),Ya(A,Tt),Y.needsLights=ec(A),Y.lightsStateVersion=gt,Y.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.lightProbe.value=z.state.probe,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.directionalShadowMap.value=z.state.directionalShadowMap,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotShadowMap.value=z.state.spotShadowMap,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMap.value=z.state.pointShadowMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Ft,Y.uniformsList=null,Ft}function Xa(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Os.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Ya(A,F){const X=Ct.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Ql(A,F,X,Y,z){F.isScene!==!0&&(F=se),D.resetTextureUnits();const lt=F.fog,gt=Y.isMeshStandardMaterial?F.environment:null,Tt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Dn,wt=(Y.isMeshStandardMaterial?V:T).get(Y.envMap||gt),kt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ft=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!X.morphAttributes.position,$t=!!X.morphAttributes.normal,re=!!X.morphAttributes.color;let oe=Ii;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(oe=v.toneMapping);const De=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,jt=De!==void 0?De.length:0,Rt=Ct.get(Y),si=p.state.lights;if(et===!0&&(dt===!0||A!==S)){const Fe=A===S&&Y.id===y;nt.setState(Y,A,Fe)}let Qt=!1;Y.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==si.state.version||Rt.outputColorSpace!==Tt||z.isBatchedMesh&&Rt.batching===!1||!z.isBatchedMesh&&Rt.batching===!0||z.isBatchedMesh&&Rt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Rt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Rt.instancing===!1||!z.isInstancedMesh&&Rt.instancing===!0||z.isSkinnedMesh&&Rt.skinning===!1||!z.isSkinnedMesh&&Rt.skinning===!0||z.isInstancedMesh&&Rt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Rt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Rt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Rt.instancingMorph===!1&&z.morphTexture!==null||Rt.envMap!==wt||Y.fog===!0&&Rt.fog!==lt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==nt.numPlanes||Rt.numIntersection!==nt.numIntersection)||Rt.vertexAlphas!==kt||Rt.vertexTangents!==Ft||Rt.morphTargets!==At||Rt.morphNormals!==$t||Rt.morphColors!==re||Rt.toneMapping!==oe||Rt.morphTargetsCount!==jt)&&(Qt=!0):(Qt=!0,Rt.__version=Y.version);let He=Rt.currentProgram;Qt===!0&&(He=ns(Y,F,z));let nn=!1,Ue=!1,On=!1;const le=He.getUniforms(),Je=Rt.uniforms;if(Dt.useProgram(He.program)&&(nn=!0,Ue=!0,On=!0),Y.id!==y&&(y=Y.id,Ue=!0),nn||S!==A){Dt.buffers.depth.getReversed()?(ct.copy(A.projectionMatrix),zc(ct),Bc(ct),le.setValue(O,"projectionMatrix",ct)):le.setValue(O,"projectionMatrix",A.projectionMatrix),le.setValue(O,"viewMatrix",A.matrixWorldInverse);const Ei=le.map.cameraPosition;Ei!==void 0&&Ei.setValue(O,Nt.setFromMatrixPosition(A.matrixWorld)),Ht.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&le.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Ue=!0,On=!0)}if(z.isSkinnedMesh){le.setOptional(O,z,"bindMatrix"),le.setOptional(O,z,"bindMatrixInverse");const Fe=z.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),le.setValue(O,"boneTexture",Fe.boneTexture,D))}z.isBatchedMesh&&(le.setOptional(O,z,"batchingTexture"),le.setValue(O,"batchingTexture",z._matricesTexture,D),le.setOptional(O,z,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",z._indirectTexture,D),le.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",z._colorsTexture,D));const Fn=X.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ht.update(z,X,He),(Ue||Rt.receiveShadow!==z.receiveShadow)&&(Rt.receiveShadow=z.receiveShadow,le.setValue(O,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Je.envMap.value=wt,Je.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(Je.envMapIntensity.value=F.environmentIntensity),Ue&&(le.setValue(O,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&tc(Je,On),lt&&Y.fog===!0&&mt.refreshFogUniforms(Je,lt),mt.refreshMaterialUniforms(Je,Y,H,W,p.state.transmissionRenderTarget[A.id]),Os.upload(O,Xa(Rt),Je,D)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Os.upload(O,Xa(Rt),Je,D),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&le.setValue(O,"center",z.center),le.setValue(O,"modelViewMatrix",z.modelViewMatrix),le.setValue(O,"normalMatrix",z.normalMatrix),le.setValue(O,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Fe=Y.uniformsGroups;for(let Ei=0,Ti=Fe.length;Ei<Ti;Ei++){const qa=Fe[Ei];U.update(qa,He),U.bind(qa,He)}}return He}function tc(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ec(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,X){Ct.get(A.texture).__webglTexture=F,Ct.get(A.depthTexture).__webglTexture=X;const Y=Ct.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const X=Ct.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,X=0){R=A,b=F,E=X;let Y=!0,z=null,lt=!1,gt=!1;if(A){const wt=Ct.get(A);if(wt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(wt.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(wt.__hasExternalTextures)D.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const At=A.depthTexture;if(wt.__boundDepthTexture!==At){if(At!==null&&Ct.has(At)&&(A.width!==At.image.width||A.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}const kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(gt=!0);const Ft=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?z=Ft[F][X]:z=Ft[F],lt=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?z=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Ft)?z=Ft[X]:z=Ft,w.copy(A.viewport),P.copy(A.scissor),L=A.scissorTest}else w.copy(Z).multiplyScalar(H).floor(),P.copy(St).multiplyScalar(H).floor(),L=It;if(Dt.bindFramebuffer(O.FRAMEBUFFER,z)&&Y&&Dt.drawBuffers(A,z),Dt.viewport(w),Dt.scissor(P),Dt.setScissorTest(L),lt){const wt=Ct.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,X)}else if(gt){const wt=Ct.get(A.texture),kt=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.__webglTexture,X||0,kt)}y=-1},this.readRenderTargetPixels=function(A,F,X,Y,z,lt,gt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){Dt.bindFramebuffer(O.FRAMEBUFFER,Tt);try{const wt=A.texture,kt=wt.format,Ft=wt.type;if(!Ht.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Y&&X>=0&&X<=A.height-z&&O.readPixels(F,X,Y,z,_t.convert(kt),_t.convert(Ft),lt)}finally{const wt=R!==null?Ct.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,Y,z,lt,gt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){const wt=A.texture,kt=wt.format,Ft=wt.type;if(!Ht.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-Y&&X>=0&&X<=A.height-z){Dt.bindFramebuffer(O.FRAMEBUFFER,Tt);const At=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,At),O.bufferData(O.PIXEL_PACK_BUFFER,lt.byteLength,O.STREAM_READ),O.readPixels(F,X,Y,z,_t.convert(kt),_t.convert(Ft),0);const $t=R!==null?Ct.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,$t);const re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Fc(O,re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,At),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,lt),O.deleteBuffer(At),O.deleteSync(re),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,X=0){A.isTexture!==!0&&(Xn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const Y=Math.pow(2,-X),z=Math.floor(A.image.width*Y),lt=Math.floor(A.image.height*Y),gt=F!==null?F.x:0,Tt=F!==null?F.y:0;D.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,gt,Tt,z,lt),Dt.unbindTexture()},this.copyTextureToTexture=function(A,F,X=null,Y=null,z=0){A.isTexture!==!0&&(Xn("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],F=arguments[2],z=arguments[3]||0,X=null);let lt,gt,Tt,wt,kt,Ft,At,$t,re;const oe=A.isCompressedTexture?A.mipmaps[z]:A.image;X!==null?(lt=X.max.x-X.min.x,gt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,kt=X.min.y,Ft=X.isBox3?X.min.z:0):(lt=oe.width,gt=oe.height,Tt=oe.depth||1,wt=0,kt=0,Ft=0),Y!==null?(At=Y.x,$t=Y.y,re=Y.z):(At=0,$t=0,re=0);const De=_t.convert(F.format),jt=_t.convert(F.type);let Rt;F.isData3DTexture?(D.setTexture3D(F,0),Rt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(D.setTexture2DArray(F,0),Rt=O.TEXTURE_2D_ARRAY):(D.setTexture2D(F,0),Rt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const si=O.getParameter(O.UNPACK_ROW_LENGTH),Qt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),He=O.getParameter(O.UNPACK_SKIP_PIXELS),nn=O.getParameter(O.UNPACK_SKIP_ROWS),Ue=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,oe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,oe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,wt),O.pixelStorei(O.UNPACK_SKIP_ROWS,kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ft);const On=A.isDataArrayTexture||A.isData3DTexture,le=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Je=Ct.get(A),Fn=Ct.get(F),Fe=Ct.get(Je.__renderTarget),Ei=Ct.get(Fn.__renderTarget);Dt.bindFramebuffer(O.READ_FRAMEBUFFER,Fe.__webglFramebuffer),Dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ti=0;Ti<Tt;Ti++)On&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,z,Ft+Ti),A.isDepthTexture?(le&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,z,re+Ti),O.blitFramebuffer(wt,kt,lt,gt,At,$t,lt,gt,O.DEPTH_BUFFER_BIT,O.NEAREST)):le?O.copyTexSubImage3D(Rt,z,At,$t,re+Ti,wt,kt,lt,gt):O.copyTexSubImage2D(Rt,z,At,$t,re+Ti,wt,kt,lt,gt);Dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else le?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Rt,z,At,$t,re,lt,gt,Tt,De,jt,oe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,z,At,$t,re,lt,gt,Tt,De,oe.data):O.texSubImage3D(Rt,z,At,$t,re,lt,gt,Tt,De,jt,oe):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,At,$t,lt,gt,De,jt,oe.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,At,$t,oe.width,oe.height,De,oe.data):O.texSubImage2D(O.TEXTURE_2D,z,At,$t,lt,gt,De,jt,oe);O.pixelStorei(O.UNPACK_ROW_LENGTH,si),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,He),O.pixelStorei(O.UNPACK_SKIP_ROWS,nn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ue),z===0&&F.generateMipmaps&&O.generateMipmap(Rt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(A,F,X=null,Y=null,z=0){return A.isTexture!==!0&&(Xn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],F=arguments[3],z=arguments[4]||0),Xn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,X,Y,z)},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),Dt.unbindTexture()},this.resetState=function(){b=0,E=0,R=null,Dt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Na{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new Na(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yl extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ql extends en{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Gs=new N,Hs=new N,Xo=new ce,Wn=new Pa,Ts=new es,Tr=new N,Yo=new N;class $p extends xe{constructor(t=new ae,e=new ql){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Gs.fromBufferAttribute(e,n-1),Hs.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Gs.distanceTo(Hs);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere),Ts.applyMatrix4(n),Ts.radius+=s,t.ray.intersectsSphere(Ts)===!1)return;Xo.copy(n).invert(),Wn.copy(t.ray).applyMatrix4(Xo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=u.getX(_),x=u.getX(_+1),M=ws(this,t,Wn,c,p,x);M&&e.push(M)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(f),p=ws(this,t,Wn,c,_,g);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=ws(this,t,Wn,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=ws(this,t,Wn,c,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ws(r,t,e,i,n,s){const a=r.geometry.attributes.position;if(Gs.fromBufferAttribute(a,n),Hs.fromBufferAttribute(a,s),e.distanceSqToSegment(Gs,Hs,Tr,Yo)>i)return;Tr.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Tr);if(!(c<t.near||c>t.far))return{distance:c,point:Yo.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}class Fs extends en{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const qo=new ce,Sa=new Pa,As=new es,Rs=new N;class wr extends xe{constructor(t=new ae,e=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(n),As.radius+=s,t.ray.intersectsSphere(As)===!1)return;qo.copy(n).invert(),Sa.copy(t.ray).applyMatrix4(qo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=h,_=f;m<_;m++){const g=l.getX(m);Rs.fromBufferAttribute(d,g),Zo(Rs,g,c,n,t,e,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,_=f;m<_;m++)Rs.fromBufferAttribute(d,m),Zo(Rs,m,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Zo(r,t,e,i,n,s,a){const o=Sa.distanceSqToPoint(r);if(o<e){const c=new N;Sa.closestPointToPoint(r,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ys extends Pe{constructor(t,e,i,n,s,a,o,c,l){super(t,e,i,n,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(s-1);const u=i[n],h=i[n+1]-u,f=(a-u)/h;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const a=this.getPoint(n),o=this.getPoint(s),c=e||(a.isVector2?new yt:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new N,n=[],s=[],a=[],o=new N,c=new ce;for(let f=0;f<=t;f++){const m=f/t;n[f]=this.getTangentAt(m,new N)}s[0]=new N,a[0]=new N;let l=Number.MAX_VALUE;const u=Math.abs(n[0].x),d=Math.abs(n[0].y),h=Math.abs(n[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(we(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(we(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zl extends yi{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new yt){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Jp extends Zl{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ua(){let r=0,t=0,e=0,i=0;function n(s,a,o,c){r=s,t=o,e=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,d){let h=(a-s)/l-(o-s)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,n(a,o,h,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+i*o}}}const Cs=new N,Ar=new Ua,Rr=new Ua,Cr=new Ua;class je extends yi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new N){const i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=n[(o-1)%s]:(Cs.subVectors(n[0],n[1]).add(n[0]),l=Cs);const d=n[o%s],h=n[(o+1)%s];if(this.closed||o+2<s?u=n[(o+2)%s]:(Cs.subVectors(n[s-1],n[s-2]).add(n[s-1]),u=Cs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Ar.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,m,_,g),Rr.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,m,_,g),Cr.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(Ar.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Rr.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Cr.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(Ar.calc(c),Rr.calc(c),Cr.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new N().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ko(r,t,e,i,n){const s=(i-t)*.5,a=(n-e)*.5,o=r*r,c=r*o;return(2*e-2*i+s+a)*c+(-3*e+3*i-2*s-a)*o+s*r+e}function jp(r,t){const e=1-r;return e*e*t}function Qp(r,t){return 2*(1-r)*r*t}function tm(r,t){return r*r*t}function qn(r,t,e,i){return jp(r,t)+Qp(r,e)+tm(r,i)}function em(r,t){const e=1-r;return e*e*e*t}function im(r,t){const e=1-r;return 3*e*e*r*t}function nm(r,t){return 3*(1-r)*r*r*t}function sm(r,t){return r*r*r*t}function Zn(r,t,e,i,n){return em(r,t)+im(r,e)+nm(r,i)+sm(r,n)}class rm extends yi{constructor(t=new yt,e=new yt,i=new yt,n=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new yt){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Zn(t,n.x,s.x,a.x,o.x),Zn(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class am extends yi{constructor(t=new N,e=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new N){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Zn(t,n.x,s.x,a.x,o.x),Zn(t,n.y,s.y,a.y,o.y),Zn(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class om extends yi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lm extends yi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cm extends yi{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(qn(t,n.x,s.x,a.x),qn(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends yi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(qn(t,n.x,s.x,a.x),qn(t,n.y,s.y,a.y),qn(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hm extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],u=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Ko(o,c.x,l.x,u.x,d.x),Ko(o,c.y,l.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new yt().fromArray(n))}return this}}var um=Object.freeze({__proto__:null,ArcCurve:Jp,CatmullRomCurve3:je,CubicBezierCurve:rm,CubicBezierCurve3:am,EllipseCurve:Zl,LineCurve:om,LineCurve3:lm,QuadraticBezierCurve:cm,QuadraticBezierCurve3:Kl,SplineCurve:hm});class pi extends ae{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;n=Math.floor(n),s=Math.floor(s);const u=[],d=[],h=[],f=[];let m=0;const _=[],g=i/2;let p=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function x(){const v=new N,C=new N;let b=0;const E=(e-t)/i;for(let R=0;R<=s;R++){const y=[],S=R/s,w=S*(e-t)+t;for(let P=0;P<=n;P++){const L=P/n,I=L*c+o,k=Math.sin(I),B=Math.cos(I);C.x=w*k,C.y=-S*i+g,C.z=w*B,d.push(C.x,C.y,C.z),v.set(k,E,B).normalize(),h.push(v.x,v.y,v.z),f.push(L,1-S),y.push(m++)}_.push(y)}for(let R=0;R<n;R++)for(let y=0;y<s;y++){const S=_[y][R],w=_[y+1][R],P=_[y+1][R+1],L=_[y][R+1];(t>0||y!==0)&&(u.push(S,w,L),b+=3),(e>0||y!==s-1)&&(u.push(w,P,L),b+=3)}l.addGroup(p,b,0),p+=b}function M(v){const C=m,b=new yt,E=new N;let R=0;const y=v===!0?t:e,S=v===!0?1:-1;for(let P=1;P<=n;P++)d.push(0,g*S,0),h.push(0,S,0),f.push(.5,.5),m++;const w=m;for(let P=0;P<=n;P++){const I=P/n*c+o,k=Math.cos(I),B=Math.sin(I);E.x=y*B,E.y=g*S,E.z=y*k,d.push(E.x,E.y,E.z),h.push(0,S,0),b.x=k*.5+.5,b.y=B*.5*S+.5,f.push(b.x,b.y),m++}for(let P=0;P<n;P++){const L=C+P,I=w+P;v===!0?u.push(I,I+1,L):u.push(I+1,I,L),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Di extends pi{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Di(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ka extends ae{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],a=[];o(n),l(i),u(),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(s.slice(),3)),this.setAttribute("uv",new Kt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new N,v=new N,C=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],C),c(M,v,C,x)}function c(x,M,v,C){const b=C+1,E=[];for(let R=0;R<=b;R++){E[R]=[];const y=x.clone().lerp(v,R/b),S=M.clone().lerp(v,R/b),w=b-R;for(let P=0;P<=w;P++)P===0&&R===b?E[R][P]=y:E[R][P]=y.clone().lerp(S,P/w)}for(let R=0;R<b;R++)for(let y=0;y<2*(b-R)-1;y++){const S=Math.floor(y/2);y%2===0?(h(E[R][S+1]),h(E[R+1][S]),h(E[R][S])):(h(E[R][S+1]),h(E[R+1][S+1]),h(E[R+1][S]))}}function l(x){const M=new N;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const x=new N;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=g(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;a.push(v,1-C)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){const M=a[x+0],v=a[x+2],C=a[x+4],b=Math.max(M,v,C),E=Math.min(M,v,C);b>.9&&E<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),C<.2&&(a[x+4]+=1))}}function h(x){s.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){const x=new N,M=new N,v=new N,C=new N,b=new yt,E=new yt,R=new yt;for(let y=0,S=0;y<s.length;y+=9,S+=6){x.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),b.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),C.copy(x).add(M).add(v).divideScalar(3);const w=g(C);_(b,S+0,x,w),_(E,S+2,M,w),_(R,S+4,v,w)}}function _(x,M,v,C){C<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=C/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.vertices,t.indices,t.radius,t.details)}}class Pn extends ka{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pn(t.radius,t.detail)}}class qs extends ae{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],d=new N,h=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const x=[],M=p/i;let v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const b=C/e;d.x=-t*Math.cos(n+b*s)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(n+b*s)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(b+v,1-M),x.push(l++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const M=u[p][x+1],v=u[p][x],C=u[p+1][x],b=u[p+1][x+1];(p!==0||a>0)&&f.push(M,v,b),(p!==i-1||c<Math.PI)&&f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Oa extends ae{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],c=[],l=[],u=new N,d=new N,h=new N;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){const _=m/n*s,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(m/n),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){const _=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,x=(n+1)*f+m;a.push(_,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qe extends ae{constructor(t=new Kl(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,c=new N,l=new yt;let u=new N;const d=[],h=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function _(){for(let M=0;M<e;M++)g(M);g(s===!1?e:0),x(),p()}function g(M){u=t.getPointAt(M/e,u);const v=a.normals[M],C=a.binormals[M];for(let b=0;b<=n;b++){const E=b/n*Math.PI*2,R=Math.sin(E),y=-Math.cos(E);c.x=y*v.x+R*C.x,c.y=y*v.y+R*C.y,c.z=y*v.z+R*C.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=n;v++){const C=(n+1)*(M-1)+(v-1),b=(n+1)*M+(v-1),E=(n+1)*M+v,R=(n+1)*(M-1)+v;m.push(C,b,R),m.push(b,E,R)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=n;v++)l.x=M/e,l.y=v/n,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qe(new um[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class dm extends ve{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ut extends en{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $l extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class fm extends $l{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pr=new ce,$o=new N,Jo=new N;class pm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;$o.setFromMatrixPosition(t.matrixWorld),e.position.copy($o),Jo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jo),e.updateMatrixWorld(),Pr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class mm extends pm{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gm extends $l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new mm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _m{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=jo();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function jo(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ya);const Jl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class kn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const vm=new Da(-1,1,1,-1,0,1);class xm extends ae{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const Mm=new xm;class Fa{constructor(t){this._mesh=new it(Mm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,vm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Sm extends kn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=jn.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Fa(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Qo extends kn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class ym extends kn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class bm{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new yt);this._width=i.width,this._height=i.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sm(Jl),this.copyPass.material.blending=vi,this.clock=new _m}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Qo!==void 0&&(a instanceof Qo?i=!0:a instanceof ym&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Em extends kn{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const Tm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ln extends kn{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(s,a,{type:xi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new Ke(s,a,{type:xi});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Ke(s,a,{type:xi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=Tm;this.highPassUniforms=jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new yt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Jl;this.copyUniforms=jn.clone(u.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new Jn,this.fsQuad=new Fa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new yt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ln.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ln.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ln.BlurDirectionX=new yt(1,0);Ln.BlurDirectionY=new yt(0,1);const wm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Am extends kn{constructor(){super();const t=wm;this.uniforms=jn.clone(t.uniforms),this.material=new dm({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Fa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ne={SLOPE_GRADE:.215,CANYON_HALF_WIDTH:70,CHUNK_LENGTH:140,CHUNKS_AHEAD:6,CHUNKS_BEHIND:1,GRAVITY:33.5,UPS_SCALE:20},pe={glacier:{id:"glacier",name:"GLACIER PEAK",tier:"TIER 1 · FLOW",icon:"🏔️",accent:"#38e8ff",desc:"Sunlit alpine valley with wide cyan surf wedges, twin half-pipes & pine freeride.",slopeGrade:.215,valleyAmp1:24,valleyAmp2:16,rollerScale:1,treeDensity:4,obstacleTheme:"alpine",sky:{top:1461388,mid:8045035,horizon:16769474,bg:8963050,fog:10408176,fogDensity:.0022},lights:{hemiSky:14414079,hemiGround:6061219,hemiInt:.95,sun:16773596,sunInt:1.85},terrainColors:{bright:16054783,shadow:13492983,track:12380415,rock:4939125,peakSnow:15660799,peakTint:16768964},rampColors:{grad0:"#0f5580",grad1:"#279cd6",grad2:"#82ebff",chevron:"rgba(225,252,255,0.44)",rail:"#c3fcff",emissive:803428,edge:6484735,edgeEmissive:2545919,base:6066099},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:["wedge_chain","halfpipe_corridor","slalom_weave","powder_park","step_down_surf","ring_tunnel","curved_spiral_surf","bridge_overpass"]},cyber:{id:"cyber",name:"NEON CITADEL",tier:"TIER 2 · PURE SURF",icon:"🌆",accent:"#ff4fd8",desc:"Kitsune-inspired twilight neon ramps, chained wall-rides & crystal monoliths.",slopeGrade:.222,valleyAmp1:28,valleyAmp2:20,rollerScale:.72,treeDensity:3,obstacleTheme:"crystal",sky:{top:526111,mid:2233421,horizon:9382264,bg:1510966,fog:2757965,fogDensity:.0023},lights:{hemiSky:8566783,hemiGround:4528727,hemiInt:.9,sun:16749794,sunInt:1.55},terrainColors:{bright:3488622,shadow:2171978,track:2770298,rock:1446958,peakSnow:6114460,peakTint:16735940},rampColors:{grad0:"#2d0c59",grad1:"#7e1fa2",grad2:"#ff4fd8",chevron:"rgba(80,245,255,0.62)",rail:"#4cf4ff",emissive:3672670,edge:5043455,edgeEmissive:2483455,base:2365770},ringColor:5043455,ringEmissive:1892607,snowColor:16759024,aurora:!1,patterns:["slalom_weave","sky_bridge","halfpipe_corridor","step_down_surf","curved_spiral_surf","gap_transfer_chain","double_decker_surf","ring_tunnel"]},canyon:{id:"canyon",name:"SUNSET CANYON",tier:"TIER 3 · BIG AIR",icon:"🌋",accent:"#ff9638",desc:"Steeper alpenglow gorge packed with monster kickers, canyon walls & gold spines.",slopeGrade:.236,valleyAmp1:22,valleyAmp2:14,rollerScale:1.25,treeDensity:4,obstacleTheme:"canyon",sky:{top:2759495,mid:12078162,horizon:16760427,bg:10898258,fog:14253410,fogDensity:.0021},lights:{hemiSky:16765352,hemiGround:6042432,hemiInt:.95,sun:16756306,sunInt:2},terrainColors:{bright:16771545,shadow:14264220,track:16764840,rock:5190968,peakSnow:16768708,peakTint:16747586},rampColors:{grad0:"#78290f",grad1:"#d96b1f",grad2:"#ffd166",chevron:"rgba(255,248,220,0.52)",rail:"#fff0b3",emissive:5841416,edge:16765286,edgeEmissive:16750868,base:6896949},ringColor:3729663,ringEmissive:1556479,snowColor:16770252,aurora:!1,patterns:["powder_park","canyon_mega_kickers","halfpipe_corridor","bridge_overpass","sky_bridge","step_down_surf","curved_spiral_surf"]},aurora:{id:"aurora",name:"AURORA SUMMIT",tier:"TIER 4 · EXPERT",icon:"🌌",accent:"#4dffb8",desc:"Northern lights arctic night with sweeping S-curves, high/low splits & emerald ice.",slopeGrade:.23,valleyAmp1:35,valleyAmp2:24,rollerScale:1.05,treeDensity:5,obstacleTheme:"arctic",sky:{top:266783,mid:667197,horizon:1928038,bg:599091,fog:998215,fogDensity:.0022},lights:{hemiSky:10092511,hemiGround:1916756,hemiInt:.92,sun:8323028,sunInt:1.5},terrainColors:{bright:14283511,shadow:9024452,track:10217692,rock:1848647,peakSnow:12775659,peakTint:5111736},rampColors:{grad0:"#084c45",grad1:"#149e82",grad2:"#6bffcc",chevron:"rgba(220,255,245,0.52)",rail:"#b5ffea",emissive:541239,edge:5111736,edgeEmissive:2025114,base:2116951},ringColor:16764736,ringEmissive:16755200,snowColor:13434864,aurora:!0,patterns:["slalom_weave","sky_bridge","step_down_surf","ring_tunnel","curved_spiral_surf","gap_transfer_chain","double_decker_surf","bridge_overpass"]},gauntlet:{id:"gauntlet",name:"ALPINE GAUNTLET",tier:"STAGE RUN",icon:"🏁",accent:"#ffbe3b",desc:"Alternating stages: dodge trees & slalom gates downhill, then launch into pure CS-surf chasms!",mode:"staged",slopeGrade:.222,valleyAmp1:26,valleyAmp2:18,rollerScale:1,treeDensity:6,obstacleTheme:"alpine",sky:{top:1129075,mid:6072806,horizon:16770232,bg:7255786,fog:9751022,fogDensity:.0021},lights:{hemiSky:14939391,hemiGround:5140118,hemiInt:.98,sun:16773332,sunInt:1.9},terrainColors:{bright:16251903,shadow:12967413,track:11724543,rock:4413038,peakSnow:15792383,peakTint:16766374},rampColors:{grad0:"#0b4f7d",grad1:"#1d9ae0",grad2:"#75eeff",chevron:"rgba(255,255,255,0.52)",rail:"#d4fcff",emissive:738409,edge:3729663,edgeEmissive:1823999,base:4947875},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:[]}},tl=["gauntlet","glacier","cyber","canyon","aurora"],Yt={STANDABLE_NORMAL_Y:.7,SV_AIRACCELERATE:185,AIR_WISH_SPEED:16.5,AIR_SPEED_CAP:1.6,AIR_DRAG_THRESHOLD:46,AIR_HIGH_SPEED_DRAG:.0085,MAX_VELOCITY:78,TURN_BIND_YAWSPEED:1.55,MOUSE_SENSITIVITY:.0022,SNOW_BASE_DRAG:.0082,SNOW_CARVE_GRIP:10.5,SNOW_STEER_ACCEL:33,TUCK_BOOST:11.2,BRAKE_DRAG:4.5,MAX_SNOW_SPEED:42,GROUND_STICK_DIST:1.55,GROOVE_SPEED:38,LOW_END_SNOW_BOOST:16.5,LOW_END_SURF_BOOST:20,LOW_END_AIR_BONUS:1.35,SURF_LIP_LAUNCH_BOOST:2,SURF_OVERBOUNCE:1,SURF_RAMP_DRAG:.032,JUMP_COYOTE_TIME:.14,JUMP_BUFFER_TIME:.14},Lr={snowboard:{id:"snowboard",name:"SNOWBOARD",carveGrip:.98,tuckBonus:.94,jumpImpulse:13.4,airAccelScale:1.08,spinRate:5.4,flipRate:7.8,trickMultiplier:1.15,grabs:["INDY GRAB","MUTE GRAB","TAIL GRAB","METHOD AIR","MELON GRAB"]},skier:{id:"skier",name:"SKIER",carveGrip:1.24,tuckBonus:1.22,jumpImpulse:12.6,airAccelScale:1.16,spinRate:5,flipRate:7.3,trickMultiplier:1,grabs:["MUTE GRAB","SAFETY GRAB","JAPAN AIR","SPREAD EAGLE","TAIL GRAB"]}},ti={downhill:[{idx:0,id:"timberline",name:"TIMBERLINE GLADES",icon:"🌲",desc:"Dense pines, flagged trail & side-path logs"},{idx:1,id:"terrain_park",name:"TERRAIN PARK",icon:"🏂",desc:"All rail shapes, twin combos & kickers"},{idx:2,id:"boulder_run",name:"BOULDER RUN",icon:"🪨",desc:"Avalanche boulders & split dual lines"},{idx:3,id:"powder_bowl",name:"POWDER BOWL",icon:"🏔️",desc:"Open powder kickers & steel jibs"},{idx:4,id:"chute_slalom",name:"CHUTE SLALOM",icon:"❄️",desc:"Tight pine speed chute & slalom gates"},{idx:5,id:"halfpipe_canyon",name:"HALFPIPE CANYON",icon:"🛹",desc:"Banked canyon walls, flow kickers & side boxes"},{idx:6,id:"rail_yard",name:"RAIL YARD",icon:"🛠️",desc:"Pro street park stacked with all 8 rail shapes"},{idx:7,id:"glacier_moguls",name:"GLACIER MOGULS",icon:"🧊",desc:"Fast icy rollers, mini-kickers & side logs"},{idx:8,id:"mega_airline",name:"MEGA AIRLINE",icon:"🚀",desc:"Championship big-air jump line & stacked rings"},{idx:9,id:"birch_run",name:"BIRCH RUN",icon:"🍂",desc:"Dual-fork scenic glades & island carving"},{idx:10,id:"night_slalom",name:"NIGHT SLALOM",icon:"🌙",desc:"Floodlit alpine race chute & rhythm gates"}],surf:[{idx:0,id:"cloud_chasm",name:"CLOUD CHASM",icon:"☁️",desc:"Floating surf walls over clouds"},{idx:1,id:"neon_void",name:"NEON VOID",icon:"🟣",desc:"Curved spiral arcs over plasma abyss"},{idx:2,id:"lava_rift",name:"LAVA RIFT",icon:"🔥",desc:"Double-decker walls over magma"},{idx:3,id:"aurora_abyss",name:"AURORA ABYSS",icon:"🌌",desc:"Emerald surf canyon under northern lights"},{idx:4,id:"sky_bridge",name:"SKY BRIDGE",icon:"🌉",desc:"High-altitude spine wedges over golden clouds"},{idx:5,id:"crystal_canyon",name:"CRYSTAL CANYON",icon:"💎",desc:"Twin-wall prismatic surf corridor"},{idx:6,id:"storm_abyss",name:"STORM ABYSS",icon:"⛈️",desc:"Split high/low storm walls & lightning skies"},{idx:7,id:"golden_spiral",name:"GOLDEN SPIRAL",icon:"🌀",desc:"Giant sweeping S-curve sunset surf arcs"},{idx:8,id:"zero_g_rings",name:"ZERO-G RINGS",icon:"🪐",desc:"Cosmic nebula step-downs & ring tunnels"}]};function Ps(r,t,e,i,n){const s=(r%e+e)%e,a=(t%i+i)%i;let o=Math.imul(s,374761393)+Math.imul(a,668265263)+Math.imul(n,1442695041);return o=o^o>>>13|0,o=Math.imul(o,1274126177)|0,((o^o>>>16)>>>0)/4294967295}function el(r){return r*r*r*(r*(r*6-15)+10)}function Dr(r,t,e){return r+(t-r)*e}function Ge(r){return r<0?0:r>1?1:r}function za(r){let t=r>>>0;return function(){t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Qi(r,t,e,i,n){const s=r*e,a=t*i,o=Math.floor(s),c=Math.floor(a),l=el(s-o),u=el(a-c),d=Ps(o,c,e,i,n),h=Ps(o+1,c,e,i,n),f=Ps(o,c+1,e,i,n),m=Ps(o+1,c+1,e,i,n);return Dr(Dr(d,h,l),Dr(f,m,l),u)}function Ni(r,t,e,i,n,s){let a=0,o=.5,c=0,l=e,u=i;for(let d=0;d<n;d++)a+=o*Qi(r,t,l,u,s+d*31),c+=o,o*=.5,l*=2,u*=2;return a/c}function il(r,t,e){const i=za(e),n=new Float32Array(r*t*2);for(let s=0;s<t;s++)for(let a=0;a<r;a++){const o=(s*r+a)*2;n[o]=a+.14+i()*.72,n[o+1]=s+.14+i()*.72}return n}function nl(r,t,e,i,n){const s=r*e,a=t*i,o=Math.floor(s),c=Math.floor(a);let l=1e9,u=1e9,d=0;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){const m=((o+f)%e+e)%e,_=((c+h)%i+i)%i,g=(_*e+m)*2,p=n[g]-m+o+f,x=n[g+1]-_+c+h,M=s-p,v=a-x,C=M*M+v*v;C<l?(u=l,l=C,d=_*e+m):C<u&&(u=C)}return{edge:Math.sqrt(u)-Math.sqrt(l),d1:Math.sqrt(l),cellId:d}}function $e(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,e}function ki(r,t=!1){const e=new Ys(r);return e.wrapS=Ji,e.wrapT=Ji,e.anisotropy=4,e.colorSpace=t?Ne:fi,e.needsUpdate=!0,e}function Ba(r){const t=new Ys(r);return t.wrapS=mi,t.wrapT=mi,t.colorSpace=Ne,t.needsUpdate=!0,t}function Rm(){const t=$e(256,256),e=$e(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=s.data,c=a.data,l=za(104729);for(let u=0;u<256;u++){const d=u/256;for(let h=0;h<256;h++){const f=h/256,m=(u*256+h)*4,_=Ni(f,d,3,3,3,11)*.22,g=.5+.5*Math.sin((f*4+d*2+_*3)*Math.PI*2),p=.5+.5*Math.sin((f*2-d*3+_*2)*Math.PI*2),x=Math.pow(g,1.35)*.7+p*.3,M=Ni(f,d,6,3,4,47),v=Qi(f,d,48,48,89),C=l(),b=C>.992?1:C>.96?.38:0,E=Ge(x*.48+M*.38+v*.14+b*.08),R=Ge(.76-x*.1+(1-v)*.1-b*.54),y=E*255|0,S=R*255|0;o[m]=y,o[m+1]=y,o[m+2]=y,o[m+3]=255,c[m]=S,c[m+1]=S,c[m+2]=S,c[m+3]=255}}return i.putImageData(s,0,0),n.putImageData(a,0,0),{bumpMap:ki(t,!1),roughnessMap:ki(e,!1)}}function Cm(){const t=$e(256,256),e=$e(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=s.data,c=a.data,l=il(5,5,2203),u=il(11,11,4919);for(let d=0;d<256;d++){const h=d/256;for(let f=0;f<256;f++){const m=f/256,_=(d*256+f)*4,g=(Ni(m,h,4,4,3,17)-.5)*.08,p=(Ni(m,h,4,4,3,73)-.5)*.08,x=(m+g+1)%1,M=(h+p+1)%1,v=nl(x,M,5,5,l),C=nl(x,M,11,11,u),b=Ge(v.edge/.11),E=Ge(C.edge/.16),R=v.cellId*17%11/10,y=Ni(m,h,16,16,3,131),S=Qi(m,h,64,64,211),w=S>.86?.25:0,P=Ge((.32+R*.26+y*.26+S*.16)*(.18+.82*b)*(.68+.32*E)),L=Ge(.92-b*.14-y*.08-w),I=P*255|0,k=L*255|0;o[_]=I,o[_+1]=I,o[_+2]=I,o[_+3]=255,c[_]=k,c[_+1]=k,c[_+2]=k,c[_+3]=255}}return i.putImageData(s,0,0),n.putImageData(a,0,0),{bumpMap:ki(t,!1),roughnessMap:ki(e,!1)}}function Pm(){const t=$e(256,256),e=$e(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=s.data,c=a.data;for(let l=0;l<256;l++){const u=l/256;for(let d=0;d<256;d++){const h=d/256,f=(l*256+d)*4,m=(Ni(h,u,3,2,2,307)-.5)*.06,_=(h+m+1)%1,g=Ni(_,u,14,3,4,419),p=Math.pow(Ge(Math.abs(g*2-1)*1.15),.72),x=Qi(_,u,10,12,521),M=Ge(Math.abs(x-.5)*6),v=Qi(_,u,64,8,617),C=Ge((p*.72+v*.28)*(.65+.35*M)),b=Ge(.96-C*.22),E=C*255|0,R=b*255|0;o[f]=E,o[f+1]=E,o[f+2]=E,o[f+3]=255,c[f]=R,c[f+1]=R,c[f+2]=R,c[f+3]=255}}return i.putImageData(s,0,0),n.putImageData(a,0,0),{bumpMap:ki(t,!1),roughnessMap:ki(e,!1)}}function Lm(){const t=$e(256,256),e=$e(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=s.data,c=a.data,l=za(8191),u=new Float32Array(256),d=new Float32Array(256);for(let h=0;h<256;h++)u[h]=l(),d[h]=.5+.5*Math.sin(h/256*Math.PI*2*6);for(let h=0;h<256;h++){const f=h/256,m=u[h],_=d[h];for(let g=0;g<256;g++){const p=g/256,x=(h*256+g)*4,M=Qi(p,f,2,64,709),v=Qi(p,f,4,128,823),C=Ni(p,f,3,4,2,919),b=Ge(.28+m*.16+M*.34+v*.22),E=Ge(.2+(1-M)*.14+_*.05+C*.09),R=b*255|0,y=E*255|0;o[x]=R,o[x+1]=R,o[x+2]=R,o[x+3]=255,c[x]=y,c[x+1]=y,c[x+2]=y,c[x+3]=255}}return i.putImageData(s,0,0),n.putImageData(a,0,0),{bumpMap:ki(t,!1),roughnessMap:ki(e,!1)}}function Dm(){const t=$e(128,128),e=t.getContext("2d"),i=128*.5;e.clearRect(0,0,128,128);const n=e.createRadialGradient(i,i,128*.04,i,i,128*.48);return n.addColorStop(0,"rgba(20, 42, 78, 0.58)"),n.addColorStop(.32,"rgba(28, 54, 94, 0.40)"),n.addColorStop(.62,"rgba(42, 74, 118, 0.16)"),n.addColorStop(.84,"rgba(54, 88, 134, 0.04)"),n.addColorStop(1,"rgba(54, 88, 134, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128),Ba(t)}function Im(){const t=$e(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const i=[{x:32,y:32,r:22,a:.72},{x:23,y:30,r:15,a:.52},{x:41,y:33,r:16,a:.54},{x:30,y:22,r:14,a:.46},{x:35,y:41,r:13,a:.4},{x:25,y:40,r:11,a:.32},{x:42,y:24,r:11,a:.3}];for(let n=0;n<i.length;n++){const s=i[n],a=e.createRadialGradient(s.x,s.y,s.r*.08,s.x,s.y,s.r);a.addColorStop(0,`rgba(255, 255, 255, ${s.a})`),a.addColorStop(.45,`rgba(236, 248, 255, ${(s.a*.62).toFixed(3)})`),a.addColorStop(.8,`rgba(205, 234, 255, ${(s.a*.16).toFixed(3)})`),a.addColorStop(1,"rgba(205, 234, 255, 0.0)"),e.fillStyle=a,e.beginPath(),e.arc(s.x,s.y,s.r,0,Math.PI*2),e.fill()}return Ba(t)}function Nm(){const t=$e(64,64),e=t.getContext("2d"),i=64*.5;e.clearRect(0,0,64,64);const n=e.createRadialGradient(i,i,0,i,i,30);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.16,"rgba(255, 248, 214, 0.92)"),n.addColorStop(.42,"rgba(255, 200, 110, 0.34)"),n.addColorStop(.75,"rgba(255, 140, 48, 0.08)"),n.addColorStop(1,"rgba(255, 120, 32, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.save(),e.translate(i,i);for(let a=0;a<4;a++){e.save(),e.rotate(a*Math.PI/2);const o=e.createLinearGradient(0,0,29,0);o.addColorStop(0,"rgba(255, 255, 255, 0.95)"),o.addColorStop(.45,"rgba(255, 232, 168, 0.48)"),o.addColorStop(1,"rgba(255, 200, 120, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-2.1),e.lineTo(29,0),e.lineTo(0,2.1),e.closePath(),e.fill(),e.restore()}for(let a=0;a<4;a++){e.save(),e.rotate(Math.PI/4+a*Math.PI/2);const o=e.createLinearGradient(0,0,16,0);o.addColorStop(0,"rgba(255, 255, 255, 0.65)"),o.addColorStop(1,"rgba(255, 225, 160, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-1.2),e.lineTo(16,0),e.lineTo(0,1.2),e.closePath(),e.fill(),e.restore()}e.restore();const s=e.createRadialGradient(i,i,0,i,i,5.5);return s.addColorStop(0,"rgba(255, 255, 255, 1.0)"),s.addColorStop(.65,"rgba(255, 252, 238, 0.85)"),s.addColorStop(1,"rgba(255, 240, 190, 0.0)"),e.fillStyle=s,e.beginPath(),e.arc(i,i,5.5,0,Math.PI*2),e.fill(),Ba(t)}function Um(r,{top:t=1461388,mid:e=8045035,horizon:i=16769474,sun:n=16773596}={}){const s=new xa(r),a=new Yl,o=new qs(12,24,16),c=new pt(t),l=new pt(e),u=new pt(i),d=new pt(n),h=u.clone().lerp(l,.55).multiplyScalar(.72),f=new ve({side:Ae,depthWrite:!1,uniforms:{uTop:{value:c},uMid:{value:l},uHorizon:{value:u},uGround:{value:h},uSun:{value:d},uSunDir:{value:new N(.42,.56,-.71).normalize()}},vertexShader:`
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
    `}),m=new it(o,f);a.add(m);const _=s.fromScene(a,.04);return a.remove(m),o.dispose(),f.dispose(),s.dispose(),_.texture}const km=`
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,bi=`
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
`,Om=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,Fm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,zm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,Bm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,Gm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,Hm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,Vm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,Wm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,Xm=`
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  ${bi}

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
`,sl=[Om,Fm,zm,Bm,Gm,Hm,Vm,Wm,Xm];function hi(r=0){const t=Number.isInteger(r)&&r>=0&&r<sl.length?r:0;return new ve({uniforms:{uTime:{value:0}},vertexShader:km,fragmentShader:sl[t],side:Ce,depthWrite:!0})}class Ym{constructor(t){this.scene=t,this.map=pe.glacier,this.chunkProvider=null,this.chunks=new Map,this.peakGroups=new Map,this.chunkLength=ne.CHUNK_LENGTH,this.width=ne.CANYON_HALF_WIDTH*2+120,this.segX=48,this.segZ=34,this.graphicsMode="enhanced",this.runSeed=0,this.classicTerrainMat=new Ut({vertexColors:!0,roughness:.72,metalness:.05,flatShading:!0}),this.classicPeakMat=new Ut({vertexColors:!0,roughness:.85,metalness:.04,flatShading:!0}),this.snowMaps=Rm(),this.enhancedTerrainMat=new Ut({vertexColors:!0,roughness:.62,metalness:.08,flatShading:!1,bumpMap:this.snowMaps.bumpMap,bumpScale:.28,roughnessMap:this.snowMaps.roughnessMap}),this._applySnowSparkleShader(this.enhancedTerrainMat),this.enhancedPeakMat=new Ut({vertexColors:!0,roughness:.78,metalness:.05,flatShading:!0}),this.terrainMat=this.enhancedTerrainMat,this.peakMat=this.enhancedPeakMat}_applySnowSparkleShader(t){t.customProgramCacheKey=()=>"alpine-terrain-sparkle-v1",t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
}`)}}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,this.terrainMat=e==="enhanced"?this.enhancedTerrainMat:this.classicTerrainMat,this.peakMat=e==="enhanced"?this.enhancedPeakMat:this.classicPeakMat;for(const i of this.chunks.values())i.material=this.terrainMat;for(const i of this.peakGroups.values())i.traverse(n=>{n.isMesh&&(n.material=this.peakMat)})}setMap(t){this.map=t||pe.glacier,this.reset()}setChunkProvider(t){this.chunkProvider=t}setSeed(t){const e=Number.isFinite(t)?t:0;e!==this.runSeed&&(this.runSeed=e,this.reset())}_sp(){return(this.runSeed%1e3+1e3)%1e3*.137}getValleyCenterX(t){const e=this.map.valleyAmp1??24,i=this.map.valleyAmp2??16,n=this._sp(),s=t+Math.sin(t*.0021+n*1.7)*55;let a=Math.sin(s*.0042+n)*e*.62+Math.sin(s*.0017+1.3+n*.7)*i*.9+Math.sin(s*.0095+n*2.3)*7;const o=1-Math.exp(-Math.pow(t/70,2));return a*=o,Math.max(-48,Math.min(48,a))}getValleySlopeX(t){return this.getValleyCenterX(t+.5)-this.getValleyCenterX(t-.5)}_chunkSculpt(t,e,i,n){const s=i.downhillThemeIdx;if(s==null||i.kind==="surf")return null;const a=i.zStart-e,o=e-i.zEnd,c=Math.max(0,Math.min(1,Math.min(a,o)/28)),l=c*c*(3-2*c);if(l<=0)return null;const u=Math.abs(t),d=(_,g,p)=>{const x=Math.max(0,Math.min(1,(p-_)/(g-_)));return x*x*(3-2*x)},h=ne.CANYON_HALF_WIDTH;let f=0,m=1;if(s===1||s===6)m=1-.7*d(16,6,u),f=d(14,26,u)*2.4*d(h,22,u);else if(s===5){const _=Math.min(1.3,u/22);f=(_*_*5.5-3.2)*d(h*.95,8,u)-.4*Math.cos(e*.02),m=.35}else s===7?(f=Math.sin(e*.19)*Math.sin(t*.23+Math.sin(e*.05)*1.6)*1.5*d(h,10,u),m=.5):s===4||s===10?(f=d(18,h-4,u)*5.5,m=.6):s===3||s===8?(f=-d(h*.9,0,u)*3.2,m=.7):(f=Math.sin(e*.031+t*.03)*1.3+Math.sin(t*.06-e*.017)*.7,m=1.25);return{add:f*l,rollMul:1+(m-1)*l}}getHeight(t,e){const i=this.map.slopeGrade??ne.SLOPE_GRADE,n=e*i,s=this.getValleyCenterX(e),a=t-s,o=Math.abs(a),c=this.map.rollerScale??1,l=this._sp(),u=a+Math.sin(e*.011+l)*6+Math.sin(a*.03+e*.006)*3,d=e+Math.cos(a*.021+l*1.3)*9+Math.sin(e*.008+a*.012)*5,h=(Math.sin(d*.018+u*.014)*1.05+Math.cos(u*.05+d*.012)*.8+Math.sin(u*.1-d*.025)*.28)*c,f=a/ne.CANYON_HALF_WIDTH,m=f*f*7.5;let _=0;const g=ne.CANYON_HALF_WIDTH-10+Math.sin(e*.013+l*.9)*4+Math.sin(e*.037+l)*1.8;if(o>g){const b=o-g;_=Math.pow(b,1.52)*.42+Math.sin(e*.045+t*.08)*Math.min(b*.15,4.5)}const p=Math.exp(-Math.pow(e/30,2));let x=h*(1-p*.75),M=0,v=null;if(this.map.mode==="staged"&&this.chunkProvider&&e<-20&&(v=this.chunkProvider(e),v&&v.kind!=="surf")){const b=this._chunkSculpt(a,e,v,h);b&&(M=b.add,x*=b.rollMul)}let C=0;if(v&&v.kind==="surf"){const b=v.zStart-e,E=e-v.zEnd;if(b>2&&E>6){const R=Math.min(1,(b-2)/12),y=Math.min(1,(E-6)/16),S=Math.min(R,y),w=S*S*(3-2*S),P=Math.max(0,1-Math.pow(a/(ne.CANYON_HALF_WIDTH*1.15),4));C=-72*w*P}}return n+x+m+_+C+M}getNormal(t,e,i=new N){const s=this.getHeight(t-.65,e),a=this.getHeight(t+.65,e),o=this.getHeight(t,e-.65),c=this.getHeight(t,e+.65);return i.set(s-a,2*.65,o-c).normalize(),i}update(t){const e=Math.floor(-t/this.chunkLength),i=e-ne.CHUNKS_BEHIND,n=e+ne.CHUNKS_AHEAD;for(const[s,a]of this.chunks.entries())if(s<i||s>n){this.scene.remove(a),a.geometry.dispose(),this.chunks.delete(s);const o=this.peakGroups.get(s);o&&(this.scene.remove(o),o.traverse(c=>{c.geometry&&c.geometry.dispose()}),this.peakGroups.delete(s))}for(let s=i;s<=n;s++)this.chunks.has(s)||this._createChunk(s)}_createChunk(t){const e=-t*this.chunkLength,i=e-this.chunkLength,n=(e+i)*.5,s=this.getValleyCenterX(n),a=new ae,o=this.segX+1,c=this.segZ+1,l=o*c,u=new Float32Array(l*3),d=new Float32Array(l*3),h=new Float32Array(l*2),f=this.map.terrainColors,m=new pt(f.bright),_=new pt(f.shadow),g=new pt(f.track),p=new pt(f.rock),x=new pt(2045524),M=new pt(1641267),v=new pt(7018508),C=new pt(604985),b=[x,M,v,C,new pt(2771576),new pt(3811950),new pt(855859),new pt(7227920),new pt(1380423)],E=new pt;let R=0;for(let P=0;P<c;P++){const L=P/this.segZ,I=e-L*this.chunkLength,k=this.getValleyCenterX(I),B=this.map.slopeGrade??ne.SLOPE_GRADE;for(let W=0;W<o;W++){const tt=(W/this.segX-.5)*this.width,ot=k+tt,Z=this.getHeight(ot,I);u[R*3]=ot,u[R*3+1]=Z,u[R*3+2]=I,h[R*2]=tt/22,h[R*2+1]=I/22;const St=Math.abs(tt),It=Math.sin(ot*.17+I*.19)*.5+.5,et=I*B-Z;if(this.map.mode==="staged"&&et>10){const dt=this.chunkProvider?this.chunkProvider(I):null,ct=dt&&dt.surfThemeIdx!==void 0?dt.surfThemeIdx:0,Lt=b[Math.max(0,Math.min(8,ct|0))],Nt=Math.min(1,(et-10)/36);E.copy(p).lerp(Lt,Nt)}else if(St>ne.CANYON_HALF_WIDTH+6){const dt=Math.min(1,(St-(ne.CANYON_HALF_WIDTH+6))/24);E.copy(_).lerp(p,dt*(.55+It*.35))}else St<14?E.copy(m).lerp(g,.2+It*.14):E.copy(m).lerp(_,It*.38);d[R*3]=E.r,d[R*3+1]=E.g,d[R*3+2]=E.b,R++}}const y=[];for(let P=0;P<this.segZ;P++)for(let L=0;L<this.segX;L++){const I=P*o+L,k=I+1,B=(P+1)*o+L,W=B+1;y.push(I,k,B),y.push(k,W,B)}a.setAttribute("position",new ge(u,3)),a.setAttribute("color",new ge(d,3)),a.setAttribute("uv",new ge(h,2)),a.setIndex(y),a.computeVertexNormals();const S=new it(a,this.terrainMat);S.receiveShadow=!0,this.scene.add(S),this.chunks.set(t,S);const w=this._createFlankPeaks(t,n,s);this.scene.add(w),this.peakGroups.set(t,w)}_createFlankPeaks(t,e){const i=new te,n=Math.abs(t*73856093+19349663),s=this.map.slopeGrade??ne.SLOPE_GRADE,a=this.map.terrainColors,o=c=>{const l=Math.sin(n+c*127.1)*43758.5453;return l-Math.floor(l)};for(let c=-1;c<=1;c+=2)for(let l=0;l<2;l++){const u=e+(o(c*10+l*3)-.5)*this.chunkLength,d=ne.CANYON_HALF_WIDTH+95+o(c*20+l*7)*90,h=this.getValleyCenterX(u)+c*d,f=u*s-15,m=58+o(c*30+l*5)*48,_=115+o(c*40+l*11)*110,g=new Di(m,_,6,3),p=g.attributes.position,x=new Float32Array(p.count*3),M=new pt(a.peakSnow),v=new pt(a.peakTint),C=new pt(a.rock),b=new pt;for(let R=0;R<p.count;R++){const y=p.getX(R),S=p.getY(R),w=p.getZ(R),P=(S+_*.5)/_;if(P<.96&&P>.05){const L=Math.sin(y*.13+w*.17+l)*.12*m*(1-P);p.setX(R,y+L),p.setZ(R,w-L*.7)}P>.58?b.copy(M).lerp(v,(P-.58)*.75):b.copy(C).lerp(M,Math.max(0,(P-.32)/.26)),x[R*3]=b.r,x[R*3+1]=b.g,x[R*3+2]=b.b}g.setAttribute("color",new ge(x,3)),g.computeVertexNormals();const E=new it(g,this.peakMat);E.position.set(h,f+_*.42,u),E.rotation.y=o(c*50+l)*Math.PI,i.add(E)}return i}reset(){for(const t of this.chunks.values())this.scene.remove(t),t.geometry.dispose();this.chunks.clear();for(const t of this.peakGroups.values())this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose()});this.peakGroups.clear()}}const Ls=["gold","cyan","magenta","mint"];function vn(r,t,e,i,n,s=0){const a=r.rand(901+s)*Math.PI*2,o=r.rand(947+s)*Math.PI*2;return c=>t*Math.sin(c/i+a)+e*Math.sin(c/n+o)}function Wi(r,t,e,{step:i,gateHalf:n,swingBase:s,swingVar:a,offset:o=0,gates:c=!0,flip:l=!1,sway:u=null,offsetFn:d=null}){const{zStart:h}=t,{rand:f,playLen:m,safeStart:_}=e;let g=l?-e.curSide:e.curSide;const p=[];for(let x=_;x<=m-22;x+=i){const M=h-x,v=r.terrain.getValleyCenterX(M),C=u?u(x):0,b=d?d(x):o,E=v+b+C+g*(s+f(x+o)*a);p.push({x:E,z:M,halfWidth:n}),c&&r._addSlalomGate(E,M,g>0,n),g*=-1}return p}function ui(r,t){return-r.terrain.getValleySlopeX(t-12)*.72}function qm(){const r=[];return{list:r,free(t,e,i,n,s=0,a=0){for(const o of r)if(t+s>o.endZ&&e-s<o.startZ&&Math.abs(i-o.x)<n+o.halfW+a)return!1;return!0},add(t,e,i,n){r.push({startZ:t,endZ:e,x:i,halfW:n})}}}function Zm(r,t,e,i={}){const{length:n=20,halfWidth:s=7,peakHeight:a=5.6,rot:o=0,rings:c=1,ringY:l=9.6}=i;r._addRamp({type:"kicker",x:t,z:e,length:n,halfWidth:s,peakHeight:a,elevOffset:-.3,rotY:o,lipLift:0});const u=e-n-6;for(let d=0;d<c;d++){const h=u-d*7;r._addRing(t,r.terrain.getHeight(t,h)+l+d*3.4,h)}}function Km(r,t){return r+6+Math.max(0,t-1)*7+4}function xn(r,t,e,i,n,s=95){const a=n.length||20,o=n.rings||1,c=n.halfWidth||7,l=i-Km(a,o);return t.free(i,l,e,c,s)?(Zm(r,e,i,n),t.add(i,l,e,c),!0):!1}function Ir(r,t,e,i,n=95){const s=e.z-e.length;return t.free(e.z,s,e.x,i,n)?(r._addRail(e),t.add(e.z,s,e.x,i),!0):!1}function rl(r,t,e,i,n,s,a,o=130){const{zStart:c}=t,{rand:l,playLen:u,trailCorridors:d}=e;for(let h=0;h<n;h++){let f=Math.round(Math.max(90,Math.min(u-200,u*s[h%s.length])));const m=(h+(l(71)>.5?1:0))%2===0?1:-1,_=[18,24,30][Math.floor(l(f+9)*3)],g=r._sampleTrailX(i,c-f)+m*30;let p=!1;for(let M=0;M<8;M++){const v=c-f;if(a.free(v+40,v-_-70,g,12,o*.4)){p=!0;break}if(f+=45,f>u-160)break}if(!p)continue;const x=c-f;a.add(x+40,x-_-70,g,12),r._addForestSideRailPath(i,x,m,{type:"log",shape:l(f+5)>.5?"c_rail":"straight",curveDir:l(f+19)>.5?1:-1,length:_,height:1.05},d)}}function Mn(r,t,e,i){r._scatterTerrainStage(t.zStart-(t.index===0?30:14),e.zPlayEnd,e.trailCorridors,{mode:i,stageIdx:t.stageIdx,diff:t.diff})}function $m(r,t,e){const i=r.slice();for(let n=i.length-1;n>0;n--){const s=Math.floor(t(e+n*13.7)*(n+1));[i[n],i[s]]=[i[s],i[n]]}return i}function Jm(r,t,e){const{zStart:i,stageIdx:n,diff:s,downhillThemeIdx:a}=t,{rand:o,playLen:c,trailCorridors:l}=e,u=r.terrain,d=qm();switch(a){case 5:{const h=vn(e,16,7,150,62,5),f=Wi(r,t,e,{step:90,gateHalf:8.5,swingBase:5,swingVar:6,sway:h});r._addTrailRibbon(f),l.push(f);let m=0,_=o(55)>.5?1:-1;for(let g=90;g<=c-90;g+=125+Math.floor(o(g+3)*20)){const p=i-g,x=u.getValleyCenterX(p),M=m%4;if(M===0||M===2){_*=-1;const v=40+Math.floor(o(g+7)*14),C=x+_*30,b=p-v;d.free(p,b,C,9,95)&&(r._addRamp({type:_<0?"left_ramp":"right_ramp",x:C,z:p,length:v,halfWidth:9,peakHeight:7+o(g+11)*2.5,elevOffset:-.3,rotY:ui(r,p),lipLift:0}),d.add(p,b,C,9))}else if(M===1){const v=r._sampleTrailX(f,p),C=o(g+17);xn(r,d,v,p,{length:Math.round(20+C*8),halfWidth:7+C*2,peakHeight:+(5.8+C*2.2).toFixed(1),rot:ui(r,p),rings:1,ringY:10.5})}else{const v=-_;Ir(r,d,{type:"steel",shape:(m>>2)%2?"rainbow":"box",colorVariant:Ls[(m+n)%4],curveDir:v,x:x+v*36,z:p,length:30,height:1.2+(o(g+5)>.6?.5:0),rotY:ui(r,p)},4)}m++}return Mn(r,t,e,"powder_bowl"),!0}case 6:{const h=vn(e,14,6,140,58,6),f=Wi(r,t,e,{step:85,gateHalf:8,swingBase:4,swingVar:5,sway:h});r._addTrailRibbon(f),l.push(f);const m=$m(["s_rail","dfd","battleship","double_barrel","rainbow","c_rail","box","straight"],o,600),_={s_rail:36,dfd:34,battleship:32,double_barrel:30,rainbow:28,c_rail:30,box:22,straight:34};let g=0,p=0;for(let x=85;x<=c-90;x+=120+Math.floor(o(x)*11)){const M=i-x,v=r._sampleTrailX(f,M),C=ui(r,M);if(p%3===2)xn(r,d,v,M,{length:20,halfWidth:7,peakHeight:5.6,rot:C});else{const b=m[g%8],E=Ls[(g+n)%4];if(b==="c_rail"&&g%2===0)d.free(M,M-30,v,11,95)&&(r._addRail({type:"steel",shape:b,colorVariant:E,curveDir:1,x:v-7,z:M,length:30,height:1.25,rotY:C}),r._addRail({type:"steel",shape:b,colorVariant:Ls[(g+1)%4],curveDir:-1,x:v+7,z:M,length:30,height:1.25,rotY:C}),d.add(M,M-30,v,11));else if(b==="double_barrel"){const R=M-28-22;d.free(M,R,v,17,95)&&(r._addRail({type:"steel",shape:b,colorVariant:E,curveDir:1,x:v-11,z:M,length:_[b],height:1.3,rotY:C}),r._addRail({type:"steel",shape:"box",colorVariant:Ls[(g+2)%4],curveDir:1,x:v+11,z:M-28,length:22,height:1.1,rotY:C}),d.add(M,R,v,17))}else Ir(r,d,{type:"steel",shape:b,colorVariant:E,curveDir:o(x+23)>.5?1:-1,x:v,z:M,length:_[b],height:1.25,rotY:C},5);g++}p++}return Mn(r,t,e,"powder_bowl"),!0}case 7:{const h=vn(e,14,8,120,48,7),f=Math.max(6.4,8.4-s*1.6),m=Wi(r,t,e,{step:52,gateHalf:f,swingBase:7,swingVar:9,sway:h});m.forEach((_,g)=>{_.halfWidth=f+Math.sin(g*.7+e.rand(31)*6)*1.2}),r._addTrailRibbon(m),l.push(m);for(let _=170;_<=c-120;_+=220+Math.floor(o(_)*30)){const g=i-_,p=(Math.floor(_/220)%2?1:-1)*(5+o(_+2)*3),x=r._sampleTrailX(m,g)+p;xn(r,d,x,g,{length:18,halfWidth:6,peakHeight:5+o(_+4),rot:ui(r,g),rings:2,ringY:9.4},130)}return rl(r,t,e,m,c>800?2:1,[.3,.7],d,130),Mn(r,t,e,"boulder_field"),!0}case 8:{const h=vn(e,20,6,170,70,8),f=Wi(r,t,e,{step:100,gateHalf:9,swingBase:4,swingVar:6,sway:h});r._addTrailRibbon(f),l.push(f);let m=0;for(let _=130;_<=c-150;_+=170+m%3*14){const g=i-_,p=r._sampleTrailX(f,g),x=Math.min(1,m/4);xn(r,d,p,g,{length:Math.round(22+x*4),halfWidth:7.5+x*1.5,peakHeight:+(6.4+x*1).toFixed(1),rot:ui(r,g),rings:2+(x>.7?1:0),ringY:12},100),m++}return Mn(r,t,e,"powder_bowl"),!0}case 9:{const h=o(913)*Math.PI*2,f=vn(e,10,5,140,60,9),m=v=>Math.sin(Math.max(0,Math.min(1,v/c))*Math.PI),_=v=>-(8+24*m(v))+f(v)*.6+Math.sin(v/95+h)*4,g=v=>8+24*m(v)+f(v)*.6+Math.sin(v/80+h+1.7)*4,p=Wi(r,t,e,{step:46,gateHalf:6.2,swingBase:2.5,swingVar:4,offsetFn:_}),x=Wi(r,t,e,{step:70,gateHalf:8.2,swingBase:2.5,swingVar:5,offsetFn:g,flip:!0,offset:1});r._addTrailRibbon(p),r._addTrailRibbon(x),l.push(p,x);let M=0;for(let v=190;v<=c-120;v+=240){const C=i-v,b=M%2?x:p,E=r._sampleTrailX(b,C);xn(r,d,E,C,{length:19,halfWidth:6,peakHeight:5.2,rot:ui(r,C)},130),M++}return rl(r,t,e,x,c>800?2:1,[.35,.72],d,130),Mn(r,t,e,"dense_timber"),!0}case 10:{const h=vn(e,12,8,110,38,10),f=Math.round(36-s*6),m=Wi(r,t,e,{step:f,gateHalf:Math.max(4.6,6.4-s*1.6),swingBase:6,swingVar:6,sway:h});m.forEach((g,p)=>{p%7===5&&(g.x+=p%2?6:-6)}),r._addTrailRibbon(m),l.push(m),[.33,.7].forEach(g=>{const p=i-Math.round(c*g),x=r._sampleTrailX(m,p);xn(r,d,x,p,{length:20,halfWidth:6.4,peakHeight:5.4,rot:ui(r,p)},100)});let _=0;for(let g=230;g<=c-150;g+=260){const p=i-g,x=_%2?1:-1;Ir(r,d,{type:"steel",shape:_%2?"rainbow":"straight",colorVariant:_%2?"mint":"cyan",curveDir:x,x:u.getValleyCenterX(p)+x*42,z:p,length:28,height:1.2,rotY:ui(r,p)},4,60),_++}return Mn(r,t,e,"chute_slalom"),!0}default:return!1}}function jm(r,t,e){const i=t.surfThemeIdx;if(i<4||i>8)return null;const{diff:n}=t,{rand:s,nomY:a,rampHalfW:o,rampPeakH:c,gapScale:l,sideSpread:u,zStopFilling:d}=e;let{zCur:h,side:f}=e;const m=r.terrain,_=b=>m.getValleyCenterX(b),g=b=>-m.getValleySlopeX(b)*.72,p=h-d,x=(b,E,R)=>r._addRing(b,a(E)+R,E),M=Math.min(35,Math.max(21,l)),v=(b,E,R,y,S,w,P,L,I)=>r._addRamp({type:b,x:E,z:R,length:y,halfWidth:S,peakHeight:w,elevOffset:P,floating:!0,rotY:L,lipLift:I}),C=(b,E,R)=>Math.max(E,Math.min(R,b));if(i===4){const b=Math.round(42+s(40)*20-n*4),E=Math.max(30,Math.min(C(b,42,62),Math.max(30,p))),R=h-E*.5,y=(6+s(41)*6)*f,S=-5.2-s(42)*1.4,w=Math.max(6.4,o-2.4),P=g(R)-f*(.06+s(43)*.06);v("wedge",_(R)+y,h,E,w,w*1.15,S,P,1.3);const L=h-E*.5;x(_(L)+y,L,7.4);const I=h-E-M*.5;x(_(I)+y*.3,I,7.2),h-=E+M,f*=-1}else if(i===5){const b=Math.min(Math.round(72-n*8),Math.max(44,p)),E=h-b*.5,R=Math.sin(s(51)*6.283+b*.1),y=Math.max(8,o-1.2),S=Math.max(y+2.8,u*.65+3)+(R*.5+.5)*3.8,w=g(E),P=f*(.05+s(52)*.05);v("left_ramp",_(E)+S,h,b,y,c,-6,w+P,1.2),v("right_ramp",_(E)-S,h,b,y,c,-6,w+P,1.2);for(const L of[.25,.55,.85]){const I=h-b*L;x(_(I)+Math.sin(L*6+s(53)*6.283)*2,I,8)}h-=b+M,f*=-1}else if(i===6){const b=Math.min(Math.round(66-n*8),Math.max(44,p)),E=h-b*.5,R=g(E),y=Math.max(7.2,o-2),S=Math.min(14,o+1),w=_(E)+f*(u+3);let P=_(E)-f*8.5;const L=Math.max(18,y+S+2);Math.abs(w-P)<L&&(P=w-f*L),v(f>0?"left_ramp":"right_ramp",w,h,b,y,c+1.5,-4.6,R+f*.03,1.4);for(const k of[.35,.7]){const B=h-b*k;x(w-f*2,B,10),x(w+f*1,B-3,10.4)}const I=Math.max(40,b-8);v("wedge",P,h-4,I,S,Math.min(16,S*1.1),-6.6,R,1.1),h-=b+M,f*=-1}else if(i===7){const E=3+Math.floor(s(71)*2.999),R=Math.max(1,Math.floor((p-M)/38)),y=Math.min(E,R),S=.08+s(72)*.06+n*.03;let w=_(h)+f*9,P=h,L=g(P);for(let k=0;k<y;k++){v(f>0?"left_ramp":"right_ramp",w,P,40,o,c,-5.8,L,k===y-1?1.3:.4),(k===1||k===y-1)&&x(w-Math.sin(L)*40*.5-f*Math.cos(L)*4.5,P-Math.cos(L)*40*.5+f*Math.sin(L)*4.5,7.2),w-=Math.sin(L)*38,P-=Math.cos(L)*38;const B=g(P)+C((_(P)-w)*.012,-.35,.35)-f*S*(k+1)*.5;L+=C(B-L,-.2,.2)}const I=P-M*.5;x(w-Math.sin(L)*M*.5,I,7.4),h=Math.min(P-M,h-20),f*=-1}else{const b=Math.min(Math.round(46-n*4),Math.max(38,p)),E=h-b*.5,R=g(E)+f*(.1+s(81)*.1),y=_(E)+f*(5+s(82)*3);v("wedge",y,h,b,o,c,-5.8,R,1.4);const S=n>.5?3:2,w=h-b,P=y-Math.sin(R)*b*.5;for(let L=1;L<=S;L++){const I=L/(S+1),k=w-M*I,B=P-Math.sin(R)*M*I;x(B,k,7.4+Math.sin(I*Math.PI)*1.2-L*.2)}h-=b+M,f*=-1}return{zCur:h,side:f}}class Qm{constructor(t,e){this.scene=t,this.terrain=e,this.map=pe.glacier,this.startPlatform=null,this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.chunkLock=null,this._weatherState="clear",this._weatherHoldLeft=1,this.nextSpawnZ=-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.random()*1e4,this.graphicsMode="enhanced",this._upVec=new N(0,1,0),this._tmpNormal=new N,this._tmpQuat=new tn,this._initMaterials(),this._initSharedGeometries(),this._applyMapMaterials(),this.terrain&&typeof this.terrain.setChunkProvider=="function"&&this.terrain.setChunkProvider(i=>this.getChunkAtZ(i))}setMap(t){this.map=t||pe.glacier,this._applyMapMaterials(),this.reset()}setChunkLock(t){this.chunkLock=t||null}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e;const i=e==="enhanced";this._applyGraphicsModeMaterials(),this._updatePineAltColor();for(let n=0;n<this.decorations.length;n++)this.decorations[n].mesh.traverse(a=>{if(a.userData&&typeof a.userData.abyssThemeIdx=="number"){const o=a.userData.abyssThemeIdx;o===0&&(a.visible=i),a.material=i?this._chasmShaderMats[o]:this._chasmClassicMats[o]}a.userData&&a.userData.isContactShadow&&(a.visible=i)});for(let n=0;n<this.obstacles.length;n++)this.obstacles[n].mesh.traverse(a=>{a.userData&&(a.userData.isContactShadow||a.userData.enhancedOnly)&&(a.visible=i)})}_buildSurfTexture(t){const e=document.createElement("canvas");e.width=256,e.height=512;const i=e.getContext("2d"),n=i.createLinearGradient(0,0,256,0);n.addColorStop(0,t.grad0),n.addColorStop(.5,t.grad1),n.addColorStop(1,t.grad2),i.fillStyle=n,i.fillRect(0,0,256,512),i.strokeStyle=t.chevron,i.lineWidth=6;for(let a=32;a<512;a+=64)i.beginPath(),i.moveTo(28,a+22),i.lineTo(128,a-14),i.lineTo(228,a+22),i.stroke();i.fillStyle=t.rail,i.fillRect(0,0,12,512),i.fillRect(244,0,12,512);const s=new Ys(e);return s.wrapS=Ji,s.wrapT=Ji,s.repeat.set(1,3),s}_initMaterials(){this.surfTex=null,this.surfIceMat=new Ut({roughness:.15,metalness:.2,emissive:new pt(803428),emissiveIntensity:.48}),this.surfEdgeMat=new Ut({color:6484735,emissive:2545919,emissiveIntensity:.9,roughness:.2}),this.surfBaseMat=new Ut({color:6066099,roughness:.65,metalness:.08,flatShading:!0,side:Ce}),this.deckMat=new Ut({color:14479103,roughness:.35,metalness:.15}),this.deckFrameMat=new Ut({color:1979727,roughness:.55,metalness:.35}),this.kickerMat=new Ut({color:15661055,roughness:.55,flatShading:!0,side:Ce}),this.kickerLipMat=new Ut({color:16747563,emissive:16736768,emissiveIntensity:.45,roughness:.35}),this.ringMat=new Ut({color:16764736,emissive:16751872,emissiveIntensity:.85,roughness:.2,metalness:.4}),this.ringHitMat=new Ut({color:5111736,emissive:2293674,emissiveIntensity:1,roughness:.2}),this._basePineHex=1920318,this.trunkMat=new Ut({color:4928550,roughness:.9}),this.pineMat=new Ut({color:1920318,roughness:.82,flatShading:!0}),this.pineMatAlt=new Ut({color:1391921,roughness:.85,flatShading:!0}),this.pineSnowMat=new Ut({color:15661055,roughness:.72,flatShading:!0}),this.rockMat=new Ut({color:6056828,roughness:.88,flatShading:!0}),this.crystalMat=new Ut({color:16732120,emissive:8132008,emissiveIntensity:.55,roughness:.18,metalness:.35,flatShading:!0}),this.iceCrystalMat=new Ut({color:5636048,emissive:1014376,emissiveIntensity:.48,roughness:.18,metalness:.3,flatShading:!0}),this.cloudMat=new Ut({color:16054783,emissive:9222368,emissiveIntensity:.28,roughness:.9,flatShading:!0,transparent:!0,opacity:.88}),this.neonVoidMat=new Ut({color:2362186,emissive:12066815,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.82}),this.lavaMat=new Ut({color:16729344,emissive:16726784,emissiveIntensity:.92,roughness:.35}),this.auroraVoidMat=new Ut({color:736570,emissive:2025114,emissiveIntensity:.58,roughness:.25,transparent:!0,opacity:.82}),this.trailRibbonMat=new Jn({color:6484735,transparent:!0,opacity:.28,side:Ce,depthWrite:!1}),this.floatingHullMat=new Ut({color:1452866,emissive:863045,emissiveIntensity:.35,roughness:.4,metalness:.45,flatShading:!0,side:Ce}),this.steelRailMat=new Ut({color:16762939,emissive:16747520,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.steelRailCyanMat=new Ut({color:6222591,emissive:1755391,emissiveIntensity:.65,roughness:.22,metalness:.72}),this.steelRailMagentaMat=new Ut({color:16735960,emissive:13115048,emissiveIntensity:.6,roughness:.22,metalness:.72}),this.steelRailMintMat=new Ut({color:5111736,emissive:1489020,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.boxDeckMat=new Ut({color:1846338,roughness:.28,metalness:.35}),this.steelPostMat=new Ut({color:2043458,roughness:.55,metalness:.6}),this.logBarkMat=new Ut({color:7030574,roughness:.88,flatShading:!0}),this._rockMaps=Cm(),this._barkMaps=Pm(),this._metalMaps=Lm(),this.contactShadowTex=Dm(),this.contactShadowMat=new Jn({map:this.contactShadowTex,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.cloudShaderMat=hi(0),this.neonShaderMat=hi(1),this.lavaShaderMat=hi(2),this.auroraShaderMat=hi(3),this.skyBridgeShaderMat=hi(4),this.crystalCanyonShaderMat=hi(5),this.stormAbyssShaderMat=hi(6),this.goldenSpiralShaderMat=hi(7),this.zeroGRingsShaderMat=hi(8),this._chasmShaderMats=[this.cloudShaderMat,this.neonShaderMat,this.lavaShaderMat,this.auroraShaderMat,this.skyBridgeShaderMat,this.crystalCanyonShaderMat,this.stormAbyssShaderMat,this.goldenSpiralShaderMat,this.zeroGRingsShaderMat],this._chasmClassicMats=[this.cloudMat,this.neonVoidMat,this.lavaMat,this.auroraVoidMat,this.cloudMat,this.neonVoidMat,this.auroraVoidMat,this.lavaMat,this.neonVoidMat],this._enhancedMatConfigs=[{mat:this.steelRailMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailCyanMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMagentaMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMintMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelPostMat,maps:this._metalMaps,classic:{roughness:.55,metalness:.6},enhanced:{roughness:1,metalness:.7,bumpScale:.06}},{mat:this.boxDeckMat,maps:this._metalMaps,classic:{roughness:.28,metalness:.35},enhanced:{roughness:.95,metalness:.45,bumpScale:.06}},{mat:this.logBarkMat,maps:this._barkMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.trunkMat,maps:this._barkMaps,classic:{roughness:.9,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.rockMat,maps:this._rockMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.18}}],this._applyGraphicsModeMaterials()}_applyGraphicsModeMaterials(){const t=this.graphicsMode==="enhanced";for(const e of this._enhancedMatConfigs){const i=e.mat;t?(i.bumpMap=e.maps.bumpMap,i.roughnessMap=e.maps.roughnessMap,i.bumpScale=e.enhanced.bumpScale,i.roughness=e.enhanced.roughness,i.metalness=e.enhanced.metalness):(i.bumpMap=null,i.roughnessMap=null,i.bumpScale=0,i.roughness=e.classic.roughness,i.metalness=e.classic.metalness),i.needsUpdate=!0}}_updatePineAltColor(){this.pineMatAlt.color.setHex(this._basePineHex),this.graphicsMode==="enhanced"&&this.pineMatAlt.color.multiplyScalar(.8)}_applyMapMaterials(){const t=this.map.rampColors;this.surfTex&&this.surfTex.dispose(),this.surfTex=this._buildSurfTexture(t),this.surfIceMat.map=this.surfTex,this.surfIceMat.emissive.setHex(t.emissive),this.surfIceMat.needsUpdate=!0,this.surfEdgeMat.color.setHex(t.edge),this.surfEdgeMat.emissive.setHex(t.edgeEmissive),this.surfBaseMat.color.setHex(t.base),this.ringMat.color.setHex(this.map.ringColor),this.ringMat.emissive.setHex(this.map.ringEmissive),this.kickerMat.color.setHex(this.map.terrainColors.bright),this.deckMat.color.setHex(this.map.terrainColors.bright),this.rockMat.color.setHex(this.map.terrainColors.rock),this.pineSnowMat.color.setHex(this.map.terrainColors.bright),this.map.obstacleTheme==="canyon"?(this._basePineHex=3820078,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16765286),this.kickerLipMat.emissive.setHex(16746496)):this.map.obstacleTheme==="arctic"?(this._basePineHex=1262154,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(5111736),this.kickerLipMat.emissive.setHex(1489020)):this.map.obstacleTheme==="crystal"?(this._basePineHex=2955860,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16732120),this.kickerLipMat.emissive.setHex(13115048)):(this._basePineHex=1920318,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16747563),this.kickerLipMat.emissive.setHex(16736768)),this._updatePineAltColor()}_initSharedGeometries(){this.ringGeo=new Oa(4.6,.32,10,28),this.trunkGeo=new pi(.32,.62,5.4,6),this.cone0Geo=new Di(3.05,3.7,8),this.cone1Geo=new Di(2.6,4.4,7),this.cone2Geo=new Di(2.05,3.8,7),this.cone3Geo=new Di(1.35,3,7),this.rockGeo=new Pn(1,0),this.spireGeo=new Di(1.4,9.5,5),this.cloudGeo=new Pn(1,1),this.shadowDiscGeo=new Nn(1,1),this.shadowDiscGeo.rotateX(-Math.PI/2)}reset(){this.startPlatform&&(this.scene.remove(this.startPlatform.mesh),this.startPlatform.mesh.traverse(e=>{e.geometry&&!this._isSharedGeo(e.geometry)&&e.geometry.dispose()}),this.startPlatform=null);for(const e of this.ramps)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rails)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rings)this.scene.remove(e.mesh);for(const e of this.obstacles)this.scene.remove(e.mesh);for(const e of this.decorations)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.nextSpawnZ=this.map.mode==="staged"?0:-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.floor(Math.random()*1e5),this.terrain&&typeof this.terrain.setSeed=="function"&&this.terrain.setSeed(this.runSeed);const t=Math.abs(Math.sin(this.runSeed*.37));if(this._weatherState=t>.55?"light":"clear",this._weatherHoldLeft=1,this.map.mode==="staged")if(this.chunkLock&&this.chunkLock.kind==="surf"){this.nextTimelineZ=-48,this._ensureTimelineToZ(-3400);const e=this.terrain.getValleyCenterX(-34);this._addRamp({type:"kicker",x:e,z:-20,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:-this.terrain.getValleySlopeX(-34)*.72,lipLift:0}),this._addStagePortal(this.terrain.getValleyCenterX(-48),-48,"surf")}else this._ensureTimelineToZ(-3400),this._addStagePortal(this.terrain.getValleyCenterX(-6),-6,"downhill");else this._buildStartPlatform()}_isSharedGeo(t){return t===this.ringGeo||t===this.trunkGeo||t===this.cone0Geo||t===this.cone1Geo||t===this.cone2Geo||t===this.cone3Geo||t===this.rockGeo||t===this.spireGeo||t===this.cloudGeo||t===this.shadowDiscGeo}_buildStartPlatform(){const t=this.terrain.getValleyCenterX(0),e=6,i=-15,n=e-i,s=6.2,o=this.terrain.getHeight(t,0)+10.6,c=-.12,l=b=>o+(e-b)*c,u=new te,d=l((e+i)*.5),h=Math.atan(-c),f=new it(new Vt(s*2,.75,n),this.deckMat);f.position.set(t,d-.375,(e+i)*.5),f.rotation.x=-h,f.receiveShadow=!0,f.castShadow=!0,u.add(f);for(const b of[-1,1]){const E=new it(new Vt(.24,.35,n),this.surfEdgeMat);E.position.set(t+b*(s-.12),d+.16,(e+i)*.5),E.rotation.x=-h,u.add(E)}const m=l(i),_=new it(new Vt(s*2,.25,.5),this.surfEdgeMat);_.position.set(t,m+.04,i+.1),u.add(_);const g=new Vt(.95,24,.95);for(const b of[e-2.5,i+2.5]){const E=l(b);for(const R of[-1,1]){const y=t+R*(s-1),S=new it(g,this.deckFrameMat);S.position.set(y,E-12.2,b),S.castShadow=!0,u.add(S)}}const p=i+1.5,x=l(p),M=new Vt(.42,5.2,.42);for(const b of[-1,1]){const E=new it(M,this.deckFrameMat);E.position.set(t+b*(s-.2),x+2.5,p),u.add(E)}const v=new it(new Vt(s*2,.45,.45),this.surfEdgeMat);v.position.set(t,x+5.1,p),u.add(v),this.scene.add(u);const C=new N(0,1,c).normalize();this.startPlatform={x:t,zStart:e,zEnd:i,halfWidth:s,yStart:o,slope:c,normal:C,evalY:l,mesh:u}}getSpawnPoint(){if(this.map.mode==="staged"){const i=this.terrain.getValleyCenterX(0),n=this.terrain.getHeight(i,0)+.92;return new N(i,n,2)}this.startPlatform||this._buildStartPlatform();const t=this.startPlatform,e=1.5;return new N(t.x,t.evalY(e)+.92,e)}_ensureTimelineToZ(t){if(this.map.mode!=="staged")return;const e=ti.downhill,i=ti.surf,n=["clear","light","medium"];for(;this.nextTimelineZ>t;){const s=this.nextChunkIdx++,a=this.chunkLock?this.chunkLock.kind==="downhill":s%2===0,o=Math.floor(s/2),c=o+1,l=Math.sin(this.runSeed+s*71.3+19.1)*43758.5453,u=l-Math.floor(l),d=Math.sin(this.runSeed+s*113.7+41.9)*43758.5453,h=d-Math.floor(d),f=Math.round(a?630+u*490:490+u*420),m=this.nextTimelineZ,_=m-f;if(this.nextTimelineZ=_,this._weatherHoldLeft<=0){const M=n.indexOf(this._weatherState),v=n.filter((C,b)=>b!==M);this._weatherState=v[h>.5?1:0],this._weatherHoldLeft=u>.45?2:1}this._weatherHoldLeft--;const g=Math.min(1.25,o*.16),p=this.chunkLock&&this.chunkLock.kind==="downhill"?this.chunkLock.themeIdx%e.length:o%e.length,x=this.chunkLock&&this.chunkLock.kind==="surf"?this.chunkLock.themeIdx%i.length:o%i.length;this.chunkTimeline.push({index:s,stageIdx:o,stageNum:c,kind:a?"downhill":"surf",zStart:m,zEnd:_,length:f,diff:g,downhillThemeIdx:p,downhillTheme:e[p].name,surfThemeIdx:x,surfTheme:i[x].name,weather:this._weatherState})}}getChunkAtZ(t){if(this.map.mode!=="staged")return null;if(t>0)return this._ensureTimelineToZ(-2400),this.chunkTimeline[0]&&t<=this.chunkTimeline[0].zStart?this.chunkTimeline[0]:null;if(this._ensureTimelineToZ(t-2200),this.chunkTimeline[0]&&t>this.chunkTimeline[0].zStart)return null;for(let e=0;e<this.chunkTimeline.length;e++){const i=this.chunkTimeline[e];if(t<=i.zStart&&t>i.zEnd)return i}return this.chunkTimeline[this.chunkTimeline.length-1]||null}getWeatherAtZ(t){if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.weather:"light"}const e=Math.floor(Math.max(0,-t)/900)%3;return["clear","light","medium"][e]}getDifficultyAtZ(t){const e=Math.max(0,-t);if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.diff:0}return Math.min(1.25,e/700*.18)}getCurrentStageInfo(t){const e=Math.max(0,-t);if(this.map.mode!=="staged")return{staged:!1,stageNum:Math.floor(e/700)+1,zone:"endless",weather:this.getWeatherAtZ(t),diffPct:Math.round(Math.min(100,this.getDifficultyAtZ(t)/1*100))};const i=this.getChunkAtZ(t);return i?{staged:!0,stageNum:i.stageNum,zone:i.kind,downhillTheme:i.downhillTheme,surfTheme:i.surfTheme,weather:i.weather,diffPct:Math.round(Math.min(100,i.diff/1*100))}:null}getAbyssKillInfo(t){if(this.map.mode!=="staged")return null;const e=this.getChunkAtZ(t.z);if(!e||e.kind!=="surf")return null;const i=e.zStart-t.z,n=t.z-e.zEnd;if(i<=10||n<=16)return null;const s=this.map.slopeGrade??ne.SLOPE_GRADE;return{killY:t.z*s-19.5,reason:["LOST IN THE CLOUDS","FELL INTO THE NEON VOID","FELL INTO THE LAVA RIFT","FELL INTO THE AURORA ABYSS"][e.surfThemeIdx%4]}}checkSlalomGates(t){for(let e=0;e<this.slalomGates.length;e++){const i=this.slalomGates[e];if(i.passed||i.missed||t.z>i.z)continue;const n=[i];for(let a=e+1;a<this.slalomGates.length;a++){const o=this.slalomGates[a];!o.passed&&!o.missed&&Math.abs(o.z-i.z)<4&&n.push(o)}let s=null;for(const a of n)if(Math.abs(t.x-a.x)<=a.halfWidth+1.35){s=a;break}if(s){for(const a of n)a.passed=!0;for(const a of s.meshes)a.material=this.ringHitMat;return{hit:!0,gate:s}}else{for(const a of n)a.missed=!0;return{hit:!1,gate:i}}}return null}checkStageTransition(t){for(const e of this.stagePortals)if(!e.passed&&t<=e.z)return e.passed=!0,e;return null}queryStartPlatform(t,e=.9){const i=this.startPlatform;if(!i||t.z>i.zStart+.5||t.z<i.zEnd-.2||Math.abs(t.x-i.x)>i.halfWidth+.4)return null;const n=i.evalY(t.z),s=t.y-n;return s<=e&&s>=-2.2?{surfY:n,normal:i.normal}:null}update(t,e){const i=t-900;if(this.map.mode==="staged")for(this._ensureTimelineToZ(t-3200);this.nextSpawnChunkIdx<this.chunkTimeline.length&&this.chunkTimeline[this.nextSpawnChunkIdx].zStart>i;){const s=this.chunkTimeline[this.nextSpawnChunkIdx++];s.kind==="downhill"?this._buildDownhillChunk(s):this._buildSurfChunk(s)}else for(;this.nextSpawnZ>i;)this._spawnNextSetpiece();for(const s of this.rings)s.mesh.rotation.z+=e*(s.collected?6.5:1.5),s.collected&&s.mesh.scale.multiplyScalar(1+e*2.8);if(this.graphicsMode==="enhanced"&&this._chasmShaderMats)for(let s=0;s<this._chasmShaderMats.length;s++){const a=this._chasmShaderMats[s];a&&a.uniforms&&a.uniforms.uTime&&(a.uniforms.uTime.value+=e)}const n=t+120;this.ramps=this.ramps.filter(s=>s.endZ>n?(this.scene.remove(s.mesh),s.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rails=this.rails.filter(s=>s.endZ>n?(this.scene.remove(s.mesh),s.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rings=this.rings.filter(s=>s.z>n||s.collected&&s.mesh.scale.x>2.2?(this.scene.remove(s.mesh),!1):!0),this.obstacles=this.obstacles.filter(s=>s.z>n?(this.scene.remove(s.mesh),!1):!0),this.decorations=this.decorations.filter(s=>s.z>n?(this.scene.remove(s.mesh),s.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.stagePortals=this.stagePortals.filter(s=>s.z<=n),this.slalomGates=this.slalomGates.filter(s=>s.z<=n)}_buildDownhillChunk(t){const{zStart:e,zEnd:i,length:n,stageIdx:s,stageNum:a,diff:o,downhillThemeIdx:c}=t,l=v=>{const C=Math.sin(this.runSeed+t.index*131.7+v*47.9)*43758.5453;return C-Math.floor(C)},u=n-34,d=e-u,h=t.index===0?36:22;let f=l(1)>.5?1:-1;const m=[];if(!(c>=5&&Jm(this,t,{rand:l,playLen:u,zPlayEnd:d,safeStart:h,curSide:f,trailCorridors:m})))if(c===0){const v=[],C=Math.round(44-o*10),b=Math.max(4.8,7.6-o*2.2),E=7.5+o*8,R=this._makeSwing(l,3,6+o*5,.012);for(let w=h;w<=u-22;w+=C+Math.round((l(w+61)-.5)*C*.4)){const P=e-w,L=this.terrain.getValleyCenterX(P),I=this._canyonClampX(L+f*(E+l(w)*(7+o*7))+R(w),P);v.push({x:I,z:P,halfWidth:b}),this._addSlalomGate(I,P,f>0,b),f*=-1}this._addTrailRibbon(v),m.push(v);const y=n>=880?3:2,S=[];for(let w=0;w<y;w++){const P=y===2?w===0?.24:.68:w===0?.18:w===1?.48:.78,L=Math.round(Math.max(70,Math.min(u-200,u*P))),I=(w+Math.floor(l(71)*2))%2===0?1:-1,k=[15,22,32],B=k[Math.floor(l(L+5)*k.length)],W=l(L+13)>.5;this._addForestSideRailPath(v,e-L,I,{type:"log",shape:W?"c_rail":"straight",curveDir:l(L+19)>.5?1:-1,length:B,height:1.05},m),S.push({start:L-20,end:L+42+B+55})}for(let w=160;w<=u-110;w+=320){if(S.some(k=>w>=k.start-95&&w<=k.end+95))continue;const P=e-w,L=this._sampleTrailX(v,P),I=-this.terrain.getValleySlopeX(P-10)*.72;this._addRamp({type:"kicker",x:L,z:P,length:19,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.2,elevOffset:-.3,rotY:I,lipLift:0}),this._addRing(L,this.terrain.getHeight(L,P-25)+9.2,P-25)}this._scatterTerrainStage(e-(t.index===0?30:14),d,m,{mode:"dense_timber",stageIdx:s,diff:o})}else if(c===1){const v=[],C=Math.max(5.5,7.8-o*1.6),b=this._makeSwing(l,7,7+o*4,.01);for(let P=h;P<=u-26;P+=76+Math.round((l(P+61)-.5)*26)){const L=e-P,I=this.terrain.getValleyCenterX(L),k=this._canyonClampX(I+f*(6+l(P)*7)+b(P),L);v.push({x:k,z:L,halfWidth:C}),this._addSlalomGate(k,L,f>0,C),f*=-1}this._addTrailRibbon(v),m.push(v);const E=["gold","cyan","magenta","mint"],y=[{shape:"rainbow",minL:24,maxL:32,h:1.15},{shape:"dfd",minL:30,maxL:38,h:1.25},{shape:"c_rail",minL:26,maxL:34,h:1.25},{shape:"s_rail",minL:32,maxL:40,h:1.25},{shape:"battleship",minL:28,maxL:36,h:1.1},{shape:"double_barrel",minL:24,maxL:34,h:1.3},{shape:"box",minL:18,maxL:26,h:1.1},{shape:"straight",minL:18,maxL:40,h:1.3}].map((P,L)=>({spec:P,key:l(L*17+31)})).sort((P,L)=>P.key-L.key).map(P=>P.spec);let S=0,w=0;for(let P=80;P<=u-90;P+=125){const L=e-P,I=this._sampleTrailX(v,L),k=-this.terrain.getValleySlopeX(L-14)*.72,B=S%3;if(B===0){const W=y[w%y.length],H=Math.round(W.minL+l(P+7)*(W.maxL-W.minL)),tt=E[(w+s)%E.length];this._addRail({type:"steel",shape:W.shape,colorVariant:tt,curveDir:l(P+23)>.5?1:-1,x:I,z:L,length:H,height:W.h,rotY:k}),w++}else if(B===1)this._addRamp({type:"kicker",x:I,z:L,length:20,halfWidth:7,peakHeight:5.8,elevOffset:-.3,rotY:k,lipLift:0}),this._addRing(I,this.terrain.getHeight(I,L-27)+10.2,L-27);else{const W=Math.floor(l(P+41)*4),H=E[(S+1)%E.length],tt=E[(S+2)%E.length];if(W===0)this._addRail({type:"steel",shape:"box",colorVariant:H,x:I-5.2,z:L,length:20+Math.round(l(P+3)*6),height:1.05,rotY:k}),this._addRail({type:"steel",shape:"straight",colorVariant:tt,x:I+5.4,z:L-3,length:30+Math.round(l(P+9)*8),height:1.4,rotY:k});else if(W===1){const ot=28+Math.round(l(P+11)*6);this._addRail({type:"steel",shape:"c_rail",curveDir:-1,colorVariant:H,x:I-4.2,z:L,length:ot,height:1.25,rotY:k}),this._addRail({type:"steel",shape:"c_rail",curveDir:1,colorVariant:tt,x:I+4.2,z:L,length:ot,height:1.25,rotY:k})}else W===2?(this._addRail({type:"steel",shape:"double_barrel",colorVariant:H,x:I-5.2,z:L,length:26+Math.round(l(P+15)*6),height:1.25,rotY:k}),this._addRail({type:"steel",shape:"rainbow",colorVariant:tt,x:I+5.2,z:L-2,length:26+Math.round(l(P+17)*6),height:1.15,rotY:k})):(this._addRail({type:"steel",shape:"battleship",colorVariant:H,x:I-5.6,z:L,length:30,height:1.1,rotY:k}),this._addRail({type:"steel",shape:"dfd",colorVariant:tt,x:I+5.6,z:L-3,length:34,height:1.25,rotY:k}))}S++}this._scatterTerrainStage(e-16,d,m,{mode:"powder_bowl",stageIdx:s,diff:o})}else if(c===2){const v=[],C=[],b=Math.round(46-o*8),E=Math.max(4.8,7-o*1.8),R=Math.max(5.2,7.6-o*1.9),y=this._makeSwing(l,11,5+o*4,.009);for(let w=h;w<=u-24;w+=b+Math.round((l(w+61)-.5)*b*.35)){const P=e-w,L=this.terrain.getValleyCenterX(P),k=11+Math.sin((w-h)/Math.max(1,u-24-h)*Math.PI)*(11+o*6),B=y(w),W=this._canyonClampX(L-k+B+(l(w+2)-.5)*4,P),H=this._canyonClampX(L+k+B+(l(w+7)-.5)*4,P);v.push({x:W,z:P,halfWidth:E}),C.push({x:H,z:P,halfWidth:R}),this._addSlalomGate(W,P,!0,E),this._addSlalomGate(H,P,!1,R)}this._addTrailRibbon(v),this._addTrailRibbon(C),m.push(v,C);let S=0;for(let w=140;w<=u-95;w+=185){const P=e-w,L=-this.terrain.getValleySlopeX(P)*.72;if(S%2===0){const I=this._sampleTrailX(v,P);this._addRamp({type:"kicker",x:I,z:P,length:18,halfWidth:Math.max(5.2,6.6-o*1.2),peakHeight:5.4,elevOffset:-.3,rotY:L,lipLift:0}),this._addRing(I,this.terrain.getHeight(I,P-24)+9.5,P-24)}else{const I=this._sampleTrailX(C,P),k=l(w+29);k>.68?this._addRail({type:"steel",shape:k>.84?"battleship":"rainbow",colorVariant:k>.84?"mint":"magenta",x:I,z:P,length:26+Math.round(l(w+13)*8),height:1.15,rotY:L}):this._addRail({type:"log",shape:k>.34?"c_rail":"straight",curveDir:l(w+19)>.5?1:-1,x:I,z:P,length:16+Math.round(l(w+5)*14),height:1.05,rotY:L})}S++}this._scatterTerrainStage(e-16,d,m,{mode:"boulder_field",stageIdx:s,diff:o})}else if(c===3){const v=[],C=Math.max(5.4,7.8-o*1.9),b=this._makeSwing(l,13,6+o*5,.013);for(let S=h;S<=u-26;S+=48+Math.round((l(S+61)-.5)*18)){const w=e-S,P=this.terrain.getValleyCenterX(w),L=this._canyonClampX(P+f*(7+o*5+l(S)*8)+b(S),w);v.push({x:L,z:w,halfWidth:C}),this._addSlalomGate(L,w,f>0,C),f*=-1}this._addTrailRibbon(v),m.push(v);const E=["box","rainbow","double_barrel","c_rail","s_rail"],R=["cyan","gold","magenta","mint"];let y=0;for(let S=95;S<=u-85;S+=140){const w=e-S,P=this._sampleTrailX(v,w),L=-this.terrain.getValleySlopeX(w)*.72;if(y%3===2){const I=E[Math.floor(l(S+31)*E.length)],k=R[y%R.length];this._addRail({type:"steel",shape:I,colorVariant:k,curveDir:l(S+17)>.5?1:-1,x:P,z:w,length:20+Math.round(l(S+7)*16),height:I==="box"?1.05:1.25,rotY:L})}else this._addRamp({type:"kicker",x:P,z:w,length:20,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.8,elevOffset:-.3,rotY:L,lipLift:0}),this._addRing(P,this.terrain.getHeight(P,w-26)+10.2,w-26);y++}this._scatterTerrainStage(e-16,d,m,{mode:"powder_bowl",stageIdx:s,diff:o})}else{const v=[],C=Math.max(24,Math.round(32-o*6)),b=Math.max(4.6,6.4-o*1.5),E=this._makeSwing(l,17,5+o*4,.016);for(let y=h;y<=u-22;y+=C+Math.round((l(y+61)-.5)*10)){const S=e-y,w=this.terrain.getValleyCenterX(S),P=this._canyonClampX(w+f*(6+o*5+l(y)*7)+E(y),S);v.push({x:P,z:S,halfWidth:b}),this._addSlalomGate(P,S,f>0,b),f*=-1}this._addTrailRibbon(v),m.push(v);const R=n>=840?2:1;for(let y=0;y<R;y++){const S=R===1?.45:y===0?.28:.68,w=Math.round(Math.max(70,Math.min(u-200,u*S))),P=(y+Math.floor(l(89)*2))%2===0?1:-1;this._addForestSideRailPath(v,e-w,P,{type:"log",shape:l(w+11)>.5?"c_rail":"straight",curveDir:l(w+23)>.5?1:-1,length:16+Math.round(l(w+5)*12),height:1},m)}this._scatterTerrainStage(e-16,d,m,{mode:"chute_slalom",stageIdx:s,diff:o})}const _=i+28,g=this.terrain.getValleyCenterX(_-14),p=-this.terrain.getValleySlopeX(_-14)*.72;this._addRamp({type:"kicker",x:g,z:_,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:p,lipLift:0});const x=this.chunkTimeline[t.index+1],M=i;this._addStagePortal(this.terrain.getValleyCenterX(M),M,"surf"),this.stagePortals.push({z:M,stageNum:a,zone:"surf",surfTheme:x?x.surfTheme:"CLOUD CHASM",passed:!1})}_buildSurfChunk(t){const{zStart:e,zEnd:i,stageNum:n,diff:s,surfThemeIdx:a}=t,o=L=>{const I=Math.sin(this.runSeed+t.index*97.3+L*37.1)*43758.5453;return I-Math.floor(I)},c=this.map.slopeGrade??ne.SLOPE_GRADE,l=L=>L*c,u=e-4,d=this.terrain.getValleyCenterX(u);this._addRing(d,l(u)+9.2,u),this._addAbyssBackdrop(e-3,i+6,a,c);const h=Math.max(9.2,13.8-s*3.4),f=h*1.18,m=21+s*11,_=9.5+s*6.5,g=this.ramps.length;let p=e-11,x=o(17)>.5?1:-1;const M=Math.round(76-s*10),v=this.terrain.getValleyCenterX(p-M*.4)+x*4.5;this._addRamp({type:"wedge",x:v,z:p,length:M,halfWidth:Math.min(14,h+.6),peakHeight:Math.min(16.2,(h+.6)*1.16),elevOffset:-5.4,floating:!0,rotY:-this.terrain.getValleySlopeX(p-M*.5)*.72,lipLift:1.2});const C=p-M-m*.5,b=this.terrain.getValleyCenterX(C)-x*5;this._addRing(b,l(C)+7.2,C),p-=M+m,x*=-1;const E=i+112;let R=0;for(;p>E;){const L=p-E;if(a>=4){const I=jm(this,t,{rand:o,nomY:l,rampHalfW:h,rampPeakH:f,gapScale:m,sideSpread:_,zCur:p,side:x,zStopFilling:E});if(I){p=I.zCur,x=I.side,R++;continue}}if(a===0){const I=Math.min(Math.round(66-s*8),Math.max(44,L)),k=this.terrain.getValleyCenterX(p-I*.5),B=-this.terrain.getValleySlopeX(p-I*.5)*.72;this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*_,z:p,length:I,halfWidth:h,peakHeight:f,elevOffset:-6,floating:!0,rotY:B+x*(.03+s*.04),lipLift:1.15});const W=p-I-m*.5;this._addRing(this.terrain.getValleyCenterX(W),l(W)+7.4,W),p-=I+m,x*=-1}else if(a===1&&L>=120&&R%2===0){let I=this.terrain.getValleyCenterX(p)+x*(11.5+s*4),k=p,B=-this.terrain.getValleySlopeX(k)*.7;const W=46,H=.13+s*.06;for(let ot=0;ot<3;ot++)this._addRamp({type:x>0?"left_ramp":"right_ramp",x:I,z:k,length:W,halfWidth:h,peakHeight:f,elevOffset:-5.8,floating:!0,allowOverlap:!0,rotY:B,lipLift:ot===2?1.3:0}),ot===1&&this._addRing(I-x*5,l(k-W*.5)+7,k-W*.5),I-=Math.sin(B)*(W-2),k-=Math.cos(B)*(W-2),B-=x*H;const tt=k-m*.5;this._addRing(this.terrain.getValleyCenterX(tt),l(tt)+7.4,tt),p=k-m,x*=-1}else if(a===2&&L>=88&&R%2===0){const I=Math.min(92,L),k=this.terrain.getValleyCenterX(p-I*.5),B=-this.terrain.getValleySlopeX(p-I*.5)*.72;this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*(13+s*3),z:p,length:I,halfWidth:h+.4,peakHeight:(h+.4)*1.18,elevOffset:-6.8,floating:!0,rotY:B,lipLift:1.1}),this._addRamp({type:x>0?"left_ramp":"right_ramp",x:k+x*(17+s*3),z:p-6,length:I-12,halfWidth:Math.max(7.6,h-2.2),peakHeight:Math.max(9,(h-2.2)*1.18),elevOffset:1.6,floating:!0,rotY:B,lipLift:1.2});for(const W of[.3,.75]){const H=p-I*W;this._addRing(k+x*12,l(H)+9.2,H)}p-=I+m,x*=-1}else{const I=Math.min(52,Math.max(40,L)),k=Math.max(18,m-3),B=this.terrain.getValleyCenterX(p-I*.5)+x*(10.5+s*5);this._addRamp({type:"wedge",x:B,z:p,length:I,halfWidth:h,peakHeight:f,elevOffset:-5.8,floating:!0,rotY:-this.terrain.getValleySlopeX(p-I*.5)*.72,lipLift:1.15});const W=p-I-k*.5;this._addRing(this.terrain.getValleyCenterX(W),l(W)+7.2,W),p-=I+k,x*=-1}R++}let y=p+m;for(let L=g;L<this.ramps.length;L++){const I=this.ramps[L];I.floating&&I.endZ<y&&(y=I.endZ)}const S=y-16-(i+18);if(S>=24){const L=S>=38?Math.min(68,S):S,I=Math.max(y-16,Math.min(y-28,i+18+L)),k=this.terrain.getValleyCenterX(I-L*.5);this._addRamp({type:"wedge",x:k,z:I,length:L,halfWidth:Math.max(10.4,h+.5),peakHeight:Math.max(12.2,(h+.5)*1.18),elevOffset:-4.8,floating:!0,rotY:-this.terrain.getValleySlopeX(I-L*.5)*.72,lipLift:1.7})}const w=this.chunkTimeline[t.index+1],P=i+4;this._addStagePortal(this.terrain.getValleyCenterX(P),P,"downhill"),this.stagePortals.push({z:P,stageNum:n+1,zone:"downhill",downhillTheme:w?w.downhillTheme:"TIMBERLINE GLADES",passed:!1})}_addRail(t){const{type:e="steel",shape:i="straight",colorVariant:n="gold",x:s,z:a,length:o=24,height:c=1.25,rotY:l=0,curveDir:u=1}=t,d={straight:{label:e==="log"?"TIMBER LOG":"RAIL GRIND",mult:1,width:e==="log"?.56:.34,latCapture:1.4},box:{label:"FUNBOX",mult:.95,width:1.5,latCapture:1.75},rainbow:{label:"RAINBOW RAIL",mult:1.4,width:.36,latCapture:1.45},dfd:{label:"DOWN-FLAT-DOWN",mult:1.5,width:.34,latCapture:1.45},battleship:{label:"BATTLESHIP",mult:1.35,width:.88,latCapture:1.55},c_rail:{label:e==="log"?"CURVED LOG":"C-RAIL",mult:1.45,width:e==="log"?.56:.36,latCapture:1.5},s_rail:{label:"S-RAIL",mult:1.65,width:.36,latCapture:1.55},double_barrel:{label:"DOUBLE BARREL",mult:1.3,width:.84,latCapture:1.55}},h={...d[i]||d.straight};e==="log"&&(h.latCapture=Math.max(h.latCapture,1.95));const f=Math.cos(l),m=Math.sin(l),_=i==="straight"||i==="box"||i==="double_barrel"?10:i==="dfd"||i==="battleship"?24:22,g=this.terrain.getHeight(s,a),p=s-m*o,x=a-f*o,M=this.terrain.getHeight(p,x),v=s-m*(o*.5),C=a-f*(o*.5),b=this.terrain.getHeight(v,C),E=(g+M)*.5,R=Math.max(0,b-E),y=[];let S=1/0,w=-1/0,P=1/0,L=-1/0;for(let ut=0;ut<=_;ut++){const ht=ut/_,at=ht*o;let Mt=0;i==="c_rail"?Mt=u*Math.sin(ht*Math.PI)*(o*.17+1.4):i==="s_rail"&&(Mt=u*Math.sin(ht*Math.PI*2)*(o*.1+1.1));const _t=s+Mt*f-at*m,Et=a-Mt*m-at*f,U=g+(M-g)*ht+R,j=this.terrain.getHeight(_t,Et);let G=c;if(i==="rainbow"){const st=Math.min(3.8,2.2+o*.045);G=c*.9+Math.sin(ht*Math.PI)*st}else if(i==="dfd"){const st=Math.max(0,g-M),rt=.16*st;let Pt=0;ht<.34?Pt=-(ht/.34)*rt:ht<=.66?Pt=(ht-.5)*st:Pt=(1-ht)/.34*rt,G=c+.65+Pt}else if(i==="battleship"){const st=Math.min(3.5,Math.max(2.2,Math.abs(M-g)*.35+.8));let rt=0;ht<.28?rt=ht/.28*st:ht<=.72?rt=st:rt=(1-ht)/.28*st,G=c*.85+rt}else i==="box"&&(G=Math.max(.75,c*.72));const $=Math.max(U+G,j+.62);y.push(new N(_t,$,Et)),_t<S&&(S=_t),_t>w&&(w=_t),Et<P&&(P=Et),Et>L&&(L=Et)}const I=new te,k=new je(y),B=Math.max(14,_*2),W=e==="log"?this.logBarkMat:n==="cyan"?this.steelRailCyanMat:n==="magenta"?this.steelRailMagentaMat:n==="mint"?this.steelRailMintMat:this.steelRailMat;if(e==="log"){const ht=y.map(j=>new N(j.x,j.y-.52,j.z)),at=new je(ht),Mt=new it(new Qe(at,B,.52,8,!1),this.logBarkMat);Mt.castShadow=!0,Mt.receiveShadow=!0,I.add(Mt);const _t=y.map(j=>new N(j.x,j.y-.05,j.z)),Et=new je(_t),U=new it(new Qe(Et,B,.16,5,!1),this.steelRailMat);I.add(U)}else if(i==="box"||i==="battleship"){const ut=h.width*.5,ht=i==="battleship"?.55:.48,at=[],Mt=[],_t=[];for(let j=0;j<y.length;j++){const G=y[j],$=y[Math.max(0,j-1)],st=y[Math.min(y.length-1,j+1)],rt=st.x-$.x,Pt=st.z-$.z,Jt=Math.hypot(rt,Pt)||1,he=-Pt/Jt,Xt=rt/Jt,_e=j/Math.max(1,y.length-1)*(o/4);if(at.push(G.x-he*ut,G.y,G.z-Xt*ut),at.push(G.x+he*ut,G.y,G.z+Xt*ut),at.push(G.x-he*ut,G.y-ht,G.z-Xt*ut),at.push(G.x+he*ut,G.y-ht,G.z+Xt*ut),Mt.push(0,_e,1,_e,0,_e,1,_e),j>0){const fe=(j-1)*4,Le=j*4;_t.push(fe,fe+1,Le,fe+1,Le+1,Le),_t.push(fe+2,fe,Le+2,fe,Le,Le+2),_t.push(fe+1,fe+3,Le+1,fe+3,Le+3,Le+1)}}const Et=new ae;Et.setAttribute("position",new Kt(at,3)),Et.setAttribute("uv",new Kt(Mt,2)),Et.setIndex(_t),Et.computeVertexNormals();const U=new it(Et,this.boxDeckMat);U.castShadow=!0,U.receiveShadow=!0,I.add(U);for(const j of[-1,1]){const G=y.map((st,rt)=>{const Pt=y[Math.max(0,rt-1)],Jt=y[Math.min(y.length-1,rt+1)],he=Jt.x-Pt.x,Xt=Jt.z-Pt.z,_e=Math.hypot(he,Xt)||1,fe=-Xt/_e,Le=he/_e;return new N(st.x+fe*j*ut,st.y-.05,st.z+Le*j*ut)}),$=new je(G);I.add(new it(new Qe($,B,.09,6,!1),W))}}else if(i==="double_barrel")for(const ht of[-1,1]){const at=y.map((Et,U)=>{const j=y[Math.max(0,U-1)],G=y[Math.min(y.length-1,U+1)],$=G.x-j.x,st=G.z-j.z,rt=Math.hypot($,st)||1,Pt=-st/rt,Jt=$/rt;return new N(Et.x+Pt*ht*.34,Et.y-.14,Et.z+Jt*ht*.34)}),Mt=new je(at),_t=new it(new Qe(Mt,B,.14,7,!1),W);_t.castShadow=!0,I.add(_t)}else{const ht=y.map(U=>new N(U.x,U.y-.16,U.z)),at=new je(ht),Mt=new it(new Qe(at,B,.16,7,!1),W);Mt.castShadow=!0,I.add(Mt);const _t=y.map(U=>new N(U.x,U.y-.02,U.z)),Et=new je(_t);I.add(new it(new Qe(Et,B,.06,5,!1),this.deckMat))}if(e!=="log"){const ut=Math.max(3,Math.floor(o/7));for(let ht=0;ht<=ut;ht++){const at=Math.round(ht/ut*(y.length-1)),Mt=y[at],_t=this.terrain.getHeight(Mt.x,Mt.z)-.7,Et=Mt.y-(i==="box"||i==="battleship"?.35:.18),U=Math.max(.5,Et-_t),j=new it(new pi(.08,.11,U,6),this.steelPostMat);j.position.set(Mt.x,_t+U*.5,Mt.z),I.add(j)}}const H=y[0],tt=y[Math.min(1,y.length-1)],ot=tt.x-H.x,Z=tt.z-H.z,St=Math.hypot(ot,Z)||1,It=ot/St,q=Z/St,et=Math.atan2(-It,-q),dt=e==="log",ct=dt?9:4.4,Lt=H.x-It*(ct*.48),Nt=H.z-q*(ct*.48),Ot=this.terrain.getHeight(Lt,Nt),se=H.y-.03,Wt=i==="box"||i==="battleship"?h.width+.5:dt?3.8:1.8,ue=Math.max(dt?.85:.42,(se-Ot)*.72),O=new it(new Vt(Wt,ue,ct),this.kickerMat);if(O.position.set(Lt,(Ot+se)*.5-(dt?.18:.25),Nt),O.rotation.order="YXZ",O.rotation.y=et,O.rotation.x=Math.atan2(Math.max(dt?.65:.28,se-Ot),ct),O.castShadow=dt,O.receiveShadow=!0,I.add(O),dt){const ut=new it(new Vt(Wt+.12,.22,.55),this.kickerLipMat);ut.position.set(H.x,H.y-.06,H.z),ut.rotation.y=et,I.add(ut);const ht=-q,at=It;for(const Mt of[-1,1]){const _t=H.x+ht*Mt*(Wt*.54),Et=H.z+at*Mt*(Wt*.54),U=this.terrain.getHeight(_t,Et),j=new it(new pi(.11,.13,2.5,6),this.steelRailMat);j.position.set(_t,U+1.15,Et),I.add(j);const G=new it(new Vt(.65,.42,.08),this.kickerLipMat);G.position.set(_t-ht*Mt*.3,U+2.15,Et-at*Mt*.3),G.rotation.y=et,I.add(G)}}this.scene.add(I);const ye=[];for(let ut=0;ut<y.length-1;ut++){const ht=y[ut],at=y[ut+1],Mt=new N().subVectors(at,ht),_t=Mt.length()||1,Et=Mt.clone().divideScalar(_t),U=Math.atan2(-Et.x,-Et.z),j=new N(Math.cos(U),0,-Math.sin(U)),G=new N().crossVectors(j,Et).normalize();G.y<0&&G.negate(),ye.push({a:ht,b:at,tangent:Et,normal:G,rotY:U})}const Gt=ye[0],Ht=ye[ye.length-1],Dt=Math.hypot(Gt.tangent.x,Gt.tangent.z)||1,ee=Gt.tangent.x/Dt,Ct=Gt.tangent.z/Dt,D=Math.hypot(Ht.tangent.x,Ht.tangent.z)||1,T=Ht.tangent.x/D,V=Ht.tangent.z/D,J=y[0],Q=y[y.length-1],K=48,bt=18,mt=Math.min(S,Q.x+T*K,J.x-ee*bt)-13,vt=Math.max(w,Q.x+T*K,J.x-ee*bt)+13,qt=Math.min(P,Q.z+V*K,J.z-Ct*bt)-13,nt=Math.max(L,Q.z+V*K,J.z-Ct*bt)+13,xt={type:e,shape:i,label:h.label,pointsMult:h.mult,latCapture:h.latCapture,x:s,z:a,minX:S-2.5,maxX:w+2.5,endZ:P,maxZ:L,clearMinX:mt,clearMaxX:vt,clearMinZ:qt,clearMaxZ:nt,entryPt:J,entryDirX:ee,entryDirZ:Ct,entryRunwayLen:bt,exitPt:Q,exitDirX:T,exitDirZ:V,exitRunwayLen:K,length:o,rotY:l,cosY:f,sinY:m,points:y,segData:ye,curve:k,mesh:I};return this.rails.push(xt),xt}queryRailContact(t,e=null){let i=null,n=1/0;for(let s=0;s<this.rails.length;s++){const a=this.rails[s];if(t.z>a.maxZ+2.5||t.z<a.endZ-2.5||t.x<a.minX||t.x>a.maxX||(t.x-a.exitPt.x)*a.exitDirX+(t.z-a.exitPt.z)*a.exitDirZ>=-.05||(t.x-a.entryPt.x)*a.entryDirX+(t.z-a.entryPt.z)*a.entryDirZ<(a.type==="log"?-1.2:-.45))continue;const l=e===a?a.latCapture+.5:a.latCapture,u=l*l;a.segData.length-1;const d=Math.max(1,a.segData.length);for(let h=0;h<a.segData.length;h++){const f=a.segData[h],m=f.b.x-f.a.x,_=f.b.z-f.a.z,g=m*m+_*_;if(g<1e-6)continue;let p=((t.x-f.a.x)*m+(t.z-f.a.z)*_)/g;p<0?p=0:p>1&&(p=1);const x=f.a.x+m*p,M=f.a.z+_*p,v=t.x-x,C=t.z-M,b=v*v+C*C;if(b>u)continue;const E=f.a.y+(f.b.y-f.a.y)*p,R=t.y-E;R>1.6||R<-.78||b<n&&(n=b,i={rail:a,type:a.type,shape:a.shape,label:a.label,pointsMult:a.pointsMult,progress:Math.max(0,Math.min(1,(h+p)/d)),railTopY:E,centerX:x,centerZ:M,tangent:f.tangent,normal:f.normal,rotY:f.rotY})}}return i}_buildAbyssFloorMesh(t,e,i,n,s,a,o=-1){const l=[],u=[],d=[],h=Math.max(1,t-e),f=h/(s*2);for(let g=0;g<=32;g++){const p=g/32,x=t-p*h,M=this.terrain.getValleyCenterX(x),v=x*i-n;if(l.push(M-s,v,x),l.push(M+s,v,x),u.push(0,p*f),u.push(1,p*f),g>0){const C=(g-1)*2,b=C+1,E=C+2,R=C+3;d.push(C,b,E,b,R,E)}}const m=new ae;m.setAttribute("position",new Kt(l,3)),m.setAttribute("uv",new Kt(u,2)),m.setIndex(d),m.computeVertexNormals();const _=new it(m,a);return o>=0&&(_.userData.abyssThemeIdx=o),_}_addAbyssBackdrop(t,e,i,n){const s=new te,a=t-e,o=this.graphicsMode==="enhanced";if(i===0){const c=this._buildAbyssFloorMesh(t+10,e-10,n,48,88,o?this.cloudShaderMat:this.cloudMat,0);c.visible=o,s.add(c);for(let l=0;l<24;l++){const u=Math.sin(this.runSeed+l*37.1)*43758.5453,d=u-Math.floor(u),h=Math.sin(this.runSeed+l*91.3)*43758.5453,f=h-Math.floor(h),m=t-l/24*a,_=this.terrain.getValleyCenterX(m)+(d-.5)*115,g=m*n-34-f*16,p=new it(this.cloudGeo,this.cloudMat);p.position.set(_,g,m),p.scale.set(16+d*18,5+f*4.5,14+f*16),s.add(p)}}else if(i===1){s.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.neonShaderMat:this.neonVoidMat,1));for(let c=0;c<16;c++){const l=Math.sin(this.runSeed+c*53.7)*43758.5453,u=l-Math.floor(l),d=t-c/16*a,h=c%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+h*(32+u*28),m=d*n-38-u*10,_=new it(this.spireGeo,this.crystalMat);_.position.set(f,m,d),_.scale.set(2.4,2.8,2.4),_.rotation.set(u*.3,u*3,h*.2),s.add(_)}}else if(i===2){s.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.lavaShaderMat:this.lavaMat,2));for(let c=0;c<14;c++){const l=Math.sin(this.runSeed+c*73.1)*43758.5453,u=l-Math.floor(l),d=t-c/14*a,h=c%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+h*(32+u*26),m=d*n-40,_=new it(this.spireGeo,this.rockMat);_.position.set(f,m,d),_.scale.set(3.2,3,3.2),s.add(_)}}else if(i>=4){const c=this._chasmShaderMats[i]||this.auroraShaderMat,l=this._chasmClassicMats[i]||this.auroraVoidMat;s.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,84,o?c:l,i));const u=i===4||i===7?20:16;for(let d=0;d<u;d++){const h=Math.sin(this.runSeed+d*59.3+i*17.7)*43758.5453,f=h-Math.floor(h),m=Math.sin(this.runSeed+d*97.1+i*29.3)*43758.5453,_=m-Math.floor(m),g=t-d/u*a,p=d%2===0?1:-1,x=this.terrain.getValleyCenterX(g)+p*(30+f*34),M=g*n-36-_*12;if(i===4||i===7){const v=new it(this.cloudGeo,this.cloudMat);v.position.set(x,M,g),v.scale.set(16+f*18,4.5+_*4.5,14+_*16),s.add(v)}else if(i===5){const v=new it(this.spireGeo,d%2===0?this.crystalMat:this.iceCrystalMat);v.position.set(x,M,g),v.scale.set(2.5,3.3,2.5),v.rotation.set(f*.28,f*3.1,p*.18),s.add(v)}else if(i===6){const v=new it(this.spireGeo,this.rockMat);v.position.set(x,M-3,g),v.scale.set(3,3.6,3),v.rotation.y=_*Math.PI,s.add(v)}else{const v=new it(this.spireGeo,d%2===0?this.steelRailCyanMat:this.steelRailMagentaMat);v.position.set(x,M+4+_*10,g),v.scale.set(1.6,2.4,1.6),v.rotation.set(f*1.4,_*3.1,f*1.2),s.add(v)}}}else{s.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.auroraShaderMat:this.auroraVoidMat,3));for(let c=0;c<18;c++){const l=Math.sin(this.runSeed+c*61.9)*43758.5453,u=l-Math.floor(l),d=t-c/18*a,h=c%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+h*(32+u*28),m=d*n-38-u*10,_=new it(this.spireGeo,this.iceCrystalMat);_.position.set(f,m,d),_.scale.set(2.3,3.1,2.3),_.rotation.set(u*.25,u*3.1,h*.18),s.add(_)}}this.scene.add(s),this.decorations.push({z:e,mesh:s})}_addStagePortal(t,e,i){const n=this.terrain.getHeight(t,e),s=new te,a=16,o=13.5,c=i==="surf"?this.surfEdgeMat:this.kickerLipMat,l=new Vt(.95,o+6,.95);for(const d of[-1,1]){const h=new it(l,this.deckFrameMat);h.position.set(t+d*a,n+o*.5-2,e),s.add(h);const f=new it(new Vt(.35,o,1.05),c);f.position.set(t+d*(a-.35),n+o*.5,e),s.add(f)}const u=new it(new Vt(a*2+1.2,1.1,1.1),c);u.position.set(t,n+o,e),s.add(u),this.scene.add(s),this.decorations.push({z:e,mesh:s})}_addSlalomGate(t,e,i,n=6.2,s=!0){const a=new te,o=s?i?this.kickerLipMat:this.surfEdgeMat:this.steelRailMat,c=[];for(const l of[-1,1]){const u=t+l*n,d=this.terrain.getHeight(u,e),h=new it(new pi(.12,.12,4.4,6),o);h.position.set(u,d+2,e),a.add(h),c.push(h);const f=new it(new Vt(1.25,.82,.09),o);f.position.set(u-l*.62,d+3.6,e),a.add(f),c.push(f)}this.scene.add(a),this.decorations.push({z:e,mesh:a}),s&&this.slalomGates.push({x:t,z:e,halfWidth:n,passed:!1,missed:!1,meshes:c})}_addTrailRibbon(t){if(!t||t.length<2)return;const e=[],i=[],n=3.2;let s=0;for(let c=0;c<t.length-1;c++){const l=t[c],u=t[c+1],d=6;for(let h=0;h<=d;h++){if(c>0&&h===0)continue;const f=h/d,m=l.x+(u.x-l.x)*f,_=l.z+(u.z-l.z)*f,g=this.terrain.getHeight(m-n,_)+.14,p=this.terrain.getHeight(m+n,_)+.14;e.push(m-n,g,_),e.push(m+n,p,_),s>=2&&i.push(s-2,s-1,s,s-1,s+1,s),s+=2}}const a=new ae;a.setAttribute("position",new Kt(e,3)),a.setIndex(i);const o=new it(a,this.trailRibbonMat);this.scene.add(o),this.decorations.push({z:t[t.length-1].z,mesh:o})}_addForestSideRailPath(t,e,i,n,s){const a=n.length||22,c=e-42,l=c-a,u=l-52,d=this._sampleTrailX(t,e),h=this._sampleTrailX(t,(c+l)*.5),f=this._sampleTrailX(t,u),m=i*(16+Math.min(4,Math.max(0,(30-a)*.15))),_=Math.max(8,ne.CANYON_HALF_WIDTH-14),g=this.terrain.getValleyCenterX(c-a*.5),p=w=>Math.max(g-_,Math.min(g+_,w)),x=w=>this.ramps.some(P=>P.type==="kicker"&&!P.floating&&c+a+24>P.endZ&&c-a-24<P.z&&Math.abs(w-P.x)<P.halfWidth+9);let M=p(h+m);if(x(M)){const w=p(h-m);x(w)||(M=w)}const v=M-h,b=-this.terrain.getValleySlopeX(c-a*.5)*.72;this._addRail({...n,x:M,z:c,rotY:b});const E=M-Math.sin(b)*a,R=[{x:d,z:e,halfWidth:6.5},{x:d+v*.55,z:e-20,halfWidth:6.8},{x:M,z:c,halfWidth:7.4},{x:(M+E)*.5,z:(c+l)*.5,halfWidth:7.4},{x:E,z:l,halfWidth:8.4},{x:E-v*.35,z:l-24,halfWidth:8.2},{x:f,z:u,halfWidth:6.8}];this._addTrailRibbon(R),s.push(R);const y=d+v*.42,S=e-12;this._addSlalomGate(y,S,i>0,5.2,!1)}_canyonClampX(t,e,i=14){const n=this.terrain.getValleyCenterX(e),s=Math.max(8,ne.CANYON_HALF_WIDTH-i);return Math.max(n-s,Math.min(n+s,t))}_makeSwing(t,e,i,n){const s=t(e)*Math.PI*2,a=n*(.8+t(e+1)*.5),o=i*(.75+t(e+2)*.5),c=t(e+3)*Math.PI*2;return l=>o*Math.sin(l*a+s)+o*.35*Math.sin(l*a*2.3+c)}_minDistToTrail(t,e,i){if(!t||t.length===0)return 1/0;if(t.length===1)return Math.hypot(e-t[0].x,i-t[0].z);let n=1/0,s=0;for(let c=0;c<t.length-1;c++){const l=t[c],u=t[c+1],d=u.x-l.x,h=u.z-l.z,f=d*d+h*h||1;let m=((e-l.x)*d+(i-l.z)*h)/f;m=m<0?0:m>1?1:m;const _=Math.hypot(e-(l.x+d*m),i-(l.z+h*m));_<n&&(n=_,s=c)}const a=c=>{const l=Math.max(0,Math.min(t.length-2,c)),u=t[l],d=t[l+1];return(d.x-u.x)/Math.max(.01,u.z-d.z)},o=Math.abs(a(s+1)-a(s-1));return n-Math.min(2.6,o*3.2)}_makeSpacingGrid(){const e=new Map,i=(s,a)=>s==="rock"&&a==="rock"?6.8:s==="rock"||a==="rock"?6:5.6,n=(s,a)=>s*100003+a;return{canPlace(s,a,o){const c=Math.floor(s/8),l=Math.floor(a/8);for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){const h=e.get(n(c+u,l+d));if(h)for(const f of h){const m=i(o,f.kind),_=f.x-s,g=f.z-a;if(_*_+g*g<m*m)return!1}}return!0},add(s,a,o){const c=n(Math.floor(s/8),Math.floor(a/8));let l=e.get(c);l||e.set(c,l=[]),l.push({x:s,z:a,kind:o})}}}_sampleTrailX(t,e){if(!t||t.length===0)return this.terrain.getValleyCenterX(e);if(e>=t[0].z)return t[0].x;for(let i=0;i<t.length-1;i++){const n=t[i],s=t[i+1];if(e<=n.z&&e>=s.z){const a=(n.z-e)/Math.max(.01,n.z-s.z);return n.x+(s.x-n.x)*a}}return t[t.length-1].x}_scatterTerrainStage(t,e,i,n){const{mode:s,stageIdx:a,diff:o=0}=n,c=s==="dense_timber"||s==="chute_slalom"?Math.max(6.2,11-o*4.2):Math.max(7.8,12.2-o*3.6),l=s==="dense_timber"?Math.min(14,Math.round(6+o*7.5)):s==="chute_slalom"?Math.min(13,Math.round(6+o*6.5)):s==="boulder_field"?Math.min(10,Math.round(5+o*5)):Math.round(5+o*3),u=this._makeSpacingGrid();for(let d=t;d>e;d-=c){const h=this.terrain.getValleyCenterX(d);for(let f=0;f<l;f++){const m=Math.sin(this.runSeed+d*17.31+f*83.7)*43758.5453,_=m-Math.floor(m),g=Math.sin(this.runSeed+d*31.19+f*127.3)*43758.5453,p=g-Math.floor(g);let x=(_-.5)*(ne.CANYON_HALF_WIDTH*1.9);s==="powder_bowl"&&(x=(_>.5?1:-1)*(Math.max(15,25-o*8)+p*(ne.CANYON_HALF_WIDTH-16)));const M=h+x,v=d+(p-.5)*6.5;let C=!1;const E=Math.max(5.6,(s==="chute_slalom"?7.8:s==="dense_timber"?9.4:9.6)-o*2.8);for(const w of i){if(v>w[0].z+8||v<w[w.length-1].z-10)continue;if(this._minDistToTrail(w,M,v)<E){C=!0;break}}if(C||this._isNearAnyRamp(M,v,10))continue;const y=p<(s==="boulder_field"?.68:s==="dense_timber"?.14:.24);if(!u.canPlace(M,v,y?"rock":"tree"))continue;u.add(M,v,y?"rock":"tree");const S=this.terrain.getHeight(M,v);if(y){const w=s==="boulder_field"?1.8+_*2.8:1.4+_*1.9,P=new it(this.rockGeo,this.rockMat);P.position.set(M,S+w*.45,v),P.scale.set(w*1.25,w*.95,w),P.rotation.set(_*3,p*6,_*2),P.castShadow=!0,P.receiveShadow=!0,this.scene.add(P),this.graphicsMode==="enhanced"&&this._addContactShadow(M,S,v,w*1.45),this.obstacles.push({type:"rock",x:M,y:S,z:v,radius:w*.88,height:w*1.15,mesh:P})}else{const w=.95+_*.85,P=this._createPineTree(w,M,v);P.position.set(M,S-1.15,v),this.scene.add(P),this.obstacles.push({type:"tree",x:M,y:S,z:v,radius:.95,height:7.5*w,mesh:P})}}}}_nextPatternName(t){if(t===0)return"opening_drop";if(this.patternBag.length===0){this.patternBag=[...this.map.patterns];for(let e=this.patternBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this.patternBag[e],this.patternBag[i]]=[this.patternBag[i],this.patternBag[e]]}}return this.patternBag.pop()}_spawnNextSetpiece(){const t=this.patternIndex++,e=this.nextSpawnZ,i=this.terrain.getValleyCenterX(e),n=c=>{const l=Math.sin(this.runSeed+t*91.7+c*41.3)*43758.5453;return l-Math.floor(l)},s=this._nextPatternName(t),a=n(9)>.5?1:-1;let o=130;if(s==="opening_drop"||s==="wedge_chain"){const c=s==="opening_drop",l=c?78:66+Math.round(n(1)*16),u=c?i+4.8:i+(n(2)-.5)*16;this._addRamp({type:"wedge",x:u,z:e,length:l,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(e-l*.5)*.72,lipLift:.95});const d=c?-1:a,h=e-l-17,f=this.terrain.getValleyCenterX(h)+d*6.5;this._addRing(f,this.terrain.getHeight(f,h)+8.8,h);const m=e-l-33,_=68+Math.round(n(3)*14),g=this.terrain.getValleyCenterX(m-_*.4)+d*12.5;this._addRamp({type:"wedge",x:g,z:m,length:_,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(m-_*.5)*.72,lipLift:1.05}),this._scatterForest(e-15,m-_-12),o=l+33+_+30}else if(s==="halfpipe_corridor"){const c=76+Math.round(n(1)*16),l=this.terrain.getValleyCenterX(e-c*.5),u=-this.terrain.getValleySlopeX(e-c*.5)*.72;this._addRamp({type:"right_ramp",x:l-21,z:e,length:c,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:u,lipLift:1.05}),this._addRamp({type:"left_ramp",x:l+21,z:e-8,length:c,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:u,lipLift:1.05});const d=e-26,h=this.terrain.getValleyCenterX(d);this._addRamp({type:"kicker",x:h,z:d,length:20,halfWidth:6,peakHeight:5.4,elevOffset:-.3,rotY:u,lipLift:0});const f=d-32,m=this.terrain.getValleyCenterX(f);this._addRing(m,this.terrain.getHeight(m,f)+9.4,f),this._scatterForest(e+5,e-c-22),o=c+38}else if(s==="slalom_weave"){let c=e,l=a;const u=this.map.id==="aurora"||this.map.id==="cyber"?4:3;for(let d=0;d<u;d++){const h=54+Math.round(n(d+2)*12),f=this.terrain.getValleyCenterX(c-h*.5),m=-this.terrain.getValleySlopeX(c-h*.5)*.7,_=f+l*(11.5+n(d+6)*3.5);if(this._addRamp({type:l>0?"left_ramp":"right_ramp",x:_,z:c,length:h,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:m+l*.06,lipLift:.95}),d<u-1){const g=c-h-14,p=this.terrain.getValleyCenterX(g);this._addRing(p,this.terrain.getHeight(p,g)+8.4,g)}c-=h+28,l*=-1}this._scatterForest(e+5,c-10),o=e-c+22}else if(s==="step_down_surf"){let c=e,l=a;const u=[3.6,1.4,-.4];for(let d=0;d<3;d++){const h=52+d*8,f=this.terrain.getValleyCenterX(c-h*.5),m=-this.terrain.getValleySlopeX(c-h*.5)*.72,_=d===2?"wedge":l>0?"left_ramp":"right_ramp",g=d===2?f:f+l*12;this._addRamp({type:_,x:g,z:c,length:h,halfWidth:10.2,peakHeight:12,elevOffset:u[d],rotY:m,lipLift:d===2?1.2:.75});const p=c-h-13,x=this.terrain.getValleyCenterX(p)-l*4;this._addRing(x,this.terrain.getHeight(x,p)+9.2+u[d]*.5,p),c-=h+26,l*=-1}this._scatterForest(e+5,c-10),o=e-c+20}else if(s==="sky_bridge"){const l=this.terrain.getValleyCenterX(e-23),u=-this.terrain.getValleySlopeX(e-46*.5)*.72;this._addRamp({type:"kicker",x:l,z:e,length:20,halfWidth:6.5,peakHeight:5.8,elevOffset:-.2,rotY:u,lipLift:0});const d=e-34,h=86,f=this.terrain.getValleyCenterX(d-h*.5),m=-this.terrain.getValleySlopeX(d-h*.5)*.72;this._addRamp({type:"wedge",x:f,z:d,length:h,halfWidth:9.6,peakHeight:11.4,elevOffset:3.4,rotY:m,lipLift:1.2});for(const p of[.35,.85]){const x=d-h*p,M=this.terrain.getValleyCenterX(x);this._addRing(M,this.terrain.getHeight(M,x)+14.5,x)}const _=d-32,g=this.terrain.getValleyCenterX(_)+a*22;this._addRamp({type:"kicker",x:g,z:_,length:19,halfWidth:6,peakHeight:5.5,elevOffset:-.3,rotY:m,lipLift:0}),this._scatterForest(e+5,d-h-18),o=34+h+36}else if(s==="ring_tunnel"){const l=a,u=this.terrain.getValleyCenterX(e-96*.5),d=-this.terrain.getValleySlopeX(e-96*.5)*.72;this._addRamp({type:l>0?"left_ramp":"right_ramp",x:u+l*12,z:e,length:96,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:d,lipLift:1.15});for(const h of[.22,.52,.82]){const f=96*h,m=e-f*Math.cos(d),_=u+l*12-l*4.5-f*Math.sin(d);this._addRing(_,this.terrain.getHeight(_,m)+7.2,m)}this._scatterForest(e+5,e-96-18),o=130}else if(s==="curved_spiral_surf"){const c=a;let l=this.terrain.getValleyCenterX(e)+c*14,u=e,d=-this.terrain.getValleySlopeX(u)*.7;const h=46;for(let f=0;f<3;f++){if(this._addRamp({type:c>0?"left_ramp":"right_ramp",x:l,z:u,length:h,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:d,lipLift:f===2?1.25:0}),f===1){const m=u-h*.5,_=l-c*4.8;this._addRing(_,this.terrain.getHeight(_,m)+8.5,m)}l-=Math.sin(d)*(h-2),u-=Math.cos(d)*(h-2),d-=c*.16}this._scatterForest(e+5,u-16),o=e-u+32}else if(s==="bridge_overpass"){const l=this.terrain.getValleyCenterX(e-42),u=-this.terrain.getValleySlopeX(e-84*.5)*.72;this._addRamp({type:"wedge",x:l,z:e-10,length:74,halfWidth:9.2,peakHeight:11,elevOffset:4.4,rotY:u,lipLift:1.2}),this._addRing(l,this.terrain.getHeight(l,e-48)+16.5,e-48),this._addRamp({type:"right_ramp",x:l-22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:u,lipLift:1}),this._addRamp({type:"left_ramp",x:l+22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:u,lipLift:1}),this._addRing(l,this.terrain.getHeight(l,e-78)+7.2,e-78),this._scatterForest(e+5,e-84-18),o=120}else if(s==="gap_transfer_chain"){let c=e,l=a;for(let u=0;u<4;u++){const h=this.terrain.getValleyCenterX(c-23);if(this._addRamp({type:"wedge",x:h+l*14,z:c,length:46,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:-this.terrain.getValleySlopeX(c-46*.5)*.72,lipLift:1.1}),u<3){const f=c-46-11,m=this.terrain.getValleyCenterX(f);this._addRing(m,this.terrain.getHeight(m,f)+8.8,f)}c-=68,l*=-1}this._scatterForest(e+5,c-14),o=e-c+22}else if(s==="double_decker_surf"){const l=a,u=this.terrain.getValleyCenterX(e-88*.5),d=-this.terrain.getValleySlopeX(e-88*.5)*.72;this._addRamp({type:l>0?"left_ramp":"right_ramp",x:u+l*14,z:e,length:88,halfWidth:11.4,peakHeight:13.6,elevOffset:-.5,rotY:d,lipLift:1.05}),this._addRamp({type:l>0?"left_ramp":"right_ramp",x:u+l*18,z:e-6,length:76,halfWidth:9,peakHeight:10.6,elevOffset:6.2,rotY:d,lipLift:1.2});for(const h of[.3,.72]){const f=e-88*h,m=u+l*12;this._addRing(m,this.terrain.getHeight(m,f)+14.5,f)}this._scatterForest(e+5,e-88-18),o=122}else if(s==="canyon_mega_kickers"){const c=-this.terrain.getValleySlopeX(e-35)*.72;for(let h=0;h<3;h++){const f=e-h*34,m=this.terrain.getValleyCenterX(f)+(h-1)*14*a;this._addRamp({type:"kicker",x:m,z:f,length:21,halfWidth:6.4,peakHeight:6,elevOffset:-.3,rotY:c,lipLift:0});const _=f-24,g=this.terrain.getValleyCenterX(_)+(h-1)*13*a;this._addRing(g,this.terrain.getHeight(g,_)+10.6,_)}const l=e-102,u=72,d=this.terrain.getValleyCenterX(l-u*.5);this._addRamp({type:"wedge",x:d,z:l,length:u,halfWidth:10.8,peakHeight:12.8,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(l-u*.5)*.72,lipLift:1.1}),this._scatterForest(e+5,l-u-15),o=102+u+34}else{const c=e,l=this.terrain.getValleyCenterX(c),u=-this.terrain.getValleySlopeX(c-20)*.72;this._addRamp({type:"kicker",x:l-15,z:c,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:u,lipLift:0}),this._addRamp({type:"kicker",x:l+15,z:c-10,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:u,lipLift:0});const d=c-46,h=90,f=this.terrain.getValleyCenterX(d-h*.5);this._addRamp({type:"wedge",x:f,z:d,length:h,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(d-h*.5)*.72,lipLift:1.25});const m=d-h-20,_=this.terrain.getValleyCenterX(m);this._addRing(_,this.terrain.getHeight(_,m)+9.8,m),this._scatterForest(e+5,m-15),o=46+h+42}this.nextSpawnZ-=o}_addRing(t,e,i){const n=new it(this.ringGeo,this.ringMat);n.position.set(t,e,i),this.scene.add(n),this.rings.push({x:t,y:e,z:i,radius:5.4,collected:!1,mesh:n})}_addRamp(t){const{type:e,x:i,z:n,length:s,halfWidth:a,peakHeight:o,elevOffset:c=-.5,rotY:l=0,lipLift:u=1,floating:d=!1,allowOverlap:h=!1}=t,f=i-Math.sin(l)*s,m=n-Math.cos(l)*s,_=this.map.slopeGrade??ne.SLOPE_GRADE,g=d?n*_+c:this.terrain.getHeight(i,n)+c;if(d&&!h&&e!=="kicker"&&this._wouldRampOverlap(i,n,f,m,s,a,g,o,d))return null;const x=((d?m*_+c:this.terrain.getHeight(f,m)+c)-g)/s,M={type:e,x:i,y:g,z:n,endZ:Math.min(n,m),length:s,halfWidth:a,peakHeight:o,rotY:l,cosY:Math.cos(l),sinY:Math.sin(l),slopePerM:x,lipLift:u,floating:d,minLx:e==="right_ramp"?0:-a,maxLx:e==="left_ramp"?0:a,mesh:null};return M.mesh=this._buildRampMesh(M),this.scene.add(M.mesh),this.ramps.push(M),M}_wouldRampOverlap(t,e,i,n,s,a,o,c,l){if(!l)return!1;const u=Math.min(e,n),d=Math.max(.01,s),h=(i-t)/d,f=(n-e)/d,m=-f,_=h;for(let g=0;g<this.ramps.length;g++){const p=this.ramps[g];if(!p.floating||p.type==="kicker"||u>p.z-2||e<p.endZ+2||Math.abs(o-p.y)>=5.5)continue;const x=a+.5;for(let M=2;M<=d-2;M+=4)for(let v=-1;v<=1;v++){const C=t+h*M+m*x*v,b=e+f*M+_*x*v,E=C-p.x,R=b-p.z,y=E*p.cosY-R*p.sinY,S=-(E*p.sinY+R*p.cosY);if(S>2&&S<p.length-2&&y>p.minLx-.5&&y<p.maxLx+.5)return!0}}return!1}_evalRampSurfaceY(t,e,i){const n=Math.max(0,Math.min(1,i/t.length)),s=t.y+i*t.slopePerM;if(t.type==="kicker")return s+t.peakHeight*Math.pow(n,1.65);let a=0;if(n>.82&&t.lipLift>0){const l=(n-.82)/.18;a=t.lipLift*l*l}const o=Math.min(1,Math.abs(e)/t.halfWidth),c=t.peakHeight*(1-o);return s+c+a}_buildRampMesh(t){const e=new te,i=20,n=t.type==="kicker",s=(c,l,u)=>{const d=n?4:3,h=[],f=[],m=[];for(let x=0;x<=i;x++){const M=x/i*t.length;for(let v=0;v<=d;v++){const C=c+v/d*(l-c),b=this._evalRampSurfaceY(t,C,M),E=t.x+C*t.cosY-M*t.sinY,R=t.z-C*t.sinY-M*t.cosY;h.push(E,b,R),f.push(v/d,M/16)}}const _=d+1;for(let x=0;x<i;x++)for(let M=0;M<d;M++){const v=x*_+M,C=v+1,b=(x+1)*_+M,E=b+1;m.push(v,C,b,C,E,b)}const g=new ae;g.setAttribute("position",new Kt(h,3)),g.setAttribute("uv",new Kt(f,2)),g.setIndex(m),g.computeVertexNormals();const p=new it(g,u);return p.castShadow=!0,p.receiveShadow=!0,p},a=(c,l)=>{const u=[],d=[];for(let f=0;f<=i;f++){const m=f/i*t.length,_=this._evalRampSurfaceY(t,c,m),g=_-l,p=t.x+c*t.cosY-m*t.sinY,x=t.z-c*t.sinY-m*t.cosY;u.push(p,_,x),u.push(p,g,x)}for(let f=0;f<i;f++){const m=f*2,_=m+1,g=m+2,p=m+3;d.push(m,_,g,_,p,g)}const h=new ae;return h.setAttribute("position",new Kt(u,3)),h.setIndex(d),h.computeVertexNormals(),new it(h,n?this.kickerMat:this.surfBaseMat)},o=c=>{const l=t.type==="wedge"?[-t.halfWidth,0,t.halfWidth]:t.type==="right_ramp"?[0,t.halfWidth]:[-t.halfWidth,0],u=[],d=[],h=t.y+c*t.slopePerM-(t.floating?1.4:4);for(let m=0;m<l.length;m++){const _=l[m],g=this._evalRampSurfaceY(t,_,c),p=t.x+_*t.cosY-c*t.sinY,x=t.z-_*t.sinY-c*t.cosY;u.push(p,g,x),u.push(p,h,x)}for(let m=0;m<l.length-1;m++){const _=m*2,g=_+1,p=_+2,x=_+3;d.push(_,g,p,g,x,p)}const f=new ae;return f.setAttribute("position",new Kt(u,3)),f.setIndex(d),f.computeVertexNormals(),new it(f,t.floating?this.floatingHullMat:this.surfBaseMat)};if(n){e.add(s(-t.halfWidth,t.halfWidth,this.kickerMat)),e.add(a(-t.halfWidth,9)),e.add(a(t.halfWidth,9));const c=t.length,l=this._evalRampSurfaceY(t,0,c),u=t.x-c*t.sinY,d=t.z-c*t.cosY,h=new it(new Vt(t.halfWidth*2,.35,.9),this.kickerLipMat);h.position.set(u,l-.1,d),h.rotation.y=t.rotY,e.add(h);for(const f of[-1,1]){const m=t.x+f*(t.halfWidth+.3)*t.cosY-c*t.sinY,_=t.z-f*(t.halfWidth+.3)*t.sinY-c*t.cosY,g=new it(new pi(.08,.08,3.2,6),this.kickerLipMat);g.position.set(m,l+1.4,_),e.add(g)}}else{const c=t.floating?1.5:6;if((t.type==="wedge"||t.type==="right_ramp")&&(e.add(s(0,t.halfWidth,this.surfIceMat)),e.add(a(t.halfWidth,c))),(t.type==="wedge"||t.type==="left_ramp")&&(e.add(s(-t.halfWidth,0,this.surfIceMat)),e.add(a(-t.halfWidth,c))),t.type!=="wedge"&&e.add(a(0,t.floating?t.peakHeight+1.4:t.peakHeight+6)),e.add(o(0)),e.add(o(t.length)),t.floating){const h=[];for(let m=0;m<=i;m++){const _=m/i*t.length,g=t.y+_*t.slopePerM-1.3,p=t.x-_*t.sinY,x=t.z-_*t.cosY;h.push(new N(p,g,x))}const f=new it(new Qe(new je(h),16,.24,6,!1),this.surfEdgeMat);e.add(f)}const l=[];for(let h=0;h<=i;h++){const f=h/i*t.length,m=this._evalRampSurfaceY(t,0,f)+.08,_=t.x-f*t.sinY,g=t.z-f*t.cosY;l.push(new N(_,m,g))}const u=new je(l),d=new it(new Qe(u,22,.2,6,!1),this.surfEdgeMat);e.add(d)}return e}queryRampContact(t,e=.9){let i=null,n=1/0;for(let s=0;s<this.ramps.length;s++){const a=this.ramps[s];if(t.z>a.z+6||t.z<a.endZ-6)continue;const o=t.x-a.x,c=t.z-a.z,l=o*a.cosY-c*a.sinY,u=-(o*a.sinY+c*a.cosY);if(u<-.5||u>(a.type==="kicker"?a.length:a.length+.4)||l<a.minLx-.5||l>a.maxLx+.5)continue;const d=Math.max(0,Math.min(a.length,u)),h=Math.max(a.minLx,Math.min(a.maxLx,l)),f=this._evalRampSurfaceY(a,h,d),m=.25;let _=h,g=h;a.type==="wedge"?h>=0?(_=Math.max(0,h-m),g=Math.min(a.maxLx,h+m)):(_=Math.max(a.minLx,h-m),g=Math.min(0,h+m)):(_=Math.max(a.minLx,h-m),g=Math.min(a.maxLx,h+m));const p=Math.max(.01,g-_),x=(this._evalRampSurfaceY(a,g,d)-this._evalRampSurfaceY(a,_,d))/p,M=Math.max(0,d-m),v=Math.min(a.length,d+m),C=Math.max(.01,v-M),b=(this._evalRampSurfaceY(a,h,v)-this._evalRampSurfaceY(a,h,M))/C,E=a.cosY,R=x,y=-a.sinY,S=-a.sinY,w=b,P=-a.cosY,L=w*y-P*R,I=P*E-S*y,k=S*R-w*E,B=Math.hypot(L,I,k)||1,W=new N(L/B,I/B,k/B);W.y<0&&W.negate();const tt=(t.y-f)*W.y;if(tt<=e&&tt>=-2.4){const ot=Math.abs(tt);if(ot<n){n=ot;let Z=0;a.type!=="kicker"&&(a.type==="right_ramp"?Z=1:a.type==="left_ramp"?Z=-1:Z=h>=0?1:-1),i={ramp:a,normal:W,surfY:f,signedDist:tt,penetration:e-tt,u:d,lx:h,faceSide:Z,isKicker:a.type==="kicker",nearExit:d>a.length*.88}}}}return i}checkRings(t){let e=null;for(const i of this.rings){if(i.collected)continue;if((t.x-i.x)**2+(t.y-i.y)**2+(t.z-i.z)**2<i.radius*i.radius){i.collected=!0,i.mesh.material=this.ringHitMat,e=i;break}}return e}checkObstacleCollision(t,e=.65){for(let i=0;i<this.obstacles.length;i++){const n=this.obstacles[i];if(Math.abs(t.z-n.z)>6||t.y>n.y+n.height)continue;const s=t.x-n.x,a=t.z-n.z,o=n.radius+e;if(s*s+a*a<o*o)return n}return null}_scatterForest(t,e){const i=this.getDifficultyAtZ((t+e)*.5),n=Math.max(9.5,16.5-i*5.5),s=this.map.treeDensity??4,a=Math.min(10,Math.round(Math.max(2,s-1)+i*4.5)),o=this.map.obstacleTheme||"alpine",c=Math.max(9.5,14-i*3.5),l=this._makeSpacingGrid();for(let u=t;u>e;u-=n){const d=this.terrain.getValleyCenterX(u);for(let h=0;h<a;h++){const f=Math.sin(this.runSeed+u*13.37+h*71.1)*43758.5453,m=f-Math.floor(f),_=Math.sin(this.runSeed+u*29.73+h*113.9)*43758.5453,g=_-Math.floor(_),p=(m-.5)*(ne.CANYON_HALF_WIDTH*1.9),x=d+p,M=u+(g-.5)*10;if(M>-65&&Math.abs(p)<26||this._isNearAnyRamp(x,M,c))continue;const v=g>.76;if(!l.canPlace(x,M,v?"rock":"tree"))continue;l.add(x,M,v?"rock":"tree");const C=this.terrain.getHeight(x,M);if(o==="crystal"&&!v){const b=.9+m*.95,E=new it(this.spireGeo,this.crystalMat);E.position.set(x,C+3.2*b,M),E.scale.set(b,b*1.15,b),E.rotation.y=g*Math.PI,E.castShadow=!0,this.scene.add(E),this.obstacles.push({type:"crystal",x,y:C,z:M,radius:1.05*b,height:8.5*b,mesh:E})}else if(o==="arctic"&&g>.55&&!v){const b=.85+m*.8,E=new it(this.spireGeo,this.iceCrystalMat);E.position.set(x,C+3*b,M),E.scale.set(b,b,b),E.rotation.y=g*Math.PI,E.castShadow=!0,this.scene.add(E),this.obstacles.push({type:"crystal",x,y:C,z:M,radius:1*b,height:8*b,mesh:E})}else if(v){const b=1.4+m*1.9,E=new it(this.rockGeo,this.rockMat);E.position.set(x,C+b*.45,M),E.scale.set(b*1.2,b*(o==="canyon"?1.4:.85),b),E.rotation.set(m*3,g*6,m*2),E.castShadow=!0,E.receiveShadow=!0,this.scene.add(E),this.graphicsMode==="enhanced"&&this._addContactShadow(x,C,M,b*1.4),this.obstacles.push({type:"rock",x,y:C,z:M,radius:b*.9,height:b*(o==="canyon"?1.6:1.1),mesh:E})}else{const b=.85+m*.65,E=this._createPineTree(b,x,M);E.position.set(x,C-1.15,M),this.scene.add(E),this.obstacles.push({type:"tree",x,y:C,z:M,radius:.95,height:7.5*b,mesh:E})}}}}_isNearAnyRamp(t,e,i){for(let n=0;n<this.ramps.length;n++){const s=this.ramps[n];if(e>s.z+i+14||e<s.endZ-i-18)continue;const a=t-s.x,o=e-s.z,c=a*s.cosY-o*s.sinY,l=-(a*s.sinY+o*s.cosY);if(l>-i-12&&l<s.length+i+18&&c>s.minLx-i&&c<s.maxLx+i)return!0}for(let n=0;n<this.rails.length;n++){const s=this.rails[n];if(t<s.clearMinX||t>s.clearMaxX||e<s.clearMinZ||e>s.clearMaxZ)continue;const a=t-s.exitPt.x,o=e-s.exitPt.z,c=a*s.exitDirX+o*s.exitDirZ;if(c>=-2&&c<=s.exitRunwayLen){const f=Math.abs(-a*s.exitDirZ+o*s.exitDirX),m=7+c/s.exitRunwayLen*4.5;if(f<=m)return!0}const l=t-s.entryPt.x,u=e-s.entryPt.z,d=-(l*s.entryDirX+u*s.entryDirZ);if(d>=-2&&d<=s.entryRunwayLen&&Math.abs(-l*s.entryDirZ+u*s.entryDirX)<=6.5)return!0;const h=6.2*6.2;for(let f=0;f<s.segData.length;f++){const m=s.segData[f],_=m.b.x-m.a.x,g=m.b.z-m.a.z,p=_*_+g*g||1;let x=((t-m.a.x)*_+(e-m.a.z)*g)/p;x<0?x=0:x>1&&(x=1);const M=t-(m.a.x+_*x),v=e-(m.a.z+g*x);if(M*M+v*v<h)return!0}}return!1}_computeSlopeQuat(t,e){const n=this.terrain.getHeight(t-1.2,e),s=this.terrain.getHeight(t+1.2,e),a=this.terrain.getHeight(t,e-1.2),o=this.terrain.getHeight(t,e+1.2);return this._tmpNormal.set(n-s,1.2*2,a-o).normalize(),this._tmpQuat.setFromUnitVectors(this._upVec,this._tmpNormal)}_addContactShadow(t,e,i,n){const s=new it(this.shadowDiscGeo,this.contactShadowMat);s.position.set(t,e+.08,i),s.quaternion.copy(this._computeSlopeQuat(t,i));const a=n*2;return s.scale.set(a,1,a),s.userData.isContactShadow=!0,s.visible=this.graphicsMode==="enhanced",this.scene.add(s),this.decorations.push({z:i,mesh:s}),s}_createPineTree(t,e=null,i=null){const n=new te,s=this.graphicsMode==="enhanced",a=new it(this.trunkGeo,this.trunkMat);a.position.y=.7,a.castShadow=!0,n.add(a);const o=new it(this.cone0Geo,this.pineMatAlt);o.position.set(.06,2.65,-.05),o.rotation.y=.42,o.castShadow=!0,o.userData.enhancedOnly=!0,o.visible=s,n.add(o);const c=new it(this.cone1Geo,this.pineMat);c.position.y=4,c.castShadow=!0,n.add(c);const l=new it(this.cone2Geo,this.pineMatAlt);l.position.y=6.2,l.rotation.y=.78,l.castShadow=!0,n.add(l);const u=new it(this.cone3Geo,this.pineSnowMat);u.position.y=8.1,u.rotation.y=.25,u.castShadow=!0,n.add(u);const d=new it(this.shadowDiscGeo,this.contactShadowMat);return d.position.y=1.22/Math.max(.25,t),e!==null&&i!==null&&d.quaternion.copy(this._computeSlopeQuat(e,i)),d.scale.set(6,1,6),d.userData.isContactShadow=!0,d.visible=s,n.add(d),n.scale.setScalar(t),n}}class t0{constructor(t,e){this.terrain=t,this.course=e,this.profile=Lr.snowboard,this.pos=new N,this.vel=new N,this.surfaceNormal=new N(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.railYaw=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.grindSide=1,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.onStartDeck=!0,this.strafeSync=0,this.speed=0,this.horizSpeed=0,this.speedGainRate=0,this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason="",this.onEvent=null,this.reset("snowboard")}setProfile(t){this.profile=Lr[t]||Lr.snowboard}reset(t){t&&this.setProfile(t);const e=this.course.getSpawnPoint();this.pos.copy(e),this.vel.set(0,-1.6,-17.5),this.surfaceNormal.set(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.onStartDeck=!!this.course.startPlatform,this.strafeSync=0,this.speedGainRate=0,this._resetAirTricks(),this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason=""}_resetAirTricks(){this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[]}_emit(t,e={}){this.onEvent&&this.onEvent(t,e)}step(t,e){if(this.crashed){this.vel.y-=ne.GRAVITY*t,this.pos.addScaledVector(this.vel,t);const Z=this.terrain.getHeight(this.pos.x,this.pos.z)+.65;this.pos.y<Z&&(this.pos.y=Z,this.vel.y=Math.max(0,-this.vel.y*.25),this.vel.x*=Math.max(0,1-4*t),this.vel.z*=Math.max(0,1-4*t)),this.speed=this.vel.length();return}this.prevState=this.state;const i=this.vel.length();this.difficulty=this.course.getDifficultyAtZ(this.pos.z),e.jumpPressed?this.jumpBuffer=Yt.JUMP_BUFFER_TIME:this.jumpBuffer>0&&(this.jumpBuffer=Math.max(0,this.jumpBuffer-t)),this.railCooldown>0&&(this.railCooldown=Math.max(0,this.railCooldown-t)),this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-t));const n=this.yaw;let s=0;e.mouseDeltaX!==0&&(s-=e.mouseDeltaX*Yt.MOUSE_SENSITIVITY);const a=(e.turnLeft?1:0)-(e.turnRight?1:0);a!==0&&(s+=a*Yt.TURN_BIND_YAWSPEED*t);let o=(e.right?1:0)-(e.left?1:0);e.touchActive&&Math.abs(e.touchX)>.08&&(o=e.touchX);const c=e.pointerLocked||e.mouseDrag||a!==0;if(!c&&Math.abs(o)>.05&&this.state!=="SURFING"&&this.state!=="GRINDING"){const Z=this.state==="AIRBORNE"?e.touchActive?1.45:1.05:1.25;s-=o*Z*t}this.yaw+=s,this.state!=="AIRBORNE"&&(this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)),this.yaw=Math.max(-1.42,Math.min(1.42,this.yaw)));const l=(this.yaw-n)/t,u=-Math.sin(this.yaw),d=-Math.cos(this.yaw),h=Math.cos(this.yaw),f=-Math.sin(this.yaw),m=this.railCooldown<=0?this.course.queryRailContact(this.pos,this.activeRail):null,_=m?null:this.course.queryStartPlatform(this.pos,.94),g=m||_?null:this.course.queryRampContact(this.pos,.94),p=this.terrain.getHeight(this.pos.x,this.pos.z),x=this.terrain.getNormal(this.pos.x,this.pos.z);let M=!1,v=!1,C=!1,b=!1;this.onStartDeck=!1;const E=this.state==="GRINDING"?14:5.5;if(m&&this.vel.y<=E){M=!0,this.activeRail=m.rail,this.railType=m.type,this.railShape=m.shape||"straight",this.railLabel=m.label||(m.type==="log"?"TIMBER LOG":"RAIL GRIND"),this.railPointsMult=m.pointsMult||1,this.railProgress=m.progress??0,this.railYaw=m.rotY;const Z=Math.min(1,t*24);this.pos.x+=(m.centerX-this.pos.x)*Z,this.pos.z+=(m.centerZ-this.pos.z)*Z;const St=m.railTopY+.88;this.state==="GRINDING"?this.pos.y=St:this.pos.y+=(St-this.pos.y)*Math.min(1,t*32),this.surfaceNormal.copy(m.normal)}else if(_&&this.vel.y<=6)b=!0,this.onStartDeck=!0,this.pos.y=_.surfY+.88,this.surfaceNormal.copy(_.normal);else if(g){const Z=this.vel.dot(g.normal);g.isKicker&&this.kickerCooldown<=0?(Z<8.5||this.prevOnKicker)&&(C=!0,b=!0,this.surfaceNormal.copy(g.normal),this.pos.y=g.surfY+.86,this._clipVelocity(g.normal,1)):!g.isKicker&&Z<6.5&&(g.normal.y>=Yt.STANDABLE_NORMAL_Y?(b=!0,this.surfaceNormal.copy(g.normal),this.pos.y=Math.max(this.pos.y,g.surfY+.86)):(v=!0,this.surfaceNormal.copy(g.normal),this.surfFaceSide=g.faceSide,g.penetration>0&&this.pos.addScaledVector(g.normal,g.penetration)))}if(!M&&!v&&!b){const Z=this.prevState==="GROUND"&&!this.onStartDeck&&this.vel.y<3.2,St=Z?Yt.GROUND_STICK_DIST:.96;if(this.pos.y<=p+St&&this.vel.y<=6.5){b=!0,this.pos.y=p+.88,this.surfaceNormal.copy(x);const It=this.vel.dot(x);Z&&It>0&&this.vel.addScaledVector(x,-It*.85)}}if(M){if(this.state==="AIRBORNE"&&this._handleLanding(!1,null),this.state!=="GRINDING"){this.grindTime=0,this.grindPoints=0,this.crouchBounce=Math.max(this.crouchBounce,.45);const Z=this.pos.x-m.centerX;this.grindSide=Z<0?-1:1,this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=4.5;const St=Math.max(26,this.vel.length()+3);this.vel.copy(m.tangent).multiplyScalar(St),this._emit("rail_start",{type:m.type})}this.surfaceNormal.copy(m.normal),this.state="GRINDING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0,this.grindTime+=t}else if(v)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!0,g),this.state="SURFING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime+=t;else if(b)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!1,g),this.state="GROUND",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0;else{if(this.state==="GRINDING"&&this._finishGrind(!0),this.prevOnKicker&&this.kickerCooldown<=0){const Z=Math.hypot(this.vel.x,this.vel.z);this.vel.y=Math.min(Math.max(this.vel.y+1.8,Z*.27),14.5),this.kickerCooldown=.18}if(this.state==="SURFING"&&this.surfTime>.14){const Z=Math.hypot(this.vel.x,this.vel.z);this.vel.y>-2.5&&Z>20&&(this.vel.y=Math.min(this.vel.y+Yt.SURF_LIP_LAUNCH_BOOST,11.5),this._emit("surf_launch",{speed:Z}))}this.state="AIRBORNE",this.airTime+=t,this.surfTime=0,this.coyoteTimer=Math.max(0,this.coyoteTimer-t)}if(this.state==="GRINDING"&&m){const Z=Math.min(Yt.MAX_SNOW_SPEED+10+this.difficulty*8,Math.max(26,this.vel.length()+6.5*t));this.vel.copy(m.tangent).multiplyScalar(Z),this.pos.addScaledVector(this.vel,t),c||(this.yaw+=(this.railYaw-this.yaw)*Math.min(1,t*8)),this.grindPoints+=340*this.profile.trickMultiplier*this.railPointsMult*t,this.comboDecayTimer=4.5,this.strafeSync=Math.min(1,this.strafeSync+t*4),this.carveLean+=(o*.75-this.carveLean)*Math.min(1,t*10),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*10)}else if(this.state==="GROUND")this._stepGround(t,e,o,u,d,h,f,C),this.pos.addScaledVector(this.vel,t);else{this.vel.y-=.5*ne.GRAVITY*t,this._sourceAirAccelerate(t,o,l,h,f,v),v&&this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE),this.pos.addScaledVector(this.vel,t);const Z=this.course.queryRampContact(this.pos,.94);if(Z&&!Z.isKicker&&Z.normal.y<Yt.STANDABLE_NORMAL_Y&&(Z.penetration>0&&this.pos.addScaledVector(Z.normal,Z.penetration),this._clipVelocity(Z.normal,Yt.SURF_OVERBOUNCE),this.surfaceNormal.copy(Z.normal),this.surfFaceSide=Z.faceSide),this.vel.y-=.5*ne.GRAVITY*t,v||Z&&!Z.isKicker){const dt=Z&&!Z.isKicker?Z.normal:this.surfaceNormal;this._clipVelocity(dt,Yt.SURF_OVERBOUNCE),this.strafeSync>.35&&(this.comboDecayTimer=Math.max(this.comboDecayTimer,3.5));const ct=-this.surfFaceSide*.85;this.carveLean+=(ct-this.carveLean)*Math.min(1,t*11),this.tuckAmount+=(.25-this.tuckAmount)*Math.min(1,t*8)}else this._stepAirTricks(t,e,o,l);const St=Yt.AIR_DRAG_THRESHOLD-3+this.difficulty*9,It=Yt.MAX_VELOCITY-4+this.difficulty*14,q=this.vel.length();if(q>St){const dt=q-St,ct=v?Yt.SURF_RAMP_DRAG*t:Yt.AIR_HIGH_SPEED_DRAG*dt*t;this.vel.multiplyScalar(Math.max(.5,1-ct))}const et=this.vel.length();et>It&&this.vel.multiplyScalar(It/et),this.vel.y>18.5&&(this.vel.y=18.5)}this.jumpBuffer>0&&this.coyoteTimer>0&&this._executeJump(C);const R=this.terrain.getValleyCenterX(this.pos.z),y=ne.CANYON_HALF_WIDTH+18,S=this.pos.x-R;Math.abs(S)>y&&(this.pos.x=R+Math.sign(S)*y,this.vel.x=-Math.sign(S)*Math.max(6,Math.abs(this.vel.x)*.55));const w=this.terrain.getHeight(this.pos.x,this.pos.z);if(!this.onStartDeck&&this.pos.y<w+.86&&(this.pos.y=w+.86,this.vel.y<0)){const Z=this.terrain.getNormal(this.pos.x,this.pos.z);this._clipVelocity(Z,1)}const P=this.course.checkStageTransition(this.pos.z);if(P){const Z=P.zone==="downhill",It=Math.round((Z?1200:500)*(1+this.difficulty*.85));this.score+=It,this.comboMultiplier=Math.min(8,this.comboMultiplier+(Z?.5:.25)),this.comboDecayTimer=5.5,this._emit("stage_transition",{...P,bonus:It})}else if(this.course.map.mode!=="staged"){const Z=Math.floor(this.distance/700)+1;if(Z>this.lastEndlessZone){this.lastEndlessZone=Z;const St=Math.round(400*Z);this.score+=St,this._emit("zone_level_up",{level:Z,bonus:St})}}const L=this.course.checkRings(this.pos);if(L){const St=this.vel.clone().normalize();this.vel.addScaledVector(St,6.8),this.vel.y=Math.min(Math.max(this.vel.y+1.8,4.4),12),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5;const It=Math.round(400*this.comboMultiplier);this.score+=It,this._emit("ring",{points:It,pos:L})}const I=this.course.checkSlalomGates(this.pos);if(I)if(I.hit){this.trailStreak++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.15),this.comboDecayTimer=4.5;const Z=140+Math.min(this.trailStreak,8)*45,St=Math.round(Z*this.comboMultiplier);this.score+=St;const It=this.vel.length();if(It>4&&It<Yt.MAX_SNOW_SPEED+6){const q=this.vel.clone().normalize();this.vel.addScaledVector(q,2.2)}this._emit("trail_gate",{streak:this.trailStreak,points:St})}else this.trailStreak=0;const k=this.course.getAbyssKillInfo(this.pos);if(k&&this.pos.y<k.killY){this._triggerCrash(k.reason);return}const B=this.course.checkObstacleCollision(this.pos,.62);if(B){const Z=B.type==="tree"?"CLIPPED A PINE TREE":B.type==="crystal"?"SHATTERED A CRYSTAL SPIRE":"SMASHED A BOULDER";this._triggerCrash(Z);return}this.speed=this.vel.length(),this.horizSpeed=Math.hypot(this.vel.x,this.vel.z);const W=(this.speed-i)/t*ne.UPS_SCALE;this.speedGainRate+=(W-this.speedGainRate)*Math.min(1,t*8);const H=this.speed*3.6;H>this.topSpeedKmh&&(this.topSpeedKmh=H);const tt=Math.max(this.distance,-this.pos.z),ot=tt-this.distance;if(this.distance=tt,ot>0){const Z=this.state==="SURFING"?2.6:1;this.score+=ot*1.6*this.comboMultiplier*Z}this.comboDecayTimer>0&&(this.comboDecayTimer-=t,this.comboDecayTimer<=0&&this.state==="GROUND"&&(this.comboMultiplier=Math.max(1,this.comboMultiplier-.35*t))),this.prevOnKicker=C,this.crouchBounce=Math.max(0,this.crouchBounce-t*3.8)}_sourceAirAccelerate(t,e,i,n,s,a){let o=!1;if(Math.abs(e)>.06){const c=Math.sign(e),l=Math.min(1,Math.abs(e));if(a){const u=l>.2?1:l/.2,d=n*c,h=s*c,f=Yt.AIR_WISH_SPEED*u,m=Math.min(f,Yt.AIR_SPEED_CAP),_=this.vel.x*d+this.vel.z*h,g=m-_;if(c===-this.surfFaceSide&&u>.45){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.5);const p=this.vel.length();if(p<Yt.GROOVE_SPEED){const x=1-p/Yt.GROOVE_SPEED,M=(.35+.65*x)*x*Yt.LOW_END_SURF_BOOST;let v=this.vel.x,C=this.vel.y,b=this.vel.z;p<6&&(v=0,C=-.25,b=-1);const E=Math.hypot(v,C,b)||1;this.vel.x+=v/E*M*t,this.vel.y+=C/E*M*t,this.vel.z+=b/E*M*t}}if(g>0){let x=Yt.SV_AIRACCELERATE*this.profile.airAccelScale*f*t;x>g&&(x=g),this.vel.x+=x*d,this.vel.z+=x*h}}else{const u=Math.hypot(this.vel.x,this.vel.z);if(u<8){const d=n*e,h=s*e;this.vel.x+=d*22*t,this.vel.z+=h*22*t}else{const d=c<0&&i>.06||c>0&&i<-.06,h=Math.abs(i),m=(.95+(d?Math.min(h,2.2)*.55:0))*this.profile.airAccelScale*l,_=-c*m*t,g=Math.cos(_),p=Math.sin(_),x=this.vel.x*g+this.vel.z*p,M=-this.vel.x*p+this.vel.z*g;if(this.vel.x=x,this.vel.z=M,d){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.2);const v=Math.min(1,h/.85)*(h>4.5?.5:1),E=6.4*(1+Math.max(0,1-u/Yt.GROOVE_SPEED)*Yt.LOW_END_AIR_BONUS)*v*l*this.profile.airAccelScale*t,R=1/u;this.vel.x+=this.vel.x*R*E,this.vel.z+=this.vel.z*R*E}}}}o||(this.strafeSync=Math.max(0,this.strafeSync-t*3))}_stepAirTricks(t,e,i,n){if(this.airTime>.08){this.trickSpinAccum+=Math.abs(n)*t;const a=(e.forward?1:0)-(e.back?1:0);if(a!==0)this.trickFlipDir=a,this.trickFlipAngle+=a*this.profile.flipRate*t;else{const c=Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle));Math.abs(c)<1.05&&(this.trickFlipAngle-=c*Math.min(1,t*9.5))}const o=Math.floor((Math.abs(this.trickFlipAngle)+.55)/(Math.PI*2));if(o>this.trickFlipsDone){this.trickFlipsDone=o;const c=this.trickFlipDir>0?"FRONTFLIP":"BACKFLIP";this.pendingTrickLabels.push(o>1?`${o}x ${c}`:c),this.pendingTrickPoints+=Math.round(450*this.profile.trickMultiplier),this._emit("trick_pop",{label:c})}if(e.grab){if(!this.isGrabbing){this.isGrabbing=!0;const c=this.profile.grabs,l=Math.floor(Math.abs(this.pos.z*.13+this.airTime*7))%c.length;this.activeGrabName=c[l],this.pendingTrickLabels.includes(this.activeGrabName)||this.pendingTrickLabels.push(this.activeGrabName),this._emit("trick_pop",{label:this.activeGrabName})}this.grabDuration+=t,this.pendingTrickPoints+=260*this.profile.trickMultiplier*t}else this.isGrabbing=!1}const s=i*.55;this.carveLean+=(s-this.carveLean)*Math.min(1,t*7),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*6)}_stepGround(t,e,i,n,s,a,o,c){const l=this.surfaceNormal;this.vel.y-=ne.GRAVITY*t,this._clipVelocity(l,1);const u=Yt.SNOW_CARVE_GRIP*this.profile.carveGrip,d=Yt.SNOW_STEER_ACCEL*this.profile.carveGrip;i!==0&&(this.vel.x+=a*i*d*t,this.vel.z+=o*i*d*t);const h=Math.hypot(this.vel.x,this.vel.z);if(h>2){const M=n*h,v=s*h,C=Math.min(1,u*.28*t);this.vel.x+=(M-this.vel.x)*C,this.vel.z+=(v-this.vel.z)*C}const f=Yt.GROOVE_SPEED-2+this.difficulty*7,m=Yt.MAX_SNOW_SPEED-3+this.difficulty*10,_=this.vel.length();if(!this.onStartDeck&&!e.back&&_<f){const M=1-_/f,v=Yt.LOW_END_SNOW_BOOST*Math.pow(M,.85);this.vel.x+=n*v*t,this.vel.z+=s*v*t}if(this.onStartDeck)this.vel.z-=7*t,this.vel.z<-23&&(this.vel.z=-23);else if(e.forward){const M=Yt.TUCK_BOOST*this.profile.tuckBonus;this.vel.x+=n*M*t,this.vel.z+=s*M*t}else if(e.back&&!c){const M=Math.max(0,1-Yt.BRAKE_DRAG*t);this.vel.x*=M,this.vel.z*=M}this.vel.z>-16&&(this.vel.z-=20*t),c&&(this.vel.x+=n*6.5*t,this.vel.z+=s*6.5*t),this._clipVelocity(l,1);const g=this.vel.length();if(g>18){const M=Math.min(1,(g-18)/18),v=Yt.SNOW_BASE_DRAG*g*M*t;this.vel.multiplyScalar(Math.max(0,1-v))}g>m&&!c&&this.vel.multiplyScalar(1-1.15*t),this.strafeSync=Math.max(0,this.strafeSync-t*4);const p=i*.78;this.carveLean+=(p-this.carveLean)*Math.min(1,t*11);const x=e.forward?1:e.back?-.35:0;this.tuckAmount+=(x-this.tuckAmount)*Math.min(1,t*9)}_finishGrind(t){const e=this.railShape==="rainbow"||this.railShape==="battleship";if(this.grindPoints>35){const i=Math.round(this.grindPoints*this.comboMultiplier);this.score+=i,i>this.bestCombo&&(this.bestCombo=i);const n=this.railLabel||(this.railType==="log"?"LOG SLIDE":"RAIL GRIND");this._emit("rail_end",{points:i,label:n,type:this.railType})}t&&this.grindTime>.12&&(this.vel.y=e?Math.max(this.vel.y+4,5.8):Math.max(this.vel.y+3.2,4.5)),this.railCooldown=Math.max(this.railCooldown,.24),this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0}_executeJump(t){this.jumpBuffer=0,this.coyoteTimer=0;const e=this.profile.jumpImpulse;if(this.state==="GRINDING"){const i=this.railProgress,n=this.railPointsMult||1;if(this._finishGrind(!1),this.railCooldown=.3,i>=.7){this.vel.y=Math.min(Math.max(this.vel.y+e*1.15,e*1.32),17.8);const s=Math.hypot(this.vel.x,this.vel.z);s>1&&(this.vel.x+=this.vel.x/s*4.2,this.vel.z+=this.vel.z/s*4.2),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5.5;const a=Math.round(600*this.comboMultiplier*n);this.score+=a,a>this.bestCombo&&(this.bestCombo=a),this._emit("rail_pop_bonus",{tier:"perfect",points:a})}else if(i>=.45){this.vel.y=Math.min(Math.max(this.vel.y+e*.96,e*1.12),15.8);const s=Math.round(250*this.comboMultiplier*n);this.score+=s,this._emit("rail_pop_bonus",{tier:"good",points:s})}else this.vel.y=Math.min(Math.max(this.vel.y+e*.85,e*.95),14.5)}else this.state==="SURFING"?(this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e*.8),14.8),this.vel.x+=this.surfaceNormal.x*3.5,this.vel.z+=this.surfaceNormal.z*1.6):t?(this.kickerCooldown=.24,this.prevOnKicker=!1,this.vel.y=Math.min(Math.max(this.vel.y+e*.62,e*1.02),16)):this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e),14);this.state="AIRBORNE",this.crouchBounce=.7,this._emit("jump",{speed:this.vel.length()})}_handleLanding(t,e){const i=this.airTime;this.crouchBounce=Math.min(1,.35+i*.45);const n=Math.abs(Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle)));if(i>.35&&n>1.22){this._triggerCrash("LANDED UPSIDE DOWN");return}const s=this.trickSpinAccum*180/Math.PI,a=Math.floor((s+40)/180)*180;if(a>=180&&i>.32&&(this.pendingTrickLabels.unshift(`${a}° SPIN`),this.pendingTrickPoints+=Math.round(a*1.35*this.profile.trickMultiplier)),t&&i>.24){const o=Math.abs(this.vel.dot(this.surfaceNormal)),c=this.vel.length();this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE);const l=this.vel.length();if(l>1&&o<c*.72){const u=Math.min(Yt.MAX_VELOCITY,c*.985+1.8);if(u>l&&this.vel.multiplyScalar(u/l),e&&e.ramp!==this.lastRampId){this.lastRampId=e.ramp,this.surfChainCount++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.35),this.comboDecayTimer=5;const h=Math.round(250*this.comboMultiplier);this.pendingTrickPoints+=h,this.pendingTrickLabels.push(this.surfChainCount>1?`SURF CHAIN x${this.surfChainCount}`:"CLEAN SURF BOARD"),this._emit("surf_catch",{chain:this.surfChainCount,points:h})}}}else t||(this._clipVelocity(this.surfaceNormal,1),this.surfChainCount=0,this.lastRampId=null);if(this.pendingTrickPoints>25){const o=Math.round(this.pendingTrickPoints*this.comboMultiplier);this.score+=o,o>this.bestCombo&&(this.bestCombo=o),this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=5.5,this._emit("trick_banked",{points:o,labels:[...this.pendingTrickLabels],multiplier:this.comboMultiplier})}else i>.45&&this._emit("land_soft",{airDuration:i});if(Math.abs(this.trickSpinAccum)>1.8){const o=Math.atan2(-this.vel.x,-this.vel.z);this.yaw=Math.max(-1.2,Math.min(1.2,o))}this._resetAirTricks()}_triggerCrash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.vel.y=Math.max(this.vel.y,7.5),this.vel.x*=.45,this.vel.z*=.45,this._emit("crash",{reason:t}))}_clipVelocity(t,e=1){const i=this.vel.dot(t)*e;i<0&&(this.vel.x-=t.x*i,this.vel.y-=t.y*i,this.vel.z-=t.z*i);const n=this.vel.dot(t);n<0&&(this.vel.x-=t.x*n,this.vel.y-=t.y*n,this.vel.z-=t.z*n)}getLiveTrickSummary(){if(this.state!=="AIRBORNE"||this.airTime<.2)return null;const t=[...this.pendingTrickLabels];let e=this.pendingTrickPoints;const i=this.trickSpinAccum*180/Math.PI,n=Math.floor((i+40)/180)*180;return n>=180&&(t.unshift(`${n}° SPIN`),e+=Math.round(n*1.35*this.profile.trickMultiplier)),e<20&&t.length===0?null:{points:Math.round(e*this.comboMultiplier),labels:t}}}class e0{constructor(t){this.scene=t,this.root=new te,this.tiltGroup=new te,this.spinGroup=new te,this.flipGroup=new te,this.flourishGroup=new te,this.root.add(this.tiltGroup),this.tiltGroup.add(this.spinGroup),this.spinGroup.add(this.flipGroup),this.flipGroup.add(this.flourishGroup),this.scene.add(this.root),this.riderType="snowboard",this.parts={},this._currentUp=new N(0,1,0),this._targetQuat=new tn,this._worldUp=new N(0,1,0),this._crashTumble=new N,this.ringTrick=null,this._trickBag=[],this._grindYaw=0,this._grindTime=0,this.setRiderType("snowboard")}triggerRingTrick(){if(this._trickBag.length===0){this._trickBag=[{id:"cork360",name:"CORK 360",duration:.48},{id:"barrelRoll",name:"BARREL ROLL",duration:.46},{id:"tailWhip",name:"TAIL WHIP",duration:.48},{id:"superman",name:"SUPERMAN",duration:.5},{id:"heli720",name:"HELI 720",duration:.52},{id:"mistyFlip",name:"MISTY FLIP",duration:.52}];for(let e=this._trickBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this._trickBag[e],this._trickBag[i]]=[this._trickBag[i],this._trickBag[e]]}}const t=this._trickBag.pop();return this.ringTrick={...t,elapsed:0,dir:Math.random()>.5?1:-1},t.name}clearRingTrick(){this.ringTrick=null,this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0)}setRiderType(t){for(this.riderType=t,this._grindYaw=0,this._grindTime=0,this.clearRingTrick();this.flourishGroup.children.length>0;){const e=this.flourishGroup.children[0];this.flourishGroup.remove(e)}t==="skier"?this._buildSkier():this._buildSnowboarder()}_buildSnowboarder(){const t=new te,e=new Ut({color:1055789,roughness:.25,metalness:.3}),i=new Ut({color:3729663,emissive:2017535,emissiveIntensity:.7,roughness:.2}),n=new Ut({color:16730460,roughness:.55,flatShading:!0}),s=new Ut({color:1977405,roughness:.75}),a=new Ut({color:16054524,roughness:.3}),o=new Ut({color:3729663,emissive:1681112,emissiveIntensity:.45,roughness:.1,metalness:.6}),c=new Ut({color:1318185,roughness:.7}),l=new te,u=new it(new Vt(.46,.08,1.95),e);u.position.y=.06,u.castShadow=!0,l.add(u);const d=new it(new Vt(.05,.09,1.92),i);d.position.set(-.23,.06,0),l.add(d);const h=new it(new Vt(.05,.09,1.92),i);h.position.set(.23,.06,0),l.add(h);const f=new it(new Vt(.44,.07,.34),i);f.position.set(0,.12,-1.08),f.rotation.x=.34,l.add(f);const m=new it(new Vt(.44,.07,.34),i);m.position.set(0,.12,1.08),m.rotation.x=-.34,l.add(m),t.add(l);const _=new te;_.rotation.y=1.08,t.add(_);const g=new Vt(.22,.62,.22),p=new it(g,s);p.position.set(-.22,.4,0),p.rotation.z=.12,p.castShadow=!0,_.add(p);const x=new it(g,s);x.position.set(.22,.4,0),x.rotation.z=-.12,x.castShadow=!0,_.add(x);const M=new te;M.position.set(0,.72,0),_.add(M);const v=new it(new Vt(.54,.62,.32),n);v.position.y=.32,v.castShadow=!0,M.add(v);const C=new it(new Vt(.36,.44,.18),s);C.position.set(0,.34,.22),M.add(C);const b=new te;b.position.set(0,.78,0),b.rotation.y=-.82,M.add(b);const E=new it(new Pn(.24,1),a);E.castShadow=!0,b.add(E);const R=new it(new Vt(.32,.12,.14),o);R.position.set(0,.02,-.18),b.add(R);const y=new Vt(.16,.54,.16),S=new te;S.position.set(-.34,.52,0);const w=new it(y,n);w.position.y=-.22,w.castShadow=!0;const P=new it(new Vt(.16,.14,.16),c);P.position.y=-.5,S.add(w,P),M.add(S);const L=new te;L.position.set(.34,.52,0);const I=new it(y,n);I.position.y=-.22,I.castShadow=!0;const k=new it(new Vt(.16,.14,.16),c);k.position.y=-.5,L.add(I,k),M.add(L),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,boardGroup:l,body:_,torsoGroup:M,armL:S,armR:L,headGroup:b}}_buildSkier(){const t=new te,e=new Ut({color:926781,roughness:.25,metalness:.35}),i=new Ut({color:16760379,emissive:16751872,emissiveIntensity:.5,roughness:.25}),n=new Ut({color:1745919,roughness:.45,flatShading:!0}),s=new Ut({color:1450544,roughness:.72}),a=new Ut({color:1318187,roughness:.3}),o=new Ut({color:16754470,emissive:16740096,emissiveIntensity:.55,roughness:.12,metalness:.5}),c=new Ut({color:14411765,metalness:.6,roughness:.3}),l=y=>{const S=new te;S.position.set(y,.05,0);const w=new it(new Vt(.15,.06,2.05),e);w.castShadow=!0,S.add(w);const P=new it(new Vt(.15,.05,.3),i);P.position.set(0,.06,-1.12),P.rotation.x=.38,S.add(P);const L=new it(new Vt(.15,.05,.24),i);return L.position.set(0,.05,1.08),L.rotation.x=-.32,S.add(L),S},u=l(-.22),d=l(.22);t.add(u,d);const h=new te;t.add(h);const f=new Vt(.2,.64,.22),m=new it(f,s);m.position.set(-.2,.4,.04),m.rotation.x=-.18,m.castShadow=!0,h.add(m);const _=new it(f,s);_.position.set(.2,.4,.04),_.rotation.x=-.18,_.castShadow=!0,h.add(_);const g=new te;g.position.set(0,.72,0),h.add(g);const p=new it(new Vt(.52,.6,.32),n);p.position.y=.32,p.castShadow=!0,g.add(p);const x=new it(new Vt(.54,.1,.34),i);x.position.y=.42,g.add(x);const M=new te;M.position.set(0,.76,-.04),g.add(M);const v=new it(new Pn(.23,1),a);v.castShadow=!0,M.add(v);const C=new it(new Vt(.32,.12,.14),o);C.position.set(0,.02,-.18),M.add(C);const b=y=>{const S=new te;S.position.set(y*.33,.52,0);const w=new it(new Vt(.15,.52,.15),n);w.position.y=-.22,w.castShadow=!0,S.add(w);const P=new it(new pi(.018,.014,1.35,5),c);return P.position.set(0,-.45,.48),P.rotation.x=1.25,S.add(P),S},E=b(-1),R=b(1);g.add(E,R),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,skiL:u,skiR:d,body:h,torsoGroup:g,armL:E,armR:R,headGroup:M}}update(t,e){this.root.position.copy(t.pos);const i=t.state==="AIRBORNE"?this._worldUp:t.surfaceNormal,n=t.state==="GRINDING"?22:t.state==="SURFING"?14:9;this._currentUp.lerp(i,Math.min(1,e*n)).normalize(),this._targetQuat.setFromUnitVectors(this._worldUp,this._currentUp),this.tiltGroup.quaternion.copy(this._targetQuat);const s=t.state==="GRINDING";if(s)this._grindTime+=e,this._wasGrinding=!0,this._lastRailYaw=t.railYaw,this._railExitOffset=0;else{if(this._wasGrinding){const E=(this._lastRailYaw||0)-t.yaw;this._railExitOffset=Math.atan2(Math.sin(E),Math.cos(E)),this._wasGrinding=!1}this._railExitOffset&&(this._railExitOffset*=Math.exp(-12*e),Math.abs(this._railExitOffset)<.002&&(this._railExitOffset=0)),this._grindTime=0}const a=t.grindSide||1,o=s?this.riderType==="skier"?a*1.42:-1.36:0;this._grindYaw+=(o-this._grindYaw)*Math.min(1,e*(s?18:14));const c=s?t.railYaw:t.yaw;if(this.spinGroup.rotation.y=c+(this._railExitOffset||0)+this._grindYaw,t.crashed){this._grindYaw=0,this._wasGrinding=!1,this._railExitOffset=0,this.clearRingTrick(),this._crashTumble.x+=e*7.5,this._crashTumble.z+=e*5.2,this.flipGroup.rotation.set(this._crashTumble.x,0,this._crashTumble.z);return}else this._crashTumble.set(0,0,0);const l=t.state==="AIRBORNE"?-t.trickFlipAngle:0,u=s?0:-t.carveLean*.42;this.flipGroup.rotation.set(l,0,u);const{body:d,torsoGroup:h,armL:f,armR:m,skiL:_,skiR:g,boardGroup:p,headGroup:x}=this.parts,M=s?.18+Math.sin(this._grindTime*11)*.025:0,v=t.crouchBounce*.22+(t.isGrabbing?.26:0)+M;d.position.y=-v;const C=s?Math.sin(this._grindTime*9.5)*.13-t.carveLean*.26:0,b=-t.tuckAmount*(this.riderType==="skier"?.68:.35);if(s&&this.riderType==="skier"?(h.rotation.x=-.14+C*.85,h.rotation.z=a*.08+Math.sin(this._grindTime*7.5)*.07):(h.rotation.x=b-(t.isGrabbing?.45:0)-(s?.16:0),h.rotation.z=C),x)if(s){const E=this.riderType==="snowboard"?-(1.08+this._grindYaw):-this._grindYaw;x.rotation.y=Math.max(-1.45,Math.min(1.45,E))}else x.rotation.y=this.riderType==="snowboard"?-.82:0;if(this.riderType==="snowboard")if(p.rotation.set(0,0,0),s)f.rotation.set(.18+C*.5,0,-1.32+C*1.1),m.rotation.set(-.18-C*.5,0,1.32+C*1.1);else if(t.isGrabbing)f.rotation.set(.7,0,-.35),m.rotation.set(.9,0,.45),p.rotation.z=.28;else if(t.state==="SURFING")f.rotation.set(.15,0,-1.05),m.rotation.set(-.15,0,1.05);else{const E=t.carveLean*.45;f.rotation.set(0,0,-.55-E),m.rotation.set(0,0,.55-E)}else if(s)_.rotation.set(0,0,0),g.rotation.set(0,0,0),f.rotation.set(.14+C*.55,0,-1.28+C*1.1),m.rotation.set(-.14-C*.55,0,1.28+C*1.1);else if(t.isGrabbing)t.activeGrabName==="SPREAD EAGLE"?(f.rotation.set(0,0,-1.45),m.rotation.set(0,0,1.45),_.rotation.set(0,.28,-.35),g.rotation.set(0,-.28,.35)):(f.rotation.set(.85,0,-.2),m.rotation.set(.85,0,.2),_.rotation.set(.25,-.38,.15),g.rotation.set(-.15,.38,-.15));else{const E=Math.max(0,t.tuckAmount);f.rotation.set(.4+E*.5,0,-.35+E*.25),m.rotation.set(.4+E*.5,0,.35-E*.25);const R=-t.carveLean*.25;_.rotation.set(0,0,R),g.rotation.set(0,0,R)}this._applyRingTrickFlourish(e)}_applyRingTrickFlourish(t){if(!this.ringTrick){this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0);return}this.ringTrick.elapsed+=t;const e=this.ringTrick.elapsed/this.ringTrick.duration;if(e>=1){this.clearRingTrick();return}const i=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,n=Math.sin(e*Math.PI),s=this.ringTrick.dir,a=this.ringTrick.id,{body:o,torsoGroup:c,armL:l,armR:u,skiL:d,skiR:h,boardGroup:f}=this.parts;this.flourishGroup.position.set(0,n*.45,0),this.flourishGroup.rotation.set(0,0,0),a==="cork360"?(this.flourishGroup.rotation.set(n*.48,s*i*Math.PI*2,s*n*.55),l.rotation.set(.9*n,0,-.85*n),u.rotation.set(.9*n,0,.85*n),o.position.y-=n*.16):a==="barrelRoll"?(this.flourishGroup.rotation.set(0,0,s*i*Math.PI*2),o.position.y-=n*.22,l.rotation.set(.6,0,-.2),u.rotation.set(.6,0,.2)):a==="tailWhip"?(this.flourishGroup.rotation.set(0,0,s*n*.16),l.rotation.set(0,0,-1.35*n),u.rotation.set(0,0,1.35*n),o.position.y+=n*.12,this.riderType==="snowboard"&&f?(f.rotation.y=s*i*Math.PI*2,f.rotation.z=n*.22):d&&h&&(d.rotation.y=s*i*Math.PI*2,h.rotation.y=-s*i*Math.PI*2)):a==="superman"?(this.flourishGroup.rotation.set(-n*.92,0,0),c.rotation.x-=n*.55,l.rotation.set(-2.65*n,0,.18*n),u.rotation.set(-2.65*n,0,-.18*n),this.riderType==="snowboard"&&f?f.rotation.x=n*.55:d&&h&&(d.rotation.x=n*.65,h.rotation.x=n*.65)):a==="heli720"?(this.flourishGroup.rotation.set(0,s*i*Math.PI*4,0),l.rotation.set(-.3,0,1.4*n),u.rotation.set(-.3,0,-1.4*n),d&&h&&(d.rotation.z=-.35*n,h.rotation.z=.35*n)):a==="mistyFlip"&&(this.flourishGroup.rotation.set(-i*Math.PI*2,s*i*Math.PI*2,s*n*.42),o.position.y-=n*.25,l.rotation.set(-1.1*n,0,.4),u.rotation.set(-1.1*n,0,-.4))}}class i0{constructor(t){this.scene=t,this.graphicsMode="enhanced",this.maxParticles=420,this.particles=[],this.cursor=0;const e=new Float32Array(this.maxParticles*3),i=new Float32Array(this.maxParticles*3);for(let a=0;a<this.maxParticles;a++)this.particles.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),e[a*3+1]=-9999;this.geo=new ae,this.geo.setAttribute("position",new ge(e,3)),this.geo.setAttribute("color",new ge(i,3)),this.classicSpriteTex=this._createSoftCircleTexture(),this.powderSpriteTex=Im(),this.sparkSpriteTex=Nm(),this.spriteTex=this.classicSpriteTex,this.mat=new Fs({size:1.35,map:this.powderSpriteTex,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,alphaTest:.02,blending:$i}),this.points=new wr(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.maxSparks=220,this.sparks=[],this.sparkCursor=0;const n=new Float32Array(this.maxSparks*3),s=new Float32Array(this.maxSparks*3);for(let a=0;a<this.maxSparks;a++)this.sparks.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),n[a*3+1]=-9999;this.sparkGeo=new ae,this.sparkGeo.setAttribute("position",new ge(n,3)),this.sparkGeo.setAttribute("color",new ge(s,3)),this.sparkMat=new Fs({size:1.25,map:this.sparkSpriteTex,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:Kn}),this.sparkPoints=new wr(this.sparkGeo,this.sparkMat),this.sparkPoints.frustumCulled=!1,this.sparkPoints.visible=!0,this.scene.add(this.sparkPoints),this._initSnowfall(),this.targetWeatherIntensity=0,this.weatherIntensity=0,this._initTrail(),this.surfSparkColor=3729663}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,e==="enhanced"?(this.mat.map=this.powderSpriteTex,this.mat.size=1.35,this.mat.needsUpdate=!0,this.sparkPoints.visible=!0):(this.mat.map=this.classicSpriteTex,this.mat.size=1.05,this.mat.needsUpdate=!0,this.sparkPoints.visible=!1)}setWeather(t){t==="clear"?this.targetWeatherIntensity=0:t==="light"?this.targetWeatherIntensity=.42:this.targetWeatherIntensity=1}setMapTheme(t){t&&(this.surfSparkColor=t.rampColors.edge,this.snowMat&&this.snowMat.color.setHex(t.snowColor??16777215))}_initSnowfall(){this.snowCount=650;const t=new Float32Array(this.snowCount*3);for(let e=0;e<this.snowCount;e++)t[e*3]=(Math.random()-.5)*115,t[e*3+1]=(Math.random()-.5)*62,t[e*3+2]=(Math.random()-.5)*115;this.snowGeo=new ae,this.snowGeo.setAttribute("position",new ge(t,3)),this.snowGeo.setDrawRange(0,0),this.snowMat=new Fs({color:16777215,map:this.spriteTex,size:.58,transparent:!0,opacity:0,depthWrite:!1,alphaTest:.02}),this.snowPoints=new wr(this.snowGeo,this.snowMat),this.snowPoints.frustumCulled=!1,this.scene.add(this.snowPoints)}_createSoftCircleTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.45,"rgba(240,250,255,0.75)"),i.addColorStop(1,"rgba(220,245,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),new Ys(t)}_initTrail(){this.trailMax=90,this.trailPts=new Array(this.trailMax);for(let e=0;e<this.trailMax;e++)this.trailPts[e]={x:0,y:0,z:0};this.trailHead=0,this.trailCount=0;const t=new Float32Array(this.trailMax*3);this.trailGeo=new ae,this.trailGeo.setAttribute("position",new ge(t,3)),this.trailMat=new ql({color:7139071,transparent:!0,opacity:.55}),this.trailLine=new $p(this.trailGeo,this.trailMat),this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this._trailTimer=0}reset(){const t=this.geo.attributes.position.array;for(let i=0;i<this.maxParticles;i++)this.particles[i].active=!1,t[i*3+1]=-9999;this.geo.attributes.position.needsUpdate=!0;const e=this.sparkGeo.attributes.position.array;for(let i=0;i<this.maxSparks;i++)this.sparks[i].active=!1,e[i*3+1]=-9999;this.sparkGeo.attributes.position.needsUpdate=!0,this.cursor=0,this.sparkCursor=0,this.trailHead=0,this.trailCount=0,this._trailTimer=0,this.trailGeo.setDrawRange(0,0)}spawn(t,e,i,n,s,a,o,c){const l=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,l.active=!0,l.x=t,l.y=e,l.z=i,l.vx=n,l.vy=s,l.vz=a,l.life=o,l.maxLife=o,l.r=(c>>16&255)/255,l.g=(c>>8&255)/255,l.b=(c&255)/255}spawnSpark(t,e,i,n,s,a,o,c){const l=this.sparks[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%this.maxSparks,l.active=!0,l.x=t,l.y=e,l.z=i,l.vx=n,l.vy=s,l.vz=a,l.life=o,l.maxLife=o,l.r=(c>>16&255)/255,l.g=(c>>8&255)/255,l.b=(c&255)/255}burstSparks(t,e,i,n=12){if(this.graphicsMode==="enhanced")for(let s=0;s<e;s++){const a=Math.random()*Math.PI*2,o=.2+Math.random()*.95,c=(.45+Math.random()*.9)*n;this.spawnSpark(t.x+(Math.random()-.5)*.65,t.y+(Math.random()-.5)*.45,t.z+(Math.random()-.5)*.65,Math.cos(a)*c,o*c,Math.sin(a)*c,.28+Math.random()*.36,s%3===0?16777215:i)}}burst(t,e,i,n=10){for(let s=0;s<e;s++){const a=Math.random()*Math.PI*2,o=.25+Math.random()*.9,c=(.35+Math.random()*.85)*n;this.spawn(t.x+(Math.random()-.5)*.8,t.y+(Math.random()-.5)*.5,t.z+(Math.random()-.5)*.8,Math.cos(a)*c,o*c,Math.sin(a)*c,.45+Math.random()*.55,i)}if(this.graphicsMode==="enhanced"&&i!==16777215&&i!==15661311){const s=Math.min(26,Math.max(8,Math.round(e*.65)));this.burstSparks(t,s,i,n*1.18)}}update(t,e){const i=t.pos,n=t.speed,s=this.graphicsMode==="enhanced";if(!t.crashed&&n>10){if(t.state==="GRINDING"){const l=t.railType==="log",u=l?14264179:16760379,d=l?16054783:16774064;for(let h=0;h<4;h++)this.spawn(i.x+(Math.random()-.5)*.25,i.y-.85,i.z+(Math.random()-.5)*.25,(Math.random()-.5)*7.5,2.2+Math.random()*4.2,t.vel.z*.15+3+Math.random()*4,.28+Math.random()*.24,h%2===0?u:d);if(s){const h=l?16757844:16764736,f=l?16771266:16775382;for(let m=0;m<4;m++)this.spawnSpark(i.x+(Math.random()-.5)*.22,i.y-.86,i.z+(Math.random()-.5)*.22,(Math.random()-.5)*10.5,3+Math.random()*5.8,t.vel.z*.2+4.5+Math.random()*6.5,.2+Math.random()*.22,m%2===0?h:f)}}else if(t.state==="SURFING"){const l=t.strafeSync>.35?4:2;for(let u=0;u<l;u++){const d=u%2===0?this.surfSparkColor:14088959;this.spawn(i.x+(Math.random()-.5)*.5,i.y-.65,i.z+.3,t.vel.x*.2+t.surfaceNormal.x*(3+Math.random()*4)+(Math.random()-.5)*3,t.surfaceNormal.y*(2+Math.random()*3.5),t.vel.z*.2+3+Math.random()*4,.35+Math.random()*.3,d)}if(s){const u=t.strafeSync>.35?3:2;for(let d=0;d<u;d++)this.spawnSpark(i.x+(Math.random()-.5)*.45,i.y-.66,i.z+.35,t.vel.x*.24+t.surfaceNormal.x*(4+Math.random()*4.5)+(Math.random()-.5)*3.5,t.surfaceNormal.y*(2.6+Math.random()*3.8),t.vel.z*.28+5+Math.random()*5.5,.24+Math.random()*.22,d%2===0?this.surfSparkColor:15006975)}}else if(t.state==="GROUND"){const l=Math.abs(t.carveLean),u=l>.35?3:1;for(let d=0;d<u;d++){const h=-Math.sign(t.carveLean||Math.random()-.5);this.spawn(i.x+(Math.random()-.5)*.7,i.y-.72,i.z+.4,t.vel.x*.15+h*(2.5+l*5.5)+(Math.random()-.5)*2,1.8+Math.random()*3,t.vel.z*.15+2.5+Math.random()*3,.35+Math.random()*.35,15661311)}}}const a=this.geo.attributes.position.array,o=this.geo.attributes.color.array;for(let l=0;l<this.maxParticles;l++){const u=this.particles[l];if(!u.active)continue;if(u.life-=e,u.life<=0){u.active=!1,a[l*3+1]=-9999;continue}u.vy-=14*e,u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e;const d=u.life/u.maxLife;a[l*3]=u.x,a[l*3+1]=u.y,a[l*3+2]=u.z,o[l*3]=u.r*d,o[l*3+1]=u.g*d,o[l*3+2]=u.b*d}if(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,s){const l=this.sparkGeo.attributes.position.array,u=this.sparkGeo.attributes.color.array,d=Math.max(0,1-1.8*e);let h=!1;for(let f=0;f<this.maxSparks;f++){const m=this.sparks[f];if(!m.active)continue;if(h=!0,m.life-=e,m.life<=0){m.active=!1,l[f*3+1]=-9999;continue}m.vx*=d,m.vz*=d,m.vy=m.vy*d-12.5*e,m.x+=m.vx*e,m.y+=m.vy*e,m.z+=m.vz*e;const _=m.life/m.maxLife,g=_*(.75+.55*_);l[f*3]=m.x,l[f*3+1]=m.y,l[f*3+2]=m.z,u[f*3]=m.r*g,u[f*3+1]=m.g*g,u[f*3+2]=m.b*g}h&&(this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0)}this.weatherIntensity+=(this.targetWeatherIntensity-this.weatherIntensity)*Math.min(1,e*.85);const c=Math.round(this.weatherIntensity*this.snowCount);if(this.snowGeo.setDrawRange(0,c),this.snowMat.opacity=Math.min(.85,this.weatherIntensity*.9),this.snowMat.size=.48+this.weatherIntensity*.24,c>0){const l=this.snowGeo.attributes.position.array,u=1.6+this.weatherIntensity*5.2,d=1+this.weatherIntensity*.85;for(let h=0;h<c;h++){let f=l[h*3],m=l[h*3+1],_=l[h*3+2];m-=(4.4+h%5*.65)*d*e,f+=(Math.sin(m*.25+h)*1.4-u)*e,f-i.x>57?f-=114:f-i.x<-57&&(f+=114),m-i.y>31?m-=62:m-i.y<-31&&(m+=62),_-i.z>57?_-=114:_-i.z<-57&&(_+=114),l[h*3]=f,l[h*3+1]=m,l[h*3+2]=_}this.snowGeo.attributes.position.needsUpdate=!0}if(this._trailTimer+=e,this._trailTimer>=.024&&!t.crashed){this._trailTimer=0;const l=this.trailPts[this.trailHead];l.x=i.x,l.y=i.y-.72,l.z=i.z,this.trailHead=(this.trailHead+1)%this.trailMax,this.trailCount<this.trailMax&&this.trailCount++;const u=this.trailGeo.attributes.position.array,d=this.trailCount<this.trailMax?0:this.trailHead;for(let h=0;h<this.trailCount;h++){const f=this.trailPts[(d+h)%this.trailMax];u[h*3]=f.x,u[h*3+1]=f.y,u[h*3+2]=f.z}this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.setDrawRange(0,this.trailCount),t.state==="GRINDING"?(this.trailMat.color.setHex(t.railType==="log"?14264179:16760379),this.trailMat.opacity=.88):t.state==="SURFING"?(this.trailMat.color.setHex(this.surfSparkColor),this.trailMat.opacity=.85):t.state==="AIRBORNE"&&t.strafeSync>.3?(this.trailMat.color.setHex(5111736),this.trailMat.opacity=.72):(this.trailMat.color.setHex(14085887),this.trailMat.opacity=.38)}}}class n0{constructor(){this.ctx=null,this.enabled=!0,this.initialized=!1,this.windGain=null,this.windFilter=null,this.carveGain=null,this.carveFilter=null,this.surfGain=null,this.surfOsc1=null,this.surfOsc2=null}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.5:0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let c=0;c<e;c++)n[c]=Math.random()*2-1;const s=this.ctx.createBufferSource();s.buffer=i,s.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=320,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,s.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),s.start();const a=this.ctx.createBufferSource();a.buffer=i,a.loop=!0,this.carveFilter=this.ctx.createBiquadFilter(),this.carveFilter.type="bandpass",this.carveFilter.frequency.value=1300,this.carveFilter.Q.value=1.4,this.carveGain=this.ctx.createGain(),this.carveGain.gain.value=0,a.connect(this.carveFilter),this.carveFilter.connect(this.carveGain),this.carveGain.connect(this.masterGain),a.start(),this.surfOsc1=this.ctx.createOscillator(),this.surfOsc2=this.ctx.createOscillator(),this.surfOsc1.type="triangle",this.surfOsc2.type="sine",this.surfOsc1.frequency.value=220,this.surfOsc2.frequency.value=330;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=950,this.surfGain=this.ctx.createGain(),this.surfGain.gain.value=0,this.surfOsc1.connect(o),this.surfOsc2.connect(o),o.connect(this.surfGain),this.surfGain.connect(this.masterGain),this.surfOsc1.start(),this.surfOsc2.start(),this.initialized=!0}setEnabled(t){this.enabled=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.05)}updateContinuous(t,e){if(!this.initialized||!this.ctx)return;const i=this.ctx.currentTime;if(!e||t.crashed){this.windGain.gain.setTargetAtTime(0,i,.12),this.carveGain.gain.setTargetAtTime(0,i,.08),this.surfGain.gain.setTargetAtTime(0,i,.08);return}const n=Math.min(1,t.speed/82);if(this.windGain.gain.setTargetAtTime(.03+n*.24,i,.08),this.windFilter.frequency.setTargetAtTime(240+n*1650,i,.08),t.state==="GRINDING"){const s=t.railType==="log";this.carveGain.gain.setTargetAtTime(.16,i,.04),this.carveFilter.frequency.setTargetAtTime(s?750:3200,i,.04);const a=s?145+n*60:410+n*190;this.surfOsc1.frequency.setTargetAtTime(a,i,.05),this.surfOsc2.frequency.setTargetAtTime(a*(s?1.2:1.5),i,.05),this.surfGain.gain.setTargetAtTime(s?.07:.11,i,.05)}else if(t.state==="GROUND"){const s=.2+Math.abs(t.carveLean)*.8;this.carveGain.gain.setTargetAtTime(n*s*.18,i,.05),this.carveFilter.frequency.setTargetAtTime(900+s*1400,i,.05),this.surfGain.gain.setTargetAtTime(0,i,.08)}else if(t.state==="SURFING"){const s=.45+t.strafeSync*.55;this.carveGain.gain.setTargetAtTime(n*.11,i,.05),this.carveFilter.frequency.setTargetAtTime(2400+n*1400,i,.05);const a=185+n*240+t.strafeSync*65;this.surfOsc1.frequency.setTargetAtTime(a,i,.06),this.surfOsc2.frequency.setTargetAtTime(a*1.498,i,.06),this.surfGain.gain.setTargetAtTime(.05+s*.12,i,.06)}else if(this.carveGain.gain.setTargetAtTime(0,i,.06),t.strafeSync>.25){const s=320+n*220;this.surfOsc1.frequency.setTargetAtTime(s,i,.06),this.surfOsc2.frequency.setTargetAtTime(s*1.25,i,.06),this.surfGain.gain.setTargetAtTime(t.strafeSync*.06,i,.08)}else this.surfGain.gain.setTargetAtTime(0,i,.08)}_playTone(t,e,i,n="sine",s=.16,a=0){if(!this.initialized||!this.enabled||!this.ctx)return;const o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+i),l.gain.setValueAtTime(.001,o),l.gain.linearRampToValueAtTime(s,o+.015),l.gain.exponentialRampToValueAtTime(.001,o+i),c.connect(l),l.connect(this.masterGain),c.start(o),c.stop(o+i+.02)}playJump(){this._playTone(150,320,.14,"triangle",.15)}playSurfCatch(t=1){const e=360*Math.pow(1.08,Math.min(t,6));this._playTone(e,e*1.25,.18,"sine",.16,0),this._playTone(e*1.5,e*1.5,.22,"triangle",.12,.05)}playRingBoost(){this._playTone(523.25,587.33,.14,"sine",.18,0),this._playTone(659.25,783.99,.18,"sine",.16,.05),this._playTone(1046.5,1174.6,.28,"triangle",.14,.1)}playTrickPop(){this._playTone(440,660,.11,"sine",.11)}playRailLock(t="steel"){t==="log"?this._playTone(170,120,.11,"triangle",.18,0):(this._playTone(620,880,.09,"triangle",.16,0),this._playTone(1240,960,.11,"sine",.1,.02))}playTrailGate(t=1){const e=[523.25,587.33,659.25,783.99,880,1046.5,1174.66],i=e[Math.min(t-1,e.length-1)];this._playTone(i,i*1.06,.14,"triangle",.14,0),this._playTone(i*1.5,i*1.5,.16,"sine",.08,.04)}playTrickBanked(t=1){const e=[392,493.88,587.33,783.99],i=Math.min(1.4,.95+t*.08);e.forEach((n,s)=>{this._playTone(n*i,n*i,.2,"triangle",.13,s*.045)})}playCrash(){this._playTone(140,36,.38,"sawtooth",.25),this._playTone(90,28,.45,"triangle",.22,.04)}}const al="alpine_surf_records_v1";class s0{constructor(){this.currentMapId="glacier",this.graphicsMode="enhanced",this.el={hud:document.getElementById("hud"),menuOverlay:document.getElementById("menu-overlay"),pauseOverlay:document.getElementById("pause-overlay"),crashOverlay:document.getElementById("crash-overlay"),speedVignette:document.getElementById("speed-vignette"),speedLines:document.getElementById("speed-lines"),score:document.getElementById("hud-score"),best:document.getElementById("hud-best"),distance:document.getElementById("hud-distance"),mult:document.getElementById("hud-mult"),mapTag:document.getElementById("hud-map-tag"),riderTag:document.getElementById("hud-rider-tag"),surfBadge:document.getElementById("surf-badge"),surfBadgeText:document.getElementById("surf-badge-text"),stagePill:document.getElementById("stage-pill"),trickBanner:document.getElementById("trick-banner"),trickPoints:document.getElementById("trick-points"),trickNames:document.getElementById("trick-names"),railPopMeter:document.getElementById("rail-pop-meter"),railPopKey:document.getElementById("rail-pop-key"),railPopStatus:document.getElementById("rail-pop-status"),railPopFill:document.getElementById("rail-pop-fill"),railPopMarker:document.getElementById("rail-pop-marker"),eventFeed:document.getElementById("event-feed"),speedKmh:document.getElementById("hud-speed-kmh"),speedUps:document.getElementById("hud-speed-ups"),speedBar:document.getElementById("hud-speed-bar"),syncLabel:document.getElementById("hud-sync-label"),syncFill:document.getElementById("hud-sync-fill"),kvQ:document.getElementById("kv-q"),kvA:document.getElementById("kv-a"),kvW:document.getElementById("kv-w"),kvS:document.getElementById("kv-s"),kvD:document.getElementById("kv-d"),kvE:document.getElementById("kv-e"),kvSp:document.getElementById("kv-sp"),mouseLockHint:document.getElementById("mouse-lock-hint"),controlsMini:document.getElementById("controls-mini"),menuBestScore:document.getElementById("menu-best-score"),menuTopSpeed:document.getElementById("menu-top-speed"),btnRiderSnowboard:document.getElementById("btn-rider-snowboard"),btnRiderSkier:document.getElementById("btn-rider-skier"),btnGraphicsToggle:document.getElementById("btn-graphics-toggle"),btnSoundToggle:document.getElementById("btn-sound-toggle"),crashReason:document.getElementById("crash-reason"),crashHeadline:document.getElementById("crash-headline"),crashScore:document.getElementById("crash-score"),crashDistance:document.getElementById("crash-distance"),crashSpeed:document.getElementById("crash-speed"),crashCombo:document.getElementById("crash-combo"),newRecordBadge:document.getElementById("new-record-badge")},this.records=this._loadRecords(),this.syncMenuRecords()}_loadRecords(){const t={bestScore:0,topSpeedKmh:0,maps:{}};try{const e=localStorage.getItem(al);if(e){const i=JSON.parse(e);t.bestScore=i.bestScore||0,t.topSpeedKmh=i.topSpeedKmh||0,t.maps=i.maps||{},!t.maps.glacier&&t.bestScore>0&&(t.maps.glacier={bestScore:t.bestScore,topSpeedKmh:t.topSpeedKmh})}}catch{}for(const e of tl)t.maps[e]||(t.maps[e]={bestScore:0,topSpeedKmh:0});return t}_saveRecords(){try{localStorage.setItem(al,JSON.stringify(this.records))}catch{}}getMapRecord(t=this.currentMapId){return this.records.maps[t]||(this.records.maps[t]={bestScore:0,topSpeedKmh:0}),this.records.maps[t]}setSelectedMap(t){this.currentMapId=t;const e=pe[t]||pe.glacier;this.el.mapTag&&(this.el.mapTag.textContent=e.name),document.querySelectorAll(".map-card").forEach(i=>{i.classList.toggle("active",i.dataset.map===t)}),this.syncMenuRecords()}syncMenuRecords(){const t=this.getMapRecord(this.currentMapId);this.el.menuBestScore.textContent=Math.floor(t.bestScore).toLocaleString(),this.el.menuTopSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.best.textContent=Math.floor(t.bestScore).toLocaleString();for(const e of tl){const i=document.querySelector(`[data-map-best="${e}"]`);i&&(i.textContent=Math.floor(this.getMapRecord(e).bestScore).toLocaleString())}}setSelectedRider(t){this.el.btnRiderSnowboard.classList.toggle("active",t==="snowboard"),this.el.btnRiderSkier.classList.toggle("active",t==="skier"),this.el.riderTag.textContent=t==="skier"?"SKIER":"SNOWBOARD"}setSoundButton(t){this.el.btnSoundToggle.textContent=t?"🔊 AUDIO ON":"🔇 AUDIO OFF"}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced",i=e==="enhanced";this.graphicsMode=e,this.el.btnGraphicsToggle&&(this.el.btnGraphicsToggle.textContent=i?"✨ ENHANCED GFX":"🧱 CLASSIC GFX",this.el.btnGraphicsToggle.classList.toggle("is-enhanced",i)),this.el.speedLines&&(this.el.speedLines.classList.toggle("enhanced",i),i||(this.el.speedLines.style.opacity="0")),this.el.hud&&(this.el.hud.classList.toggle("gfx-enhanced",i),this.el.hud.classList.toggle("gfx-classic",!i)),document.body.classList.toggle("gfx-enhanced",i),document.body.classList.toggle("gfx-classic",!i)}showScreen(t){this.el.menuOverlay.classList.toggle("hidden",t!=="menu"),this.el.pauseOverlay.classList.toggle("hidden",t!=="paused"),this.el.crashOverlay.classList.toggle("hidden",t!=="crashed"),this.el.hud.classList.toggle("hidden",t==="menu"),t==="menu"&&(this.syncMenuRecords(),this.el.speedVignette.style.opacity="0",this.el.speedLines&&(this.el.speedLines.style.opacity="0"))}setPointerLocked(t){this.el.mouseLockHint.classList.toggle("locked",t),this.el.mouseLockHint.textContent=t?"Mouse Surf LOCKED (ESC to release)":"Click canvas for Mouse Surf"}toggleControlsHint(){this.el.controlsMini.classList.toggle("hidden")}pushToast(t,e="cyan"){const i=document.createElement("div");for(i.className=`event-toast ${e}`,i.textContent=t,this.el.eventFeed.appendChild(i);this.el.eventFeed.children.length>4;)this.el.eventFeed.removeChild(this.el.eventFeed.firstChild);setTimeout(()=>{i.remove()},1400)}showCrashSummary(t){const e=Math.floor(t.score),i=this.getMapRecord(this.currentMapId),n=e>i.bestScore&&e>0;e>i.bestScore&&(i.bestScore=e),t.topSpeedKmh>i.topSpeedKmh&&(i.topSpeedKmh=t.topSpeedKmh),e>this.records.bestScore&&(this.records.bestScore=e),t.topSpeedKmh>this.records.topSpeedKmh&&(this.records.topSpeedKmh=t.topSpeedKmh),this._saveRecords();const s=(pe[this.currentMapId]||pe.glacier).name,a=["YARD SALE!","POWDER NAP!","TOMAHAWKED!","EDGE CAUGHT!"];this.el.crashReason.textContent=`${s} · ${t.crashReason||"WIPEOUT"}`,this.el.crashHeadline.textContent=a[e%a.length],this.el.crashScore.textContent=e.toLocaleString(),this.el.crashDistance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.crashSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.crashCombo.textContent=t.bestCombo.toLocaleString(),this.el.newRecordBadge.classList.toggle("hidden",!n),this.showScreen("crashed")}update(t,e,i=null){const n=Math.floor(t.score),s=this.getMapRecord(this.currentMapId);if(this.el.score.textContent=n.toLocaleString(),this.el.best.textContent=Math.max(n,Math.floor(s.bestScore)).toLocaleString(),this.el.distance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.mult.textContent=`${t.comboMultiplier.toFixed(1)}x`,this.el.stagePill)if(i){this.el.stagePill.classList.remove("hidden");const d=i.weather==="medium"?" · ❄️ SNOWFALL":i.weather==="light"?" · 🌨️ FLURRIES":"";if(i.staged){const h=i.zone==="surf";if(this.el.stagePill.classList.toggle("is-surf",h),h){const f=i.surfTheme==="LAVA RIFT"?"🔥":i.surfTheme==="NEON VOID"?"⚡":i.surfTheme==="AURORA ABYSS"?"🌌":"☁️";this.el.stagePill.textContent=`${f} LV.${i.stageNum} · ${i.surfTheme}${d}`}else{const f=i.downhillTheme||"DOWNHILL",m=f==="TERRAIN PARK"?"🏂":f==="BOULDER RUN"?"🪨":f==="POWDER BOWL"?"🏔️":f==="CHUTE SLALOM"?"❄️":"🌲";this.el.stagePill.textContent=`${m} LV.${i.stageNum} · ${f}${d}`}}else this.el.stagePill.classList.toggle("is-surf",i.stageNum>=3),this.el.stagePill.textContent=`⛰️ ZONE LV.${i.stageNum}${d}`}else this.el.stagePill.classList.add("hidden");const a=Math.round(t.speed*3.6),o=Math.round(t.speed*ne.UPS_SCALE);this.el.speedKmh.textContent=a,this.el.speedUps.textContent=o;const c=Math.min(100,t.speed/76*100);this.el.speedBar.style.width=`${c}%`;const l=Math.max(0,Math.min(1,(t.speed-36)/38));if(this.el.speedVignette.style.opacity=l.toFixed(2),this.el.speedLines)if(this.graphicsMode==="enhanced"&&a>54){const d=Math.max(0,Math.min(.55,(a-54)/210));this.el.speedLines.style.opacity=d.toFixed(2)}else this.el.speedLines.style.opacity="0";if(t.state==="GRINDING"){if(this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent=`${t.railType==="log"?"🪵":"⚡"} ${t.railLabel||"RAIL GRIND"} · POP TO EXIT`,this.el.railPopMeter){const d=Math.max(0,Math.min(1,t.railProgress||0)),h=(d*100).toFixed(1),f=d>=.7,m=d>=.45&&!f;this.el.railPopMeter.classList.remove("hidden"),this.el.railPopMeter.classList.toggle("in-perfect",f),this.el.railPopMeter.classList.toggle("in-good",m),this.el.railPopKey.textContent=e.isMobile?"POP":"SPACE",this.el.railPopStatus.textContent=f?"★ PERFECT!":m?"GOOD!":"WAIT...",this.el.railPopFill.style.width=`${h}%`,this.el.railPopMarker.style.left=`${h}%`}}else if(t.state==="SURFING"){this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden");const d=e.isMobile?t.surfFaceSide>0?"HOLD LEFT ◀":"HOLD RIGHT ▶":t.surfFaceSide>0?"HOLD A ◀":"HOLD D ▶";this.el.surfBadgeText.textContent=t.strafeSync>.45?`SURF LOCKED · ${d}`:`SURF RAMP · ${d}`}else t.state==="AIRBORNE"&&t.strafeSync>.45?(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent="AIR-STRAFE BOOST"):(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.add("hidden"));if(t.state==="GRINDING"&&t.grindPoints>15){this.el.trickBanner.classList.remove("hidden");const d=Math.round(t.grindPoints*t.comboMultiplier);this.el.trickPoints.textContent=`+${d.toLocaleString()}`,this.el.trickNames.textContent=t.railLabel||(t.railType==="log"?"FOREST LOG SLIDE":"PARK RAIL GRIND")}else{const d=t.getLiveTrickSummary();d?(this.el.trickBanner.classList.remove("hidden"),this.el.trickPoints.textContent=`+${d.points.toLocaleString()}`,this.el.trickNames.textContent=d.labels.slice(-3).join(" · ")):this.el.trickBanner.classList.add("hidden")}const u=Math.round(t.strafeSync*100);this.el.syncFill.style.width=`${u}%`,t.state==="GRINDING"?this.el.syncLabel.textContent=t.railType==="log"?"LOG GRIND":"RAIL GRIND":t.state==="SURFING"?this.el.syncLabel.textContent=u>50?"RAMP LOCK":"STRAFE IN":t.state==="AIRBORNE"?this.el.syncLabel.textContent=u>35?`AIR SYNC ${u}%`:"AIRBORNE":this.el.syncLabel.textContent=t.tuckAmount>.5?"TUCKING":"CARVING",this.el.kvQ.classList.toggle("active",e.turnLeft),this.el.kvA.classList.toggle("active",e.left),this.el.kvW.classList.toggle("active",e.forward),this.el.kvS.classList.toggle("active",e.back),this.el.kvD.classList.toggle("active",e.right),this.el.kvE.classList.toggle("active",e.turnRight),this.el.kvSp.classList.toggle("active",e.jump)}}class r0{constructor(t,e){this.canvas=t,this.onModeChange=e,this.isMobile=this._detectMobile(),this.enabled=!1,this.stickTouchId=null,this.anchorX=0,this.anchorY=0,this.axisX=0,this.axisY=0,this.hasTouchedOnce=!1,this.lastTapTime=0,this.jumpQueued=!1,this.popHeld=!1,this.grabHeld=!1,this.maxRadius=56,this.deadzone=8,this.appEl=document.getElementById("app")||document.body,this.padEl=document.getElementById("touch-pad-visual"),this.knobEl=document.getElementById("touch-knob"),this.actionBtnsEl=document.getElementById("mobile-action-btns"),this.hintEl=document.getElementById("mobile-touch-hint"),this.btnPop=document.getElementById("btn-touch-pop"),this.btnGrab=document.getElementById("btn-touch-grab"),this._applyBodyClass(),this._bindEvents()}_detectMobile(){const t=window.matchMedia&&(window.matchMedia("(any-pointer: coarse)").matches||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches),e=!!(navigator.userAgentData&&navigator.userAgentData.mobile),i=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window,n=/Android|Pixel|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent||"");return!!(t||e||n||i&&Math.min(window.innerWidth,window.innerHeight)<=1024)}_applyBodyClass(){document.body.classList.toggle("is-mobile",this.isMobile),document.body.classList.toggle("force-desktop",!this.isMobile)}setMobileMode(t){this.isMobile!==t&&(this.isMobile=t,this._applyBodyClass(),this.setPlaying(this.enabled),this.onModeChange&&this.onModeChange(this.isMobile))}_activateMobileMode(){this.isMobile||this.setMobileMode(!0)}setPlaying(t){this.enabled=t,t||this.resetStick();const e=t&&this.isMobile;this.actionBtnsEl&&this.actionBtnsEl.classList.toggle("hidden",!e),this.hintEl&&this.hintEl.classList.toggle("hidden",!e||this.hasTouchedOnce)}resetStick(){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.popHeld=!1,this.grabHeld=!1,this.jumpQueued=!1,this.padEl&&this.padEl.classList.add("hidden"),this.btnPop&&this.btnPop.classList.remove("pressed"),this.btnGrab&&this.btnGrab.classList.remove("pressed")}_isInteractiveTarget(t){return!t||typeof t.closest!="function"?!1:!!t.closest("button, .overlay, .mobile-hud-actions, .mobile-action-btns")}_bindEvents(){window.addEventListener("touchstart",()=>this._activateMobileMode(),{passive:!0}),window.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&this._activateMobileMode()},{passive:!0}),this.appEl.addEventListener("touchstart",e=>{if(this._activateMobileMode(),!this.enabled||this._isInteractiveTarget(e.target))return;e.preventDefault(),this.hasTouchedOnce||(this.hasTouchedOnce=!0,this.hintEl&&this.hintEl.classList.add("hidden"));const i=performance.now();if(e.changedTouches.length>0&&this.stickTouchId===null){const n=e.changedTouches[0];this.stickTouchId=n.identifier,this.anchorX=n.clientX,this.anchorY=n.clientY,this.axisX=0,this.axisY=0,this._updateVisual(0,0),this.padEl&&this.padEl.classList.remove("hidden"),i-this.lastTapTime<260?(this.jumpQueued=!0,this.lastTapTime=0):this.lastTapTime=i}},{passive:!1}),this.appEl.addEventListener("touchmove",e=>{if(!(!this.enabled||this.stickTouchId===null)){e.preventDefault();for(let i=0;i<e.changedTouches.length;i++){const n=e.changedTouches[i];if(n.identifier!==this.stickTouchId)continue;let s=n.clientX-this.anchorX,a=n.clientY-this.anchorY;const o=Math.hypot(s,a);if(o>this.maxRadius){const l=o-this.maxRadius;this.anchorX+=s/o*l,this.anchorY+=a/o*l,s=n.clientX-this.anchorX,a=n.clientY-this.anchorY}const c=Math.min(o,this.maxRadius);if(c<=this.deadzone)this.axisX=0,this.axisY=0;else{const l=(c-this.deadzone)/(this.maxRadius-this.deadzone),u=s/(c||1),d=a/(c||1);this.axisX=Math.max(-1,Math.min(1,u*l)),this.axisY=Math.max(-1,Math.min(1,-d*l))}this._updateVisual(s,a);break}}},{passive:!1});const t=e=>{if(this.stickTouchId!==null){for(let i=0;i<e.changedTouches.length;i++)if(e.changedTouches[i].identifier===this.stickTouchId){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.padEl&&this.padEl.classList.add("hidden");break}}};if(window.addEventListener("touchend",t,{passive:!0}),window.addEventListener("touchcancel",t,{passive:!0}),this.btnPop){this.btnPop.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.popHeld=!0,this.jumpQueued=!0,this.btnPop.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.popHeld=!1,this.btnPop.classList.remove("pressed")};this.btnPop.addEventListener("touchend",e,{passive:!0}),this.btnPop.addEventListener("touchcancel",e,{passive:!0})}if(this.btnGrab){this.btnGrab.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.grabHeld=!0,this.btnGrab.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.grabHeld=!1,this.btnGrab.classList.remove("pressed")};this.btnGrab.addEventListener("touchend",e,{passive:!0}),this.btnGrab.addEventListener("touchcancel",e,{passive:!0})}}_updateVisual(t,e){!this.padEl||!this.knobEl||(this.padEl.style.left=`${this.anchorX}px`,this.padEl.style.top=`${this.anchorY}px`,this.knobEl.style.transform=`translate(${t}px, ${e}px)`)}consumeJump(){const t=this.jumpQueued;return this.jumpQueued=!1,t}}const jl="alpine_surf_graphics_v1",ol={"TIMBERLINE GLADES":{top:1461908,mid:7125229,horizon:16769202,bg:8175081,fog:11195375,fogMul:1,hemiSky:15135999,hemiGround:6059409,hemiInt:.96,sun:16772048,sunInt:1.95,sunDir:[.46,.36,-.81],aurora:!1},"TERRAIN PARK":{top:1005240,mid:5813749,horizon:15136255,bg:6733045,fog:12444410,fogMul:.88,hemiSky:15792639,hemiGround:6192542,hemiInt:1.05,sun:16775920,sunInt:2.1,sunDir:[.34,.62,-.71],aurora:!1},"BOULDER RUN":{top:2503272,mid:12411492,horizon:16762493,bg:12087406,fog:14720386,fogMul:1.02,hemiSky:16767164,hemiGround:5849682,hemiInt:.94,sun:16757606,sunInt:2.05,sunDir:[.58,.24,-.78],aurora:!1},"POWDER BOWL":{top:1726105,mid:8571378,horizon:15399167,bg:9490677,fog:12773114,fogMul:.94,hemiSky:15137023,hemiGround:6195627,hemiInt:1.06,sun:15923967,sunInt:1.92,sunDir:[-.36,.52,-.77],aurora:!1},"CHUTE SLALOM":{top:794954,mid:2247813,horizon:8037583,bg:2444157,fog:4550300,fogMul:1.12,hemiSky:10405631,hemiGround:2572126,hemiInt:.88,sun:13362175,sunInt:1.48,sunDir:[-.48,.28,-.83],aurora:!1},"CLOUD CHASM":{top:1860536,mid:7718903,horizon:16774628,bg:9097463,fog:13232378,fogMul:.78,hemiSky:16120831,hemiGround:9418966,hemiInt:1.1,sun:16774880,sunInt:2.08,sunDir:[.28,.48,-.83],aurora:!1},"NEON VOID":{top:591652,mid:2495570,horizon:10891147,bg:1773371,fog:3545438,fogMul:1,hemiSky:9224959,hemiGround:4856417,hemiInt:.92,sun:16747744,sunInt:1.55,sunDir:[.22,.26,-.94],aurora:!1},"LAVA RIFT":{top:2034456,mid:8003358,horizon:16743209,bg:6035996,fog:9515298,fogMul:1.08,hemiSky:16757632,hemiGround:5511186,hemiInt:.96,sun:16749629,sunInt:1.95,sunDir:[.42,.22,-.88],aurora:!1},"AURORA ABYSS":{top:200476,mid:600635,horizon:1797483,bg:533040,fog:998218,fogMul:.98,hemiSky:9437151,hemiGround:1587274,hemiInt:.94,sun:7602132,sunInt:1.48,sunDir:[-.25,.34,-.91],aurora:!0},"HALFPIPE CANYON":{top:1724316,mid:14719594,horizon:16767400,bg:14262908,fog:15251600,fogMul:.96,hemiSky:16770764,hemiGround:7230532,hemiInt:.98,sun:16765082,sunInt:2,sunDir:[.5,.4,-.77],aurora:!1},"RAIL YARD":{top:2375802,mid:8365780,horizon:14674162,bg:9087176,fog:11847384,fogMul:.9,hemiSky:15397114,hemiGround:5925504,hemiInt:1,sun:16774368,sunInt:1.9,sunDir:[.3,.55,-.78],aurora:!1},"GLACIER MOGULS":{top:1007528,mid:7328498,horizon:15138047,bg:8838388,fog:12447480,fogMul:.92,hemiSky:14744575,hemiGround:5936816,hemiInt:1.08,sun:15793407,sunInt:2,sunDir:[-.3,.5,-.81],aurora:!1},"MEGA AIRLINE":{top:675008,mid:5223679,horizon:16777215,bg:6077695,fog:13495039,fogMul:.8,hemiSky:16317695,hemiGround:8037580,hemiInt:1.12,sun:16777215,sunInt:2.3,sunDir:[.2,.75,-.63],aurora:!1},"BIRCH RUN":{top:2775702,mid:14725232,horizon:16769696,bg:13611128,fog:14731416,fogMul:1,hemiSky:16773328,hemiGround:8022600,hemiInt:.98,sun:16767120,sunInt:1.98,sunDir:[.55,.32,-.77],aurora:!1},"NIGHT SLALOM":{top:265252,mid:1192042,horizon:4880568,bg:926800,fog:1850480,fogMul:1.1,hemiSky:10273023,hemiGround:1715276,hemiInt:.86,sun:12113151,sunInt:1.4,sunDir:[-.4,.4,-.82],aurora:!0},"SKY BRIDGE":{top:3829440,mid:16759178,horizon:16770216,bg:15775888,fog:16767144,fogMul:.8,hemiSky:16773336,hemiGround:11569784,hemiInt:1.08,sun:16767114,sunInt:2.1,sunDir:[.3,.42,-.85],aurora:!1},"CRYSTAL CANYON":{top:1707850,mid:5913264,horizon:8052976,bg:3811964,fog:5917336,fogMul:.95,hemiSky:13680895,hemiGround:3811944,hemiInt:.98,sun:15251711,sunInt:1.7,sunDir:[-.3,.45,-.84],aurora:!1},"STORM ABYSS":{top:461338,mid:1976912,horizon:4876952,bg:1317944,fog:2766936,fogMul:1.05,hemiSky:8035544,hemiGround:1712704,hemiInt:.85,sun:9230591,sunInt:1.35,sunDir:[.1,.3,-.95],aurora:!1},"GOLDEN SPIRAL":{top:3809376,mid:12607532,horizon:16758848,bg:12083248,fog:14714944,fogMul:.96,hemiSky:16763024,hemiGround:6961704,hemiInt:.98,sun:16754248,sunInt:2.05,sunDir:[.55,.2,-.81],aurora:!1},"ZERO-G RINGS":{top:131598,mid:1314922,horizon:2779802,bg:526394,fog:1315930,fogMul:1,hemiSky:10529023,hemiGround:1710666,hemiInt:.9,sun:12099839,sunInt:1.5,sunDir:[-.2,.35,-.91],aurora:!0}};function a0(){try{const r=localStorage.getItem(jl);if(r==="classic"||r==="enhanced")return r}catch{}return"enhanced"}class o0{constructor(){var t,e,i,n;this.canvas=document.getElementById("game-canvas"),this.gameState="menu",this.selectedRider="snowboard",this.selectedMap="gauntlet",this.graphicsMode=a0(),this.currentEnvMap=null,this._activeMoodKey=null,this._targetTop=new pt,this._targetMid=new pt,this._targetHorizon=new pt,this._targetBg=new pt,this._targetFog=new pt,this._targetHemiSky=new pt,this._targetHemiGround=new pt,this._targetSun=new pt,this._targetSunDir=new N(.46,.36,-.81).normalize(),this._curSunDir=new N(.46,.36,-.81).normalize(),this.touch=new r0(this.canvas,s=>{this._applyMobilePerformanceTuning(),this._syncModeButton(s)}),this._initRendererAndScene(),this._initLightingAndSky(),this._initPostProcessing(),this.terrain=new Ym(this.scene),this.course=new Qm(this.scene,this.terrain),this.physics=new t0(this.terrain,this.course),this.rider=new e0(this.scene),this.particles=new i0(this.scene),this.sound=new n0,this.hud=new s0,this.keys=new Set,this.mouseButtons=new Set,this.mouseDeltaX=0,this.jumpQueued=!1,this.pointerLocked=!1,this.camPos=new N(0,12,16),this.camLookAt=new N(0,0,-25),this.camRoll=0,this.menuOrbitAngle=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeDuration=.001,this.camShakeMag=0,this.camShakePhase=0,this._bindPhysicsEvents(),this._bindInputs(),this._bindUI(),(t=this.terrain)!=null&&t.setGraphicsMode&&this.terrain.setGraphicsMode(this.graphicsMode),(e=this.course)!=null&&e.setGraphicsMode&&this.course.setGraphicsMode(this.graphicsMode),(i=this.particles)!=null&&i.setGraphicsMode&&this.particles.setGraphicsMode(this.graphicsMode),(n=this.hud)!=null&&n.setGraphicsMode&&this.hud.setGraphicsMode(this.graphicsMode),this._applyMapTheme(pe[this.selectedMap]),this.hud.setSelectedMap(this.selectedMap),this.course.reset(),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.lastTime=performance.now(),this.accumulator=0,this.fixedDt=1/120,requestAnimationFrame(s=>this._loop(s))}_initRendererAndScene(){this.renderer=new Kp({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});const t=this.touch.isMobile?1.5:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hl,this.renderer.toneMapping=ba,this.renderer.toneMappingExposure=1.12,this.scene=new Yl,this.scene.background=new pt(8963050),this.scene.fog=new Na(10408176,.0024),this.camera=new Be(66,window.innerWidth/window.innerHeight,.2,1100);const e=()=>{const i=window.innerWidth,n=window.innerHeight,s=this.touch.isMobile?1.5:2,a=Math.min(window.devicePixelRatio||1,s);this.camera.aspect=i/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(a),this.renderer.setSize(i,n),this.composer&&(this.composer.setPixelRatio(a),this.composer.setSize(i,n)),this.bloomPass&&this.bloomPass.setSize(i,n)};window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,120))}_initPostProcessing(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.5:2;this.composer=new bm(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),this.composer.setSize(t,e);const n=new Em(this.scene,this.camera);this.composer.addPass(n),this.bloomPass=new Ln(new yt(t,e),.24,.38,.86),this.composer.addPass(this.bloomPass),this.outputPass=new Am,this.composer.addPass(this.outputPass)}_initLightingAndSky(){const t=new qs(850,32,20),e=new ve({side:Ae,depthWrite:!1,uniforms:{topColor:{value:new pt(1461388)},midColor:{value:new pt(8045035)},horizonColor:{value:new pt(16769474)},uSunDir:{value:this._curSunDir.clone()},uSunColor:{value:new pt(16773596)},uEnhanced:{value:this.graphicsMode==="enhanced"?1:0},uTime:{value:0}},vertexShader:`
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
      `});this.skyMat=e,this.skyDome=new it(t,e),this.scene.add(this.skyDome),this._initAurora(),this.hemiLight=new fm(14414079,6061219,.95),this.scene.add(this.hemiLight),this.sunLight=new gm(16773596,1.85),this.sunLight.castShadow=!0;const i=this.touch.isMobile?1024:2048;this.sunLight.shadow.mapSize.width=i,this.sunLight.shadow.mapSize.height=i,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const n=85;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}_initAurora(){const t=new Nn(520,90,32,4);this.auroraMat=new ve({transparent:!0,depthWrite:!1,side:Ce,blending:Kn,uniforms:{uTime:{value:0}},vertexShader:`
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
      `}),this.auroraMesh=new it(t,this.auroraMat),this.auroraMesh.visible=!1,this.scene.add(this.auroraMesh)}_updateSkyEnvMap(t){const e=this.currentEnvMap;if(this.graphicsMode!=="enhanced"){this.scene.environment=null,this.currentEnvMap=null,e&&typeof e.dispose=="function"&&e.dispose();return}const i=Um(this.renderer,{top:t.top,mid:t.mid,horizon:t.horizon,sun:t.sun});this.scene.environment=i,this.currentEnvMap=i,e&&e!==i&&typeof e.dispose=="function"&&e.dispose()}_applyLightingAndEnv(t){const e=t.sky,i=t.lights;this._activeMoodKey=null,this.scene.background.setHex(e.bg),this.scene.fog.color.setHex(e.fog),this.scene.fog.density=e.fogDensity,this.skyMat&&(this.skyMat.uniforms.topColor.value.setHex(e.top),this.skyMat.uniforms.midColor.value.setHex(e.mid),this.skyMat.uniforms.horizonColor.value.setHex(e.horizon),this.skyMat.uniforms.uSunColor.value.setHex(i.sun),this._curSunDir.set(.46,.36,-.81).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.setHex(i.hemiSky),this.hemiLight.groundColor.setHex(i.hemiGround),this.hemiLight.intensity=i.hemiInt),this.sunLight&&(this.sunLight.color.setHex(i.sun),this.sunLight.intensity=i.sunInt),this.auroraMesh&&(this.auroraMesh.visible=!!t.aurora),this._updateSkyEnvMap({top:e.top,mid:e.mid,horizon:e.horizon,sun:i.sun})}_getCurrentMoodPalette(){var s,a;const t=pe[this.selectedMap]||pe.gauntlet;if(this.graphicsMode!=="enhanced"||t.mode!=="staged")return{key:null,mood:null,fogMul:1};const e=this.course?this.course.getChunkAtZ(this.physics.pos.z):null;let i="TIMBERLINE GLADES";if(e)i=e.kind==="surf"?e.surfTheme:e.downhillTheme;else if((s=this.course)!=null&&s.chunkLock){const o=this.course.chunkLock,c=o.kind==="surf"?ti.surf:ti.downhill;i=((a=c[o.themeIdx%c.length])==null?void 0:a.name)||i}const n=ol[i]||ol["TIMBERLINE GLADES"];return{key:i,mood:n,fogMul:n.fogMul||1}}_updateStageLighting(t,e=!1){const{key:i,mood:n,fogMul:s}=this._getCurrentMoodPalette();if(!n)return s;const a=e?1:1-Math.exp(-1.15*t);return this._targetTop.setHex(n.top),this._targetMid.setHex(n.mid),this._targetHorizon.setHex(n.horizon),this._targetBg.setHex(n.bg),this._targetFog.setHex(n.fog),this._targetHemiSky.setHex(n.hemiSky),this._targetHemiGround.setHex(n.hemiGround),this._targetSun.setHex(n.sun),this._targetSunDir.set(n.sunDir[0],n.sunDir[1],n.sunDir[2]).normalize(),this.scene.background.lerp(this._targetBg,a),this.scene.fog.color.lerp(this._targetFog,a),this.skyMat&&(this.skyMat.uniforms.topColor.value.lerp(this._targetTop,a),this.skyMat.uniforms.midColor.value.lerp(this._targetMid,a),this.skyMat.uniforms.horizonColor.value.lerp(this._targetHorizon,a),this.skyMat.uniforms.uSunColor.value.lerp(this._targetSun,a),this._curSunDir.lerp(this._targetSunDir,a).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.lerp(this._targetHemiSky,a),this.hemiLight.groundColor.lerp(this._targetHemiGround,a),this.hemiLight.intensity+=(n.hemiInt-this.hemiLight.intensity)*a),this.sunLight&&(this.sunLight.color.lerp(this._targetSun,a),this.sunLight.intensity+=(n.sunInt-this.sunLight.intensity)*a),this.auroraMesh&&(this.auroraMesh.visible=!!n.aurora),i!==this._activeMoodKey&&(this._activeMoodKey=i,this._updateSkyEnvMap({top:n.top,mid:n.mid,horizon:n.horizon,sun:n.sun})),s}_applyMapTheme(t){this._applyLightingAndEnv(t),this.terrain.setMap(t),this.course.setMap(t),this.particles.setMapTheme(t),this.graphicsMode==="enhanced"&&t.mode==="staged"&&this._updateStageLighting(1,!0)}setGraphicsMode(t,e=!0){const i=t==="classic"?"classic":"enhanced",n=i==="enhanced";if(this.graphicsMode=i,e)try{localStorage.setItem(jl,i)}catch{}this.skyMat&&(this.skyMat.uniforms.uEnhanced.value=n?1:0),this.terrain&&typeof this.terrain.setGraphicsMode=="function"&&this.terrain.setGraphicsMode(i),this.course&&typeof this.course.setGraphicsMode=="function"&&this.course.setGraphicsMode(i),this.particles&&typeof this.particles.setGraphicsMode=="function"&&this.particles.setGraphicsMode(i),this.hud&&typeof this.hud.setGraphicsMode=="function"&&this.hud.setGraphicsMode(i),n||(this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0);const s=pe[this.selectedMap]||pe.gauntlet;this._applyLightingAndEnv(s),n&&s.mode==="staged"&&this._updateStageLighting(1,!0),this.gameState==="menu"&&this.terrain&&this.course&&this.physics&&(this.terrain.update(0),this.course.update(0,0),this.rider.update(this.physics,.016),this.particles.update(this.physics,.016))}_triggerCameraDip(t){this.graphicsMode==="enhanced"&&(this.camImpactVel=Math.max(this.camImpactVel,t*5.2))}_triggerCameraShake(t,e){this.graphicsMode==="enhanced"&&(this.camShakeMag=Math.max(this.camShakeMag,t),this.camShakeDuration=Math.max(e,.01),this.camShakeTime=Math.max(this.camShakeTime,e))}_bindPhysicsEvents(){this.physics.onEvent=(t,e)=>{if(t==="jump")this.sound.playJump(),this.particles.burst(this.physics.pos,14,16777215,7);else if(t==="surf_catch"){this.sound.playSurfCatch(e.chain),this.particles.burst(this.physics.pos,22,3729663,11);const i=e.chain>1?`SURF CHAIN x${e.chain}!`:"CLEAN SURF CATCH!";this.hud.pushToast(`${i} +${e.points}`,"cyan")}else if(t==="surf_launch")this.particles.burst(this.physics.pos,18,6484735,10);else if(t==="ring"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,32,16764736,14),this._triggerCameraShake(.13,.18);const i=this.rider.triggerRingTrick();this.hud.pushToast(`${i}! +${e.points}`,"gold")}else if(t==="rail_start")this.sound.playRailLock(e.type),this._triggerCameraShake(.11,.14),this.particles.burst(this.physics.pos,16,e.type==="log"?14264179:16760379,9);else if(t==="rail_end")this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,e.type==="log"?14264179:16760379,10),this.hud.pushToast(`${e.label}! +${e.points.toLocaleString()}`,"gold");else if(t==="rail_pop_bonus")if(e.tier==="perfect"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,34,5111736,15);const i=this.rider.triggerRingTrick();this.hud.pushToast(`★ PERFECT POP · ${i}! +${e.points.toLocaleString()}`,"mint")}else this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,3729663,11),this.hud.pushToast(`GOOD POP! +${e.points.toLocaleString()}`,"cyan");else if(t==="trail_gate"){this.sound.playTrailGate(e.streak),this.particles.burst(this.physics.pos,16,5111736,9);const i=e.streak>=3?`TRAIL STREAK x${e.streak}!`:`ON TRAIL x${e.streak}`;this.hud.pushToast(`${i} +${e.points}`,"mint")}else if(t==="stage_transition")if(this.sound.playTrickBanked(2),e.zone==="surf"){const i=e.surfTheme==="LAVA RIFT"?"🔥":e.surfTheme==="NEON VOID"?"⚡":e.surfTheme==="AURORA ABYSS"?"🌌":e.surfTheme==="SKY BRIDGE"?"🌉":e.surfTheme==="CRYSTAL CANYON"?"💎":e.surfTheme==="STORM ABYSS"?"⛈️":e.surfTheme==="GOLDEN SPIRAL"?"🌀":e.surfTheme==="ZERO-G RINGS"?"🪐":"☁️",n=e.surfTheme==="LAVA RIFT"?16734751:e.surfTheme==="NEON VOID"?16732120:e.surfTheme==="AURORA ABYSS"?5111736:3729663;this.particles.burst(this.physics.pos,36,n,15),this.hud.pushToast(`${i} STAGE ${e.stageNum} · ${e.surfTheme||"PURE SURF"}! +${e.bonus}`,e.surfTheme==="LAVA RIFT"?"coral":e.surfTheme==="AURORA ABYSS"?"mint":"cyan")}else{const i=e.downhillTheme||"DOWNHILL",n=i==="TERRAIN PARK"?"🏂":i==="BOULDER RUN"?"🪨":i==="POWDER BOWL"?"🏔️":i==="CHUTE SLALOM"?"❄️":i==="HALFPIPE CANYON"?"🛹":i==="RAIL YARD"?"🛠️":i==="GLACIER MOGULS"?"🧊":i==="MEGA AIRLINE"?"🚀":i==="BIRCH RUN"?"🍂":i==="NIGHT SLALOM"?"🌙":"🌲";this.particles.burst(this.physics.pos,36,16760379,15),this.hud.pushToast(`${n} STAGE ${e.stageNum} · ${i}! +${e.bonus}`,"gold")}else if(t==="zone_level_up")this.sound.playTrickBanked(1.8),this.particles.burst(this.physics.pos,26,16760379,13),this.hud.pushToast(`⚡ ZONE LV.${e.level} · PACE UP! +${e.bonus}`,"gold");else if(t==="trick_pop")this.sound.playTrickPop();else if(t==="trick_banked"){this.sound.playTrickBanked(e.multiplier),this.particles.burst(this.physics.pos,24,5111736,10),this._triggerCameraDip(.46);const i=e.labels.slice(0,2).join(" + ");this.hud.pushToast(`${i||"STYLISH LANDING"} +${e.points.toLocaleString()}`,"mint")}else t==="land_soft"?(this.particles.burst(this.physics.pos,14,15661311,7),this._triggerCameraDip(.28)):t==="crash"&&(this.sound.playCrash(),this.particles.burst(this.physics.pos,48,16777215,16),this.hud.pushToast(e.reason,"coral"),this._exitPointerLock(),setTimeout(()=>{this.physics.crashed&&this.gameState==="playing"&&(this.gameState="crashed",this.touch.setPlaying(!1),this.hud.showCrashSummary(this.physics))},680))}}_bindInputs(){window.addEventListener("keydown",t=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||(t.code==="Space"&&this.gameState==="playing"&&(this.jumpQueued=!0),t.code==="KeyR"&&(this.gameState==="playing"||this.gameState==="crashed"||this.gameState==="paused")&&this.startRun(),(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="playing"?(t.code==="KeyP"||!this.pointerLocked)&&this.pauseGame():(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="paused"&&this.resumeGame(),t.code==="KeyH"&&this.gameState==="playing"&&this.hud.toggleControlsHint()),this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("mousemove",t=>{this.gameState==="playing"&&!this.touch.isMobile&&(this.pointerLocked||this.mouseButtons.has(0))&&(this.mouseDeltaX+=t.movementX||0)}),this.canvas.addEventListener("mousedown",t=>{this.touch.isMobile||(this.mouseButtons.add(t.button),this.gameState==="playing"&&!this.pointerLocked&&t.button===0&&this._requestPointerLock())}),window.addEventListener("mouseup",t=>{this.mouseButtons.delete(t.button)}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.hud.setPointerLocked(this.pointerLocked)})}_bindUI(){const t=o=>{this.selectedRider=o,this.hud.setSelectedRider(o),this.rider.setRiderType(o),this.physics.setProfile(o)},e=o=>{var c;pe[o]&&(this.selectedMap=o,this._applyMapTheme(pe[o]),this.hud.setSelectedMap(o),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((c=pe[this.selectedMap])==null?void 0:c.mode)==="staged"&&this._updateStageLighting(1,!0))};document.querySelectorAll(".map-card").forEach(o=>{o.addEventListener("click",()=>e(o.dataset.map))}),this._bindAdvancedChunkSelector(),document.getElementById("btn-rider-snowboard").addEventListener("click",()=>t("snowboard")),document.getElementById("btn-rider-skier").addEventListener("click",()=>t("skier")),document.getElementById("btn-play").addEventListener("click",()=>{this.sound.init(),this.startRun(!0)});const i=document.getElementById("btn-graphics-toggle");i&&i.addEventListener("click",()=>{const o=this.graphicsMode==="enhanced"?"classic":"enhanced";this.setGraphicsMode(o,!0)}),document.getElementById("btn-sound-toggle").addEventListener("click",()=>{this.sound.init();const o=!this.sound.enabled;this.sound.setEnabled(o),this.hud.setSoundButton(o)}),document.getElementById("btn-resume").addEventListener("click",()=>this.resumeGame()),document.getElementById("btn-pause-restart").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-pause-menu").addEventListener("click",()=>this.returnToMenu()),document.getElementById("btn-retry").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-crash-menu").addEventListener("click",()=>this.returnToMenu());const n=document.getElementById("btn-mode-toggle");n&&(this._syncModeButton(this.touch.isMobile),n.addEventListener("click",()=>{this.touch.setMobileMode(!this.touch.isMobile)}));const s=document.getElementById("btn-mobile-pause");s&&s.addEventListener("click",()=>this.pauseGame());const a=document.getElementById("btn-mobile-restart");a&&a.addEventListener("click",()=>this.startRun(!1))}_bindAdvancedChunkSelector(){const t=document.getElementById("btn-advanced-toggle"),e=document.getElementById("advanced-chunk-panel"),i=document.getElementById("btn-chunk-all"),n=document.getElementById("adv-downhill-grid"),s=document.getElementById("adv-surf-grid"),a=document.getElementById("gauntlet-mode-badge");if(!t||!e||!i||!n||!s)return;t.addEventListener("click",()=>{const l=e.classList.toggle("hidden")===!1;t.classList.toggle("active",l)});const o=l=>{var u;if(this.course.setChunkLock(l),i.classList.toggle("active",!l),e.querySelectorAll(".chunk-pill[data-kind]").forEach(d=>{const h=l&&d.dataset.kind===l.kind&&Number(d.dataset.idx)===l.themeIdx;d.classList.toggle("active",!!h)}),a)if(!l)a.textContent="STAGE RUN · ALL CHUNKS";else{const h=(l.kind==="downhill"?ti.downhill:ti.surf)[l.themeIdx];a.textContent=`TEST · ${h?h.name:"CHUNK"}`}this.terrain.reset(),this.course.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((u=pe[this.selectedMap])==null?void 0:u.mode)==="staged"&&this._updateStageLighting(1,!0)},c=(l,u)=>{const d=document.createElement("button");return d.type="button",d.className=`chunk-pill ${l}`,d.dataset.kind=l,d.dataset.idx=String(u.idx),d.title=u.desc||u.name,d.textContent=`${u.icon} ${u.name}`,d.addEventListener("click",()=>o({kind:l,themeIdx:u.idx})),d};n.innerHTML="";for(const l of ti.downhill)n.appendChild(c("downhill",l));s.innerHTML="";for(const l of ti.surf)s.appendChild(c("surf",l));i.addEventListener("click",()=>o(null))}_syncModeButton(t){const e=document.getElementById("btn-mode-toggle");e&&(e.textContent=t?"📱 TOUCH MODE":"⌨️ DESKTOP MODE")}_applyMobilePerformanceTuning(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.5:2,n=Math.min(window.devicePixelRatio||1,i);this.renderer&&this.renderer.setPixelRatio(n),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,e)),this.bloomPass&&this.bloomPass.setSize(t,e)}_requestPointerLock(){if(!this.touch.isMobile)try{if(this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}catch{}}_exitPointerLock(){try{document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock()}catch{}}startRun(t=!1){var s,a,o;this.sound.init(),this.keys.clear(),this.mouseDeltaX=0,this.jumpQueued=!1,this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.camPos.set(this.physics.pos.x,this.physics.pos.y+4.8,this.physics.pos.z+11.5),this.camLookAt.set(this.physics.pos.x,this.physics.pos.y+.5,this.physics.pos.z-22),this.camRoll=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((s=pe[this.selectedMap])==null?void 0:s.mode)==="staged"&&this._updateStageLighting(1,!0),this.gameState="playing",this.touch.resetStick(),this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.hud.setSelectedMap(this.selectedMap),this.hud.setSelectedRider(this.selectedRider);const e=pe[this.selectedMap].name,i=this.course.chunkLock,n=i?(i.kind==="downhill"?(a=ti.downhill[i.themeIdx])==null?void 0:a.name:(o=ti.surf[i.themeIdx])==null?void 0:o.name)||"TEST CHUNK":null;this.hud.pushToast(n?`TEST · ${n}`:this.touch.isMobile?`${e} · HOLD & SLIDE!`:`${e} · DROP IN!`,n?"gold":"cyan"),t&&!this.touch.isMobile&&this._requestPointerLock()}pauseGame(){this.gameState="paused",this.touch.setPlaying(!1),this._exitPointerLock(),this.hud.showScreen("paused")}resumeGame(){this.gameState="playing",this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.touch.isMobile||this._requestPointerLock()}returnToMenu(){var t;this._exitPointerLock(),this.gameState="menu",this.touch.setPlaying(!1),this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((t=pe[this.selectedMap])==null?void 0:t.mode)==="staged"&&this._updateStageLighting(1,!0),this.hud.showScreen("menu")}_readInput(){const t=this.touch.stickTouchId!==null,e=this.touch.axisX,i=this.touch.axisY,n=this.touch.consumeJump(),s={left:this.keys.has("KeyA")||t&&e<-.2,right:this.keys.has("KeyD")||t&&e>.2,forward:this.keys.has("KeyW")||this.keys.has("ArrowUp")||t&&i>.35,back:this.keys.has("KeyS")||this.keys.has("ArrowDown")||t&&i<-.35,turnLeft:this.keys.has("ArrowLeft")||this.keys.has("KeyQ"),turnRight:this.keys.has("ArrowRight")||this.keys.has("KeyE"),jump:this.keys.has("Space")||this.touch.popHeld,jumpPressed:this.jumpQueued||n,grab:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyF")||this.mouseButtons.has(2)||this.touch.grabHeld,mouseDeltaX:this.mouseDeltaX,mouseDrag:this.mouseButtons.has(0),pointerLocked:this.pointerLocked,touchActive:t,touchX:e,touchY:i,isMobile:this.touch.isMobile};return this.mouseDeltaX=0,this.jumpQueued=!1,s}_updateCamera(t){if(this.gameState==="menu"){this.menuOrbitAngle+=t*.22;const g=this.physics.pos,p=Math.sin(this.menuOrbitAngle)*7.5,x=Math.cos(this.menuOrbitAngle)*7.5+3.5;this.camera.position.set(g.x+p,g.y+3.4,g.z+x),this.camera.lookAt(g.x,g.y+.4,g.z-14),this.camera.fov+=(60-this.camera.fov)*Math.min(1,t*4),this.camera.updateProjectionMatrix();return}const e=this.physics.pos,i=this.physics.speed,n=Math.atan2(-this.physics.vel.x,-this.physics.vel.z);let s=this.physics.yaw;if(this.physics.state==="AIRBORNE"){const g=Math.atan2(Math.sin(this.physics.yaw),Math.cos(this.physics.yaw));s=Math.abs(this.physics.trickSpinAccum)>1.5?n:g*.9+n*.1}else this.physics.state==="GRINDING"?s=this.physics.railYaw*.85+n*.15:this.physics.state==="SURFING"?s=this.physics.yaw*.92+n*.08:s=this.physics.yaw*.78+n*.22;const a=9.2+Math.min(3.8,i*.045)-(this.physics.state==="GRINDING"?.6:0),o=this.physics.state==="GRINDING"?3.35:3.8+(this.physics.state==="SURFING"?.5:0),c=new N(e.x+Math.sin(s)*a,e.y+o,e.z+Math.cos(s)*a),l=this.terrain.getHeight(c.x,c.z)+1.8;c.y<l&&(c.y=l);const u=1-Math.exp(-10.5*t);this.camPos.lerp(c,u);const d=new N(e.x-Math.sin(s)*22,e.y-1.6,e.z-Math.cos(s)*22),h=1-Math.exp(-13.5*t);if(this.camLookAt.lerp(d,h),this.camera.position.copy(this.camPos),this.graphicsMode==="enhanced"){const p=-140*this.camImpactDip-15*this.camImpactVel;if(this.camImpactVel+=p*t,this.camImpactDip+=this.camImpactVel*t,this.camera.position.y-=Math.max(-.22,Math.min(.42,this.camImpactDip)),this.camShakeTime>0){this.camShakeTime=Math.max(0,this.camShakeTime-t),this.camShakePhase+=t*58;const x=this.camShakeTime/this.camShakeDuration,M=this.camShakeMag*x;this.camera.position.x+=Math.sin(this.camShakePhase*1.13)*M,this.camera.position.y+=Math.cos(this.camShakePhase*1.47)*M*.72,this.camShakeTime===0&&(this.camShakeMag=0)}}this.camera.lookAt(this.camLookAt);const f=this.physics.state==="GRINDING"?0:this.physics.state==="SURFING"?this.physics.surfFaceSide*.095:-this.physics.carveLean*.045;this.camRoll+=(f-this.camRoll)*Math.min(1,t*7),this.camera.rotation.z+=this.camRoll;const _=(this.camera.aspect<.85?82:64)+Math.min(20,Math.max(0,(i-18)*.42));this.camera.fov+=(_-this.camera.fov)*Math.min(1,t*6),this.camera.updateProjectionMatrix()}_updateEnvironment(t){const e=this.physics.pos,i=t*.001;this.skyDome.position.copy(e),this.skyMat&&(this.skyMat.uniforms.uTime.value=i),this.auroraMesh&&this.auroraMesh.visible&&(this.auroraMesh.position.set(e.x,e.y+115,e.z-290),this.auroraMat.uniforms.uTime.value=i),this.sunLight.position.set(e.x+65,e.y+85,e.z+35),this.sunLight.target.position.set(e.x,e.y-10,e.z-35),this.sunLight.target.updateMatrixWorld()}_loop(t){requestAnimationFrame(i=>this._loop(i));const e=Math.min(.05,(t-this.lastTime)/1e3);if(this.lastTime=t,this.gameState==="playing"){const i=this._readInput();this.accumulator+=e;const n=Math.max(1,Math.floor(this.accumulator/this.fixedDt)),s=i.mouseDeltaX/n;let a=0;for(;this.accumulator>=this.fixedDt;){const d={...i,mouseDeltaX:s,jumpPressed:a===0&&i.jumpPressed};this.physics.step(this.fixedDt,d),this.accumulator-=this.fixedDt,a++}this.course.update(this.physics.pos.z,e),this.terrain.update(this.physics.pos.z);const o=this.course.getWeatherAtZ(this.physics.pos.z);this.particles.setWeather(o);const c=this._updateStageLighting(e,!1)||1,l=pe[this.selectedMap].sky.fogDensity*c,u=o==="medium"?l*1.48:o==="light"?l*1.15:l*.85;this.scene.fog.density+=(u-this.scene.fog.density)*Math.min(1,e*.8),this.rider.update(this.physics,e),this.particles.update(this.physics,e),this.hud.update(this.physics,i,this.course.getCurrentStageInfo(this.physics.pos.z)),this.sound.updateContinuous(this.physics,!0)}else this.sound.updateContinuous(this.physics,!1),this.gameState==="menu"&&(this.rider.update(this.physics,e),this.particles.update(this.physics,e));this._updateCamera(e),this._updateEnvironment(t),!this.touch.isMobile&&this.graphicsMode==="enhanced"&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}const ll=()=>new o0;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",ll):ll();
