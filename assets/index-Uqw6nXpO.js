(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ma="170",tc=0,Ya=1,ec=2,ol=1,ll=2,di=3,Ui=0,Ae=1,Ce=2,vi=0,$i=1,Kn=2,qa=3,Ka=4,ic=5,qi=100,nc=101,sc=102,rc=103,ac=104,oc=200,lc=201,cc=202,hc=203,Dr=204,Ir=205,uc=206,dc=207,fc=208,pc=209,mc=210,gc=211,_c=212,vc=213,xc=214,Nr=0,Ur=1,kr=2,bn=3,Or=4,Fr=5,zr=6,Br=7,cl=0,Mc=1,Sc=2,Ii=0,hl=1,ul=2,dl=3,Sa=4,yc=5,fl=6,pl=7,ml=300,En=301,Tn=302,Gr=303,Hr=304,Hs=306,Ji=1e3,mi=1001,Vr=1002,Ke=1003,bc=1004,ns=1005,ii=1006,Ks=1007,Zi=1008,Si=1009,gl=1010,_l=1011,Zn=1012,ya=1013,ji=1014,gi=1015,xi=1016,ba=1017,Ea=1018,wn=1020,vl=35902,xl=1021,Ml=1022,qe=1023,Sl=1024,yl=1025,Sn=1026,An=1027,bl=1028,Ta=1029,El=1030,wa=1031,Aa=1033,Ps=33776,Ds=33777,Is=33778,Ns=33779,Wr=35840,Xr=35841,Yr=35842,qr=35843,Kr=36196,Zr=37492,$r=37496,Jr=37808,jr=37809,Qr=37810,ta=37811,ea=37812,ia=37813,na=37814,sa=37815,ra=37816,aa=37817,oa=37818,la=37819,ca=37820,ha=37821,Us=36492,ua=36494,da=36495,Tl=36283,fa=36284,pa=36285,ma=36286,Ec=3200,Tc=3201,wl=0,wc=1,fi="",Ne="srgb",Pn="srgb-linear",Vs="linear",ie="srgb",sn=7680,Za=519,Ac=512,Rc=513,Cc=514,Al=515,Lc=516,Pc=517,Dc=518,Ic=519,$a=35044,Ja="300 es",_i=2e3,Fs=2001;class Dn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zs=Math.PI/180,ga=180/Math.PI;function jn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ee[s&255]+Ee[s>>8&255]+Ee[s>>16&255]+Ee[s>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function Nc(s,t){return(s%t+t)%t}function $s(s,t,e){return(1-e)*s+e*t}function Fn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ie(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,i,n,r,a,o,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],_=n[0],g=n[3],p=n[6],M=n[1],S=n[4],v=n[7],A=n[2],b=n[5],T=n[8];return r[0]=a*_+o*M+l*A,r[3]=a*g+o*S+l*b,r[6]=a*p+o*v+l*T,r[1]=c*_+u*M+d*A,r[4]=c*g+u*S+d*b,r[7]=c*p+u*v+d*T,r[2]=h*_+f*M+m*A,r[5]=h*g+f*S+m*b,r[8]=h*p+f*v+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=e*d+i*h+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(n*c-u*i)*_,t[2]=(o*i-n*a)*_,t[3]=h*_,t[4]=(u*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Js.makeScale(t,e)),this}rotate(t){return this.premultiply(Js.makeRotation(-t)),this}translate(t,e){return this.premultiply(Js.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Js=new zt;function Rl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uc(){const s=zs("canvas");return s.style.display="block",s}const ja={};function Wn(s){s in ja||(ja[s]=!0,console.warn(s))}function kc(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Oc(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(s.r=yn(s.r),s.g=yn(s.g),s.b=yn(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Vs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Qa=[.64,.33,.3,.6,.15,.06],to=[.2126,.7152,.0722],eo=[.3127,.329],io=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),no=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Pn]:{primaries:Qa,whitePoint:eo,transfer:Vs,toXYZ:io,fromXYZ:no,luminanceCoefficients:to,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Qa,whitePoint:eo,transfer:ie,toXYZ:io,fromXYZ:no,luminanceCoefficients:to,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let rn;class zc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rn===void 0&&(rn=zs("canvas")),rn.width=t.width,rn.height=t.height;const i=rn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bc=0;class Cl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bc++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(js(n[a].image)):r.push(js(n[a]))}else r=js(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function js(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gc=0;class Le extends Dn{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,i=mi,n=mi,r=ii,a=Zi,o=qe,l=Si,c=Le.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=jn(),this.name="",this.source=new Cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=ml;Le.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,n=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(f+1)/2,A=(p+1)/2,b=(u+h)/4,T=(d+_)/4,C=(m+g)/4;return S>v&&S>A?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=b/i,r=T/i):v>A?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=b/n,r=C/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=T/r,n=C/r),this.set(i,n,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hc extends Dn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Le(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ze extends Hc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ll extends Le{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vc extends Le{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3];const h=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==h||c!==f||u!==m){let g=1-o;const p=l*h+c*f+u*m+d*_,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),b=Math.atan2(A,p*M);g=Math.sin(g*b)/A,o=Math.sin(o*b)/A}const v=o*M;if(l=l*g+h*v,c=c*g+f*v,u=u*g+m*v,d=d*g+_*v,g===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=A,c*=A,u*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-o*f,t[e+2]=c*m+u*f+o*h-l*d,t[e+3]=u*m-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),d=o(r/2),h=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=n*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(so.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(so.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),u=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=n+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qs.copy(this).projectOnVector(t),this.sub(Qs)}reflect(t){return this.sub(Qs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qs=new D,so=new tn;class Qn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ve.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ve.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ve.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ve):Ve.fromBufferAttribute(r,a),Ve.applyMatrix4(t.matrixWorld),this.expandByPoint(Ve);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ss.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ss.copy(i.boundingBox)),ss.applyMatrix4(t.matrixWorld),this.union(ss)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ve),Ve.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zn),rs.subVectors(this.max,zn),an.subVectors(t.a,zn),on.subVectors(t.b,zn),ln.subVectors(t.c,zn),wi.subVectors(on,an),Ai.subVectors(ln,on),Fi.subVectors(an,ln);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Fi.z,Fi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Fi.z,0,-Fi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Fi.y,Fi.x,0];return!tr(e,an,on,ln,rs)||(e=[1,0,0,0,1,0,0,0,1],!tr(e,an,on,ln,rs))?!1:(as.crossVectors(wi,Ai),e=[as.x,as.y,as.z],tr(e,an,on,ln,rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ve).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ve).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new D,new D,new D,new D,new D,new D,new D,new D],Ve=new D,ss=new Qn,an=new D,on=new D,ln=new D,wi=new D,Ai=new D,Fi=new D,zn=new D,rs=new D,as=new D,zi=new D;function tr(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){zi.fromArray(s,r);const o=n.x*Math.abs(zi.x)+n.y*Math.abs(zi.y)+n.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),u=i.dot(zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Wc=new Qn,Bn=new D,er=new D;class ts{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Wc.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bn.subVectors(t,this.center);const e=Bn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Bn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(er.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bn.copy(t.center).add(er)),this.expandByPoint(Bn.copy(t.center).sub(er))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new D,ir=new D,os=new D,Ri=new D,nr=new D,ls=new D,sr=new D;class Ra{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ir.copy(t).add(e).multiplyScalar(.5),os.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(ir);const r=t.distanceTo(e)*.5,a=-this.direction.dot(os),o=Ri.dot(this.direction),l=-Ri.dot(os),c=Ri.lengthSq(),u=Math.abs(1-a*a);let d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ir).addScaledVector(os,h),f}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const i=ai.dot(this.direction),n=ai.dot(ai)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,n=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,n=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,n,r){nr.subVectors(e,t),ls.subVectors(i,t),sr.crossVectors(nr,ls);let a=this.direction.dot(sr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,t);const l=o*this.direction.dot(ls.crossVectors(Ri,ls));if(l<0)return null;const c=o*this.direction.dot(nr.cross(Ri));if(c<0||l+c>a)return null;const u=-o*Ri.dot(sr);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,n,r,a,o,l,c,u,d,h,f,m,_,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,u,d,h,f,m,_,g)}set(t,e,i,n,r,a,o,l,c,u,d,h,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/cn.setFromMatrixColumn(t,0).length(),r=1/cn.setFromMatrixColumn(t,1).length(),a=1/cn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=a*u,f=a*d,m=o*u,_=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,f=l*d,m=c*u,_=c*d;e[0]=h+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,f=l*d,m=c*u,_=c*d;e[0]=h-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,f=a*d,m=o*u,_=o*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*u,e[4]=_-h*d,e[8]=m*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-_*d}else if(t.order==="XZY"){const h=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+_,e[5]=a*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xc,t,Yc)}lookAt(t,e,i){const n=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Ci.crossVectors(i,ke),Ci.lengthSq()===0&&(Math.abs(i.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Ci.crossVectors(i,ke)),Ci.normalize(),cs.crossVectors(ke,Ci),n[0]=Ci.x,n[4]=cs.x,n[8]=ke.x,n[1]=Ci.y,n[5]=cs.y,n[9]=ke.y,n[2]=Ci.z,n[6]=cs.z,n[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],S=i[7],v=i[11],A=i[15],b=n[0],T=n[4],C=n[8],y=n[12],x=n[1],w=n[5],P=n[9],I=n[13],U=n[2],B=n[6],z=n[10],Y=n[14],H=n[3],et=n[7],ct=n[11],K=n[15];return r[0]=a*b+o*x+l*U+c*H,r[4]=a*T+o*w+l*B+c*et,r[8]=a*C+o*P+l*z+c*ct,r[12]=a*y+o*I+l*Y+c*K,r[1]=u*b+d*x+h*U+f*H,r[5]=u*T+d*w+h*B+f*et,r[9]=u*C+d*P+h*z+f*ct,r[13]=u*y+d*I+h*Y+f*K,r[2]=m*b+_*x+g*U+p*H,r[6]=m*T+_*w+g*B+p*et,r[10]=m*C+_*P+g*z+p*ct,r[14]=m*y+_*I+g*Y+p*K,r[3]=M*b+S*x+v*U+A*H,r[7]=M*T+S*w+v*B+A*et,r[11]=M*C+S*P+v*z+A*ct,r[15]=M*y+S*I+v*Y+A*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*d-n*c*d-r*o*h+i*c*h+n*o*f-i*l*f)+_*(+e*l*f-e*c*h+r*a*h-n*a*f+n*c*u-r*l*u)+g*(+e*c*d-e*o*f-r*a*d+i*a*f+r*o*u-i*c*u)+p*(-n*o*u-e*l*d+e*o*h+n*a*d-i*a*h+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=d*g*c-_*h*c+_*l*f-o*g*f-d*l*p+o*h*p,S=m*h*c-u*g*c-m*l*f+a*g*f+u*l*p-a*h*p,v=u*_*c-m*d*c+m*o*f-a*_*f-u*o*p+a*d*p,A=m*d*l-u*_*l-m*o*h+a*_*h+u*o*g-a*d*g,b=e*M+i*S+n*v+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=M*T,t[1]=(_*h*r-d*g*r-_*n*f+i*g*f+d*n*p-i*h*p)*T,t[2]=(o*g*r-_*l*r+_*n*c-i*g*c-o*n*p+i*l*p)*T,t[3]=(d*l*r-o*h*r-d*n*c+i*h*c+o*n*f-i*l*f)*T,t[4]=S*T,t[5]=(u*g*r-m*h*r+m*n*f-e*g*f-u*n*p+e*h*p)*T,t[6]=(m*l*r-a*g*r-m*n*c+e*g*c+a*n*p-e*l*p)*T,t[7]=(a*h*r-u*l*r+u*n*c-e*h*c-a*n*f+e*l*f)*T,t[8]=v*T,t[9]=(m*d*r-u*_*r-m*i*f+e*_*f+u*i*p-e*d*p)*T,t[10]=(a*_*r-m*o*r+m*i*c-e*_*c-a*i*p+e*o*p)*T,t[11]=(u*o*r-a*d*r-u*i*c+e*d*c+a*i*f-e*o*f)*T,t[12]=A*T,t[13]=(u*_*n-m*d*n+m*i*h-e*_*h-u*i*g+e*d*g)*T,t[14]=(m*o*n-a*_*n-m*i*l+e*_*l+a*i*g-e*o*g)*T,t[15]=(a*d*n-u*o*n+u*i*l-e*d*l-a*i*h+e*o*h)*T,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,_=a*u,g=a*d,p=o*d,M=l*c,S=l*u,v=l*d,A=i.x,b=i.y,T=i.z;return n[0]=(1-(_+p))*A,n[1]=(f+v)*A,n[2]=(m-S)*A,n[3]=0,n[4]=(f-v)*b,n[5]=(1-(h+p))*b,n[6]=(g+M)*b,n[7]=0,n[8]=(m+S)*T,n[9]=(g-M)*T,n[10]=(1-(h+_))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=cn.set(n[0],n[1],n[2]).length();const a=cn.set(n[4],n[5],n[6]).length(),o=cn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],We.copy(this);const c=1/r,u=1/a,d=1/o;return We.elements[0]*=c,We.elements[1]*=c,We.elements[2]*=c,We.elements[4]*=u,We.elements[5]*=u,We.elements[6]*=u,We.elements[8]*=d,We.elements[9]*=d,We.elements[10]*=d,e.setFromRotationMatrix(We),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=_i){const l=this.elements,c=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),h=(i+n)/(i-n);let f,m;if(o===_i)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Fs)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=_i){const l=this.elements,c=1/(e-t),u=1/(i-n),d=1/(a-r),h=(e+t)*c,f=(i+n)*u;let m,_;if(o===_i)m=(a+r)*d,_=-2*d;else if(o===Fs)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const cn=new D,We=new ce,Xc=new D(0,0,0),Yc=new D(1,1,1),Ci=new D,cs=new D,ke=new D,ro=new ce,ao=new tn;class ni{constructor(t=0,e=0,i=0,n=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],d=n[2],h=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ro.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ro,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ao.setFromEuler(this),this.setFromQuaternion(ao,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qc=0;const oo=new D,hn=new tn,oi=new ce,hs=new D,Gn=new D,Kc=new D,Zc=new tn,lo=new D(1,0,0),co=new D(0,1,0),ho=new D(0,0,1),uo={type:"added"},$c={type:"removed"},un={type:"childadded",child:null},rr={type:"childremoved",child:null};class xe extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new D,e=new ni,i=new tn,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ce},normalMatrix:{value:new zt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hn.setFromAxisAngle(t,e),this.quaternion.multiply(hn),this}rotateOnWorldAxis(t,e){return hn.setFromAxisAngle(t,e),this.quaternion.premultiply(hn),this}rotateX(t){return this.rotateOnAxis(lo,t)}rotateY(t){return this.rotateOnAxis(co,t)}rotateZ(t){return this.rotateOnAxis(ho,t)}translateOnAxis(t,e){return oo.copy(t).applyQuaternion(this.quaternion),this.position.add(oo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lo,t)}translateY(t){return this.translateOnAxis(co,t)}translateZ(t){return this.translateOnAxis(ho,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hs.copy(t):hs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Gn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Gn,hs,this.up):oi.lookAt(hs,Gn,this.up),this.quaternion.setFromRotationMatrix(oi),n&&(oi.extractRotation(n.matrixWorld),hn.setFromRotationMatrix(oi),this.quaternion.premultiply(hn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uo),un.child=t,this.dispatchEvent(un),un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($c),rr.child=t,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uo),un.child=t,this.dispatchEvent(un),un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,t,Kc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,Zc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}xe.DEFAULT_UP=new D(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xe=new D,li=new D,ar=new D,ci=new D,dn=new D,fn=new D,fo=new D,or=new D,lr=new D,cr=new D,hr=new de,ur=new de,dr=new de;class Ye{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Xe.subVectors(t,e),n.cross(Xe);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Xe.subVectors(n,e),li.subVectors(i,e),ar.subVectors(t,e);const a=Xe.dot(Xe),o=Xe.dot(li),l=Xe.dot(ar),c=li.dot(li),u=li.dot(ar),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return hr.setScalar(0),ur.setScalar(0),dr.setScalar(0),hr.fromBufferAttribute(t,e),ur.fromBufferAttribute(t,i),dr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(hr,r.x),a.addScaledVector(ur,r.y),a.addScaledVector(dr,r.z),a}static isFrontFacing(t,e,i,n){return Xe.subVectors(i,e),li.subVectors(t,e),Xe.cross(li).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xe.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Xe.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ye.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ye.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Ye.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Ye.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ye.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;dn.subVectors(n,i),fn.subVectors(r,i),or.subVectors(t,i);const l=dn.dot(or),c=fn.dot(or);if(l<=0&&c<=0)return e.copy(i);lr.subVectors(t,n);const u=dn.dot(lr),d=fn.dot(lr);if(u>=0&&d<=u)return e.copy(n);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(dn,a);cr.subVectors(t,r);const f=dn.dot(cr),m=fn.dot(cr);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(fn,o);const g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return fo.subVectors(r,n),o=(d-u)/(d-u+(f-m)),e.copy(n).addScaledVector(fo,o);const p=1/(g+_+h);return a=_*p,o=h*p,e.copy(i).addScaledVector(dn,a).addScaledVector(fn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},us={h:0,s:0,l:0};function fr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Nc(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=fr(a,r,t+1/3),this.g=fr(a,r,t),this.b=fr(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=Dl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Kt.fromWorkingColorSpace(Te.copy(this),t),Math.round(we(Te.r*255,0,255))*65536+Math.round(we(Te.g*255,0,255))*256+Math.round(we(Te.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Te.copy(this),e);const i=Te.r,n=Te.g,r=Te.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Ne){Kt.fromWorkingColorSpace(Te.copy(this),t);const e=Te.r,i=Te.g,n=Te.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(us);const i=$s(Li.h,us.h,e),n=$s(Li.s,us.s,e),r=$s(Li.l,us.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Te=new gt;gt.NAMES=Dl;let Jc=0;class en extends Dn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=jn(),this.name="",this.blending=$i,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=Ir,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sn,this.stencilZFail=sn,this.stencilZPass=sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dr&&(i.blendSrc=this.blendSrc),this.blendDst!==Ir&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Za&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $n extends en{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new D,ds=new yt;class ge{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$a,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ds.fromBufferAttribute(this,e),ds.applyMatrix3(t),this.setXY(e,ds.x,ds.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ie(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),n=Ie(n,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$a&&(t.usage=this.usage),t}}class Il extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Nl extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Zt extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}}let jc=0;const ze=new ce,pr=new xe,pn=new D,Oe=new Qn,Hn=new Qn,be=new D;class ae extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rl(t)?Nl:Il)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,i){return ze.makeTranslation(t,e,i),this.applyMatrix4(ze),this}scale(t,e,i){return ze.makeScale(t,e,i),this.applyMatrix4(ze),this}lookAt(t){return pr.lookAt(t),pr.updateMatrix(),this.applyMatrix4(pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pn).negate(),this.translate(pn.x,pn.y,pn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{for(let i=0,n=e.count;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Oe.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Hn.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Oe.min,Hn.min),Oe.expandByPoint(be),be.addVectors(Oe.max,Hn.max),Oe.expandByPoint(be)):(Oe.expandByPoint(Hn.min),Oe.expandByPoint(Hn.max))}Oe.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)be.fromBufferAttribute(o,c),l&&(pn.fromBufferAttribute(t,c),be.add(pn)),n=Math.max(n,i.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new D,l[C]=new D;const c=new D,u=new D,d=new D,h=new yt,f=new yt,m=new yt,_=new D,g=new D;function p(C,y,x){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,y),d.fromBufferAttribute(i,x),h.fromBufferAttribute(r,C),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,x),u.sub(c),d.sub(c),f.sub(h),m.sub(h);const w=1/(f.x*m.y-m.x*f.y);isFinite(w)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(w),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(w),o[C].add(_),o[y].add(_),o[x].add(_),l[C].add(g),l[y].add(g),l[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,y=M.length;C<y;++C){const x=M[C],w=x.start,P=x.count;for(let I=w,U=w+P;I<U;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const S=new D,v=new D,A=new D,b=new D;function T(C){A.fromBufferAttribute(n,C),b.copy(A);const y=o[C];S.copy(y),S.sub(A.multiplyScalar(A.dot(y))).normalize(),v.crossVectors(b,y);const w=v.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,w)}for(let C=0,y=M.length;C<y;++C){const x=M[C],w=x.start,P=x.count;for(let I=w,U=w+P;I<U;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const n=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(t)for(let h=0,f=t.count;h<f;h+=3){const m=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)n.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new ge(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const po=new ce,Bi=new Ra,fs=new ts,mo=new D,ps=new D,ms=new D,gs=new D,mr=new D,_s=new D,go=new D,vs=new D;class it extends xe{constructor(t=new ae,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){_s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(mr.fromBufferAttribute(d,t),a?_s.addScaledVector(mr,u):_s.addScaledVector(mr.sub(e),u))}e.add(_s)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fs.copy(i.boundingSphere),fs.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(fs.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(fs,mo)===null||Bi.origin.distanceToSquared(mo)>(t.far-t.near)**2))&&(po.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(po),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,A=S;v<A;v+=3){const b=o.getX(v),T=o.getX(v+1),C=o.getX(v+2);n=xs(this,p,t,i,c,u,d,b,T,C),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=o.getX(g),S=o.getX(g+1),v=o.getX(g+2);n=xs(this,a,t,i,c,u,d,M,S,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,A=S;v<A;v+=3){const b=v,T=v+1,C=v+2;n=xs(this,p,t,i,c,u,d,b,T,C),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=g,S=g+1,v=g+2;n=xs(this,a,t,i,c,u,d,M,S,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Qc(s,t,e,i,n,r,a,o){let l;if(t.side===Ae?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Ui,o),l===null)return null;vs.copy(o),vs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(vs);return c<e.near||c>e.far?null:{distance:c,point:vs.clone(),object:s}}function xs(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ps),s.getVertexPosition(l,ms),s.getVertexPosition(c,gs);const u=Qc(s,t,e,i,ps,ms,gs,go);if(u){const d=new D;Ye.getBarycoord(go,ps,ms,gs,d),n&&(u.uv=Ye.getInterpolatedAttribute(n,o,l,c,d,new yt)),r&&(u.uv1=Ye.getInterpolatedAttribute(r,o,l,c,d,new yt)),a&&(u.normal=Ye.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new D,materialIndex:0};Ye.getNormal(ps,ms,gs,h.normal),u.face=h,u.barycoord=d}return u}class Vt extends ae{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function m(_,g,p,M,S,v,A,b,T,C,y){const x=v/T,w=A/C,P=v/2,I=A/2,U=b/2,B=T+1,z=C+1;let Y=0,H=0;const et=new D;for(let ct=0;ct<z;ct++){const K=ct*w-I;for(let St=0;St<B;St++){const It=St*x-P;et[_]=It*M,et[g]=K*S,et[p]=U,c.push(et.x,et.y,et.z),et[_]=0,et[g]=0,et[p]=b>0?1:-1,u.push(et.x,et.y,et.z),d.push(St/T),d.push(1-ct/C),Y+=1}}for(let ct=0;ct<C;ct++)for(let K=0;K<T;K++){const St=h+K+B*ct,It=h+K+B*(ct+1),q=h+(K+1)+B*(ct+1),tt=h+(K+1)+B*ct;l.push(St,It,tt),l.push(It,q,tt),H+=6}o.addGroup(f,H,y),f+=H,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Re(s){const t={};for(let e=0;e<s.length;e++){const i=Rn(s[e]);for(const n in i)t[n]=i[n]}return t}function th(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ul(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Jn={clone:Rn,merge:Re};var eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends en{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eh,this.fragmentShader=ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rn(t.uniforms),this.uniformsGroups=th(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class kl extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new D,_o=new yt,vo=new yt;class Be extends kl{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,_o,vo),e.subVectors(vo,_o)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mn=-90,gn=1;class nh extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Be(mn,gn,t,e);n.layers=this.layers,this.add(n);const r=new Be(mn,gn,t,e);r.layers=this.layers,this.add(r);const a=new Be(mn,gn,t,e);a.layers=this.layers,this.add(a);const o=new Be(mn,gn,t,e);o.layers=this.layers,this.add(o);const l=new Be(mn,gn,t,e);l.layers=this.layers,this.add(l);const c=new Be(mn,gn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ol extends Le{constructor(t,e,i,n,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:En,super(t,e,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sh extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ol(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Vt(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:Rn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ae,blending:vi});r.uniforms.tEquirect.value=e;const a=new it(n,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=ii),new nh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const gr=new D,rh=new D,ah=new zt;class Xi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=gr.subVectors(i,e).cross(rh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(gr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ah.getNormalMatrix(t),n=this.coplanarPoint(gr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new ts,Ms=new D;class Ca{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,r=new Xi,a=new Xi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i){const i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],u=n[5],d=n[6],h=n[7],f=n[8],m=n[9],_=n[10],g=n[11],p=n[12],M=n[13],S=n[14],v=n[15];if(i[0].setComponents(l-r,h-c,g-f,v-p).normalize(),i[1].setComponents(l+r,h+c,g+f,v+p).normalize(),i[2].setComponents(l+a,h+u,g+m,v+M).normalize(),i[3].setComponents(l-a,h-u,g-m,v-M).normalize(),i[4].setComponents(l-o,h-d,g-_,v-S).normalize(),e===_i)i[5].setComponents(l+o,h+d,g+_,v+S).normalize();else if(e===Fs)i[5].setComponents(o,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ms.x=n.normal.x>0?t.max.x:t.min.x,Ms.y=n.normal.y>0?t.max.y:t.min.y,Ms.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ms)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fl(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function oh(s){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}class In extends ae{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,d=t/o,h=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const M=p*h-a;for(let S=0;S<c;S++){const v=S*d-r;m.push(v,-M,0),_.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const S=M+c*p,v=M+c*(p+1),A=M+1+c*(p+1),b=M+1+c*p;f.push(S,v,b),f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}var lh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ch=`#ifdef USE_ALPHAHASH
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
#endif`,hh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ph=`#ifdef USE_AOMAP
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
#endif`,mh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gh=`#ifdef USE_BATCHING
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
#endif`,_h=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sh=`#ifdef USE_IRIDESCENCE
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
#endif`,yh=`#ifdef USE_BUMPMAP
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
#endif`,bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ah=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ch=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ph=`#define PI 3.141592653589793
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
} // validated`,Dh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ih=`vec3 transformedNormal = objectNormal;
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
#endif`,Nh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Oh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fh="gl_FragColor = linearToOutputTexel( gl_FragColor );",zh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bh=`#ifdef USE_ENVMAP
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
#endif`,Gh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Vh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zh=`#ifdef USE_GRADIENTMAP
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
}`,$h=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qh=`uniform bool receiveShadow;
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
#endif`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ru=`PhysicalMaterial material;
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
#endif`,au=`struct PhysicalMaterial {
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
}`,ou=`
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
#endif`,lu=`#if defined( RE_IndirectDiffuse )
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
#endif`,cu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,du=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_u=`#if defined( USE_POINTS_UV )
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
#endif`,vu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Su=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bu=`#ifdef USE_MORPHTARGETS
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
#endif`,Eu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lu=`#ifdef USE_NORMALMAP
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
#endif`,Pu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Du=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uu=`#ifdef OPAQUE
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
}`,Ou=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yu=`float getShadowMask() {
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
}`,qu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ku=`#ifdef USE_SKINNING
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
#endif`,Zu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$u=`#ifdef USE_SKINNING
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
#endif`,Ju=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ju=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,td=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ed=`#ifdef USE_TRANSMISSION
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
#endif`,id=`#ifdef USE_TRANSMISSION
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
#endif`,nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const od=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ld=`uniform sampler2D t2D;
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
}`,cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fd=`#include <common>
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
}`,pd=`#if DEPTH_PACKING == 3200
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
}`,md=`#define DISTANCE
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
}`,gd=`#define DISTANCE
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
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xd=`uniform float scale;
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
}`,Md=`uniform vec3 diffuse;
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
}`,Sd=`#include <common>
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
}`,yd=`uniform vec3 diffuse;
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
}`,bd=`#define LAMBERT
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
}`,Ed=`#define LAMBERT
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
}`,Td=`#define MATCAP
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
}`,wd=`#define MATCAP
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
}`,Ad=`#define NORMAL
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
}`,Rd=`#define NORMAL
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
}`,Cd=`#define PHONG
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
}`,Ld=`#define PHONG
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
}`,Pd=`#define STANDARD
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
}`,Dd=`#define STANDARD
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
}`,Id=`#define TOON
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
}`,Nd=`#define TOON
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
}`,Ud=`uniform float size;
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
}`,Od=`#include <common>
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
}`,Fd=`uniform vec3 color;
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
}`,zd=`uniform float rotation;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:lh,alphahash_pars_fragment:ch,alphamap_fragment:hh,alphamap_pars_fragment:uh,alphatest_fragment:dh,alphatest_pars_fragment:fh,aomap_fragment:ph,aomap_pars_fragment:mh,batching_pars_vertex:gh,batching_vertex:_h,begin_vertex:vh,beginnormal_vertex:xh,bsdfs:Mh,iridescence_fragment:Sh,bumpmap_pars_fragment:yh,clipping_planes_fragment:bh,clipping_planes_pars_fragment:Eh,clipping_planes_pars_vertex:Th,clipping_planes_vertex:wh,color_fragment:Ah,color_pars_fragment:Rh,color_pars_vertex:Ch,color_vertex:Lh,common:Ph,cube_uv_reflection_fragment:Dh,defaultnormal_vertex:Ih,displacementmap_pars_vertex:Nh,displacementmap_vertex:Uh,emissivemap_fragment:kh,emissivemap_pars_fragment:Oh,colorspace_fragment:Fh,colorspace_pars_fragment:zh,envmap_fragment:Bh,envmap_common_pars_fragment:Gh,envmap_pars_fragment:Hh,envmap_pars_vertex:Vh,envmap_physical_pars_fragment:tu,envmap_vertex:Wh,fog_vertex:Xh,fog_pars_vertex:Yh,fog_fragment:qh,fog_pars_fragment:Kh,gradientmap_pars_fragment:Zh,lightmap_pars_fragment:$h,lights_lambert_fragment:Jh,lights_lambert_pars_fragment:jh,lights_pars_begin:Qh,lights_toon_fragment:eu,lights_toon_pars_fragment:iu,lights_phong_fragment:nu,lights_phong_pars_fragment:su,lights_physical_fragment:ru,lights_physical_pars_fragment:au,lights_fragment_begin:ou,lights_fragment_maps:lu,lights_fragment_end:cu,logdepthbuf_fragment:hu,logdepthbuf_pars_fragment:uu,logdepthbuf_pars_vertex:du,logdepthbuf_vertex:fu,map_fragment:pu,map_pars_fragment:mu,map_particle_fragment:gu,map_particle_pars_fragment:_u,metalnessmap_fragment:vu,metalnessmap_pars_fragment:xu,morphinstance_vertex:Mu,morphcolor_vertex:Su,morphnormal_vertex:yu,morphtarget_pars_vertex:bu,morphtarget_vertex:Eu,normal_fragment_begin:Tu,normal_fragment_maps:wu,normal_pars_fragment:Au,normal_pars_vertex:Ru,normal_vertex:Cu,normalmap_pars_fragment:Lu,clearcoat_normal_fragment_begin:Pu,clearcoat_normal_fragment_maps:Du,clearcoat_pars_fragment:Iu,iridescence_pars_fragment:Nu,opaque_fragment:Uu,packing:ku,premultiplied_alpha_fragment:Ou,project_vertex:Fu,dithering_fragment:zu,dithering_pars_fragment:Bu,roughnessmap_fragment:Gu,roughnessmap_pars_fragment:Hu,shadowmap_pars_fragment:Vu,shadowmap_pars_vertex:Wu,shadowmap_vertex:Xu,shadowmask_pars_fragment:Yu,skinbase_vertex:qu,skinning_pars_vertex:Ku,skinning_vertex:Zu,skinnormal_vertex:$u,specularmap_fragment:Ju,specularmap_pars_fragment:ju,tonemapping_fragment:Qu,tonemapping_pars_fragment:td,transmission_fragment:ed,transmission_pars_fragment:id,uv_pars_fragment:nd,uv_pars_vertex:sd,uv_vertex:rd,worldpos_vertex:ad,background_vert:od,background_frag:ld,backgroundCube_vert:cd,backgroundCube_frag:hd,cube_vert:ud,cube_frag:dd,depth_vert:fd,depth_frag:pd,distanceRGBA_vert:md,distanceRGBA_frag:gd,equirect_vert:_d,equirect_frag:vd,linedashed_vert:xd,linedashed_frag:Md,meshbasic_vert:Sd,meshbasic_frag:yd,meshlambert_vert:bd,meshlambert_frag:Ed,meshmatcap_vert:Td,meshmatcap_frag:wd,meshnormal_vert:Ad,meshnormal_frag:Rd,meshphong_vert:Cd,meshphong_frag:Ld,meshphysical_vert:Pd,meshphysical_frag:Dd,meshtoon_vert:Id,meshtoon_frag:Nd,points_vert:Ud,points_frag:kd,shadow_vert:Od,shadow_frag:Fd,sprite_vert:zd,sprite_frag:Bd},dt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ei={basic:{uniforms:Re([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Re([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Re([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Re([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Re([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Re([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Re([dt.points,dt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Re([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Re([dt.common,dt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Re([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Re([dt.sprite,dt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Re([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Re([dt.lights,dt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};ei.physical={uniforms:Re([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Ss={r:0,b:0,g:0},Hi=new ni,Gd=new ce;function Hd(s,t,e,i,n,r,a){const o=new gt(0);let l=r===!0?0:1,c,u,d=null,h=0,f=null;function m(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function _(M){let S=!1;const v=m(M);v===null?p(o,l):v&&v.isColor&&(p(v,1),S=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,S){const v=m(S);v&&(v.isCubeTexture||v.mapping===Hs)?(u===void 0&&(u=new it(new Vt(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Rn(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Hi.copy(S.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gd.makeRotationFromEuler(Hi)),u.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ie,(d!==v||h!==v.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,d=v,h=v.version,f=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new it(new In(2,2),new ve({name:"BackgroundMaterial",uniforms:Rn(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(Ss,Ul(s)),i.buffers.color.setClear(Ss.r,Ss.g,Ss.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:g}}function Vd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null);let r=n,a=!1;function o(x,w,P,I,U){let B=!1;const z=d(I,P,w);r!==z&&(r=z,c(r.object)),B=f(x,I,P,U),B&&m(x,I,P,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(x,w,P,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function u(x){return s.deleteVertexArray(x)}function d(x,w,P){const I=P.wireframe===!0;let U=i[x.id];U===void 0&&(U={},i[x.id]=U);let B=U[w.id];B===void 0&&(B={},U[w.id]=B);let z=B[I];return z===void 0&&(z=h(l()),B[I]=z),z}function h(x){const w=[],P=[],I=[];for(let U=0;U<e;U++)w[U]=0,P[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:I,object:x,attributes:{},index:null}}function f(x,w,P,I){const U=r.attributes,B=w.attributes;let z=0;const Y=P.getAttributes();for(const H in Y)if(Y[H].location>=0){const ct=U[H];let K=B[H];if(K===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),ct===void 0||ct.attribute!==K||K&&ct.data!==K.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function m(x,w,P,I){const U={},B=w.attributes;let z=0;const Y=P.getAttributes();for(const H in Y)if(Y[H].location>=0){let ct=B[H];ct===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor));const K={};K.attribute=ct,ct&&ct.data&&(K.data=ct.data),U[H]=K,z++}r.attributes=U,r.attributesNum=z,r.index=I}function _(){const x=r.newAttributes;for(let w=0,P=x.length;w<P;w++)x[w]=0}function g(x){p(x,0)}function p(x,w){const P=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;P[x]=1,I[x]===0&&(s.enableVertexAttribArray(x),I[x]=1),U[x]!==w&&(s.vertexAttribDivisor(x,w),U[x]=w)}function M(){const x=r.newAttributes,w=r.enabledAttributes;for(let P=0,I=w.length;P<I;P++)w[P]!==x[P]&&(s.disableVertexAttribArray(P),w[P]=0)}function S(x,w,P,I,U,B,z){z===!0?s.vertexAttribIPointer(x,w,P,U,B):s.vertexAttribPointer(x,w,P,I,U,B)}function v(x,w,P,I){_();const U=I.attributes,B=P.getAttributes(),z=w.defaultAttributeValues;for(const Y in B){const H=B[Y];if(H.location>=0){let et=U[Y];if(et===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),et!==void 0){const ct=et.normalized,K=et.itemSize,St=t.get(et);if(St===void 0)continue;const It=St.buffer,q=St.type,tt=St.bytesPerElement,ft=q===s.INT||q===s.UNSIGNED_INT||et.gpuType===ya;if(et.isInterleavedBufferAttribute){const lt=et.data,Pt=lt.stride,Ut=et.offset;if(lt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<H.locationSize;Ot++)p(H.location+Ot,lt.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ot=0;Ot<H.locationSize;Ot++)g(H.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,It);for(let Ot=0;Ot<H.locationSize;Ot++)S(H.location+Ot,K/H.locationSize,q,ct,Pt*tt,(Ut+K/H.locationSize*Ot)*tt,ft)}else{if(et.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,et.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let lt=0;lt<H.locationSize;lt++)g(H.location+lt);s.bindBuffer(s.ARRAY_BUFFER,It);for(let lt=0;lt<H.locationSize;lt++)S(H.location+lt,K/H.locationSize,q,ct,K*tt,K/H.locationSize*lt*tt,ft)}}else if(z!==void 0){const ct=z[Y];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(H.location,ct);break;case 3:s.vertexAttrib3fv(H.location,ct);break;case 4:s.vertexAttrib4fv(H.location,ct);break;default:s.vertexAttrib1fv(H.location,ct)}}}}M()}function A(){C();for(const x in i){const w=i[x];for(const P in w){const I=w[P];for(const U in I)u(I[U].object),delete I[U];delete w[P]}delete i[x]}}function b(x){if(i[x.id]===void 0)return;const w=i[x.id];for(const P in w){const I=w[P];for(const U in I)u(I[U].object),delete I[U];delete w[P]}delete i[x.id]}function T(x){for(const w in i){const P=i[w];if(P[x.id]===void 0)continue;const I=P[x.id];for(const U in I)u(I[U].object),delete I[U];delete P[x.id]}}function C(){y(),a=!0,r!==n&&(r=n,c(r.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Wd(s,t,e){let i;function n(c){i=c}function r(c,u){s.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,d){d!==0&&(s.drawArraysInstanced(i,c,u,d),e.update(u,i,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];e.update(f,i,1)}function l(c,u,d,h){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_]*h[_];e.update(m,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xd(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==qe&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Si&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gi&&!C)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:A,maxSamples:b}}function Yd(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Xi,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||n;return n=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!n||m===null||m.length===0||r&&!g)r?u(null):c();else{const M=r?0:i,S=M*4;let v=p.clippingState||null;l.value=v,v=u(m,h,S,f);for(let A=0;A!==S;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,v=f;S!==_;++S,v+=4)a.copy(d[S]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function qd(s){let t=new WeakMap;function e(a,o){return o===Gr?a.mapping=En:o===Hr&&(a.mapping=Tn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Gr||o===Hr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new sh(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class La extends kl{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Mn=4,xo=[.125,.215,.35,.446,.526,.582],Ki=20,_r=new La,Mo=new gt;let vr=null,xr=0,Mr=0,Sr=!1;const Yi=(1+Math.sqrt(5))/2,_n=1/Yi,So=[new D(-Yi,_n,0),new D(Yi,_n,0),new D(-_n,0,Yi),new D(_n,0,Yi),new D(0,Yi,-_n),new D(0,Yi,_n),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class _a{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){vr=this._renderer.getRenderTarget(),xr=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),Sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vr,xr,Mr),this._renderer.xr.enabled=Sr,t.scissorTest=!1,ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===En||t.mapping===Tn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vr=this._renderer.getRenderTarget(),xr=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),Sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:xi,format:qe,colorSpace:Pn,depthBuffer:!1},n=yo(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yo(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kd(r)),this._blurMaterial=Zd(r,t,e)}return n}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,_r)}_sceneToCubeUV(t,e,i,n){const o=new Be(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Mo),u.toneMapping=Ii,u.autoClear=!1;const f=new $n({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),m=new it(new Vt,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Mo),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;ys(n,M*S,p>2?S:0,S,S),u.setRenderTarget(n),_&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===En||t.mapping===Tn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bo());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ys(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,_r)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=So[(n-r-1)%So.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new it(this._lodPlanes[n],c),h=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Ki;g>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ki}`);const p=[];let M=0;for(let T=0;T<Ki;++T){const C=T/_,y=Math.exp(-C*C/2);p.push(y),T===0?M+=y:T<g&&(M+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:S}=this;h.dTheta.value=m,h.mipInt.value=S-i;const v=this._sizeLods[n],A=3*v*(n>S-Mn?n-S+Mn:0),b=4*(this._cubeSize-v);ys(e,A,b,3*v,2*v),l.setRenderTarget(e),l.render(d,_r)}}function Kd(s){const t=[],e=[],i=[];let n=s;const r=s-Mn+1+xo.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>s-Mn?l=xo[a-s+Mn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),S=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,C=b>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(y,_*m*b),S.set(h,g*m*b);const x=[b,b,b,b,b,b];v.set(x,p*m*b)}const A=new ae;A.setAttribute("position",new ge(M,_)),A.setAttribute("uv",new ge(S,g)),A.setAttribute("faceIndex",new ge(v,p)),t.push(A),n>Mn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yo(s,t,e){const i=new Ze(s,t,e);return i.texture.mapping=Hs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ys(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Zd(s,t,e){const i=new Float32Array(Ki),n=new D(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function bo(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Eo(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Pa(){return`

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
	`}function $d(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Gr||l===Hr,u=l===En||l===Tn;if(c||u){let d=t.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new _a(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&n(f)?(e===null&&(e=new _a(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function n(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Jd(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Wn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function jd(s,t,e,i){const n={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);for(const m in h.morphAttributes){const _=h.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}h.removeEventListener("dispose",a),delete n[h.id];const f=r.get(h);f&&(t.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const m in h)t.update(h[m],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],s.ARRAY_BUFFER)}}function c(d){const h=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let S=0,v=M.length;S<v;S+=3){const A=M[S+0],b=M[S+1],T=M[S+2];h.push(A,b,b,T,T,A)}}else if(m!==void 0){const M=m.array;_=m.version;for(let S=0,v=M.length/3-1;S<v;S+=3){const A=S+0,b=S+1,T=S+2;h.push(A,b,b,T,T,A)}}else return;const g=new(Rl(h)?Nl:Il)(h,1);g.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Qd(s,t,e){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,h*a,m),e.update(f,i,m))}function u(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(h,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function tf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ef(s,t,e){const i=new WeakMap,n=new de;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let x=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var f=x;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let A=o.attributes.position.count*v,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*b*4*d),C=new Ll(T,A,b,d);C.type=gi,C.needsUpdate=!0;const y=v*4;for(let w=0;w<d;w++){const P=p[w],I=M[w],U=S[w],B=A*b*4*w;for(let z=0;z<P.count;z++){const Y=z*y;m===!0&&(n.fromBufferAttribute(P,z),T[B+Y+0]=n.x,T[B+Y+1]=n.y,T[B+Y+2]=n.z,T[B+Y+3]=0),_===!0&&(n.fromBufferAttribute(I,z),T[B+Y+4]=n.x,T[B+Y+5]=n.y,T[B+Y+6]=n.z,T[B+Y+7]=0),g===!0&&(n.fromBufferAttribute(U,z),T[B+Y+8]=n.x,T[B+Y+9]=n.y,T[B+Y+10]=n.z,T[B+Y+11]=U.itemSize===4?n.w:1)}}h={count:d,texture:C,size:new yt(A,b)},i.set(o,h),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function nf(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=t.get(l,u);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return d}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class zl extends Le{constructor(t,e,i,n,r,a,o,l,c,u=Sn){if(u!==Sn&&u!==An)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Sn&&(i=ji),i===void 0&&u===An&&(i=wn),super(null,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Bl=new Le,To=new zl(1,1),Gl=new Ll,Hl=new Vc,Vl=new Ol,wo=[],Ao=[],Ro=new Float32Array(16),Co=new Float32Array(9),Lo=new Float32Array(4);function Nn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=wo[n];if(r===void 0&&(r=new Float32Array(n),wo[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ws(s,t){let e=Ao[t];e===void 0&&(e=new Int32Array(t),Ao[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function sf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function af(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function of(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function lf(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Lo.set(i),s.uniformMatrix2fv(this.addr,!1,Lo),Se(e,i)}}function cf(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Co.set(i),s.uniformMatrix3fv(this.addr,!1,Co),Se(e,i)}}function hf(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Ro.set(i),s.uniformMatrix4fv(this.addr,!1,Ro),Se(e,i)}}function uf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function df(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function ff(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function pf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function mf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function _f(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function vf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function xf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(To.compareFunction=Al,r=To):r=Bl,e.setTexture2D(t||r,n)}function Mf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Hl,n)}function Sf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Vl,n)}function yf(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Gl,n)}function bf(s){switch(s){case 5126:return sf;case 35664:return rf;case 35665:return af;case 35666:return of;case 35674:return lf;case 35675:return cf;case 35676:return hf;case 5124:case 35670:return uf;case 35667:case 35671:return df;case 35668:case 35672:return ff;case 35669:case 35673:return pf;case 5125:return mf;case 36294:return gf;case 36295:return _f;case 36296:return vf;case 35678:case 36198:case 36298:case 36306:case 35682:return xf;case 35679:case 36299:case 36307:return Mf;case 35680:case 36300:case 36308:case 36293:return Sf;case 36289:case 36303:case 36311:case 36292:return yf}}function Ef(s,t){s.uniform1fv(this.addr,t)}function Tf(s,t){const e=Nn(t,this.size,2);s.uniform2fv(this.addr,e)}function wf(s,t){const e=Nn(t,this.size,3);s.uniform3fv(this.addr,e)}function Af(s,t){const e=Nn(t,this.size,4);s.uniform4fv(this.addr,e)}function Rf(s,t){const e=Nn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cf(s,t){const e=Nn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lf(s,t){const e=Nn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pf(s,t){s.uniform1iv(this.addr,t)}function Df(s,t){s.uniform2iv(this.addr,t)}function If(s,t){s.uniform3iv(this.addr,t)}function Nf(s,t){s.uniform4iv(this.addr,t)}function Uf(s,t){s.uniform1uiv(this.addr,t)}function kf(s,t){s.uniform2uiv(this.addr,t)}function Of(s,t){s.uniform3uiv(this.addr,t)}function Ff(s,t){s.uniform4uiv(this.addr,t)}function zf(s,t,e){const i=this.cache,n=t.length,r=Ws(e,n);Me(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Bl,r[a])}function Bf(s,t,e){const i=this.cache,n=t.length,r=Ws(e,n);Me(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Hl,r[a])}function Gf(s,t,e){const i=this.cache,n=t.length,r=Ws(e,n);Me(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Vl,r[a])}function Hf(s,t,e){const i=this.cache,n=t.length,r=Ws(e,n);Me(i,r)||(s.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Gl,r[a])}function Vf(s){switch(s){case 5126:return Ef;case 35664:return Tf;case 35665:return wf;case 35666:return Af;case 35674:return Rf;case 35675:return Cf;case 35676:return Lf;case 5124:case 35670:return Pf;case 35667:case 35671:return Df;case 35668:case 35672:return If;case 35669:case 35673:return Nf;case 5125:return Uf;case 36294:return kf;case 36295:return Of;case 36296:return Ff;case 35678:case 36198:case 36298:case 36306:case 35682:return zf;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Hf}}class Wf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bf(e.type)}}class Xf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vf(e.type)}}class Yf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const yr=/(\w+)(\])?(\[|\.)?/g;function Po(s,t){s.seq.push(t),s.map[t.id]=t}function qf(s,t,e){const i=s.name,n=i.length;for(yr.lastIndex=0;;){const r=yr.exec(i),a=yr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Po(e,c===void 0?new Wf(o,s,t):new Xf(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Yf(o),Po(e,d)),e=d}}}class ks{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);qf(r,a,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Do(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Kf=37297;let Zf=0;function $f(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Io=new zt;function Jf(s){Kt._getMatrix(Io,Kt.workingColorSpace,s);const t=`mat3( ${Io.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case Vs:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function No(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+$f(s.getShaderSource(t),a)}else return n}function jf(s,t){const e=Jf(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qf(s,t){let e;switch(t){case hl:e="Linear";break;case ul:e="Reinhard";break;case dl:e="Cineon";break;case Sa:e="ACESFilmic";break;case fl:e="AgX";break;case pl:e="Neutral";break;case yc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bs=new D;function tp(){Kt.getLuminanceCoefficients(bs);const s=bs.x.toFixed(4),t=bs.y.toFixed(4),e=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ep(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xn).join(`
`)}function ip(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function np(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Xn(s){return s!==""}function Uo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ko(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sp=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(s){return s.replace(sp,ap)}const rp=new Map;function ap(s,t){let e=Bt[t];if(e===void 0){const i=rp.get(t);if(i!==void 0)e=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return va(e)}const op=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oo(s){return s.replace(op,lp)}function lp(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Fo(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function cp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ol?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function hp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case En:case Tn:t="ENVMAP_TYPE_CUBE";break;case Hs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function up(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Tn:t="ENVMAP_MODE_REFRACTION";break}return t}function dp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case cl:t="ENVMAP_BLENDING_MULTIPLY";break;case Mc:t="ENVMAP_BLENDING_MIX";break;case Sc:t="ENVMAP_BLENDING_ADD";break}return t}function fp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function pp(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=cp(e),c=hp(e),u=up(e),d=dp(e),h=fp(e),f=ep(e),m=ip(r),_=n.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Xn).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Xn).join(`
`),p.length>0&&(p+=`
`)):(g=[Fo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xn).join(`
`),p=[Fo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Qf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,jf("linearToOutputTexel",e.outputColorSpace),tp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xn).join(`
`)),a=va(a),a=Uo(a,e),a=ko(a,e),o=va(o),o=Uo(o,e),o=ko(o,e),a=Oo(a),o=Oo(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+g+a,v=M+p+o,A=Do(n,n.VERTEX_SHADER,S),b=Do(n,n.FRAGMENT_SHADER,v);n.attachShader(_,A),n.attachShader(_,b),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function T(w){if(s.debug.checkShaderErrors){const P=n.getProgramInfoLog(_).trim(),I=n.getShaderInfoLog(A).trim(),U=n.getShaderInfoLog(b).trim();let B=!0,z=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,A,b);else{const Y=No(n,A,"vertex"),H=No(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+Y+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(I===""||U==="")&&(z=!1);z&&(w.diagnostics={runnable:B,programLog:P,vertexShader:{log:I,prefix:g},fragmentShader:{log:U,prefix:p}})}n.deleteShader(A),n.deleteShader(b),C=new ks(n,_),y=np(n,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(_,Kf)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=b,this}let mp=0;class gp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new _p(t),e.set(t,i)),i}}class _p{constructor(t){this.id=mp++,this.code=t,this.usedTimes=0}}function vp(s,t,e,i,n,r,a){const o=new Pl,l=new gp,c=new Set,u=[],d=n.logarithmicDepthBuffer,h=n.vertexTextures;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,x,w,P,I){const U=P.fog,B=I.geometry,z=y.isMeshStandardMaterial?P.environment:null,Y=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),H=Y&&Y.mapping===Hs?Y.image.height:null,et=m[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ct=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,K=ct!==void 0?ct.length:0;let St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let It,q,tt,ft;if(et){const Xt=ei[et];It=Xt.vertexShader,q=Xt.fragmentShader}else It=y.vertexShader,q=y.fragmentShader,l.update(y),tt=l.getVertexShaderID(y),ft=l.getFragmentShaderID(y);const lt=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,Ot=I.isBatchedMesh===!0,ne=!!y.map,Wt=!!y.matcap,ue=!!Y,k=!!y.aoMap,ye=!!y.lightMap,Gt=!!y.bumpMap,Ht=!!y.normalMap,Dt=!!y.displacementMap,ee=!!y.emissiveMap,Ct=!!y.metalnessMap,L=!!y.roughnessMap,E=y.anisotropy>0,V=y.clearcoat>0,J=y.dispersion>0,Q=y.iridescence>0,Z=y.sheen>0,bt=y.transmission>0,pt=E&&!!y.anisotropyMap,vt=V&&!!y.clearcoatMap,qt=V&&!!y.clearcoatNormalMap,nt=V&&!!y.clearcoatRoughnessMap,xt=Q&&!!y.iridescenceMap,ut=Q&&!!y.iridescenceThicknessMap,ht=Z&&!!y.sheenColorMap,at=Z&&!!y.sheenRoughnessMap,Mt=!!y.specularMap,_t=!!y.specularColorMap,Et=!!y.specularIntensityMap,N=bt&&!!y.transmissionMap,j=bt&&!!y.thicknessMap,G=!!y.gradientMap,$=!!y.alphaMap,st=y.alphaTest>0,rt=!!y.alphaHash,Lt=!!y.extensions;let Jt=Ii;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Jt=s.toneMapping);const he={shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:It,fragmentShader:q,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:ft,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Pn,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:Wt,envMap:ue,envMapMode:ue&&Y.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:ye,bumpMap:Gt,normalMap:Ht,displacementMap:h&&Dt,emissiveMap:ee,normalMapObjectSpace:Ht&&y.normalMapType===wc,normalMapTangentSpace:Ht&&y.normalMapType===wl,metalnessMap:Ct,roughnessMap:L,anisotropy:E,anisotropyMap:pt,clearcoat:V,clearcoatMap:vt,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:J,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:ut,sheen:Z,sheenColorMap:ht,sheenRoughnessMap:at,specularMap:Mt,specularColorMap:_t,specularIntensityMap:Et,transmission:bt,transmissionMap:N,thicknessMap:j,gradientMap:G,opaque:y.transparent===!1&&y.blending===$i&&y.alphaToCoverage===!1,alphaMap:$,alphaTest:st,alphaHash:rt,combine:y.combine,mapUv:ne&&_(y.map.channel),aoMapUv:k&&_(y.aoMap.channel),lightMapUv:ye&&_(y.lightMap.channel),bumpMapUv:Gt&&_(y.bumpMap.channel),normalMapUv:Ht&&_(y.normalMap.channel),displacementMapUv:Dt&&_(y.displacementMap.channel),emissiveMapUv:ee&&_(y.emissiveMap.channel),metalnessMapUv:Ct&&_(y.metalnessMap.channel),roughnessMapUv:L&&_(y.roughnessMap.channel),anisotropyMapUv:pt&&_(y.anisotropyMap.channel),clearcoatMapUv:vt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(y.sheenRoughnessMap.channel),specularMapUv:Mt&&_(y.specularMap.channel),specularColorMapUv:_t&&_(y.specularColorMap.channel),specularIntensityMapUv:Et&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:j&&_(y.thicknessMap.channel),alphaMapUv:$&&_(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ht||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(ne||$),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Pt,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:St,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Jt,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===ie,decodeVideoTextureEmissive:ee&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ce,flipSided:y.side===Ae,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Lt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&y.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function p(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const w in y.defines)x.push(w),x.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(M(x,y),S(x,y),x.push(s.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function M(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function S(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){const x=m[y.type];let w;if(x){const P=ei[x];w=Jn.clone(P.uniforms)}else w=y.uniforms;return w}function A(y,x){let w;for(let P=0,I=u.length;P<I;P++){const U=u[P];if(U.cacheKey===x){w=U,++w.usedTimes;break}}return w===void 0&&(w=new pp(s,x,y,r),u.push(w)),w}function b(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function T(y){l.remove(y)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:C}}function xp(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Mp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function zo(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bo(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d,h,f,m,_,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function o(d,h,f,m,_,g){const p=a(d,h,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,h,f,m,_,g){const p=a(d,h,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||Mp),i.length>1&&i.sort(h||zo),n.length>1&&n.sort(h||zo)}function u(){for(let d=t,h=s.length;d<h;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:u,sort:c}}function Sp(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new Bo,s.set(i,[a])):n>=r.length?(a=new Bo,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function yp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new gt};break;case"SpotLight":e={position:new D,direction:new D,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function bp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Ep=0;function Tp(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wp(s){const t=new yp,e=bp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const n=new D,r=new ce,a=new ce;function o(c){let u=0,d=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,S=0,v=0,A=0,b=0,T=0;c.sort(Tp);for(let y=0,x=c.length;y<x;y++){const w=c[y],P=w.color,I=w.intensity,U=w.distance,B=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=P.r*I,d+=P.g*I,h+=P.b*I;else if(w.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(w.sh.coefficients[z],I);T++}else if(w.isDirectionalLight){const z=t.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Y=w.shadow,H=e.get(w);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=w.shadow.matrix,M++}i.directional[f]=z,f++}else if(w.isSpotLight){const z=t.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(P).multiplyScalar(I),z.distance=U,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,i.spot[_]=z;const Y=w.shadow;if(w.map&&(i.spotLightMap[A]=w.map,A++,Y.updateMatrices(w),w.castShadow&&b++),i.spotLightMatrix[_]=Y.matrix,w.castShadow){const H=e.get(w);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=B,v++}_++}else if(w.isRectAreaLight){const z=t.get(w);z.color.copy(P).multiplyScalar(I),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=z,g++}else if(w.isPointLight){const z=t.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){const Y=w.shadow,H=e.get(w);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=w.shadow.matrix,S++}i.point[m]=z,m++}else if(w.isHemisphereLight){const z=t.get(w);z.skyColor.copy(w.color).multiplyScalar(I),z.groundColor.copy(w.groundColor).multiplyScalar(I),i.hemi[p]=z,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==A||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+A-b,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,C.directionalLength=f,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=A,C.numLightProbes=T,i.version=Ep++)}function l(c,u){let d=0,h=0,f=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const S=c[p];if(S.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),d++}else if(S.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function Go(s){const t=new wp(s),e=[],i=[];function n(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ap(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new Go(s),t.set(n,[o])):r>=a.length?(o=new Go(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Rp extends en{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ec,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cp extends en{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pp=`uniform sampler2D shadow_pass;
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
}`;function Dp(s,t,e){let i=new Ca;const n=new yt,r=new yt,a=new de,o=new Rp({depthPacking:Tc}),l=new Cp,c={},u=e.maxTextureSize,d={[Ui]:Ae,[Ae]:Ui,[Ce]:Ce},h=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Lp,fragmentShader:Pp}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new ae;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new it(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let p=this.type;this.render=function(b,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const y=s.getRenderTarget(),x=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),P=s.state;P.setBlending(vi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=p!==di&&this.type===di,U=p===di&&this.type!==di;for(let B=0,z=b.length;B<z;B++){const Y=b[B],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const et=H.getFrameExtents();if(n.multiply(et),r.copy(H.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/et.x),n.x=r.x*et.x,H.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/et.y),n.y=r.y*et.y,H.mapSize.y=r.y)),H.map===null||I===!0||U===!0){const K=this.type!==di?{minFilter:Ke,magFilter:Ke}:{};H.map!==null&&H.map.dispose(),H.map=new Ze(n.x,n.y,K),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const ct=H.getViewportCount();for(let K=0;K<ct;K++){const St=H.getViewport(K);a.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),P.viewport(a),H.updateMatrices(Y,K),i=H.getFrustum(),v(T,C,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===di&&M(H,C),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(y,x,w)};function M(b,T){const C=t.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ze(n.x,n.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,C,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,C,f,_,null)}function S(b,T,C,y){let x=null;const w=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)x=w;else if(x=C.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const P=x.uuid,I=T.uuid;let U=c[P];U===void 0&&(U={},c[P]=U);let B=U[I];B===void 0&&(B=x.clone(),U[I]=B,T.addEventListener("dispose",A)),x=B}if(x.visible=T.visible,x.wireframe=T.wireframe,y===di?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const P=s.properties.get(x);P.light=C}return x}function v(b,T,C,y,x){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===di)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const I=t.update(b),U=b.material;if(Array.isArray(U)){const B=I.groups;for(let z=0,Y=B.length;z<Y;z++){const H=B[z],et=U[H.materialIndex];if(et&&et.visible){const ct=S(b,et,y,x);b.onBeforeShadow(s,b,T,C,I,ct,H),s.renderBufferDirect(C,null,I,ct,b,H),b.onAfterShadow(s,b,T,C,I,ct,H)}}}else if(U.visible){const B=S(b,U,y,x);b.onBeforeShadow(s,b,T,C,I,B,null),s.renderBufferDirect(C,null,I,B,b,null),b.onAfterShadow(s,b,T,C,I,B,null)}}const P=b.children;for(let I=0,U=P.length;I<U;I++)v(P[I],T,C,y,x)}function A(b){b.target.removeEventListener("dispose",A);for(const C in c){const y=c[C],x=b.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Ip={[Nr]:Ur,[kr]:zr,[Or]:Br,[bn]:Fr,[Ur]:Nr,[zr]:kr,[Br]:Or,[Fr]:bn};function Np(s,t){function e(){let N=!1;const j=new de;let G=null;const $=new de(0,0,0,0);return{setMask:function(st){G!==st&&!N&&(s.colorMask(st,st,st,st),G=st)},setLocked:function(st){N=st},setClear:function(st,rt,Lt,Jt,he){he===!0&&(st*=Jt,rt*=Jt,Lt*=Jt),j.set(st,rt,Lt,Jt),$.equals(j)===!1&&(s.clearColor(st,rt,Lt,Jt),$.copy(j))},reset:function(){N=!1,G=null,$.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,G=null,$=null,st=null;return{setReversed:function(rt){if(j!==rt){const Lt=t.get("EXT_clip_control");j?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const Jt=st;st=null,this.setClear(Jt)}j=rt},getReversed:function(){return j},setTest:function(rt){rt?lt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(rt){G!==rt&&!N&&(s.depthMask(rt),G=rt)},setFunc:function(rt){if(j&&(rt=Ip[rt]),$!==rt){switch(rt){case Nr:s.depthFunc(s.NEVER);break;case Ur:s.depthFunc(s.ALWAYS);break;case kr:s.depthFunc(s.LESS);break;case bn:s.depthFunc(s.LEQUAL);break;case Or:s.depthFunc(s.EQUAL);break;case Fr:s.depthFunc(s.GEQUAL);break;case zr:s.depthFunc(s.GREATER);break;case Br:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=rt}},setLocked:function(rt){N=rt},setClear:function(rt){st!==rt&&(j&&(rt=1-rt),s.clearDepth(rt),st=rt)},reset:function(){N=!1,G=null,$=null,st=null,j=!1}}}function n(){let N=!1,j=null,G=null,$=null,st=null,rt=null,Lt=null,Jt=null,he=null;return{setTest:function(Xt){N||(Xt?lt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(Xt){j!==Xt&&!N&&(s.stencilMask(Xt),j=Xt)},setFunc:function(Xt,_e,fe){(G!==Xt||$!==_e||st!==fe)&&(s.stencilFunc(Xt,_e,fe),G=Xt,$=_e,st=fe)},setOp:function(Xt,_e,fe){(rt!==Xt||Lt!==_e||Jt!==fe)&&(s.stencilOp(Xt,_e,fe),rt=Xt,Lt=_e,Jt=fe)},setLocked:function(Xt){N=Xt},setClear:function(Xt){he!==Xt&&(s.clearStencil(Xt),he=Xt)},reset:function(){N=!1,j=null,G=null,$=null,st=null,rt=null,Lt=null,Jt=null,he=null}}}const r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,S=null,v=null,A=null,b=null,T=new gt(0,0,0),C=0,y=!1,x=null,w=null,P=null,I=null,U=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Y>=2);let et=null,ct={};const K=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),It=new de().fromArray(K),q=new de().fromArray(St);function tt(N,j,G,$){const st=new Uint8Array(4),rt=s.createTexture();s.bindTexture(N,rt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<G;Lt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(j+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return rt}const ft={};ft[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(bn),Gt(!1),Ht(Ya),lt(s.CULL_FACE),k(vi);function lt(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function Pt(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function Ut(N,j){return d[N]!==j?(s.bindFramebuffer(N,j),d[N]=j,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=j),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Ot(N,j){let G=f,$=!1;if(N){G=h.get(j),G===void 0&&(G=[],h.set(j,G));const st=N.textures;if(G.length!==st.length||G[0]!==s.COLOR_ATTACHMENT0){for(let rt=0,Lt=st.length;rt<Lt;rt++)G[rt]=s.COLOR_ATTACHMENT0+rt;G.length=st.length,$=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,$=!0);$&&s.drawBuffers(G)}function ne(N){return m!==N?(s.useProgram(N),m=N,!0):!1}const Wt={[qi]:s.FUNC_ADD,[nc]:s.FUNC_SUBTRACT,[sc]:s.FUNC_REVERSE_SUBTRACT};Wt[rc]=s.MIN,Wt[ac]=s.MAX;const ue={[oc]:s.ZERO,[lc]:s.ONE,[cc]:s.SRC_COLOR,[Dr]:s.SRC_ALPHA,[mc]:s.SRC_ALPHA_SATURATE,[fc]:s.DST_COLOR,[uc]:s.DST_ALPHA,[hc]:s.ONE_MINUS_SRC_COLOR,[Ir]:s.ONE_MINUS_SRC_ALPHA,[pc]:s.ONE_MINUS_DST_COLOR,[dc]:s.ONE_MINUS_DST_ALPHA,[gc]:s.CONSTANT_COLOR,[_c]:s.ONE_MINUS_CONSTANT_COLOR,[vc]:s.CONSTANT_ALPHA,[xc]:s.ONE_MINUS_CONSTANT_ALPHA};function k(N,j,G,$,st,rt,Lt,Jt,he,Xt){if(N===vi){_===!0&&(Pt(s.BLEND),_=!1);return}if(_===!1&&(lt(s.BLEND),_=!0),N!==ic){if(N!==g||Xt!==y){if((p!==qi||v!==qi)&&(s.blendEquation(s.FUNC_ADD),p=qi,v=qi),Xt)switch(N){case $i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFunc(s.ONE,s.ONE);break;case qa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ka:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ka:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,S=null,A=null,b=null,T.set(0,0,0),C=0,g=N,y=Xt}return}st=st||j,rt=rt||G,Lt=Lt||$,(j!==p||st!==v)&&(s.blendEquationSeparate(Wt[j],Wt[st]),p=j,v=st),(G!==M||$!==S||rt!==A||Lt!==b)&&(s.blendFuncSeparate(ue[G],ue[$],ue[rt],ue[Lt]),M=G,S=$,A=rt,b=Lt),(Jt.equals(T)===!1||he!==C)&&(s.blendColor(Jt.r,Jt.g,Jt.b,he),T.copy(Jt),C=he),g=N,y=!1}function ye(N,j){N.side===Ce?Pt(s.CULL_FACE):lt(s.CULL_FACE);let G=N.side===Ae;j&&(G=!G),Gt(G),N.blending===$i&&N.transparent===!1?k(vi):k(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const $=N.stencilWrite;o.setTest($),$&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(N){x!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),x=N)}function Ht(N){N!==tc?(lt(s.CULL_FACE),N!==w&&(N===Ya?s.cullFace(s.BACK):N===ec?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),w=N}function Dt(N){N!==P&&(z&&s.lineWidth(N),P=N)}function ee(N,j,G){N?(lt(s.POLYGON_OFFSET_FILL),(I!==j||U!==G)&&(s.polygonOffset(j,G),I=j,U=G)):Pt(s.POLYGON_OFFSET_FILL)}function Ct(N){N?lt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function L(N){N===void 0&&(N=s.TEXTURE0+B-1),et!==N&&(s.activeTexture(N),et=N)}function E(N,j,G){G===void 0&&(et===null?G=s.TEXTURE0+B-1:G=et);let $=ct[G];$===void 0&&($={type:void 0,texture:void 0},ct[G]=$),($.type!==N||$.texture!==j)&&(et!==G&&(s.activeTexture(G),et=G),s.bindTexture(N,j||ft[N]),$.type=N,$.texture=j)}function V(){const N=ct[et];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(N){It.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),It.copy(N))}function at(N){q.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function Mt(N,j){let G=c.get(j);G===void 0&&(G=new WeakMap,c.set(j,G));let $=G.get(N);$===void 0&&($=s.getUniformBlockIndex(j,N.name),G.set(N,$))}function _t(N,j){const $=c.get(j).get(N);l.get(j)!==$&&(s.uniformBlockBinding(j,$,N.__bindingPointIndex),l.set(j,$))}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},et=null,ct={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,S=null,v=null,A=null,b=null,T=new gt(0,0,0),C=0,y=!1,x=null,w=null,P=null,I=null,U=null,It.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Pt,bindFramebuffer:Ut,drawBuffers:Ot,useProgram:ne,setBlending:k,setMaterial:ye,setFlipSided:Gt,setCullFace:Ht,setLineWidth:Dt,setPolygonOffset:ee,setScissorTest:Ct,activeTexture:L,bindTexture:E,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:xt,texImage3D:ut,updateUBOMapping:Mt,uniformBlockBinding:_t,texStorage2D:qt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:bt,compressedTexSubImage2D:pt,compressedTexSubImage3D:vt,scissor:ht,viewport:at,reset:Et}}function Ho(s,t,e,i){const n=Up(i);switch(e){case xl:return s*t;case Sl:return s*t;case yl:return s*t*2;case bl:return s*t/n.components*n.byteLength;case Ta:return s*t/n.components*n.byteLength;case El:return s*t*2/n.components*n.byteLength;case wa:return s*t*2/n.components*n.byteLength;case Ml:return s*t*3/n.components*n.byteLength;case qe:return s*t*4/n.components*n.byteLength;case Aa:return s*t*4/n.components*n.byteLength;case Ps:case Ds:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Is:case Ns:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xr:case qr:return Math.max(s,16)*Math.max(t,8)/4;case Wr:case Yr:return Math.max(s,8)*Math.max(t,8)/2;case Kr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ea:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ia:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case na:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ra:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case aa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case oa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case la:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ca:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ha:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Us:case ua:case da:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Tl:case fa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pa:case ma:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(s){switch(s){case Si:case gl:return{byteLength:1,components:1};case Zn:case _l:case xi:return{byteLength:2,components:1};case ba:case Ea:return{byteLength:2,components:4};case ji:case ya:case gi:return{byteLength:4,components:1};case vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function kp(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return f?new OffscreenCanvas(L,E):zs("canvas")}function _(L,E,V){let J=1;const Q=Ct(L);if((Q.width>V||Q.height>V)&&(J=V/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(J*Q.width),bt=Math.floor(J*Q.height);d===void 0&&(d=m(Z,bt));const pt=E?m(Z,bt):d;return pt.width=Z,pt.height=bt,pt.getContext("2d").drawImage(L,0,0,Z,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+bt+")."),pt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(L,E,V,J,Q=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=E;if(E===s.RED&&(V===s.FLOAT&&(Z=s.R32F),V===s.HALF_FLOAT&&(Z=s.R16F),V===s.UNSIGNED_BYTE&&(Z=s.R8)),E===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.R8UI),V===s.UNSIGNED_SHORT&&(Z=s.R16UI),V===s.UNSIGNED_INT&&(Z=s.R32UI),V===s.BYTE&&(Z=s.R8I),V===s.SHORT&&(Z=s.R16I),V===s.INT&&(Z=s.R32I)),E===s.RG&&(V===s.FLOAT&&(Z=s.RG32F),V===s.HALF_FLOAT&&(Z=s.RG16F),V===s.UNSIGNED_BYTE&&(Z=s.RG8)),E===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RG8UI),V===s.UNSIGNED_SHORT&&(Z=s.RG16UI),V===s.UNSIGNED_INT&&(Z=s.RG32UI),V===s.BYTE&&(Z=s.RG8I),V===s.SHORT&&(Z=s.RG16I),V===s.INT&&(Z=s.RG32I)),E===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),V===s.UNSIGNED_INT&&(Z=s.RGB32UI),V===s.BYTE&&(Z=s.RGB8I),V===s.SHORT&&(Z=s.RGB16I),V===s.INT&&(Z=s.RGB32I)),E===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),V===s.UNSIGNED_INT&&(Z=s.RGBA32UI),V===s.BYTE&&(Z=s.RGBA8I),V===s.SHORT&&(Z=s.RGBA16I),V===s.INT&&(Z=s.RGBA32I)),E===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),E===s.RGBA){const bt=Q?Vs:Kt.getTransfer(J);V===s.FLOAT&&(Z=s.RGBA32F),V===s.HALF_FLOAT&&(Z=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Z=bt===ie?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(L,E){let V;return L?E===null||E===ji||E===wn?V=s.DEPTH24_STENCIL8:E===gi?V=s.DEPTH32F_STENCIL8:E===Zn&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ji||E===wn?V=s.DEPTH_COMPONENT24:E===gi?V=s.DEPTH_COMPONENT32F:E===Zn&&(V=s.DEPTH_COMPONENT16),V}function A(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ke&&L.minFilter!==ii?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){const E=L.target;E.removeEventListener("dispose",b),C(E),E.isVideoTexture&&u.delete(E)}function T(L){const E=L.target;E.removeEventListener("dispose",T),x(E)}function C(L){const E=i.get(L);if(E.__webglInit===void 0)return;const V=L.source,J=h.get(V);if(J){const Q=J[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(L),Object.keys(J).length===0&&h.delete(V)}i.remove(L)}function y(L){const E=i.get(L);s.deleteTexture(E.__webglTexture);const V=L.source,J=h.get(V);delete J[E.__cacheKey],a.memory.textures--}function x(L){const E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let Q=0;Q<E.__webglFramebuffer[J].length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[J][Q]);else s.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)s.deleteFramebuffer(E.__webglFramebuffer[J]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=L.textures;for(let J=0,Q=V.length;J<Q;J++){const Z=i.get(V[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(L)}let w=0;function P(){w=0}function I(){const L=w;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),w+=1,L}function U(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function B(L,E){const V=i.get(L);if(L.isVideoTexture&&Dt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,L,E);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+E)}function z(L,E){const V=i.get(L);if(L.version>0&&V.__version!==L.version){q(V,L,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+E)}function Y(L,E){const V=i.get(L);if(L.version>0&&V.__version!==L.version){q(V,L,E);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+E)}function H(L,E){const V=i.get(L);if(L.version>0&&V.__version!==L.version){tt(V,L,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+E)}const et={[Ji]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[Vr]:s.MIRRORED_REPEAT},ct={[Ke]:s.NEAREST,[bc]:s.NEAREST_MIPMAP_NEAREST,[ns]:s.NEAREST_MIPMAP_LINEAR,[ii]:s.LINEAR,[Ks]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},K={[Ac]:s.NEVER,[Ic]:s.ALWAYS,[Rc]:s.LESS,[Al]:s.LEQUAL,[Cc]:s.EQUAL,[Dc]:s.GEQUAL,[Lc]:s.GREATER,[Pc]:s.NOTEQUAL};function St(L,E){if(E.type===gi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ii||E.magFilter===Ks||E.magFilter===ns||E.magFilter===Zi||E.minFilter===ii||E.minFilter===Ks||E.minFilter===ns||E.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,et[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,et[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,et[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ct[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==ns&&E.minFilter!==Zi||E.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function It(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",b));const J=E.source;let Q=h.get(J);Q===void 0&&(Q={},h.set(J,Q));const Z=U(E);if(Z!==L.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[Z].usedTimes++;const bt=Q[L.__cacheKey];bt!==void 0&&(Q[L.__cacheKey].usedTimes--,bt.usedTimes===0&&y(E)),L.__cacheKey=Z,L.__webglTexture=Q[Z].texture}return V}function q(L,E,V){let J=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=s.TEXTURE_3D);const Q=It(L,E),Z=E.source;e.bindTexture(J,L.__webglTexture,s.TEXTURE0+V);const bt=i.get(Z);if(Z.version!==bt.__version||Q===!0){e.activeTexture(s.TEXTURE0+V);const pt=Kt.getPrimaries(Kt.workingColorSpace),vt=E.colorSpace===fi?null:Kt.getPrimaries(E.colorSpace),qt=E.colorSpace===fi||pt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=_(E.image,!1,n.maxTextureSize);nt=ee(E,nt);const xt=r.convert(E.format,E.colorSpace),ut=r.convert(E.type);let ht=S(E.internalFormat,xt,ut,E.colorSpace,E.isVideoTexture);St(J,E);let at;const Mt=E.mipmaps,_t=E.isVideoTexture!==!0,Et=bt.__version===void 0||Q===!0,N=Z.dataReady,j=A(E,nt);if(E.isDepthTexture)ht=v(E.format===An,E.type),Et&&(_t?e.texStorage2D(s.TEXTURE_2D,1,ht,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,ht,nt.width,nt.height,0,xt,ut,null));else if(E.isDataTexture)if(Mt.length>0){_t&&Et&&e.texStorage2D(s.TEXTURE_2D,j,ht,Mt[0].width,Mt[0].height);for(let G=0,$=Mt.length;G<$;G++)at=Mt[G],_t?N&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,at.width,at.height,xt,ut,at.data):e.texImage2D(s.TEXTURE_2D,G,ht,at.width,at.height,0,xt,ut,at.data);E.generateMipmaps=!1}else _t?(Et&&e.texStorage2D(s.TEXTURE_2D,j,ht,nt.width,nt.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,ut,nt.data)):e.texImage2D(s.TEXTURE_2D,0,ht,nt.width,nt.height,0,xt,ut,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){_t&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,j,ht,Mt[0].width,Mt[0].height,nt.depth);for(let G=0,$=Mt.length;G<$;G++)if(at=Mt[G],E.format!==qe)if(xt!==null)if(_t){if(N)if(E.layerUpdates.size>0){const st=Ho(at.width,at.height,E.format,E.type);for(const rt of E.layerUpdates){const Lt=at.data.subarray(rt*st/at.data.BYTES_PER_ELEMENT,(rt+1)*st/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,rt,at.width,at.height,1,xt,Lt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,at.width,at.height,nt.depth,xt,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,ht,at.width,at.height,nt.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,at.width,at.height,nt.depth,xt,ut,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,G,ht,at.width,at.height,nt.depth,0,xt,ut,at.data)}else{_t&&Et&&e.texStorage2D(s.TEXTURE_2D,j,ht,Mt[0].width,Mt[0].height);for(let G=0,$=Mt.length;G<$;G++)at=Mt[G],E.format!==qe?xt!==null?_t?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,at.width,at.height,xt,at.data):e.compressedTexImage2D(s.TEXTURE_2D,G,ht,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?N&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,at.width,at.height,xt,ut,at.data):e.texImage2D(s.TEXTURE_2D,G,ht,at.width,at.height,0,xt,ut,at.data)}else if(E.isDataArrayTexture)if(_t){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,j,ht,nt.width,nt.height,nt.depth),N)if(E.layerUpdates.size>0){const G=Ho(nt.width,nt.height,E.format,E.type);for(const $ of E.layerUpdates){const st=nt.data.subarray($*G/nt.data.BYTES_PER_ELEMENT,($+1)*G/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,nt.width,nt.height,1,xt,ut,st)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,ut,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,nt.width,nt.height,nt.depth,0,xt,ut,nt.data);else if(E.isData3DTexture)_t?(Et&&e.texStorage3D(s.TEXTURE_3D,j,ht,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,ut,nt.data)):e.texImage3D(s.TEXTURE_3D,0,ht,nt.width,nt.height,nt.depth,0,xt,ut,nt.data);else if(E.isFramebufferTexture){if(Et)if(_t)e.texStorage2D(s.TEXTURE_2D,j,ht,nt.width,nt.height);else{let G=nt.width,$=nt.height;for(let st=0;st<j;st++)e.texImage2D(s.TEXTURE_2D,st,ht,G,$,0,xt,ut,null),G>>=1,$>>=1}}else if(Mt.length>0){if(_t&&Et){const G=Ct(Mt[0]);e.texStorage2D(s.TEXTURE_2D,j,ht,G.width,G.height)}for(let G=0,$=Mt.length;G<$;G++)at=Mt[G],_t?N&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,xt,ut,at):e.texImage2D(s.TEXTURE_2D,G,ht,xt,ut,at);E.generateMipmaps=!1}else if(_t){if(Et){const G=Ct(nt);e.texStorage2D(s.TEXTURE_2D,j,ht,G.width,G.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,ut,nt)}else e.texImage2D(s.TEXTURE_2D,0,ht,xt,ut,nt);g(E)&&p(J),bt.__version=Z.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function tt(L,E,V){if(E.image.length!==6)return;const J=It(L,E),Q=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);const Z=i.get(Q);if(Q.version!==Z.__version||J===!0){e.activeTexture(s.TEXTURE0+V);const bt=Kt.getPrimaries(Kt.workingColorSpace),pt=E.colorSpace===fi?null:Kt.getPrimaries(E.colorSpace),vt=E.colorSpace===fi||bt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const qt=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let $=0;$<6;$++)!qt&&!nt?xt[$]=_(E.image[$],!0,n.maxCubemapSize):xt[$]=nt?E.image[$].image:E.image[$],xt[$]=ee(E,xt[$]);const ut=xt[0],ht=r.convert(E.format,E.colorSpace),at=r.convert(E.type),Mt=S(E.internalFormat,ht,at,E.colorSpace),_t=E.isVideoTexture!==!0,Et=Z.__version===void 0||J===!0,N=Q.dataReady;let j=A(E,ut);St(s.TEXTURE_CUBE_MAP,E);let G;if(qt){_t&&Et&&e.texStorage2D(s.TEXTURE_CUBE_MAP,j,Mt,ut.width,ut.height);for(let $=0;$<6;$++){G=xt[$].mipmaps;for(let st=0;st<G.length;st++){const rt=G[st];E.format!==qe?ht!==null?_t?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,st,0,0,rt.width,rt.height,ht,rt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,st,Mt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,st,0,0,rt.width,rt.height,ht,at,rt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,st,Mt,rt.width,rt.height,0,ht,at,rt.data)}}}else{if(G=E.mipmaps,_t&&Et){G.length>0&&j++;const $=Ct(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,j,Mt,$.width,$.height)}for(let $=0;$<6;$++)if(nt){_t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,xt[$].width,xt[$].height,ht,at,xt[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Mt,xt[$].width,xt[$].height,0,ht,at,xt[$].data);for(let st=0;st<G.length;st++){const Lt=G[st].image[$].image;_t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,st+1,0,0,Lt.width,Lt.height,ht,at,Lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,st+1,Mt,Lt.width,Lt.height,0,ht,at,Lt.data)}}else{_t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ht,at,xt[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Mt,ht,at,xt[$]);for(let st=0;st<G.length;st++){const rt=G[st];_t?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,st+1,0,0,ht,at,rt.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,st+1,Mt,ht,at,rt.image[$])}}}g(E)&&p(s.TEXTURE_CUBE_MAP),Z.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ft(L,E,V,J,Q,Z){const bt=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),vt=S(V.internalFormat,bt,pt,V.colorSpace),qt=i.get(E),nt=i.get(V);if(nt.__renderTarget=E,!qt.__hasExternalTextures){const xt=Math.max(1,E.width>>Z),ut=Math.max(1,E.height>>Z);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,vt,xt,ut,E.depth,0,bt,pt,null):e.texImage2D(Q,Z,vt,xt,ut,0,bt,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),Ht(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Q,nt.__webglTexture,0,Gt(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Q,nt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(L,E,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){const J=E.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=v(E.stencilBuffer,Q),bt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=Gt(E);Ht(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,Z,E.width,E.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,L)}else{const J=E.textures;for(let Q=0;Q<J.length;Q++){const Z=J[Q],bt=r.convert(Z.format,Z.colorSpace),pt=r.convert(Z.type),vt=S(Z.internalFormat,bt,pt,Z.colorSpace),qt=Gt(E);V&&Ht(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,vt,E.width,E.height):Ht(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,vt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,vt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);const Q=J.__webglTexture,Z=Gt(E);if(E.depthTexture.format===Sn)Ht(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(E.depthTexture.format===An)Ht(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ut(L){const E=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=J}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Pt(E.__webglFramebuffer,L)}else if(V){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=s.createRenderbuffer(),lt(E.__webglDepthbuffer[J],L,!1);else{const Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),lt(E.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(L,E,V){const J=i.get(L);E!==void 0&&ft(J.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ut(L)}function ne(L){const E=L.texture,V=i.get(L),J=i.get(E);L.addEventListener("dispose",T);const Q=L.textures,Z=L.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=E.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let vt=0;vt<E.mipmaps.length;vt++)V.__webglFramebuffer[pt][vt]=s.createFramebuffer()}else V.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)V.__webglFramebuffer[pt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(bt)for(let pt=0,vt=Q.length;pt<vt;pt++){const qt=i.get(Q[pt]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Ht(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<Q.length;pt++){const vt=Q[pt];V.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);const qt=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),xt=S(vt.internalFormat,qt,nt,vt.colorSpace,L.isXRRenderTarget===!0),ut=Gt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,xt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),St(s.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)ft(V.__webglFramebuffer[pt][vt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else ft(V.__webglFramebuffer[pt],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let pt=0,vt=Q.length;pt<vt;pt++){const qt=Q[pt],nt=i.get(qt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),St(s.TEXTURE_2D,qt),ft(V.__webglFramebuffer,L,qt,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,0),g(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),St(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)ft(V.__webglFramebuffer[vt],L,E,s.COLOR_ATTACHMENT0,pt,vt);else ft(V.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,pt,0);g(E)&&p(pt),e.unbindTexture()}L.depthBuffer&&Ut(L)}function Wt(L){const E=L.textures;for(let V=0,J=E.length;V<J;V++){const Q=E[V];if(g(Q)){const Z=M(L),bt=i.get(Q).__webglTexture;e.bindTexture(Z,bt),p(Z),e.unbindTexture()}}}const ue=[],k=[];function ye(L){if(L.samples>0){if(Ht(L)===!1){const E=L.textures,V=L.width,J=L.height;let Q=s.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=i.get(L),pt=E.length>1;if(pt)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const qt=i.get(E[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,V,J,0,0,V,J,Q,s.NEAREST),l===!0&&(ue.length=0,k.length=0,ue.push(s.COLOR_ATTACHMENT0+vt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ue.push(Z),k.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const qt=i.get(E[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Gt(L){return Math.min(n.maxSamples,L.samples)}function Ht(L){const E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(L){const E=a.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function ee(L,E){const V=L.colorSpace,J=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Pn&&V!==fi&&(Kt.getTransfer(V)===ie?(J!==qe||Q!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=Ot,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Ht}function Op(s,t){function e(i,n=fi){let r;const a=Kt.getTransfer(n);if(i===Si)return s.UNSIGNED_BYTE;if(i===ba)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ea)return s.UNSIGNED_SHORT_5_5_5_1;if(i===vl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===gl)return s.BYTE;if(i===_l)return s.SHORT;if(i===Zn)return s.UNSIGNED_SHORT;if(i===ya)return s.INT;if(i===ji)return s.UNSIGNED_INT;if(i===gi)return s.FLOAT;if(i===xi)return s.HALF_FLOAT;if(i===xl)return s.ALPHA;if(i===Ml)return s.RGB;if(i===qe)return s.RGBA;if(i===Sl)return s.LUMINANCE;if(i===yl)return s.LUMINANCE_ALPHA;if(i===Sn)return s.DEPTH_COMPONENT;if(i===An)return s.DEPTH_STENCIL;if(i===bl)return s.RED;if(i===Ta)return s.RED_INTEGER;if(i===El)return s.RG;if(i===wa)return s.RG_INTEGER;if(i===Aa)return s.RGBA_INTEGER;if(i===Ps||i===Ds||i===Is||i===Ns)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ps)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ps)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ds)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wr||i===Xr||i===Yr||i===qr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kr||i===Zr||i===$r)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kr||i===Zr)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$r)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jr||i===jr||i===Qr||i===ta||i===ea||i===ia||i===na||i===sa||i===ra||i===aa||i===oa||i===la||i===ca||i===ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jr)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jr)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qr)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ta)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ea)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ia)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===na)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ra)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===aa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===la)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ca)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ha)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Us||i===ua||i===da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Us)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===fa||i===pa||i===ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Us)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class Fp extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class te extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zp={type:"move"};class br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Bp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gp=`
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

}`;class Hp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Le,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ve({vertexShader:Bp,fragmentShader:Gp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vp extends Dn{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null;const _=new Hp,g=e.getContextAttributes();let p=null,M=null;const S=[],v=[],A=new yt;let b=null;const T=new Be;T.viewport=new de;const C=new Be;C.viewport=new de;const y=[T,C],x=new Fp;let w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=S[q];return tt===void 0&&(tt=new br,S[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=S[q];return tt===void 0&&(tt=new br,S[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=S[q];return tt===void 0&&(tt=new br,S[q]=tt),tt.getHandSpace()};function I(q){const tt=v.indexOf(q.inputSource);if(tt===-1)return;const ft=S[tt];ft!==void 0&&(ft.update(q.inputSource,q.frame,c||a),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",B);for(let q=0;q<S.length;q++){const tt=v[q];tt!==null&&(v[q]=null,S[q].disconnect(tt))}w=null,P=null,_.reset(),t.setRenderTarget(p),f=null,h=null,d=null,n=null,M=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",U),n.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),n.renderState.layers===void 0){const tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ze(f.framebufferWidth,f.framebufferHeight,{format:qe,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,ft=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?An:Sn,ft=g.stencil?wn:ji);const Pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(n,e),h=d.createProjectionLayer(Pt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Ze(h.textureWidth,h.textureHeight,{format:qe,type:Si,depthTexture:new zl(h.textureWidth,h.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),It.setContext(n),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(q){for(let tt=0;tt<q.removed.length;tt++){const ft=q.removed[tt],lt=v.indexOf(ft);lt>=0&&(v[lt]=null,S[lt].disconnect(ft))}for(let tt=0;tt<q.added.length;tt++){const ft=q.added[tt];let lt=v.indexOf(ft);if(lt===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=v.length){v.push(ft),lt=Ut;break}else if(v[Ut]===null){v[Ut]=ft,lt=Ut;break}if(lt===-1)break}const Pt=S[lt];Pt&&Pt.connect(ft)}}const z=new D,Y=new D;function H(q,tt,ft){z.setFromMatrixPosition(tt.matrixWorld),Y.setFromMatrixPosition(ft.matrixWorld);const lt=z.distanceTo(Y),Pt=tt.projectionMatrix.elements,Ut=ft.projectionMatrix.elements,Ot=Pt[14]/(Pt[10]-1),ne=Pt[14]/(Pt[10]+1),Wt=(Pt[9]+1)/Pt[5],ue=(Pt[9]-1)/Pt[5],k=(Pt[8]-1)/Pt[0],ye=(Ut[8]+1)/Ut[0],Gt=Ot*k,Ht=Ot*ye,Dt=lt/(-k+ye),ee=Dt*-k;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ee),q.translateZ(Dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Ct=Ot+Dt,L=ne+Dt,E=Gt-ee,V=Ht+(lt-ee),J=Wt*ne/L*Ct,Q=ue*ne/L*Ct;q.projectionMatrix.makePerspective(E,V,J,Q,Ct,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function et(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let tt=q.near,ft=q.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),x.near=C.near=T.near=tt,x.far=C.far=T.far=ft,(w!==x.near||P!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,P=x.far),T.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,x.layers.mask=T.layers.mask|C.layers.mask;const lt=q.parent,Pt=x.cameras;et(x,lt);for(let Ut=0;Ut<Pt.length;Ut++)et(Pt[Ut],lt);Pt.length===2?H(x,T,C):x.projectionMatrix.copy(T.projectionMatrix),ct(q,x,lt)};function ct(q,tt,ft){ft===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ga*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let K=null;function St(q,tt){if(u=tt.getViewerPose(c||a),m=tt,u!==null){const ft=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;ft.length!==x.cameras.length&&(x.cameras.length=0,lt=!0);for(let Ut=0;Ut<ft.length;Ut++){const Ot=ft[Ut];let ne=null;if(f!==null)ne=f.getViewport(Ot);else{const ue=d.getViewSubImage(h,Ot);ne=ue.viewport,Ut===0&&(t.setRenderTargetTextures(M,ue.colorTexture,h.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(M))}let Wt=y[Ut];Wt===void 0&&(Wt=new Be,Wt.layers.enable(Ut),Wt.viewport=new de,y[Ut]=Wt),Wt.matrix.fromArray(Ot.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ot.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ne.x,ne.y,ne.width,ne.height),Ut===0&&(x.matrix.copy(Wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),lt===!0&&x.cameras.push(Wt)}const Pt=n.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Ut=d.getDepthInformation(ft[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,n.renderState)}}for(let ft=0;ft<S.length;ft++){const lt=v[ft],Pt=S[ft];lt!==null&&Pt!==void 0&&Pt.update(lt,tt,c||a)}K&&K(q,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}const It=new Fl;It.setAnimationLoop(St),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const Vi=new ni,Wp=new ce;function Xp(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ul(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,M,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ae&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ae&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,v=M.envMapRotation;S&&(g.envMap.value=S,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),g.envMapRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(Vi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ae&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Yp(s,t,e,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const v=S.program;i.uniformBlockBinding(M,v)}function c(M,S){let v=n[M.id];v===void 0&&(m(M),v=u(M),n[M.id]=v,M.addEventListener("dispose",g));const A=S.program;i.updateUBOMapping(M,A);const b=t.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}function u(M){const S=d();M.__bindingPointIndex=S;const v=s.createBuffer(),A=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const S=n[M.id],v=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,T=v.length;b<T;b++){const C=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,x=C.length;y<x;y++){const w=C[y];if(f(w,b,y,A)===!0){const P=w.__offset,I=Array.isArray(w.value)?w.value:[w.value];let U=0;for(let B=0;B<I.length;B++){const z=I[B],Y=_(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,P+U,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,S,v,A){const b=M.value,T=S+"_"+v;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{const C=A[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return A[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function m(M){const S=M.uniforms;let v=0;const A=16;for(let T=0,C=S.length;T<C;T++){const y=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,w=y.length;x<w;x++){const P=y[x],I=Array.isArray(P.value)?P.value:[P.value];for(let U=0,B=I.length;U<B;U++){const z=I[U],Y=_(z),H=v%A,et=H%Y.boundary,ct=H+et;v+=et,ct!==0&&A-ct<Y.storage&&(v+=A-ct),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Y.storage}}}const b=v%A;return b>0&&(v+=A-b),M.__size=v,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function p(){for(const M in n)s.deleteBuffer(n[M]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}class qp{constructor(t={}){const{canvas:e=Uc(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Ii,this.toneMappingExposure=1;const v=this;let A=!1,b=0,T=0,C=null,y=-1,x=null;const w=new de,P=new de;let I=null;const U=new gt(0);let B=0,z=e.width,Y=e.height,H=1,et=null,ct=null;const K=new de(0,0,z,Y),St=new de(0,0,z,Y);let It=!1;const q=new Ca;let tt=!1,ft=!1;const lt=new ce,Pt=new ce,Ut=new D,Ot=new de,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ue(){return C===null?H:1}let k=i;function ye(R,O){return e.getContext(R,O)}try{const R={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ma}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",rt,!1),k===null){const O="webgl2";if(k=ye(O,R),k===null)throw ye(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Gt,Ht,Dt,ee,Ct,L,E,V,J,Q,Z,bt,pt,vt,qt,nt,xt,ut,ht,at,Mt,_t,Et,N;function j(){Gt=new Jd(k),Gt.init(),_t=new Op(k,Gt),Ht=new Xd(k,Gt,t,_t),Dt=new Np(k,Gt),Ht.reverseDepthBuffer&&h&&Dt.buffers.depth.setReversed(!0),ee=new tf(k),Ct=new xp,L=new kp(k,Gt,Dt,Ct,Ht,_t,ee),E=new qd(v),V=new $d(v),J=new oh(k),Et=new Vd(k,J),Q=new jd(k,J,ee,Et),Z=new nf(k,Q,J,ee),ht=new ef(k,Ht,L),nt=new Yd(Ct),bt=new vp(v,E,V,Gt,Ht,Et,nt),pt=new Xp(v,Ct),vt=new Sp,qt=new Ap(Gt),ut=new Hd(v,E,V,Dt,Z,f,l),xt=new Dp(v,Z,Ht),N=new Yp(k,ee,Ht,Dt),at=new Wd(k,Gt,ee),Mt=new Qd(k,Gt,ee),ee.programs=bt.programs,v.capabilities=Ht,v.extensions=Gt,v.properties=Ct,v.renderLists=vt,v.shadowMap=xt,v.state=Dt,v.info=ee}j();const G=new Vp(v,k);this.xr=G,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(z,Y,!1))},this.getSize=function(R){return R.set(z,Y)},this.setSize=function(R,O,W=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,Y=O,e.width=Math.floor(R*H),e.height=Math.floor(O*H),W===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(z*H,Y*H).floor()},this.setDrawingBufferSize=function(R,O,W){z=R,Y=O,H=W,e.width=Math.floor(R*W),e.height=Math.floor(O*W),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,O,W,X){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,O,W,X),Dt.viewport(w.copy(K).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,O,W,X){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,O,W,X),Dt.scissor(P.copy(St).multiplyScalar(H).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(R){Dt.setScissorTest(It=R)},this.setOpaqueSort=function(R){et=R},this.setTransparentSort=function(R){ct=R},this.getClearColor=function(R){return R.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(R=!0,O=!0,W=!0){let X=0;if(R){let F=!1;if(C!==null){const ot=C.texture.format;F=ot===Aa||ot===wa||ot===Ta}if(F){const ot=C.texture.type,mt=ot===Si||ot===ji||ot===Zn||ot===wn||ot===ba||ot===Ea,Tt=ut.getClearColor(),wt=ut.getClearAlpha(),kt=Tt.r,Ft=Tt.g,At=Tt.b;mt?(m[0]=kt,m[1]=Ft,m[2]=At,m[3]=wt,k.clearBufferuiv(k.COLOR,0,m)):(_[0]=kt,_[1]=Ft,_[2]=At,_[3]=wt,k.clearBufferiv(k.COLOR,0,_))}else X|=k.COLOR_BUFFER_BIT}O&&(X|=k.DEPTH_BUFFER_BIT),W&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),vt.dispose(),qt.dispose(),Ct.dispose(),E.dispose(),V.dispose(),Z.dispose(),Et.dispose(),N.dispose(),bt.dispose(),G.dispose(),G.removeEventListener("sessionstart",Pe),G.removeEventListener("sessionend",za),Oi.stop()};function $(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=ee.autoReset,O=xt.enabled,W=xt.autoUpdate,X=xt.needsUpdate,F=xt.type;j(),ee.autoReset=R,xt.enabled=O,xt.autoUpdate=W,xt.needsUpdate=X,xt.type=F}function rt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Lt(R){const O=R.target;O.removeEventListener("dispose",Lt),Jt(O)}function Jt(R){he(R),Ct.remove(R)}function he(R){const O=Ct.get(R).programs;O!==void 0&&(O.forEach(function(W){bt.releaseProgram(W)}),R.isShaderMaterial&&bt.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,W,X,F,ot){O===null&&(O=ne);const mt=F.isMesh&&F.matrixWorld.determinant()<0,Tt=Jl(R,O,W,X,F);Dt.setMaterial(X,mt);let wt=W.index,kt=1;if(X.wireframe===!0){if(wt=Q.getWireframeAttribute(W),wt===void 0)return;kt=2}const Ft=W.drawRange,At=W.attributes.position;let $t=Ft.start*kt,se=(Ft.start+Ft.count)*kt;ot!==null&&($t=Math.max($t,ot.start*kt),se=Math.min(se,(ot.start+ot.count)*kt)),wt!==null?($t=Math.max($t,0),se=Math.min(se,wt.count)):At!=null&&($t=Math.max($t,0),se=Math.min(se,At.count));const oe=se-$t;if(oe<0||oe===1/0)return;Et.setup(F,X,Tt,W,wt);let De,jt=at;if(wt!==null&&(De=J.get(wt),jt=Mt,jt.setIndex(De)),F.isMesh)X.wireframe===!0?(Dt.setLineWidth(X.wireframeLinewidth*ue()),jt.setMode(k.LINES)):jt.setMode(k.TRIANGLES);else if(F.isLine){let Rt=X.linewidth;Rt===void 0&&(Rt=1),Dt.setLineWidth(Rt*ue()),F.isLineSegments?jt.setMode(k.LINES):F.isLineLoop?jt.setMode(k.LINE_LOOP):jt.setMode(k.LINE_STRIP)}else F.isPoints?jt.setMode(k.POINTS):F.isSprite&&jt.setMode(k.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)jt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))jt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Rt=F._multiDrawStarts,si=F._multiDrawCounts,Qt=F._multiDrawCount,He=wt?J.get(wt).bytesPerElement:1,nn=Ct.get(X).currentProgram.getUniforms();for(let Ue=0;Ue<Qt;Ue++)nn.setValue(k,"_gl_DrawID",Ue),jt.render(Rt[Ue]/He,si[Ue])}else if(F.isInstancedMesh)jt.renderInstances($t,oe,F.count);else if(W.isInstancedBufferGeometry){const Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,si=Math.min(W.instanceCount,Rt);jt.renderInstances($t,oe,si)}else jt.render($t,oe)};function Xt(R,O,W){R.transparent===!0&&R.side===Ce&&R.forceSinglePass===!1?(R.side=Ae,R.needsUpdate=!0,is(R,O,W),R.side=Ui,R.needsUpdate=!0,is(R,O,W),R.side=Ce):is(R,O,W)}this.compile=function(R,O,W=null){W===null&&(W=R),p=qt.get(W),p.init(O),S.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),R!==W&&R.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return R.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ot=F.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){const Tt=ot[mt];Xt(Tt,W,F),X.add(Tt)}else Xt(ot,W,F),X.add(ot)}),S.pop(),p=null,X},this.compileAsync=function(R,O,W=null){const X=this.compile(R,O,W);return new Promise(F=>{function ot(){if(X.forEach(function(mt){Ct.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){F(R);return}setTimeout(ot,10)}Gt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let _e=null;function fe(R){_e&&_e(R)}function Pe(){Oi.stop()}function za(){Oi.start()}const Oi=new Fl;Oi.setAnimationLoop(fe),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(R){_e=R,G.setAnimationLoop(R),R===null?Oi.stop():Oi.start()},G.addEventListener("sessionstart",Pe),G.addEventListener("sessionend",za),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(O),O=G.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,O,C),p=qt.get(R,S.length),p.init(O),S.push(p),Pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(Pt),ft=this.localClippingEnabled,tt=nt.init(this.clippingPlanes,ft),g=vt.get(R,M.length),g.init(),M.push(g),G.enabled===!0&&G.isPresenting===!0){const ot=v.xr.getDepthSensingMesh();ot!==null&&qs(ot,O,-1/0,v.sortObjects)}qs(R,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(et,ct),Wt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Wt&&ut.addToRenderList(g,R),this.info.render.frame++,tt===!0&&nt.beginShadows();const W=p.state.shadowsArray;xt.render(W,R,O),tt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,F=g.transmissive;if(p.setupLights(),O.isArrayCamera){const ot=O.cameras;if(F.length>0)for(let mt=0,Tt=ot.length;mt<Tt;mt++){const wt=ot[mt];Ga(X,F,R,wt)}Wt&&ut.render(R);for(let mt=0,Tt=ot.length;mt<Tt;mt++){const wt=ot[mt];Ba(g,R,wt,wt.viewport)}}else F.length>0&&Ga(X,F,R,O),Wt&&ut.render(R),Ba(g,R,O);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,O),Et.resetDefaultState(),y=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],tt===!0&&nt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function qs(R,O,W,X){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){X&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pt);const mt=Z.update(R),Tt=R.material;Tt.visible&&g.push(R,mt,Tt,W,Ot.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){const mt=Z.update(R),Tt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ot.copy(mt.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(Pt)),Array.isArray(Tt)){const wt=mt.groups;for(let kt=0,Ft=wt.length;kt<Ft;kt++){const At=wt[kt],$t=Tt[At.materialIndex];$t&&$t.visible&&g.push(R,mt,$t,W,Ot.z,At)}}else Tt.visible&&g.push(R,mt,Tt,W,Ot.z,null)}}const ot=R.children;for(let mt=0,Tt=ot.length;mt<Tt;mt++)qs(ot[mt],O,W,X)}function Ba(R,O,W,X){const F=R.opaque,ot=R.transmissive,mt=R.transparent;p.setupLightsView(W),tt===!0&&nt.setGlobalState(v.clippingPlanes,W),X&&Dt.viewport(w.copy(X)),F.length>0&&es(F,O,W),ot.length>0&&es(ot,O,W),mt.length>0&&es(mt,O,W),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Ga(R,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ze(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?xi:Si,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const ot=p.state.transmissionRenderTarget[X.id],mt=X.viewport||w;ot.setSize(mt.z,mt.w);const Tt=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(U),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&ut.render(W);const wt=v.toneMapping;v.toneMapping=Ii;const kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),tt===!0&&nt.setGlobalState(v.clippingPlanes,X),es(R,W,X),L.updateMultisampleRenderTarget(ot),L.updateRenderTargetMipmap(ot),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let At=0,$t=O.length;At<$t;At++){const se=O[At],oe=se.object,De=se.geometry,jt=se.material,Rt=se.group;if(jt.side===Ce&&oe.layers.test(X.layers)){const si=jt.side;jt.side=Ae,jt.needsUpdate=!0,Ha(oe,W,X,De,jt,Rt),jt.side=si,jt.needsUpdate=!0,Ft=!0}}Ft===!0&&(L.updateMultisampleRenderTarget(ot),L.updateRenderTargetMipmap(ot))}v.setRenderTarget(Tt),v.setClearColor(U,B),kt!==void 0&&(X.viewport=kt),v.toneMapping=wt}function es(R,O,W){const X=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ot=R.length;F<ot;F++){const mt=R[F],Tt=mt.object,wt=mt.geometry,kt=X===null?mt.material:X,Ft=mt.group;Tt.layers.test(W.layers)&&Ha(Tt,O,W,wt,kt,Ft)}}function Ha(R,O,W,X,F,ot){R.onBeforeRender(v,O,W,X,F,ot),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),F.onBeforeRender(v,O,W,X,R,ot),F.transparent===!0&&F.side===Ce&&F.forceSinglePass===!1?(F.side=Ae,F.needsUpdate=!0,v.renderBufferDirect(W,O,X,F,R,ot),F.side=Ui,F.needsUpdate=!0,v.renderBufferDirect(W,O,X,F,R,ot),F.side=Ce):v.renderBufferDirect(W,O,X,F,R,ot),R.onAfterRender(v,O,W,X,F,ot)}function is(R,O,W){O.isScene!==!0&&(O=ne);const X=Ct.get(R),F=p.state.lights,ot=p.state.shadowsArray,mt=F.state.version,Tt=bt.getParameters(R,F.state,ot,O,W),wt=bt.getProgramCacheKey(Tt);let kt=X.programs;X.environment=R.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(R.isMeshStandardMaterial?V:E).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",Lt),kt=new Map,X.programs=kt);let Ft=kt.get(wt);if(Ft!==void 0){if(X.currentProgram===Ft&&X.lightsStateVersion===mt)return Wa(R,Tt),Ft}else Tt.uniforms=bt.getUniforms(R),R.onBeforeCompile(Tt,v),Ft=bt.acquireProgram(Tt,wt),kt.set(wt,Ft),X.uniforms=Tt.uniforms;const At=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(At.clippingPlanes=nt.uniform),Wa(R,Tt),X.needsLights=Ql(R),X.lightsStateVersion=mt,X.needsLights&&(At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.directionalShadowMap.value=F.state.directionalShadowMap,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotShadowMap.value=F.state.spotShadowMap,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMap.value=F.state.pointShadowMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Ft,X.uniformsList=null,Ft}function Va(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=ks.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Wa(R,O){const W=Ct.get(R);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Jl(R,O,W,X,F){O.isScene!==!0&&(O=ne),L.resetTextureUnits();const ot=O.fog,mt=X.isMeshStandardMaterial?O.environment:null,Tt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Pn,wt=(X.isMeshStandardMaterial?V:E).get(X.envMap||mt),kt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ft=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,$t=!!W.morphAttributes.normal,se=!!W.morphAttributes.color;let oe=Ii;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(oe=v.toneMapping);const De=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,jt=De!==void 0?De.length:0,Rt=Ct.get(X),si=p.state.lights;if(tt===!0&&(ft===!0||R!==x)){const Fe=R===x&&X.id===y;nt.setState(X,R,Fe)}let Qt=!1;X.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==si.state.version||Rt.outputColorSpace!==Tt||F.isBatchedMesh&&Rt.batching===!1||!F.isBatchedMesh&&Rt.batching===!0||F.isBatchedMesh&&Rt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Rt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Rt.instancing===!1||!F.isInstancedMesh&&Rt.instancing===!0||F.isSkinnedMesh&&Rt.skinning===!1||!F.isSkinnedMesh&&Rt.skinning===!0||F.isInstancedMesh&&Rt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Rt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Rt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Rt.instancingMorph===!1&&F.morphTexture!==null||Rt.envMap!==wt||X.fog===!0&&Rt.fog!==ot||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==nt.numPlanes||Rt.numIntersection!==nt.numIntersection)||Rt.vertexAlphas!==kt||Rt.vertexTangents!==Ft||Rt.morphTargets!==At||Rt.morphNormals!==$t||Rt.morphColors!==se||Rt.toneMapping!==oe||Rt.morphTargetsCount!==jt)&&(Qt=!0):(Qt=!0,Rt.__version=X.version);let He=Rt.currentProgram;Qt===!0&&(He=is(X,O,F));let nn=!1,Ue=!1,kn=!1;const le=He.getUniforms(),Je=Rt.uniforms;if(Dt.useProgram(He.program)&&(nn=!0,Ue=!0,kn=!0),X.id!==y&&(y=X.id,Ue=!0),nn||x!==R){Dt.buffers.depth.getReversed()?(lt.copy(R.projectionMatrix),Oc(lt),Fc(lt),le.setValue(k,"projectionMatrix",lt)):le.setValue(k,"projectionMatrix",R.projectionMatrix),le.setValue(k,"viewMatrix",R.matrixWorldInverse);const Ei=le.map.cameraPosition;Ei!==void 0&&Ei.setValue(k,Ut.setFromMatrixPosition(R.matrixWorld)),Ht.logarithmicDepthBuffer&&le.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&le.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),x!==R&&(x=R,Ue=!0,kn=!0)}if(F.isSkinnedMesh){le.setOptional(k,F,"bindMatrix"),le.setOptional(k,F,"bindMatrixInverse");const Fe=F.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),le.setValue(k,"boneTexture",Fe.boneTexture,L))}F.isBatchedMesh&&(le.setOptional(k,F,"batchingTexture"),le.setValue(k,"batchingTexture",F._matricesTexture,L),le.setOptional(k,F,"batchingIdTexture"),le.setValue(k,"batchingIdTexture",F._indirectTexture,L),le.setOptional(k,F,"batchingColorTexture"),F._colorsTexture!==null&&le.setValue(k,"batchingColorTexture",F._colorsTexture,L));const On=W.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ht.update(F,W,He),(Ue||Rt.receiveShadow!==F.receiveShadow)&&(Rt.receiveShadow=F.receiveShadow,le.setValue(k,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Je.envMap.value=wt,Je.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Je.envMapIntensity.value=O.environmentIntensity),Ue&&(le.setValue(k,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&jl(Je,kn),ot&&X.fog===!0&&pt.refreshFogUniforms(Je,ot),pt.refreshMaterialUniforms(Je,X,H,Y,p.state.transmissionRenderTarget[R.id]),ks.upload(k,Va(Rt),Je,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ks.upload(k,Va(Rt),Je,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&le.setValue(k,"center",F.center),le.setValue(k,"modelViewMatrix",F.modelViewMatrix),le.setValue(k,"normalMatrix",F.normalMatrix),le.setValue(k,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Fe=X.uniformsGroups;for(let Ei=0,Ti=Fe.length;Ei<Ti;Ei++){const Xa=Fe[Ei];N.update(Xa,He),N.bind(Xa,He)}}return He}function jl(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Ql(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,O,W){Ct.get(R.texture).__webglTexture=O,Ct.get(R.depthTexture).__webglTexture=W;const X=Ct.get(R);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,O){const W=Ct.get(R);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,W=0){C=R,b=O,T=W;let X=!0,F=null,ot=!1,mt=!1;if(R){const wt=Ct.get(R);if(wt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(wt.__hasExternalTextures)L.rebindTextures(R,Ct.get(R.texture).__webglTexture,Ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const At=R.depthTexture;if(wt.__boundDepthTexture!==At){if(At!==null&&Ct.has(At)&&(R.width!==At.image.width||R.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(mt=!0);const Ft=Ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?F=Ft[O][W]:F=Ft[O],ot=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?F=Ct.get(R).__webglMultisampledFramebuffer:Array.isArray(Ft)?F=Ft[W]:F=Ft,w.copy(R.viewport),P.copy(R.scissor),I=R.scissorTest}else w.copy(K).multiplyScalar(H).floor(),P.copy(St).multiplyScalar(H).floor(),I=It;if(Dt.bindFramebuffer(k.FRAMEBUFFER,F)&&X&&Dt.drawBuffers(R,F),Dt.viewport(w),Dt.scissor(P),Dt.setScissorTest(I),ot){const wt=Ct.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,W)}else if(mt){const wt=Ct.get(R.texture),kt=O||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,wt.__webglTexture,W||0,kt)}y=-1},this.readRenderTargetPixels=function(R,O,W,X,F,ot,mt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){Dt.bindFramebuffer(k.FRAMEBUFFER,Tt);try{const wt=R.texture,kt=wt.format,Ft=wt.type;if(!Ht.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-X&&W>=0&&W<=R.height-F&&k.readPixels(O,W,X,F,_t.convert(kt),_t.convert(Ft),ot)}finally{const wt=C!==null?Ct.get(C).__webglFramebuffer:null;Dt.bindFramebuffer(k.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(R,O,W,X,F,ot,mt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){const wt=R.texture,kt=wt.format,Ft=wt.type;if(!Ht.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=R.width-X&&W>=0&&W<=R.height-F){Dt.bindFramebuffer(k.FRAMEBUFFER,Tt);const At=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,At),k.bufferData(k.PIXEL_PACK_BUFFER,ot.byteLength,k.STREAM_READ),k.readPixels(O,W,X,F,_t.convert(kt),_t.convert(Ft),0);const $t=C!==null?Ct.get(C).__webglFramebuffer:null;Dt.bindFramebuffer(k.FRAMEBUFFER,$t);const se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await kc(k,se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,At),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ot),k.deleteBuffer(At),k.deleteSync(se),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,O=null,W=0){R.isTexture!==!0&&(Wn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,R=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(R.image.width*X),ot=Math.floor(R.image.height*X),mt=O!==null?O.x:0,Tt=O!==null?O.y:0;L.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,mt,Tt,F,ot),Dt.unbindTexture()},this.copyTextureToTexture=function(R,O,W=null,X=null,F=0){R.isTexture!==!0&&(Wn("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1],O=arguments[2],F=arguments[3]||0,W=null);let ot,mt,Tt,wt,kt,Ft,At,$t,se;const oe=R.isCompressedTexture?R.mipmaps[F]:R.image;W!==null?(ot=W.max.x-W.min.x,mt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,kt=W.min.y,Ft=W.isBox3?W.min.z:0):(ot=oe.width,mt=oe.height,Tt=oe.depth||1,wt=0,kt=0,Ft=0),X!==null?(At=X.x,$t=X.y,se=X.z):(At=0,$t=0,se=0);const De=_t.convert(O.format),jt=_t.convert(O.type);let Rt;O.isData3DTexture?(L.setTexture3D(O,0),Rt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(L.setTexture2DArray(O,0),Rt=k.TEXTURE_2D_ARRAY):(L.setTexture2D(O,0),Rt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);const si=k.getParameter(k.UNPACK_ROW_LENGTH),Qt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),He=k.getParameter(k.UNPACK_SKIP_PIXELS),nn=k.getParameter(k.UNPACK_SKIP_ROWS),Ue=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,oe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,oe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,wt),k.pixelStorei(k.UNPACK_SKIP_ROWS,kt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ft);const kn=R.isDataArrayTexture||R.isData3DTexture,le=O.isDataArrayTexture||O.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Je=Ct.get(R),On=Ct.get(O),Fe=Ct.get(Je.__renderTarget),Ei=Ct.get(On.__renderTarget);Dt.bindFramebuffer(k.READ_FRAMEBUFFER,Fe.__webglFramebuffer),Dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ti=0;Ti<Tt;Ti++)kn&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(R).__webglTexture,F,Ft+Ti),R.isDepthTexture?(le&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,F,se+Ti),k.blitFramebuffer(wt,kt,ot,mt,At,$t,ot,mt,k.DEPTH_BUFFER_BIT,k.NEAREST)):le?k.copyTexSubImage3D(Rt,F,At,$t,se+Ti,wt,kt,ot,mt):k.copyTexSubImage2D(Rt,F,At,$t,se+Ti,wt,kt,ot,mt);Dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else le?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Rt,F,At,$t,se,ot,mt,Tt,De,jt,oe.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Rt,F,At,$t,se,ot,mt,Tt,De,oe.data):k.texSubImage3D(Rt,F,At,$t,se,ot,mt,Tt,De,jt,oe):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,F,At,$t,ot,mt,De,jt,oe.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,F,At,$t,oe.width,oe.height,De,oe.data):k.texSubImage2D(k.TEXTURE_2D,F,At,$t,ot,mt,De,jt,oe);k.pixelStorei(k.UNPACK_ROW_LENGTH,si),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,He),k.pixelStorei(k.UNPACK_SKIP_ROWS,nn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ue),F===0&&O.generateMipmaps&&k.generateMipmap(Rt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(R,O,W=null,X=null,F=0){return R.isTexture!==!0&&(Wn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,R=arguments[2],O=arguments[3],F=arguments[4]||0),Wn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,O,W,X,F)},this.initRenderTarget=function(R){Ct.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Dt.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,Dt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class Da{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new Da(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wl extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xl extends en{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Bs=new D,Gs=new D,Vo=new ce,Vn=new Ra,Es=new ts,Er=new D,Wo=new D;class Kp extends xe{constructor(t=new ae,e=new Xl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Bs.fromBufferAttribute(e,n-1),Gs.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Bs.distanceTo(Gs);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Es.copy(i.boundingSphere),Es.applyMatrix4(n),Es.radius+=r,t.ray.intersectsSphere(Es)===!1)return;Vo.copy(n).invert(),Vn.copy(t.ray).applyMatrix4(Vo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=u.getX(_),M=u.getX(_+1),S=Ts(this,t,Vn,l,p,M);S&&e.push(S)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(f),p=Ts(this,t,Vn,l,_,g);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=Ts(this,t,Vn,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Ts(this,t,Vn,l,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ts(s,t,e,i,n,r){const a=s.geometry.attributes.position;if(Bs.fromBufferAttribute(a,n),Gs.fromBufferAttribute(a,r),e.distanceSqToSegment(Bs,Gs,Er,Wo)>i)return;Er.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Er);if(!(l<t.near||l>t.far))return{distance:l,point:Wo.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}class Os extends en{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xo=new ce,xa=new Ra,ws=new ts,As=new D;class Tr extends xe{constructor(t=new ae,e=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ws.copy(i.boundingSphere),ws.applyMatrix4(n),ws.radius+=r,t.ray.intersectsSphere(ws)===!1)return;Xo.copy(n).invert(),xa.copy(t.ray).applyMatrix4(Xo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,_=f;m<_;m++){const g=c.getX(m);As.fromBufferAttribute(d,g),Yo(As,g,l,n,t,e,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,_=f;m<_;m++)As.fromBufferAttribute(d,m),Yo(As,m,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Yo(s,t,e,i,n,r,a){const o=xa.distanceSqToPoint(s);if(o<e){const l=new D;xa.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Xs extends Le{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const u=i[n],h=i[n+1]-u,f=(a-u)/h;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new yt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new D,n=[],r=[],a=[],o=new D,l=new ce;for(let f=0;f<=t;f++){const m=f/t;n[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(n[0].x),d=Math.abs(n[0].y),h=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(we(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(we(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Yl extends yi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zp extends Yl{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ia(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,n(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const Rs=new D,wr=new Ia,Ar=new Ia,Rr=new Ia;class je extends yi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new D){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=n[(o-1)%r]:(Rs.subVectors(n[0],n[1]).add(n[0]),c=Rs);const d=n[o%r],h=n[(o+1)%r];if(this.closed||o+2<r?u=n[(o+2)%r]:(Rs.subVectors(n[r-1],n[r-2]).add(n[r-1]),u=Rs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),wr.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,_,g),Ar.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,_,g),Rr.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(wr.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Ar.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Rr.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(wr.calc(l),Ar.calc(l),Rr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new D().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function qo(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function $p(s,t){const e=1-s;return e*e*t}function Jp(s,t){return 2*(1-s)*s*t}function jp(s,t){return s*s*t}function Yn(s,t,e,i){return $p(s,t)+Jp(s,e)+jp(s,i)}function Qp(s,t){const e=1-s;return e*e*e*t}function tm(s,t){const e=1-s;return 3*e*e*s*t}function em(s,t){return 3*(1-s)*s*s*t}function im(s,t){return s*s*s*t}function qn(s,t,e,i,n){return Qp(s,t)+tm(s,e)+em(s,i)+im(s,n)}class nm extends yi{constructor(t=new yt,e=new yt,i=new yt,n=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new yt){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qn(t,n.x,r.x,a.x,o.x),qn(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sm extends yi{constructor(t=new D,e=new D,i=new D,n=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new D){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qn(t,n.x,r.x,a.x,o.x),qn(t,n.y,r.y,a.y,o.y),qn(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rm extends yi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class am extends yi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class om extends yi{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Yn(t,n.x,r.x,a.x),Yn(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ql extends yi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Yn(t,n.x,r.x,a.x),Yn(t,n.y,r.y,a.y),Yn(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lm extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],u=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(qo(o,l.x,c.x,u.x,d.x),qo(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new yt().fromArray(n))}return this}}var cm=Object.freeze({__proto__:null,ArcCurve:Zp,CatmullRomCurve3:je,CubicBezierCurve:nm,CubicBezierCurve3:sm,EllipseCurve:Yl,LineCurve:rm,LineCurve3:am,QuadraticBezierCurve:om,QuadraticBezierCurve3:ql,SplineCurve:lm});class pi extends ae{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const u=[],d=[],h=[],f=[];let m=0;const _=[],g=i/2;let p=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function M(){const v=new D,A=new D;let b=0;const T=(e-t)/i;for(let C=0;C<=r;C++){const y=[],x=C/r,w=x*(e-t)+t;for(let P=0;P<=n;P++){const I=P/n,U=I*l+o,B=Math.sin(U),z=Math.cos(U);A.x=w*B,A.y=-x*i+g,A.z=w*z,d.push(A.x,A.y,A.z),v.set(B,T,z).normalize(),h.push(v.x,v.y,v.z),f.push(I,1-x),y.push(m++)}_.push(y)}for(let C=0;C<n;C++)for(let y=0;y<r;y++){const x=_[y][C],w=_[y+1][C],P=_[y+1][C+1],I=_[y][C+1];(t>0||y!==0)&&(u.push(x,w,I),b+=3),(e>0||y!==r-1)&&(u.push(w,P,I),b+=3)}c.addGroup(p,b,0),p+=b}function S(v){const A=m,b=new yt,T=new D;let C=0;const y=v===!0?t:e,x=v===!0?1:-1;for(let P=1;P<=n;P++)d.push(0,g*x,0),h.push(0,x,0),f.push(.5,.5),m++;const w=m;for(let P=0;P<=n;P++){const U=P/n*l+o,B=Math.cos(U),z=Math.sin(U);T.x=y*z,T.y=g*x,T.z=y*B,d.push(T.x,T.y,T.z),h.push(0,x,0),b.x=B*.5+.5,b.y=z*.5*x+.5,f.push(b.x,b.y),m++}for(let P=0;P<n;P++){const I=A+P,U=w+P;v===!0?u.push(U,U+1,I):u.push(U+1,U,I),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Di extends pi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Di(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Na extends ae{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),c(i),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new D,v=new D,A=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],S),f(e[b+1],v),f(e[b+2],A),l(S,v,A,M)}function l(M,S,v,A){const b=A+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const y=M.clone().lerp(v,C/b),x=S.clone().lerp(v,C/b),w=b-C;for(let P=0;P<=w;P++)P===0&&C===b?T[C][P]=y:T[C][P]=y.clone().lerp(x,P/w)}for(let C=0;C<b;C++)for(let y=0;y<2*(b-C)-1;y++){const x=Math.floor(y/2);y%2===0?(h(T[C][x+1]),h(T[C+1][x]),h(T[C][x])):(h(T[C][x+1]),h(T[C+1][x+1]),h(T[C+1][x]))}}function c(M){const S=new D;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(M),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function u(){const M=new D;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const v=g(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(v,1-A)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){const S=a[M+0],v=a[M+2],A=a[M+4],b=Math.max(S,v,A),T=Math.min(S,v,A);b>.9&&T<.1&&(S<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,S){const v=M*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function m(){const M=new D,S=new D,v=new D,A=new D,b=new yt,T=new yt,C=new yt;for(let y=0,x=0;y<r.length;y+=9,x+=6){M.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),b.set(a[x+0],a[x+1]),T.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),A.copy(M).add(S).add(v).divideScalar(3);const w=g(A);_(b,x+0,M,w),_(T,x+2,S,w),_(C,x+4,v,w)}}function _(M,S,v,A){A<0&&M.x===1&&(a[S]=M.x-1),v.x===0&&v.z===0&&(a[S]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Na(t.vertices,t.indices,t.radius,t.details)}}class Cn extends Na{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cn(t.radius,t.detail)}}class Ys extends ae{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new D,h=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const M=[],S=p/i;let v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const b=A/e;d.x=-t*Math.cos(n+b*r)*Math.sin(a+S*o),d.y=t*Math.cos(a+S*o),d.z=t*Math.sin(n+b*r)*Math.sin(a+S*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(b+v,1-S),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const S=u[p][M+1],v=u[p][M],A=u[p+1][M],b=u[p+1][M+1];(p!==0||a>0)&&f.push(S,v,b),(p!==i-1||l<Math.PI)&&f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ua extends ae{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],u=new D,d=new D,h=new D;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){const _=m/n*r,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){const _=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,M=(n+1)*f+m;a.push(_,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ua(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qe extends ae{constructor(t=new ql(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new yt;let u=new D;const d=[],h=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function _(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),M(),p()}function g(S){u=t.getPointAt(S/e,u);const v=a.normals[S],A=a.binormals[S];for(let b=0;b<=n;b++){const T=b/n*Math.PI*2,C=Math.sin(T),y=-Math.cos(T);l.x=y*v.x+C*A.x,l.y=y*v.y+C*A.y,l.z=y*v.z+C*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let v=1;v<=n;v++){const A=(n+1)*(S-1)+(v-1),b=(n+1)*S+(v-1),T=(n+1)*S+v,C=(n+1)*(S-1)+v;m.push(A,b,C),m.push(b,T,C)}}function M(){for(let S=0;S<=e;S++)for(let v=0;v<=n;v++)c.x=S/e,c.y=v/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qe(new cm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class hm extends ve{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Nt extends en{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kl extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class um extends Kl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Cr=new ce,Ko=new D,Zo=new D;class dm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ko.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ko),Zo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zo),e.updateMatrixWorld(),Cr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fm extends dm{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pm extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new fm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class mm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$o(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=$o();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $o(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ma);const Zl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Un{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gm=new La(-1,1,1,-1,0,1);class _m extends ae{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}}const vm=new _m;class ka{constructor(t){this._mesh=new it(vm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class xm extends Un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Jn.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ka(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Jo extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class Mm extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Sm{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new yt);this._width=i.width,this._height=i.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xm(Zl),this.copyPass.material.blending=vi,this.clock=new mm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jo!==void 0&&(a instanceof Jo?i=!0:a instanceof Mm&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ym extends Un{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const bm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ln extends Un{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(r,a,{type:xi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new Ze(r,a,{type:xi});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Ze(r,a,{type:xi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=bm;this.highPassUniforms=Jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new yt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Zl;this.copyUniforms=Jn.clone(u.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new gt,this.oldClearAlpha=1,this.basic=new $n,this.fsQuad=new ka(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new yt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ln.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ln.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ln.BlurDirectionX=new yt(1,0);Ln.BlurDirectionY=new yt(0,1);const Em={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Tm extends Un{constructor(){super();const t=Em;this.uniforms=Jn.clone(t.uniforms),this.material=new hm({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ka(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const re={SLOPE_GRADE:.215,CANYON_HALF_WIDTH:70,CHUNK_LENGTH:140,CHUNKS_AHEAD:6,CHUNKS_BEHIND:1,GRAVITY:33.5,UPS_SCALE:20},pe={glacier:{id:"glacier",name:"GLACIER PEAK",tier:"TIER 1 · FLOW",icon:"🏔️",accent:"#38e8ff",desc:"Sunlit alpine valley with wide cyan surf wedges, twin half-pipes & pine freeride.",slopeGrade:.215,valleyAmp1:24,valleyAmp2:16,rollerScale:1,treeDensity:4,obstacleTheme:"alpine",sky:{top:1461388,mid:8045035,horizon:16769474,bg:8963050,fog:10408176,fogDensity:.0022},lights:{hemiSky:14414079,hemiGround:6061219,hemiInt:.95,sun:16773596,sunInt:1.85},terrainColors:{bright:16054783,shadow:13492983,track:12380415,rock:4939125,peakSnow:15660799,peakTint:16768964},rampColors:{grad0:"#0f5580",grad1:"#279cd6",grad2:"#82ebff",chevron:"rgba(225,252,255,0.44)",rail:"#c3fcff",emissive:803428,edge:6484735,edgeEmissive:2545919,base:6066099},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:["wedge_chain","halfpipe_corridor","slalom_weave","powder_park","step_down_surf","ring_tunnel","curved_spiral_surf","bridge_overpass"]},cyber:{id:"cyber",name:"NEON CITADEL",tier:"TIER 2 · PURE SURF",icon:"🌆",accent:"#ff4fd8",desc:"Kitsune-inspired twilight neon ramps, chained wall-rides & crystal monoliths.",slopeGrade:.222,valleyAmp1:28,valleyAmp2:20,rollerScale:.72,treeDensity:3,obstacleTheme:"crystal",sky:{top:526111,mid:2233421,horizon:9382264,bg:1510966,fog:2757965,fogDensity:.0023},lights:{hemiSky:8566783,hemiGround:4528727,hemiInt:.9,sun:16749794,sunInt:1.55},terrainColors:{bright:3488622,shadow:2171978,track:2770298,rock:1446958,peakSnow:6114460,peakTint:16735940},rampColors:{grad0:"#2d0c59",grad1:"#7e1fa2",grad2:"#ff4fd8",chevron:"rgba(80,245,255,0.62)",rail:"#4cf4ff",emissive:3672670,edge:5043455,edgeEmissive:2483455,base:2365770},ringColor:5043455,ringEmissive:1892607,snowColor:16759024,aurora:!1,patterns:["slalom_weave","sky_bridge","halfpipe_corridor","step_down_surf","curved_spiral_surf","gap_transfer_chain","double_decker_surf","ring_tunnel"]},canyon:{id:"canyon",name:"SUNSET CANYON",tier:"TIER 3 · BIG AIR",icon:"🌋",accent:"#ff9638",desc:"Steeper alpenglow gorge packed with monster kickers, canyon walls & gold spines.",slopeGrade:.236,valleyAmp1:22,valleyAmp2:14,rollerScale:1.25,treeDensity:4,obstacleTheme:"canyon",sky:{top:2759495,mid:12078162,horizon:16760427,bg:10898258,fog:14253410,fogDensity:.0021},lights:{hemiSky:16765352,hemiGround:6042432,hemiInt:.95,sun:16756306,sunInt:2},terrainColors:{bright:16771545,shadow:14264220,track:16764840,rock:5190968,peakSnow:16768708,peakTint:16747586},rampColors:{grad0:"#78290f",grad1:"#d96b1f",grad2:"#ffd166",chevron:"rgba(255,248,220,0.52)",rail:"#fff0b3",emissive:5841416,edge:16765286,edgeEmissive:16750868,base:6896949},ringColor:3729663,ringEmissive:1556479,snowColor:16770252,aurora:!1,patterns:["powder_park","canyon_mega_kickers","halfpipe_corridor","bridge_overpass","sky_bridge","step_down_surf","curved_spiral_surf"]},aurora:{id:"aurora",name:"AURORA SUMMIT",tier:"TIER 4 · EXPERT",icon:"🌌",accent:"#4dffb8",desc:"Northern lights arctic night with sweeping S-curves, high/low splits & emerald ice.",slopeGrade:.23,valleyAmp1:35,valleyAmp2:24,rollerScale:1.05,treeDensity:5,obstacleTheme:"arctic",sky:{top:266783,mid:667197,horizon:1928038,bg:599091,fog:998215,fogDensity:.0022},lights:{hemiSky:10092511,hemiGround:1916756,hemiInt:.92,sun:8323028,sunInt:1.5},terrainColors:{bright:14283511,shadow:9024452,track:10217692,rock:1848647,peakSnow:12775659,peakTint:5111736},rampColors:{grad0:"#084c45",grad1:"#149e82",grad2:"#6bffcc",chevron:"rgba(220,255,245,0.52)",rail:"#b5ffea",emissive:541239,edge:5111736,edgeEmissive:2025114,base:2116951},ringColor:16764736,ringEmissive:16755200,snowColor:13434864,aurora:!0,patterns:["slalom_weave","sky_bridge","step_down_surf","ring_tunnel","curved_spiral_surf","gap_transfer_chain","double_decker_surf","bridge_overpass"]},gauntlet:{id:"gauntlet",name:"ALPINE GAUNTLET",tier:"STAGE RUN",icon:"🏁",accent:"#ffbe3b",desc:"Alternating stages: dodge trees & slalom gates downhill, then launch into pure CS-surf chasms!",mode:"staged",slopeGrade:.222,valleyAmp1:26,valleyAmp2:18,rollerScale:1,treeDensity:6,obstacleTheme:"alpine",sky:{top:1129075,mid:6072806,horizon:16770232,bg:7255786,fog:9751022,fogDensity:.0021},lights:{hemiSky:14939391,hemiGround:5140118,hemiInt:.98,sun:16773332,sunInt:1.9},terrainColors:{bright:16251903,shadow:12967413,track:11724543,rock:4413038,peakSnow:15792383,peakTint:16766374},rampColors:{grad0:"#0b4f7d",grad1:"#1d9ae0",grad2:"#75eeff",chevron:"rgba(255,255,255,0.52)",rail:"#d4fcff",emissive:738409,edge:3729663,edgeEmissive:1823999,base:4947875},ringColor:16764736,ringEmissive:16751872,snowColor:16777215,aurora:!1,patterns:[]}},jo=["gauntlet","glacier","cyber","canyon","aurora"],Yt={STANDABLE_NORMAL_Y:.7,SV_AIRACCELERATE:185,AIR_WISH_SPEED:16.5,AIR_SPEED_CAP:1.6,AIR_DRAG_THRESHOLD:46,AIR_HIGH_SPEED_DRAG:.0085,MAX_VELOCITY:78,TURN_BIND_YAWSPEED:1.55,MOUSE_SENSITIVITY:.0022,SNOW_BASE_DRAG:.0082,SNOW_CARVE_GRIP:10.5,SNOW_STEER_ACCEL:33,TUCK_BOOST:11.2,BRAKE_DRAG:4.5,MAX_SNOW_SPEED:42,GROUND_STICK_DIST:1.55,GROOVE_SPEED:38,LOW_END_SNOW_BOOST:16.5,LOW_END_SURF_BOOST:20,LOW_END_AIR_BONUS:1.35,SURF_LIP_LAUNCH_BOOST:2,SURF_OVERBOUNCE:1,SURF_RAMP_DRAG:.032,JUMP_COYOTE_TIME:.14,JUMP_BUFFER_TIME:.14},Lr={snowboard:{id:"snowboard",name:"SNOWBOARD",carveGrip:.98,tuckBonus:.94,jumpImpulse:13.4,airAccelScale:1.08,spinRate:5.4,flipRate:7.8,trickMultiplier:1.15,grabs:["INDY GRAB","MUTE GRAB","TAIL GRAB","METHOD AIR","MELON GRAB"]},skier:{id:"skier",name:"SKIER",carveGrip:1.24,tuckBonus:1.22,jumpImpulse:12.6,airAccelScale:1.16,spinRate:5,flipRate:7.3,trickMultiplier:1,grabs:["MUTE GRAB","SAFETY GRAB","JAPAN AIR","SPREAD EAGLE","TAIL GRAB"]}},ti={downhill:[{idx:0,id:"timberline",name:"TIMBERLINE GLADES",icon:"🌲",desc:"Dense pines, flagged trail & side-path logs"},{idx:1,id:"terrain_park",name:"TERRAIN PARK",icon:"🏂",desc:"All rail shapes, twin combos & kickers"},{idx:2,id:"boulder_run",name:"BOULDER RUN",icon:"🪨",desc:"Avalanche boulders & split dual lines"},{idx:3,id:"powder_bowl",name:"POWDER BOWL",icon:"🏔️",desc:"Open powder kickers & steel jibs"},{idx:4,id:"chute_slalom",name:"CHUTE SLALOM",icon:"❄️",desc:"Tight pine speed chute & slalom gates"},{idx:5,id:"halfpipe_canyon",name:"HALFPIPE CANYON",icon:"🛹",desc:"Banked canyon walls, flow kickers & side boxes"},{idx:6,id:"rail_yard",name:"RAIL YARD",icon:"🛠️",desc:"Pro street park stacked with all 8 rail shapes"},{idx:7,id:"glacier_moguls",name:"GLACIER MOGULS",icon:"🧊",desc:"Fast icy rollers, mini-kickers & side logs"},{idx:8,id:"mega_airline",name:"MEGA AIRLINE",icon:"🚀",desc:"Championship big-air jump line & stacked rings"},{idx:9,id:"birch_run",name:"BIRCH RUN",icon:"🍂",desc:"Dual-fork scenic glades & island carving"},{idx:10,id:"night_slalom",name:"NIGHT SLALOM",icon:"🌙",desc:"Floodlit alpine race chute & rhythm gates"}],surf:[{idx:0,id:"cloud_chasm",name:"CLOUD CHASM",icon:"☁️",desc:"Floating surf walls over clouds"},{idx:1,id:"neon_void",name:"NEON VOID",icon:"🟣",desc:"Curved spiral arcs over plasma abyss"},{idx:2,id:"lava_rift",name:"LAVA RIFT",icon:"🔥",desc:"Double-decker walls over magma"},{idx:3,id:"aurora_abyss",name:"AURORA ABYSS",icon:"🌌",desc:"Emerald surf canyon under northern lights"},{idx:4,id:"sky_bridge",name:"SKY BRIDGE",icon:"🌉",desc:"High-altitude spine wedges over golden clouds"},{idx:5,id:"crystal_canyon",name:"CRYSTAL CANYON",icon:"💎",desc:"Twin-wall prismatic surf corridor"},{idx:6,id:"storm_abyss",name:"STORM ABYSS",icon:"⛈️",desc:"Split high/low storm walls & lightning skies"},{idx:7,id:"golden_spiral",name:"GOLDEN SPIRAL",icon:"🌀",desc:"Giant sweeping S-curve sunset surf arcs"},{idx:8,id:"zero_g_rings",name:"ZERO-G RINGS",icon:"🪐",desc:"Cosmic nebula step-downs & ring tunnels"}]};function Cs(s,t,e,i,n){const r=(s%e+e)%e,a=(t%i+i)%i;let o=Math.imul(r,374761393)+Math.imul(a,668265263)+Math.imul(n,1442695041);return o=o^o>>>13|0,o=Math.imul(o,1274126177)|0,((o^o>>>16)>>>0)/4294967295}function Qo(s){return s*s*s*(s*(s*6-15)+10)}function Pr(s,t,e){return s+(t-s)*e}function Ge(s){return s<0?0:s>1?1:s}function Oa(s){let t=s>>>0;return function(){t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Qi(s,t,e,i,n){const r=s*e,a=t*i,o=Math.floor(r),l=Math.floor(a),c=Qo(r-o),u=Qo(a-l),d=Cs(o,l,e,i,n),h=Cs(o+1,l,e,i,n),f=Cs(o,l+1,e,i,n),m=Cs(o+1,l+1,e,i,n);return Pr(Pr(d,h,c),Pr(f,m,c),u)}function Ni(s,t,e,i,n,r){let a=0,o=.5,l=0,c=e,u=i;for(let d=0;d<n;d++)a+=o*Qi(s,t,c,u,r+d*31),l+=o,o*=.5,c*=2,u*=2;return a/l}function tl(s,t,e){const i=Oa(e),n=new Float32Array(s*t*2);for(let r=0;r<t;r++)for(let a=0;a<s;a++){const o=(r*s+a)*2;n[o]=a+.14+i()*.72,n[o+1]=r+.14+i()*.72}return n}function el(s,t,e,i,n){const r=s*e,a=t*i,o=Math.floor(r),l=Math.floor(a);let c=1e9,u=1e9,d=0;for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){const m=((o+f)%e+e)%e,_=((l+h)%i+i)%i,g=(_*e+m)*2,p=n[g]-m+o+f,M=n[g+1]-_+l+h,S=r-p,v=a-M,A=S*S+v*v;A<c?(u=c,c=A,d=_*e+m):A<u&&(u=A)}return{edge:Math.sqrt(u)-Math.sqrt(c),d1:Math.sqrt(c),cellId:d}}function $e(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function ki(s,t=!1){const e=new Xs(s);return e.wrapS=Ji,e.wrapT=Ji,e.anisotropy=4,e.colorSpace=t?Ne:fi,e.needsUpdate=!0,e}function Fa(s){const t=new Xs(s);return t.wrapS=mi,t.wrapT=mi,t.colorSpace=Ne,t.needsUpdate=!0,t}function wm(){const t=$e(256,256),e=$e(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,l=a.data,c=Oa(104729);for(let u=0;u<256;u++){const d=u/256;for(let h=0;h<256;h++){const f=h/256,m=(u*256+h)*4,_=Ni(f,d,3,3,3,11)*.22,g=.5+.5*Math.sin((f*4+d*2+_*3)*Math.PI*2),p=.5+.5*Math.sin((f*2-d*3+_*2)*Math.PI*2),M=Math.pow(g,1.35)*.7+p*.3,S=Ni(f,d,6,3,4,47),v=Qi(f,d,48,48,89),A=c(),b=A>.992?1:A>.96?.38:0,T=Ge(M*.48+S*.38+v*.14+b*.08),C=Ge(.76-M*.1+(1-v)*.1-b*.54),y=T*255|0,x=C*255|0;o[m]=y,o[m+1]=y,o[m+2]=y,o[m+3]=255,l[m]=x,l[m+1]=x,l[m+2]=x,l[m+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:ki(t,!1),roughnessMap:ki(e,!1)}}function Am(){const t=$e(256,256),e=$e(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,l=a.data,c=tl(5,5,2203),u=tl(11,11,4919);for(let d=0;d<256;d++){const h=d/256;for(let f=0;f<256;f++){const m=f/256,_=(d*256+f)*4,g=(Ni(m,h,4,4,3,17)-.5)*.08,p=(Ni(m,h,4,4,3,73)-.5)*.08,M=(m+g+1)%1,S=(h+p+1)%1,v=el(M,S,5,5,c),A=el(M,S,11,11,u),b=Ge(v.edge/.11),T=Ge(A.edge/.16),C=v.cellId*17%11/10,y=Ni(m,h,16,16,3,131),x=Qi(m,h,64,64,211),w=x>.86?.25:0,P=Ge((.32+C*.26+y*.26+x*.16)*(.18+.82*b)*(.68+.32*T)),I=Ge(.92-b*.14-y*.08-w),U=P*255|0,B=I*255|0;o[_]=U,o[_+1]=U,o[_+2]=U,o[_+3]=255,l[_]=B,l[_+1]=B,l[_+2]=B,l[_+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:ki(t,!1),roughnessMap:ki(e,!1)}}function Rm(){const t=$e(256,256),e=$e(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,l=a.data;for(let c=0;c<256;c++){const u=c/256;for(let d=0;d<256;d++){const h=d/256,f=(c*256+d)*4,m=(Ni(h,u,3,2,2,307)-.5)*.06,_=(h+m+1)%1,g=Ni(_,u,14,3,4,419),p=Math.pow(Ge(Math.abs(g*2-1)*1.15),.72),M=Qi(_,u,10,12,521),S=Ge(Math.abs(M-.5)*6),v=Qi(_,u,64,8,617),A=Ge((p*.72+v*.28)*(.65+.35*S)),b=Ge(.96-A*.22),T=A*255|0,C=b*255|0;o[f]=T,o[f+1]=T,o[f+2]=T,o[f+3]=255,l[f]=C,l[f+1]=C,l[f+2]=C,l[f+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:ki(t,!1),roughnessMap:ki(e,!1)}}function Cm(){const t=$e(256,256),e=$e(256,256),i=t.getContext("2d"),n=e.getContext("2d"),r=i.createImageData(256,256),a=n.createImageData(256,256),o=r.data,l=a.data,c=Oa(8191),u=new Float32Array(256),d=new Float32Array(256);for(let h=0;h<256;h++)u[h]=c(),d[h]=.5+.5*Math.sin(h/256*Math.PI*2*6);for(let h=0;h<256;h++){const f=h/256,m=u[h],_=d[h];for(let g=0;g<256;g++){const p=g/256,M=(h*256+g)*4,S=Qi(p,f,2,64,709),v=Qi(p,f,4,128,823),A=Ni(p,f,3,4,2,919),b=Ge(.28+m*.16+S*.34+v*.22),T=Ge(.2+(1-S)*.14+_*.05+A*.09),C=b*255|0,y=T*255|0;o[M]=C,o[M+1]=C,o[M+2]=C,o[M+3]=255,l[M]=y,l[M+1]=y,l[M+2]=y,l[M+3]=255}}return i.putImageData(r,0,0),n.putImageData(a,0,0),{bumpMap:ki(t,!1),roughnessMap:ki(e,!1)}}function Lm(){const t=$e(128,128),e=t.getContext("2d"),i=128*.5;e.clearRect(0,0,128,128);const n=e.createRadialGradient(i,i,128*.04,i,i,128*.48);return n.addColorStop(0,"rgba(20, 42, 78, 0.58)"),n.addColorStop(.32,"rgba(28, 54, 94, 0.40)"),n.addColorStop(.62,"rgba(42, 74, 118, 0.16)"),n.addColorStop(.84,"rgba(54, 88, 134, 0.04)"),n.addColorStop(1,"rgba(54, 88, 134, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128),Fa(t)}function Pm(){const t=$e(64,64),e=t.getContext("2d");e.clearRect(0,0,64,64);const i=[{x:32,y:32,r:22,a:.72},{x:23,y:30,r:15,a:.52},{x:41,y:33,r:16,a:.54},{x:30,y:22,r:14,a:.46},{x:35,y:41,r:13,a:.4},{x:25,y:40,r:11,a:.32},{x:42,y:24,r:11,a:.3}];for(let n=0;n<i.length;n++){const r=i[n],a=e.createRadialGradient(r.x,r.y,r.r*.08,r.x,r.y,r.r);a.addColorStop(0,`rgba(255, 255, 255, ${r.a})`),a.addColorStop(.45,`rgba(236, 248, 255, ${(r.a*.62).toFixed(3)})`),a.addColorStop(.8,`rgba(205, 234, 255, ${(r.a*.16).toFixed(3)})`),a.addColorStop(1,"rgba(205, 234, 255, 0.0)"),e.fillStyle=a,e.beginPath(),e.arc(r.x,r.y,r.r,0,Math.PI*2),e.fill()}return Fa(t)}function Dm(){const t=$e(64,64),e=t.getContext("2d"),i=64*.5;e.clearRect(0,0,64,64);const n=e.createRadialGradient(i,i,0,i,i,30);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.16,"rgba(255, 248, 214, 0.92)"),n.addColorStop(.42,"rgba(255, 200, 110, 0.34)"),n.addColorStop(.75,"rgba(255, 140, 48, 0.08)"),n.addColorStop(1,"rgba(255, 120, 32, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.save(),e.translate(i,i);for(let a=0;a<4;a++){e.save(),e.rotate(a*Math.PI/2);const o=e.createLinearGradient(0,0,29,0);o.addColorStop(0,"rgba(255, 255, 255, 0.95)"),o.addColorStop(.45,"rgba(255, 232, 168, 0.48)"),o.addColorStop(1,"rgba(255, 200, 120, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-2.1),e.lineTo(29,0),e.lineTo(0,2.1),e.closePath(),e.fill(),e.restore()}for(let a=0;a<4;a++){e.save(),e.rotate(Math.PI/4+a*Math.PI/2);const o=e.createLinearGradient(0,0,16,0);o.addColorStop(0,"rgba(255, 255, 255, 0.65)"),o.addColorStop(1,"rgba(255, 225, 160, 0.0)"),e.fillStyle=o,e.beginPath(),e.moveTo(0,-1.2),e.lineTo(16,0),e.lineTo(0,1.2),e.closePath(),e.fill(),e.restore()}e.restore();const r=e.createRadialGradient(i,i,0,i,i,5.5);return r.addColorStop(0,"rgba(255, 255, 255, 1.0)"),r.addColorStop(.65,"rgba(255, 252, 238, 0.85)"),r.addColorStop(1,"rgba(255, 240, 190, 0.0)"),e.fillStyle=r,e.beginPath(),e.arc(i,i,5.5,0,Math.PI*2),e.fill(),Fa(t)}function Im(s,{top:t=1461388,mid:e=8045035,horizon:i=16769474,sun:n=16773596}={}){const r=new _a(s),a=new Wl,o=new Ys(12,24,16),l=new gt(t),c=new gt(e),u=new gt(i),d=new gt(n),h=u.clone().lerp(c,.55).multiplyScalar(.72),f=new ve({side:Ae,depthWrite:!1,uniforms:{uTop:{value:l},uMid:{value:c},uHorizon:{value:u},uGround:{value:h},uSun:{value:d},uSunDir:{value:new D(.42,.56,-.71).normalize()}},vertexShader:`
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
    `}),m=new it(o,f);a.add(m);const _=r.fromScene(a,.04);return a.remove(m),o.dispose(),f.dispose(),r.dispose(),_.texture}const Nm=`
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
`,Um=`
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
`,km=`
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
`,Om=`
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
`,Fm=`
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
`,zm=`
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
`,Bm=`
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
`,Gm=`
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
`,Hm=`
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
`,Vm=`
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
`,il=[Um,km,Om,Fm,zm,Bm,Gm,Hm,Vm];function hi(s=0){const t=Number.isInteger(s)&&s>=0&&s<il.length?s:0;return new ve({uniforms:{uTime:{value:0}},vertexShader:Nm,fragmentShader:il[t],side:Ce,depthWrite:!0})}class Wm{constructor(t){this.scene=t,this.map=pe.glacier,this.chunkProvider=null,this.chunks=new Map,this.peakGroups=new Map,this.chunkLength=re.CHUNK_LENGTH,this.width=re.CANYON_HALF_WIDTH*2+120,this.segX=48,this.segZ=34,this.graphicsMode="enhanced",this.classicTerrainMat=new Nt({vertexColors:!0,roughness:.72,metalness:.05,flatShading:!0}),this.classicPeakMat=new Nt({vertexColors:!0,roughness:.85,metalness:.04,flatShading:!0}),this.snowMaps=wm(),this.enhancedTerrainMat=new Nt({vertexColors:!0,roughness:.62,metalness:.08,flatShading:!1,bumpMap:this.snowMaps.bumpMap,bumpScale:.28,roughnessMap:this.snowMaps.roughnessMap}),this._applySnowSparkleShader(this.enhancedTerrainMat),this.enhancedPeakMat=new Nt({vertexColors:!0,roughness:.78,metalness:.05,flatShading:!0}),this.terrainMat=this.enhancedTerrainMat,this.peakMat=this.enhancedPeakMat}_applySnowSparkleShader(t){t.customProgramCacheKey=()=>"alpine-terrain-sparkle-v1",t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
}`)}}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,this.terrainMat=e==="enhanced"?this.enhancedTerrainMat:this.classicTerrainMat,this.peakMat=e==="enhanced"?this.enhancedPeakMat:this.classicPeakMat;for(const i of this.chunks.values())i.material=this.terrainMat;for(const i of this.peakGroups.values())i.traverse(n=>{n.isMesh&&(n.material=this.peakMat)})}setMap(t){this.map=t||pe.glacier,this.reset()}setChunkProvider(t){this.chunkProvider=t}getValleyCenterX(t){const e=this.map.valleyAmp1??24,i=this.map.valleyAmp2??16;return Math.sin(t*.0042)*e+Math.sin(t*.0017+1.3)*i}getValleySlopeX(t){const e=this.map.valleyAmp1??24,i=this.map.valleyAmp2??16;return Math.cos(t*.0042)*e*.0042+Math.cos(t*.0017+1.3)*i*.0017}getHeight(t,e){const i=this.map.slopeGrade??re.SLOPE_GRADE,n=e*i,r=this.getValleyCenterX(e),a=t-r,o=Math.abs(a),l=this.map.rollerScale??1,c=(Math.sin(e*.018+a*.014)*1.05+Math.cos(a*.05+e*.012)*.8+Math.sin(a*.1-e*.025)*.28)*l,u=a/re.CANYON_HALF_WIDTH,d=u*u*7.5;let h=0;const f=re.CANYON_HALF_WIDTH-10;if(o>f){const p=o-f;h=Math.pow(p,1.52)*.42+Math.sin(e*.045+t*.08)*Math.min(p*.15,4.5)}const m=Math.exp(-Math.pow(e/30,2)),_=c*(1-m*.75);let g=0;if(this.map.mode==="staged"&&this.chunkProvider&&e<-20){const p=this.chunkProvider(e);if(p&&p.kind==="surf"){const M=p.zStart-e,S=e-p.zEnd;if(M>2&&S>6){const v=Math.min(1,(M-2)/12),A=Math.min(1,(S-6)/16),b=Math.min(v,A),T=b*b*(3-2*b),C=Math.max(0,1-Math.pow(a/(re.CANYON_HALF_WIDTH*1.15),4));g=-72*T*C}}}return n+_+d+h+g}getNormal(t,e,i=new D){const r=this.getHeight(t-.65,e),a=this.getHeight(t+.65,e),o=this.getHeight(t,e-.65),l=this.getHeight(t,e+.65);return i.set(r-a,2*.65,o-l).normalize(),i}update(t){const e=Math.floor(-t/this.chunkLength),i=e-re.CHUNKS_BEHIND,n=e+re.CHUNKS_AHEAD;for(const[r,a]of this.chunks.entries())if(r<i||r>n){this.scene.remove(a),a.geometry.dispose(),this.chunks.delete(r);const o=this.peakGroups.get(r);o&&(this.scene.remove(o),o.traverse(l=>{l.geometry&&l.geometry.dispose()}),this.peakGroups.delete(r))}for(let r=i;r<=n;r++)this.chunks.has(r)||this._createChunk(r)}_createChunk(t){const e=-t*this.chunkLength,i=e-this.chunkLength,n=(e+i)*.5,r=this.getValleyCenterX(n),a=new ae,o=this.segX+1,l=this.segZ+1,c=o*l,u=new Float32Array(c*3),d=new Float32Array(c*3),h=new Float32Array(c*2),f=this.map.terrainColors,m=new gt(f.bright),_=new gt(f.shadow),g=new gt(f.track),p=new gt(f.rock),M=new gt(2045524),S=new gt(1641267),v=new gt(7018508),A=new gt(604985),b=new gt;let T=0;for(let w=0;w<l;w++){const P=w/this.segZ,I=e-P*this.chunkLength,U=this.getValleyCenterX(I),B=this.map.slopeGrade??re.SLOPE_GRADE;for(let z=0;z<o;z++){const H=(z/this.segX-.5)*this.width,et=U+H,ct=this.getHeight(et,I);u[T*3]=et,u[T*3+1]=ct,u[T*3+2]=I,h[T*2]=H/22,h[T*2+1]=I/22;const K=Math.abs(H),St=Math.sin(et*.17+I*.19)*.5+.5,q=I*B-ct;if(this.map.mode==="staged"&&q>10){const tt=this.chunkProvider?this.chunkProvider(I):null,ft=tt&&tt.surfThemeIdx!==void 0?tt.surfThemeIdx:0,lt=ft===0?M:ft===1?S:ft===2?v:A,Pt=Math.min(1,(q-10)/36);b.copy(p).lerp(lt,Pt)}else if(K>re.CANYON_HALF_WIDTH+6){const tt=Math.min(1,(K-(re.CANYON_HALF_WIDTH+6))/24);b.copy(_).lerp(p,tt*(.55+St*.35))}else K<14?b.copy(m).lerp(g,.2+St*.14):b.copy(m).lerp(_,St*.38);d[T*3]=b.r,d[T*3+1]=b.g,d[T*3+2]=b.b,T++}}const C=[];for(let w=0;w<this.segZ;w++)for(let P=0;P<this.segX;P++){const I=w*o+P,U=I+1,B=(w+1)*o+P,z=B+1;C.push(I,U,B),C.push(U,z,B)}a.setAttribute("position",new ge(u,3)),a.setAttribute("color",new ge(d,3)),a.setAttribute("uv",new ge(h,2)),a.setIndex(C),a.computeVertexNormals();const y=new it(a,this.terrainMat);y.receiveShadow=!0,this.scene.add(y),this.chunks.set(t,y);const x=this._createFlankPeaks(t,n,r);this.scene.add(x),this.peakGroups.set(t,x)}_createFlankPeaks(t,e){const i=new te,n=Math.abs(t*73856093+19349663),r=this.map.slopeGrade??re.SLOPE_GRADE,a=this.map.terrainColors,o=l=>{const c=Math.sin(n+l*127.1)*43758.5453;return c-Math.floor(c)};for(let l=-1;l<=1;l+=2)for(let c=0;c<2;c++){const u=e+(o(l*10+c*3)-.5)*this.chunkLength,d=re.CANYON_HALF_WIDTH+95+o(l*20+c*7)*90,h=this.getValleyCenterX(u)+l*d,f=u*r-15,m=58+o(l*30+c*5)*48,_=115+o(l*40+c*11)*110,g=new Di(m,_,6,3),p=g.attributes.position,M=new Float32Array(p.count*3),S=new gt(a.peakSnow),v=new gt(a.peakTint),A=new gt(a.rock),b=new gt;for(let C=0;C<p.count;C++){const y=p.getX(C),x=p.getY(C),w=p.getZ(C),P=(x+_*.5)/_;if(P<.96&&P>.05){const I=Math.sin(y*.13+w*.17+c)*.12*m*(1-P);p.setX(C,y+I),p.setZ(C,w-I*.7)}P>.58?b.copy(S).lerp(v,(P-.58)*.75):b.copy(A).lerp(S,Math.max(0,(P-.32)/.26)),M[C*3]=b.r,M[C*3+1]=b.g,M[C*3+2]=b.b}g.setAttribute("color",new ge(M,3)),g.computeVertexNormals();const T=new it(g,this.peakMat);T.position.set(h,f+_*.42,u),T.rotation.y=o(l*50+c)*Math.PI,i.add(T)}return i}reset(){for(const t of this.chunks.values())this.scene.remove(t),t.geometry.dispose();this.chunks.clear();for(const t of this.peakGroups.values())this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose()});this.peakGroups.clear()}}const Ls=["gold","cyan","magenta","mint"];function Wi(s,t,e,{step:i,gateHalf:n,swingBase:r,swingVar:a,offset:o=0,gates:l=!0,flip:c=!1}){const{zStart:u}=t,{rand:d,playLen:h,safeStart:f}=e;let m=c?-e.curSide:e.curSide;const _=[];for(let g=f;g<=h-22;g+=i){const p=u-g,S=s.terrain.getValleyCenterX(p)+o+m*(r+d(g+o)*a);_.push({x:S,z:p,halfWidth:n}),l&&s._addSlalomGate(S,p,m>0,n),m*=-1}return _}function ui(s,t){return-s.terrain.getValleySlopeX(t-12)*.72}function vn(s,t,e,i={}){const{length:n=20,halfWidth:r=7,peakHeight:a=5.6,rot:o=0,rings:l=1,ringY:c=9.6}=i;s._addRamp({type:"kicker",x:t,z:e,length:n,halfWidth:r,peakHeight:a,elevOffset:-.3,rotY:o,lipLift:0});const u=e-n-6;for(let d=0;d<l;d++){const h=u-d*7;s._addRing(t,s.terrain.getHeight(t,h)+c+d*3.4,h)}}function nl(s,t,e,i,n,r){const{zStart:a}=t,{rand:o,playLen:l,trailCorridors:c}=e;for(let u=0;u<n;u++){const d=Math.round(Math.max(90,Math.min(l-200,l*r[u%r.length]))),h=(u+(o(71)>.5?1:0))%2===0?1:-1;s._addForestSideRailPath(i,a-d,h,{type:"log",shape:o(d+5)>.5?"c_rail":"straight",curveDir:o(d+19)>.5?1:-1,length:[18,24,30][Math.floor(o(d+9)*3)],height:1.05},c)}}function xn(s,t,e,i){s._scatterTerrainStage(t.zStart-(t.index===0?30:14),e.zPlayEnd,e.trailCorridors,{mode:i,stageIdx:t.stageIdx,diff:t.diff})}function Xm(s,t,e){const{zStart:i,stageIdx:n,diff:r,downhillThemeIdx:a}=t,{rand:o,playLen:l,trailCorridors:c}=e,u=s.terrain;switch(a){case 5:{const d=Wi(s,t,e,{step:90,gateHalf:8.5,swingBase:3,swingVar:6});s._addTrailRibbon(d),c.push(d);let h=0;for(let f=90;f<=l-90;f+=125){const m=i-f,_=u.getValleyCenterX(m),g=h%4;if(g===0||g===2){const p=g===0?-1:1;s._addRamp({type:p<0?"left_ramp":"right_ramp",x:_+p*30,z:m,length:46,halfWidth:9,peakHeight:8,elevOffset:-.3,rotY:ui(s,m),lipLift:0})}else if(g===1){const p=s._sampleTrailX(d,m);vn(s,p,m,{length:24,halfWidth:8,peakHeight:6.6,rot:ui(s,m),rings:1,ringY:10.5})}else{const p=Math.floor(f/125)%2?1:-1;s._addRail({type:"steel",shape:(h>>2)%2?"rainbow":"box",colorVariant:Ls[(h+n)%4],curveDir:p,x:_+p*36,z:m,length:30,height:1.2,rotY:ui(s,m)})}h++}return xn(s,t,e,"powder_bowl"),!0}case 6:{const d=Wi(s,t,e,{step:85,gateHalf:8,swingBase:3,swingVar:5});s._addTrailRibbon(d),c.push(d);const h=["s_rail","dfd","battleship","double_barrel","rainbow","c_rail","box","straight"],f={s_rail:36,dfd:34,battleship:32,double_barrel:30,rainbow:28,c_rail:30,box:22,straight:34};let m=0,_=0;for(let g=85;g<=l-90;g+=120+Math.floor(o(g)*11)){const p=i-g,M=s._sampleTrailX(d,p),S=ui(s,p);if(_%3===2)vn(s,M,p,{length:20,halfWidth:7,peakHeight:5.6,rot:S});else{const v=h[m%8],A=Ls[(m+n)%4];v==="c_rail"&&m%2===0?(s._addRail({type:"steel",shape:v,colorVariant:A,curveDir:1,x:M-7,z:p,length:30,height:1.25,rotY:S}),s._addRail({type:"steel",shape:v,colorVariant:Ls[(m+1)%4],curveDir:-1,x:M+7,z:p,length:30,height:1.25,rotY:S})):v==="double_barrel"?(s._addRail({type:"steel",shape:v,colorVariant:A,curveDir:1,x:M-8,z:p,length:f[v],height:1.3,rotY:S}),s._addRail({type:"steel",shape:"box",colorVariant:Ls[(m+2)%4],curveDir:1,x:M+8,z:p-24,length:22,height:1.1,rotY:S})):s._addRail({type:"steel",shape:v,colorVariant:A,curveDir:o(g+23)>.5?1:-1,x:M,z:p,length:f[v],height:1.25,rotY:S}),m++}_++}return xn(s,t,e,"powder_bowl"),!0}case 7:{const d=Wi(s,t,e,{step:52,gateHalf:Math.max(6.4,8.4-r*1.6),swingBase:8,swingVar:9});s._addTrailRibbon(d),c.push(d);for(let h=170;h<=l-120;h+=220){const f=i-h,m=s._sampleTrailX(d,f);vn(s,m,f,{length:20,halfWidth:7,peakHeight:5.4,rot:ui(s,f),rings:2,ringY:9.4})}return nl(s,t,e,d,l>800?2:1,[.3,.7]),xn(s,t,e,"boulder_field"),!0}case 8:{const d=Wi(s,t,e,{step:100,gateHalf:9,swingBase:2,swingVar:6});s._addTrailRibbon(d),c.push(d);let h=0;for(let f=130;f<=l-150;f+=160+h%3*12){const m=i-f,_=s._sampleTrailX(d,m),g=Math.min(1,h/4);vn(s,_,m,{length:Math.round(22+g*4),halfWidth:7.5+g*1.5,peakHeight:+(6.4+g*1).toFixed(1),rot:ui(s,m),rings:2,ringY:12}),h++}return xn(s,t,e,"powder_bowl"),!0}case 9:{const d=Wi(s,t,e,{step:46,gateHalf:6.2,swingBase:3,swingVar:5,offset:-26}),h=Wi(s,t,e,{step:70,gateHalf:8.2,swingBase:3,swingVar:6,offset:26,flip:!0});s._addTrailRibbon(d),s._addTrailRibbon(h),c.push(d,h);for(let f=190;f<=l-120;f+=240){const m=i-f,_=s._sampleTrailX(d,m);vn(s,_,m,{length:19,halfWidth:6,peakHeight:5.2,rot:ui(s,m)})}return nl(s,t,e,h,l>800?2:1,[.35,.72]),xn(s,t,e,"dense_timber"),!0}case 10:{const d=Wi(s,t,e,{step:Math.round(36-r*6),gateHalf:Math.max(4.6,6.4-r*1.6),swingBase:6,swingVar:6});s._addTrailRibbon(d),c.push(d),[.33,.7].forEach(f=>{const m=i-Math.round(l*f),_=s._sampleTrailX(d,m);vn(s,_,m,{length:20,halfWidth:6.4,peakHeight:5.4,rot:ui(s,m)})});let h=0;for(let f=230;f<=l-150;f+=260){const m=i-f,_=h%2?1:-1;s._addRail({type:"steel",shape:h%2?"rainbow":"straight",colorVariant:h%2?"mint":"cyan",curveDir:_,x:u.getValleyCenterX(m)+_*40,z:m,length:28,height:1.2,rotY:ui(s,m)}),h++}return xn(s,t,e,"chute_slalom"),!0}default:return!1}}function Ym(s,t,e){const i=t.surfThemeIdx;if(i<4||i>8)return null;const{diff:n}=t,{rand:r,nomY:a,rampHalfW:o,rampPeakH:l,gapScale:c,sideSpread:u,zStopFilling:d}=e;let{zCur:h,side:f}=e;const m=s.terrain,_=A=>m.getValleyCenterX(A),g=A=>-m.getValleySlopeX(A)*.72,p=h-d,M=(A,b,T)=>s._addRing(A,a(b)+T,b),S=Math.min(35,Math.max(21,c)),v=(A,b,T,C,y,x,w,P,I)=>s._addRamp({type:A,x:b,z:T,length:C,halfWidth:y,peakHeight:x,elevOffset:w,floating:!0,rotY:P,lipLift:I});if(i===4){const A=Math.min(Math.round(60-n*8),Math.max(40,p)),b=h-A*.5,T=(4+r(41)*3)*f,C=Math.max(6.4,o-2.4);v("wedge",_(b)+T,h,A,C,C*1.15,-5.6,g(b),1.3);const y=h-A*.5;M(_(y)+T,y,7.4);const x=h-A-S*.5;M(_(x)-T*.5,x,7.2),h-=A+S,f*=-1}else if(i===5){const A=Math.min(Math.round(72-n*8),Math.max(44,p)),b=h-A*.5,T=Math.max(9.5,u*.55),C=g(b),y=Math.max(8,o-1.2);v("left_ramp",_(b)+T,h,A,y,l,-6,C,1.2),v("right_ramp",_(b)-T,h,A,y,l,-6,C,1.2);for(const x of[.25,.55,.85]){const w=h-A*x;M(_(w),w,8)}h-=A+S,f*=-1}else if(i===6){const A=Math.min(Math.round(66-n*8),Math.max(44,p)),b=h-A*.5,T=g(b);v(f>0?"left_ramp":"right_ramp",_(b)+f*(u+3),h,A,Math.max(7.2,o-2),l+1.5,-4.6,T+f*.03,1.4);for(const y of[.35,.7]){const x=h-A*y;M(_(x)+f*(u+1),x,10),M(_(x)+f*(u+4),x-3,10.4)}const C=Math.max(40,A-8);v("wedge",_(b)-f*8.5,h-4,C,Math.min(14,o+1),Math.min(16,(o+1)*1.1),-6.6,T,1.1),h-=A+S,f*=-1}else if(i===7){const b=.11+n*.04,C=p>=320?2:1;for(let y=0;y<C;y++){let x=_(h)+f*9,w=h,P=g(w);const I=C===2?4:Math.min(4,Math.max(2,Math.floor(p/40)));for(let B=0;B<I;B++)v(f>0?"left_ramp":"right_ramp",x,w,40,o,l,-5.8,P,B===I-1?1.3:.4),(B===1||B===I-1)&&M(x-f*4,w-40*.5,7.2),x-=Math.sin(P)*38,w-=Math.cos(P)*38,P-=f*b,x+=(_(w)-x)*.12;const U=w-S*.5;M(_(U),U,7.4),h=w-S,f*=-1}}else{const A=Math.min(Math.round(46-n*4),Math.max(38,p)),b=h-A*.5,T=g(b)+f*.08;v("wedge",_(b)+f*6.5,h,A,o,l,-5.8,T,1.4);const C=n>.5?3:2;for(let y=1;y<=C;y++){const x=h-A-S*y/(C+1);M(_(x)-f*(2.5*(y/C)),x,7.4-y*.4)}h-=A+S,f*=-1}return{zCur:h,side:f}}class qm{constructor(t,e){this.scene=t,this.terrain=e,this.map=pe.glacier,this.startPlatform=null,this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.chunkLock=null,this._weatherState="clear",this._weatherHoldLeft=1,this.nextSpawnZ=-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.random()*1e4,this.graphicsMode="enhanced",this._upVec=new D(0,1,0),this._tmpNormal=new D,this._tmpQuat=new tn,this._initMaterials(),this._initSharedGeometries(),this._applyMapMaterials(),this.terrain&&typeof this.terrain.setChunkProvider=="function"&&this.terrain.setChunkProvider(i=>this.getChunkAtZ(i))}setMap(t){this.map=t||pe.glacier,this._applyMapMaterials(),this.reset()}setChunkLock(t){this.chunkLock=t||null}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e;const i=e==="enhanced";this._applyGraphicsModeMaterials(),this._updatePineAltColor();for(let n=0;n<this.decorations.length;n++)this.decorations[n].mesh.traverse(a=>{if(a.userData&&typeof a.userData.abyssThemeIdx=="number"){const o=a.userData.abyssThemeIdx;o===0&&(a.visible=i),a.material=i?this._chasmShaderMats[o]:this._chasmClassicMats[o]}a.userData&&a.userData.isContactShadow&&(a.visible=i)});for(let n=0;n<this.obstacles.length;n++)this.obstacles[n].mesh.traverse(a=>{a.userData&&(a.userData.isContactShadow||a.userData.enhancedOnly)&&(a.visible=i)})}_buildSurfTexture(t){const e=document.createElement("canvas");e.width=256,e.height=512;const i=e.getContext("2d"),n=i.createLinearGradient(0,0,256,0);n.addColorStop(0,t.grad0),n.addColorStop(.5,t.grad1),n.addColorStop(1,t.grad2),i.fillStyle=n,i.fillRect(0,0,256,512),i.strokeStyle=t.chevron,i.lineWidth=6;for(let a=32;a<512;a+=64)i.beginPath(),i.moveTo(28,a+22),i.lineTo(128,a-14),i.lineTo(228,a+22),i.stroke();i.fillStyle=t.rail,i.fillRect(0,0,12,512),i.fillRect(244,0,12,512);const r=new Xs(e);return r.wrapS=Ji,r.wrapT=Ji,r.repeat.set(1,3),r}_initMaterials(){this.surfTex=null,this.surfIceMat=new Nt({roughness:.15,metalness:.2,emissive:new gt(803428),emissiveIntensity:.48}),this.surfEdgeMat=new Nt({color:6484735,emissive:2545919,emissiveIntensity:.9,roughness:.2}),this.surfBaseMat=new Nt({color:6066099,roughness:.65,metalness:.08,flatShading:!0,side:Ce}),this.deckMat=new Nt({color:14479103,roughness:.35,metalness:.15}),this.deckFrameMat=new Nt({color:1979727,roughness:.55,metalness:.35}),this.kickerMat=new Nt({color:15661055,roughness:.55,flatShading:!0,side:Ce}),this.kickerLipMat=new Nt({color:16747563,emissive:16736768,emissiveIntensity:.45,roughness:.35}),this.ringMat=new Nt({color:16764736,emissive:16751872,emissiveIntensity:.85,roughness:.2,metalness:.4}),this.ringHitMat=new Nt({color:5111736,emissive:2293674,emissiveIntensity:1,roughness:.2}),this._basePineHex=1920318,this.trunkMat=new Nt({color:4928550,roughness:.9}),this.pineMat=new Nt({color:1920318,roughness:.82,flatShading:!0}),this.pineMatAlt=new Nt({color:1391921,roughness:.85,flatShading:!0}),this.pineSnowMat=new Nt({color:15661055,roughness:.72,flatShading:!0}),this.rockMat=new Nt({color:6056828,roughness:.88,flatShading:!0}),this.crystalMat=new Nt({color:16732120,emissive:8132008,emissiveIntensity:.55,roughness:.18,metalness:.35,flatShading:!0}),this.iceCrystalMat=new Nt({color:5636048,emissive:1014376,emissiveIntensity:.48,roughness:.18,metalness:.3,flatShading:!0}),this.cloudMat=new Nt({color:16054783,emissive:9222368,emissiveIntensity:.28,roughness:.9,flatShading:!0,transparent:!0,opacity:.88}),this.neonVoidMat=new Nt({color:2362186,emissive:12066815,emissiveIntensity:.55,roughness:.25,transparent:!0,opacity:.82}),this.lavaMat=new Nt({color:16729344,emissive:16726784,emissiveIntensity:.92,roughness:.35}),this.auroraVoidMat=new Nt({color:736570,emissive:2025114,emissiveIntensity:.58,roughness:.25,transparent:!0,opacity:.82}),this.trailRibbonMat=new $n({color:6484735,transparent:!0,opacity:.28,side:Ce,depthWrite:!1}),this.floatingHullMat=new Nt({color:1452866,emissive:863045,emissiveIntensity:.35,roughness:.4,metalness:.45,flatShading:!0,side:Ce}),this.steelRailMat=new Nt({color:16762939,emissive:16747520,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.steelRailCyanMat=new Nt({color:6222591,emissive:1755391,emissiveIntensity:.65,roughness:.22,metalness:.72}),this.steelRailMagentaMat=new Nt({color:16735960,emissive:13115048,emissiveIntensity:.6,roughness:.22,metalness:.72}),this.steelRailMintMat=new Nt({color:5111736,emissive:1489020,emissiveIntensity:.55,roughness:.22,metalness:.72}),this.boxDeckMat=new Nt({color:1846338,roughness:.28,metalness:.35}),this.steelPostMat=new Nt({color:2043458,roughness:.55,metalness:.6}),this.logBarkMat=new Nt({color:7030574,roughness:.88,flatShading:!0}),this._rockMaps=Am(),this._barkMaps=Rm(),this._metalMaps=Cm(),this.contactShadowTex=Lm(),this.contactShadowMat=new $n({map:this.contactShadowTex,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.cloudShaderMat=hi(0),this.neonShaderMat=hi(1),this.lavaShaderMat=hi(2),this.auroraShaderMat=hi(3),this.skyBridgeShaderMat=hi(4),this.crystalCanyonShaderMat=hi(5),this.stormAbyssShaderMat=hi(6),this.goldenSpiralShaderMat=hi(7),this.zeroGRingsShaderMat=hi(8),this._chasmShaderMats=[this.cloudShaderMat,this.neonShaderMat,this.lavaShaderMat,this.auroraShaderMat,this.skyBridgeShaderMat,this.crystalCanyonShaderMat,this.stormAbyssShaderMat,this.goldenSpiralShaderMat,this.zeroGRingsShaderMat],this._chasmClassicMats=[this.cloudMat,this.neonVoidMat,this.lavaMat,this.auroraVoidMat,this.cloudMat,this.neonVoidMat,this.auroraVoidMat,this.lavaMat,this.neonVoidMat],this._enhancedMatConfigs=[{mat:this.steelRailMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailCyanMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMagentaMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelRailMintMat,maps:this._metalMaps,classic:{roughness:.22,metalness:.72},enhanced:{roughness:.88,metalness:.82,bumpScale:.06}},{mat:this.steelPostMat,maps:this._metalMaps,classic:{roughness:.55,metalness:.6},enhanced:{roughness:1,metalness:.7,bumpScale:.06}},{mat:this.boxDeckMat,maps:this._metalMaps,classic:{roughness:.28,metalness:.35},enhanced:{roughness:.95,metalness:.45,bumpScale:.06}},{mat:this.logBarkMat,maps:this._barkMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.trunkMat,maps:this._barkMaps,classic:{roughness:.9,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.14}},{mat:this.rockMat,maps:this._rockMaps,classic:{roughness:.88,metalness:0},enhanced:{roughness:1,metalness:0,bumpScale:.18}}],this._applyGraphicsModeMaterials()}_applyGraphicsModeMaterials(){const t=this.graphicsMode==="enhanced";for(const e of this._enhancedMatConfigs){const i=e.mat;t?(i.bumpMap=e.maps.bumpMap,i.roughnessMap=e.maps.roughnessMap,i.bumpScale=e.enhanced.bumpScale,i.roughness=e.enhanced.roughness,i.metalness=e.enhanced.metalness):(i.bumpMap=null,i.roughnessMap=null,i.bumpScale=0,i.roughness=e.classic.roughness,i.metalness=e.classic.metalness),i.needsUpdate=!0}}_updatePineAltColor(){this.pineMatAlt.color.setHex(this._basePineHex),this.graphicsMode==="enhanced"&&this.pineMatAlt.color.multiplyScalar(.8)}_applyMapMaterials(){const t=this.map.rampColors;this.surfTex&&this.surfTex.dispose(),this.surfTex=this._buildSurfTexture(t),this.surfIceMat.map=this.surfTex,this.surfIceMat.emissive.setHex(t.emissive),this.surfIceMat.needsUpdate=!0,this.surfEdgeMat.color.setHex(t.edge),this.surfEdgeMat.emissive.setHex(t.edgeEmissive),this.surfBaseMat.color.setHex(t.base),this.ringMat.color.setHex(this.map.ringColor),this.ringMat.emissive.setHex(this.map.ringEmissive),this.kickerMat.color.setHex(this.map.terrainColors.bright),this.deckMat.color.setHex(this.map.terrainColors.bright),this.rockMat.color.setHex(this.map.terrainColors.rock),this.pineSnowMat.color.setHex(this.map.terrainColors.bright),this.map.obstacleTheme==="canyon"?(this._basePineHex=3820078,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16765286),this.kickerLipMat.emissive.setHex(16746496)):this.map.obstacleTheme==="arctic"?(this._basePineHex=1262154,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(5111736),this.kickerLipMat.emissive.setHex(1489020)):this.map.obstacleTheme==="crystal"?(this._basePineHex=2955860,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16732120),this.kickerLipMat.emissive.setHex(13115048)):(this._basePineHex=1920318,this.pineMat.color.setHex(this._basePineHex),this.kickerLipMat.color.setHex(16747563),this.kickerLipMat.emissive.setHex(16736768)),this._updatePineAltColor()}_initSharedGeometries(){this.ringGeo=new Ua(4.6,.32,10,28),this.trunkGeo=new pi(.32,.62,5.4,6),this.cone0Geo=new Di(3.05,3.7,8),this.cone1Geo=new Di(2.6,4.4,7),this.cone2Geo=new Di(2.05,3.8,7),this.cone3Geo=new Di(1.35,3,7),this.rockGeo=new Cn(1,0),this.spireGeo=new Di(1.4,9.5,5),this.cloudGeo=new Cn(1,1),this.shadowDiscGeo=new In(1,1),this.shadowDiscGeo.rotateX(-Math.PI/2)}reset(){this.startPlatform&&(this.scene.remove(this.startPlatform.mesh),this.startPlatform.mesh.traverse(e=>{e.geometry&&!this._isSharedGeo(e.geometry)&&e.geometry.dispose()}),this.startPlatform=null);for(const e of this.ramps)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rails)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});for(const e of this.rings)this.scene.remove(e.mesh);for(const e of this.obstacles)this.scene.remove(e.mesh);for(const e of this.decorations)this.scene.remove(e.mesh),e.mesh.traverse(i=>{i.geometry&&!this._isSharedGeo(i.geometry)&&i.geometry.dispose()});this.ramps=[],this.rails=[],this.rings=[],this.obstacles=[],this.decorations=[],this.slalomGates=[],this.stagePortals=[],this.chunkTimeline=[],this.nextTimelineZ=0,this.nextChunkIdx=0,this.nextSpawnChunkIdx=0,this.nextSpawnZ=this.map.mode==="staged"?0:-22,this.nextStageIdx=0,this.patternIndex=0,this.patternBag=[],this.runSeed=Math.floor(Math.random()*1e5);const t=Math.abs(Math.sin(this.runSeed*.37));if(this._weatherState=t>.55?"light":"clear",this._weatherHoldLeft=1,this.map.mode==="staged")if(this.chunkLock&&this.chunkLock.kind==="surf"){this.nextTimelineZ=-48,this._ensureTimelineToZ(-3400);const e=this.terrain.getValleyCenterX(-34);this._addRamp({type:"kicker",x:e,z:-20,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:-this.terrain.getValleySlopeX(-34)*.72,lipLift:0}),this._addStagePortal(this.terrain.getValleyCenterX(-48),-48,"surf")}else this._ensureTimelineToZ(-3400),this._addStagePortal(this.terrain.getValleyCenterX(-6),-6,"downhill");else this._buildStartPlatform()}_isSharedGeo(t){return t===this.ringGeo||t===this.trunkGeo||t===this.cone0Geo||t===this.cone1Geo||t===this.cone2Geo||t===this.cone3Geo||t===this.rockGeo||t===this.spireGeo||t===this.cloudGeo||t===this.shadowDiscGeo}_buildStartPlatform(){const t=this.terrain.getValleyCenterX(0),e=6,i=-15,n=e-i,r=6.2,o=this.terrain.getHeight(t,0)+10.6,l=-.12,c=b=>o+(e-b)*l,u=new te,d=c((e+i)*.5),h=Math.atan(-l),f=new it(new Vt(r*2,.75,n),this.deckMat);f.position.set(t,d-.375,(e+i)*.5),f.rotation.x=-h,f.receiveShadow=!0,f.castShadow=!0,u.add(f);for(const b of[-1,1]){const T=new it(new Vt(.24,.35,n),this.surfEdgeMat);T.position.set(t+b*(r-.12),d+.16,(e+i)*.5),T.rotation.x=-h,u.add(T)}const m=c(i),_=new it(new Vt(r*2,.25,.5),this.surfEdgeMat);_.position.set(t,m+.04,i+.1),u.add(_);const g=new Vt(.95,24,.95);for(const b of[e-2.5,i+2.5]){const T=c(b);for(const C of[-1,1]){const y=t+C*(r-1),x=new it(g,this.deckFrameMat);x.position.set(y,T-12.2,b),x.castShadow=!0,u.add(x)}}const p=i+1.5,M=c(p),S=new Vt(.42,5.2,.42);for(const b of[-1,1]){const T=new it(S,this.deckFrameMat);T.position.set(t+b*(r-.2),M+2.5,p),u.add(T)}const v=new it(new Vt(r*2,.45,.45),this.surfEdgeMat);v.position.set(t,M+5.1,p),u.add(v),this.scene.add(u);const A=new D(0,1,l).normalize();this.startPlatform={x:t,zStart:e,zEnd:i,halfWidth:r,yStart:o,slope:l,normal:A,evalY:c,mesh:u}}getSpawnPoint(){if(this.map.mode==="staged"){const i=this.terrain.getValleyCenterX(0),n=this.terrain.getHeight(i,0)+.92;return new D(i,n,2)}this.startPlatform||this._buildStartPlatform();const t=this.startPlatform,e=1.5;return new D(t.x,t.evalY(e)+.92,e)}_ensureTimelineToZ(t){if(this.map.mode!=="staged")return;const e=ti.downhill,i=ti.surf,n=["clear","light","medium"];for(;this.nextTimelineZ>t;){const r=this.nextChunkIdx++,a=this.chunkLock?this.chunkLock.kind==="downhill":r%2===0,o=Math.floor(r/2),l=o+1,c=Math.sin(this.runSeed+r*71.3+19.1)*43758.5453,u=c-Math.floor(c),d=Math.sin(this.runSeed+r*113.7+41.9)*43758.5453,h=d-Math.floor(d),f=Math.round(a?630+u*490:490+u*420),m=this.nextTimelineZ,_=m-f;if(this.nextTimelineZ=_,this._weatherHoldLeft<=0){const S=n.indexOf(this._weatherState),v=n.filter((A,b)=>b!==S);this._weatherState=v[h>.5?1:0],this._weatherHoldLeft=u>.45?2:1}this._weatherHoldLeft--;const g=Math.min(1.25,o*.16),p=this.chunkLock&&this.chunkLock.kind==="downhill"?this.chunkLock.themeIdx%e.length:o%e.length,M=this.chunkLock&&this.chunkLock.kind==="surf"?this.chunkLock.themeIdx%i.length:o%i.length;this.chunkTimeline.push({index:r,stageIdx:o,stageNum:l,kind:a?"downhill":"surf",zStart:m,zEnd:_,length:f,diff:g,downhillThemeIdx:p,downhillTheme:e[p].name,surfThemeIdx:M,surfTheme:i[M].name,weather:this._weatherState})}}getChunkAtZ(t){if(this.map.mode!=="staged")return null;if(t>0)return this._ensureTimelineToZ(-2400),this.chunkTimeline[0]&&t<=this.chunkTimeline[0].zStart?this.chunkTimeline[0]:null;if(this._ensureTimelineToZ(t-2200),this.chunkTimeline[0]&&t>this.chunkTimeline[0].zStart)return null;for(let e=0;e<this.chunkTimeline.length;e++){const i=this.chunkTimeline[e];if(t<=i.zStart&&t>i.zEnd)return i}return this.chunkTimeline[this.chunkTimeline.length-1]||null}getWeatherAtZ(t){if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.weather:"light"}const e=Math.floor(Math.max(0,-t)/900)%3;return["clear","light","medium"][e]}getDifficultyAtZ(t){const e=Math.max(0,-t);if(this.map.mode==="staged"){const i=this.getChunkAtZ(t);return i?i.diff:0}return Math.min(1.25,e/700*.18)}getCurrentStageInfo(t){const e=Math.max(0,-t);if(this.map.mode!=="staged")return{staged:!1,stageNum:Math.floor(e/700)+1,zone:"endless",weather:this.getWeatherAtZ(t),diffPct:Math.round(Math.min(100,this.getDifficultyAtZ(t)/1*100))};const i=this.getChunkAtZ(t);return i?{staged:!0,stageNum:i.stageNum,zone:i.kind,downhillTheme:i.downhillTheme,surfTheme:i.surfTheme,weather:i.weather,diffPct:Math.round(Math.min(100,i.diff/1*100))}:null}getAbyssKillInfo(t){if(this.map.mode!=="staged")return null;const e=this.getChunkAtZ(t.z);if(!e||e.kind!=="surf")return null;const i=e.zStart-t.z,n=t.z-e.zEnd;if(i<=10||n<=16)return null;const r=this.map.slopeGrade??re.SLOPE_GRADE;return{killY:t.z*r-19.5,reason:["LOST IN THE CLOUDS","FELL INTO THE NEON VOID","FELL INTO THE LAVA RIFT","FELL INTO THE AURORA ABYSS"][e.surfThemeIdx%4]}}checkSlalomGates(t){for(let e=0;e<this.slalomGates.length;e++){const i=this.slalomGates[e];if(i.passed||i.missed||t.z>i.z)continue;const n=[i];for(let a=e+1;a<this.slalomGates.length;a++){const o=this.slalomGates[a];!o.passed&&!o.missed&&Math.abs(o.z-i.z)<4&&n.push(o)}let r=null;for(const a of n)if(Math.abs(t.x-a.x)<=a.halfWidth+1.35){r=a;break}if(r){for(const a of n)a.passed=!0;for(const a of r.meshes)a.material=this.ringHitMat;return{hit:!0,gate:r}}else{for(const a of n)a.missed=!0;return{hit:!1,gate:i}}}return null}checkStageTransition(t){for(const e of this.stagePortals)if(!e.passed&&t<=e.z)return e.passed=!0,e;return null}queryStartPlatform(t,e=.9){const i=this.startPlatform;if(!i||t.z>i.zStart+.5||t.z<i.zEnd-.2||Math.abs(t.x-i.x)>i.halfWidth+.4)return null;const n=i.evalY(t.z),r=t.y-n;return r<=e&&r>=-2.2?{surfY:n,normal:i.normal}:null}update(t,e){const i=t-900;if(this.map.mode==="staged")for(this._ensureTimelineToZ(t-3200);this.nextSpawnChunkIdx<this.chunkTimeline.length&&this.chunkTimeline[this.nextSpawnChunkIdx].zStart>i;){const r=this.chunkTimeline[this.nextSpawnChunkIdx++];r.kind==="downhill"?this._buildDownhillChunk(r):this._buildSurfChunk(r)}else for(;this.nextSpawnZ>i;)this._spawnNextSetpiece();for(const r of this.rings)r.mesh.rotation.z+=e*(r.collected?6.5:1.5),r.collected&&r.mesh.scale.multiplyScalar(1+e*2.8);if(this.graphicsMode==="enhanced"&&this._chasmShaderMats)for(let r=0;r<this._chasmShaderMats.length;r++){const a=this._chasmShaderMats[r];a&&a.uniforms&&a.uniforms.uTime&&(a.uniforms.uTime.value+=e)}const n=t+120;this.ramps=this.ramps.filter(r=>r.endZ>n?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rails=this.rails.filter(r=>r.endZ>n?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.rings=this.rings.filter(r=>r.z>n||r.collected&&r.mesh.scale.x>2.2?(this.scene.remove(r.mesh),!1):!0),this.obstacles=this.obstacles.filter(r=>r.z>n?(this.scene.remove(r.mesh),!1):!0),this.decorations=this.decorations.filter(r=>r.z>n?(this.scene.remove(r.mesh),r.mesh.traverse(a=>{a.geometry&&!this._isSharedGeo(a.geometry)&&a.geometry.dispose()}),!1):!0),this.stagePortals=this.stagePortals.filter(r=>r.z<=n),this.slalomGates=this.slalomGates.filter(r=>r.z<=n)}_buildDownhillChunk(t){const{zStart:e,zEnd:i,length:n,stageIdx:r,stageNum:a,diff:o,downhillThemeIdx:l}=t,c=v=>{const A=Math.sin(this.runSeed+t.index*131.7+v*47.9)*43758.5453;return A-Math.floor(A)},u=n-34,d=e-u,h=t.index===0?36:22;let f=c(1)>.5?1:-1;const m=[];if(!(l>=5&&Xm(this,t,{rand:c,playLen:u,zPlayEnd:d,safeStart:h,curSide:f,trailCorridors:m})))if(l===0){const v=[],A=Math.round(44-o*10),b=Math.max(4.8,7.6-o*2.2),T=7.5+o*8;for(let x=h;x<=u-22;x+=A){const w=e-x,I=this.terrain.getValleyCenterX(w)+f*(T+c(x)*(7+o*7));v.push({x:I,z:w,halfWidth:b}),this._addSlalomGate(I,w,f>0,b),f*=-1}this._addTrailRibbon(v),m.push(v);const C=n>=880?3:2,y=[];for(let x=0;x<C;x++){const w=C===2?x===0?.24:.68:x===0?.18:x===1?.48:.78,P=Math.round(Math.max(70,Math.min(u-200,u*w))),I=(x+Math.floor(c(71)*2))%2===0?1:-1,U=[15,22,32],B=U[Math.floor(c(P+5)*U.length)],z=c(P+13)>.5;this._addForestSideRailPath(v,e-P,I,{type:"log",shape:z?"c_rail":"straight",curveDir:c(P+19)>.5?1:-1,length:B,height:1.05},m),y.push({start:P-20,end:P+42+B+55})}for(let x=160;x<=u-110;x+=320){if(y.some(U=>x>=U.start-95&&x<=U.end+95))continue;const w=e-x,P=this._sampleTrailX(v,w),I=-this.terrain.getValleySlopeX(w-10)*.72;this._addRamp({type:"kicker",x:P,z:w,length:19,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.2,elevOffset:-.3,rotY:I,lipLift:0}),this._addRing(P,this.terrain.getHeight(P,w-25)+9.2,w-25)}this._scatterTerrainStage(e-(t.index===0?30:14),d,m,{mode:"dense_timber",stageIdx:r,diff:o})}else if(l===1){const v=[],A=Math.max(5.5,7.8-o*1.6);for(let w=h;w<=u-26;w+=76){const P=e-w,U=this.terrain.getValleyCenterX(P)+f*(6+c(w)*7);v.push({x:U,z:P,halfWidth:A}),this._addSlalomGate(U,P,f>0,A),f*=-1}this._addTrailRibbon(v),m.push(v);const b=["gold","cyan","magenta","mint"],C=[{shape:"rainbow",minL:24,maxL:32,h:1.15},{shape:"dfd",minL:30,maxL:38,h:1.25},{shape:"c_rail",minL:26,maxL:34,h:1.25},{shape:"s_rail",minL:32,maxL:40,h:1.25},{shape:"battleship",minL:28,maxL:36,h:1.1},{shape:"double_barrel",minL:24,maxL:34,h:1.3},{shape:"box",minL:18,maxL:26,h:1.1},{shape:"straight",minL:18,maxL:40,h:1.3}].map((w,P)=>({spec:w,key:c(P*17+31)})).sort((w,P)=>w.key-P.key).map(w=>w.spec);let y=0,x=0;for(let w=80;w<=u-90;w+=125){const P=e-w,I=this._sampleTrailX(v,P),U=-this.terrain.getValleySlopeX(P-14)*.72,B=y%3;if(B===0){const z=C[x%C.length],Y=Math.round(z.minL+c(w+7)*(z.maxL-z.minL)),H=b[(x+r)%b.length];this._addRail({type:"steel",shape:z.shape,colorVariant:H,curveDir:c(w+23)>.5?1:-1,x:I,z:P,length:Y,height:z.h,rotY:U}),x++}else if(B===1)this._addRamp({type:"kicker",x:I,z:P,length:20,halfWidth:7,peakHeight:5.8,elevOffset:-.3,rotY:U,lipLift:0}),this._addRing(I,this.terrain.getHeight(I,P-27)+10.2,P-27);else{const z=Math.floor(c(w+41)*4),Y=b[(y+1)%b.length],H=b[(y+2)%b.length];if(z===0)this._addRail({type:"steel",shape:"box",colorVariant:Y,x:I-5.2,z:P,length:20+Math.round(c(w+3)*6),height:1.05,rotY:U}),this._addRail({type:"steel",shape:"straight",colorVariant:H,x:I+5.4,z:P-3,length:30+Math.round(c(w+9)*8),height:1.4,rotY:U});else if(z===1){const et=28+Math.round(c(w+11)*6);this._addRail({type:"steel",shape:"c_rail",curveDir:-1,colorVariant:Y,x:I-4.2,z:P,length:et,height:1.25,rotY:U}),this._addRail({type:"steel",shape:"c_rail",curveDir:1,colorVariant:H,x:I+4.2,z:P,length:et,height:1.25,rotY:U})}else z===2?(this._addRail({type:"steel",shape:"double_barrel",colorVariant:Y,x:I-5.2,z:P,length:26+Math.round(c(w+15)*6),height:1.25,rotY:U}),this._addRail({type:"steel",shape:"rainbow",colorVariant:H,x:I+5.2,z:P-2,length:26+Math.round(c(w+17)*6),height:1.15,rotY:U})):(this._addRail({type:"steel",shape:"battleship",colorVariant:Y,x:I-5.6,z:P,length:30,height:1.1,rotY:U}),this._addRail({type:"steel",shape:"dfd",colorVariant:H,x:I+5.6,z:P-3,length:34,height:1.25,rotY:U}))}y++}this._scatterTerrainStage(e-16,d,m,{mode:"powder_bowl",stageIdx:r,diff:o})}else if(l===2){const v=[],A=[],b=Math.round(46-o*8),T=Math.max(4.8,7-o*1.8),C=Math.max(5.2,7.6-o*1.9);for(let x=h;x<=u-24;x+=b){const w=e-x,P=this.terrain.getValleyCenterX(w),U=11+Math.sin((x-h)/Math.max(1,u-24-h)*Math.PI)*(11+o*6),B=P-U+(c(x+2)-.5)*4,z=P+U+(c(x+7)-.5)*4;v.push({x:B,z:w,halfWidth:T}),A.push({x:z,z:w,halfWidth:C}),this._addSlalomGate(B,w,!0,T),this._addSlalomGate(z,w,!1,C)}this._addTrailRibbon(v),this._addTrailRibbon(A),m.push(v,A);let y=0;for(let x=140;x<=u-95;x+=185){const w=e-x,P=-this.terrain.getValleySlopeX(w)*.72;if(y%2===0){const I=this._sampleTrailX(v,w);this._addRamp({type:"kicker",x:I,z:w,length:18,halfWidth:Math.max(5.2,6.6-o*1.2),peakHeight:5.4,elevOffset:-.3,rotY:P,lipLift:0}),this._addRing(I,this.terrain.getHeight(I,w-24)+9.5,w-24)}else{const I=this._sampleTrailX(A,w),U=c(x+29);U>.68?this._addRail({type:"steel",shape:U>.84?"battleship":"rainbow",colorVariant:U>.84?"mint":"magenta",x:I,z:w,length:26+Math.round(c(x+13)*8),height:1.15,rotY:P}):this._addRail({type:"log",shape:U>.34?"c_rail":"straight",curveDir:c(x+19)>.5?1:-1,x:I,z:w,length:16+Math.round(c(x+5)*14),height:1.05,rotY:P})}y++}this._scatterTerrainStage(e-16,d,m,{mode:"boulder_field",stageIdx:r,diff:o})}else if(l===3){const v=[],A=Math.max(5.4,7.8-o*1.9);for(let y=h;y<=u-26;y+=48){const x=e-y,P=this.terrain.getValleyCenterX(x)+f*(7+o*5+c(y)*8);v.push({x:P,z:x,halfWidth:A}),this._addSlalomGate(P,x,f>0,A),f*=-1}this._addTrailRibbon(v),m.push(v);const b=["box","rainbow","double_barrel","c_rail","s_rail"],T=["cyan","gold","magenta","mint"];let C=0;for(let y=95;y<=u-85;y+=140){const x=e-y,w=this._sampleTrailX(v,x),P=-this.terrain.getValleySlopeX(x)*.72;if(C%3===2){const I=b[Math.floor(c(y+31)*b.length)],U=T[C%T.length];this._addRail({type:"steel",shape:I,colorVariant:U,curveDir:c(y+17)>.5?1:-1,x:w,z:x,length:20+Math.round(c(y+7)*16),height:I==="box"?1.05:1.25,rotY:P})}else this._addRamp({type:"kicker",x:w,z:x,length:20,halfWidth:Math.max(5.4,7.2-o*1.4),peakHeight:5.8,elevOffset:-.3,rotY:P,lipLift:0}),this._addRing(w,this.terrain.getHeight(w,x-26)+10.2,x-26);C++}this._scatterTerrainStage(e-16,d,m,{mode:"powder_bowl",stageIdx:r,diff:o})}else{const v=[],A=Math.max(24,Math.round(32-o*6)),b=Math.max(4.6,6.4-o*1.5);for(let C=h;C<=u-22;C+=A){const y=e-C,w=this.terrain.getValleyCenterX(y)+f*(6+o*5+c(C)*7);v.push({x:w,z:y,halfWidth:b}),this._addSlalomGate(w,y,f>0,b),f*=-1}this._addTrailRibbon(v),m.push(v);const T=n>=840?2:1;for(let C=0;C<T;C++){const y=T===1?.45:C===0?.28:.68,x=Math.round(Math.max(70,Math.min(u-200,u*y))),w=(C+Math.floor(c(89)*2))%2===0?1:-1;this._addForestSideRailPath(v,e-x,w,{type:"log",shape:c(x+11)>.5?"c_rail":"straight",curveDir:c(x+23)>.5?1:-1,length:16+Math.round(c(x+5)*12),height:1},m)}this._scatterTerrainStage(e-16,d,m,{mode:"chute_slalom",stageIdx:r,diff:o})}const _=i+28,g=this.terrain.getValleyCenterX(_-14),p=-this.terrain.getValleySlopeX(_-14)*.72;this._addRamp({type:"kicker",x:g,z:_,length:28,halfWidth:46,peakHeight:7.4,elevOffset:-.3,floating:!0,rotY:p,lipLift:0});const M=this.chunkTimeline[t.index+1],S=i;this._addStagePortal(this.terrain.getValleyCenterX(S),S,"surf"),this.stagePortals.push({z:S,stageNum:a,zone:"surf",surfTheme:M?M.surfTheme:"CLOUD CHASM",passed:!1})}_buildSurfChunk(t){const{zStart:e,zEnd:i,stageNum:n,diff:r,surfThemeIdx:a}=t,o=I=>{const U=Math.sin(this.runSeed+t.index*97.3+I*37.1)*43758.5453;return U-Math.floor(U)},l=this.map.slopeGrade??re.SLOPE_GRADE,c=I=>I*l,u=e-4,d=this.terrain.getValleyCenterX(u);this._addRing(d,c(u)+9.2,u),this._addAbyssBackdrop(e-3,i+6,a,l);const h=Math.max(9.2,13.8-r*3.4),f=h*1.18,m=21+r*11,_=9.5+r*6.5;let g=e-11,p=o(17)>.5?1:-1;const M=Math.round(76-r*10),S=this.terrain.getValleyCenterX(g-M*.4)+p*4.5;this._addRamp({type:"wedge",x:S,z:g,length:M,halfWidth:Math.min(14,h+.6),peakHeight:Math.min(16.2,(h+.6)*1.16),elevOffset:-5.4,floating:!0,rotY:-this.terrain.getValleySlopeX(g-M*.5)*.72,lipLift:1.2});const v=g-M-m*.5,A=this.terrain.getValleyCenterX(v)-p*5;this._addRing(A,c(v)+7.2,v),g-=M+m,p*=-1;const b=i+92;let T=0;for(;g>b;){const I=g-b;if(a>=4){const U=Ym(this,t,{rand:o,nomY:c,rampHalfW:h,rampPeakH:f,gapScale:m,sideSpread:_,zCur:g,side:p,zStopFilling:b});if(U){g=U.zCur,p=U.side,T++;continue}}if(a===0){const U=Math.min(Math.round(66-r*8),Math.max(44,I)),B=this.terrain.getValleyCenterX(g-U*.5),z=-this.terrain.getValleySlopeX(g-U*.5)*.72;this._addRamp({type:p>0?"left_ramp":"right_ramp",x:B+p*_,z:g,length:U,halfWidth:h,peakHeight:f,elevOffset:-6,floating:!0,rotY:z+p*(.03+r*.04),lipLift:1.15});const Y=g-U-m*.5;this._addRing(this.terrain.getValleyCenterX(Y),c(Y)+7.4,Y),g-=U+m,p*=-1}else if(a===1&&I>=120&&T%2===0){let U=this.terrain.getValleyCenterX(g)+p*(11.5+r*4),B=g,z=-this.terrain.getValleySlopeX(B)*.7;const Y=46,H=.13+r*.06;for(let ct=0;ct<3;ct++)this._addRamp({type:p>0?"left_ramp":"right_ramp",x:U,z:B,length:Y,halfWidth:h,peakHeight:f,elevOffset:-5.8,floating:!0,rotY:z,lipLift:ct===2?1.3:0}),ct===1&&this._addRing(U-p*5,c(B-Y*.5)+7,B-Y*.5),U-=Math.sin(z)*(Y-2),B-=Math.cos(z)*(Y-2),z-=p*H;const et=B-m*.5;this._addRing(this.terrain.getValleyCenterX(et),c(et)+7.4,et),g=B-m,p*=-1}else if(a===2&&I>=88&&T%2===0){const U=Math.min(92,I),B=this.terrain.getValleyCenterX(g-U*.5),z=-this.terrain.getValleySlopeX(g-U*.5)*.72;this._addRamp({type:p>0?"left_ramp":"right_ramp",x:B+p*(13+r*3),z:g,length:U,halfWidth:h+.4,peakHeight:(h+.4)*1.18,elevOffset:-6.8,floating:!0,rotY:z,lipLift:1.1}),this._addRamp({type:p>0?"left_ramp":"right_ramp",x:B+p*(17+r*3),z:g-6,length:U-12,halfWidth:Math.max(7.6,h-2.2),peakHeight:Math.max(9,(h-2.2)*1.18),elevOffset:1.6,floating:!0,rotY:z,lipLift:1.2});for(const Y of[.3,.75]){const H=g-U*Y;this._addRing(B+p*12,c(H)+9.2,H)}g-=U+m,p*=-1}else{const U=Math.min(52,Math.max(40,I)),B=Math.max(18,m-3),z=this.terrain.getValleyCenterX(g-U*.5)+p*(10.5+r*5);this._addRamp({type:"wedge",x:z,z:g,length:U,halfWidth:h,peakHeight:f,elevOffset:-5.8,floating:!0,rotY:-this.terrain.getValleySlopeX(g-U*.5)*.72,lipLift:1.15});const Y=g-U-B*.5;this._addRing(this.terrain.getValleyCenterX(Y),c(Y)+7.2,Y),g-=U+B,p*=-1}T++}const C=Math.max(54,Math.min(72,g-(i+18))),y=Math.max(g,i+C+18),x=this.terrain.getValleyCenterX(y-C*.5);this._addRamp({type:"wedge",x,z:y,length:C,halfWidth:Math.max(10.4,h+.5),peakHeight:Math.max(12.2,(h+.5)*1.18),elevOffset:-4.8,floating:!0,rotY:-this.terrain.getValleySlopeX(y-C*.5)*.72,lipLift:1.7});const w=this.chunkTimeline[t.index+1],P=i+4;this._addStagePortal(this.terrain.getValleyCenterX(P),P,"downhill"),this.stagePortals.push({z:P,stageNum:n+1,zone:"downhill",downhillTheme:w?w.downhillTheme:"TIMBERLINE GLADES",passed:!1})}_addRail(t){const{type:e="steel",shape:i="straight",colorVariant:n="gold",x:r,z:a,length:o=24,height:l=1.25,rotY:c=0,curveDir:u=1}=t,d={straight:{label:e==="log"?"TIMBER LOG":"RAIL GRIND",mult:1,width:e==="log"?.56:.34,latCapture:1.4},box:{label:"FUNBOX",mult:.95,width:1.5,latCapture:1.75},rainbow:{label:"RAINBOW RAIL",mult:1.4,width:.36,latCapture:1.45},dfd:{label:"DOWN-FLAT-DOWN",mult:1.5,width:.34,latCapture:1.45},battleship:{label:"BATTLESHIP",mult:1.35,width:.88,latCapture:1.55},c_rail:{label:e==="log"?"CURVED LOG":"C-RAIL",mult:1.45,width:e==="log"?.56:.36,latCapture:1.5},s_rail:{label:"S-RAIL",mult:1.65,width:.36,latCapture:1.55},double_barrel:{label:"DOUBLE BARREL",mult:1.3,width:.84,latCapture:1.55}},h={...d[i]||d.straight};e==="log"&&(h.latCapture=Math.max(h.latCapture,1.95));const f=Math.cos(c),m=Math.sin(c),_=i==="straight"||i==="box"||i==="double_barrel"?10:i==="dfd"||i==="battleship"?24:22,g=this.terrain.getHeight(r,a),p=r-m*o,M=a-f*o,S=this.terrain.getHeight(p,M),v=r-m*(o*.5),A=a-f*(o*.5),b=this.terrain.getHeight(v,A),T=(g+S)*.5,C=Math.max(0,b-T),y=[];let x=1/0,w=-1/0,P=1/0,I=-1/0;for(let ut=0;ut<=_;ut++){const ht=ut/_,at=ht*o;let Mt=0;i==="c_rail"?Mt=u*Math.sin(ht*Math.PI)*(o*.17+1.4):i==="s_rail"&&(Mt=u*Math.sin(ht*Math.PI*2)*(o*.1+1.1));const _t=r+Mt*f-at*m,Et=a-Mt*m-at*f,N=g+(S-g)*ht+C,j=this.terrain.getHeight(_t,Et);let G=l;if(i==="rainbow"){const st=Math.min(3.8,2.2+o*.045);G=l*.9+Math.sin(ht*Math.PI)*st}else if(i==="dfd"){const st=Math.max(0,g-S),rt=.16*st;let Lt=0;ht<.34?Lt=-(ht/.34)*rt:ht<=.66?Lt=(ht-.5)*st:Lt=(1-ht)/.34*rt,G=l+.65+Lt}else if(i==="battleship"){const st=Math.min(3.5,Math.max(2.2,Math.abs(S-g)*.35+.8));let rt=0;ht<.28?rt=ht/.28*st:ht<=.72?rt=st:rt=(1-ht)/.28*st,G=l*.85+rt}else i==="box"&&(G=Math.max(.75,l*.72));const $=Math.max(N+G,j+.62);y.push(new D(_t,$,Et)),_t<x&&(x=_t),_t>w&&(w=_t),Et<P&&(P=Et),Et>I&&(I=Et)}const U=new te,B=new je(y),z=Math.max(14,_*2),Y=e==="log"?this.logBarkMat:n==="cyan"?this.steelRailCyanMat:n==="magenta"?this.steelRailMagentaMat:n==="mint"?this.steelRailMintMat:this.steelRailMat;if(e==="log"){const ht=y.map(j=>new D(j.x,j.y-.52,j.z)),at=new je(ht),Mt=new it(new Qe(at,z,.52,8,!1),this.logBarkMat);Mt.castShadow=!0,Mt.receiveShadow=!0,U.add(Mt);const _t=y.map(j=>new D(j.x,j.y-.05,j.z)),Et=new je(_t),N=new it(new Qe(Et,z,.16,5,!1),this.steelRailMat);U.add(N)}else if(i==="box"||i==="battleship"){const ut=h.width*.5,ht=i==="battleship"?.55:.48,at=[],Mt=[],_t=[];for(let j=0;j<y.length;j++){const G=y[j],$=y[Math.max(0,j-1)],st=y[Math.min(y.length-1,j+1)],rt=st.x-$.x,Lt=st.z-$.z,Jt=Math.hypot(rt,Lt)||1,he=-Lt/Jt,Xt=rt/Jt,_e=j/Math.max(1,y.length-1)*(o/4);if(at.push(G.x-he*ut,G.y,G.z-Xt*ut),at.push(G.x+he*ut,G.y,G.z+Xt*ut),at.push(G.x-he*ut,G.y-ht,G.z-Xt*ut),at.push(G.x+he*ut,G.y-ht,G.z+Xt*ut),Mt.push(0,_e,1,_e,0,_e,1,_e),j>0){const fe=(j-1)*4,Pe=j*4;_t.push(fe,fe+1,Pe,fe+1,Pe+1,Pe),_t.push(fe+2,fe,Pe+2,fe,Pe,Pe+2),_t.push(fe+1,fe+3,Pe+1,fe+3,Pe+3,Pe+1)}}const Et=new ae;Et.setAttribute("position",new Zt(at,3)),Et.setAttribute("uv",new Zt(Mt,2)),Et.setIndex(_t),Et.computeVertexNormals();const N=new it(Et,this.boxDeckMat);N.castShadow=!0,N.receiveShadow=!0,U.add(N);for(const j of[-1,1]){const G=y.map((st,rt)=>{const Lt=y[Math.max(0,rt-1)],Jt=y[Math.min(y.length-1,rt+1)],he=Jt.x-Lt.x,Xt=Jt.z-Lt.z,_e=Math.hypot(he,Xt)||1,fe=-Xt/_e,Pe=he/_e;return new D(st.x+fe*j*ut,st.y-.05,st.z+Pe*j*ut)}),$=new je(G);U.add(new it(new Qe($,z,.09,6,!1),Y))}}else if(i==="double_barrel")for(const ht of[-1,1]){const at=y.map((Et,N)=>{const j=y[Math.max(0,N-1)],G=y[Math.min(y.length-1,N+1)],$=G.x-j.x,st=G.z-j.z,rt=Math.hypot($,st)||1,Lt=-st/rt,Jt=$/rt;return new D(Et.x+Lt*ht*.34,Et.y-.14,Et.z+Jt*ht*.34)}),Mt=new je(at),_t=new it(new Qe(Mt,z,.14,7,!1),Y);_t.castShadow=!0,U.add(_t)}else{const ht=y.map(N=>new D(N.x,N.y-.16,N.z)),at=new je(ht),Mt=new it(new Qe(at,z,.16,7,!1),Y);Mt.castShadow=!0,U.add(Mt);const _t=y.map(N=>new D(N.x,N.y-.02,N.z)),Et=new je(_t);U.add(new it(new Qe(Et,z,.06,5,!1),this.deckMat))}if(e!=="log"){const ut=Math.max(3,Math.floor(o/7));for(let ht=0;ht<=ut;ht++){const at=Math.round(ht/ut*(y.length-1)),Mt=y[at],_t=this.terrain.getHeight(Mt.x,Mt.z)-.7,Et=Mt.y-(i==="box"||i==="battleship"?.35:.18),N=Math.max(.5,Et-_t),j=new it(new pi(.08,.11,N,6),this.steelPostMat);j.position.set(Mt.x,_t+N*.5,Mt.z),U.add(j)}}const H=y[0],et=y[Math.min(1,y.length-1)],ct=et.x-H.x,K=et.z-H.z,St=Math.hypot(ct,K)||1,It=ct/St,q=K/St,tt=Math.atan2(-It,-q),ft=e==="log",lt=ft?9:4.4,Pt=H.x-It*(lt*.48),Ut=H.z-q*(lt*.48),Ot=this.terrain.getHeight(Pt,Ut),ne=H.y-.03,Wt=i==="box"||i==="battleship"?h.width+.5:ft?3.8:1.8,ue=Math.max(ft?.85:.42,(ne-Ot)*.72),k=new it(new Vt(Wt,ue,lt),this.kickerMat);if(k.position.set(Pt,(Ot+ne)*.5-(ft?.18:.25),Ut),k.rotation.order="YXZ",k.rotation.y=tt,k.rotation.x=Math.atan2(Math.max(ft?.65:.28,ne-Ot),lt),k.castShadow=ft,k.receiveShadow=!0,U.add(k),ft){const ut=new it(new Vt(Wt+.12,.22,.55),this.kickerLipMat);ut.position.set(H.x,H.y-.06,H.z),ut.rotation.y=tt,U.add(ut);const ht=-q,at=It;for(const Mt of[-1,1]){const _t=H.x+ht*Mt*(Wt*.54),Et=H.z+at*Mt*(Wt*.54),N=this.terrain.getHeight(_t,Et),j=new it(new pi(.11,.13,2.5,6),this.steelRailMat);j.position.set(_t,N+1.15,Et),U.add(j);const G=new it(new Vt(.65,.42,.08),this.kickerLipMat);G.position.set(_t-ht*Mt*.3,N+2.15,Et-at*Mt*.3),G.rotation.y=tt,U.add(G)}}this.scene.add(U);const ye=[];for(let ut=0;ut<y.length-1;ut++){const ht=y[ut],at=y[ut+1],Mt=new D().subVectors(at,ht),_t=Mt.length()||1,Et=Mt.clone().divideScalar(_t),N=Math.atan2(-Et.x,-Et.z),j=new D(Math.cos(N),0,-Math.sin(N)),G=new D().crossVectors(j,Et).normalize();G.y<0&&G.negate(),ye.push({a:ht,b:at,tangent:Et,normal:G,rotY:N})}const Gt=ye[0],Ht=ye[ye.length-1],Dt=Math.hypot(Gt.tangent.x,Gt.tangent.z)||1,ee=Gt.tangent.x/Dt,Ct=Gt.tangent.z/Dt,L=Math.hypot(Ht.tangent.x,Ht.tangent.z)||1,E=Ht.tangent.x/L,V=Ht.tangent.z/L,J=y[0],Q=y[y.length-1],Z=48,bt=18,pt=Math.min(x,Q.x+E*Z,J.x-ee*bt)-13,vt=Math.max(w,Q.x+E*Z,J.x-ee*bt)+13,qt=Math.min(P,Q.z+V*Z,J.z-Ct*bt)-13,nt=Math.max(I,Q.z+V*Z,J.z-Ct*bt)+13,xt={type:e,shape:i,label:h.label,pointsMult:h.mult,latCapture:h.latCapture,x:r,z:a,minX:x-2.5,maxX:w+2.5,endZ:P,maxZ:I,clearMinX:pt,clearMaxX:vt,clearMinZ:qt,clearMaxZ:nt,entryPt:J,entryDirX:ee,entryDirZ:Ct,entryRunwayLen:bt,exitPt:Q,exitDirX:E,exitDirZ:V,exitRunwayLen:Z,length:o,rotY:c,cosY:f,sinY:m,points:y,segData:ye,curve:B,mesh:U};return this.rails.push(xt),xt}queryRailContact(t,e=null){let i=null,n=1/0;for(let r=0;r<this.rails.length;r++){const a=this.rails[r];if(t.z>a.maxZ+2.5||t.z<a.endZ-2.5||t.x<a.minX||t.x>a.maxX||(t.x-a.exitPt.x)*a.exitDirX+(t.z-a.exitPt.z)*a.exitDirZ>=-.05||(t.x-a.entryPt.x)*a.entryDirX+(t.z-a.entryPt.z)*a.entryDirZ<(a.type==="log"?-1.2:-.45))continue;const c=e===a?a.latCapture+.5:a.latCapture,u=c*c;a.segData.length-1;const d=Math.max(1,a.segData.length);for(let h=0;h<a.segData.length;h++){const f=a.segData[h],m=f.b.x-f.a.x,_=f.b.z-f.a.z,g=m*m+_*_;if(g<1e-6)continue;let p=((t.x-f.a.x)*m+(t.z-f.a.z)*_)/g;p<0?p=0:p>1&&(p=1);const M=f.a.x+m*p,S=f.a.z+_*p,v=t.x-M,A=t.z-S,b=v*v+A*A;if(b>u)continue;const T=f.a.y+(f.b.y-f.a.y)*p,C=t.y-T;C>1.6||C<-.78||b<n&&(n=b,i={rail:a,type:a.type,shape:a.shape,label:a.label,pointsMult:a.pointsMult,progress:Math.max(0,Math.min(1,(h+p)/d)),railTopY:T,centerX:M,centerZ:S,tangent:f.tangent,normal:f.normal,rotY:f.rotY})}}return i}_buildAbyssFloorMesh(t,e,i,n,r,a,o=-1){const c=[],u=[],d=[],h=Math.max(1,t-e),f=h/(r*2);for(let g=0;g<=32;g++){const p=g/32,M=t-p*h,S=this.terrain.getValleyCenterX(M),v=M*i-n;if(c.push(S-r,v,M),c.push(S+r,v,M),u.push(0,p*f),u.push(1,p*f),g>0){const A=(g-1)*2,b=A+1,T=A+2,C=A+3;d.push(A,b,T,b,C,T)}}const m=new ae;m.setAttribute("position",new Zt(c,3)),m.setAttribute("uv",new Zt(u,2)),m.setIndex(d),m.computeVertexNormals();const _=new it(m,a);return o>=0&&(_.userData.abyssThemeIdx=o),_}_addAbyssBackdrop(t,e,i,n){const r=new te,a=t-e,o=this.graphicsMode==="enhanced";if(i===0){const l=this._buildAbyssFloorMesh(t+10,e-10,n,48,88,o?this.cloudShaderMat:this.cloudMat,0);l.visible=o,r.add(l);for(let c=0;c<24;c++){const u=Math.sin(this.runSeed+c*37.1)*43758.5453,d=u-Math.floor(u),h=Math.sin(this.runSeed+c*91.3)*43758.5453,f=h-Math.floor(h),m=t-c/24*a,_=this.terrain.getValleyCenterX(m)+(d-.5)*115,g=m*n-34-f*16,p=new it(this.cloudGeo,this.cloudMat);p.position.set(_,g,m),p.scale.set(16+d*18,5+f*4.5,14+f*16),r.add(p)}}else if(i===1){r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.neonShaderMat:this.neonVoidMat,1));for(let l=0;l<16;l++){const c=Math.sin(this.runSeed+l*53.7)*43758.5453,u=c-Math.floor(c),d=t-l/16*a,h=l%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+h*(32+u*28),m=d*n-38-u*10,_=new it(this.spireGeo,this.crystalMat);_.position.set(f,m,d),_.scale.set(2.4,2.8,2.4),_.rotation.set(u*.3,u*3,h*.2),r.add(_)}}else if(i===2){r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.lavaShaderMat:this.lavaMat,2));for(let l=0;l<14;l++){const c=Math.sin(this.runSeed+l*73.1)*43758.5453,u=c-Math.floor(c),d=t-l/14*a,h=l%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+h*(32+u*26),m=d*n-40,_=new it(this.spireGeo,this.rockMat);_.position.set(f,m,d),_.scale.set(3.2,3,3.2),r.add(_)}}else if(i>=4){const l=this._chasmShaderMats[i]||this.auroraShaderMat,c=this._chasmClassicMats[i]||this.auroraVoidMat;r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,84,o?l:c,i));const u=i===4||i===7?20:16;for(let d=0;d<u;d++){const h=Math.sin(this.runSeed+d*59.3+i*17.7)*43758.5453,f=h-Math.floor(h),m=Math.sin(this.runSeed+d*97.1+i*29.3)*43758.5453,_=m-Math.floor(m),g=t-d/u*a,p=d%2===0?1:-1,M=this.terrain.getValleyCenterX(g)+p*(30+f*34),S=g*n-36-_*12;if(i===4||i===7){const v=new it(this.cloudGeo,this.cloudMat);v.position.set(M,S,g),v.scale.set(16+f*18,4.5+_*4.5,14+_*16),r.add(v)}else if(i===5){const v=new it(this.spireGeo,d%2===0?this.crystalMat:this.iceCrystalMat);v.position.set(M,S,g),v.scale.set(2.5,3.3,2.5),v.rotation.set(f*.28,f*3.1,p*.18),r.add(v)}else if(i===6){const v=new it(this.spireGeo,this.rockMat);v.position.set(M,S-3,g),v.scale.set(3,3.6,3),v.rotation.y=_*Math.PI,r.add(v)}else{const v=new it(this.spireGeo,d%2===0?this.steelRailCyanMat:this.steelRailMagentaMat);v.position.set(M,S+4+_*10,g),v.scale.set(1.6,2.4,1.6),v.rotation.set(f*1.4,_*3.1,f*1.2),r.add(v)}}}else{r.add(this._buildAbyssFloorMesh(t+10,e-10,n,48,78,o?this.auroraShaderMat:this.auroraVoidMat,3));for(let l=0;l<18;l++){const c=Math.sin(this.runSeed+l*61.9)*43758.5453,u=c-Math.floor(c),d=t-l/18*a,h=l%2===0?1:-1,f=this.terrain.getValleyCenterX(d)+h*(32+u*28),m=d*n-38-u*10,_=new it(this.spireGeo,this.iceCrystalMat);_.position.set(f,m,d),_.scale.set(2.3,3.1,2.3),_.rotation.set(u*.25,u*3.1,h*.18),r.add(_)}}this.scene.add(r),this.decorations.push({z:e,mesh:r})}_addStagePortal(t,e,i){const n=this.terrain.getHeight(t,e),r=new te,a=16,o=13.5,l=i==="surf"?this.surfEdgeMat:this.kickerLipMat,c=new Vt(.95,o+6,.95);for(const d of[-1,1]){const h=new it(c,this.deckFrameMat);h.position.set(t+d*a,n+o*.5-2,e),r.add(h);const f=new it(new Vt(.35,o,1.05),l);f.position.set(t+d*(a-.35),n+o*.5,e),r.add(f)}const u=new it(new Vt(a*2+1.2,1.1,1.1),l);u.position.set(t,n+o,e),r.add(u),this.scene.add(r),this.decorations.push({z:e,mesh:r})}_addSlalomGate(t,e,i,n=6.2,r=!0){const a=new te,o=r?i?this.kickerLipMat:this.surfEdgeMat:this.steelRailMat,l=[];for(const c of[-1,1]){const u=t+c*n,d=this.terrain.getHeight(u,e),h=new it(new pi(.12,.12,4.4,6),o);h.position.set(u,d+2,e),a.add(h),l.push(h);const f=new it(new Vt(1.25,.82,.09),o);f.position.set(u-c*.62,d+3.6,e),a.add(f),l.push(f)}this.scene.add(a),this.decorations.push({z:e,mesh:a}),r&&this.slalomGates.push({x:t,z:e,halfWidth:n,passed:!1,missed:!1,meshes:l})}_addTrailRibbon(t){if(!t||t.length<2)return;const e=[],i=[],n=3.2;let r=0;for(let l=0;l<t.length-1;l++){const c=t[l],u=t[l+1],d=6;for(let h=0;h<=d;h++){if(l>0&&h===0)continue;const f=h/d,m=c.x+(u.x-c.x)*f,_=c.z+(u.z-c.z)*f,g=this.terrain.getHeight(m-n,_)+.14,p=this.terrain.getHeight(m+n,_)+.14;e.push(m-n,g,_),e.push(m+n,p,_),r>=2&&i.push(r-2,r-1,r,r-1,r+1,r),r+=2}}const a=new ae;a.setAttribute("position",new Zt(e,3)),a.setIndex(i);const o=new it(a,this.trailRibbonMat);this.scene.add(o),this.decorations.push({z:t[t.length-1].z,mesh:o})}_addForestSideRailPath(t,e,i,n,r){const a=n.length||22,l=e-42,c=l-a,u=c-52,d=this._sampleTrailX(t,e),h=this._sampleTrailX(t,(l+c)*.5),f=this._sampleTrailX(t,u),m=i*(16+Math.min(4,Math.max(0,(30-a)*.15))),_=h+m,p=-this.terrain.getValleySlopeX(l-a*.5)*.72;this._addRail({...n,x:_,z:l,rotY:p});const M=_-Math.sin(p)*a,S=[{x:d,z:e,halfWidth:6.5},{x:d+m*.55,z:e-20,halfWidth:6.8},{x:_,z:l,halfWidth:7.4},{x:(_+M)*.5,z:(l+c)*.5,halfWidth:7.4},{x:M,z:c,halfWidth:8.4},{x:M-m*.35,z:c-24,halfWidth:8.2},{x:f,z:u,halfWidth:6.8}];this._addTrailRibbon(S),r.push(S);const v=d+m*.42,A=e-12;this._addSlalomGate(v,A,i>0,5.2,!1)}_sampleTrailX(t,e){if(!t||t.length===0)return this.terrain.getValleyCenterX(e);if(e>=t[0].z)return t[0].x;for(let i=0;i<t.length-1;i++){const n=t[i],r=t[i+1];if(e<=n.z&&e>=r.z){const a=(n.z-e)/Math.max(.01,n.z-r.z);return n.x+(r.x-n.x)*a}}return t[t.length-1].x}_scatterTerrainStage(t,e,i,n){const{mode:r,stageIdx:a,diff:o=0}=n,l=r==="dense_timber"||r==="chute_slalom"?Math.max(6.2,11-o*4.2):Math.max(7.8,12.2-o*3.6),c=r==="dense_timber"?Math.min(14,Math.round(6+o*7.5)):r==="chute_slalom"?Math.min(13,Math.round(6+o*6.5)):r==="boulder_field"?Math.min(10,Math.round(5+o*5)):Math.round(5+o*3);for(let u=t;u>e;u-=l){const d=this.terrain.getValleyCenterX(u);for(let h=0;h<c;h++){const f=Math.sin(this.runSeed+u*17.31+h*83.7)*43758.5453,m=f-Math.floor(f),_=Math.sin(this.runSeed+u*31.19+h*127.3)*43758.5453,g=_-Math.floor(_);let p=(m-.5)*(re.CANYON_HALF_WIDTH*1.9);r==="powder_bowl"&&(p=(m>.5?1:-1)*(Math.max(15,25-o*8)+g*(re.CANYON_HALF_WIDTH-16)));const M=d+p,S=u+(g-.5)*6.5;let v=!1;const b=Math.max(5.6,(r==="chute_slalom"?7.8:r==="dense_timber"?9.4:9.6)-o*2.8);for(const x of i){if(S>x[0].z+8||S<x[x.length-1].z-10)continue;const w=this._sampleTrailX(x,S);if(Math.abs(M-w)<b){v=!0;break}}if(v||this._isNearAnyRamp(M,S,10))continue;const T=this.terrain.getHeight(M,S);if(g<(r==="boulder_field"?.68:r==="dense_timber"?.14:.24)){const x=r==="boulder_field"?1.8+m*2.8:1.4+m*1.9,w=new it(this.rockGeo,this.rockMat);w.position.set(M,T+x*.45,S),w.scale.set(x*1.25,x*.95,x),w.rotation.set(m*3,g*6,m*2),w.castShadow=!0,w.receiveShadow=!0,this.scene.add(w),this.graphicsMode==="enhanced"&&this._addContactShadow(M,T,S,x*1.45),this.obstacles.push({type:"rock",x:M,y:T,z:S,radius:x*.88,height:x*1.15,mesh:w})}else{const x=.95+m*.85,w=this._createPineTree(x,M,S);w.position.set(M,T-1.15,S),this.scene.add(w),this.obstacles.push({type:"tree",x:M,y:T,z:S,radius:.95,height:7.5*x,mesh:w})}}}}_nextPatternName(t){if(t===0)return"opening_drop";if(this.patternBag.length===0){this.patternBag=[...this.map.patterns];for(let e=this.patternBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this.patternBag[e],this.patternBag[i]]=[this.patternBag[i],this.patternBag[e]]}}return this.patternBag.pop()}_spawnNextSetpiece(){const t=this.patternIndex++,e=this.nextSpawnZ,i=this.terrain.getValleyCenterX(e),n=l=>{const c=Math.sin(this.runSeed+t*91.7+l*41.3)*43758.5453;return c-Math.floor(c)},r=this._nextPatternName(t),a=n(9)>.5?1:-1;let o=130;if(r==="opening_drop"||r==="wedge_chain"){const l=r==="opening_drop",c=l?78:66+Math.round(n(1)*16),u=l?i+4.8:i+(n(2)-.5)*16;this._addRamp({type:"wedge",x:u,z:e,length:c,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(e-c*.5)*.72,lipLift:.95});const d=l?-1:a,h=e-c-17,f=this.terrain.getValleyCenterX(h)+d*6.5;this._addRing(f,this.terrain.getHeight(f,h)+8.8,h);const m=e-c-33,_=68+Math.round(n(3)*14),g=this.terrain.getValleyCenterX(m-_*.4)+d*12.5;this._addRamp({type:"wedge",x:g,z:m,length:_,halfWidth:10.2,peakHeight:12.1,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(m-_*.5)*.72,lipLift:1.05}),this._scatterForest(e-15,m-_-12),o=c+33+_+30}else if(r==="halfpipe_corridor"){const l=76+Math.round(n(1)*16),c=this.terrain.getValleyCenterX(e-l*.5),u=-this.terrain.getValleySlopeX(e-l*.5)*.72;this._addRamp({type:"right_ramp",x:c-21,z:e,length:l,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:u,lipLift:1.05}),this._addRamp({type:"left_ramp",x:c+21,z:e-8,length:l,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:u,lipLift:1.05});const d=e-26,h=this.terrain.getValleyCenterX(d);this._addRamp({type:"kicker",x:h,z:d,length:20,halfWidth:6,peakHeight:5.4,elevOffset:-.3,rotY:u,lipLift:0});const f=d-32,m=this.terrain.getValleyCenterX(f);this._addRing(m,this.terrain.getHeight(m,f)+9.4,f),this._scatterForest(e+5,e-l-22),o=l+38}else if(r==="slalom_weave"){let l=e,c=a;const u=this.map.id==="aurora"||this.map.id==="cyber"?4:3;for(let d=0;d<u;d++){const h=54+Math.round(n(d+2)*12),f=this.terrain.getValleyCenterX(l-h*.5),m=-this.terrain.getValleySlopeX(l-h*.5)*.7,_=f+c*(11.5+n(d+6)*3.5);if(this._addRamp({type:c>0?"left_ramp":"right_ramp",x:_,z:l,length:h,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:m+c*.06,lipLift:.95}),d<u-1){const g=l-h-14,p=this.terrain.getValleyCenterX(g);this._addRing(p,this.terrain.getHeight(p,g)+8.4,g)}l-=h+28,c*=-1}this._scatterForest(e+5,l-10),o=e-l+22}else if(r==="step_down_surf"){let l=e,c=a;const u=[3.6,1.4,-.4];for(let d=0;d<3;d++){const h=52+d*8,f=this.terrain.getValleyCenterX(l-h*.5),m=-this.terrain.getValleySlopeX(l-h*.5)*.72,_=d===2?"wedge":c>0?"left_ramp":"right_ramp",g=d===2?f:f+c*12;this._addRamp({type:_,x:g,z:l,length:h,halfWidth:10.2,peakHeight:12,elevOffset:u[d],rotY:m,lipLift:d===2?1.2:.75});const p=l-h-13,M=this.terrain.getValleyCenterX(p)-c*4;this._addRing(M,this.terrain.getHeight(M,p)+9.2+u[d]*.5,p),l-=h+26,c*=-1}this._scatterForest(e+5,l-10),o=e-l+20}else if(r==="sky_bridge"){const c=this.terrain.getValleyCenterX(e-23),u=-this.terrain.getValleySlopeX(e-46*.5)*.72;this._addRamp({type:"kicker",x:c,z:e,length:20,halfWidth:6.5,peakHeight:5.8,elevOffset:-.2,rotY:u,lipLift:0});const d=e-34,h=86,f=this.terrain.getValleyCenterX(d-h*.5),m=-this.terrain.getValleySlopeX(d-h*.5)*.72;this._addRamp({type:"wedge",x:f,z:d,length:h,halfWidth:9.6,peakHeight:11.4,elevOffset:3.4,rotY:m,lipLift:1.2});for(const p of[.35,.85]){const M=d-h*p,S=this.terrain.getValleyCenterX(M);this._addRing(S,this.terrain.getHeight(S,M)+14.5,M)}const _=d-32,g=this.terrain.getValleyCenterX(_)+a*22;this._addRamp({type:"kicker",x:g,z:_,length:19,halfWidth:6,peakHeight:5.5,elevOffset:-.3,rotY:m,lipLift:0}),this._scatterForest(e+5,d-h-18),o=34+h+36}else if(r==="ring_tunnel"){const c=a,u=this.terrain.getValleyCenterX(e-96*.5),d=-this.terrain.getValleySlopeX(e-96*.5)*.72;this._addRamp({type:c>0?"left_ramp":"right_ramp",x:u+c*12,z:e,length:96,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:d,lipLift:1.15});for(const h of[.22,.52,.82]){const f=96*h,m=e-f*Math.cos(d),_=u+c*12-c*4.5-f*Math.sin(d);this._addRing(_,this.terrain.getHeight(_,m)+7.2,m)}this._scatterForest(e+5,e-96-18),o=130}else if(r==="curved_spiral_surf"){const l=a;let c=this.terrain.getValleyCenterX(e)+l*14,u=e,d=-this.terrain.getValleySlopeX(u)*.7;const h=46;for(let f=0;f<3;f++){if(this._addRamp({type:l>0?"left_ramp":"right_ramp",x:c,z:u,length:h,halfWidth:11.2,peakHeight:13.4,elevOffset:-.4,rotY:d,lipLift:f===2?1.25:0}),f===1){const m=u-h*.5,_=c-l*4.8;this._addRing(_,this.terrain.getHeight(_,m)+8.5,m)}c-=Math.sin(d)*(h-2),u-=Math.cos(d)*(h-2),d-=l*.16}this._scatterForest(e+5,u-16),o=e-u+32}else if(r==="bridge_overpass"){const c=this.terrain.getValleyCenterX(e-42),u=-this.terrain.getValleySlopeX(e-84*.5)*.72;this._addRamp({type:"wedge",x:c,z:e-10,length:74,halfWidth:9.2,peakHeight:11,elevOffset:4.4,rotY:u,lipLift:1.2}),this._addRing(c,this.terrain.getHeight(c,e-48)+16.5,e-48),this._addRamp({type:"right_ramp",x:c-22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:u,lipLift:1}),this._addRamp({type:"left_ramp",x:c+22,z:e,length:84,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:u,lipLift:1}),this._addRing(c,this.terrain.getHeight(c,e-78)+7.2,e-78),this._scatterForest(e+5,e-84-18),o=120}else if(r==="gap_transfer_chain"){let l=e,c=a;for(let u=0;u<4;u++){const h=this.terrain.getValleyCenterX(l-23);if(this._addRamp({type:"wedge",x:h+c*14,z:l,length:46,halfWidth:10.4,peakHeight:12.4,elevOffset:-.4,rotY:-this.terrain.getValleySlopeX(l-46*.5)*.72,lipLift:1.1}),u<3){const f=l-46-11,m=this.terrain.getValleyCenterX(f);this._addRing(m,this.terrain.getHeight(m,f)+8.8,f)}l-=68,c*=-1}this._scatterForest(e+5,l-14),o=e-l+22}else if(r==="double_decker_surf"){const c=a,u=this.terrain.getValleyCenterX(e-88*.5),d=-this.terrain.getValleySlopeX(e-88*.5)*.72;this._addRamp({type:c>0?"left_ramp":"right_ramp",x:u+c*14,z:e,length:88,halfWidth:11.4,peakHeight:13.6,elevOffset:-.5,rotY:d,lipLift:1.05}),this._addRamp({type:c>0?"left_ramp":"right_ramp",x:u+c*18,z:e-6,length:76,halfWidth:9,peakHeight:10.6,elevOffset:6.2,rotY:d,lipLift:1.2});for(const h of[.3,.72]){const f=e-88*h,m=u+c*12;this._addRing(m,this.terrain.getHeight(m,f)+14.5,f)}this._scatterForest(e+5,e-88-18),o=122}else if(r==="canyon_mega_kickers"){const l=-this.terrain.getValleySlopeX(e-35)*.72;for(let h=0;h<3;h++){const f=e-h*34,m=this.terrain.getValleyCenterX(f)+(h-1)*14*a;this._addRamp({type:"kicker",x:m,z:f,length:21,halfWidth:6.4,peakHeight:6,elevOffset:-.3,rotY:l,lipLift:0});const _=f-24,g=this.terrain.getValleyCenterX(_)+(h-1)*13*a;this._addRing(g,this.terrain.getHeight(g,_)+10.6,_)}const c=e-102,u=72,d=this.terrain.getValleyCenterX(c-u*.5);this._addRamp({type:"wedge",x:d,z:c,length:u,halfWidth:10.8,peakHeight:12.8,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(c-u*.5)*.72,lipLift:1.1}),this._scatterForest(e+5,c-u-15),o=102+u+34}else{const l=e,c=this.terrain.getValleyCenterX(l),u=-this.terrain.getValleySlopeX(l-20)*.72;this._addRamp({type:"kicker",x:c-15,z:l,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:u,lipLift:0}),this._addRamp({type:"kicker",x:c+15,z:l-10,length:19,halfWidth:5.8,peakHeight:5.3,elevOffset:-.3,rotY:u,lipLift:0});const d=l-46,h=90,f=this.terrain.getValleyCenterX(d-h*.5);this._addRamp({type:"wedge",x:f,z:d,length:h,halfWidth:10.6,peakHeight:12.6,elevOffset:-.5,rotY:-this.terrain.getValleySlopeX(d-h*.5)*.72,lipLift:1.25});const m=d-h-20,_=this.terrain.getValleyCenterX(m);this._addRing(_,this.terrain.getHeight(_,m)+9.8,m),this._scatterForest(e+5,m-15),o=46+h+42}this.nextSpawnZ-=o}_addRing(t,e,i){const n=new it(this.ringGeo,this.ringMat);n.position.set(t,e,i),this.scene.add(n),this.rings.push({x:t,y:e,z:i,radius:5.4,collected:!1,mesh:n})}_addRamp(t){const{type:e,x:i,z:n,length:r,halfWidth:a,peakHeight:o,elevOffset:l=-.5,rotY:c=0,lipLift:u=1,floating:d=!1}=t,h=i-Math.sin(c)*r,f=n-Math.cos(c)*r,m=this.map.slopeGrade??re.SLOPE_GRADE,_=d?n*m+l:this.terrain.getHeight(i,n)+l,p=((d?f*m+l:this.terrain.getHeight(h,f)+l)-_)/r,M={type:e,x:i,y:_,z:n,endZ:Math.min(n,f),length:r,halfWidth:a,peakHeight:o,rotY:c,cosY:Math.cos(c),sinY:Math.sin(c),slopePerM:p,lipLift:u,floating:d,minLx:e==="right_ramp"?0:-a,maxLx:e==="left_ramp"?0:a,mesh:null};return M.mesh=this._buildRampMesh(M),this.scene.add(M.mesh),this.ramps.push(M),M}_evalRampSurfaceY(t,e,i){const n=Math.max(0,Math.min(1,i/t.length)),r=t.y+i*t.slopePerM;if(t.type==="kicker")return r+t.peakHeight*Math.pow(n,1.65);let a=0;if(n>.82&&t.lipLift>0){const c=(n-.82)/.18;a=t.lipLift*c*c}const o=Math.min(1,Math.abs(e)/t.halfWidth),l=t.peakHeight*(1-o);return r+l+a}_buildRampMesh(t){const e=new te,i=20,n=t.type==="kicker",r=(l,c,u)=>{const d=n?4:3,h=[],f=[],m=[];for(let M=0;M<=i;M++){const S=M/i*t.length;for(let v=0;v<=d;v++){const A=l+v/d*(c-l),b=this._evalRampSurfaceY(t,A,S),T=t.x+A*t.cosY-S*t.sinY,C=t.z-A*t.sinY-S*t.cosY;h.push(T,b,C),f.push(v/d,S/16)}}const _=d+1;for(let M=0;M<i;M++)for(let S=0;S<d;S++){const v=M*_+S,A=v+1,b=(M+1)*_+S,T=b+1;m.push(v,A,b,A,T,b)}const g=new ae;g.setAttribute("position",new Zt(h,3)),g.setAttribute("uv",new Zt(f,2)),g.setIndex(m),g.computeVertexNormals();const p=new it(g,u);return p.castShadow=!0,p.receiveShadow=!0,p},a=(l,c)=>{const u=[],d=[];for(let f=0;f<=i;f++){const m=f/i*t.length,_=this._evalRampSurfaceY(t,l,m),g=_-c,p=t.x+l*t.cosY-m*t.sinY,M=t.z-l*t.sinY-m*t.cosY;u.push(p,_,M),u.push(p,g,M)}for(let f=0;f<i;f++){const m=f*2,_=m+1,g=m+2,p=m+3;d.push(m,_,g,_,p,g)}const h=new ae;return h.setAttribute("position",new Zt(u,3)),h.setIndex(d),h.computeVertexNormals(),new it(h,n?this.kickerMat:this.surfBaseMat)},o=l=>{const c=t.type==="wedge"?[-t.halfWidth,0,t.halfWidth]:t.type==="right_ramp"?[0,t.halfWidth]:[-t.halfWidth,0],u=[],d=[],h=t.y+l*t.slopePerM-(t.floating?1.4:4);for(let m=0;m<c.length;m++){const _=c[m],g=this._evalRampSurfaceY(t,_,l),p=t.x+_*t.cosY-l*t.sinY,M=t.z-_*t.sinY-l*t.cosY;u.push(p,g,M),u.push(p,h,M)}for(let m=0;m<c.length-1;m++){const _=m*2,g=_+1,p=_+2,M=_+3;d.push(_,g,p,g,M,p)}const f=new ae;return f.setAttribute("position",new Zt(u,3)),f.setIndex(d),f.computeVertexNormals(),new it(f,t.floating?this.floatingHullMat:this.surfBaseMat)};if(n){e.add(r(-t.halfWidth,t.halfWidth,this.kickerMat)),e.add(a(-t.halfWidth,9)),e.add(a(t.halfWidth,9));const l=t.length,c=this._evalRampSurfaceY(t,0,l),u=t.x-l*t.sinY,d=t.z-l*t.cosY,h=new it(new Vt(t.halfWidth*2,.35,.9),this.kickerLipMat);h.position.set(u,c-.1,d),h.rotation.y=t.rotY,e.add(h);for(const f of[-1,1]){const m=t.x+f*(t.halfWidth+.3)*t.cosY-l*t.sinY,_=t.z-f*(t.halfWidth+.3)*t.sinY-l*t.cosY,g=new it(new pi(.08,.08,3.2,6),this.kickerLipMat);g.position.set(m,c+1.4,_),e.add(g)}}else{const l=t.floating?1.5:6;if((t.type==="wedge"||t.type==="right_ramp")&&(e.add(r(0,t.halfWidth,this.surfIceMat)),e.add(a(t.halfWidth,l))),(t.type==="wedge"||t.type==="left_ramp")&&(e.add(r(-t.halfWidth,0,this.surfIceMat)),e.add(a(-t.halfWidth,l))),t.type!=="wedge"&&e.add(a(0,t.floating?t.peakHeight+1.4:t.peakHeight+6)),e.add(o(0)),e.add(o(t.length)),t.floating){const h=[];for(let m=0;m<=i;m++){const _=m/i*t.length,g=t.y+_*t.slopePerM-1.3,p=t.x-_*t.sinY,M=t.z-_*t.cosY;h.push(new D(p,g,M))}const f=new it(new Qe(new je(h),16,.24,6,!1),this.surfEdgeMat);e.add(f)}const c=[];for(let h=0;h<=i;h++){const f=h/i*t.length,m=this._evalRampSurfaceY(t,0,f)+.08,_=t.x-f*t.sinY,g=t.z-f*t.cosY;c.push(new D(_,m,g))}const u=new je(c),d=new it(new Qe(u,22,.2,6,!1),this.surfEdgeMat);e.add(d)}return e}queryRampContact(t,e=.9){let i=null,n=1/0;for(let r=0;r<this.ramps.length;r++){const a=this.ramps[r];if(t.z>a.z+6||t.z<a.endZ-6)continue;const o=t.x-a.x,l=t.z-a.z,c=o*a.cosY-l*a.sinY,u=-(o*a.sinY+l*a.cosY);if(u<-.5||u>(a.type==="kicker"?a.length:a.length+.4)||c<a.minLx-.5||c>a.maxLx+.5)continue;const d=Math.max(0,Math.min(a.length,u)),h=Math.max(a.minLx,Math.min(a.maxLx,c)),f=this._evalRampSurfaceY(a,h,d),m=.25;let _=h,g=h;a.type==="wedge"?h>=0?(_=Math.max(0,h-m),g=Math.min(a.maxLx,h+m)):(_=Math.max(a.minLx,h-m),g=Math.min(0,h+m)):(_=Math.max(a.minLx,h-m),g=Math.min(a.maxLx,h+m));const p=Math.max(.01,g-_),M=(this._evalRampSurfaceY(a,g,d)-this._evalRampSurfaceY(a,_,d))/p,S=Math.max(0,d-m),v=Math.min(a.length,d+m),A=Math.max(.01,v-S),b=(this._evalRampSurfaceY(a,h,v)-this._evalRampSurfaceY(a,h,S))/A,T=a.cosY,C=M,y=-a.sinY,x=-a.sinY,w=b,P=-a.cosY,I=w*y-P*C,U=P*T-x*y,B=x*C-w*T,z=Math.hypot(I,U,B)||1,Y=new D(I/z,U/z,B/z);Y.y<0&&Y.negate();const et=(t.y-f)*Y.y;if(et<=e&&et>=-2.4){const ct=Math.abs(et);if(ct<n){n=ct;let K=0;a.type!=="kicker"&&(a.type==="right_ramp"?K=1:a.type==="left_ramp"?K=-1:K=h>=0?1:-1),i={ramp:a,normal:Y,surfY:f,signedDist:et,penetration:e-et,u:d,lx:h,faceSide:K,isKicker:a.type==="kicker",nearExit:d>a.length*.88}}}}return i}checkRings(t){let e=null;for(const i of this.rings){if(i.collected)continue;if((t.x-i.x)**2+(t.y-i.y)**2+(t.z-i.z)**2<i.radius*i.radius){i.collected=!0,i.mesh.material=this.ringHitMat,e=i;break}}return e}checkObstacleCollision(t,e=.65){for(let i=0;i<this.obstacles.length;i++){const n=this.obstacles[i];if(Math.abs(t.z-n.z)>6||t.y>n.y+n.height)continue;const r=t.x-n.x,a=t.z-n.z,o=n.radius+e;if(r*r+a*a<o*o)return n}return null}_scatterForest(t,e){const i=this.getDifficultyAtZ((t+e)*.5),n=Math.max(9.5,16.5-i*5.5),r=this.map.treeDensity??4,a=Math.min(10,Math.round(Math.max(2,r-1)+i*4.5)),o=this.map.obstacleTheme||"alpine",l=Math.max(9.5,14-i*3.5);for(let c=t;c>e;c-=n){const u=this.terrain.getValleyCenterX(c);for(let d=0;d<a;d++){const h=Math.sin(this.runSeed+c*13.37+d*71.1)*43758.5453,f=h-Math.floor(h),m=Math.sin(this.runSeed+c*29.73+d*113.9)*43758.5453,_=m-Math.floor(m),g=(f-.5)*(re.CANYON_HALF_WIDTH*1.9),p=u+g,M=c+(_-.5)*10;if(M>-65&&Math.abs(g)<26||this._isNearAnyRamp(p,M,l))continue;const S=this.terrain.getHeight(p,M),v=_>.76;if(o==="crystal"&&!v){const A=.9+f*.95,b=new it(this.spireGeo,this.crystalMat);b.position.set(p,S+3.2*A,M),b.scale.set(A,A*1.15,A),b.rotation.y=_*Math.PI,b.castShadow=!0,this.scene.add(b),this.obstacles.push({type:"crystal",x:p,y:S,z:M,radius:1.05*A,height:8.5*A,mesh:b})}else if(o==="arctic"&&_>.55&&!v){const A=.85+f*.8,b=new it(this.spireGeo,this.iceCrystalMat);b.position.set(p,S+3*A,M),b.scale.set(A,A,A),b.rotation.y=_*Math.PI,b.castShadow=!0,this.scene.add(b),this.obstacles.push({type:"crystal",x:p,y:S,z:M,radius:1*A,height:8*A,mesh:b})}else if(v){const A=1.4+f*1.9,b=new it(this.rockGeo,this.rockMat);b.position.set(p,S+A*.45,M),b.scale.set(A*1.2,A*(o==="canyon"?1.4:.85),A),b.rotation.set(f*3,_*6,f*2),b.castShadow=!0,b.receiveShadow=!0,this.scene.add(b),this.graphicsMode==="enhanced"&&this._addContactShadow(p,S,M,A*1.4),this.obstacles.push({type:"rock",x:p,y:S,z:M,radius:A*.9,height:A*(o==="canyon"?1.6:1.1),mesh:b})}else{const A=.85+f*.65,b=this._createPineTree(A,p,M);b.position.set(p,S-1.15,M),this.scene.add(b),this.obstacles.push({type:"tree",x:p,y:S,z:M,radius:.95,height:7.5*A,mesh:b})}}}}_isNearAnyRamp(t,e,i){for(let n=0;n<this.ramps.length;n++){const r=this.ramps[n];if(e>r.z+i+14||e<r.endZ-i-18)continue;const a=t-r.x,o=e-r.z,l=a*r.cosY-o*r.sinY,c=-(a*r.sinY+o*r.cosY);if(c>-i-12&&c<r.length+i+18&&l>r.minLx-i&&l<r.maxLx+i)return!0}for(let n=0;n<this.rails.length;n++){const r=this.rails[n];if(t<r.clearMinX||t>r.clearMaxX||e<r.clearMinZ||e>r.clearMaxZ)continue;const a=t-r.exitPt.x,o=e-r.exitPt.z,l=a*r.exitDirX+o*r.exitDirZ;if(l>=-2&&l<=r.exitRunwayLen){const f=Math.abs(-a*r.exitDirZ+o*r.exitDirX),m=7+l/r.exitRunwayLen*4.5;if(f<=m)return!0}const c=t-r.entryPt.x,u=e-r.entryPt.z,d=-(c*r.entryDirX+u*r.entryDirZ);if(d>=-2&&d<=r.entryRunwayLen&&Math.abs(-c*r.entryDirZ+u*r.entryDirX)<=6.5)return!0;const h=6.2*6.2;for(let f=0;f<r.segData.length;f++){const m=r.segData[f],_=m.b.x-m.a.x,g=m.b.z-m.a.z,p=_*_+g*g||1;let M=((t-m.a.x)*_+(e-m.a.z)*g)/p;M<0?M=0:M>1&&(M=1);const S=t-(m.a.x+_*M),v=e-(m.a.z+g*M);if(S*S+v*v<h)return!0}}return!1}_computeSlopeQuat(t,e){const n=this.terrain.getHeight(t-1.2,e),r=this.terrain.getHeight(t+1.2,e),a=this.terrain.getHeight(t,e-1.2),o=this.terrain.getHeight(t,e+1.2);return this._tmpNormal.set(n-r,1.2*2,a-o).normalize(),this._tmpQuat.setFromUnitVectors(this._upVec,this._tmpNormal)}_addContactShadow(t,e,i,n){const r=new it(this.shadowDiscGeo,this.contactShadowMat);r.position.set(t,e+.08,i),r.quaternion.copy(this._computeSlopeQuat(t,i));const a=n*2;return r.scale.set(a,1,a),r.userData.isContactShadow=!0,r.visible=this.graphicsMode==="enhanced",this.scene.add(r),this.decorations.push({z:i,mesh:r}),r}_createPineTree(t,e=null,i=null){const n=new te,r=this.graphicsMode==="enhanced",a=new it(this.trunkGeo,this.trunkMat);a.position.y=.7,a.castShadow=!0,n.add(a);const o=new it(this.cone0Geo,this.pineMatAlt);o.position.set(.06,2.65,-.05),o.rotation.y=.42,o.castShadow=!0,o.userData.enhancedOnly=!0,o.visible=r,n.add(o);const l=new it(this.cone1Geo,this.pineMat);l.position.y=4,l.castShadow=!0,n.add(l);const c=new it(this.cone2Geo,this.pineMatAlt);c.position.y=6.2,c.rotation.y=.78,c.castShadow=!0,n.add(c);const u=new it(this.cone3Geo,this.pineSnowMat);u.position.y=8.1,u.rotation.y=.25,u.castShadow=!0,n.add(u);const d=new it(this.shadowDiscGeo,this.contactShadowMat);return d.position.y=1.22/Math.max(.25,t),e!==null&&i!==null&&d.quaternion.copy(this._computeSlopeQuat(e,i)),d.scale.set(6,1,6),d.userData.isContactShadow=!0,d.visible=r,n.add(d),n.scale.setScalar(t),n}}class Km{constructor(t,e){this.terrain=t,this.course=e,this.profile=Lr.snowboard,this.pos=new D,this.vel=new D,this.surfaceNormal=new D(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.railYaw=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.grindSide=1,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.onStartDeck=!0,this.strafeSync=0,this.speed=0,this.horizSpeed=0,this.speedGainRate=0,this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason="",this.onEvent=null,this.reset("snowboard")}setProfile(t){this.profile=Lr[t]||Lr.snowboard}reset(t){t&&this.setProfile(t);const e=this.course.getSpawnPoint();this.pos.copy(e),this.vel.set(0,-1.6,-17.5),this.surfaceNormal.set(0,1,0),this.yaw=0,this.carveLean=0,this.tuckAmount=0,this.crouchBounce=0,this.state="GROUND",this.prevState="GROUND",this.surfFaceSide=0,this.surfTime=0,this.airTime=0,this.coyoteTimer=0,this.jumpBuffer=0,this.lastRampId=null,this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0,this.railCooldown=0,this.prevOnKicker=!1,this.kickerCooldown=0,this.onStartDeck=!!this.course.startPlatform,this.strafeSync=0,this.speedGainRate=0,this._resetAirTricks(),this.surfChainCount=0,this.trailStreak=0,this.comboMultiplier=1,this.comboDecayTimer=0,this.score=0,this.distance=0,this.lastEndlessZone=1,this.difficulty=0,this.topSpeedKmh=0,this.bestCombo=0,this.crashed=!1,this.crashReason=""}_resetAirTricks(){this.trickSpinAccum=0,this.trickFlipAngle=0,this.trickFlipsDone=0,this.trickFlipDir=0,this.isGrabbing=!1,this.activeGrabName="",this.grabDuration=0,this.pendingTrickPoints=0,this.pendingTrickLabels=[]}_emit(t,e={}){this.onEvent&&this.onEvent(t,e)}step(t,e){if(this.crashed){this.vel.y-=re.GRAVITY*t,this.pos.addScaledVector(this.vel,t);const K=this.terrain.getHeight(this.pos.x,this.pos.z)+.65;this.pos.y<K&&(this.pos.y=K,this.vel.y=Math.max(0,-this.vel.y*.25),this.vel.x*=Math.max(0,1-4*t),this.vel.z*=Math.max(0,1-4*t)),this.speed=this.vel.length();return}this.prevState=this.state;const i=this.vel.length();this.difficulty=this.course.getDifficultyAtZ(this.pos.z),e.jumpPressed?this.jumpBuffer=Yt.JUMP_BUFFER_TIME:this.jumpBuffer>0&&(this.jumpBuffer=Math.max(0,this.jumpBuffer-t)),this.railCooldown>0&&(this.railCooldown=Math.max(0,this.railCooldown-t)),this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-t));const n=this.yaw;let r=0;e.mouseDeltaX!==0&&(r-=e.mouseDeltaX*Yt.MOUSE_SENSITIVITY);const a=(e.turnLeft?1:0)-(e.turnRight?1:0);a!==0&&(r+=a*Yt.TURN_BIND_YAWSPEED*t);let o=(e.right?1:0)-(e.left?1:0);e.touchActive&&Math.abs(e.touchX)>.08&&(o=e.touchX);const l=e.pointerLocked||e.mouseDrag||a!==0;if(!l&&Math.abs(o)>.05&&this.state!=="SURFING"&&this.state!=="GRINDING"){const K=this.state==="AIRBORNE"?e.touchActive?1.45:1.05:1.25;r-=o*K*t}this.yaw+=r,this.state!=="AIRBORNE"&&(this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)),this.yaw=Math.max(-1.42,Math.min(1.42,this.yaw)));const c=(this.yaw-n)/t,u=-Math.sin(this.yaw),d=-Math.cos(this.yaw),h=Math.cos(this.yaw),f=-Math.sin(this.yaw),m=this.railCooldown<=0?this.course.queryRailContact(this.pos,this.activeRail):null,_=m?null:this.course.queryStartPlatform(this.pos,.94),g=m||_?null:this.course.queryRampContact(this.pos,.94),p=this.terrain.getHeight(this.pos.x,this.pos.z),M=this.terrain.getNormal(this.pos.x,this.pos.z);let S=!1,v=!1,A=!1,b=!1;this.onStartDeck=!1;const T=this.state==="GRINDING"?14:5.5;if(m&&this.vel.y<=T){S=!0,this.activeRail=m.rail,this.railType=m.type,this.railShape=m.shape||"straight",this.railLabel=m.label||(m.type==="log"?"TIMBER LOG":"RAIL GRIND"),this.railPointsMult=m.pointsMult||1,this.railProgress=m.progress??0,this.railYaw=m.rotY;const K=Math.min(1,t*24);this.pos.x+=(m.centerX-this.pos.x)*K,this.pos.z+=(m.centerZ-this.pos.z)*K;const St=m.railTopY+.88;this.state==="GRINDING"?this.pos.y=St:this.pos.y+=(St-this.pos.y)*Math.min(1,t*32),this.surfaceNormal.copy(m.normal)}else if(_&&this.vel.y<=6)b=!0,this.onStartDeck=!0,this.pos.y=_.surfY+.88,this.surfaceNormal.copy(_.normal);else if(g){const K=this.vel.dot(g.normal);g.isKicker&&this.kickerCooldown<=0?(K<8.5||this.prevOnKicker)&&(A=!0,b=!0,this.surfaceNormal.copy(g.normal),this.pos.y=g.surfY+.86,this._clipVelocity(g.normal,1)):!g.isKicker&&K<6.5&&(g.normal.y>=Yt.STANDABLE_NORMAL_Y?(b=!0,this.surfaceNormal.copy(g.normal),this.pos.y=Math.max(this.pos.y,g.surfY+.86)):(v=!0,this.surfaceNormal.copy(g.normal),this.surfFaceSide=g.faceSide,g.penetration>0&&this.pos.addScaledVector(g.normal,g.penetration)))}if(!S&&!v&&!b){const K=this.prevState==="GROUND"&&!this.onStartDeck&&this.vel.y<3.2,St=K?Yt.GROUND_STICK_DIST:.96;if(this.pos.y<=p+St&&this.vel.y<=6.5){b=!0,this.pos.y=p+.88,this.surfaceNormal.copy(M);const It=this.vel.dot(M);K&&It>0&&this.vel.addScaledVector(M,-It*.85)}}if(S){if(this.state==="AIRBORNE"&&this._handleLanding(!1,null),this.state!=="GRINDING"){this.grindTime=0,this.grindPoints=0,this.crouchBounce=Math.max(this.crouchBounce,.45);const K=this.pos.x-m.centerX;this.grindSide=K<0?-1:1,this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=4.5;const St=Math.max(26,this.vel.length()+3);this.vel.copy(m.tangent).multiplyScalar(St),this._emit("rail_start",{type:m.type})}this.surfaceNormal.copy(m.normal),this.state="GRINDING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0,this.grindTime+=t}else if(v)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!0,g),this.state="SURFING",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime+=t;else if(b)this.state==="GRINDING"&&this._finishGrind(!1),this.state==="AIRBORNE"&&this._handleLanding(!1,g),this.state="GROUND",this.coyoteTimer=Yt.JUMP_COYOTE_TIME,this.airTime=0,this.surfTime=0,this.surfFaceSide=0;else{if(this.state==="GRINDING"&&this._finishGrind(!0),this.prevOnKicker&&this.kickerCooldown<=0){const K=Math.hypot(this.vel.x,this.vel.z);this.vel.y=Math.min(Math.max(this.vel.y+1.8,K*.27),14.5),this.kickerCooldown=.18}if(this.state==="SURFING"&&this.surfTime>.14){const K=Math.hypot(this.vel.x,this.vel.z);this.vel.y>-2.5&&K>20&&(this.vel.y=Math.min(this.vel.y+Yt.SURF_LIP_LAUNCH_BOOST,11.5),this._emit("surf_launch",{speed:K}))}this.state="AIRBORNE",this.airTime+=t,this.surfTime=0,this.coyoteTimer=Math.max(0,this.coyoteTimer-t)}if(this.state==="GRINDING"&&m){const K=Math.min(Yt.MAX_SNOW_SPEED+10+this.difficulty*8,Math.max(26,this.vel.length()+6.5*t));this.vel.copy(m.tangent).multiplyScalar(K),this.pos.addScaledVector(this.vel,t),l||(this.yaw+=(this.railYaw-this.yaw)*Math.min(1,t*8)),this.grindPoints+=340*this.profile.trickMultiplier*this.railPointsMult*t,this.comboDecayTimer=4.5,this.strafeSync=Math.min(1,this.strafeSync+t*4),this.carveLean+=(o*.75-this.carveLean)*Math.min(1,t*10),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*10)}else if(this.state==="GROUND")this._stepGround(t,e,o,u,d,h,f,A),this.pos.addScaledVector(this.vel,t);else{this.vel.y-=.5*re.GRAVITY*t,this._sourceAirAccelerate(t,o,c,h,f,v),v&&this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE),this.pos.addScaledVector(this.vel,t);const K=this.course.queryRampContact(this.pos,.94);if(K&&!K.isKicker&&K.normal.y<Yt.STANDABLE_NORMAL_Y&&(K.penetration>0&&this.pos.addScaledVector(K.normal,K.penetration),this._clipVelocity(K.normal,Yt.SURF_OVERBOUNCE),this.surfaceNormal.copy(K.normal),this.surfFaceSide=K.faceSide),this.vel.y-=.5*re.GRAVITY*t,v||K&&!K.isKicker){const ft=K&&!K.isKicker?K.normal:this.surfaceNormal;this._clipVelocity(ft,Yt.SURF_OVERBOUNCE),this.strafeSync>.35&&(this.comboDecayTimer=Math.max(this.comboDecayTimer,3.5));const lt=-this.surfFaceSide*.85;this.carveLean+=(lt-this.carveLean)*Math.min(1,t*11),this.tuckAmount+=(.25-this.tuckAmount)*Math.min(1,t*8)}else this._stepAirTricks(t,e,o,c);const St=Yt.AIR_DRAG_THRESHOLD-3+this.difficulty*9,It=Yt.MAX_VELOCITY-4+this.difficulty*14,q=this.vel.length();if(q>St){const ft=q-St,lt=v?Yt.SURF_RAMP_DRAG*t:Yt.AIR_HIGH_SPEED_DRAG*ft*t;this.vel.multiplyScalar(Math.max(.5,1-lt))}const tt=this.vel.length();tt>It&&this.vel.multiplyScalar(It/tt),this.vel.y>18.5&&(this.vel.y=18.5)}this.jumpBuffer>0&&this.coyoteTimer>0&&this._executeJump(A);const C=this.terrain.getValleyCenterX(this.pos.z),y=re.CANYON_HALF_WIDTH+18,x=this.pos.x-C;Math.abs(x)>y&&(this.pos.x=C+Math.sign(x)*y,this.vel.x=-Math.sign(x)*Math.max(6,Math.abs(this.vel.x)*.55));const w=this.terrain.getHeight(this.pos.x,this.pos.z);if(!this.onStartDeck&&this.pos.y<w+.86&&(this.pos.y=w+.86,this.vel.y<0)){const K=this.terrain.getNormal(this.pos.x,this.pos.z);this._clipVelocity(K,1)}const P=this.course.checkStageTransition(this.pos.z);if(P){const K=P.zone==="downhill",It=Math.round((K?1200:500)*(1+this.difficulty*.85));this.score+=It,this.comboMultiplier=Math.min(8,this.comboMultiplier+(K?.5:.25)),this.comboDecayTimer=5.5,this._emit("stage_transition",{...P,bonus:It})}else if(this.course.map.mode!=="staged"){const K=Math.floor(this.distance/700)+1;if(K>this.lastEndlessZone){this.lastEndlessZone=K;const St=Math.round(400*K);this.score+=St,this._emit("zone_level_up",{level:K,bonus:St})}}const I=this.course.checkRings(this.pos);if(I){const St=this.vel.clone().normalize();this.vel.addScaledVector(St,6.8),this.vel.y=Math.min(Math.max(this.vel.y+1.8,4.4),12),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5;const It=Math.round(400*this.comboMultiplier);this.score+=It,this._emit("ring",{points:It,pos:I})}const U=this.course.checkSlalomGates(this.pos);if(U)if(U.hit){this.trailStreak++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.15),this.comboDecayTimer=4.5;const K=140+Math.min(this.trailStreak,8)*45,St=Math.round(K*this.comboMultiplier);this.score+=St;const It=this.vel.length();if(It>4&&It<Yt.MAX_SNOW_SPEED+6){const q=this.vel.clone().normalize();this.vel.addScaledVector(q,2.2)}this._emit("trail_gate",{streak:this.trailStreak,points:St})}else this.trailStreak=0;const B=this.course.getAbyssKillInfo(this.pos);if(B&&this.pos.y<B.killY){this._triggerCrash(B.reason);return}const z=this.course.checkObstacleCollision(this.pos,.62);if(z){const K=z.type==="tree"?"CLIPPED A PINE TREE":z.type==="crystal"?"SHATTERED A CRYSTAL SPIRE":"SMASHED A BOULDER";this._triggerCrash(K);return}this.speed=this.vel.length(),this.horizSpeed=Math.hypot(this.vel.x,this.vel.z);const Y=(this.speed-i)/t*re.UPS_SCALE;this.speedGainRate+=(Y-this.speedGainRate)*Math.min(1,t*8);const H=this.speed*3.6;H>this.topSpeedKmh&&(this.topSpeedKmh=H);const et=Math.max(this.distance,-this.pos.z),ct=et-this.distance;if(this.distance=et,ct>0){const K=this.state==="SURFING"?2.6:1;this.score+=ct*1.6*this.comboMultiplier*K}this.comboDecayTimer>0&&(this.comboDecayTimer-=t,this.comboDecayTimer<=0&&this.state==="GROUND"&&(this.comboMultiplier=Math.max(1,this.comboMultiplier-.35*t))),this.prevOnKicker=A,this.crouchBounce=Math.max(0,this.crouchBounce-t*3.8)}_sourceAirAccelerate(t,e,i,n,r,a){let o=!1;if(Math.abs(e)>.06){const l=Math.sign(e),c=Math.min(1,Math.abs(e));if(a){const u=c>.2?1:c/.2,d=n*l,h=r*l,f=Yt.AIR_WISH_SPEED*u,m=Math.min(f,Yt.AIR_SPEED_CAP),_=this.vel.x*d+this.vel.z*h,g=m-_;if(l===-this.surfFaceSide&&u>.45){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.5);const p=this.vel.length();if(p<Yt.GROOVE_SPEED){const M=1-p/Yt.GROOVE_SPEED,S=(.35+.65*M)*M*Yt.LOW_END_SURF_BOOST;let v=this.vel.x,A=this.vel.y,b=this.vel.z;p<6&&(v=0,A=-.25,b=-1);const T=Math.hypot(v,A,b)||1;this.vel.x+=v/T*S*t,this.vel.y+=A/T*S*t,this.vel.z+=b/T*S*t}}if(g>0){let M=Yt.SV_AIRACCELERATE*this.profile.airAccelScale*f*t;M>g&&(M=g),this.vel.x+=M*d,this.vel.z+=M*h}}else{const u=Math.hypot(this.vel.x,this.vel.z);if(u<8){const d=n*e,h=r*e;this.vel.x+=d*22*t,this.vel.z+=h*22*t}else{const d=l<0&&i>.06||l>0&&i<-.06,h=Math.abs(i),m=(.95+(d?Math.min(h,2.2)*.55:0))*this.profile.airAccelScale*c,_=-l*m*t,g=Math.cos(_),p=Math.sin(_),M=this.vel.x*g+this.vel.z*p,S=-this.vel.x*p+this.vel.z*g;if(this.vel.x=M,this.vel.z=S,d){o=!0,this.strafeSync=Math.min(1,this.strafeSync+t*5.2);const v=Math.min(1,h/.85)*(h>4.5?.5:1),T=6.4*(1+Math.max(0,1-u/Yt.GROOVE_SPEED)*Yt.LOW_END_AIR_BONUS)*v*c*this.profile.airAccelScale*t,C=1/u;this.vel.x+=this.vel.x*C*T,this.vel.z+=this.vel.z*C*T}}}}o||(this.strafeSync=Math.max(0,this.strafeSync-t*3))}_stepAirTricks(t,e,i,n){if(this.airTime>.08){this.trickSpinAccum+=Math.abs(n)*t;const a=(e.forward?1:0)-(e.back?1:0);if(a!==0)this.trickFlipDir=a,this.trickFlipAngle+=a*this.profile.flipRate*t;else{const l=Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle));Math.abs(l)<1.05&&(this.trickFlipAngle-=l*Math.min(1,t*9.5))}const o=Math.floor((Math.abs(this.trickFlipAngle)+.55)/(Math.PI*2));if(o>this.trickFlipsDone){this.trickFlipsDone=o;const l=this.trickFlipDir>0?"FRONTFLIP":"BACKFLIP";this.pendingTrickLabels.push(o>1?`${o}x ${l}`:l),this.pendingTrickPoints+=Math.round(450*this.profile.trickMultiplier),this._emit("trick_pop",{label:l})}if(e.grab){if(!this.isGrabbing){this.isGrabbing=!0;const l=this.profile.grabs,c=Math.floor(Math.abs(this.pos.z*.13+this.airTime*7))%l.length;this.activeGrabName=l[c],this.pendingTrickLabels.includes(this.activeGrabName)||this.pendingTrickLabels.push(this.activeGrabName),this._emit("trick_pop",{label:this.activeGrabName})}this.grabDuration+=t,this.pendingTrickPoints+=260*this.profile.trickMultiplier*t}else this.isGrabbing=!1}const r=i*.55;this.carveLean+=(r-this.carveLean)*Math.min(1,t*7),this.tuckAmount+=(0-this.tuckAmount)*Math.min(1,t*6)}_stepGround(t,e,i,n,r,a,o,l){const c=this.surfaceNormal;this.vel.y-=re.GRAVITY*t,this._clipVelocity(c,1);const u=Yt.SNOW_CARVE_GRIP*this.profile.carveGrip,d=Yt.SNOW_STEER_ACCEL*this.profile.carveGrip;i!==0&&(this.vel.x+=a*i*d*t,this.vel.z+=o*i*d*t);const h=Math.hypot(this.vel.x,this.vel.z);if(h>2){const S=n*h,v=r*h,A=Math.min(1,u*.28*t);this.vel.x+=(S-this.vel.x)*A,this.vel.z+=(v-this.vel.z)*A}const f=Yt.GROOVE_SPEED-2+this.difficulty*7,m=Yt.MAX_SNOW_SPEED-3+this.difficulty*10,_=this.vel.length();if(!this.onStartDeck&&!e.back&&_<f){const S=1-_/f,v=Yt.LOW_END_SNOW_BOOST*Math.pow(S,.85);this.vel.x+=n*v*t,this.vel.z+=r*v*t}if(this.onStartDeck)this.vel.z-=7*t,this.vel.z<-23&&(this.vel.z=-23);else if(e.forward){const S=Yt.TUCK_BOOST*this.profile.tuckBonus;this.vel.x+=n*S*t,this.vel.z+=r*S*t}else if(e.back&&!l){const S=Math.max(0,1-Yt.BRAKE_DRAG*t);this.vel.x*=S,this.vel.z*=S}this.vel.z>-16&&(this.vel.z-=20*t),l&&(this.vel.x+=n*6.5*t,this.vel.z+=r*6.5*t),this._clipVelocity(c,1);const g=this.vel.length();if(g>18){const S=Math.min(1,(g-18)/18),v=Yt.SNOW_BASE_DRAG*g*S*t;this.vel.multiplyScalar(Math.max(0,1-v))}g>m&&!l&&this.vel.multiplyScalar(1-1.15*t),this.strafeSync=Math.max(0,this.strafeSync-t*4);const p=i*.78;this.carveLean+=(p-this.carveLean)*Math.min(1,t*11);const M=e.forward?1:e.back?-.35:0;this.tuckAmount+=(M-this.tuckAmount)*Math.min(1,t*9)}_finishGrind(t){const e=this.railShape==="rainbow"||this.railShape==="battleship";if(this.grindPoints>35){const i=Math.round(this.grindPoints*this.comboMultiplier);this.score+=i,i>this.bestCombo&&(this.bestCombo=i);const n=this.railLabel||(this.railType==="log"?"LOG SLIDE":"RAIL GRIND");this._emit("rail_end",{points:i,label:n,type:this.railType})}t&&this.grindTime>.12&&(this.vel.y=e?Math.max(this.vel.y+4,5.8):Math.max(this.vel.y+3.2,4.5)),this.railCooldown=Math.max(this.railCooldown,.24),this.activeRail=null,this.railType=null,this.railShape=null,this.railLabel="",this.railPointsMult=1,this.railProgress=0,this.grindTime=0,this.grindPoints=0}_executeJump(t){this.jumpBuffer=0,this.coyoteTimer=0;const e=this.profile.jumpImpulse;if(this.state==="GRINDING"){const i=this.railProgress,n=this.railPointsMult||1;if(this._finishGrind(!1),this.railCooldown=.3,i>=.7){this.vel.y=Math.min(Math.max(this.vel.y+e*1.15,e*1.32),17.8);const r=Math.hypot(this.vel.x,this.vel.z);r>1&&(this.vel.x+=this.vel.x/r*4.2,this.vel.z+=this.vel.z/r*4.2),this.comboMultiplier=Math.min(8,this.comboMultiplier+.5),this.comboDecayTimer=5.5;const a=Math.round(600*this.comboMultiplier*n);this.score+=a,a>this.bestCombo&&(this.bestCombo=a),this._emit("rail_pop_bonus",{tier:"perfect",points:a})}else if(i>=.45){this.vel.y=Math.min(Math.max(this.vel.y+e*.96,e*1.12),15.8);const r=Math.round(250*this.comboMultiplier*n);this.score+=r,this._emit("rail_pop_bonus",{tier:"good",points:r})}else this.vel.y=Math.min(Math.max(this.vel.y+e*.85,e*.95),14.5)}else this.state==="SURFING"?(this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e*.8),14.8),this.vel.x+=this.surfaceNormal.x*3.5,this.vel.z+=this.surfaceNormal.z*1.6):t?(this.kickerCooldown=.24,this.prevOnKicker=!1,this.vel.y=Math.min(Math.max(this.vel.y+e*.62,e*1.02),16)):this.vel.y=Math.min(Math.max(this.vel.y+e*.72,e),14);this.state="AIRBORNE",this.crouchBounce=.7,this._emit("jump",{speed:this.vel.length()})}_handleLanding(t,e){const i=this.airTime;this.crouchBounce=Math.min(1,.35+i*.45);const n=Math.abs(Math.atan2(Math.sin(this.trickFlipAngle),Math.cos(this.trickFlipAngle)));if(i>.35&&n>1.22){this._triggerCrash("LANDED UPSIDE DOWN");return}const r=this.trickSpinAccum*180/Math.PI,a=Math.floor((r+40)/180)*180;if(a>=180&&i>.32&&(this.pendingTrickLabels.unshift(`${a}° SPIN`),this.pendingTrickPoints+=Math.round(a*1.35*this.profile.trickMultiplier)),t&&i>.24){const o=Math.abs(this.vel.dot(this.surfaceNormal)),l=this.vel.length();this._clipVelocity(this.surfaceNormal,Yt.SURF_OVERBOUNCE);const c=this.vel.length();if(c>1&&o<l*.72){const u=Math.min(Yt.MAX_VELOCITY,l*.985+1.8);if(u>c&&this.vel.multiplyScalar(u/c),e&&e.ramp!==this.lastRampId){this.lastRampId=e.ramp,this.surfChainCount++,this.comboMultiplier=Math.min(8,this.comboMultiplier+.35),this.comboDecayTimer=5;const h=Math.round(250*this.comboMultiplier);this.pendingTrickPoints+=h,this.pendingTrickLabels.push(this.surfChainCount>1?`SURF CHAIN x${this.surfChainCount}`:"CLEAN SURF BOARD"),this._emit("surf_catch",{chain:this.surfChainCount,points:h})}}}else t||(this._clipVelocity(this.surfaceNormal,1),this.surfChainCount=0,this.lastRampId=null);if(this.pendingTrickPoints>25){const o=Math.round(this.pendingTrickPoints*this.comboMultiplier);this.score+=o,o>this.bestCombo&&(this.bestCombo=o),this.comboMultiplier=Math.min(8,this.comboMultiplier+.25),this.comboDecayTimer=5.5,this._emit("trick_banked",{points:o,labels:[...this.pendingTrickLabels],multiplier:this.comboMultiplier})}else i>.45&&this._emit("land_soft",{airDuration:i});if(Math.abs(this.trickSpinAccum)>1.8){const o=Math.atan2(-this.vel.x,-this.vel.z);this.yaw=Math.max(-1.2,Math.min(1.2,o))}this._resetAirTricks()}_triggerCrash(t){this.crashed||(this.crashed=!0,this.crashReason=t,this.pendingTrickPoints=0,this.pendingTrickLabels=[],this.vel.y=Math.max(this.vel.y,7.5),this.vel.x*=.45,this.vel.z*=.45,this._emit("crash",{reason:t}))}_clipVelocity(t,e=1){const i=this.vel.dot(t)*e;i<0&&(this.vel.x-=t.x*i,this.vel.y-=t.y*i,this.vel.z-=t.z*i);const n=this.vel.dot(t);n<0&&(this.vel.x-=t.x*n,this.vel.y-=t.y*n,this.vel.z-=t.z*n)}getLiveTrickSummary(){if(this.state!=="AIRBORNE"||this.airTime<.2)return null;const t=[...this.pendingTrickLabels];let e=this.pendingTrickPoints;const i=this.trickSpinAccum*180/Math.PI,n=Math.floor((i+40)/180)*180;return n>=180&&(t.unshift(`${n}° SPIN`),e+=Math.round(n*1.35*this.profile.trickMultiplier)),e<20&&t.length===0?null:{points:Math.round(e*this.comboMultiplier),labels:t}}}class Zm{constructor(t){this.scene=t,this.root=new te,this.tiltGroup=new te,this.spinGroup=new te,this.flipGroup=new te,this.flourishGroup=new te,this.root.add(this.tiltGroup),this.tiltGroup.add(this.spinGroup),this.spinGroup.add(this.flipGroup),this.flipGroup.add(this.flourishGroup),this.scene.add(this.root),this.riderType="snowboard",this.parts={},this._currentUp=new D(0,1,0),this._targetQuat=new tn,this._worldUp=new D(0,1,0),this._crashTumble=new D,this.ringTrick=null,this._trickBag=[],this._grindYaw=0,this._grindTime=0,this.setRiderType("snowboard")}triggerRingTrick(){if(this._trickBag.length===0){this._trickBag=[{id:"cork360",name:"CORK 360",duration:.48},{id:"barrelRoll",name:"BARREL ROLL",duration:.46},{id:"tailWhip",name:"TAIL WHIP",duration:.48},{id:"superman",name:"SUPERMAN",duration:.5},{id:"heli720",name:"HELI 720",duration:.52},{id:"mistyFlip",name:"MISTY FLIP",duration:.52}];for(let e=this._trickBag.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1));[this._trickBag[e],this._trickBag[i]]=[this._trickBag[i],this._trickBag[e]]}}const t=this._trickBag.pop();return this.ringTrick={...t,elapsed:0,dir:Math.random()>.5?1:-1},t.name}clearRingTrick(){this.ringTrick=null,this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0)}setRiderType(t){for(this.riderType=t,this._grindYaw=0,this._grindTime=0,this.clearRingTrick();this.flourishGroup.children.length>0;){const e=this.flourishGroup.children[0];this.flourishGroup.remove(e)}t==="skier"?this._buildSkier():this._buildSnowboarder()}_buildSnowboarder(){const t=new te,e=new Nt({color:1055789,roughness:.25,metalness:.3}),i=new Nt({color:3729663,emissive:2017535,emissiveIntensity:.7,roughness:.2}),n=new Nt({color:16730460,roughness:.55,flatShading:!0}),r=new Nt({color:1977405,roughness:.75}),a=new Nt({color:16054524,roughness:.3}),o=new Nt({color:3729663,emissive:1681112,emissiveIntensity:.45,roughness:.1,metalness:.6}),l=new Nt({color:1318185,roughness:.7}),c=new te,u=new it(new Vt(.46,.08,1.95),e);u.position.y=.06,u.castShadow=!0,c.add(u);const d=new it(new Vt(.05,.09,1.92),i);d.position.set(-.23,.06,0),c.add(d);const h=new it(new Vt(.05,.09,1.92),i);h.position.set(.23,.06,0),c.add(h);const f=new it(new Vt(.44,.07,.34),i);f.position.set(0,.12,-1.08),f.rotation.x=.34,c.add(f);const m=new it(new Vt(.44,.07,.34),i);m.position.set(0,.12,1.08),m.rotation.x=-.34,c.add(m),t.add(c);const _=new te;_.rotation.y=1.08,t.add(_);const g=new Vt(.22,.62,.22),p=new it(g,r);p.position.set(-.22,.4,0),p.rotation.z=.12,p.castShadow=!0,_.add(p);const M=new it(g,r);M.position.set(.22,.4,0),M.rotation.z=-.12,M.castShadow=!0,_.add(M);const S=new te;S.position.set(0,.72,0),_.add(S);const v=new it(new Vt(.54,.62,.32),n);v.position.y=.32,v.castShadow=!0,S.add(v);const A=new it(new Vt(.36,.44,.18),r);A.position.set(0,.34,.22),S.add(A);const b=new te;b.position.set(0,.78,0),b.rotation.y=-.82,S.add(b);const T=new it(new Cn(.24,1),a);T.castShadow=!0,b.add(T);const C=new it(new Vt(.32,.12,.14),o);C.position.set(0,.02,-.18),b.add(C);const y=new Vt(.16,.54,.16),x=new te;x.position.set(-.34,.52,0);const w=new it(y,n);w.position.y=-.22,w.castShadow=!0;const P=new it(new Vt(.16,.14,.16),l);P.position.y=-.5,x.add(w,P),S.add(x);const I=new te;I.position.set(.34,.52,0);const U=new it(y,n);U.position.y=-.22,U.castShadow=!0;const B=new it(new Vt(.16,.14,.16),l);B.position.y=-.5,I.add(U,B),S.add(I),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,boardGroup:c,body:_,torsoGroup:S,armL:x,armR:I,headGroup:b}}_buildSkier(){const t=new te,e=new Nt({color:926781,roughness:.25,metalness:.35}),i=new Nt({color:16760379,emissive:16751872,emissiveIntensity:.5,roughness:.25}),n=new Nt({color:1745919,roughness:.45,flatShading:!0}),r=new Nt({color:1450544,roughness:.72}),a=new Nt({color:1318187,roughness:.3}),o=new Nt({color:16754470,emissive:16740096,emissiveIntensity:.55,roughness:.12,metalness:.5}),l=new Nt({color:14411765,metalness:.6,roughness:.3}),c=y=>{const x=new te;x.position.set(y,.05,0);const w=new it(new Vt(.15,.06,2.05),e);w.castShadow=!0,x.add(w);const P=new it(new Vt(.15,.05,.3),i);P.position.set(0,.06,-1.12),P.rotation.x=.38,x.add(P);const I=new it(new Vt(.15,.05,.24),i);return I.position.set(0,.05,1.08),I.rotation.x=-.32,x.add(I),x},u=c(-.22),d=c(.22);t.add(u,d);const h=new te;t.add(h);const f=new Vt(.2,.64,.22),m=new it(f,r);m.position.set(-.2,.4,.04),m.rotation.x=-.18,m.castShadow=!0,h.add(m);const _=new it(f,r);_.position.set(.2,.4,.04),_.rotation.x=-.18,_.castShadow=!0,h.add(_);const g=new te;g.position.set(0,.72,0),h.add(g);const p=new it(new Vt(.52,.6,.32),n);p.position.y=.32,p.castShadow=!0,g.add(p);const M=new it(new Vt(.54,.1,.34),i);M.position.y=.42,g.add(M);const S=new te;S.position.set(0,.76,-.04),g.add(S);const v=new it(new Cn(.23,1),a);v.castShadow=!0,S.add(v);const A=new it(new Vt(.32,.12,.14),o);A.position.set(0,.02,-.18),S.add(A);const b=y=>{const x=new te;x.position.set(y*.33,.52,0);const w=new it(new Vt(.15,.52,.15),n);w.position.y=-.22,w.castShadow=!0,x.add(w);const P=new it(new pi(.018,.014,1.35,5),l);return P.position.set(0,-.45,.48),P.rotation.x=1.25,x.add(P),x},T=b(-1),C=b(1);g.add(T,C),t.position.y=-.88,this.flourishGroup.add(t),this.parts={model:t,skiL:u,skiR:d,body:h,torsoGroup:g,armL:T,armR:C,headGroup:S}}update(t,e){this.root.position.copy(t.pos);const i=t.state==="AIRBORNE"?this._worldUp:t.surfaceNormal,n=t.state==="GRINDING"?22:t.state==="SURFING"?14:9;this._currentUp.lerp(i,Math.min(1,e*n)).normalize(),this._targetQuat.setFromUnitVectors(this._worldUp,this._currentUp),this.tiltGroup.quaternion.copy(this._targetQuat);const r=t.state==="GRINDING";if(r)this._grindTime+=e,this._wasGrinding=!0,this._lastRailYaw=t.railYaw,this._railExitOffset=0;else{if(this._wasGrinding){const T=(this._lastRailYaw||0)-t.yaw;this._railExitOffset=Math.atan2(Math.sin(T),Math.cos(T)),this._wasGrinding=!1}this._railExitOffset&&(this._railExitOffset*=Math.exp(-12*e),Math.abs(this._railExitOffset)<.002&&(this._railExitOffset=0)),this._grindTime=0}const a=t.grindSide||1,o=r?this.riderType==="skier"?a*1.42:-1.36:0;this._grindYaw+=(o-this._grindYaw)*Math.min(1,e*(r?18:14));const l=r?t.railYaw:t.yaw;if(this.spinGroup.rotation.y=l+(this._railExitOffset||0)+this._grindYaw,t.crashed){this._grindYaw=0,this._wasGrinding=!1,this._railExitOffset=0,this.clearRingTrick(),this._crashTumble.x+=e*7.5,this._crashTumble.z+=e*5.2,this.flipGroup.rotation.set(this._crashTumble.x,0,this._crashTumble.z);return}else this._crashTumble.set(0,0,0);const c=t.state==="AIRBORNE"?-t.trickFlipAngle:0,u=r?0:-t.carveLean*.42;this.flipGroup.rotation.set(c,0,u);const{body:d,torsoGroup:h,armL:f,armR:m,skiL:_,skiR:g,boardGroup:p,headGroup:M}=this.parts,S=r?.18+Math.sin(this._grindTime*11)*.025:0,v=t.crouchBounce*.22+(t.isGrabbing?.26:0)+S;d.position.y=-v;const A=r?Math.sin(this._grindTime*9.5)*.13-t.carveLean*.26:0,b=-t.tuckAmount*(this.riderType==="skier"?.68:.35);if(r&&this.riderType==="skier"?(h.rotation.x=-.14+A*.85,h.rotation.z=a*.08+Math.sin(this._grindTime*7.5)*.07):(h.rotation.x=b-(t.isGrabbing?.45:0)-(r?.16:0),h.rotation.z=A),M)if(r){const T=this.riderType==="snowboard"?-(1.08+this._grindYaw):-this._grindYaw;M.rotation.y=Math.max(-1.45,Math.min(1.45,T))}else M.rotation.y=this.riderType==="snowboard"?-.82:0;if(this.riderType==="snowboard")if(p.rotation.set(0,0,0),r)f.rotation.set(.18+A*.5,0,-1.32+A*1.1),m.rotation.set(-.18-A*.5,0,1.32+A*1.1);else if(t.isGrabbing)f.rotation.set(.7,0,-.35),m.rotation.set(.9,0,.45),p.rotation.z=.28;else if(t.state==="SURFING")f.rotation.set(.15,0,-1.05),m.rotation.set(-.15,0,1.05);else{const T=t.carveLean*.45;f.rotation.set(0,0,-.55-T),m.rotation.set(0,0,.55-T)}else if(r)_.rotation.set(0,0,0),g.rotation.set(0,0,0),f.rotation.set(.14+A*.55,0,-1.28+A*1.1),m.rotation.set(-.14-A*.55,0,1.28+A*1.1);else if(t.isGrabbing)t.activeGrabName==="SPREAD EAGLE"?(f.rotation.set(0,0,-1.45),m.rotation.set(0,0,1.45),_.rotation.set(0,.28,-.35),g.rotation.set(0,-.28,.35)):(f.rotation.set(.85,0,-.2),m.rotation.set(.85,0,.2),_.rotation.set(.25,-.38,.15),g.rotation.set(-.15,.38,-.15));else{const T=Math.max(0,t.tuckAmount);f.rotation.set(.4+T*.5,0,-.35+T*.25),m.rotation.set(.4+T*.5,0,.35-T*.25);const C=-t.carveLean*.25;_.rotation.set(0,0,C),g.rotation.set(0,0,C)}this._applyRingTrickFlourish(e)}_applyRingTrickFlourish(t){if(!this.ringTrick){this.flourishGroup.rotation.set(0,0,0),this.flourishGroup.position.set(0,0,0);return}this.ringTrick.elapsed+=t;const e=this.ringTrick.elapsed/this.ringTrick.duration;if(e>=1){this.clearRingTrick();return}const i=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,n=Math.sin(e*Math.PI),r=this.ringTrick.dir,a=this.ringTrick.id,{body:o,torsoGroup:l,armL:c,armR:u,skiL:d,skiR:h,boardGroup:f}=this.parts;this.flourishGroup.position.set(0,n*.45,0),this.flourishGroup.rotation.set(0,0,0),a==="cork360"?(this.flourishGroup.rotation.set(n*.48,r*i*Math.PI*2,r*n*.55),c.rotation.set(.9*n,0,-.85*n),u.rotation.set(.9*n,0,.85*n),o.position.y-=n*.16):a==="barrelRoll"?(this.flourishGroup.rotation.set(0,0,r*i*Math.PI*2),o.position.y-=n*.22,c.rotation.set(.6,0,-.2),u.rotation.set(.6,0,.2)):a==="tailWhip"?(this.flourishGroup.rotation.set(0,0,r*n*.16),c.rotation.set(0,0,-1.35*n),u.rotation.set(0,0,1.35*n),o.position.y+=n*.12,this.riderType==="snowboard"&&f?(f.rotation.y=r*i*Math.PI*2,f.rotation.z=n*.22):d&&h&&(d.rotation.y=r*i*Math.PI*2,h.rotation.y=-r*i*Math.PI*2)):a==="superman"?(this.flourishGroup.rotation.set(-n*.92,0,0),l.rotation.x-=n*.55,c.rotation.set(-2.65*n,0,.18*n),u.rotation.set(-2.65*n,0,-.18*n),this.riderType==="snowboard"&&f?f.rotation.x=n*.55:d&&h&&(d.rotation.x=n*.65,h.rotation.x=n*.65)):a==="heli720"?(this.flourishGroup.rotation.set(0,r*i*Math.PI*4,0),c.rotation.set(-.3,0,1.4*n),u.rotation.set(-.3,0,-1.4*n),d&&h&&(d.rotation.z=-.35*n,h.rotation.z=.35*n)):a==="mistyFlip"&&(this.flourishGroup.rotation.set(-i*Math.PI*2,r*i*Math.PI*2,r*n*.42),o.position.y-=n*.25,c.rotation.set(-1.1*n,0,.4),u.rotation.set(-1.1*n,0,-.4))}}class $m{constructor(t){this.scene=t,this.graphicsMode="enhanced",this.maxParticles=420,this.particles=[],this.cursor=0;const e=new Float32Array(this.maxParticles*3),i=new Float32Array(this.maxParticles*3);for(let a=0;a<this.maxParticles;a++)this.particles.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),e[a*3+1]=-9999;this.geo=new ae,this.geo.setAttribute("position",new ge(e,3)),this.geo.setAttribute("color",new ge(i,3)),this.classicSpriteTex=this._createSoftCircleTexture(),this.powderSpriteTex=Pm(),this.sparkSpriteTex=Dm(),this.spriteTex=this.classicSpriteTex,this.mat=new Os({size:1.35,map:this.powderSpriteTex,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,alphaTest:.02,blending:$i}),this.points=new Tr(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points),this.maxSparks=220,this.sparks=[],this.sparkCursor=0;const n=new Float32Array(this.maxSparks*3),r=new Float32Array(this.maxSparks*3);for(let a=0;a<this.maxSparks;a++)this.sparks.push({active:!1,x:0,y:-9999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,r:1,g:1,b:1}),n[a*3+1]=-9999;this.sparkGeo=new ae,this.sparkGeo.setAttribute("position",new ge(n,3)),this.sparkGeo.setAttribute("color",new ge(r,3)),this.sparkMat=new Os({size:1.25,map:this.sparkSpriteTex,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:Kn}),this.sparkPoints=new Tr(this.sparkGeo,this.sparkMat),this.sparkPoints.frustumCulled=!1,this.sparkPoints.visible=!0,this.scene.add(this.sparkPoints),this._initSnowfall(),this.targetWeatherIntensity=0,this.weatherIntensity=0,this._initTrail(),this.surfSparkColor=3729663}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced";this.graphicsMode=e,e==="enhanced"?(this.mat.map=this.powderSpriteTex,this.mat.size=1.35,this.mat.needsUpdate=!0,this.sparkPoints.visible=!0):(this.mat.map=this.classicSpriteTex,this.mat.size=1.05,this.mat.needsUpdate=!0,this.sparkPoints.visible=!1)}setWeather(t){t==="clear"?this.targetWeatherIntensity=0:t==="light"?this.targetWeatherIntensity=.42:this.targetWeatherIntensity=1}setMapTheme(t){t&&(this.surfSparkColor=t.rampColors.edge,this.snowMat&&this.snowMat.color.setHex(t.snowColor??16777215))}_initSnowfall(){this.snowCount=650;const t=new Float32Array(this.snowCount*3);for(let e=0;e<this.snowCount;e++)t[e*3]=(Math.random()-.5)*115,t[e*3+1]=(Math.random()-.5)*62,t[e*3+2]=(Math.random()-.5)*115;this.snowGeo=new ae,this.snowGeo.setAttribute("position",new ge(t,3)),this.snowGeo.setDrawRange(0,0),this.snowMat=new Os({color:16777215,map:this.spriteTex,size:.58,transparent:!0,opacity:0,depthWrite:!1,alphaTest:.02}),this.snowPoints=new Tr(this.snowGeo,this.snowMat),this.snowPoints.frustumCulled=!1,this.scene.add(this.snowPoints)}_createSoftCircleTexture(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.45,"rgba(240,250,255,0.75)"),i.addColorStop(1,"rgba(220,245,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),new Xs(t)}_initTrail(){this.trailMax=90,this.trailPts=new Array(this.trailMax);for(let e=0;e<this.trailMax;e++)this.trailPts[e]={x:0,y:0,z:0};this.trailHead=0,this.trailCount=0;const t=new Float32Array(this.trailMax*3);this.trailGeo=new ae,this.trailGeo.setAttribute("position",new ge(t,3)),this.trailMat=new Xl({color:7139071,transparent:!0,opacity:.55}),this.trailLine=new Kp(this.trailGeo,this.trailMat),this.trailLine.frustumCulled=!1,this.scene.add(this.trailLine),this._trailTimer=0}reset(){const t=this.geo.attributes.position.array;for(let i=0;i<this.maxParticles;i++)this.particles[i].active=!1,t[i*3+1]=-9999;this.geo.attributes.position.needsUpdate=!0;const e=this.sparkGeo.attributes.position.array;for(let i=0;i<this.maxSparks;i++)this.sparks[i].active=!1,e[i*3+1]=-9999;this.sparkGeo.attributes.position.needsUpdate=!0,this.cursor=0,this.sparkCursor=0,this.trailHead=0,this.trailCount=0,this._trailTimer=0,this.trailGeo.setDrawRange(0,0)}spawn(t,e,i,n,r,a,o,l){const c=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,c.active=!0,c.x=t,c.y=e,c.z=i,c.vx=n,c.vy=r,c.vz=a,c.life=o,c.maxLife=o,c.r=(l>>16&255)/255,c.g=(l>>8&255)/255,c.b=(l&255)/255}spawnSpark(t,e,i,n,r,a,o,l){const c=this.sparks[this.sparkCursor];this.sparkCursor=(this.sparkCursor+1)%this.maxSparks,c.active=!0,c.x=t,c.y=e,c.z=i,c.vx=n,c.vy=r,c.vz=a,c.life=o,c.maxLife=o,c.r=(l>>16&255)/255,c.g=(l>>8&255)/255,c.b=(l&255)/255}burstSparks(t,e,i,n=12){if(this.graphicsMode==="enhanced")for(let r=0;r<e;r++){const a=Math.random()*Math.PI*2,o=.2+Math.random()*.95,l=(.45+Math.random()*.9)*n;this.spawnSpark(t.x+(Math.random()-.5)*.65,t.y+(Math.random()-.5)*.45,t.z+(Math.random()-.5)*.65,Math.cos(a)*l,o*l,Math.sin(a)*l,.28+Math.random()*.36,r%3===0?16777215:i)}}burst(t,e,i,n=10){for(let r=0;r<e;r++){const a=Math.random()*Math.PI*2,o=.25+Math.random()*.9,l=(.35+Math.random()*.85)*n;this.spawn(t.x+(Math.random()-.5)*.8,t.y+(Math.random()-.5)*.5,t.z+(Math.random()-.5)*.8,Math.cos(a)*l,o*l,Math.sin(a)*l,.45+Math.random()*.55,i)}if(this.graphicsMode==="enhanced"&&i!==16777215&&i!==15661311){const r=Math.min(26,Math.max(8,Math.round(e*.65)));this.burstSparks(t,r,i,n*1.18)}}update(t,e){const i=t.pos,n=t.speed,r=this.graphicsMode==="enhanced";if(!t.crashed&&n>10){if(t.state==="GRINDING"){const c=t.railType==="log",u=c?14264179:16760379,d=c?16054783:16774064;for(let h=0;h<4;h++)this.spawn(i.x+(Math.random()-.5)*.25,i.y-.85,i.z+(Math.random()-.5)*.25,(Math.random()-.5)*7.5,2.2+Math.random()*4.2,t.vel.z*.15+3+Math.random()*4,.28+Math.random()*.24,h%2===0?u:d);if(r){const h=c?16757844:16764736,f=c?16771266:16775382;for(let m=0;m<4;m++)this.spawnSpark(i.x+(Math.random()-.5)*.22,i.y-.86,i.z+(Math.random()-.5)*.22,(Math.random()-.5)*10.5,3+Math.random()*5.8,t.vel.z*.2+4.5+Math.random()*6.5,.2+Math.random()*.22,m%2===0?h:f)}}else if(t.state==="SURFING"){const c=t.strafeSync>.35?4:2;for(let u=0;u<c;u++){const d=u%2===0?this.surfSparkColor:14088959;this.spawn(i.x+(Math.random()-.5)*.5,i.y-.65,i.z+.3,t.vel.x*.2+t.surfaceNormal.x*(3+Math.random()*4)+(Math.random()-.5)*3,t.surfaceNormal.y*(2+Math.random()*3.5),t.vel.z*.2+3+Math.random()*4,.35+Math.random()*.3,d)}if(r){const u=t.strafeSync>.35?3:2;for(let d=0;d<u;d++)this.spawnSpark(i.x+(Math.random()-.5)*.45,i.y-.66,i.z+.35,t.vel.x*.24+t.surfaceNormal.x*(4+Math.random()*4.5)+(Math.random()-.5)*3.5,t.surfaceNormal.y*(2.6+Math.random()*3.8),t.vel.z*.28+5+Math.random()*5.5,.24+Math.random()*.22,d%2===0?this.surfSparkColor:15006975)}}else if(t.state==="GROUND"){const c=Math.abs(t.carveLean),u=c>.35?3:1;for(let d=0;d<u;d++){const h=-Math.sign(t.carveLean||Math.random()-.5);this.spawn(i.x+(Math.random()-.5)*.7,i.y-.72,i.z+.4,t.vel.x*.15+h*(2.5+c*5.5)+(Math.random()-.5)*2,1.8+Math.random()*3,t.vel.z*.15+2.5+Math.random()*3,.35+Math.random()*.35,15661311)}}}const a=this.geo.attributes.position.array,o=this.geo.attributes.color.array;for(let c=0;c<this.maxParticles;c++){const u=this.particles[c];if(!u.active)continue;if(u.life-=e,u.life<=0){u.active=!1,a[c*3+1]=-9999;continue}u.vy-=14*e,u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e;const d=u.life/u.maxLife;a[c*3]=u.x,a[c*3+1]=u.y,a[c*3+2]=u.z,o[c*3]=u.r*d,o[c*3+1]=u.g*d,o[c*3+2]=u.b*d}if(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,r){const c=this.sparkGeo.attributes.position.array,u=this.sparkGeo.attributes.color.array,d=Math.max(0,1-1.8*e);let h=!1;for(let f=0;f<this.maxSparks;f++){const m=this.sparks[f];if(!m.active)continue;if(h=!0,m.life-=e,m.life<=0){m.active=!1,c[f*3+1]=-9999;continue}m.vx*=d,m.vz*=d,m.vy=m.vy*d-12.5*e,m.x+=m.vx*e,m.y+=m.vy*e,m.z+=m.vz*e;const _=m.life/m.maxLife,g=_*(.75+.55*_);c[f*3]=m.x,c[f*3+1]=m.y,c[f*3+2]=m.z,u[f*3]=m.r*g,u[f*3+1]=m.g*g,u[f*3+2]=m.b*g}h&&(this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.color.needsUpdate=!0)}this.weatherIntensity+=(this.targetWeatherIntensity-this.weatherIntensity)*Math.min(1,e*.85);const l=Math.round(this.weatherIntensity*this.snowCount);if(this.snowGeo.setDrawRange(0,l),this.snowMat.opacity=Math.min(.85,this.weatherIntensity*.9),this.snowMat.size=.48+this.weatherIntensity*.24,l>0){const c=this.snowGeo.attributes.position.array,u=1.6+this.weatherIntensity*5.2,d=1+this.weatherIntensity*.85;for(let h=0;h<l;h++){let f=c[h*3],m=c[h*3+1],_=c[h*3+2];m-=(4.4+h%5*.65)*d*e,f+=(Math.sin(m*.25+h)*1.4-u)*e,f-i.x>57?f-=114:f-i.x<-57&&(f+=114),m-i.y>31?m-=62:m-i.y<-31&&(m+=62),_-i.z>57?_-=114:_-i.z<-57&&(_+=114),c[h*3]=f,c[h*3+1]=m,c[h*3+2]=_}this.snowGeo.attributes.position.needsUpdate=!0}if(this._trailTimer+=e,this._trailTimer>=.024&&!t.crashed){this._trailTimer=0;const c=this.trailPts[this.trailHead];c.x=i.x,c.y=i.y-.72,c.z=i.z,this.trailHead=(this.trailHead+1)%this.trailMax,this.trailCount<this.trailMax&&this.trailCount++;const u=this.trailGeo.attributes.position.array,d=this.trailCount<this.trailMax?0:this.trailHead;for(let h=0;h<this.trailCount;h++){const f=this.trailPts[(d+h)%this.trailMax];u[h*3]=f.x,u[h*3+1]=f.y,u[h*3+2]=f.z}this.trailGeo.attributes.position.needsUpdate=!0,this.trailGeo.setDrawRange(0,this.trailCount),t.state==="GRINDING"?(this.trailMat.color.setHex(t.railType==="log"?14264179:16760379),this.trailMat.opacity=.88):t.state==="SURFING"?(this.trailMat.color.setHex(this.surfSparkColor),this.trailMat.opacity=.85):t.state==="AIRBORNE"&&t.strafeSync>.3?(this.trailMat.color.setHex(5111736),this.trailMat.opacity=.72):(this.trailMat.color.setHex(14085887),this.trailMat.opacity=.38)}}}class Jm{constructor(){this.ctx=null,this.enabled=!0,this.initialized=!1,this.windGain=null,this.windFilter=null,this.carveGain=null,this.carveFilter=null,this.surfGain=null,this.surfOsc1=null,this.surfOsc2=null}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.5:0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let l=0;l<e;l++)n[l]=Math.random()*2-1;const r=this.ctx.createBufferSource();r.buffer=i,r.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=320,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,r.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),r.start();const a=this.ctx.createBufferSource();a.buffer=i,a.loop=!0,this.carveFilter=this.ctx.createBiquadFilter(),this.carveFilter.type="bandpass",this.carveFilter.frequency.value=1300,this.carveFilter.Q.value=1.4,this.carveGain=this.ctx.createGain(),this.carveGain.gain.value=0,a.connect(this.carveFilter),this.carveFilter.connect(this.carveGain),this.carveGain.connect(this.masterGain),a.start(),this.surfOsc1=this.ctx.createOscillator(),this.surfOsc2=this.ctx.createOscillator(),this.surfOsc1.type="triangle",this.surfOsc2.type="sine",this.surfOsc1.frequency.value=220,this.surfOsc2.frequency.value=330;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=950,this.surfGain=this.ctx.createGain(),this.surfGain.gain.value=0,this.surfOsc1.connect(o),this.surfOsc2.connect(o),o.connect(this.surfGain),this.surfGain.connect(this.masterGain),this.surfOsc1.start(),this.surfOsc2.start(),this.initialized=!0}setEnabled(t){this.enabled=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.05)}updateContinuous(t,e){if(!this.initialized||!this.ctx)return;const i=this.ctx.currentTime;if(!e||t.crashed){this.windGain.gain.setTargetAtTime(0,i,.12),this.carveGain.gain.setTargetAtTime(0,i,.08),this.surfGain.gain.setTargetAtTime(0,i,.08);return}const n=Math.min(1,t.speed/82);if(this.windGain.gain.setTargetAtTime(.03+n*.24,i,.08),this.windFilter.frequency.setTargetAtTime(240+n*1650,i,.08),t.state==="GRINDING"){const r=t.railType==="log";this.carveGain.gain.setTargetAtTime(.16,i,.04),this.carveFilter.frequency.setTargetAtTime(r?750:3200,i,.04);const a=r?145+n*60:410+n*190;this.surfOsc1.frequency.setTargetAtTime(a,i,.05),this.surfOsc2.frequency.setTargetAtTime(a*(r?1.2:1.5),i,.05),this.surfGain.gain.setTargetAtTime(r?.07:.11,i,.05)}else if(t.state==="GROUND"){const r=.2+Math.abs(t.carveLean)*.8;this.carveGain.gain.setTargetAtTime(n*r*.18,i,.05),this.carveFilter.frequency.setTargetAtTime(900+r*1400,i,.05),this.surfGain.gain.setTargetAtTime(0,i,.08)}else if(t.state==="SURFING"){const r=.45+t.strafeSync*.55;this.carveGain.gain.setTargetAtTime(n*.11,i,.05),this.carveFilter.frequency.setTargetAtTime(2400+n*1400,i,.05);const a=185+n*240+t.strafeSync*65;this.surfOsc1.frequency.setTargetAtTime(a,i,.06),this.surfOsc2.frequency.setTargetAtTime(a*1.498,i,.06),this.surfGain.gain.setTargetAtTime(.05+r*.12,i,.06)}else if(this.carveGain.gain.setTargetAtTime(0,i,.06),t.strafeSync>.25){const r=320+n*220;this.surfOsc1.frequency.setTargetAtTime(r,i,.06),this.surfOsc2.frequency.setTargetAtTime(r*1.25,i,.06),this.surfGain.gain.setTargetAtTime(t.strafeSync*.06,i,.08)}else this.surfGain.gain.setTargetAtTime(0,i,.08)}_playTone(t,e,i,n="sine",r=.16,a=0){if(!this.initialized||!this.enabled||!this.ctx)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+i),c.gain.setValueAtTime(.001,o),c.gain.linearRampToValueAtTime(r,o+.015),c.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c),c.connect(this.masterGain),l.start(o),l.stop(o+i+.02)}playJump(){this._playTone(150,320,.14,"triangle",.15)}playSurfCatch(t=1){const e=360*Math.pow(1.08,Math.min(t,6));this._playTone(e,e*1.25,.18,"sine",.16,0),this._playTone(e*1.5,e*1.5,.22,"triangle",.12,.05)}playRingBoost(){this._playTone(523.25,587.33,.14,"sine",.18,0),this._playTone(659.25,783.99,.18,"sine",.16,.05),this._playTone(1046.5,1174.6,.28,"triangle",.14,.1)}playTrickPop(){this._playTone(440,660,.11,"sine",.11)}playRailLock(t="steel"){t==="log"?this._playTone(170,120,.11,"triangle",.18,0):(this._playTone(620,880,.09,"triangle",.16,0),this._playTone(1240,960,.11,"sine",.1,.02))}playTrailGate(t=1){const e=[523.25,587.33,659.25,783.99,880,1046.5,1174.66],i=e[Math.min(t-1,e.length-1)];this._playTone(i,i*1.06,.14,"triangle",.14,0),this._playTone(i*1.5,i*1.5,.16,"sine",.08,.04)}playTrickBanked(t=1){const e=[392,493.88,587.33,783.99],i=Math.min(1.4,.95+t*.08);e.forEach((n,r)=>{this._playTone(n*i,n*i,.2,"triangle",.13,r*.045)})}playCrash(){this._playTone(140,36,.38,"sawtooth",.25),this._playTone(90,28,.45,"triangle",.22,.04)}}const sl="alpine_surf_records_v1";class jm{constructor(){this.currentMapId="glacier",this.graphicsMode="enhanced",this.el={hud:document.getElementById("hud"),menuOverlay:document.getElementById("menu-overlay"),pauseOverlay:document.getElementById("pause-overlay"),crashOverlay:document.getElementById("crash-overlay"),speedVignette:document.getElementById("speed-vignette"),speedLines:document.getElementById("speed-lines"),score:document.getElementById("hud-score"),best:document.getElementById("hud-best"),distance:document.getElementById("hud-distance"),mult:document.getElementById("hud-mult"),mapTag:document.getElementById("hud-map-tag"),riderTag:document.getElementById("hud-rider-tag"),surfBadge:document.getElementById("surf-badge"),surfBadgeText:document.getElementById("surf-badge-text"),stagePill:document.getElementById("stage-pill"),trickBanner:document.getElementById("trick-banner"),trickPoints:document.getElementById("trick-points"),trickNames:document.getElementById("trick-names"),railPopMeter:document.getElementById("rail-pop-meter"),railPopKey:document.getElementById("rail-pop-key"),railPopStatus:document.getElementById("rail-pop-status"),railPopFill:document.getElementById("rail-pop-fill"),railPopMarker:document.getElementById("rail-pop-marker"),eventFeed:document.getElementById("event-feed"),speedKmh:document.getElementById("hud-speed-kmh"),speedUps:document.getElementById("hud-speed-ups"),speedBar:document.getElementById("hud-speed-bar"),syncLabel:document.getElementById("hud-sync-label"),syncFill:document.getElementById("hud-sync-fill"),kvQ:document.getElementById("kv-q"),kvA:document.getElementById("kv-a"),kvW:document.getElementById("kv-w"),kvS:document.getElementById("kv-s"),kvD:document.getElementById("kv-d"),kvE:document.getElementById("kv-e"),kvSp:document.getElementById("kv-sp"),mouseLockHint:document.getElementById("mouse-lock-hint"),controlsMini:document.getElementById("controls-mini"),menuBestScore:document.getElementById("menu-best-score"),menuTopSpeed:document.getElementById("menu-top-speed"),btnRiderSnowboard:document.getElementById("btn-rider-snowboard"),btnRiderSkier:document.getElementById("btn-rider-skier"),btnGraphicsToggle:document.getElementById("btn-graphics-toggle"),btnSoundToggle:document.getElementById("btn-sound-toggle"),crashReason:document.getElementById("crash-reason"),crashHeadline:document.getElementById("crash-headline"),crashScore:document.getElementById("crash-score"),crashDistance:document.getElementById("crash-distance"),crashSpeed:document.getElementById("crash-speed"),crashCombo:document.getElementById("crash-combo"),newRecordBadge:document.getElementById("new-record-badge")},this.records=this._loadRecords(),this.syncMenuRecords()}_loadRecords(){const t={bestScore:0,topSpeedKmh:0,maps:{}};try{const e=localStorage.getItem(sl);if(e){const i=JSON.parse(e);t.bestScore=i.bestScore||0,t.topSpeedKmh=i.topSpeedKmh||0,t.maps=i.maps||{},!t.maps.glacier&&t.bestScore>0&&(t.maps.glacier={bestScore:t.bestScore,topSpeedKmh:t.topSpeedKmh})}}catch{}for(const e of jo)t.maps[e]||(t.maps[e]={bestScore:0,topSpeedKmh:0});return t}_saveRecords(){try{localStorage.setItem(sl,JSON.stringify(this.records))}catch{}}getMapRecord(t=this.currentMapId){return this.records.maps[t]||(this.records.maps[t]={bestScore:0,topSpeedKmh:0}),this.records.maps[t]}setSelectedMap(t){this.currentMapId=t;const e=pe[t]||pe.glacier;this.el.mapTag&&(this.el.mapTag.textContent=e.name),document.querySelectorAll(".map-card").forEach(i=>{i.classList.toggle("active",i.dataset.map===t)}),this.syncMenuRecords()}syncMenuRecords(){const t=this.getMapRecord(this.currentMapId);this.el.menuBestScore.textContent=Math.floor(t.bestScore).toLocaleString(),this.el.menuTopSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.best.textContent=Math.floor(t.bestScore).toLocaleString();for(const e of jo){const i=document.querySelector(`[data-map-best="${e}"]`);i&&(i.textContent=Math.floor(this.getMapRecord(e).bestScore).toLocaleString())}}setSelectedRider(t){this.el.btnRiderSnowboard.classList.toggle("active",t==="snowboard"),this.el.btnRiderSkier.classList.toggle("active",t==="skier"),this.el.riderTag.textContent=t==="skier"?"SKIER":"SNOWBOARD"}setSoundButton(t){this.el.btnSoundToggle.textContent=t?"🔊 AUDIO ON":"🔇 AUDIO OFF"}setGraphicsMode(t){const e=t==="classic"?"classic":"enhanced",i=e==="enhanced";this.graphicsMode=e,this.el.btnGraphicsToggle&&(this.el.btnGraphicsToggle.textContent=i?"✨ ENHANCED GFX":"🧱 CLASSIC GFX",this.el.btnGraphicsToggle.classList.toggle("is-enhanced",i)),this.el.speedLines&&(this.el.speedLines.classList.toggle("enhanced",i),i||(this.el.speedLines.style.opacity="0")),this.el.hud&&(this.el.hud.classList.toggle("gfx-enhanced",i),this.el.hud.classList.toggle("gfx-classic",!i)),document.body.classList.toggle("gfx-enhanced",i),document.body.classList.toggle("gfx-classic",!i)}showScreen(t){this.el.menuOverlay.classList.toggle("hidden",t!=="menu"),this.el.pauseOverlay.classList.toggle("hidden",t!=="paused"),this.el.crashOverlay.classList.toggle("hidden",t!=="crashed"),this.el.hud.classList.toggle("hidden",t==="menu"),t==="menu"&&(this.syncMenuRecords(),this.el.speedVignette.style.opacity="0",this.el.speedLines&&(this.el.speedLines.style.opacity="0"))}setPointerLocked(t){this.el.mouseLockHint.classList.toggle("locked",t),this.el.mouseLockHint.textContent=t?"Mouse Surf LOCKED (ESC to release)":"Click canvas for Mouse Surf"}toggleControlsHint(){this.el.controlsMini.classList.toggle("hidden")}pushToast(t,e="cyan"){const i=document.createElement("div");for(i.className=`event-toast ${e}`,i.textContent=t,this.el.eventFeed.appendChild(i);this.el.eventFeed.children.length>4;)this.el.eventFeed.removeChild(this.el.eventFeed.firstChild);setTimeout(()=>{i.remove()},1400)}showCrashSummary(t){const e=Math.floor(t.score),i=this.getMapRecord(this.currentMapId),n=e>i.bestScore&&e>0;e>i.bestScore&&(i.bestScore=e),t.topSpeedKmh>i.topSpeedKmh&&(i.topSpeedKmh=t.topSpeedKmh),e>this.records.bestScore&&(this.records.bestScore=e),t.topSpeedKmh>this.records.topSpeedKmh&&(this.records.topSpeedKmh=t.topSpeedKmh),this._saveRecords();const r=(pe[this.currentMapId]||pe.glacier).name,a=["YARD SALE!","POWDER NAP!","TOMAHAWKED!","EDGE CAUGHT!"];this.el.crashReason.textContent=`${r} · ${t.crashReason||"WIPEOUT"}`,this.el.crashHeadline.textContent=a[e%a.length],this.el.crashScore.textContent=e.toLocaleString(),this.el.crashDistance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.crashSpeed.textContent=`${Math.round(t.topSpeedKmh)} km/h`,this.el.crashCombo.textContent=t.bestCombo.toLocaleString(),this.el.newRecordBadge.classList.toggle("hidden",!n),this.showScreen("crashed")}update(t,e,i=null){const n=Math.floor(t.score),r=this.getMapRecord(this.currentMapId);if(this.el.score.textContent=n.toLocaleString(),this.el.best.textContent=Math.max(n,Math.floor(r.bestScore)).toLocaleString(),this.el.distance.textContent=`${Math.floor(t.distance).toLocaleString()} m`,this.el.mult.textContent=`${t.comboMultiplier.toFixed(1)}x`,this.el.stagePill)if(i){this.el.stagePill.classList.remove("hidden");const d=i.weather==="medium"?" · ❄️ SNOWFALL":i.weather==="light"?" · 🌨️ FLURRIES":"";if(i.staged){const h=i.zone==="surf";if(this.el.stagePill.classList.toggle("is-surf",h),h){const f=i.surfTheme==="LAVA RIFT"?"🔥":i.surfTheme==="NEON VOID"?"⚡":i.surfTheme==="AURORA ABYSS"?"🌌":"☁️";this.el.stagePill.textContent=`${f} LV.${i.stageNum} · ${i.surfTheme}${d}`}else{const f=i.downhillTheme||"DOWNHILL",m=f==="TERRAIN PARK"?"🏂":f==="BOULDER RUN"?"🪨":f==="POWDER BOWL"?"🏔️":f==="CHUTE SLALOM"?"❄️":"🌲";this.el.stagePill.textContent=`${m} LV.${i.stageNum} · ${f}${d}`}}else this.el.stagePill.classList.toggle("is-surf",i.stageNum>=3),this.el.stagePill.textContent=`⛰️ ZONE LV.${i.stageNum}${d}`}else this.el.stagePill.classList.add("hidden");const a=Math.round(t.speed*3.6),o=Math.round(t.speed*re.UPS_SCALE);this.el.speedKmh.textContent=a,this.el.speedUps.textContent=o;const l=Math.min(100,t.speed/76*100);this.el.speedBar.style.width=`${l}%`;const c=Math.max(0,Math.min(1,(t.speed-36)/38));if(this.el.speedVignette.style.opacity=c.toFixed(2),this.el.speedLines)if(this.graphicsMode==="enhanced"&&a>54){const d=Math.max(0,Math.min(.55,(a-54)/210));this.el.speedLines.style.opacity=d.toFixed(2)}else this.el.speedLines.style.opacity="0";if(t.state==="GRINDING"){if(this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent=`${t.railType==="log"?"🪵":"⚡"} ${t.railLabel||"RAIL GRIND"} · POP TO EXIT`,this.el.railPopMeter){const d=Math.max(0,Math.min(1,t.railProgress||0)),h=(d*100).toFixed(1),f=d>=.7,m=d>=.45&&!f;this.el.railPopMeter.classList.remove("hidden"),this.el.railPopMeter.classList.toggle("in-perfect",f),this.el.railPopMeter.classList.toggle("in-good",m),this.el.railPopKey.textContent=e.isMobile?"POP":"SPACE",this.el.railPopStatus.textContent=f?"★ PERFECT!":m?"GOOD!":"WAIT...",this.el.railPopFill.style.width=`${h}%`,this.el.railPopMarker.style.left=`${h}%`}}else if(t.state==="SURFING"){this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden");const d=e.isMobile?t.surfFaceSide>0?"HOLD LEFT ◀":"HOLD RIGHT ▶":t.surfFaceSide>0?"HOLD A ◀":"HOLD D ▶";this.el.surfBadgeText.textContent=t.strafeSync>.45?`SURF LOCKED · ${d}`:`SURF RAMP · ${d}`}else t.state==="AIRBORNE"&&t.strafeSync>.45?(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.remove("hidden"),this.el.surfBadgeText.textContent="AIR-STRAFE BOOST"):(this.el.railPopMeter&&this.el.railPopMeter.classList.add("hidden"),this.el.surfBadge.classList.add("hidden"));if(t.state==="GRINDING"&&t.grindPoints>15){this.el.trickBanner.classList.remove("hidden");const d=Math.round(t.grindPoints*t.comboMultiplier);this.el.trickPoints.textContent=`+${d.toLocaleString()}`,this.el.trickNames.textContent=t.railLabel||(t.railType==="log"?"FOREST LOG SLIDE":"PARK RAIL GRIND")}else{const d=t.getLiveTrickSummary();d?(this.el.trickBanner.classList.remove("hidden"),this.el.trickPoints.textContent=`+${d.points.toLocaleString()}`,this.el.trickNames.textContent=d.labels.slice(-3).join(" · ")):this.el.trickBanner.classList.add("hidden")}const u=Math.round(t.strafeSync*100);this.el.syncFill.style.width=`${u}%`,t.state==="GRINDING"?this.el.syncLabel.textContent=t.railType==="log"?"LOG GRIND":"RAIL GRIND":t.state==="SURFING"?this.el.syncLabel.textContent=u>50?"RAMP LOCK":"STRAFE IN":t.state==="AIRBORNE"?this.el.syncLabel.textContent=u>35?`AIR SYNC ${u}%`:"AIRBORNE":this.el.syncLabel.textContent=t.tuckAmount>.5?"TUCKING":"CARVING",this.el.kvQ.classList.toggle("active",e.turnLeft),this.el.kvA.classList.toggle("active",e.left),this.el.kvW.classList.toggle("active",e.forward),this.el.kvS.classList.toggle("active",e.back),this.el.kvD.classList.toggle("active",e.right),this.el.kvE.classList.toggle("active",e.turnRight),this.el.kvSp.classList.toggle("active",e.jump)}}class Qm{constructor(t,e){this.canvas=t,this.onModeChange=e,this.isMobile=this._detectMobile(),this.enabled=!1,this.stickTouchId=null,this.anchorX=0,this.anchorY=0,this.axisX=0,this.axisY=0,this.hasTouchedOnce=!1,this.lastTapTime=0,this.jumpQueued=!1,this.popHeld=!1,this.grabHeld=!1,this.maxRadius=56,this.deadzone=8,this.appEl=document.getElementById("app")||document.body,this.padEl=document.getElementById("touch-pad-visual"),this.knobEl=document.getElementById("touch-knob"),this.actionBtnsEl=document.getElementById("mobile-action-btns"),this.hintEl=document.getElementById("mobile-touch-hint"),this.btnPop=document.getElementById("btn-touch-pop"),this.btnGrab=document.getElementById("btn-touch-grab"),this._applyBodyClass(),this._bindEvents()}_detectMobile(){const t=window.matchMedia&&(window.matchMedia("(any-pointer: coarse)").matches||window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches),e=!!(navigator.userAgentData&&navigator.userAgentData.mobile),i=(navigator.maxTouchPoints||0)>0||"ontouchstart"in window,n=/Android|Pixel|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent||"");return!!(t||e||n||i&&Math.min(window.innerWidth,window.innerHeight)<=1024)}_applyBodyClass(){document.body.classList.toggle("is-mobile",this.isMobile),document.body.classList.toggle("force-desktop",!this.isMobile)}setMobileMode(t){this.isMobile!==t&&(this.isMobile=t,this._applyBodyClass(),this.setPlaying(this.enabled),this.onModeChange&&this.onModeChange(this.isMobile))}_activateMobileMode(){this.isMobile||this.setMobileMode(!0)}setPlaying(t){this.enabled=t,t||this.resetStick();const e=t&&this.isMobile;this.actionBtnsEl&&this.actionBtnsEl.classList.toggle("hidden",!e),this.hintEl&&this.hintEl.classList.toggle("hidden",!e||this.hasTouchedOnce)}resetStick(){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.popHeld=!1,this.grabHeld=!1,this.jumpQueued=!1,this.padEl&&this.padEl.classList.add("hidden"),this.btnPop&&this.btnPop.classList.remove("pressed"),this.btnGrab&&this.btnGrab.classList.remove("pressed")}_isInteractiveTarget(t){return!t||typeof t.closest!="function"?!1:!!t.closest("button, .overlay, .mobile-hud-actions, .mobile-action-btns")}_bindEvents(){window.addEventListener("touchstart",()=>this._activateMobileMode(),{passive:!0}),window.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&this._activateMobileMode()},{passive:!0}),this.appEl.addEventListener("touchstart",e=>{if(this._activateMobileMode(),!this.enabled||this._isInteractiveTarget(e.target))return;e.preventDefault(),this.hasTouchedOnce||(this.hasTouchedOnce=!0,this.hintEl&&this.hintEl.classList.add("hidden"));const i=performance.now();if(e.changedTouches.length>0&&this.stickTouchId===null){const n=e.changedTouches[0];this.stickTouchId=n.identifier,this.anchorX=n.clientX,this.anchorY=n.clientY,this.axisX=0,this.axisY=0,this._updateVisual(0,0),this.padEl&&this.padEl.classList.remove("hidden"),i-this.lastTapTime<260?(this.jumpQueued=!0,this.lastTapTime=0):this.lastTapTime=i}},{passive:!1}),this.appEl.addEventListener("touchmove",e=>{if(!(!this.enabled||this.stickTouchId===null)){e.preventDefault();for(let i=0;i<e.changedTouches.length;i++){const n=e.changedTouches[i];if(n.identifier!==this.stickTouchId)continue;let r=n.clientX-this.anchorX,a=n.clientY-this.anchorY;const o=Math.hypot(r,a);if(o>this.maxRadius){const c=o-this.maxRadius;this.anchorX+=r/o*c,this.anchorY+=a/o*c,r=n.clientX-this.anchorX,a=n.clientY-this.anchorY}const l=Math.min(o,this.maxRadius);if(l<=this.deadzone)this.axisX=0,this.axisY=0;else{const c=(l-this.deadzone)/(this.maxRadius-this.deadzone),u=r/(l||1),d=a/(l||1);this.axisX=Math.max(-1,Math.min(1,u*c)),this.axisY=Math.max(-1,Math.min(1,-d*c))}this._updateVisual(r,a);break}}},{passive:!1});const t=e=>{if(this.stickTouchId!==null){for(let i=0;i<e.changedTouches.length;i++)if(e.changedTouches[i].identifier===this.stickTouchId){this.stickTouchId=null,this.axisX=0,this.axisY=0,this.padEl&&this.padEl.classList.add("hidden");break}}};if(window.addEventListener("touchend",t,{passive:!0}),window.addEventListener("touchcancel",t,{passive:!0}),this.btnPop){this.btnPop.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.popHeld=!0,this.jumpQueued=!0,this.btnPop.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.popHeld=!1,this.btnPop.classList.remove("pressed")};this.btnPop.addEventListener("touchend",e,{passive:!0}),this.btnPop.addEventListener("touchcancel",e,{passive:!0})}if(this.btnGrab){this.btnGrab.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),this.grabHeld=!0,this.btnGrab.classList.add("pressed")},{passive:!1});const e=i=>{i.stopPropagation(),this.grabHeld=!1,this.btnGrab.classList.remove("pressed")};this.btnGrab.addEventListener("touchend",e,{passive:!0}),this.btnGrab.addEventListener("touchcancel",e,{passive:!0})}}_updateVisual(t,e){!this.padEl||!this.knobEl||(this.padEl.style.left=`${this.anchorX}px`,this.padEl.style.top=`${this.anchorY}px`,this.knobEl.style.transform=`translate(${t}px, ${e}px)`)}consumeJump(){const t=this.jumpQueued;return this.jumpQueued=!1,t}}const $l="alpine_surf_graphics_v1",rl={"TIMBERLINE GLADES":{top:1461908,mid:7125229,horizon:16769202,bg:8175081,fog:11195375,fogMul:1,hemiSky:15135999,hemiGround:6059409,hemiInt:.96,sun:16772048,sunInt:1.95,sunDir:[.46,.36,-.81],aurora:!1},"TERRAIN PARK":{top:1005240,mid:5813749,horizon:15136255,bg:6733045,fog:12444410,fogMul:.88,hemiSky:15792639,hemiGround:6192542,hemiInt:1.05,sun:16775920,sunInt:2.1,sunDir:[.34,.62,-.71],aurora:!1},"BOULDER RUN":{top:2503272,mid:12411492,horizon:16762493,bg:12087406,fog:14720386,fogMul:1.02,hemiSky:16767164,hemiGround:5849682,hemiInt:.94,sun:16757606,sunInt:2.05,sunDir:[.58,.24,-.78],aurora:!1},"POWDER BOWL":{top:1726105,mid:8571378,horizon:15399167,bg:9490677,fog:12773114,fogMul:.94,hemiSky:15137023,hemiGround:6195627,hemiInt:1.06,sun:15923967,sunInt:1.92,sunDir:[-.36,.52,-.77],aurora:!1},"CHUTE SLALOM":{top:794954,mid:2247813,horizon:8037583,bg:2444157,fog:4550300,fogMul:1.12,hemiSky:10405631,hemiGround:2572126,hemiInt:.88,sun:13362175,sunInt:1.48,sunDir:[-.48,.28,-.83],aurora:!1},"CLOUD CHASM":{top:1860536,mid:7718903,horizon:16774628,bg:9097463,fog:13232378,fogMul:.78,hemiSky:16120831,hemiGround:9418966,hemiInt:1.1,sun:16774880,sunInt:2.08,sunDir:[.28,.48,-.83],aurora:!1},"NEON VOID":{top:591652,mid:2495570,horizon:10891147,bg:1773371,fog:3545438,fogMul:1,hemiSky:9224959,hemiGround:4856417,hemiInt:.92,sun:16747744,sunInt:1.55,sunDir:[.22,.26,-.94],aurora:!1},"LAVA RIFT":{top:2034456,mid:8003358,horizon:16743209,bg:6035996,fog:9515298,fogMul:1.08,hemiSky:16757632,hemiGround:5511186,hemiInt:.96,sun:16749629,sunInt:1.95,sunDir:[.42,.22,-.88],aurora:!1},"AURORA ABYSS":{top:200476,mid:600635,horizon:1797483,bg:533040,fog:998218,fogMul:.98,hemiSky:9437151,hemiGround:1587274,hemiInt:.94,sun:7602132,sunInt:1.48,sunDir:[-.25,.34,-.91],aurora:!0},"HALFPIPE CANYON":{top:1724316,mid:14719594,horizon:16767400,bg:14262908,fog:15251600,fogMul:.96,hemiSky:16770764,hemiGround:7230532,hemiInt:.98,sun:16765082,sunInt:2,sunDir:[.5,.4,-.77],aurora:!1},"RAIL YARD":{top:2375802,mid:8365780,horizon:14674162,bg:9087176,fog:11847384,fogMul:.9,hemiSky:15397114,hemiGround:5925504,hemiInt:1,sun:16774368,sunInt:1.9,sunDir:[.3,.55,-.78],aurora:!1},"GLACIER MOGULS":{top:1007528,mid:7328498,horizon:15138047,bg:8838388,fog:12447480,fogMul:.92,hemiSky:14744575,hemiGround:5936816,hemiInt:1.08,sun:15793407,sunInt:2,sunDir:[-.3,.5,-.81],aurora:!1},"MEGA AIRLINE":{top:675008,mid:5223679,horizon:16777215,bg:6077695,fog:13495039,fogMul:.8,hemiSky:16317695,hemiGround:8037580,hemiInt:1.12,sun:16777215,sunInt:2.3,sunDir:[.2,.75,-.63],aurora:!1},"BIRCH RUN":{top:2775702,mid:14725232,horizon:16769696,bg:13611128,fog:14731416,fogMul:1,hemiSky:16773328,hemiGround:8022600,hemiInt:.98,sun:16767120,sunInt:1.98,sunDir:[.55,.32,-.77],aurora:!1},"NIGHT SLALOM":{top:265252,mid:1192042,horizon:4880568,bg:926800,fog:1850480,fogMul:1.1,hemiSky:10273023,hemiGround:1715276,hemiInt:.86,sun:12113151,sunInt:1.4,sunDir:[-.4,.4,-.82],aurora:!0},"SKY BRIDGE":{top:3829440,mid:16759178,horizon:16770216,bg:15775888,fog:16767144,fogMul:.8,hemiSky:16773336,hemiGround:11569784,hemiInt:1.08,sun:16767114,sunInt:2.1,sunDir:[.3,.42,-.85],aurora:!1},"CRYSTAL CANYON":{top:1707850,mid:5913264,horizon:8052976,bg:3811964,fog:5917336,fogMul:.95,hemiSky:13680895,hemiGround:3811944,hemiInt:.98,sun:15251711,sunInt:1.7,sunDir:[-.3,.45,-.84],aurora:!1},"STORM ABYSS":{top:461338,mid:1976912,horizon:4876952,bg:1317944,fog:2766936,fogMul:1.05,hemiSky:8035544,hemiGround:1712704,hemiInt:.85,sun:9230591,sunInt:1.35,sunDir:[.1,.3,-.95],aurora:!1},"GOLDEN SPIRAL":{top:3809376,mid:12607532,horizon:16758848,bg:12083248,fog:14714944,fogMul:.96,hemiSky:16763024,hemiGround:6961704,hemiInt:.98,sun:16754248,sunInt:2.05,sunDir:[.55,.2,-.81],aurora:!1},"ZERO-G RINGS":{top:131598,mid:1314922,horizon:2779802,bg:526394,fog:1315930,fogMul:1,hemiSky:10529023,hemiGround:1710666,hemiInt:.9,sun:12099839,sunInt:1.5,sunDir:[-.2,.35,-.91],aurora:!0}};function t0(){try{const s=localStorage.getItem($l);if(s==="classic"||s==="enhanced")return s}catch{}return"enhanced"}class e0{constructor(){var t,e,i,n;this.canvas=document.getElementById("game-canvas"),this.gameState="menu",this.selectedRider="snowboard",this.selectedMap="gauntlet",this.graphicsMode=t0(),this.currentEnvMap=null,this._activeMoodKey=null,this._targetTop=new gt,this._targetMid=new gt,this._targetHorizon=new gt,this._targetBg=new gt,this._targetFog=new gt,this._targetHemiSky=new gt,this._targetHemiGround=new gt,this._targetSun=new gt,this._targetSunDir=new D(.46,.36,-.81).normalize(),this._curSunDir=new D(.46,.36,-.81).normalize(),this.touch=new Qm(this.canvas,r=>{this._applyMobilePerformanceTuning(),this._syncModeButton(r)}),this._initRendererAndScene(),this._initLightingAndSky(),this._initPostProcessing(),this.terrain=new Wm(this.scene),this.course=new qm(this.scene,this.terrain),this.physics=new Km(this.terrain,this.course),this.rider=new Zm(this.scene),this.particles=new $m(this.scene),this.sound=new Jm,this.hud=new jm,this.keys=new Set,this.mouseButtons=new Set,this.mouseDeltaX=0,this.jumpQueued=!1,this.pointerLocked=!1,this.camPos=new D(0,12,16),this.camLookAt=new D(0,0,-25),this.camRoll=0,this.menuOrbitAngle=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeDuration=.001,this.camShakeMag=0,this.camShakePhase=0,this._bindPhysicsEvents(),this._bindInputs(),this._bindUI(),(t=this.terrain)!=null&&t.setGraphicsMode&&this.terrain.setGraphicsMode(this.graphicsMode),(e=this.course)!=null&&e.setGraphicsMode&&this.course.setGraphicsMode(this.graphicsMode),(i=this.particles)!=null&&i.setGraphicsMode&&this.particles.setGraphicsMode(this.graphicsMode),(n=this.hud)!=null&&n.setGraphicsMode&&this.hud.setGraphicsMode(this.graphicsMode),this._applyMapTheme(pe[this.selectedMap]),this.hud.setSelectedMap(this.selectedMap),this.course.reset(),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.lastTime=performance.now(),this.accumulator=0,this.fixedDt=1/120,requestAnimationFrame(r=>this._loop(r))}_initRendererAndScene(){this.renderer=new qp({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"});const t=this.touch.isMobile?1.5:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ll,this.renderer.toneMapping=Sa,this.renderer.toneMappingExposure=1.12,this.scene=new Wl,this.scene.background=new gt(8963050),this.scene.fog=new Da(10408176,.0024),this.camera=new Be(66,window.innerWidth/window.innerHeight,.2,1100);const e=()=>{const i=window.innerWidth,n=window.innerHeight,r=this.touch.isMobile?1.5:2,a=Math.min(window.devicePixelRatio||1,r);this.camera.aspect=i/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(a),this.renderer.setSize(i,n),this.composer&&(this.composer.setPixelRatio(a),this.composer.setSize(i,n)),this.bloomPass&&this.bloomPass.setSize(i,n)};window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,120))}_initPostProcessing(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.5:2;this.composer=new Sm(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),this.composer.setSize(t,e);const n=new ym(this.scene,this.camera);this.composer.addPass(n),this.bloomPass=new Ln(new yt(t,e),.24,.38,.86),this.composer.addPass(this.bloomPass),this.outputPass=new Tm,this.composer.addPass(this.outputPass)}_initLightingAndSky(){const t=new Ys(850,32,20),e=new ve({side:Ae,depthWrite:!1,uniforms:{topColor:{value:new gt(1461388)},midColor:{value:new gt(8045035)},horizonColor:{value:new gt(16769474)},uSunDir:{value:this._curSunDir.clone()},uSunColor:{value:new gt(16773596)},uEnhanced:{value:this.graphicsMode==="enhanced"?1:0},uTime:{value:0}},vertexShader:`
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
      `});this.skyMat=e,this.skyDome=new it(t,e),this.scene.add(this.skyDome),this._initAurora(),this.hemiLight=new um(14414079,6061219,.95),this.scene.add(this.hemiLight),this.sunLight=new pm(16773596,1.85),this.sunLight.castShadow=!0;const i=this.touch.isMobile?1024:2048;this.sunLight.shadow.mapSize.width=i,this.sunLight.shadow.mapSize.height=i,this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const n=85;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}_initAurora(){const t=new In(520,90,32,4);this.auroraMat=new ve({transparent:!0,depthWrite:!1,side:Ce,blending:Kn,uniforms:{uTime:{value:0}},vertexShader:`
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
      `}),this.auroraMesh=new it(t,this.auroraMat),this.auroraMesh.visible=!1,this.scene.add(this.auroraMesh)}_updateSkyEnvMap(t){const e=this.currentEnvMap;if(this.graphicsMode!=="enhanced"){this.scene.environment=null,this.currentEnvMap=null,e&&typeof e.dispose=="function"&&e.dispose();return}const i=Im(this.renderer,{top:t.top,mid:t.mid,horizon:t.horizon,sun:t.sun});this.scene.environment=i,this.currentEnvMap=i,e&&e!==i&&typeof e.dispose=="function"&&e.dispose()}_applyLightingAndEnv(t){const e=t.sky,i=t.lights;this._activeMoodKey=null,this.scene.background.setHex(e.bg),this.scene.fog.color.setHex(e.fog),this.scene.fog.density=e.fogDensity,this.skyMat&&(this.skyMat.uniforms.topColor.value.setHex(e.top),this.skyMat.uniforms.midColor.value.setHex(e.mid),this.skyMat.uniforms.horizonColor.value.setHex(e.horizon),this.skyMat.uniforms.uSunColor.value.setHex(i.sun),this._curSunDir.set(.46,.36,-.81).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.setHex(i.hemiSky),this.hemiLight.groundColor.setHex(i.hemiGround),this.hemiLight.intensity=i.hemiInt),this.sunLight&&(this.sunLight.color.setHex(i.sun),this.sunLight.intensity=i.sunInt),this.auroraMesh&&(this.auroraMesh.visible=!!t.aurora),this._updateSkyEnvMap({top:e.top,mid:e.mid,horizon:e.horizon,sun:i.sun})}_getCurrentMoodPalette(){var r,a;const t=pe[this.selectedMap]||pe.gauntlet;if(this.graphicsMode!=="enhanced"||t.mode!=="staged")return{key:null,mood:null,fogMul:1};const e=this.course?this.course.getChunkAtZ(this.physics.pos.z):null;let i="TIMBERLINE GLADES";if(e)i=e.kind==="surf"?e.surfTheme:e.downhillTheme;else if((r=this.course)!=null&&r.chunkLock){const o=this.course.chunkLock,l=o.kind==="surf"?ti.surf:ti.downhill;i=((a=l[o.themeIdx%l.length])==null?void 0:a.name)||i}const n=rl[i]||rl["TIMBERLINE GLADES"];return{key:i,mood:n,fogMul:n.fogMul||1}}_updateStageLighting(t,e=!1){const{key:i,mood:n,fogMul:r}=this._getCurrentMoodPalette();if(!n)return r;const a=e?1:1-Math.exp(-1.15*t);return this._targetTop.setHex(n.top),this._targetMid.setHex(n.mid),this._targetHorizon.setHex(n.horizon),this._targetBg.setHex(n.bg),this._targetFog.setHex(n.fog),this._targetHemiSky.setHex(n.hemiSky),this._targetHemiGround.setHex(n.hemiGround),this._targetSun.setHex(n.sun),this._targetSunDir.set(n.sunDir[0],n.sunDir[1],n.sunDir[2]).normalize(),this.scene.background.lerp(this._targetBg,a),this.scene.fog.color.lerp(this._targetFog,a),this.skyMat&&(this.skyMat.uniforms.topColor.value.lerp(this._targetTop,a),this.skyMat.uniforms.midColor.value.lerp(this._targetMid,a),this.skyMat.uniforms.horizonColor.value.lerp(this._targetHorizon,a),this.skyMat.uniforms.uSunColor.value.lerp(this._targetSun,a),this._curSunDir.lerp(this._targetSunDir,a).normalize(),this.skyMat.uniforms.uSunDir.value.copy(this._curSunDir)),this.hemiLight&&(this.hemiLight.color.lerp(this._targetHemiSky,a),this.hemiLight.groundColor.lerp(this._targetHemiGround,a),this.hemiLight.intensity+=(n.hemiInt-this.hemiLight.intensity)*a),this.sunLight&&(this.sunLight.color.lerp(this._targetSun,a),this.sunLight.intensity+=(n.sunInt-this.sunLight.intensity)*a),this.auroraMesh&&(this.auroraMesh.visible=!!n.aurora),i!==this._activeMoodKey&&(this._activeMoodKey=i,this._updateSkyEnvMap({top:n.top,mid:n.mid,horizon:n.horizon,sun:n.sun})),r}_applyMapTheme(t){this._applyLightingAndEnv(t),this.terrain.setMap(t),this.course.setMap(t),this.particles.setMapTheme(t),this.graphicsMode==="enhanced"&&t.mode==="staged"&&this._updateStageLighting(1,!0)}setGraphicsMode(t,e=!0){const i=t==="classic"?"classic":"enhanced",n=i==="enhanced";if(this.graphicsMode=i,e)try{localStorage.setItem($l,i)}catch{}this.skyMat&&(this.skyMat.uniforms.uEnhanced.value=n?1:0),this.terrain&&typeof this.terrain.setGraphicsMode=="function"&&this.terrain.setGraphicsMode(i),this.course&&typeof this.course.setGraphicsMode=="function"&&this.course.setGraphicsMode(i),this.particles&&typeof this.particles.setGraphicsMode=="function"&&this.particles.setGraphicsMode(i),this.hud&&typeof this.hud.setGraphicsMode=="function"&&this.hud.setGraphicsMode(i),n||(this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0);const r=pe[this.selectedMap]||pe.gauntlet;this._applyLightingAndEnv(r),n&&r.mode==="staged"&&this._updateStageLighting(1,!0),this.gameState==="menu"&&this.terrain&&this.course&&this.physics&&(this.terrain.update(0),this.course.update(0,0),this.rider.update(this.physics,.016),this.particles.update(this.physics,.016))}_triggerCameraDip(t){this.graphicsMode==="enhanced"&&(this.camImpactVel=Math.max(this.camImpactVel,t*5.2))}_triggerCameraShake(t,e){this.graphicsMode==="enhanced"&&(this.camShakeMag=Math.max(this.camShakeMag,t),this.camShakeDuration=Math.max(e,.01),this.camShakeTime=Math.max(this.camShakeTime,e))}_bindPhysicsEvents(){this.physics.onEvent=(t,e)=>{if(t==="jump")this.sound.playJump(),this.particles.burst(this.physics.pos,14,16777215,7);else if(t==="surf_catch"){this.sound.playSurfCatch(e.chain),this.particles.burst(this.physics.pos,22,3729663,11);const i=e.chain>1?`SURF CHAIN x${e.chain}!`:"CLEAN SURF CATCH!";this.hud.pushToast(`${i} +${e.points}`,"cyan")}else if(t==="surf_launch")this.particles.burst(this.physics.pos,18,6484735,10);else if(t==="ring"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,32,16764736,14),this._triggerCameraShake(.13,.18);const i=this.rider.triggerRingTrick();this.hud.pushToast(`${i}! +${e.points}`,"gold")}else if(t==="rail_start")this.sound.playRailLock(e.type),this._triggerCameraShake(.11,.14),this.particles.burst(this.physics.pos,16,e.type==="log"?14264179:16760379,9);else if(t==="rail_end")this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,e.type==="log"?14264179:16760379,10),this.hud.pushToast(`${e.label}! +${e.points.toLocaleString()}`,"gold");else if(t==="rail_pop_bonus")if(e.tier==="perfect"){this.sound.playRingBoost(),this.particles.burst(this.physics.pos,34,5111736,15);const i=this.rider.triggerRingTrick();this.hud.pushToast(`★ PERFECT POP · ${i}! +${e.points.toLocaleString()}`,"mint")}else this.sound.playTrickPop(),this.particles.burst(this.physics.pos,18,3729663,11),this.hud.pushToast(`GOOD POP! +${e.points.toLocaleString()}`,"cyan");else if(t==="trail_gate"){this.sound.playTrailGate(e.streak),this.particles.burst(this.physics.pos,16,5111736,9);const i=e.streak>=3?`TRAIL STREAK x${e.streak}!`:`ON TRAIL x${e.streak}`;this.hud.pushToast(`${i} +${e.points}`,"mint")}else if(t==="stage_transition")if(this.sound.playTrickBanked(2),e.zone==="surf"){const i=e.surfTheme==="LAVA RIFT"?"🔥":e.surfTheme==="NEON VOID"?"⚡":e.surfTheme==="AURORA ABYSS"?"🌌":e.surfTheme==="SKY BRIDGE"?"🌉":e.surfTheme==="CRYSTAL CANYON"?"💎":e.surfTheme==="STORM ABYSS"?"⛈️":e.surfTheme==="GOLDEN SPIRAL"?"🌀":e.surfTheme==="ZERO-G RINGS"?"🪐":"☁️",n=e.surfTheme==="LAVA RIFT"?16734751:e.surfTheme==="NEON VOID"?16732120:e.surfTheme==="AURORA ABYSS"?5111736:3729663;this.particles.burst(this.physics.pos,36,n,15),this.hud.pushToast(`${i} STAGE ${e.stageNum} · ${e.surfTheme||"PURE SURF"}! +${e.bonus}`,e.surfTheme==="LAVA RIFT"?"coral":e.surfTheme==="AURORA ABYSS"?"mint":"cyan")}else{const i=e.downhillTheme||"DOWNHILL",n=i==="TERRAIN PARK"?"🏂":i==="BOULDER RUN"?"🪨":i==="POWDER BOWL"?"🏔️":i==="CHUTE SLALOM"?"❄️":i==="HALFPIPE CANYON"?"🛹":i==="RAIL YARD"?"🛠️":i==="GLACIER MOGULS"?"🧊":i==="MEGA AIRLINE"?"🚀":i==="BIRCH RUN"?"🍂":i==="NIGHT SLALOM"?"🌙":"🌲";this.particles.burst(this.physics.pos,36,16760379,15),this.hud.pushToast(`${n} STAGE ${e.stageNum} · ${i}! +${e.bonus}`,"gold")}else if(t==="zone_level_up")this.sound.playTrickBanked(1.8),this.particles.burst(this.physics.pos,26,16760379,13),this.hud.pushToast(`⚡ ZONE LV.${e.level} · PACE UP! +${e.bonus}`,"gold");else if(t==="trick_pop")this.sound.playTrickPop();else if(t==="trick_banked"){this.sound.playTrickBanked(e.multiplier),this.particles.burst(this.physics.pos,24,5111736,10),this._triggerCameraDip(.46);const i=e.labels.slice(0,2).join(" + ");this.hud.pushToast(`${i||"STYLISH LANDING"} +${e.points.toLocaleString()}`,"mint")}else t==="land_soft"?(this.particles.burst(this.physics.pos,14,15661311,7),this._triggerCameraDip(.28)):t==="crash"&&(this.sound.playCrash(),this.particles.burst(this.physics.pos,48,16777215,16),this.hud.pushToast(e.reason,"coral"),this._exitPointerLock(),setTimeout(()=>{this.physics.crashed&&this.gameState==="playing"&&(this.gameState="crashed",this.touch.setPlaying(!1),this.hud.showCrashSummary(this.physics))},680))}}_bindInputs(){window.addEventListener("keydown",t=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||(t.code==="Space"&&this.gameState==="playing"&&(this.jumpQueued=!0),t.code==="KeyR"&&(this.gameState==="playing"||this.gameState==="crashed"||this.gameState==="paused")&&this.startRun(),(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="playing"?(t.code==="KeyP"||!this.pointerLocked)&&this.pauseGame():(t.code==="KeyP"||t.code==="Escape")&&this.gameState==="paused"&&this.resumeGame(),t.code==="KeyH"&&this.gameState==="playing"&&this.hud.toggleControlsHint()),this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("mousemove",t=>{this.gameState==="playing"&&!this.touch.isMobile&&(this.pointerLocked||this.mouseButtons.has(0))&&(this.mouseDeltaX+=t.movementX||0)}),this.canvas.addEventListener("mousedown",t=>{this.touch.isMobile||(this.mouseButtons.add(t.button),this.gameState==="playing"&&!this.pointerLocked&&t.button===0&&this._requestPointerLock())}),window.addEventListener("mouseup",t=>{this.mouseButtons.delete(t.button)}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.hud.setPointerLocked(this.pointerLocked)})}_bindUI(){const t=o=>{this.selectedRider=o,this.hud.setSelectedRider(o),this.rider.setRiderType(o),this.physics.setProfile(o)},e=o=>{var l;pe[o]&&(this.selectedMap=o,this._applyMapTheme(pe[o]),this.hud.setSelectedMap(o),this.terrain.update(0),this.course.update(0,0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((l=pe[this.selectedMap])==null?void 0:l.mode)==="staged"&&this._updateStageLighting(1,!0))};document.querySelectorAll(".map-card").forEach(o=>{o.addEventListener("click",()=>e(o.dataset.map))}),this._bindAdvancedChunkSelector(),document.getElementById("btn-rider-snowboard").addEventListener("click",()=>t("snowboard")),document.getElementById("btn-rider-skier").addEventListener("click",()=>t("skier")),document.getElementById("btn-play").addEventListener("click",()=>{this.sound.init(),this.startRun(!0)});const i=document.getElementById("btn-graphics-toggle");i&&i.addEventListener("click",()=>{const o=this.graphicsMode==="enhanced"?"classic":"enhanced";this.setGraphicsMode(o,!0)}),document.getElementById("btn-sound-toggle").addEventListener("click",()=>{this.sound.init();const o=!this.sound.enabled;this.sound.setEnabled(o),this.hud.setSoundButton(o)}),document.getElementById("btn-resume").addEventListener("click",()=>this.resumeGame()),document.getElementById("btn-pause-restart").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-pause-menu").addEventListener("click",()=>this.returnToMenu()),document.getElementById("btn-retry").addEventListener("click",()=>this.startRun(!0)),document.getElementById("btn-crash-menu").addEventListener("click",()=>this.returnToMenu());const n=document.getElementById("btn-mode-toggle");n&&(this._syncModeButton(this.touch.isMobile),n.addEventListener("click",()=>{this.touch.setMobileMode(!this.touch.isMobile)}));const r=document.getElementById("btn-mobile-pause");r&&r.addEventListener("click",()=>this.pauseGame());const a=document.getElementById("btn-mobile-restart");a&&a.addEventListener("click",()=>this.startRun(!1))}_bindAdvancedChunkSelector(){const t=document.getElementById("btn-advanced-toggle"),e=document.getElementById("advanced-chunk-panel"),i=document.getElementById("btn-chunk-all"),n=document.getElementById("adv-downhill-grid"),r=document.getElementById("adv-surf-grid"),a=document.getElementById("gauntlet-mode-badge");if(!t||!e||!i||!n||!r)return;t.addEventListener("click",()=>{const c=e.classList.toggle("hidden")===!1;t.classList.toggle("active",c)});const o=c=>{var u;if(this.course.setChunkLock(c),i.classList.toggle("active",!c),e.querySelectorAll(".chunk-pill[data-kind]").forEach(d=>{const h=c&&d.dataset.kind===c.kind&&Number(d.dataset.idx)===c.themeIdx;d.classList.toggle("active",!!h)}),a)if(!c)a.textContent="STAGE RUN · ALL CHUNKS";else{const h=(c.kind==="downhill"?ti.downhill:ti.surf)[c.themeIdx];a.textContent=`TEST · ${h?h.name:"CHUNK"}`}this.terrain.reset(),this.course.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.update(this.physics,.016),this.graphicsMode==="enhanced"&&((u=pe[this.selectedMap])==null?void 0:u.mode)==="staged"&&this._updateStageLighting(1,!0)},l=(c,u)=>{const d=document.createElement("button");return d.type="button",d.className=`chunk-pill ${c}`,d.dataset.kind=c,d.dataset.idx=String(u.idx),d.title=u.desc||u.name,d.textContent=`${u.icon} ${u.name}`,d.addEventListener("click",()=>o({kind:c,themeIdx:u.idx})),d};n.innerHTML="";for(const c of ti.downhill)n.appendChild(l("downhill",c));r.innerHTML="";for(const c of ti.surf)r.appendChild(l("surf",c));i.addEventListener("click",()=>o(null))}_syncModeButton(t){const e=document.getElementById("btn-mode-toggle");e&&(e.textContent=t?"📱 TOUCH MODE":"⌨️ DESKTOP MODE")}_applyMobilePerformanceTuning(){const t=window.innerWidth,e=window.innerHeight,i=this.touch.isMobile?1.5:2,n=Math.min(window.devicePixelRatio||1,i);this.renderer&&this.renderer.setPixelRatio(n),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,e)),this.bloomPass&&this.bloomPass.setSize(t,e)}_requestPointerLock(){if(!this.touch.isMobile)try{if(this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}catch{}}_exitPointerLock(){try{document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock()}catch{}}startRun(t=!1){var r,a,o;this.sound.init(),this.keys.clear(),this.mouseDeltaX=0,this.jumpQueued=!1,this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.rider.clearRingTrick(),this.rider.update(this.physics,.016),this.camPos.set(this.physics.pos.x,this.physics.pos.y+4.8,this.physics.pos.z+11.5),this.camLookAt.set(this.physics.pos.x,this.physics.pos.y+.5,this.physics.pos.z-22),this.camRoll=0,this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((r=pe[this.selectedMap])==null?void 0:r.mode)==="staged"&&this._updateStageLighting(1,!0),this.gameState="playing",this.touch.resetStick(),this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.hud.setSelectedMap(this.selectedMap),this.hud.setSelectedRider(this.selectedRider);const e=pe[this.selectedMap].name,i=this.course.chunkLock,n=i?(i.kind==="downhill"?(a=ti.downhill[i.themeIdx])==null?void 0:a.name:(o=ti.surf[i.themeIdx])==null?void 0:o.name)||"TEST CHUNK":null;this.hud.pushToast(n?`TEST · ${n}`:this.touch.isMobile?`${e} · HOLD & SLIDE!`:`${e} · DROP IN!`,n?"gold":"cyan"),t&&!this.touch.isMobile&&this._requestPointerLock()}pauseGame(){this.gameState="paused",this.touch.setPlaying(!1),this._exitPointerLock(),this.hud.showScreen("paused")}resumeGame(){this.gameState="playing",this.touch.setPlaying(!0),this.hud.showScreen("playing"),this.touch.isMobile||this._requestPointerLock()}returnToMenu(){var t;this._exitPointerLock(),this.gameState="menu",this.touch.setPlaying(!1),this.terrain.reset(),this.course.reset(),this.particles.reset(),this.course.update(0,0),this.terrain.update(0),this.physics.reset(this.selectedRider),this.rider.setRiderType(this.selectedRider),this.camImpactDip=0,this.camImpactVel=0,this.camShakeTime=0,this.camShakeMag=0,this.graphicsMode==="enhanced"&&((t=pe[this.selectedMap])==null?void 0:t.mode)==="staged"&&this._updateStageLighting(1,!0),this.hud.showScreen("menu")}_readInput(){const t=this.touch.stickTouchId!==null,e=this.touch.axisX,i=this.touch.axisY,n=this.touch.consumeJump(),r={left:this.keys.has("KeyA")||t&&e<-.2,right:this.keys.has("KeyD")||t&&e>.2,forward:this.keys.has("KeyW")||this.keys.has("ArrowUp")||t&&i>.35,back:this.keys.has("KeyS")||this.keys.has("ArrowDown")||t&&i<-.35,turnLeft:this.keys.has("ArrowLeft")||this.keys.has("KeyQ"),turnRight:this.keys.has("ArrowRight")||this.keys.has("KeyE"),jump:this.keys.has("Space")||this.touch.popHeld,jumpPressed:this.jumpQueued||n,grab:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyF")||this.mouseButtons.has(2)||this.touch.grabHeld,mouseDeltaX:this.mouseDeltaX,mouseDrag:this.mouseButtons.has(0),pointerLocked:this.pointerLocked,touchActive:t,touchX:e,touchY:i,isMobile:this.touch.isMobile};return this.mouseDeltaX=0,this.jumpQueued=!1,r}_updateCamera(t){if(this.gameState==="menu"){this.menuOrbitAngle+=t*.22;const g=this.physics.pos,p=Math.sin(this.menuOrbitAngle)*7.5,M=Math.cos(this.menuOrbitAngle)*7.5+3.5;this.camera.position.set(g.x+p,g.y+3.4,g.z+M),this.camera.lookAt(g.x,g.y+.4,g.z-14),this.camera.fov+=(60-this.camera.fov)*Math.min(1,t*4),this.camera.updateProjectionMatrix();return}const e=this.physics.pos,i=this.physics.speed,n=Math.atan2(-this.physics.vel.x,-this.physics.vel.z);let r=this.physics.yaw;if(this.physics.state==="AIRBORNE"){const g=Math.atan2(Math.sin(this.physics.yaw),Math.cos(this.physics.yaw));r=Math.abs(this.physics.trickSpinAccum)>1.5?n:g*.9+n*.1}else this.physics.state==="GRINDING"?r=this.physics.railYaw*.85+n*.15:this.physics.state==="SURFING"?r=this.physics.yaw*.92+n*.08:r=this.physics.yaw*.78+n*.22;const a=9.2+Math.min(3.8,i*.045)-(this.physics.state==="GRINDING"?.6:0),o=this.physics.state==="GRINDING"?3.35:3.8+(this.physics.state==="SURFING"?.5:0),l=new D(e.x+Math.sin(r)*a,e.y+o,e.z+Math.cos(r)*a),c=this.terrain.getHeight(l.x,l.z)+1.8;l.y<c&&(l.y=c);const u=1-Math.exp(-10.5*t);this.camPos.lerp(l,u);const d=new D(e.x-Math.sin(r)*22,e.y-1.6,e.z-Math.cos(r)*22),h=1-Math.exp(-13.5*t);if(this.camLookAt.lerp(d,h),this.camera.position.copy(this.camPos),this.graphicsMode==="enhanced"){const p=-140*this.camImpactDip-15*this.camImpactVel;if(this.camImpactVel+=p*t,this.camImpactDip+=this.camImpactVel*t,this.camera.position.y-=Math.max(-.22,Math.min(.42,this.camImpactDip)),this.camShakeTime>0){this.camShakeTime=Math.max(0,this.camShakeTime-t),this.camShakePhase+=t*58;const M=this.camShakeTime/this.camShakeDuration,S=this.camShakeMag*M;this.camera.position.x+=Math.sin(this.camShakePhase*1.13)*S,this.camera.position.y+=Math.cos(this.camShakePhase*1.47)*S*.72,this.camShakeTime===0&&(this.camShakeMag=0)}}this.camera.lookAt(this.camLookAt);const f=this.physics.state==="GRINDING"?0:this.physics.state==="SURFING"?this.physics.surfFaceSide*.095:-this.physics.carveLean*.045;this.camRoll+=(f-this.camRoll)*Math.min(1,t*7),this.camera.rotation.z+=this.camRoll;const _=(this.camera.aspect<.85?82:64)+Math.min(20,Math.max(0,(i-18)*.42));this.camera.fov+=(_-this.camera.fov)*Math.min(1,t*6),this.camera.updateProjectionMatrix()}_updateEnvironment(t){const e=this.physics.pos,i=t*.001;this.skyDome.position.copy(e),this.skyMat&&(this.skyMat.uniforms.uTime.value=i),this.auroraMesh&&this.auroraMesh.visible&&(this.auroraMesh.position.set(e.x,e.y+115,e.z-290),this.auroraMat.uniforms.uTime.value=i),this.sunLight.position.set(e.x+65,e.y+85,e.z+35),this.sunLight.target.position.set(e.x,e.y-10,e.z-35),this.sunLight.target.updateMatrixWorld()}_loop(t){requestAnimationFrame(i=>this._loop(i));const e=Math.min(.05,(t-this.lastTime)/1e3);if(this.lastTime=t,this.gameState==="playing"){const i=this._readInput();this.accumulator+=e;const n=Math.max(1,Math.floor(this.accumulator/this.fixedDt)),r=i.mouseDeltaX/n;let a=0;for(;this.accumulator>=this.fixedDt;){const d={...i,mouseDeltaX:r,jumpPressed:a===0&&i.jumpPressed};this.physics.step(this.fixedDt,d),this.accumulator-=this.fixedDt,a++}this.course.update(this.physics.pos.z,e),this.terrain.update(this.physics.pos.z);const o=this.course.getWeatherAtZ(this.physics.pos.z);this.particles.setWeather(o);const l=this._updateStageLighting(e,!1)||1,c=pe[this.selectedMap].sky.fogDensity*l,u=o==="medium"?c*1.48:o==="light"?c*1.15:c*.85;this.scene.fog.density+=(u-this.scene.fog.density)*Math.min(1,e*.8),this.rider.update(this.physics,e),this.particles.update(this.physics,e),this.hud.update(this.physics,i,this.course.getCurrentStageInfo(this.physics.pos.z)),this.sound.updateContinuous(this.physics,!0)}else this.sound.updateContinuous(this.physics,!1),this.gameState==="menu"&&(this.rider.update(this.physics,e),this.particles.update(this.physics,e));this._updateCamera(e),this._updateEnvironment(t),!this.touch.isMobile&&this.graphicsMode==="enhanced"&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}const al=()=>new e0;document.readyState==="loading"?window.addEventListener("DOMContentLoaded",al):al();
