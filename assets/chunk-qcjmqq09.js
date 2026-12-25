import{i,r,e}from"./main-fbjqnx37.js";var Bl=1;var Hl=0;var Bs=2;var zl=4;var ds=1000,Gl=1001,$l=1002,Do=1003,kl=1004;var Vl=1005;var Lr=1006,Wl=1007;var Bo=1008;var Xl=2300,Ho=2301;var ql=0,Or=1,Hs=2;var Qn="srgb",Gn="srgb-linear";class Pi{addEventListener(t,n){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(n)===-1)s[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(n);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ea=1234567,Fs=Math.PI/180,hs=180/Math.PI;function Ln(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(sn[t&255]+sn[t>>8&255]+sn[t>>16&255]+sn[t>>24&255]+"-"+sn[n&255]+sn[n>>8&255]+"-"+sn[n>>16&15|64]+sn[n>>24&255]+"-"+sn[s&63|128]+sn[s>>8&255]+"-"+sn[s>>16&255]+sn[s>>24&255]+sn[o&255]+sn[o>>8&255]+sn[o>>16&255]+sn[o>>24&255]).toLowerCase()}function qt(t,n,s){return Math.max(n,Math.min(s,t))}function zo(t,n){return(t%n+n)%n}function zh(t,n,s,o,a){return o+(t-n)*(a-o)/(s-n)}function Gh(t,n,s){if(t!==n)return(s-t)/(n-t);else return 0}function Ls(t,n,s){return(1-s)*t+s*n}function $h(t,n,s,o){return Ls(t,n,1-Math.exp(-s*o))}function kh(t,n=1){return n-Math.abs(zo(t,n*2)-n)}function Vh(t,n,s){if(t<=n)return 0;if(t>=s)return 1;return t=(t-n)/(s-n),t*t*(3-2*t)}function Wh(t,n,s){if(t<=n)return 0;if(t>=s)return 1;return t=(t-n)/(s-n),t*t*t*(t*(t*6-15)+10)}function Xh(t,n){return t+Math.floor(Math.random()*(n-t+1))}function qh(t,n){return t+Math.random()*(n-t)}function Jh(t){return t*(0.5-Math.random())}function Zh(t){if(t!==void 0)Ea=t;let n=Ea+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function Yh(t){return t*Fs}function Kh(t){return t*hs}function Qh(t){return(t&t-1)===0&&t!==0}function jh(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function eu(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function tu(t,n,s,o,a){let{cos:l,sin:c}=Math,h=l(s/2),u=c(s/2),f=l((n+o)/2),p=c((n+o)/2),m=l((n-o)/2),d=c((n-o)/2),x=l((o-n)/2),v=c((o-n)/2);switch(a){case"XYX":t.set(h*p,u*m,u*d,h*f);break;case"YZY":t.set(u*d,h*p,u*m,h*f);break;case"ZXZ":t.set(u*m,u*d,h*p,h*f);break;case"XZX":t.set(h*p,u*v,u*x,h*f);break;case"YXY":t.set(u*x,h*p,u*v,h*f);break;case"ZYZ":t.set(u*v,u*x,h*p,h*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Fn(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function wt(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var Jl={DEG2RAD:Fs,RAD2DEG:hs,generateUUID:Ln,clamp:qt,euclideanModulo:zo,mapLinear:zh,inverseLerp:Gh,lerp:Ls,damp:$h,pingpong:kh,smoothstep:Vh,smootherstep:Wh,randInt:Xh,randFloat:qh,randFloatSpread:Jh,seededRandom:Zh,degToRad:Yh,radToDeg:Kh,isPowerOfTwo:Qh,ceilPowerOfTwo:jh,floorPowerOfTwo:eu,setQuaternionFromProperEuler:tu,normalize:wt,denormalize:Fn};class ye{constructor(t=0,n=0){ye.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,s=this.y,o=t.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(qt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y;return n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let s=Math.cos(n),o=Math.sin(n),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(t,n,s,o,a,l,c,h,u){if(et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,n,s,o,a,l,c,h,u)}set(t,n,s,o,a,l,c,h,u){let f=this.elements;return f[0]=t,f[1]=o,f[2]=c,f[3]=n,f[4]=a,f[5]=h,f[6]=s,f[7]=l,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(t,n,s){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,o=n.elements,a=this.elements,l=s[0],c=s[3],h=s[6],u=s[1],f=s[4],p=s[7],m=s[2],d=s[5],x=s[8],v=o[0],y=o[3],g=o[6],_=o[1],S=o[4],b=o[7],T=o[2],O=o[5],R=o[8];return a[0]=l*v+c*_+h*T,a[3]=l*y+c*S+h*O,a[6]=l*g+c*b+h*R,a[1]=u*v+f*_+p*T,a[4]=u*y+f*S+p*O,a[7]=u*g+f*b+p*R,a[2]=m*v+d*_+x*T,a[5]=m*y+d*S+x*O,a[8]=m*g+d*b+x*R,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],f=t[8];return n*l*f-n*c*u-s*a*f+s*c*h+o*a*u-o*l*h}invert(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],f=t[8],p=f*l-c*u,m=c*h-f*a,d=u*a-l*h,x=n*p+s*m+o*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=p*v,t[1]=(o*u-f*s)*v,t[2]=(c*s-o*l)*v,t[3]=m*v,t[4]=(f*n-o*h)*v,t[5]=(o*a-c*n)*v,t[6]=d*v,t[7]=(s*h-u*n)*v,t[8]=(l*n-s*a)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,s,o,a,l,c){let h=Math.cos(a),u=Math.sin(a);return this.set(s*h,s*u,-s*(h*l+u*c)+l+t,-o*u,o*h,-o*(-u*l+h*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(Qr.makeScale(t,n)),this}rotate(t){return this.premultiply(Qr.makeRotation(-t)),this}translate(t,n){return this.premultiply(Qr.makeTranslation(t,n)),this}makeTranslation(t,n){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,n,0,0,1);return this}makeRotation(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,s=t.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<9;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Qr=new et;function Zl(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function Ds(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function nu(){let t=Ds("canvas");return t.style.display="block",t}var Ta={};function Is(t){if(t in Ta)return;Ta[t]=!0,console.warn(t)}function iu(t,n,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function su(t){let n=t.elements;n[2]=0.5*n[2]+0.5*n[3],n[6]=0.5*n[6]+0.5*n[7],n[10]=0.5*n[10]+0.5*n[11],n[14]=0.5*n[14]+0.5*n[15]}function ru(t){let n=t.elements;if(n[11]===-1)n[10]=-n[10]-1,n[14]=-n[14];else n[10]=-n[10],n[14]=-n[14]+1}var lt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,n,s){if(this.enabled===!1||n===s||!n||!s)return t;if(this.spaces[n].transfer==="srgb")t.r=Yn(t.r),t.g=Yn(t.g),t.b=Yn(t.b);if(this.spaces[n].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=cs(t.r),t.g=cs(t.g),t.b=cs(t.b);return t},fromWorkingColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},toWorkingColorSpace:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,s){return t.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Yn(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function cs(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var wa=[0.64,0.33,0.3,0.6,0.15,0.06],Ra=[0.2126,0.7152,0.0722],Ca=[0.3127,0.329],Ia=new et().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Pa=new et().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);lt.define({["srgb-linear"]:{primaries:wa,whitePoint:Ca,transfer:"linear",toXYZ:Ia,fromXYZ:Pa,luminanceCoefficients:Ra,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:wa,whitePoint:Ca,transfer:"srgb",toXYZ:Ia,fromXYZ:Pa,luminanceCoefficients:Ra,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Vi;class Yl{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Vi===void 0)Vi=Ds("canvas");Vi.width=t.width,Vi.height=t.height;let s=Vi.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);n=Vi}if(n.width>2048||n.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",0.6);else return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ds("canvas");n.width=t.width,n.height=t.height;let s=n.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Yn(a[l]/255)*255;return s.putImageData(o,0,0),n}else if(t.data){let n=t.data.slice(0);for(let s=0;s<n.length;s++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[s]=Math.floor(Yn(n[s]/255)*255);else n[s]=Yn(n[s]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var ou=0;class Go{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)if(o[l].isDataTexture)a.push(jr(o[l].image));else a.push(jr(o[l]))}else a=jr(o);s.url=a}if(!n)t.images[this.uuid]=s;return s}}function jr(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Yl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var au=0;class kt extends Pi{constructor(t=kt.DEFAULT_IMAGE,n=kt.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,c=1023,h=1009,u=kt.DEFAULT_ANISOTROPY,f=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Ln(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!n)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=300;kt.DEFAULT_ANISOTROPY=1;class yt{constructor(t=0,n=0,s=0,o=1){yt.prototype.isVector4=!0,this.x=t,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,s,o){return this.x=t,this.y=n,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*n+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*n+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*n+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*n+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let n,s,o,a,l=0.01,c=0.1,h=t.elements,u=h[0],f=h[4],p=h[8],m=h[1],d=h[5],x=h[9],v=h[2],y=h[6],g=h[10];if(Math.abs(f-m)<0.01&&Math.abs(p-v)<0.01&&Math.abs(x-y)<0.01){if(Math.abs(f+m)<0.1&&Math.abs(p+v)<0.1&&Math.abs(x+y)<0.1&&Math.abs(u+d+g-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(u+1)/2,b=(d+1)/2,T=(g+1)/2,O=(f+m)/4,R=(p+v)/4,P=(x+y)/4;if(S>b&&S>T)if(S<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(S),o=O/s,a=R/s;else if(b>T)if(b<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(b),s=O/o,a=P/o;else if(T<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(T),s=R/a,o=P/a;return this.set(s,o,a,n),this}let _=Math.sqrt((y-x)*(y-x)+(p-v)*(p-v)+(m-f)*(m-f));if(Math.abs(_)<0.001)_=1;return this.x=(y-x)/_,this.y=(p-v)/_,this.z=(m-f)/_,this.w=Math.acos((u+d+g-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this.w=t.w+(n.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kl extends Pi{constructor(t=1,n=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new yt(0,0,t,n),this.scissorTest=!1,this.viewport=new yt(0,0,t,n);let o={width:t,height:n,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new kt(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,s=1){if(this.width!==t||this.height!==n||this.depth!==s){this.width=t,this.height=n,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);if(this.texture.source=new Go(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Kl{constructor(t=1,n=1,s={}){super(t,n,s);this.isWebGLRenderTarget=!0}}class $o extends kt{constructor(t=null,n=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ql extends kt{constructor(t=null,n=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cn{constructor(t=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=s,this._w=o}static slerpFlat(t,n,s,o,a,l,c){let h=s[o+0],u=s[o+1],f=s[o+2],p=s[o+3],m=a[l+0],d=a[l+1],x=a[l+2],v=a[l+3];if(c===0){t[n+0]=h,t[n+1]=u,t[n+2]=f,t[n+3]=p;return}if(c===1){t[n+0]=m,t[n+1]=d,t[n+2]=x,t[n+3]=v;return}if(p!==v||h!==m||u!==d||f!==x){let y=1-c,g=h*m+u*d+f*x+p*v,_=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let T=Math.sqrt(S),O=Math.atan2(T,g*_);y=Math.sin(y*O)/T,c=Math.sin(c*O)/T}let b=c*_;if(h=h*y+m*b,u=u*y+d*b,f=f*y+x*b,p=p*y+v*b,y===1-c){let T=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=T,u*=T,f*=T,p*=T}}t[n]=h,t[n+1]=u,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,s,o,a,l){let c=s[o],h=s[o+1],u=s[o+2],f=s[o+3],p=a[l],m=a[l+1],d=a[l+2],x=a[l+3];return t[n]=c*x+f*p+h*d-u*m,t[n+1]=h*x+f*m+u*p-c*d,t[n+2]=u*x+f*d+c*m-h*p,t[n+3]=f*x-c*p-h*m-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,s,o){return this._x=t,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:c,sin:h}=Math,u=c(s/2),f=c(o/2),p=c(a/2),m=h(s/2),d=h(o/2),x=h(a/2);switch(l){case"XYZ":this._x=m*f*p+u*d*x,this._y=u*d*p-m*f*x,this._z=u*f*x+m*d*p,this._w=u*f*p-m*d*x;break;case"YXZ":this._x=m*f*p+u*d*x,this._y=u*d*p-m*f*x,this._z=u*f*x-m*d*p,this._w=u*f*p+m*d*x;break;case"ZXY":this._x=m*f*p-u*d*x,this._y=u*d*p+m*f*x,this._z=u*f*x+m*d*p,this._w=u*f*p-m*d*x;break;case"ZYX":this._x=m*f*p-u*d*x,this._y=u*d*p+m*f*x,this._z=u*f*x-m*d*p,this._w=u*f*p+m*d*x;break;case"YZX":this._x=m*f*p+u*d*x,this._y=u*d*p+m*f*x,this._z=u*f*x-m*d*p,this._w=u*f*p-m*d*x;break;case"XZY":this._x=m*f*p-u*d*x,this._y=u*d*p-m*f*x,this._z=u*f*x+m*d*p,this._w=u*f*p+m*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(t,n){let s=n/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],p=n[10],m=s+c+p;if(m>0){let d=0.5/Math.sqrt(m+1);this._w=0.25/d,this._x=(f-h)*d,this._y=(a-u)*d,this._z=(l-o)*d}else if(s>c&&s>p){let d=2*Math.sqrt(1+s-c-p);this._w=(f-h)/d,this._x=0.25*d,this._y=(o+l)/d,this._z=(a+u)/d}else if(c>p){let d=2*Math.sqrt(1+c-s-p);this._w=(a-u)/d,this._x=(o+l)/d,this._y=0.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-s-c);this._w=(l-o)/d,this._x=(a+u)/d,this._y=(h+f)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let s=t.dot(n)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,n){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,n/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:c,_y:h,_z:u,_w:f}=n;return this._x=s*f+l*c+o*u-a*h,this._y=o*f+l*h+a*c-s*u,this._z=a*f+l*u+s*h-o*c,this._w=l*f-s*c-o*h-a*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,c=l*t._w+s*t._x+o*t._y+a*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let h=1-c*c;if(h<=Number.EPSILON){let d=1-n;return this._w=d*l+n*this._w,this._x=d*s+n*this._x,this._y=d*o+n*this._y,this._z=d*a+n*this._z,this.normalize(),this}let u=Math.sqrt(h),f=Math.atan2(u,c),p=Math.sin((1-n)*f)/u,m=Math.sin(n*f)/u;return this._w=l*p+this._w*m,this._x=s*p+this._x*m,this._y=o*p+this._y*m,this._z=a*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,n,s){return this.copy(t).slerp(n,s)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,n=0,s=0){I.prototype.isVector3=!0,this.x=t,this.y=n,this.z=s}set(t,n,s){if(s===void 0)s=this.z;return this.x=t,this.y=n,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Fa.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Fa.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*n+a[3]*s+a[6]*o,this.y=a[1]*n+a[4]*s+a[7]*o,this.z=a[2]*n+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*n+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*n+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*n+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*n+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let n=this.x,s=this.y,o=this.z,{x:a,y:l,z:c,w:h}=t,u=2*(l*o-c*s),f=2*(c*n-a*o),p=2*(a*s-l*n);return this.x=n+h*u+l*p-c*f,this.y=s+h*f+c*u-a*p,this.z=o+h*p+a*f-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*n+a[4]*s+a[8]*o,this.y=a[1]*n+a[5]*s+a[9]*o,this.z=a[2]*n+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let{x:s,y:o,z:a}=t,{x:l,y:c,z:h}=n;return this.x=o*h-a*c,this.y=a*l-s*h,this.z=s*c-o*l,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let s=t.dot(this)/n;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let s=this.dot(t)/n;return Math.acos(qt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return n*n+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,s){let o=Math.sin(n)*t;return this.x=o*Math.sin(s),this.y=Math.cos(n)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,s){return this.x=t*Math.sin(n),this.y=s,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(t),this.y=n,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var eo=new I,Fa=new cn;class hn{constructor(t=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n+=3)this.expandByPoint(Cn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,s=t.count;n<s;n++)this.expandByPoint(Cn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let s=Cn.copy(n).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,Cn);else Cn.fromBufferAttribute(a,l);Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();js.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();js.copy(s.boundingBox)}js.applyMatrix4(t.matrixWorld),this.union(js)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,s;if(t.normal.x>0)n=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else n=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)n+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else n+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)n+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else n+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return n<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),er.subVectors(this.max,ys),Wi.subVectors(t.a,ys),Xi.subVectors(t.b,ys),qi.subVectors(t.c,ys),ri.subVectors(Xi,Wi),oi.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let n=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Mi.z,Mi.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Mi.z,0,-Mi.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Mi.y,Mi.x,0];if(!to(n,Wi,Xi,qi,er))return!1;if(n=[1,0,0,0,1,0,0,0,1],!to(n,Wi,Xi,qi,er))return!1;return tr.crossVectors(ri,oi),n=[tr.x,tr.y,tr.z],to(n,Wi,Xi,qi,er)}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Cn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var Vn=[new I,new I,new I,new I,new I,new I,new I,new I],Cn=new I,js=new hn,Wi=new I,Xi=new I,qi=new I,ri=new I,oi=new I,Mi=new I,ys=new I,er=new I,tr=new I,Si=new I;function to(t,n,s,o,a){for(let l=0,c=t.length-3;l<=c;l+=3){Si.fromArray(t,l);let h=a.x*Math.abs(Si.x)+a.y*Math.abs(Si.y)+a.z*Math.abs(Si.z),u=n.dot(Si),f=s.dot(Si),p=o.dot(Si);if(Math.max(-Math.max(u,f,p),Math.min(u,f,p))>h)return!1}return!0}var lu=new hn,vs=new I,no=new I;class An{constructor(t=new I,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let s=this.center;if(n!==void 0)s.copy(n);else lu.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let s=this.center.distanceToSquared(t);if(n.copy(t),s>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let n=vs.lengthSq();if(n>this.radius*this.radius){let s=Math.sqrt(n),o=(s-this.radius)*0.5;this.center.addScaledVector(vs,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(no)),this.expandByPoint(vs.copy(t.center).sub(no));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Wn=new I,io=new I,nr=new I,ai=new I,so=new I,ir=new I,ro=new I;class zs{constructor(t=new I,n=new I(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let s=n.dot(this.direction);if(s<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Wn.subVectors(t,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(t);return Wn.copy(this.origin).addScaledVector(this.direction,n),Wn.distanceToSquared(t)}distanceSqToSegment(t,n,s,o){io.copy(t).add(n).multiplyScalar(0.5),nr.copy(n).sub(t).normalize(),ai.copy(this.origin).sub(io);let a=t.distanceTo(n)*0.5,l=-this.direction.dot(nr),c=ai.dot(this.direction),h=-ai.dot(nr),u=ai.lengthSq(),f=Math.abs(1-l*l),p,m,d,x;if(f>0)if(p=l*h-c,m=l*c-h,x=a*f,p>=0)if(m>=-x)if(m<=x){let v=1/f;p*=v,m*=v,d=p*(p+l*m+2*c)+m*(l*p+m+2*h)+u}else m=a,p=Math.max(0,-(l*m+c)),d=-p*p+m*(m+2*h)+u;else m=-a,p=Math.max(0,-(l*m+c)),d=-p*p+m*(m+2*h)+u;else if(m<=-x)p=Math.max(0,-(-l*a+c)),m=p>0?-a:Math.min(Math.max(-a,-h),a),d=-p*p+m*(m+2*h)+u;else if(m<=x)p=0,m=Math.min(Math.max(-a,-h),a),d=m*(m+2*h)+u;else p=Math.max(0,-(l*a+c)),m=p>0?a:Math.min(Math.max(-a,-h),a),d=-p*p+m*(m+2*h)+u;else m=l>0?-a:a,p=Math.max(0,-(l*m+c)),d=-p*p+m*(m+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,p);if(o)o.copy(io).addScaledVector(nr,m);return d}intersectSphere(t,n){Wn.subVectors(t.center,this.origin);let s=Wn.dot(this.direction),o=Wn.dot(Wn)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),c=s-l,h=s+l;if(h<0)return null;if(c<0)return this.at(h,n);return this.at(c,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/n;return s>=0?s:null}intersectPlane(t,n){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);if(n===0)return!0;if(t.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(t,n){let s,o,a,l,c,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;if(u>=0)s=(t.min.x-m.x)*u,o=(t.max.x-m.x)*u;else s=(t.max.x-m.x)*u,o=(t.min.x-m.x)*u;if(f>=0)a=(t.min.y-m.y)*f,l=(t.max.y-m.y)*f;else a=(t.max.y-m.y)*f,l=(t.min.y-m.y)*f;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(p>=0)c=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p;else c=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p;if(s>h||c>o)return null;if(c>s||s!==s)s=c;if(h<o||o!==o)o=h;if(o<0)return null;return this.at(s>=0?s:o,n)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,n,s,o,a){so.subVectors(n,t),ir.subVectors(s,t),ro.crossVectors(so,ir);let l=this.direction.dot(ro),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;ai.subVectors(this.origin,t);let h=c*this.direction.dot(ir.crossVectors(ai,ir));if(h<0)return null;let u=c*this.direction.dot(so.cross(ai));if(u<0)return null;if(h+u>l)return null;let f=-c*ai.dot(ro);if(f<0)return null;return this.at(f/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(t,n,s,o,a,l,c,h,u,f,p,m,d,x,v,y){if(qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,n,s,o,a,l,c,h,u,f,p,m,d,x,v,y)}set(t,n,s,o,a,l,c,h,u,f,p,m,d,x,v,y){let g=this.elements;return g[0]=t,g[4]=n,g[8]=s,g[12]=o,g[1]=a,g[5]=l,g[9]=c,g[13]=h,g[2]=u,g[6]=f,g[10]=p,g[14]=m,g[3]=d,g[7]=x,g[11]=v,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){let n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(t){let n=this.elements,s=t.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,s){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,n,s){return this.set(t.x,n.x,s.x,0,t.y,n.y,s.y,0,t.z,n.z,s.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,s=t.elements,o=1/Ji.setFromMatrixColumn(t,0).length(),a=1/Ji.setFromMatrixColumn(t,1).length(),l=1/Ji.setFromMatrixColumn(t,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*a,n[5]=s[5]*a,n[6]=s[6]*a,n[7]=0,n[8]=s[8]*l,n[9]=s[9]*l,n[10]=s[10]*l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let m=l*f,d=l*p,x=c*f,v=c*p;n[0]=h*f,n[4]=-h*p,n[8]=u,n[1]=d+x*u,n[5]=m-v*u,n[9]=-c*h,n[2]=v-m*u,n[6]=x+d*u,n[10]=l*h}else if(t.order==="YXZ"){let m=h*f,d=h*p,x=u*f,v=u*p;n[0]=m+v*c,n[4]=x*c-d,n[8]=l*u,n[1]=l*p,n[5]=l*f,n[9]=-c,n[2]=d*c-x,n[6]=v+m*c,n[10]=l*h}else if(t.order==="ZXY"){let m=h*f,d=h*p,x=u*f,v=u*p;n[0]=m-v*c,n[4]=-l*p,n[8]=x+d*c,n[1]=d+x*c,n[5]=l*f,n[9]=v-m*c,n[2]=-l*u,n[6]=c,n[10]=l*h}else if(t.order==="ZYX"){let m=l*f,d=l*p,x=c*f,v=c*p;n[0]=h*f,n[4]=x*u-d,n[8]=m*u+v,n[1]=h*p,n[5]=v*u+m,n[9]=d*u-x,n[2]=-u,n[6]=c*h,n[10]=l*h}else if(t.order==="YZX"){let m=l*h,d=l*u,x=c*h,v=c*u;n[0]=h*f,n[4]=v-m*p,n[8]=x*p+d,n[1]=p,n[5]=l*f,n[9]=-c*f,n[2]=-u*f,n[6]=d*p+x,n[10]=m-v*p}else if(t.order==="XZY"){let m=l*h,d=l*u,x=c*h,v=c*u;n[0]=h*f,n[4]=-p,n[8]=u*f,n[1]=m*p+v,n[5]=l*f,n[9]=d*p-x,n[2]=x*p-d,n[6]=c*f,n[10]=v*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cu,t,hu)}lookAt(t,n,s){let o=this.elements;if(gn.subVectors(t,n),gn.lengthSq()===0)gn.z=1;if(gn.normalize(),li.crossVectors(s,gn),li.lengthSq()===0){if(Math.abs(s.z)===1)gn.x+=0.0001;else gn.z+=0.0001;gn.normalize(),li.crossVectors(s,gn)}return li.normalize(),sr.crossVectors(gn,li),o[0]=li.x,o[4]=sr.x,o[8]=gn.x,o[1]=li.y,o[5]=sr.y,o[9]=gn.y,o[2]=li.z,o[6]=sr.z,o[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let s=t.elements,o=n.elements,a=this.elements,l=s[0],c=s[4],h=s[8],u=s[12],f=s[1],p=s[5],m=s[9],d=s[13],x=s[2],v=s[6],y=s[10],g=s[14],_=s[3],S=s[7],b=s[11],T=s[15],O=o[0],R=o[4],P=o[8],G=o[12],E=o[1],w=o[5],F=o[9],W=o[13],X=o[2],Z=o[6],ee=o[10],Y=o[14],ne=o[3],q=o[7],ue=o[11],fe=o[15];return a[0]=l*O+c*E+h*X+u*ne,a[4]=l*R+c*w+h*Z+u*q,a[8]=l*P+c*F+h*ee+u*ue,a[12]=l*G+c*W+h*Y+u*fe,a[1]=f*O+p*E+m*X+d*ne,a[5]=f*R+p*w+m*Z+d*q,a[9]=f*P+p*F+m*ee+d*ue,a[13]=f*G+p*W+m*Y+d*fe,a[2]=x*O+v*E+y*X+g*ne,a[6]=x*R+v*w+y*Z+g*q,a[10]=x*P+v*F+y*ee+g*ue,a[14]=x*G+v*W+y*Y+g*fe,a[3]=_*O+S*E+b*X+T*ne,a[7]=_*R+S*w+b*Z+T*q,a[11]=_*P+S*F+b*ee+T*ue,a[15]=_*G+S*W+b*Y+T*fe,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],s=t[4],o=t[8],a=t[12],l=t[1],c=t[5],h=t[9],u=t[13],f=t[2],p=t[6],m=t[10],d=t[14],x=t[3],v=t[7],y=t[11],g=t[15];return x*(+a*h*p-o*u*p-a*c*m+s*u*m+o*c*d-s*h*d)+v*(+n*h*d-n*u*m+a*l*m-o*l*d+o*u*f-a*h*f)+y*(+n*u*p-n*c*d-a*l*p+s*l*d+a*c*f-s*u*f)+g*(-o*c*f-n*h*p+n*c*m+o*l*p-s*l*m+s*h*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=n,o[14]=s;return this}invert(){let t=this.elements,n=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],f=t[8],p=t[9],m=t[10],d=t[11],x=t[12],v=t[13],y=t[14],g=t[15],_=p*y*u-v*m*u+v*h*d-c*y*d-p*h*g+c*m*g,S=x*m*u-f*y*u-x*h*d+l*y*d+f*h*g-l*m*g,b=f*v*u-x*p*u+x*c*d-l*v*d-f*c*g+l*p*g,T=x*p*h-f*v*h-x*c*m+l*v*m+f*c*y-l*p*y,O=n*_+s*S+o*b+a*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/O;return t[0]=_*R,t[1]=(v*m*a-p*y*a-v*o*d+s*y*d+p*o*g-s*m*g)*R,t[2]=(c*y*a-v*h*a+v*o*u-s*y*u-c*o*g+s*h*g)*R,t[3]=(p*h*a-c*m*a-p*o*u+s*m*u+c*o*d-s*h*d)*R,t[4]=S*R,t[5]=(f*y*a-x*m*a+x*o*d-n*y*d-f*o*g+n*m*g)*R,t[6]=(x*h*a-l*y*a-x*o*u+n*y*u+l*o*g-n*h*g)*R,t[7]=(l*m*a-f*h*a+f*o*u-n*m*u-l*o*d+n*h*d)*R,t[8]=b*R,t[9]=(x*p*a-f*v*a-x*s*d+n*v*d+f*s*g-n*p*g)*R,t[10]=(l*v*a-x*c*a+x*s*u-n*v*u-l*s*g+n*c*g)*R,t[11]=(f*c*a-l*p*a-f*s*u+n*p*u+l*s*d-n*c*d)*R,t[12]=T*R,t[13]=(f*v*o-x*p*o+x*s*m-n*v*m-f*s*y+n*p*y)*R,t[14]=(x*c*o-l*v*o-x*s*h+n*v*h+l*s*y-n*c*y)*R,t[15]=(l*p*o-f*c*o+f*s*h-n*p*h-l*s*m+n*c*m)*R,this}scale(t){let n=this.elements,{x:s,y:o,z:a}=t;return n[0]*=s,n[4]*=o,n[8]*=a,n[1]*=s,n[5]*=o,n[9]*=a,n[2]*=s,n[6]*=o,n[10]*=a,n[3]*=s,n[7]*=o,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(t,n,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,n,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let n=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let s=Math.cos(n),o=Math.sin(n),a=1-s,{x:l,y:c,z:h}=t,u=a*l,f=a*c;return this.set(u*l+s,u*c-o*h,u*h+o*c,0,u*c+o*h,f*c+s,f*h-o*l,0,u*h-o*c,f*h+o*l,a*h*h+s,0,0,0,0,1),this}makeScale(t,n,s){return this.set(t,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,n,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,n,o,1,0,0,0,0,1),this}compose(t,n,s){let o=this.elements,{_x:a,_y:l,_z:c,_w:h}=n,u=a+a,f=l+l,p=c+c,m=a*u,d=a*f,x=a*p,v=l*f,y=l*p,g=c*p,_=h*u,S=h*f,b=h*p,{x:T,y:O,z:R}=s;return o[0]=(1-(v+g))*T,o[1]=(d+b)*T,o[2]=(x-S)*T,o[3]=0,o[4]=(d-b)*O,o[5]=(1-(m+g))*O,o[6]=(y+_)*O,o[7]=0,o[8]=(x+S)*R,o[9]=(y-_)*R,o[10]=(1-(m+v))*R,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,s){let o=this.elements,a=Ji.set(o[0],o[1],o[2]).length(),l=Ji.set(o[4],o[5],o[6]).length(),c=Ji.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],In.copy(this);let u=1/a,f=1/l,p=1/c;return In.elements[0]*=u,In.elements[1]*=u,In.elements[2]*=u,In.elements[4]*=f,In.elements[5]*=f,In.elements[6]*=f,In.elements[8]*=p,In.elements[9]*=p,In.elements[10]*=p,n.setFromRotationMatrix(In),s.x=a,s.y=l,s.z=c,this}makePerspective(t,n,s,o,a,l,c=2000){let h=this.elements,u=2*a/(n-t),f=2*a/(s-o),p=(n+t)/(n-t),m=(s+o)/(s-o),d,x;if(c===2000)d=-(l+a)/(l-a),x=-2*l*a/(l-a);else if(c===2001)d=-l/(l-a),x=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=f,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,s,o,a,l,c=2000){let h=this.elements,u=1/(n-t),f=1/(s-o),p=1/(l-a),m=(n+t)*u,d=(s+o)*f,x,v;if(c===2000)x=(l+a)*p,v=-2*p;else if(c===2001)x=a*p,v=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*f,h[9]=0,h[13]=-d,h[2]=0,h[6]=0,h[10]=v,h[14]=-x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,s=t.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<16;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){let s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t[n+9]=s[9],t[n+10]=s[10],t[n+11]=s[11],t[n+12]=s[12],t[n+13]=s[13],t[n+14]=s[14],t[n+15]=s[15],t}}var Ji=new I,In=new qe,cu=new I(0,0,0),hu=new I(1,1,1),li=new I,sr=new I,gn=new I,La=new qe,Oa=new cn;class Sn{constructor(t=0,n=0,s=0,o=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,s,o=this._order){return this._x=t,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],f=o[9],p=o[2],m=o[6],d=o[10];switch(n){case"XYZ":if(this._y=Math.asin(qt(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-f,d),this._z=Math.atan2(-l,a);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-qt(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(c,d),this._z=Math.atan2(h,u);else this._y=Math.atan2(-p,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(qt(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-p,d),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,a);break;case"ZYX":if(this._y=Math.asin(-qt(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(m,d),this._z=Math.atan2(h,a);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin(qt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,a);else this._x=0,this._y=Math.atan2(c,d);break;case"XZY":if(this._z=Math.asin(-qt(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,a);else this._x=Math.atan2(-f,d),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,n,s){return La.makeRotationFromQuaternion(t),this.setFromRotationMatrix(La,n,s)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Oa.setFromEuler(this),this.setFromQuaternion(Oa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class ko{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var uu=0,Ua=new I,Zi=new cn,Xn=new qe,rr=new I,bs=new I,fu=new I,du=new cn,Na=new I(1,0,0),Da=new I(0,1,0),Ba=new I(0,0,1),Ha={type:"added"},pu={type:"removed"},Yi={type:"childadded",child:null},oo={type:"childremoved",child:null};class Rt extends Pi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();let t=new I,n=new Sn,s=new cn,o=new I(1,1,1);function a(){s.setFromEuler(n,!1)}function l(){n.setFromQuaternion(s,void 0,!1)}n._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new qe},normalMatrix:{value:new et}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Zi.setFromAxisAngle(t,n),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,n){return Zi.setFromAxisAngle(t,n),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(Na,t)}rotateY(t){return this.rotateOnAxis(Da,t)}rotateZ(t){return this.rotateOnAxis(Ba,t)}translateOnAxis(t,n){return Ua.copy(t).applyQuaternion(this.quaternion),this.position.add(Ua.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Na,t)}translateY(t){return this.translateOnAxis(Da,t)}translateZ(t){return this.translateOnAxis(Ba,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,n,s){if(t.isVector3)rr.copy(t);else rr.set(t,n,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Xn.lookAt(bs,rr,this.up);else Xn.lookAt(rr,bs,this.up);if(this.quaternion.setFromRotationMatrix(Xn),o)Xn.extractRotation(o.matrixWorld),Zi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Zi.invert())}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ha),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let n=this.children.indexOf(t);if(n!==-1)t.parent=null,this.children.splice(n,1),t.dispatchEvent(pu),oo.child=t,this.dispatchEvent(oo),oo.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ha),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,n);if(l!==void 0)return l}return}getObjectsByProperty(t,n,s=[]){if(this[t]===n)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,n,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(t)}traverseAncestors(t){let n=this.parent;if(n!==null)t(n),n.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateMatrixWorld(t)}updateWorldMatrix(t,n){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(n===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t==="string",s={};if(n)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];a(t.shapes,p)}else a(t.shapes,h)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(a(t.materials,this.material[h]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];o.animations.push(a(t.animations,h))}}if(n){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),f=l(t.images),p=l(t.shapes),m=l(t.skeletons),d=l(t.animations),x=l(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(f.length>0)s.images=f;if(p.length>0)s.shapes=p;if(m.length>0)s.skeletons=m;if(d.length>0)s.animations=d;if(x.length>0)s.nodes=x}return s.object=o,s;function l(c){let h=[];for(let u in c){let f=c[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Rt.DEFAULT_UP=new I(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new I,qn=new I,ao=new I,Jn=new I,Ki=new I,Qi=new I,za=new I,lo=new I,co=new I,ho=new I,uo=new yt,fo=new yt,po=new yt;class Mn{constructor(t=new I,n=new I,s=new I){this.a=t,this.b=n,this.c=s}static getNormal(t,n,s,o){o.subVectors(s,n),Pn.subVectors(t,n),o.cross(Pn);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,n,s,o,a){Pn.subVectors(o,n),qn.subVectors(s,n),ao.subVectors(t,n);let l=Pn.dot(Pn),c=Pn.dot(qn),h=Pn.dot(ao),u=qn.dot(qn),f=qn.dot(ao),p=l*u-c*c;if(p===0)return a.set(0,0,0),null;let m=1/p,d=(u*h-c*f)*m,x=(l*f-c*h)*m;return a.set(1-d-x,x,d)}static containsPoint(t,n,s,o){if(this.getBarycoord(t,n,s,o,Jn)===null)return!1;return Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,n,s,o,a,l,c,h){if(this.getBarycoord(t,n,s,o,Jn)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(a,Jn.x),h.addScaledVector(l,Jn.y),h.addScaledVector(c,Jn.z),h}static getInterpolatedAttribute(t,n,s,o,a,l){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,s),po.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(uo,a.x),l.addScaledVector(fo,a.y),l.addScaledVector(po,a.z),l}static isFrontFacing(t,n,s,o){return Pn.subVectors(s,n),qn.subVectors(t,n),Pn.cross(qn).dot(o)<0?!0:!1}set(t,n,s){return this.a.copy(t),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(t,n,s,o){return this.a.copy(t[n]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,s,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Pn.cross(qn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Mn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,s,o,a){return Mn.getInterpolation(t,this.a,this.b,this.c,n,s,o,a)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let s=this.a,o=this.b,a=this.c,l,c;Ki.subVectors(o,s),Qi.subVectors(a,s),lo.subVectors(t,s);let h=Ki.dot(lo),u=Qi.dot(lo);if(h<=0&&u<=0)return n.copy(s);co.subVectors(t,o);let f=Ki.dot(co),p=Qi.dot(co);if(f>=0&&p<=f)return n.copy(o);let m=h*p-f*u;if(m<=0&&h>=0&&f<=0)return l=h/(h-f),n.copy(s).addScaledVector(Ki,l);ho.subVectors(t,a);let d=Ki.dot(ho),x=Qi.dot(ho);if(x>=0&&d<=x)return n.copy(a);let v=d*u-h*x;if(v<=0&&u>=0&&x<=0)return c=u/(u-x),n.copy(s).addScaledVector(Qi,c);let y=f*x-d*p;if(y<=0&&p-f>=0&&d-x>=0)return za.subVectors(a,o),c=(p-f)/(p-f+(d-x)),n.copy(o).addScaledVector(za,c);let g=1/(y+v+m);return l=v*g,c=m*g,n.copy(s).addScaledVector(Ki,l).addScaledVector(Qi,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},or={h:0,s:0,l:0};function mo(t,n,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(n-t)*6*s;if(s<0.5)return n;if(s<0.6666666666666666)return t+(n-t)*6*(0.6666666666666666-s);return t}class Te{constructor(t,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,s)}set(t,n,s){if(n===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,n,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,lt.toWorkingColorSpace(this,n),this}setRGB(t,n,s,o=lt.workingColorSpace){return this.r=t,this.g=n,this.b=s,lt.toWorkingColorSpace(this,o),this}setHSL(t,n,s,o=lt.workingColorSpace){if(t=zo(t,1),n=qt(n,0,1),s=qt(s,0,1),n===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+n):s+n-s*n,l=2*s-a;this.r=mo(l,a,t+0.3333333333333333),this.g=mo(l,a,t),this.b=mo(l,a,t-0.3333333333333333)}return lt.toWorkingColorSpace(this,o),this}setStyle(t,n="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);else if(l===6)return this.setHex(parseInt(a,16),n);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n="srgb"){let s=jl[t.toLowerCase()];if(s!==void 0)this.setHex(s,n);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return lt.fromWorkingColorSpace(rn.copy(this),t),Math.round(qt(rn.r*255,0,255))*65536+Math.round(qt(rn.g*255,0,255))*256+Math.round(qt(rn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=lt.workingColorSpace){lt.fromWorkingColorSpace(rn.copy(this),n);let{r:s,g:o,b:a}=rn,l=Math.max(s,o,a),c=Math.min(s,o,a),h,u,f=(c+l)/2;if(c===l)h=0,u=0;else{let p=l-c;switch(u=f<=0.5?p/(l+c):p/(2-l-c),l){case s:h=(o-a)/p+(o<a?6:0);break;case o:h=(a-s)/p+2;break;case a:h=(s-o)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,n=lt.workingColorSpace){return lt.fromWorkingColorSpace(rn.copy(this),n),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t="srgb"){lt.fromWorkingColorSpace(rn.copy(this),t);let{r:n,g:s,b:o}=rn;if(t!=="srgb")return`color(${t} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,n,s){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+n,ci.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,s){return this.r=t.r+(n.r-t.r)*s,this.g=t.g+(n.g-t.g)*s,this.b=t.b+(n.b-t.b)*s,this}lerpHSL(t,n){this.getHSL(ci),t.getHSL(or);let s=Ls(ci.h,or.h,n),o=Ls(ci.s,or.s,n),a=Ls(ci.l,or.l,n);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*n+a[3]*s+a[6]*o,this.g=a[1]*n+a[4]*s+a[7]*o,this.b=a[2]*n+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var rn=new Te;Te.NAMES=jl;var mu=0;class xn extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Ln(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let n in t){let s=t[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[n]=s}}toJSON(t){let n=t===void 0||typeof t==="string";if(n)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}if(n){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,s=null;if(n!==null){let o=n.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=n[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class un extends xn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var $t=new I,ar=new ye;class Pt{constructor(t,n,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,s){t*=this.itemSize,s*=n.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=n.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)ar.fromBufferAttribute(this,n),ar.applyMatrix3(t),this.setXY(n,ar.x,ar.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix3(t),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyMatrix4(t){for(let n=0,s=this.count;n<s;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix4(t),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)$t.fromBufferAttribute(this,n),$t.applyNormalMatrix(t),this.setXYZ(n,$t.x,$t.y,$t.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)$t.fromBufferAttribute(this,n),$t.transformDirection(t),this.setXYZ(n,$t.x,$t.y,$t.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let s=this.array[t*this.itemSize+n];if(this.normalized)s=Fn(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=wt(s,this.array);return this.array[t*this.itemSize+n]=s,this}getX(t){let n=this.array[t*this.itemSize];if(this.normalized)n=Fn(n,this.array);return n}setX(t,n){if(this.normalized)n=wt(n,this.array);return this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];if(this.normalized)n=Fn(n,this.array);return n}setY(t,n){if(this.normalized)n=wt(n,this.array);return this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];if(this.normalized)n=Fn(n,this.array);return n}setZ(t,n){if(this.normalized)n=wt(n,this.array);return this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];if(this.normalized)n=Fn(n,this.array);return n}setW(t,n){if(this.normalized)n=wt(n,this.array);return this.array[t*this.itemSize+3]=n,this}setXY(t,n,s){if(t*=this.itemSize,this.normalized)n=wt(n,this.array),s=wt(s,this.array);return this.array[t+0]=n,this.array[t+1]=s,this}setXYZ(t,n,s,o){if(t*=this.itemSize,this.normalized)n=wt(n,this.array),s=wt(s,this.array),o=wt(o,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,n,s,o,a){if(t*=this.itemSize,this.normalized)n=wt(n,this.array),s=wt(s,this.array),o=wt(o,this.array),a=wt(a,this.array);return this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Vo extends Pt{constructor(t,n,s){super(new Uint16Array(t),n,s)}}class Wo extends Pt{constructor(t,n,s){super(new Uint32Array(t),n,s)}}class Ut extends Pt{constructor(t,n,s){super(new Float32Array(t),n,s)}}var gu=0,bn=new qe,go=new Rt,ji=new I,_n=new hn,Ms=new hn,jt=new I;class Nt extends Pi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Zl(t))?Wo:Vo)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,s=0){this.groups.push({start:t,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(t),n.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new et().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,n,s){return bn.makeTranslation(t,n,s),this.applyMatrix4(bn),this}scale(t,n,s){return bn.makeScale(t,n,s),this.applyMatrix4(bn),this}lookAt(t){return go.lookAt(t),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Ut(s,3))}else{for(let s=0,o=n.count;s<o;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>n.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new hn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];if(_n.setFromBufferAttribute(a),this.morphTargetsRelative)jt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(jt);else this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new An;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let s=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),n)for(let a=0,l=n.length;a<l;a++){let c=n[a];if(Ms.setFromBufferAttribute(c),this.morphTargetsRelative)jt.addVectors(_n.min,Ms.min),_n.expandByPoint(jt),jt.addVectors(_n.max,Ms.max),_n.expandByPoint(jt);else _n.expandByPoint(Ms.min),_n.expandByPoint(Ms.max)}_n.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)jt.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(jt));if(n)for(let a=0,l=n.length;a<l;a++){let c=n[a],h=this.morphTargetsRelative;for(let u=0,f=c.count;u<f;u++){if(jt.fromBufferAttribute(c,u),h)ji.fromBufferAttribute(t,u),jt.add(ji);o=Math.max(o,s.distanceToSquared(jt))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=n;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Pt(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let P=0;P<s.count;P++)c[P]=new I,h[P]=new I;let u=new I,f=new I,p=new I,m=new ye,d=new ye,x=new ye,v=new I,y=new I;function g(P,G,E){u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,G),p.fromBufferAttribute(s,E),m.fromBufferAttribute(a,P),d.fromBufferAttribute(a,G),x.fromBufferAttribute(a,E),f.sub(u),p.sub(u),d.sub(m),x.sub(m);let w=1/(d.x*x.y-x.x*d.y);if(!isFinite(w))return;v.copy(f).multiplyScalar(x.y).addScaledVector(p,-d.y).multiplyScalar(w),y.copy(p).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(w),c[P].add(v),c[G].add(v),c[E].add(v),h[P].add(y),h[G].add(y),h[E].add(y)}let _=this.groups;if(_.length===0)_=[{start:0,count:t.count}];for(let P=0,G=_.length;P<G;++P){let E=_[P],{start:w,count:F}=E;for(let W=w,X=w+F;W<X;W+=3)g(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let S=new I,b=new I,T=new I,O=new I;function R(P){T.fromBufferAttribute(o,P),O.copy(T);let G=c[P];S.copy(G),S.sub(T.multiplyScalar(T.dot(G))).normalize(),b.crossVectors(O,G);let w=b.dot(h[P])<0?-1:1;l.setXYZW(P,S.x,S.y,S.z,w)}for(let P=0,G=_.length;P<G;++P){let E=_[P],{start:w,count:F}=E;for(let W=w,X=w+F;W<X;W+=3)R(t.getX(W+0)),R(t.getX(W+1)),R(t.getX(W+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Pt(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let m=0,d=s.count;m<d;m++)s.setXYZ(m,0,0,0);let o=new I,a=new I,l=new I,c=new I,h=new I,u=new I,f=new I,p=new I;if(t)for(let m=0,d=t.count;m<d;m+=3){let x=t.getX(m+0),v=t.getX(m+1),y=t.getX(m+2);o.fromBufferAttribute(n,x),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),f.subVectors(l,a),p.subVectors(o,a),f.cross(p),c.fromBufferAttribute(s,x),h.fromBufferAttribute(s,v),u.fromBufferAttribute(s,y),c.add(f),h.add(f),u.add(f),s.setXYZ(x,c.x,c.y,c.z),s.setXYZ(v,h.x,h.y,h.z),s.setXYZ(y,u.x,u.y,u.z)}else for(let m=0,d=n.count;m<d;m+=3)o.fromBufferAttribute(n,m+0),a.fromBufferAttribute(n,m+1),l.fromBufferAttribute(n,m+2),f.subVectors(l,a),p.subVectors(o,a),f.cross(p),s.setXYZ(m+0,f.x,f.y,f.z),s.setXYZ(m+1,f.x,f.y,f.z),s.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,s=t.count;n<s;n++)jt.fromBufferAttribute(t,n),jt.normalize(),t.setXYZ(n,jt.x,jt.y,jt.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:f,normalized:p}=c,m=new u.constructor(h.length*f),d=0,x=0;for(let v=0,y=h.length;v<y;v++){if(c.isInterleavedBufferAttribute)d=h[v]*c.data.stride+c.offset;else d=h[v]*f;for(let g=0;g<f;g++)m[x++]=u[d++]}return new Pt(m,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new Nt,s=this.index.array,o=this.attributes;for(let c in o){let h=o[c],u=t(h,s);n.setAttribute(c,u)}let a=this.morphAttributes;for(let c in a){let h=[],u=a[c];for(let f=0,p=u.length;f<p;f++){let m=u[f],d=t(m,s);h.push(d)}n.morphAttributes[c]=h}n.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let n=this.index;if(n!==null)t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let o={},a=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,m=u.length;p<m;p++){let d=u[p];f.push(d.toJSON(t.data))}if(f.length>0)o[h]=f,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(n));let o=t.attributes;for(let u in o){let f=o[u];this.setAttribute(u,f.clone(n))}let a=t.morphAttributes;for(let u in a){let f=[],p=a[u];for(let m=0,d=p.length;m<d;m++)f.push(p[m].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,f=l.length;u<f;u++){let p=l[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ga=new qe,Ai=new zs,lr=new An,$a=new I,cr=new I,hr=new I,ur=new I,_o=new I,fr=new I,ka=new I,dr=new I;class Ie extends Rt{constructor(t=new Nt,n=new un){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){if(super.copy(t,n),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,n){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;n.fromBufferAttribute(o,t);let c=this.morphTargetInfluences;if(a&&c){fr.set(0,0,0);for(let h=0,u=a.length;h<u;h++){let f=c[h],p=a[h];if(f===0)continue;if(_o.fromBufferAttribute(p,t),l)fr.addScaledVector(_o,f);else fr.addScaledVector(_o.sub(n),f)}n.add(fr)}return n}raycast(t,n){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(lr.copy(s.boundingSphere),lr.applyMatrix4(a),Ai.copy(t.ray).recast(t.near),lr.containsPoint(Ai.origin)===!1){if(Ai.intersectSphere(lr,$a)===null)return;if(Ai.origin.distanceToSquared($a)>(t.far-t.near)**2)return}if(Ga.copy(a).invert(),Ai.copy(t.ray).applyMatrix4(Ga),s.boundingBox!==null){if(Ai.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,n,Ai)}_computeIntersections(t,n,s){let o,a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,u=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,{groups:m,drawRange:d}=a;if(c!==null)if(Array.isArray(l))for(let x=0,v=m.length;x<v;x++){let y=m[x],g=l[y.materialIndex],_=Math.max(y.start,d.start),S=Math.min(c.count,Math.min(y.start+y.count,d.start+d.count));for(let b=_,T=S;b<T;b+=3){let O=c.getX(b),R=c.getX(b+1),P=c.getX(b+2);if(o=pr(this,g,t,s,u,f,p,O,R,P),o)o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,n.push(o)}}else{let x=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let y=x,g=v;y<g;y+=3){let _=c.getX(y),S=c.getX(y+1),b=c.getX(y+2);if(o=pr(this,l,t,s,u,f,p,_,S,b),o)o.faceIndex=Math.floor(y/3),n.push(o)}}else if(h!==void 0)if(Array.isArray(l))for(let x=0,v=m.length;x<v;x++){let y=m[x],g=l[y.materialIndex],_=Math.max(y.start,d.start),S=Math.min(h.count,Math.min(y.start+y.count,d.start+d.count));for(let b=_,T=S;b<T;b+=3){let O=b,R=b+1,P=b+2;if(o=pr(this,g,t,s,u,f,p,O,R,P),o)o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,n.push(o)}}else{let x=Math.max(0,d.start),v=Math.min(h.count,d.start+d.count);for(let y=x,g=v;y<g;y+=3){let _=y,S=y+1,b=y+2;if(o=pr(this,l,t,s,u,f,p,_,S,b),o)o.faceIndex=Math.floor(y/3),n.push(o)}}}}function _u(t,n,s,o,a,l,c,h){let u;if(n.side===1)u=o.intersectTriangle(c,l,a,!0,h);else u=o.intersectTriangle(a,l,c,n.side===0,h);if(u===null)return null;dr.copy(h),dr.applyMatrix4(t.matrixWorld);let f=s.ray.origin.distanceTo(dr);if(f<s.near||f>s.far)return null;return{distance:f,point:dr.clone(),object:t}}function pr(t,n,s,o,a,l,c,h,u,f){t.getVertexPosition(h,cr),t.getVertexPosition(u,hr),t.getVertexPosition(f,ur);let p=_u(t,n,s,o,cr,hr,ur,ka);if(p){let m=new I;if(Mn.getBarycoord(ka,cr,hr,ur,m),a)p.uv=Mn.getInterpolatedAttribute(a,h,u,f,m,new ye);if(l)p.uv1=Mn.getInterpolatedAttribute(l,h,u,f,m,new ye);if(c){if(p.normal=Mn.getInterpolatedAttribute(c,h,u,f,m,new I),p.normal.dot(o.direction)>0)p.normal.multiplyScalar(-1)}let d={a:h,b:u,c:f,normal:new I,materialIndex:0};Mn.getNormal(cr,hr,ur,d.normal),p.face=d,p.barycoord=m}return p}class Ft extends Nt{constructor(t=1,n=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:n,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let h=[],u=[],f=[],p=[],m=0,d=0;x("z","y","x",-1,-1,s,n,t,l,a,0),x("z","y","x",1,-1,s,n,-t,l,a,1),x("x","z","y",1,1,t,s,n,o,l,2),x("x","z","y",1,-1,t,s,-n,o,l,3),x("x","y","z",1,-1,t,n,s,o,a,4),x("x","y","z",-1,-1,t,n,-s,o,a,5),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(p,2));function x(v,y,g,_,S,b,T,O,R,P,G){let E=b/R,w=T/P,F=b/2,W=T/2,X=O/2,Z=R+1,ee=P+1,Y=0,ne=0,q=new I;for(let ue=0;ue<ee;ue++){let fe=ue*w-W;for(let De=0;De<Z;De++){let Ve=De*E-F;q[v]=Ve*_,q[y]=fe*S,q[g]=X,u.push(q.x,q.y,q.z),q[v]=0,q[y]=0,q[g]=O>0?1:-1,f.push(q.x,q.y,q.z),p.push(De/R),p.push(1-ue/P),Y+=1}}for(let ue=0;ue<P;ue++)for(let fe=0;fe<R;fe++){let De=m+fe+Z*ue,Ve=m+fe+Z*(ue+1),Q=m+(fe+1)+Z*(ue+1),oe=m+(fe+1)+Z*ue;h.push(De,Ve,oe),h.push(Ve,Q,oe),ne+=6}c.addGroup(d,ne,G),d+=ne,m+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(t){let n={};for(let s in t){n[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[s][o]=null;else n[s][o]=a.clone();else if(Array.isArray(a))n[s][o]=a.slice();else n[s][o]=a}}return n}function ln(t){let n={};for(let s=0;s<t.length;s++){let o=us(t[s]);for(let a in o)n[a]=o[a]}return n}function xu(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}function ec(t){let n=t.getRenderTarget();if(n===null)return t.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return lt.workingColorSpace}var yu={clone:us,merge:ln},vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends xn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=xu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)n.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)n.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)n.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)n.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)n.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)n.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)n.uniforms[o]={type:"m4",value:l.toArray()};else n.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)n.extensions=s;return n}}class Xo extends Rt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=2000}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var hi=new I,Va=new ye,Wa=new ye;class Jt extends Xo{constructor(t=50,n=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=0.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fs*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Fs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,s){hi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,n){return this.getViewBounds(t,Va,Wa),n.subVectors(Wa,Va)}setViewOffset(t,n,s,o,a,l){if(this.aspect=t/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Fs*0.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;a+=l.offsetX*o/h,n-=l.offsetY*s/u,o*=l.width/h,s*=l.height/u}let c=this.filmOffset;if(c!==0)a+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,n,n-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}var es=-90,ts=1;class tc extends Rt{constructor(t,n,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Jt(es,ts,t,n);o.layers=this.layers,this.add(o);let a=new Jt(es,ts,t,n);a.layers=this.layers,this.add(a);let l=new Jt(es,ts,t,n);l.layers=this.layers,this.add(l);let c=new Jt(es,ts,t,n);c.layers=this.layers,this.add(c);let h=new Jt(es,ts,t,n);h.layers=this.layers,this.add(h);let u=new Jt(es,ts,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[s,o,a,l,c,h]=n;for(let u of n)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,c,h,u,f]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(n,a),t.setRenderTarget(s,1,o),t.render(n,l),t.setRenderTarget(s,2,o),t.render(n,c),t.setRenderTarget(s,3,o),t.render(n,h),t.setRenderTarget(s,4,o),t.render(n,u),s.texture.generateMipmaps=v,t.setRenderTarget(s,5,o),t.render(n,f),t.setRenderTarget(p,m,d),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}}class qo extends kt{constructor(t,n,s,o,a,l,c,h,u,f){t=t!==void 0?t:[],n=n!==void 0?n:301;super(t,n,s,o,a,l,c,h,u,f);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nc extends di{constructor(t=1,n={}){super(t,t,n);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new qo(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ft(5,5,5),a=new Kn({name:"CubemapFromEquirect",uniforms:us(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let l=new Ie(o,a),c=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new tc(1,10,this).update(t,l),n.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,n,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(n,s,o);t.setRenderTarget(a)}}var xo=new I,Mu=new I,Su=new et;class ui{constructor(t=new I(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,s,o){return this.normal.set(t,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,s){let o=xo.subVectors(s,n).cross(Mu.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let s=t.delta(xo),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return n.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return n<0&&s>0||s<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let s=n||Su.getNormalMatrix(t),o=this.coplanarPoint(xo).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ei=new An,mr=new I;class Ur{constructor(t=new ui,n=new ui,s=new ui,o=new ui,a=new ui,l=new ui){this.planes=[t,n,s,o,a,l]}set(t,n,s,o,a,l){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(s),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){let n=this.planes;for(let s=0;s<6;s++)n[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,n=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],f=o[5],p=o[6],m=o[7],d=o[8],x=o[9],v=o[10],y=o[11],g=o[12],_=o[13],S=o[14],b=o[15];if(s[0].setComponents(h-a,m-u,y-d,b-g).normalize(),s[1].setComponents(h+a,m+u,y+d,b+g).normalize(),s[2].setComponents(h+l,m+f,y+x,b+_).normalize(),s[3].setComponents(h-l,m-f,y-x,b-_).normalize(),s[4].setComponents(h-c,m-p,y-v,b-S).normalize(),n===2000)s[5].setComponents(h+c,m+p,y+v,b+S).normalize();else if(n===2001)s[5].setComponents(c,p,v,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let n=t.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();Ei.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){return Ei.center.set(0,0,0),Ei.radius=0.7071067811865476,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let n=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let n=this.planes;for(let s=0;s<6;s++){let o=n[s];if(mr.x=o.normal.x>0?t.max.x:t.min.x,mr.y=o.normal.y>0?t.max.y:t.min.y,mr.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ic(){let t=null,n=!1,s=null,o=null;function a(l,c){s(l,c),o=t.requestAnimationFrame(a)}return{start:function(){if(n===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),n=!0},stop:function(){t.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function Au(t){let n=new WeakMap;function s(h,u){let{array:f,usage:p}=h,m=f.byteLength,d=t.createBuffer();t.bindBuffer(u,d),t.bufferData(u,f,p),h.onUploadCallback();let x;if(f instanceof Float32Array)x=t.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=t.SHORT;else if(f instanceof Uint32Array)x=t.UNSIGNED_INT;else if(f instanceof Int32Array)x=t.INT;else if(f instanceof Int8Array)x=t.BYTE;else if(f instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:m}}function o(h,u,f){let{array:p,updateRanges:m}=u;if(t.bindBuffer(f,h),m.length===0)t.bufferSubData(f,0,p);else{m.sort((x,v)=>x.start-v.start);let d=0;for(let x=1;x<m.length;x++){let v=m[d],y=m[x];if(y.start<=v.start+v.count+1)v.count=Math.max(v.count,y.start+y.count-v.start);else++d,m[d]=y}m.length=d+1;for(let x=0,v=m.length;x<v;x++){let y=m[x];t.bufferSubData(f,y.start*p.BYTES_PER_ELEMENT,p,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;return n.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=n.get(h);if(u)t.deleteBuffer(u.buffer),n.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let p=n.get(h);if(!p||p.version<h.version)n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let f=n.get(h);if(f===void 0)n.set(h,s(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(f.buffer,h,u),f.version=h.version}}return{get:a,remove:l,update:c}}class gi extends Nt{constructor(t=1,n=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:s,heightSegments:o};let a=t/2,l=n/2,c=Math.floor(s),h=Math.floor(o),u=c+1,f=h+1,p=t/c,m=n/h,d=[],x=[],v=[],y=[];for(let g=0;g<f;g++){let _=g*m-l;for(let S=0;S<u;S++){let b=S*p-a;x.push(b,-_,0),v.push(0,0,1),y.push(S/c),y.push(1-g/h)}}for(let g=0;g<h;g++)for(let _=0;_<c;_++){let S=_+u*g,b=_+u*(g+1),T=_+1+u*(g+1),O=_+1+u*g;d.push(S,b,O),d.push(b,T,O)}this.setIndex(d),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Du=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ju=`#define PI 3.141592653589793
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
} // validated`,Zu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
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
#endif`,Af=`struct PhysicalMaterial {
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
}`,Ef=`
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
#endif`;var Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ed=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,td=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hd=`float getShadowMask() {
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
}`,ud=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pd=`#ifdef USE_SKINNING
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
#endif`,md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_d=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yd=`#ifdef USE_TRANSMISSION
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
#endif`,vd=`#ifdef USE_TRANSMISSION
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Td=`uniform sampler2D t2D;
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
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Id=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pd=`#include <common>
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
}`,Fd=`#if DEPTH_PACKING == 3200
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
}`,Ld=`#define DISTANCE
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
}`,Od=`#define DISTANCE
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
}`,Ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dd=`uniform float scale;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,Hd=`#include <common>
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
}`,zd=`uniform vec3 diffuse;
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
}`,Gd=`#define LAMBERT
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
}`,$d=`#define LAMBERT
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
}`,kd=`#define MATCAP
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
}`,Vd=`#define MATCAP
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
}`,Wd=`#define NORMAL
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
}`,Xd=`#define NORMAL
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
}`,qd=`#define PHONG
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
}`,Jd=`#define PHONG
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
}`,Zd=`#define STANDARD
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
}`,Yd=`#define STANDARD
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
}`,Kd=`#define TOON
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
}`,Qd=`#define TOON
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
}`,jd=`uniform float size;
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
}`,ep=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,np=`uniform vec3 color;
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
}`,ip=`uniform float rotation;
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
}`,sp=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Eu,alphahash_pars_fragment:Tu,alphamap_fragment:wu,alphamap_pars_fragment:Ru,alphatest_fragment:Cu,alphatest_pars_fragment:Iu,aomap_fragment:Pu,aomap_pars_fragment:Fu,batching_pars_vertex:Lu,batching_vertex:Ou,begin_vertex:Uu,beginnormal_vertex:Nu,bsdfs:Du,iridescence_fragment:Bu,bumpmap_pars_fragment:Hu,clipping_planes_fragment:zu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:$u,clipping_planes_vertex:ku,color_fragment:Vu,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:qu,common:Ju,cube_uv_reflection_fragment:Zu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:Ku,displacementmap_vertex:Qu,emissivemap_fragment:ju,emissivemap_pars_fragment:ef,colorspace_fragment:tf,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:of,envmap_pars_vertex:af,envmap_physical_pars_fragment:xf,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:ff,gradientmap_pars_fragment:df,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:_f,lights_toon_fragment:yf,lights_toon_pars_fragment:vf,lights_phong_fragment:bf,lights_phong_pars_fragment:Mf,lights_physical_fragment:Sf,lights_physical_pars_fragment:Af,lights_fragment_begin:Ef,lights_fragment_maps:Tf,lights_fragment_end:wf,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Pf,map_fragment:Ff,map_pars_fragment:Lf,map_particle_fragment:Of,map_particle_pars_fragment:Uf,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Df,morphinstance_vertex:Bf,morphcolor_vertex:Hf,morphnormal_vertex:zf,morphtarget_pars_vertex:Gf,morphtarget_vertex:$f,normal_fragment_begin:kf,normal_fragment_maps:Vf,normal_pars_fragment:Wf,normal_pars_vertex:Xf,normal_vertex:qf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Zf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:Qf,opaque_fragment:jf,packing:ed,premultiplied_alpha_fragment:td,project_vertex:nd,dithering_fragment:id,dithering_pars_fragment:sd,roughnessmap_fragment:rd,roughnessmap_pars_fragment:od,shadowmap_pars_fragment:ad,shadowmap_pars_vertex:ld,shadowmap_vertex:cd,shadowmask_pars_fragment:hd,skinbase_vertex:ud,skinning_pars_vertex:fd,skinning_vertex:dd,skinnormal_vertex:pd,specularmap_fragment:md,specularmap_pars_fragment:gd,tonemapping_fragment:_d,tonemapping_pars_fragment:xd,transmission_fragment:yd,transmission_pars_fragment:vd,uv_pars_fragment:bd,uv_pars_vertex:Md,uv_vertex:Sd,worldpos_vertex:Ad,background_vert:Ed,background_frag:Td,backgroundCube_vert:wd,backgroundCube_frag:Rd,cube_vert:Cd,cube_frag:Id,depth_vert:Pd,depth_frag:Fd,distanceRGBA_vert:Ld,distanceRGBA_frag:Od,equirect_vert:Ud,equirect_frag:Nd,linedashed_vert:Dd,linedashed_frag:Bd,meshbasic_vert:Hd,meshbasic_frag:zd,meshlambert_vert:Gd,meshlambert_frag:$d,meshmatcap_vert:kd,meshmatcap_frag:Vd,meshnormal_vert:Wd,meshnormal_frag:Xd,meshphong_vert:qd,meshphong_frag:Jd,meshphysical_vert:Zd,meshphysical_frag:Yd,meshtoon_vert:Kd,meshtoon_frag:Qd,points_vert:jd,points_frag:ep,shadow_vert:tp,shadow_frag:np,sprite_vert:ip,sprite_frag:sp},me={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ye(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},zn={basic:{uniforms:ln([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:ln([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Te(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:ln([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:ln([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:ln([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Te(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:ln([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:ln([me.points,me.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:ln([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:ln([me.common,me.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:ln([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:ln([me.sprite,me.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:ln([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:ln([me.lights,me.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};zn.physical={uniforms:ln([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var gr={r:0,b:0,g:0},Ti=new Sn,rp=new qe;function op(t,n,s,o,a,l,c){let h=new Te(0),u=l===!0?0:1,f,p,m=null,d=0,x=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture)b=(S.backgroundBlurriness>0?s:n).get(b);return b}function y(S){let b=!1,T=v(S);if(T===null)_(h,u);else if(T&&T.isColor)_(T,1),b=!0;let O=t.xr.getEnvironmentBlendMode();if(O==="additive")o.buffers.color.setClear(0,0,0,1,c);else if(O==="alpha-blend")o.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||b)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function g(S,b){let T=v(b);if(T&&(T.isCubeTexture||T.mapping===306)){if(p===void 0)p=new Ie(new Ft(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:us(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p);if(Ti.copy(b.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1)Ti.y*=-1,Ti.z*=-1;if(p.material.uniforms.envMap.value=T,p.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(rp.makeRotationFromEuler(Ti)),p.material.toneMapped=lt.getTransfer(T.colorSpace)!=="srgb",m!==T||d!==T.version||x!==t.toneMapping)p.material.needsUpdate=!0,m=T,d=T.version,x=t.toneMapping;p.layers.enableAll(),S.unshift(p,p.geometry,p.material,0,0,null)}else if(T&&T.isTexture){if(f===void 0)f=new Ie(new gi(2,2),new Kn({name:"BackgroundMaterial",uniforms:us(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(f);if(f.material.uniforms.t2D.value=T,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.toneMapped=lt.getTransfer(T.colorSpace)!=="srgb",T.matrixAutoUpdate===!0)T.updateMatrix();if(f.material.uniforms.uvTransform.value.copy(T.matrix),m!==T||d!==T.version||x!==t.toneMapping)f.material.needsUpdate=!0,m=T,d=T.version,x=t.toneMapping;f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)}}function _(S,b){S.getRGB(gr,ec(t)),o.buffers.color.setClear(gr.r,gr.g,gr.b,b,c)}return{getClearColor:function(){return h},setClearColor:function(S,b=1){h.set(S),u=b,_(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(S){u=S,_(h,u)},render:y,addToRenderList:g}}function ap(t,n){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=d(null),l=a,c=!1;function h(w,F,W,X,Z){let ee=!1,Y=m(X,W,F);if(l!==Y)l=Y,f(l.object);if(ee=x(w,X,W,Z),ee)v(w,X,W,Z);if(Z!==null)n.update(Z,t.ELEMENT_ARRAY_BUFFER);if(ee||c){if(c=!1,T(w,F,W,X),Z!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(Z).buffer)}}function u(){return t.createVertexArray()}function f(w){return t.bindVertexArray(w)}function p(w){return t.deleteVertexArray(w)}function m(w,F,W){let X=W.wireframe===!0,Z=o[w.id];if(Z===void 0)Z={},o[w.id]=Z;let ee=Z[F.id];if(ee===void 0)ee={},Z[F.id]=ee;let Y=ee[X];if(Y===void 0)Y=d(u()),ee[X]=Y;return Y}function d(w){let F=[],W=[],X=[];for(let Z=0;Z<s;Z++)F[Z]=0,W[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:X,object:w,attributes:{},index:null}}function x(w,F,W,X){let Z=l.attributes,ee=F.attributes,Y=0,ne=W.getAttributes();for(let q in ne)if(ne[q].location>=0){let fe=Z[q],De=ee[q];if(De===void 0){if(q==="instanceMatrix"&&w.instanceMatrix)De=w.instanceMatrix;if(q==="instanceColor"&&w.instanceColor)De=w.instanceColor}if(fe===void 0)return!0;if(fe.attribute!==De)return!0;if(De&&fe.data!==De.data)return!0;Y++}if(l.attributesNum!==Y)return!0;if(l.index!==X)return!0;return!1}function v(w,F,W,X){let Z={},ee=F.attributes,Y=0,ne=W.getAttributes();for(let q in ne)if(ne[q].location>=0){let fe=ee[q];if(fe===void 0){if(q==="instanceMatrix"&&w.instanceMatrix)fe=w.instanceMatrix;if(q==="instanceColor"&&w.instanceColor)fe=w.instanceColor}let De={};if(De.attribute=fe,fe&&fe.data)De.data=fe.data;Z[q]=De,Y++}l.attributes=Z,l.attributesNum=Y,l.index=X}function y(){let w=l.newAttributes;for(let F=0,W=w.length;F<W;F++)w[F]=0}function g(w){_(w,0)}function _(w,F){let W=l.newAttributes,X=l.enabledAttributes,Z=l.attributeDivisors;if(W[w]=1,X[w]===0)t.enableVertexAttribArray(w),X[w]=1;if(Z[w]!==F)t.vertexAttribDivisor(w,F),Z[w]=F}function S(){let w=l.newAttributes,F=l.enabledAttributes;for(let W=0,X=F.length;W<X;W++)if(F[W]!==w[W])t.disableVertexAttribArray(W),F[W]=0}function b(w,F,W,X,Z,ee,Y){if(Y===!0)t.vertexAttribIPointer(w,F,W,Z,ee);else t.vertexAttribPointer(w,F,W,X,Z,ee)}function T(w,F,W,X){y();let Z=X.attributes,ee=W.getAttributes(),Y=F.defaultAttributeValues;for(let ne in ee){let q=ee[ne];if(q.location>=0){let ue=Z[ne];if(ue===void 0){if(ne==="instanceMatrix"&&w.instanceMatrix)ue=w.instanceMatrix;if(ne==="instanceColor"&&w.instanceColor)ue=w.instanceColor}if(ue!==void 0){let fe=ue.normalized,De=ue.itemSize,Ve=n.get(ue);if(Ve===void 0)continue;let{buffer:Q,type:oe,bytesPerElement:Oe}=Ve,Be=oe===t.INT||oe===t.UNSIGNED_INT||ue.gpuType===1013;if(ue.isInterleavedBufferAttribute){let pe=ue.data,Ge=pe.stride,ut=ue.offset;if(pe.isInstancedInterleavedBuffer){for(let it=0;it<q.locationSize;it++)_(q.location+it,pe.meshPerAttribute);if(w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=pe.meshPerAttribute*pe.count}else for(let it=0;it<q.locationSize;it++)g(q.location+it);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let it=0;it<q.locationSize;it++)b(q.location+it,De/q.locationSize,oe,fe,Ge*Oe,(ut+De/q.locationSize*it)*Oe,Be)}else{if(ue.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)_(q.location+pe,ue.meshPerAttribute);if(w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0)X._maxInstanceCount=ue.meshPerAttribute*ue.count}else for(let pe=0;pe<q.locationSize;pe++)g(q.location+pe);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let pe=0;pe<q.locationSize;pe++)b(q.location+pe,De/q.locationSize,oe,fe,De*Oe,De/q.locationSize*pe*Oe,Be)}}else if(Y!==void 0){let fe=Y[ne];if(fe!==void 0)switch(fe.length){case 2:t.vertexAttrib2fv(q.location,fe);break;case 3:t.vertexAttrib3fv(q.location,fe);break;case 4:t.vertexAttrib4fv(q.location,fe);break;default:t.vertexAttrib1fv(q.location,fe)}}}}S()}function O(){G();for(let w in o){let F=o[w];for(let W in F){let X=F[W];for(let Z in X)p(X[Z].object),delete X[Z];delete F[W]}delete o[w]}}function R(w){if(o[w.id]===void 0)return;let F=o[w.id];for(let W in F){let X=F[W];for(let Z in X)p(X[Z].object),delete X[Z];delete F[W]}delete o[w.id]}function P(w){for(let F in o){let W=o[F];if(W[w.id]===void 0)continue;let X=W[w.id];for(let Z in X)p(X[Z].object),delete X[Z];delete W[w.id]}}function G(){if(E(),c=!0,l===a)return;l=a,f(l.object)}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:G,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function lp(t,n,s){let o;function a(f){o=f}function l(f,p){t.drawArrays(o,f,p),s.update(p,o,1)}function c(f,p,m){if(m===0)return;t.drawArraysInstanced(o,f,p,m),s.update(p,o,m)}function h(f,p,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,f,0,p,0,m);let x=0;for(let v=0;v<m;v++)x+=p[v];s.update(x,o,1)}function u(f,p,m,d){if(m===0)return;let x=n.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<f.length;v++)c(f[v],p[v],d[v]);else{x.multiDrawArraysInstancedWEBGL(o,f,0,p,0,d,0,m);let v=0;for(let y=0;y<m;y++)v+=p[y]*d[y];s.update(v,o,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cp(t,n,s,o){let a;function l(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let P=n.get("EXT_texture_filter_anisotropic");a=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(P){if(P!==1023&&o.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(P){let G=P===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(P!==1009&&o.convert(P)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==1015&&!G)return!1;return!0}function u(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let f=s.precision!==void 0?s.precision:"highp",p=u(f);if(p!==f)console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p;let m=s.logarithmicDepthBuffer===!0,d=s.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),T=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),O=v>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:m,reverseDepthBuffer:d,maxTextures:x,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:O,maxSamples:R}}function hp(t){let n=this,s=null,o=0,a=!1,l=!1,c=new ui,h=new et,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let x=m.length!==0||d||o!==0||a;return a=d,o=m.length,x},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,d){s=p(m,d,0)},this.setState=function(m,d,x){let{clippingPlanes:v,clipIntersection:y,clipShadows:g}=m,_=t.get(m);if(!a||v===null||v.length===0||l&&!g)if(l)p(null);else f();else{let S=l?0:o,b=S*4,T=_.clippingState||null;u.value=T,T=p(v,d,b,x);for(let O=0;O!==b;++O)T[O]=s[O];_.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function f(){if(u.value!==s)u.value=s,u.needsUpdate=o>0;n.numPlanes=o,n.numIntersection=0}function p(m,d,x,v){let y=m!==null?m.length:0,g=null;if(y!==0){if(g=u.value,v!==!0||g===null){let _=x+y*4,S=d.matrixWorldInverse;if(h.getNormalMatrix(S),g===null||g.length<_)g=new Float32Array(_);for(let b=0,T=x;b!==y;++b,T+=4)c.copy(m[b]).applyMatrix4(S,h),c.normal.toArray(g,T),g[T+3]=c.constant}u.value=g,u.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,g}}function up(t){let n=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function o(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(n.has(c)){let u=n.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let f=new nc(u.height);return f.fromEquirectangularTexture(t,c),n.set(c,f),c.addEventListener("dispose",a),s(f.texture,c.mapping)}else return null}}return c}function a(c){let h=c.target;h.removeEventListener("dispose",a);let u=n.get(h);if(u!==void 0)n.delete(h),u.dispose()}function l(){n=new WeakMap}return{get:o,dispose:l}}class Gs extends Xo{constructor(t=-1,n=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,c=o+n,h=o-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,l=a+u*this.view.width,c-=f*this.view.offsetY,h=c-f*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}var ls=4,Xa=[0.125,0.215,0.35,0.446,0.526,0.582],Ci=20,yo=new Gs,qa=new Te,vo=null,bo=0,Mo=0,So=!1,Ri=(1+Math.sqrt(5))/2,ns=1/Ri,Ja=[new I(-Ri,ns,0),new I(Ri,ns,0),new I(-ns,0,Ri),new I(ns,0,Ri),new I(0,Ri,-ns),new I(0,Ri,ns),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Oo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,s=0.1,o=100){vo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),n>0)this._blur(a,0,0,n);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Ka(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Ya(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vo,bo,Mo),this._renderer.xr.enabled=So,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,n){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);vo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=n||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=Za(t,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Za(t,n,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fp(a)),this._blurMaterial=dp(a,t,n)}return o}_compileMaterial(t){let n=new Ie(this._lodPlanes[0],t);this._renderer.compile(n,yo)}_sceneToCubeUV(t,n,s,o){let c=new Jt(90,1,n,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,{autoClear:p,toneMapping:m}=f;f.getClearColor(qa),f.toneMapping=0,f.autoClear=!1;let d=new un({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new Ie(new Ft,d),v=!1,y=t.background;if(y){if(y.isColor)d.color.copy(y),t.background=null,v=!0}else d.color.copy(qa),v=!0;for(let g=0;g<6;g++){let _=g%3;if(_===0)c.up.set(0,h[g],0),c.lookAt(u[g],0,0);else if(_===1)c.up.set(0,0,h[g]),c.lookAt(0,u[g],0);else c.up.set(0,h[g],0),c.lookAt(0,0,u[g]);let S=this._cubeSize;if(_r(o,_*S,g>2?S:0,S,S),f.setRenderTarget(o),v)f.render(x,c);f.render(t,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=m,f.autoClear=p,t.background=y}_textureToCubeUV(t,n){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=Ka();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Ya();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new Ie(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let h=this._cubeSize;_r(n,0,0,3*h,2*h),s.setRenderTarget(n),s.render(l,yo)}_applyPMREM(t){let n=this._renderer,s=n.autoClear;n.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=Ja[(o-a-1)%Ja.length];this._blur(t,a-1,a,l,c)}n.autoClear=s}_blur(t,n,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,n,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,n,s,o,a,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let f=3,p=new Ie(this._lodPlanes[o],u),m=u.uniforms,d=this._sizeLods[s]-1,x=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),v=a/x,y=isFinite(a)?1+Math.floor(f*v):Ci;if(y>Ci)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ci}`);let g=[],_=0;for(let R=0;R<Ci;++R){let P=R/v,G=Math.exp(-P*P/2);if(g.push(G),R===0)_+=G;else if(R<y)_+=2*G}for(let R=0;R<g.length;R++)g[R]=g[R]/_;if(m.envMap.value=t.texture,m.samples.value=y,m.weights.value=g,m.latitudinal.value=l==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:S}=this;m.dTheta.value=x,m.mipInt.value=S-s;let b=this._sizeLods[o],T=3*b*(o>S-ls?o-S+ls:0),O=4*(this._cubeSize-b);_r(n,T,O,3*b,2*b),h.setRenderTarget(n),h.render(p,yo)}}function fp(t){let n=[],s=[],o=[],a=t,l=t-ls+1+Xa.length;for(let c=0;c<l;c++){let h=Math.pow(2,a);s.push(h);let u=1/h;if(c>t-ls)u=Xa[c-t+ls-1];else if(c===0)u=0;o.push(u);let f=1/(h-2),p=-f,m=1+f,d=[p,p,m,p,m,m,p,p,m,m,p,m],x=6,v=6,y=3,g=2,_=1,S=new Float32Array(y*v*x),b=new Float32Array(g*v*x),T=new Float32Array(_*v*x);for(let R=0;R<x;R++){let P=R%3*2/3-1,G=R>2?0:-1,E=[P,G,0,P+0.6666666666666666,G,0,P+0.6666666666666666,G+1,0,P,G,0,P+0.6666666666666666,G+1,0,P,G+1,0];S.set(E,y*v*R),b.set(d,g*v*R);let w=[R,R,R,R,R,R];T.set(w,_*v*R)}let O=new Nt;if(O.setAttribute("position",new Pt(S,y)),O.setAttribute("uv",new Pt(b,g)),O.setAttribute("faceIndex",new Pt(T,_)),n.push(O),a>ls)a--}return{lodPlanes:n,sizeLods:s,sigmas:o}}function Za(t,n,s){let o=new di(t,n,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function _r(t,n,s,o,a){t.viewport.set(n,s,o,a),t.scissor.set(n,s,o,a)}function dp(t,n,s){let o=new Float32Array(Ci),a=new I(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ya(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ka(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Jo(){return`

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
	`}function pp(t){let n=new WeakMap,s=null;function o(h){if(h&&h.isTexture){let u=h.mapping,f=u===303||u===304,p=u===301||u===302;if(f||p){let m=n.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d){if(s===null)s=new Oo(t);return m=f?s.fromEquirectangular(h,m):s.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let x=h.image;if(f&&x&&x.height>0||p&&x&&a(x)){if(s===null)s=new Oo(t);return m=f?s.fromEquirectangular(h):s.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",l),m.texture}else return null}}}return h}function a(h){let u=0,f=6;for(let p=0;p<f;p++)if(h[p]!==void 0)u++;return u===f}function l(h){let u=h.target;u.removeEventListener("dispose",l);let f=n.get(u);if(f!==void 0)n.delete(u),f.dispose()}function c(){if(n=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:c}}function mp(t){let n={};function s(o){if(n[o]!==void 0)return n[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return n[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)Is("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function gp(t,n,s,o){let a={},l=new WeakMap;function c(m){let d=m.target;if(d.index!==null)n.remove(d.index);for(let v in d.attributes)n.remove(d.attributes[v]);for(let v in d.morphAttributes){let y=d.morphAttributes[v];for(let g=0,_=y.length;g<_;g++)n.remove(y[g])}d.removeEventListener("dispose",c),delete a[d.id];let x=l.get(d);if(x)n.remove(x),l.delete(d);if(o.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0)delete d._maxInstanceCount;s.memory.geometries--}function h(m,d){if(a[d.id]===!0)return d;return d.addEventListener("dispose",c),a[d.id]=!0,s.memory.geometries++,d}function u(m){let d=m.attributes;for(let v in d)n.update(d[v],t.ARRAY_BUFFER);let x=m.morphAttributes;for(let v in x){let y=x[v];for(let g=0,_=y.length;g<_;g++)n.update(y[g],t.ARRAY_BUFFER)}}function f(m){let d=[],x=m.index,v=m.attributes.position,y=0;if(x!==null){let S=x.array;y=x.version;for(let b=0,T=S.length;b<T;b+=3){let O=S[b+0],R=S[b+1],P=S[b+2];d.push(O,R,R,P,P,O)}}else if(v!==void 0){let S=v.array;y=v.version;for(let b=0,T=S.length/3-1;b<T;b+=3){let O=b+0,R=b+1,P=b+2;d.push(O,R,R,P,P,O)}}else return;let g=new((Zl(d))?Wo:Vo)(d,1);g.version=y;let _=l.get(m);if(_)n.remove(_);l.set(m,g)}function p(m){let d=l.get(m);if(d){let x=m.index;if(x!==null){if(d.version<x.version)f(m)}}else f(m);return l.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function _p(t,n,s){let o;function a(d){o=d}let l,c;function h(d){l=d.type,c=d.bytesPerElement}function u(d,x){t.drawElements(o,x,l,d*c),s.update(x,o,1)}function f(d,x,v){if(v===0)return;t.drawElementsInstanced(o,x,l,d*c,v),s.update(x,o,v)}function p(d,x,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,x,0,l,d,0,v);let g=0;for(let _=0;_<v;_++)g+=x[_];s.update(g,o,1)}function m(d,x,v,y){if(v===0)return;let g=n.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<d.length;_++)f(d[_]/c,x[_],y[_]);else{g.multiDrawElementsInstancedWEBGL(o,x,0,l,d,0,y,0,v);let _=0;for(let S=0;S<v;S++)_+=x[S]*y[S];s.update(_,o,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function xp(t){let n={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(l/3);break;case t.LINES:s.lines+=h*(l/2);break;case t.LINE_STRIP:s.lines+=h*(l-1);break;case t.LINE_LOOP:s.lines+=h*l;break;case t.POINTS:s.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:n,render:s,programs:null,autoReset:!0,reset:a,update:o}}function yp(t,n,s){let o=new WeakMap,a=new yt;function l(c,h,u){let f=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,d=o.get(h);if(d===void 0||d.count!==m){let E=function(){P.dispose(),o.delete(h),h.removeEventListener("dispose",E)};if(d!==void 0)d.texture.dispose();let x=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],_=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],b=0;if(x===!0)b=1;if(v===!0)b=2;if(y===!0)b=3;let T=h.attributes.position.count*b,O=1;if(T>n.maxTextureSize)O=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize;let R=new Float32Array(T*O*4*m),P=new $o(R,T,O,m);P.type=1015,P.needsUpdate=!0;let G=b*4;for(let w=0;w<m;w++){let F=g[w],W=_[w],X=S[w],Z=T*O*4*w;for(let ee=0;ee<F.count;ee++){let Y=ee*G;if(x===!0)a.fromBufferAttribute(F,ee),R[Z+Y+0]=a.x,R[Z+Y+1]=a.y,R[Z+Y+2]=a.z,R[Z+Y+3]=0;if(v===!0)a.fromBufferAttribute(W,ee),R[Z+Y+4]=a.x,R[Z+Y+5]=a.y,R[Z+Y+6]=a.z,R[Z+Y+7]=0;if(y===!0)a.fromBufferAttribute(X,ee),R[Z+Y+8]=a.x,R[Z+Y+9]=a.y,R[Z+Y+10]=a.z,R[Z+Y+11]=X.itemSize===4?a.w:1}}d={count:m,texture:P,size:new ye(T,O)},o.set(h,d),h.addEventListener("dispose",E)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let x=0;for(let y=0;y<f.length;y++)x+=f[y];let v=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(t,"morphTargetBaseInfluence",v),u.getUniforms().setValue(t,"morphTargetInfluences",f)}u.getUniforms().setValue(t,"morphTargetsTexture",d.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:l}}function vp(t,n,s,o){let a=new WeakMap;function l(u){let f=o.render.frame,p=u.geometry,m=n.get(u,p);if(a.get(m)!==f)n.update(m),a.set(m,f);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(a.get(u)!==f){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,f)}}if(u.isSkinnedMesh){let d=u.skeleton;if(a.get(d)!==f)d.update(),a.set(d,f)}return m}function c(){a=new WeakMap}function h(u){let f=u.target;if(f.removeEventListener("dispose",h),s.remove(f.instanceMatrix),f.instanceColor!==null)s.remove(f.instanceColor)}return{update:l,dispose:c}}class Zo extends kt{constructor(t,n,s,o,a,l,c,h,u,f=1026){if(f!==1026&&f!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&f===1026)s=1014;if(s===void 0&&f===1027)s=1020;super(null,o,a,l,c,h,f,s,u);this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);if(this.compareFunction!==null)n.compareFunction=this.compareFunction;return n}}var sc=new kt,Qa=new Zo(1,1),rc=new $o,oc=new Ql,ac=new qo,ja=[],el=[],tl=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function ps(t,n,s){let o=t[0];if(o<=0||o>0)return t;let a=n*s,l=ja[a];if(l===void 0)l=new Float32Array(a),ja[a]=l;if(n!==0){o.toArray(l,0);for(let c=1,h=0;c!==n;++c)h+=s,t[c].toArray(l,h)}return l}function Zt(t,n){if(t.length!==n.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==n[s])return!1;return!0}function Yt(t,n){for(let s=0,o=n.length;s<o;s++)t[s]=n[s]}function Nr(t,n){let s=el[n];if(s===void 0)s=new Int32Array(n),el[n]=s;for(let o=0;o!==n;++o)s[o]=t.allocateTextureUnit();return s}function bp(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1f(this.addr,n),s[0]=n}function Mp(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2f(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Zt(s,n))return;t.uniform2fv(this.addr,n),Yt(s,n)}}function Sp(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3f(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else if(n.r!==void 0){if(s[0]!==n.r||s[1]!==n.g||s[2]!==n.b)t.uniform3f(this.addr,n.r,n.g,n.b),s[0]=n.r,s[1]=n.g,s[2]=n.b}else{if(Zt(s,n))return;t.uniform3fv(this.addr,n),Yt(s,n)}}function Ap(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4f(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Zt(s,n))return;t.uniform4fv(this.addr,n),Yt(s,n)}}function Ep(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Zt(s,n))return;t.uniformMatrix2fv(this.addr,!1,n),Yt(s,n)}else{if(Zt(s,o))return;il.set(o),t.uniformMatrix2fv(this.addr,!1,il),Yt(s,o)}}function Tp(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Zt(s,n))return;t.uniformMatrix3fv(this.addr,!1,n),Yt(s,n)}else{if(Zt(s,o))return;nl.set(o),t.uniformMatrix3fv(this.addr,!1,nl),Yt(s,o)}}function wp(t,n){let s=this.cache,o=n.elements;if(o===void 0){if(Zt(s,n))return;t.uniformMatrix4fv(this.addr,!1,n),Yt(s,n)}else{if(Zt(s,o))return;tl.set(o),t.uniformMatrix4fv(this.addr,!1,tl),Yt(s,o)}}function Rp(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1i(this.addr,n),s[0]=n}function Cp(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2i(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Zt(s,n))return;t.uniform2iv(this.addr,n),Yt(s,n)}}function Ip(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3i(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(Zt(s,n))return;t.uniform3iv(this.addr,n),Yt(s,n)}}function Pp(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4i(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Zt(s,n))return;t.uniform4iv(this.addr,n),Yt(s,n)}}function Fp(t,n){let s=this.cache;if(s[0]===n)return;t.uniform1ui(this.addr,n),s[0]=n}function Lp(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y)t.uniform2ui(this.addr,n.x,n.y),s[0]=n.x,s[1]=n.y}else{if(Zt(s,n))return;t.uniform2uiv(this.addr,n),Yt(s,n)}}function Op(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z)t.uniform3ui(this.addr,n.x,n.y,n.z),s[0]=n.x,s[1]=n.y,s[2]=n.z}else{if(Zt(s,n))return;t.uniform3uiv(this.addr,n),Yt(s,n)}}function Up(t,n){let s=this.cache;if(n.x!==void 0){if(s[0]!==n.x||s[1]!==n.y||s[2]!==n.z||s[3]!==n.w)t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=n.w}else{if(Zt(s,n))return;t.uniform4uiv(this.addr,n),Yt(s,n)}}function Np(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)Qa.compareFunction=515,l=Qa;else l=sc;s.setTexture2D(n||l,a)}function Dp(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(n||oc,a)}function Bp(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(n||ac,a)}function Hp(t,n,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(n||rc,a)}function zp(t){switch(t){case 5126:return bp;case 35664:return Mp;case 35665:return Sp;case 35666:return Ap;case 35674:return Ep;case 35675:return Tp;case 35676:return wp;case 5124:case 35670:return Rp;case 35667:case 35671:return Cp;case 35668:case 35672:return Ip;case 35669:case 35673:return Pp;case 5125:return Fp;case 36294:return Lp;case 36295:return Op;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return Hp}}function Gp(t,n){t.uniform1fv(this.addr,n)}function $p(t,n){let s=ps(n,this.size,2);t.uniform2fv(this.addr,s)}function kp(t,n){let s=ps(n,this.size,3);t.uniform3fv(this.addr,s)}function Vp(t,n){let s=ps(n,this.size,4);t.uniform4fv(this.addr,s)}function Wp(t,n){let s=ps(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function Xp(t,n){let s=ps(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function qp(t,n){let s=ps(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function Jp(t,n){t.uniform1iv(this.addr,n)}function Zp(t,n){t.uniform2iv(this.addr,n)}function Yp(t,n){t.uniform3iv(this.addr,n)}function Kp(t,n){t.uniform4iv(this.addr,n)}function Qp(t,n){t.uniform1uiv(this.addr,n)}function jp(t,n){t.uniform2uiv(this.addr,n)}function em(t,n){t.uniform3uiv(this.addr,n)}function tm(t,n){t.uniform4uiv(this.addr,n)}function nm(t,n,s){let o=this.cache,a=n.length,l=Nr(s,a);if(!Zt(o,l))t.uniform1iv(this.addr,l),Yt(o,l);for(let c=0;c!==a;++c)s.setTexture2D(n[c]||sc,l[c])}function im(t,n,s){let o=this.cache,a=n.length,l=Nr(s,a);if(!Zt(o,l))t.uniform1iv(this.addr,l),Yt(o,l);for(let c=0;c!==a;++c)s.setTexture3D(n[c]||oc,l[c])}function sm(t,n,s){let o=this.cache,a=n.length,l=Nr(s,a);if(!Zt(o,l))t.uniform1iv(this.addr,l),Yt(o,l);for(let c=0;c!==a;++c)s.setTextureCube(n[c]||ac,l[c])}function rm(t,n,s){let o=this.cache,a=n.length,l=Nr(s,a);if(!Zt(o,l))t.uniform1iv(this.addr,l),Yt(o,l);for(let c=0;c!==a;++c)s.setTexture2DArray(n[c]||rc,l[c])}function om(t){switch(t){case 5126:return Gp;case 35664:return $p;case 35665:return kp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return qp;case 5124:case 35670:return Jp;case 35667:case 35671:return Zp;case 35668:case 35672:return Yp;case 35669:case 35673:return Kp;case 5125:return Qp;case 36294:return jp;case 36295:return em;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}class lc{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.setValue=zp(n.type)}}class cc{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=om(n.type)}}class hc{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let c=o[a];c.setValue(t,n[c.id],s)}}}var Ao=/(\w+)(\])?(\[|\.)?/g;function sl(t,n){t.seq.push(n),t.map[n.id]=n}function am(t,n,s){let o=t.name,a=o.length;Ao.lastIndex=0;while(!0){let l=Ao.exec(o),c=Ao.lastIndex,h=l[1],u=l[2]==="]",f=l[3];if(u)h=h|0;if(f===void 0||f==="["&&c+2===a){sl(s,f===void 0?new lc(h,t,n):new cc(h,t,n));break}else{let m=s.map[h];if(m===void 0)m=new hc(h),sl(s,m);s=m}}}class Os{constructor(t,n){this.seq=[],this.map={};let s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(n,o),l=t.getUniformLocation(n,a.name);am(a,l,this)}}setValue(t,n,s,o){let a=this.map[n];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,n,s){let o=n[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,n,s,o){for(let a=0,l=n.length;a!==l;++a){let c=n[a],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,o)}}static seqWithValue(t,n){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in n)s.push(l)}return s}}function rl(t,n,s){let o=t.createShader(n);return t.shaderSource(o,s),t.compileShader(o),o}var lm=37297,cm=0;function hm(t,n){let s=t.split(`
`),o=[],a=Math.max(n-6,0),l=Math.min(n+6,s.length);for(let c=a;c<l;c++){let h=c+1;o.push(`${h===n?">":" "} ${h}: ${s[c]}`)}return o.join(`
`)}var ol=new et;function um(t){lt._getMatrix(ol,lt.workingColorSpace,t);let n=`mat3( ${ol.elements.map((s)=>s.toFixed(4))} )`;switch(lt.getTransfer(t)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function al(t,n,s){let o=t.getShaderParameter(n,t.COMPILE_STATUS),a=t.getShaderInfoLog(n).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+hm(t.getShaderSource(n),c)}else return a}function fm(t,n){let s=um(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function dm(t,n){let s;switch(n){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var xr=new I;function pm(){lt.getLuminanceCoefficients(xr);let t=xr.x.toFixed(4),n=xr.y.toFixed(4),s=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function mm(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function gm(t){let n=[];for(let s in t){let o=t[s];if(o===!1)continue;n.push("#define "+s+" "+o)}return n.join(`
`)}function _m(t,n){let s={},o=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(n,a),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;s[c]={type:l.type,location:t.getAttribLocation(n,c),locationSize:h}}return s}function Ps(t){return t!==""}function ll(t,n){let s=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function cl(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(t){return t.replace(xm,vm)}var ym=new Map;function vm(t,n){let s=nt[n];if(s===void 0){let o=ym.get(n);if(o!==void 0)s=nt[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw Error("Can not resolve #include <"+n+">")}return Uo(s)}var bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hl(t){return t.replace(bm,Mm)}function Mm(t,n,s,o){let a="";for(let l=parseInt(n);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function ul(t){let n=`precision ${t.precision} float;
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
	`;if(t.precision==="highp")n+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")n+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")n+=`
#define LOW_PRECISION`;return n}function Sm(t){let n="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)n="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)n="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)n="SHADOWMAP_TYPE_VSM";return n}function Am(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:n="ENVMAP_TYPE_CUBE";break;case 306:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Em(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:n="ENVMAP_MODE_REFRACTION";break}return n}function Tm(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:n="ENVMAP_BLENDING_MULTIPLY";break;case 1:n="ENVMAP_BLENDING_MIX";break;case 2:n="ENVMAP_BLENDING_ADD";break}return n}function wm(t){let n=t.envMapCubeUVHeight;if(n===null)return null;let s=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function Rm(t,n,s,o){let a=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=s,u=Sm(s),f=Am(s),p=Em(s),m=Tm(s),d=wm(s),x=mm(s),v=gm(l),y=a.createProgram(),g,_,S=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(g=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,v].filter(Ps).join(`
`),g.length>0)g+=`
`;if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,v].filter(Ps).join(`
`),_.length>0)_+=`
`}else g=[ul(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,v,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+p:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),_=[ul(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,v,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+f:"",s.envMap?"#define "+p:"",s.envMap?"#define "+m:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?nt.tonemapping_pars_fragment:"",s.toneMapping!==0?dm("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,fm("linearToOutputTexel",s.outputColorSpace),pm(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(Ps).join(`
`);if(c=Uo(c),c=ll(c,s),c=cl(c,s),h=Uo(h),h=ll(h,s),h=cl(h,s),c=hl(c),h=hl(h),s.isRawShaderMaterial!==!0)S=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_;let b=S+g+c,T=S+_+h,O=rl(a,a.VERTEX_SHADER,b),R=rl(a,a.FRAGMENT_SHADER,T);if(a.attachShader(y,O),a.attachShader(y,R),s.index0AttributeName!==void 0)a.bindAttribLocation(y,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(y,0,"position");a.linkProgram(y);function P(F){if(t.debug.checkShaderErrors){let W=a.getProgramInfoLog(y).trim(),X=a.getShaderInfoLog(O).trim(),Z=a.getShaderInfoLog(R).trim(),ee=!0,Y=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(ee=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,y,O,R);else{let ne=al(a,O,"vertex"),q=al(a,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+ne+`
`+q)}else if(W!=="")console.warn("THREE.WebGLProgram: Program Info Log:",W);else if(X===""||Z==="")Y=!1;if(Y)F.diagnostics={runnable:ee,programLog:W,vertexShader:{log:X,prefix:g},fragmentShader:{log:Z,prefix:_}}}a.deleteShader(O),a.deleteShader(R),G=new Os(a,y),E=_m(a,y)}let G;this.getUniforms=function(){if(G===void 0)P(this);return G};let E;this.getAttributes=function(){if(E===void 0)P(this);return E};let w=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=a.getProgramParameter(y,lm);return w},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=cm++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=R,this}var Cm=0;class uc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:n,fragmentShader:s}=t,o=this._getShaderStage(n),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let n=this.materialCache.get(t);for(let s of n)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,s=n.get(t);if(s===void 0)s=new Set,n.set(t,s);return s}_getShaderStage(t){let n=this.shaderCache,s=n.get(t);if(s===void 0)s=new fc(t),n.set(t,s);return s}}class fc{constructor(t){this.id=Cm++,this.code=t,this.usedTimes=0}}function Im(t,n,s,o,a,l,c){let h=new ko,u=new uc,f=new Set,p=[],{logarithmicDepthBuffer:m,vertexTextures:d,precision:x}=a,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){if(f.add(E),E===0)return"uv";return`uv${E}`}function g(E,w,F,W,X){let Z=W.fog,ee=X.geometry,Y=E.isMeshStandardMaterial?W.environment:null,ne=(E.isMeshStandardMaterial?s:n).get(E.envMap||Y),q=!!ne&&ne.mapping===306?ne.image.height:null,ue=v[E.type];if(E.precision!==null){if(x=a.getMaxPrecision(E.precision),x!==E.precision)console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",x,"instead.")}let fe=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,De=fe!==void 0?fe.length:0,Ve=0;if(ee.morphAttributes.position!==void 0)Ve=1;if(ee.morphAttributes.normal!==void 0)Ve=2;if(ee.morphAttributes.color!==void 0)Ve=3;let Q,oe,Oe,Be;if(ue){let ot=zn[ue];Q=ot.vertexShader,oe=ot.fragmentShader}else Q=E.vertexShader,oe=E.fragmentShader,u.update(E),Oe=u.getVertexShaderID(E),Be=u.getFragmentShaderID(E);let pe=t.getRenderTarget(),Ge=t.state.buffers.depth.getReversed(),ut=X.isInstancedMesh===!0,it=X.isBatchedMesh===!0,ct=!!E.map,Ht=!!E.matcap,D=!!ne,Vt=!!E.aoMap,gt=!!E.lightMap,ht=!!E.bumpMap,we=!!E.normalMap,dt=!!E.displacementMap,Ue=!!E.emissiveMap,Ze=!!E.metalnessMap,C=!!E.roughnessMap,M=E.anisotropy>0,k=E.clearcoat>0,se=E.dispersion>0,ie=E.iridescence>0,K=E.sheen>0,Ne=E.transmission>0,de=M&&!!E.anisotropyMap,Ee=k&&!!E.clearcoatMap,Ye=k&&!!E.clearcoatNormalMap,ae=k&&!!E.clearcoatRoughnessMap,be=ie&&!!E.iridescenceMap,je=ie&&!!E.iridescenceThicknessMap,We=K&&!!E.sheenColorMap,Se=K&&!!E.sheenRoughnessMap,Me=!!E.specularMap,Ke=!!E.specularColorMap,Ct=!!E.specularIntensityMap,L=Ne&&!!E.transmissionMap,re=Ne&&!!E.thicknessMap,j=!!E.gradientMap,te=!!E.alphaMap,_e=E.alphaTest>0,ge=!!E.alphaHash,Je=!!E.extensions,It=0;if(E.toneMapped){if(pe===null||pe.isXRRenderTarget===!0)It=t.toneMapping}let Dt={shaderID:ue,shaderType:E.type,shaderName:E.name,vertexShader:Q,fragmentShader:oe,defines:E.defines,customVertexShaderID:Oe,customFragmentShaderID:Be,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:x,batching:it,batchingColor:it&&X._colorsTexture!==null,instancing:ut,instancingColor:ut&&X.instanceColor!==null,instancingMorph:ut&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pe===null?t.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:"srgb-linear",alphaToCoverage:!!E.alphaToCoverage,map:ct,matcap:Ht,envMap:D,envMapMode:D&&ne.mapping,envMapCubeUVHeight:q,aoMap:Vt,lightMap:gt,bumpMap:ht,normalMap:we,displacementMap:d&&dt,emissiveMap:Ue,normalMapObjectSpace:we&&E.normalMapType===1,normalMapTangentSpace:we&&E.normalMapType===0,metalnessMap:Ze,roughnessMap:C,anisotropy:M,anisotropyMap:de,clearcoat:k,clearcoatMap:Ee,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ae,dispersion:se,iridescence:ie,iridescenceMap:be,iridescenceThicknessMap:je,sheen:K,sheenColorMap:We,sheenRoughnessMap:Se,specularMap:Me,specularColorMap:Ke,specularIntensityMap:Ct,transmission:Ne,transmissionMap:L,thicknessMap:re,gradientMap:j,opaque:E.transparent===!1&&E.blending===1&&E.alphaToCoverage===!1,alphaMap:te,alphaTest:_e,alphaHash:ge,combine:E.combine,mapUv:ct&&y(E.map.channel),aoMapUv:Vt&&y(E.aoMap.channel),lightMapUv:gt&&y(E.lightMap.channel),bumpMapUv:ht&&y(E.bumpMap.channel),normalMapUv:we&&y(E.normalMap.channel),displacementMapUv:dt&&y(E.displacementMap.channel),emissiveMapUv:Ue&&y(E.emissiveMap.channel),metalnessMapUv:Ze&&y(E.metalnessMap.channel),roughnessMapUv:C&&y(E.roughnessMap.channel),anisotropyMapUv:de&&y(E.anisotropyMap.channel),clearcoatMapUv:Ee&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:je&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:We&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&y(E.sheenRoughnessMap.channel),specularMapUv:Me&&y(E.specularMap.channel),specularColorMapUv:Ke&&y(E.specularColorMap.channel),specularIntensityMapUv:Ct&&y(E.specularIntensityMap.channel),transmissionMapUv:L&&y(E.transmissionMap.channel),thicknessMapUv:re&&y(E.thicknessMap.channel),alphaMapUv:te&&y(E.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(we||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ee.attributes.uv&&(ct||te),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Ge,skinning:X.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ve,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:It,decodeVideoTexture:ct&&E.map.isVideoTexture===!0&&lt.getTransfer(E.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Ue&&E.emissiveMap.isVideoTexture===!0&&lt.getTransfer(E.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===2,flipSided:E.side===1,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Je&&E.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&E.extensions.multiDraw===!0||it)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Dt.vertexUv1s=f.has(1),Dt.vertexUv2s=f.has(2),Dt.vertexUv3s=f.has(3),f.clear(),Dt}function _(E){let w=[];if(E.shaderID)w.push(E.shaderID);else w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID);if(E.defines!==void 0)for(let F in E.defines)w.push(F),w.push(E.defines[F]);if(E.isRawShaderMaterial===!1)S(w,E),b(w,E),w.push(t.outputColorSpace);return w.push(E.customProgramCacheKey),w.join()}function S(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function b(E,w){if(h.disableAll(),w.supportsVertexTextures)h.enable(0);if(w.instancing)h.enable(1);if(w.instancingColor)h.enable(2);if(w.instancingMorph)h.enable(3);if(w.matcap)h.enable(4);if(w.envMap)h.enable(5);if(w.normalMapObjectSpace)h.enable(6);if(w.normalMapTangentSpace)h.enable(7);if(w.clearcoat)h.enable(8);if(w.iridescence)h.enable(9);if(w.alphaTest)h.enable(10);if(w.vertexColors)h.enable(11);if(w.vertexAlphas)h.enable(12);if(w.vertexUv1s)h.enable(13);if(w.vertexUv2s)h.enable(14);if(w.vertexUv3s)h.enable(15);if(w.vertexTangents)h.enable(16);if(w.anisotropy)h.enable(17);if(w.alphaHash)h.enable(18);if(w.batching)h.enable(19);if(w.dispersion)h.enable(20);if(w.batchingColor)h.enable(21);if(E.push(h.mask),h.disableAll(),w.fog)h.enable(0);if(w.useFog)h.enable(1);if(w.flatShading)h.enable(2);if(w.logarithmicDepthBuffer)h.enable(3);if(w.reverseDepthBuffer)h.enable(4);if(w.skinning)h.enable(5);if(w.morphTargets)h.enable(6);if(w.morphNormals)h.enable(7);if(w.morphColors)h.enable(8);if(w.premultipliedAlpha)h.enable(9);if(w.shadowMapEnabled)h.enable(10);if(w.doubleSided)h.enable(11);if(w.flipSided)h.enable(12);if(w.useDepthPacking)h.enable(13);if(w.dithering)h.enable(14);if(w.transmission)h.enable(15);if(w.sheen)h.enable(16);if(w.opaque)h.enable(17);if(w.pointsUvs)h.enable(18);if(w.decodeVideoTexture)h.enable(19);if(w.decodeVideoTextureEmissive)h.enable(20);if(w.alphaToCoverage)h.enable(21);E.push(h.mask)}function T(E){let w=v[E.type],F;if(w){let W=zn[w];F=yu.clone(W.uniforms)}else F=E.uniforms;return F}function O(E,w){let F;for(let W=0,X=p.length;W<X;W++){let Z=p[W];if(Z.cacheKey===w){F=Z,++F.usedTimes;break}}if(F===void 0)F=new Rm(t,w,E,l),p.push(F);return F}function R(E){if(--E.usedTimes===0){let w=p.indexOf(E);p[w]=p[p.length-1],p.pop(),E.destroy()}}function P(E){u.remove(E)}function G(){u.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:T,acquireProgram:O,releaseProgram:R,releaseShaderCache:P,programs:p,dispose:G}}function Pm(){let t=new WeakMap;function n(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function o(c){t.delete(c)}function a(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:n,get:s,remove:o,update:a,dispose:l}}function Fm(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.material.id!==n.material.id)return t.material.id-n.material.id;else if(t.z!==n.z)return t.z-n.z;else return t.id-n.id}function fl(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.z!==n.z)return n.z-t.z;else return t.id-n.id}function dl(){let t=[],n=0,s=[],o=[],a=[];function l(){n=0,s.length=0,o.length=0,a.length=0}function c(m,d,x,v,y,g){let _=t[n];if(_===void 0)_={id:m.id,object:m,geometry:d,material:x,groupOrder:v,renderOrder:m.renderOrder,z:y,group:g},t[n]=_;else _.id=m.id,_.object=m,_.geometry=d,_.material=x,_.groupOrder=v,_.renderOrder=m.renderOrder,_.z=y,_.group=g;return n++,_}function h(m,d,x,v,y,g){let _=c(m,d,x,v,y,g);if(x.transmission>0)o.push(_);else if(x.transparent===!0)a.push(_);else s.push(_)}function u(m,d,x,v,y,g){let _=c(m,d,x,v,y,g);if(x.transmission>0)o.unshift(_);else if(x.transparent===!0)a.unshift(_);else s.unshift(_)}function f(m,d){if(s.length>1)s.sort(m||Fm);if(o.length>1)o.sort(d||fl);if(a.length>1)a.sort(d||fl)}function p(){for(let m=n,d=t.length;m<d;m++){let x=t[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:h,unshift:u,finish:p,sort:f}}function Lm(){let t=new WeakMap;function n(o,a){let l=t.get(o),c;if(l===void 0)c=new dl,t.set(o,[c]);else if(a>=l.length)c=new dl,l.push(c);else c=l[a];return c}function s(){t=new WeakMap}return{get:n,dispose:s}}function Om(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={direction:new I,color:new Te};break;case"SpotLight":s={position:new I,direction:new I,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new I,color:new Te,distance:0,decay:0};break;case"HemisphereLight":s={direction:new I,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":s={color:new Te,position:new I,halfWidth:new I,halfHeight:new I};break}return t[n.id]=s,s}}}function Um(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let s;switch(n.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1000};break}return t[n.id]=s,s}}}var Nm=0;function Dm(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function Bm(t){let n=new Om,s=Um(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)o.probe.push(new I);let a=new I,l=new qe,c=new qe;function h(f){let p=0,m=0,d=0;for(let E=0;E<9;E++)o.probe[E].set(0,0,0);let x=0,v=0,y=0,g=0,_=0,S=0,b=0,T=0,O=0,R=0,P=0;f.sort(Dm);for(let E=0,w=f.length;E<w;E++){let F=f[E],{color:W,intensity:X,distance:Z}=F,ee=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=W.r*X,m+=W.g*X,d+=W.b*X;else if(F.isLightProbe){for(let Y=0;Y<9;Y++)o.probe[Y].addScaledVector(F.sh.coefficients[Y],X);P++}else if(F.isDirectionalLight){let Y=n.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ne=F.shadow,q=s.get(F);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,o.directionalShadow[x]=q,o.directionalShadowMap[x]=ee,o.directionalShadowMatrix[x]=F.shadow.matrix,S++}o.directional[x]=Y,x++}else if(F.isSpotLight){let Y=n.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(W).multiplyScalar(X),Y.distance=Z,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,o.spot[y]=Y;let ne=F.shadow;if(F.map){if(o.spotLightMap[O]=F.map,O++,ne.updateMatrices(F),F.castShadow)R++}if(o.spotLightMatrix[y]=ne.matrix,F.castShadow){let q=s.get(F);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,o.spotShadow[y]=q,o.spotShadowMap[y]=ee,T++}y++}else if(F.isRectAreaLight){let Y=n.get(F);Y.color.copy(W).multiplyScalar(X),Y.halfWidth.set(F.width*0.5,0,0),Y.halfHeight.set(0,F.height*0.5,0),o.rectArea[g]=Y,g++}else if(F.isPointLight){let Y=n.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let ne=F.shadow,q=s.get(F);q.shadowIntensity=ne.intensity,q.shadowBias=ne.bias,q.shadowNormalBias=ne.normalBias,q.shadowRadius=ne.radius,q.shadowMapSize=ne.mapSize,q.shadowCameraNear=ne.camera.near,q.shadowCameraFar=ne.camera.far,o.pointShadow[v]=q,o.pointShadowMap[v]=ee,o.pointShadowMatrix[v]=F.shadow.matrix,b++}o.point[v]=Y,v++}else if(F.isHemisphereLight){let Y=n.get(F);Y.skyColor.copy(F.color).multiplyScalar(X),Y.groundColor.copy(F.groundColor).multiplyScalar(X),o.hemi[_]=Y,_++}}if(g>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=me.LTC_FLOAT_1,o.rectAreaLTC2=me.LTC_FLOAT_2;else o.rectAreaLTC1=me.LTC_HALF_1,o.rectAreaLTC2=me.LTC_HALF_2;o.ambient[0]=p,o.ambient[1]=m,o.ambient[2]=d;let G=o.hash;if(G.directionalLength!==x||G.pointLength!==v||G.spotLength!==y||G.rectAreaLength!==g||G.hemiLength!==_||G.numDirectionalShadows!==S||G.numPointShadows!==b||G.numSpotShadows!==T||G.numSpotMaps!==O||G.numLightProbes!==P)o.directional.length=x,o.spot.length=y,o.rectArea.length=g,o.point.length=v,o.hemi.length=_,o.directionalShadow.length=S,o.directionalShadowMap.length=S,o.pointShadow.length=b,o.pointShadowMap.length=b,o.spotShadow.length=T,o.spotShadowMap.length=T,o.directionalShadowMatrix.length=S,o.pointShadowMatrix.length=b,o.spotLightMatrix.length=T+O-R,o.spotLightMap.length=O,o.numSpotLightShadowsWithMaps=R,o.numLightProbes=P,G.directionalLength=x,G.pointLength=v,G.spotLength=y,G.rectAreaLength=g,G.hemiLength=_,G.numDirectionalShadows=S,G.numPointShadows=b,G.numSpotShadows=T,G.numSpotMaps=O,G.numLightProbes=P,o.version=Nm++}function u(f,p){let m=0,d=0,x=0,v=0,y=0,g=p.matrixWorldInverse;for(let _=0,S=f.length;_<S;_++){let b=f[_];if(b.isDirectionalLight){let T=o.directional[m];T.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(g),m++}else if(b.isSpotLight){let T=o.spot[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let T=o.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),c.identity(),l.copy(b.matrixWorld),l.premultiply(g),c.extractRotation(l),T.halfWidth.set(b.width*0.5,0,0),T.halfHeight.set(0,b.height*0.5,0),T.halfWidth.applyMatrix4(c),T.halfHeight.applyMatrix4(c),v++}else if(b.isPointLight){let T=o.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let T=o.hemi[y];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),y++}}}return{setup:h,setupView:u,state:o}}function pl(t){let n=new Bm(t),s=[],o=[];function a(p){f.camera=p,s.length=0,o.length=0}function l(p){s.push(p)}function c(p){o.push(p)}function h(){n.setup(s)}function u(p){n.setupView(s,p)}let f={lightsArray:s,shadowsArray:o,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:f,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function Hm(t){let n=new WeakMap;function s(a,l=0){let c=n.get(a),h;if(c===void 0)h=new pl(t),n.set(a,[h]);else if(l>=c.length)h=new pl(t),c.push(h);else h=c[l];return h}function o(){n=new WeakMap}return{get:s,dispose:o}}class dc extends xn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pc extends xn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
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
}`;function $m(t,n,s){let o=new Ur,a=new ye,l=new ye,c=new yt,h=new dc({depthPacking:3201}),u=new pc,f={},p=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:zm,fragmentShader:Gm}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let v=new Nt;v.setAttribute("position",new Pt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Ie(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(R,P,G){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(R.length===0)return;let E=t.getRenderTarget(),w=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),W=t.state;W.setBlending(0),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let X=_!==3&&this.type===3,Z=_===3&&this.type!==3;for(let ee=0,Y=R.length;ee<Y;ee++){let ne=R[ee],q=ne.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;a.copy(q.mapSize);let ue=q.getFrameExtents();if(a.multiply(ue),l.copy(q.mapSize),a.x>p||a.y>p){if(a.x>p)l.x=Math.floor(p/ue.x),a.x=l.x*ue.x,q.mapSize.x=l.x;if(a.y>p)l.y=Math.floor(p/ue.y),a.y=l.y*ue.y,q.mapSize.y=l.y}if(q.map===null||X===!0||Z===!0){let De=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(q.map!==null)q.map.dispose();q.map=new di(a.x,a.y,De),q.map.texture.name=ne.name+".shadowMap",q.camera.updateProjectionMatrix()}t.setRenderTarget(q.map),t.clear();let fe=q.getViewportCount();for(let De=0;De<fe;De++){let Ve=q.getViewport(De);c.set(l.x*Ve.x,l.y*Ve.y,l.x*Ve.z,l.y*Ve.w),W.viewport(c),q.updateMatrices(ne,De),o=q.getFrustum(),T(P,G,q.camera,ne,this.type)}if(q.isPointLightShadow!==!0&&this.type===3)S(q,G);q.needsUpdate=!1}_=this.type,g.needsUpdate=!1,t.setRenderTarget(E,w,F)};function S(R,P){let G=n.update(y);if(d.defines.VSM_SAMPLES!==R.blurSamples)d.defines.VSM_SAMPLES=R.blurSamples,x.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new di(a.x,a.y);d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(P,null,G,d,y,null),x.uniforms.shadow_pass.value=R.mapPass.texture,x.uniforms.resolution.value=R.mapSize,x.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(P,null,G,x,y,null)}function b(R,P,G,E){let w=null,F=G.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)w=F;else if(w=G.isPointLight===!0?u:h,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let W=w.uuid,X=P.uuid,Z=f[W];if(Z===void 0)Z={},f[W]=Z;let ee=Z[X];if(ee===void 0)ee=w.clone(),Z[X]=ee,P.addEventListener("dispose",O);w=ee}if(w.visible=P.visible,w.wireframe=P.wireframe,E===3)w.side=P.shadowSide!==null?P.shadowSide:P.side;else w.side=P.shadowSide!==null?P.shadowSide:m[P.side];if(w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,G.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let W=t.properties.get(w);W.light=G}return w}function T(R,P,G,E,w){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&w===3)&&(!R.frustumCulled||o.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld);let X=n.update(R),Z=R.material;if(Array.isArray(Z)){let ee=X.groups;for(let Y=0,ne=ee.length;Y<ne;Y++){let q=ee[Y],ue=Z[q.materialIndex];if(ue&&ue.visible){let fe=b(R,ue,E,w);R.onBeforeShadow(t,R,P,G,X,fe,q),t.renderBufferDirect(G,null,X,fe,R,q),R.onAfterShadow(t,R,P,G,X,fe,q)}}}else if(Z.visible){let ee=b(R,Z,E,w);R.onBeforeShadow(t,R,P,G,X,ee,null),t.renderBufferDirect(G,null,X,ee,R,null),R.onAfterShadow(t,R,P,G,X,ee,null)}}}let W=R.children;for(let X=0,Z=W.length;X<Z;X++)T(W[X],P,G,E,w)}function O(R){R.target.removeEventListener("dispose",O);for(let G in f){let E=f[G],w=R.target.uuid;if(w in E)E[w].dispose(),delete E[w]}}}var km={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function Vm(t,n){function s(){let L=!1,re=new yt,j=null,te=new yt(0,0,0,0);return{setMask:function(_e){if(j!==_e&&!L)t.colorMask(_e,_e,_e,_e),j=_e},setLocked:function(_e){L=_e},setClear:function(_e,ge,Je,It,Dt){if(Dt===!0)_e*=It,ge*=It,Je*=It;if(re.set(_e,ge,Je,It),te.equals(re)===!1)t.clearColor(_e,ge,Je,It),te.copy(re)},reset:function(){L=!1,j=null,te.set(-1,0,0,0)}}}function o(){let L=!1,re=!1,j=null,te=null,_e=null;return{setReversed:function(ge){if(re!==ge){let Je=n.get("EXT_clip_control");if(re)Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT);else Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let It=_e;_e=null,this.setClear(It)}re=ge},getReversed:function(){return re},setTest:function(ge){if(ge)pe(t.DEPTH_TEST);else Ge(t.DEPTH_TEST)},setMask:function(ge){if(j!==ge&&!L)t.depthMask(ge),j=ge},setFunc:function(ge){if(re)ge=km[ge];if(te!==ge){switch(ge){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}te=ge}},setLocked:function(ge){L=ge},setClear:function(ge){if(_e!==ge){if(re)ge=1-ge;t.clearDepth(ge),_e=ge}},reset:function(){L=!1,j=null,te=null,_e=null,re=!1}}}function a(){let L=!1,re=null,j=null,te=null,_e=null,ge=null,Je=null,It=null,Dt=null;return{setTest:function(ot){if(!L)if(ot)pe(t.STENCIL_TEST);else Ge(t.STENCIL_TEST)},setMask:function(ot){if(re!==ot&&!L)t.stencilMask(ot),re=ot},setFunc:function(ot,Gt,on){if(j!==ot||te!==Gt||_e!==on)t.stencilFunc(ot,Gt,on),j=ot,te=Gt,_e=on},setOp:function(ot,Gt,on){if(ge!==ot||Je!==Gt||It!==on)t.stencilOp(ot,Gt,on),ge=ot,Je=Gt,It=on},setLocked:function(ot){L=ot},setClear:function(ot){if(Dt!==ot)t.clearStencil(ot),Dt=ot},reset:function(){L=!1,re=null,j=null,te=null,_e=null,ge=null,Je=null,It=null,Dt=null}}}let l=new s,c=new o,h=new a,u=new WeakMap,f=new WeakMap,p={},m={},d=new WeakMap,x=[],v=null,y=!1,g=null,_=null,S=null,b=null,T=null,O=null,R=null,P=new Te(0,0,0),G=0,E=!1,w=null,F=null,W=null,X=null,Z=null,ee=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ne=0,q=t.getParameter(t.VERSION);if(q.indexOf("WebGL")!==-1)ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=ne>=1;else if(q.indexOf("OpenGL ES")!==-1)ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=ne>=2;let ue=null,fe={},De=t.getParameter(t.SCISSOR_BOX),Ve=t.getParameter(t.VIEWPORT),Q=new yt().fromArray(De),oe=new yt().fromArray(Ve);function Oe(L,re,j,te){let _e=new Uint8Array(4),ge=t.createTexture();t.bindTexture(L,ge),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Je=0;Je<j;Je++)if(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)t.texImage3D(re,0,t.RGBA,1,1,te,0,t.RGBA,t.UNSIGNED_BYTE,_e);else t.texImage2D(re+Je,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,_e);return ge}let Be={};Be[t.TEXTURE_2D]=Oe(t.TEXTURE_2D,t.TEXTURE_2D,1),Be[t.TEXTURE_CUBE_MAP]=Oe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[t.TEXTURE_2D_ARRAY]=Oe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Be[t.TEXTURE_3D]=Oe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),pe(t.DEPTH_TEST),c.setFunc(3),ht(!1),we(1),pe(t.CULL_FACE),Vt(0);function pe(L){if(p[L]!==!0)t.enable(L),p[L]=!0}function Ge(L){if(p[L]!==!1)t.disable(L),p[L]=!1}function ut(L,re){if(m[L]!==re){if(t.bindFramebuffer(L,re),m[L]=re,L===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=re;if(L===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=re;return!0}return!1}function it(L,re){let j=x,te=!1;if(L){if(j=d.get(re),j===void 0)j=[],d.set(re,j);let _e=L.textures;if(j.length!==_e.length||j[0]!==t.COLOR_ATTACHMENT0){for(let ge=0,Je=_e.length;ge<Je;ge++)j[ge]=t.COLOR_ATTACHMENT0+ge;j.length=_e.length,te=!0}}else if(j[0]!==t.BACK)j[0]=t.BACK,te=!0;if(te)t.drawBuffers(j)}function ct(L){if(v!==L)return t.useProgram(L),v=L,!0;return!1}let Ht={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};Ht[103]=t.MIN,Ht[104]=t.MAX;let D={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Vt(L,re,j,te,_e,ge,Je,It,Dt,ot){if(L===0){if(y===!0)Ge(t.BLEND),y=!1;return}if(y===!1)pe(t.BLEND),y=!0;if(L!==5){if(L!==g||ot!==E){if(_!==100||T!==100)t.blendEquation(t.FUNC_ADD),_=100,T=100;if(ot)switch(L){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,b=null,O=null,R=null,P.set(0,0,0),G=0,g=L,E=ot}return}if(_e=_e||re,ge=ge||j,Je=Je||te,re!==_||_e!==T)t.blendEquationSeparate(Ht[re],Ht[_e]),_=re,T=_e;if(j!==S||te!==b||ge!==O||Je!==R)t.blendFuncSeparate(D[j],D[te],D[ge],D[Je]),S=j,b=te,O=ge,R=Je;if(It.equals(P)===!1||Dt!==G)t.blendColor(It.r,It.g,It.b,Dt),P.copy(It),G=Dt;g=L,E=!1}function gt(L,re){L.side===2?Ge(t.CULL_FACE):pe(t.CULL_FACE);let j=L.side===1;if(re)j=!j;ht(j),L.blending===1&&L.transparent===!1?Vt(0):Vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),c.setFunc(L.depthFunc),c.setTest(L.depthTest),c.setMask(L.depthWrite),l.setMask(L.colorWrite);let te=L.stencilWrite;if(h.setTest(te),te)h.setMask(L.stencilWriteMask),h.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),h.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);Ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pe(t.SAMPLE_ALPHA_TO_COVERAGE):Ge(t.SAMPLE_ALPHA_TO_COVERAGE)}function ht(L){if(w!==L){if(L)t.frontFace(t.CW);else t.frontFace(t.CCW);w=L}}function we(L){if(L!==0){if(pe(t.CULL_FACE),L!==F)if(L===1)t.cullFace(t.BACK);else if(L===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Ge(t.CULL_FACE);F=L}function dt(L){if(L!==W){if(Y)t.lineWidth(L);W=L}}function Ue(L,re,j){if(L){if(pe(t.POLYGON_OFFSET_FILL),X!==re||Z!==j)t.polygonOffset(re,j),X=re,Z=j}else Ge(t.POLYGON_OFFSET_FILL)}function Ze(L){if(L)pe(t.SCISSOR_TEST);else Ge(t.SCISSOR_TEST)}function C(L){if(L===void 0)L=t.TEXTURE0+ee-1;if(ue!==L)t.activeTexture(L),ue=L}function M(L,re,j){if(j===void 0)if(ue===null)j=t.TEXTURE0+ee-1;else j=ue;let te=fe[j];if(te===void 0)te={type:void 0,texture:void 0},fe[j]=te;if(te.type!==L||te.texture!==re){if(ue!==j)t.activeTexture(j),ue=j;t.bindTexture(L,re||Be[L]),te.type=L,te.texture=re}}function k(){let L=fe[ue];if(L!==void 0&&L.type!==void 0)t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function se(){try{t.compressedTexImage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{t.compressedTexImage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{t.texSubImage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ne(){try{t.texSubImage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ye(){try{t.texStorage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{t.texStorage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{t.texImage2D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function je(){try{t.texImage3D.apply(t,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function We(L){if(Q.equals(L)===!1)t.scissor(L.x,L.y,L.z,L.w),Q.copy(L)}function Se(L){if(oe.equals(L)===!1)t.viewport(L.x,L.y,L.z,L.w),oe.copy(L)}function Me(L,re){let j=f.get(re);if(j===void 0)j=new WeakMap,f.set(re,j);let te=j.get(L);if(te===void 0)te=t.getUniformBlockIndex(re,L.name),j.set(L,te)}function Ke(L,re){let te=f.get(re).get(L);if(u.get(re)!==te)t.uniformBlockBinding(re,te,L.__bindingPointIndex),u.set(re,te)}function Ct(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},ue=null,fe={},m={},d=new WeakMap,x=[],v=null,y=!1,g=null,_=null,S=null,b=null,T=null,O=null,R=null,P=new Te(0,0,0),G=0,E=!1,w=null,F=null,W=null,X=null,Z=null,Q.set(0,0,t.canvas.width,t.canvas.height),oe.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:pe,disable:Ge,bindFramebuffer:ut,drawBuffers:it,useProgram:ct,setBlending:Vt,setMaterial:gt,setFlipSided:ht,setCullFace:we,setLineWidth:dt,setPolygonOffset:Ue,setScissorTest:Ze,activeTexture:C,bindTexture:M,unbindTexture:k,compressedTexImage2D:se,compressedTexImage3D:ie,texImage2D:be,texImage3D:je,updateUBOMapping:Me,uniformBlockBinding:Ke,texStorage2D:Ye,texStorage3D:ae,texSubImage2D:K,texSubImage3D:Ne,compressedTexSubImage2D:de,compressedTexSubImage3D:Ee,scissor:We,viewport:Se,reset:Ct}}function ml(t,n,s,o){let a=Wm(o);switch(s){case 1021:return t*n;case 1024:return t*n;case 1025:return t*n*2;case 1028:return t*n/a.components*a.byteLength;case 1029:return t*n/a.components*a.byteLength;case 1030:return t*n*2/a.components*a.byteLength;case 1031:return t*n*2/a.components*a.byteLength;case 1022:return t*n*3/a.components*a.byteLength;case 1023:return t*n*4/a.components*a.byteLength;case 1033:return t*n*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(n,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function Wm(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function Xm(t,n,s,o,a,l,c){let h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ye,p=new WeakMap,m,d=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function v(C,M){return x?new OffscreenCanvas(C,M):Ds("canvas")}function y(C,M,k){let se=1,ie=Ze(C);if(ie.width>k||ie.height>k)se=k/Math.max(ie.width,ie.height);if(se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(se*ie.width),Ne=Math.floor(se*ie.height);if(m===void 0)m=v(K,Ne);let de=M?v(K,Ne):m;return de.width=K,de.height=Ne,de.getContext("2d").drawImage(C,0,0,K,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Ne+")."),de}else{if("data"in C)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return C}return C}function g(C){return C.generateMipmaps}function _(C){t.generateMipmap(C)}function S(C){if(C.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function b(C,M,k,se,ie=!1){if(C!==null){if(t[C]!==void 0)return t[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=M;if(M===t.RED){if(k===t.FLOAT)K=t.R32F;if(k===t.HALF_FLOAT)K=t.R16F;if(k===t.UNSIGNED_BYTE)K=t.R8}if(M===t.RED_INTEGER){if(k===t.UNSIGNED_BYTE)K=t.R8UI;if(k===t.UNSIGNED_SHORT)K=t.R16UI;if(k===t.UNSIGNED_INT)K=t.R32UI;if(k===t.BYTE)K=t.R8I;if(k===t.SHORT)K=t.R16I;if(k===t.INT)K=t.R32I}if(M===t.RG){if(k===t.FLOAT)K=t.RG32F;if(k===t.HALF_FLOAT)K=t.RG16F;if(k===t.UNSIGNED_BYTE)K=t.RG8}if(M===t.RG_INTEGER){if(k===t.UNSIGNED_BYTE)K=t.RG8UI;if(k===t.UNSIGNED_SHORT)K=t.RG16UI;if(k===t.UNSIGNED_INT)K=t.RG32UI;if(k===t.BYTE)K=t.RG8I;if(k===t.SHORT)K=t.RG16I;if(k===t.INT)K=t.RG32I}if(M===t.RGB_INTEGER){if(k===t.UNSIGNED_BYTE)K=t.RGB8UI;if(k===t.UNSIGNED_SHORT)K=t.RGB16UI;if(k===t.UNSIGNED_INT)K=t.RGB32UI;if(k===t.BYTE)K=t.RGB8I;if(k===t.SHORT)K=t.RGB16I;if(k===t.INT)K=t.RGB32I}if(M===t.RGBA_INTEGER){if(k===t.UNSIGNED_BYTE)K=t.RGBA8UI;if(k===t.UNSIGNED_SHORT)K=t.RGBA16UI;if(k===t.UNSIGNED_INT)K=t.RGBA32UI;if(k===t.BYTE)K=t.RGBA8I;if(k===t.SHORT)K=t.RGBA16I;if(k===t.INT)K=t.RGBA32I}if(M===t.RGB){if(k===t.UNSIGNED_INT_5_9_9_9_REV)K=t.RGB9_E5}if(M===t.RGBA){let Ne=ie?"linear":lt.getTransfer(se);if(k===t.FLOAT)K=t.RGBA32F;if(k===t.HALF_FLOAT)K=t.RGBA16F;if(k===t.UNSIGNED_BYTE)K=Ne==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(k===t.UNSIGNED_SHORT_4_4_4_4)K=t.RGBA4;if(k===t.UNSIGNED_SHORT_5_5_5_1)K=t.RGB5_A1}if(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)n.get("EXT_color_buffer_float");return K}function T(C,M){let k;if(C){if(M===null||M===1014||M===1020)k=t.DEPTH24_STENCIL8;else if(M===1015)k=t.DEPTH32F_STENCIL8;else if(M===1012)k=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===1014||M===1020)k=t.DEPTH_COMPONENT24;else if(M===1015)k=t.DEPTH_COMPONENT32F;else if(M===1012)k=t.DEPTH_COMPONENT16;return k}function O(C,M){if(g(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006)return Math.log2(Math.max(M.width,M.height))+1;else if(C.mipmaps!==void 0&&C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return M.mipmaps.length;else return 1}function R(C){let M=C.target;if(M.removeEventListener("dispose",R),G(M),M.isVideoTexture)p.delete(M)}function P(C){let M=C.target;M.removeEventListener("dispose",P),w(M)}function G(C){let M=o.get(C);if(M.__webglInit===void 0)return;let k=C.source,se=d.get(k);if(se){let ie=se[M.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)E(C);if(Object.keys(se).length===0)d.delete(k)}o.remove(C)}function E(C){let M=o.get(C);t.deleteTexture(M.__webglTexture);let k=C.source,se=d.get(k);delete se[M.__cacheKey],c.memory.textures--}function w(C){let M=o.get(C);if(C.depthTexture)C.depthTexture.dispose(),o.remove(C.depthTexture);if(C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let ie=0;ie<M.__webglFramebuffer[se].length;ie++)t.deleteFramebuffer(M.__webglFramebuffer[se][ie]);else t.deleteFramebuffer(M.__webglFramebuffer[se]);if(M.__webglDepthbuffer)t.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)t.deleteFramebuffer(M.__webglFramebuffer[se]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)t.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)t.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let se=0;se<M.__webglColorRenderbuffer.length;se++)if(M.__webglColorRenderbuffer[se])t.deleteRenderbuffer(M.__webglColorRenderbuffer[se])}if(M.__webglDepthRenderbuffer)t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=C.textures;for(let se=0,ie=k.length;se<ie;se++){let K=o.get(k[se]);if(K.__webglTexture)t.deleteTexture(K.__webglTexture),c.memory.textures--;o.remove(k[se])}o.remove(C)}let F=0;function W(){F=0}function X(){let C=F;if(C>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures);return F+=1,C}function Z(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ee(C,M){let k=o.get(C);if(C.isVideoTexture)dt(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){let se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(k,C,M);return}}s.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+M)}function Y(C,M){let k=o.get(C);if(C.version>0&&k.__version!==C.version){oe(k,C,M);return}s.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+M)}function ne(C,M){let k=o.get(C);if(C.version>0&&k.__version!==C.version){oe(k,C,M);return}s.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+M)}function q(C,M){let k=o.get(C);if(C.version>0&&k.__version!==C.version){Oe(k,C,M);return}s.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+M)}let ue={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},fe={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},De={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function Ve(C,M){if(M.type===1015&&n.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(C,t.TEXTURE_WRAP_S,ue[M.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,ue[M.wrapT]),C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texParameteri(C,t.TEXTURE_WRAP_R,ue[M.wrapR]);if(t.texParameteri(C,t.TEXTURE_MAG_FILTER,fe[M.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,fe[M.minFilter]),M.compareFunction)t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,De[M.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003)return;if(M.minFilter!==1005&&M.minFilter!==1008)return;if(M.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||o.get(M).__currentAnisotropy){let k=n.get("EXT_texture_filter_anisotropic");t.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),o.get(M).__currentAnisotropy=M.anisotropy}}}function Q(C,M){let k=!1;if(C.__webglInit===void 0)C.__webglInit=!0,M.addEventListener("dispose",R);let se=M.source,ie=d.get(se);if(ie===void 0)ie={},d.set(se,ie);let K=Z(M);if(K!==C.__cacheKey){if(ie[K]===void 0)ie[K]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,k=!0;ie[K].usedTimes++;let Ne=ie[C.__cacheKey];if(Ne!==void 0){if(ie[C.__cacheKey].usedTimes--,Ne.usedTimes===0)E(M)}C.__cacheKey=K,C.__webglTexture=ie[K].texture}return k}function oe(C,M,k){let se=t.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)se=t.TEXTURE_2D_ARRAY;if(M.isData3DTexture)se=t.TEXTURE_3D;let ie=Q(C,M),K=M.source;s.bindTexture(se,C.__webglTexture,t.TEXTURE0+k);let Ne=o.get(K);if(K.version!==Ne.__version||ie===!0){s.activeTexture(t.TEXTURE0+k);let de=lt.getPrimaries(lt.workingColorSpace),Ee=M.colorSpace===""?null:lt.getPrimaries(M.colorSpace),Ye=M.colorSpace===""||de===Ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ae=y(M.image,!1,a.maxTextureSize);ae=Ue(M,ae);let be=l.convert(M.format,M.colorSpace),je=l.convert(M.type),We=b(M.internalFormat,be,je,M.colorSpace,M.isVideoTexture);Ve(se,M);let Se,Me=M.mipmaps,Ke=M.isVideoTexture!==!0,Ct=Ne.__version===void 0||ie===!0,L=K.dataReady,re=O(M,ae);if(M.isDepthTexture){if(We=T(M.format===1027,M.type),Ct)if(Ke)s.texStorage2D(t.TEXTURE_2D,1,We,ae.width,ae.height);else s.texImage2D(t.TEXTURE_2D,0,We,ae.width,ae.height,0,be,je,null)}else if(M.isDataTexture)if(Me.length>0){if(Ke&&Ct)s.texStorage2D(t.TEXTURE_2D,re,We,Me[0].width,Me[0].height);for(let j=0,te=Me.length;j<te;j++)if(Se=Me[j],Ke){if(L)s.texSubImage2D(t.TEXTURE_2D,j,0,0,Se.width,Se.height,be,je,Se.data)}else s.texImage2D(t.TEXTURE_2D,j,We,Se.width,Se.height,0,be,je,Se.data);M.generateMipmaps=!1}else if(Ke){if(Ct)s.texStorage2D(t.TEXTURE_2D,re,We,ae.width,ae.height);if(L)s.texSubImage2D(t.TEXTURE_2D,0,0,0,ae.width,ae.height,be,je,ae.data)}else s.texImage2D(t.TEXTURE_2D,0,We,ae.width,ae.height,0,be,je,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(Ke&&Ct)s.texStorage3D(t.TEXTURE_2D_ARRAY,re,We,Me[0].width,Me[0].height,ae.depth);for(let j=0,te=Me.length;j<te;j++)if(Se=Me[j],M.format!==1023)if(be!==null)if(Ke){if(L)if(M.layerUpdates.size>0){let _e=ml(Se.width,Se.height,M.format,M.type);for(let ge of M.layerUpdates){let Je=Se.data.subarray(ge*_e/Se.data.BYTES_PER_ELEMENT,(ge+1)*_e/Se.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,ge,Se.width,Se.height,1,be,Je)}M.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,Se.width,Se.height,ae.depth,be,Se.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,j,We,Se.width,Se.height,ae.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ke){if(L)s.texSubImage3D(t.TEXTURE_2D_ARRAY,j,0,0,0,Se.width,Se.height,ae.depth,be,je,Se.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,j,We,Se.width,Se.height,ae.depth,0,be,je,Se.data)}else{if(Ke&&Ct)s.texStorage2D(t.TEXTURE_2D,re,We,Me[0].width,Me[0].height);for(let j=0,te=Me.length;j<te;j++)if(Se=Me[j],M.format!==1023)if(be!==null)if(Ke){if(L)s.compressedTexSubImage2D(t.TEXTURE_2D,j,0,0,Se.width,Se.height,be,Se.data)}else s.compressedTexImage2D(t.TEXTURE_2D,j,We,Se.width,Se.height,0,Se.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ke){if(L)s.texSubImage2D(t.TEXTURE_2D,j,0,0,Se.width,Se.height,be,je,Se.data)}else s.texImage2D(t.TEXTURE_2D,j,We,Se.width,Se.height,0,be,je,Se.data)}else if(M.isDataArrayTexture)if(Ke){if(Ct)s.texStorage3D(t.TEXTURE_2D_ARRAY,re,We,ae.width,ae.height,ae.depth);if(L)if(M.layerUpdates.size>0){let j=ml(ae.width,ae.height,M.format,M.type);for(let te of M.layerUpdates){let _e=ae.data.subarray(te*j/ae.data.BYTES_PER_ELEMENT,(te+1)*j/ae.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,be,je,_e)}M.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,je,ae.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,We,ae.width,ae.height,ae.depth,0,be,je,ae.data);else if(M.isData3DTexture)if(Ke){if(Ct)s.texStorage3D(t.TEXTURE_3D,re,We,ae.width,ae.height,ae.depth);if(L)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,je,ae.data)}else s.texImage3D(t.TEXTURE_3D,0,We,ae.width,ae.height,ae.depth,0,be,je,ae.data);else if(M.isFramebufferTexture){if(Ct)if(Ke)s.texStorage2D(t.TEXTURE_2D,re,We,ae.width,ae.height);else{let j=ae.width,te=ae.height;for(let _e=0;_e<re;_e++)s.texImage2D(t.TEXTURE_2D,_e,We,j,te,0,be,je,null),j>>=1,te>>=1}}else if(Me.length>0){if(Ke&&Ct){let j=Ze(Me[0]);s.texStorage2D(t.TEXTURE_2D,re,We,j.width,j.height)}for(let j=0,te=Me.length;j<te;j++)if(Se=Me[j],Ke){if(L)s.texSubImage2D(t.TEXTURE_2D,j,0,0,be,je,Se)}else s.texImage2D(t.TEXTURE_2D,j,We,be,je,Se);M.generateMipmaps=!1}else if(Ke){if(Ct){let j=Ze(ae);s.texStorage2D(t.TEXTURE_2D,re,We,j.width,j.height)}if(L)s.texSubImage2D(t.TEXTURE_2D,0,0,0,be,je,ae)}else s.texImage2D(t.TEXTURE_2D,0,We,be,je,ae);if(g(M))_(se);if(Ne.__version=K.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function Oe(C,M,k){if(M.image.length!==6)return;let se=Q(C,M),ie=M.source;s.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+k);let K=o.get(ie);if(ie.version!==K.__version||se===!0){s.activeTexture(t.TEXTURE0+k);let Ne=lt.getPrimaries(lt.workingColorSpace),de=M.colorSpace===""?null:lt.getPrimaries(M.colorSpace),Ee=M.colorSpace===""||Ne===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ye=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,be=[];for(let te=0;te<6;te++){if(!Ye&&!ae)be[te]=y(M.image[te],!0,a.maxCubemapSize);else be[te]=ae?M.image[te].image:M.image[te];be[te]=Ue(M,be[te])}let je=be[0],We=l.convert(M.format,M.colorSpace),Se=l.convert(M.type),Me=b(M.internalFormat,We,Se,M.colorSpace),Ke=M.isVideoTexture!==!0,Ct=K.__version===void 0||se===!0,L=ie.dataReady,re=O(M,je);Ve(t.TEXTURE_CUBE_MAP,M);let j;if(Ye){if(Ke&&Ct)s.texStorage2D(t.TEXTURE_CUBE_MAP,re,Me,je.width,je.height);for(let te=0;te<6;te++){j=be[te].mipmaps;for(let _e=0;_e<j.length;_e++){let ge=j[_e];if(M.format!==1023)if(We!==null)if(Ke){if(L)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,ge.width,ge.height,We,ge.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,Me,ge.width,ge.height,0,ge.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ke){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,ge.width,ge.height,We,Se,ge.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,Me,ge.width,ge.height,0,We,Se,ge.data)}}}else{if(j=M.mipmaps,Ke&&Ct){if(j.length>0)re++;let te=Ze(be[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,re,Me,te.width,te.height)}for(let te=0;te<6;te++)if(ae){if(Ke){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,be[te].width,be[te].height,We,Se,be[te].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Me,be[te].width,be[te].height,0,We,Se,be[te].data);for(let _e=0;_e<j.length;_e++){let Je=j[_e].image[te].image;if(Ke){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,Je.width,Je.height,We,Se,Je.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,Me,Je.width,Je.height,0,We,Se,Je.data)}}else{if(Ke){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,We,Se,be[te])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Me,We,Se,be[te]);for(let _e=0;_e<j.length;_e++){let ge=j[_e];if(Ke){if(L)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,We,Se,ge.image[te])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,Me,We,Se,ge.image[te])}}}if(g(M))_(t.TEXTURE_CUBE_MAP);if(K.__version=ie.version,M.onUpdate)M.onUpdate(M)}C.__version=M.version}function Be(C,M,k,se,ie,K){let Ne=l.convert(k.format,k.colorSpace),de=l.convert(k.type),Ee=b(k.internalFormat,Ne,de,k.colorSpace),Ye=o.get(M),ae=o.get(k);if(ae.__renderTarget=M,!Ye.__hasExternalTextures){let be=Math.max(1,M.width>>K),je=Math.max(1,M.height>>K);if(ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY)s.texImage3D(ie,K,Ee,be,je,M.depth,0,Ne,de,null);else s.texImage2D(ie,K,Ee,be,je,0,Ne,de,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,C),we(M))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,ie,ae.__webglTexture,0,ht(M));else if(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,se,ie,ae.__webglTexture,K);s.bindFramebuffer(t.FRAMEBUFFER,null)}function pe(C,M,k){if(t.bindRenderbuffer(t.RENDERBUFFER,C),M.depthBuffer){let se=M.depthTexture,ie=se&&se.isDepthTexture?se.type:null,K=T(M.stencilBuffer,ie),Ne=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=ht(M);if(we(M))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,de,K,M.width,M.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,de,K,M.width,M.height);else t.renderbufferStorage(t.RENDERBUFFER,K,M.width,M.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Ne,t.RENDERBUFFER,C)}else{let se=M.textures;for(let ie=0;ie<se.length;ie++){let K=se[ie],Ne=l.convert(K.format,K.colorSpace),de=l.convert(K.type),Ee=b(K.internalFormat,Ne,de,K.colorSpace),Ye=ht(M);if(k&&we(M)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye,Ee,M.width,M.height);else if(we(M))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ye,Ee,M.width,M.height);else t.renderbufferStorage(t.RENDERBUFFER,Ee,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ge(C,M){if(M&&M.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=o.get(M.depthTexture);if(se.__renderTarget=M,!se.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0;ee(M.depthTexture,0);let ie=se.__webglTexture,K=ht(M);if(M.depthTexture.format===1026)if(we(M))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ie,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ie,0);else if(M.depthTexture.format===1027)if(we(M))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ie,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ie,0);else throw Error("Unknown depthTexture format")}function ut(C){let M=o.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(se){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=se}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw Error("target.depthTexture not supported in Cube render targets");Ge(M.__webglFramebuffer,C)}else if(k){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(s.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=t.createRenderbuffer(),pe(M.__webglDepthbuffer[se],C,!1);else{let ie=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,K),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,K)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),pe(M.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,ie)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function it(C,M,k){let se=o.get(C);if(M!==void 0)Be(se.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(k!==void 0)ut(C)}function ct(C){let M=C.texture,k=o.get(C),se=o.get(M);C.addEventListener("dispose",P);let ie=C.textures,K=C.isWebGLCubeRenderTarget===!0,Ne=ie.length>1;if(!Ne){if(se.__webglTexture===void 0)se.__webglTexture=t.createTexture();se.__version=M.version,c.memory.textures++}if(K){k.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[de]=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)k.__webglFramebuffer[de][Ee]=t.createFramebuffer()}else k.__webglFramebuffer[de]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)k.__webglFramebuffer[de]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(Ne)for(let de=0,Ee=ie.length;de<Ee;de++){let Ye=o.get(ie[de]);if(Ye.__webglTexture===void 0)Ye.__webglTexture=t.createTexture(),c.memory.textures++}if(C.samples>0&&we(C)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){let Ee=ie[de];k.__webglColorRenderbuffer[de]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[de]);let Ye=l.convert(Ee.format,Ee.colorSpace),ae=l.convert(Ee.type),be=b(Ee.internalFormat,Ye,ae,Ee.colorSpace,C.isXRRenderTarget===!0),je=ht(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,je,be,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,k.__webglColorRenderbuffer[de])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer)k.__webglDepthRenderbuffer=t.createRenderbuffer(),pe(k.__webglDepthRenderbuffer,C,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(K){s.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),Ve(t.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)Be(k.__webglFramebuffer[de][Ee],C,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee);else Be(k.__webglFramebuffer[de],C,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);if(g(M))_(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(Ne){for(let de=0,Ee=ie.length;de<Ee;de++){let Ye=ie[de],ae=o.get(Ye);if(s.bindTexture(t.TEXTURE_2D,ae.__webglTexture),Ve(t.TEXTURE_2D,Ye),Be(k.__webglFramebuffer,C,Ye,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,0),g(Ye))_(t.TEXTURE_2D)}s.unbindTexture()}else{let de=t.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)de=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(de,se.__webglTexture),Ve(de,M),M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)Be(k.__webglFramebuffer[Ee],C,M,t.COLOR_ATTACHMENT0,de,Ee);else Be(k.__webglFramebuffer,C,M,t.COLOR_ATTACHMENT0,de,0);if(g(M))_(de);s.unbindTexture()}if(C.depthBuffer)ut(C)}function Ht(C){let M=C.textures;for(let k=0,se=M.length;k<se;k++){let ie=M[k];if(g(ie)){let K=S(C),Ne=o.get(ie).__webglTexture;s.bindTexture(K,Ne),_(K),s.unbindTexture()}}}let D=[],Vt=[];function gt(C){if(C.samples>0){if(we(C)===!1){let{textures:M,width:k,height:se}=C,ie=t.COLOR_BUFFER_BIT,K=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ne=o.get(C),de=M.length>1;if(de)for(let Ee=0;Ee<M.length;Ee++)s.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(C.resolveDepthBuffer){if(C.depthBuffer)ie|=t.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)ie|=t.STENCIL_BUFFER_BIT}if(de){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ee]);let Ye=o.get(M[Ee]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ye,0)}if(t.blitFramebuffer(0,0,k,se,0,0,k,se,ie,t.NEAREST),u===!0){if(D.length=0,Vt.length=0,D.push(t.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.resolveDepthBuffer===!1)D.push(K),Vt.push(K),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Vt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,D)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),de)for(let Ee=0;Ee<M.length;Ee++){s.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ee]);let Ye=o.get(M[Ee]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.TEXTURE_2D,Ye,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&u){let M=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function ht(C){return Math.min(a.maxSamples,C.samples)}function we(C){let M=o.get(C);return C.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dt(C){let M=c.render.frame;if(p.get(C)!==M)p.set(C,M),C.update()}function Ue(C,M){let{colorSpace:k,format:se,type:ie}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return M;if(k!=="srgb-linear"&&k!=="")if(lt.getTransfer(k)==="srgb"){if(se!==1023||ie!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",k);return M}function Ze(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)f.width=C.naturalWidth||C.width,f.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)f.width=C.displayWidth,f.height=C.displayHeight;else f.width=C.width,f.height=C.height;return f}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.setTexture2D=ee,this.setTexture2DArray=Y,this.setTexture3D=ne,this.setTextureCube=q,this.rebindTextures=it,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=we}function qm(t,n){function s(o,a=""){let l,c=lt.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(c==="srgb")if(l=n.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=n.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=n.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=n.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=n.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=n.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=n.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class mc extends Jt{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Ot extends Rt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Jm={type:"move"};class Ir{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let s of t.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,n,s){let o=null,a=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let v of t.hand.values()){let y=n.getJointPose(v,s),g=this._getHandJoint(u,v);if(y!==null)g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius;g.visible=y!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=f.position.distanceTo(p.position),d=0.02,x=0.005;if(u.inputState.pinching&&m>d+x)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=d-x)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(a=n.getPose(t.gripSpace,s),a!==null){if(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity);else h.hasLinearVelocity=!1;if(a.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(o=n.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity);else c.hasLinearVelocity=!1;if(o.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(Jm)}}}if(c!==null)c.visible=o!==null;if(h!==null)h.visible=a!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let s=new Ot;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[n.jointName]=s,t.add(s)}return t.joints[n.jointName]}}var Zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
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

}`;class gc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,s){if(this.texture===null){let o=new kt,a=t.properties.get(o);if(a.__webglTexture=n.texture,n.depthNear!=s.depthNear||n.depthFar!=s.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,s=new Kn({vertexShader:Zm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ie(new gi(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _c extends Pi{constructor(t,n){super();let s=this,o=null,a=1,l=null,c="local-floor",h=1,u=null,f=null,p=null,m=null,d=null,x=null,v=new gc,y=n.getContextAttributes(),g=null,_=null,S=[],b=[],T=new ye,O=null,R=new Jt;R.viewport=new yt;let P=new Jt;P.viewport=new yt;let G=[R,P],E=new mc,w=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let oe=S[Q];if(oe===void 0)oe=new Ir,S[Q]=oe;return oe.getTargetRaySpace()},this.getControllerGrip=function(Q){let oe=S[Q];if(oe===void 0)oe=new Ir,S[Q]=oe;return oe.getGripSpace()},this.getHand=function(Q){let oe=S[Q];if(oe===void 0)oe=new Ir,S[Q]=oe;return oe.getHandSpace()};function W(Q){let oe=b.indexOf(Q.inputSource);if(oe===-1)return;let Oe=S[oe];if(Oe!==void 0)Oe.update(Q.inputSource,Q.frame,u||l),Oe.dispatchEvent({type:Q.type,data:Q.inputSource})}function X(){o.removeEventListener("select",W),o.removeEventListener("selectstart",W),o.removeEventListener("selectend",W),o.removeEventListener("squeeze",W),o.removeEventListener("squeezestart",W),o.removeEventListener("squeezeend",W),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<S.length;Q++){let oe=b[Q];if(oe===null)continue;b[Q]=null,S[Q].disconnect(oe)}w=null,F=null,v.reset(),t.setRenderTarget(g),d=null,m=null,p=null,o=null,_=null,Ve.stop(),s.isPresenting=!1,t.setPixelRatio(O),t.setSize(T.width,T.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(a=Q,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(c=Q,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return o},this.setSession=async function(Q){if(o=Q,o!==null){if(g=t.getRenderTarget(),o.addEventListener("select",W),o.addEventListener("selectstart",W),o.addEventListener("selectend",W),o.addEventListener("squeeze",W),o.addEventListener("squeezestart",W),o.addEventListener("squeezeend",W),o.addEventListener("end",X),o.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0)await n.makeXRCompatible();if(O=t.getPixelRatio(),t.getSize(T),o.renderState.layers===void 0){let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(o,n,oe),o.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new di(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let oe=null,Oe=null,Be=null;if(y.depth)Be=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,oe=y.stencil?1027:1026,Oe=y.stencil?1020:1014;let pe={colorFormat:n.RGBA8,depthFormat:Be,scaleFactor:a};p=new XRWebGLBinding(o,n),m=p.createProjectionLayer(pe),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new di(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Zo(m.textureWidth,m.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await o.requestReferenceSpace(c),Ve.setContext(o),Ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(Q){for(let oe=0;oe<Q.removed.length;oe++){let Oe=Q.removed[oe],Be=b.indexOf(Oe);if(Be>=0)b[Be]=null,S[Be].disconnect(Oe)}for(let oe=0;oe<Q.added.length;oe++){let Oe=Q.added[oe],Be=b.indexOf(Oe);if(Be===-1){for(let Ge=0;Ge<S.length;Ge++)if(Ge>=b.length){b.push(Oe),Be=Ge;break}else if(b[Ge]===null){b[Ge]=Oe,Be=Ge;break}if(Be===-1)break}let pe=S[Be];if(pe)pe.connect(Oe)}}let ee=new I,Y=new I;function ne(Q,oe,Oe){ee.setFromMatrixPosition(oe.matrixWorld),Y.setFromMatrixPosition(Oe.matrixWorld);let Be=ee.distanceTo(Y),pe=oe.projectionMatrix.elements,Ge=Oe.projectionMatrix.elements,ut=pe[14]/(pe[10]-1),it=pe[14]/(pe[10]+1),ct=(pe[9]+1)/pe[5],Ht=(pe[9]-1)/pe[5],D=(pe[8]-1)/pe[0],Vt=(Ge[8]+1)/Ge[0],gt=ut*D,ht=ut*Vt,we=Be/(-D+Vt),dt=we*-D;if(oe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(dt),Q.translateZ(we),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),pe[10]===-1)Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ue=ut+we,Ze=it+we,C=gt-dt,M=ht+(Be-dt),k=ct*it/Ze*Ue,se=Ht*it/Ze*Ue;Q.projectionMatrix.makePerspective(C,M,k,se,Ue,Ze),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function q(Q,oe){if(oe===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(oe.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(o===null)return;let{near:oe,far:Oe}=Q;if(v.texture!==null){if(v.depthNear>0)oe=v.depthNear;if(v.depthFar>0)Oe=v.depthFar}if(E.near=P.near=R.near=oe,E.far=P.far=R.far=Oe,w!==E.near||F!==E.far)o.updateRenderState({depthNear:E.near,depthFar:E.far}),w=E.near,F=E.far;R.layers.mask=Q.layers.mask|2,P.layers.mask=Q.layers.mask|4,E.layers.mask=R.layers.mask|P.layers.mask;let Be=Q.parent,pe=E.cameras;q(E,Be);for(let Ge=0;Ge<pe.length;Ge++)q(pe[Ge],Be);if(pe.length===2)ne(E,R,P);else E.projectionMatrix.copy(R.projectionMatrix);ue(Q,E,Be)};function ue(Q,oe,Oe){if(Oe===null)Q.matrix.copy(oe.matrixWorld);else Q.matrix.copy(Oe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(oe.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=hs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return E},this.getFoveation=function(){if(m===null&&d===null)return;return h},this.setFoveation=function(Q){if(h=Q,m!==null)m.fixedFoveation=Q;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=Q},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let fe=null;function De(Q,oe){if(f=oe.getViewerPose(u||l),x=oe,f!==null){let Oe=f.views;if(d!==null)t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_);let Be=!1;if(Oe.length!==E.cameras.length)E.cameras.length=0,Be=!0;for(let Ge=0;Ge<Oe.length;Ge++){let ut=Oe[Ge],it=null;if(d!==null)it=d.getViewport(ut);else{let Ht=p.getViewSubImage(m,ut);if(it=Ht.viewport,Ge===0)t.setRenderTargetTextures(_,Ht.colorTexture,m.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(_)}let ct=G[Ge];if(ct===void 0)ct=new Jt,ct.layers.enable(Ge),ct.viewport=new yt,G[Ge]=ct;if(ct.matrix.fromArray(ut.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ut.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(it.x,it.y,it.width,it.height),Ge===0)E.matrix.copy(ct.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale);if(Be===!0)E.cameras.push(ct)}let pe=o.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let Ge=p.getDepthInformation(Oe[0]);if(Ge&&Ge.isValid&&Ge.texture)v.init(t,Ge,o.renderState)}}for(let Oe=0;Oe<S.length;Oe++){let Be=b[Oe],pe=S[Oe];if(Be!==null&&pe!==void 0)pe.update(Be,oe,u||l)}if(fe)fe(Q,oe);if(oe.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:oe});x=null}let Ve=new ic;Ve.setAnimationLoop(De),this.setAnimationLoop=function(Q){fe=Q},this.dispose=function(){}}}var wi=new Sn,Km=new qe;function Qm(t,n){function s(g,_){if(g.matrixAutoUpdate===!0)g.updateMatrix();_.value.copy(g.matrix)}function o(g,_){if(_.color.getRGB(g.fogColor.value,ec(t)),_.isFog)g.fogNear.value=_.near,g.fogFar.value=_.far;else if(_.isFogExp2)g.fogDensity.value=_.density}function a(g,_,S,b,T){if(_.isMeshBasicMaterial)l(g,_);else if(_.isMeshLambertMaterial)l(g,_);else if(_.isMeshToonMaterial)l(g,_),m(g,_);else if(_.isMeshPhongMaterial)l(g,_),p(g,_);else if(_.isMeshStandardMaterial){if(l(g,_),d(g,_),_.isMeshPhysicalMaterial)x(g,_,T)}else if(_.isMeshMatcapMaterial)l(g,_),v(g,_);else if(_.isMeshDepthMaterial)l(g,_);else if(_.isMeshDistanceMaterial)l(g,_),y(g,_);else if(_.isMeshNormalMaterial)l(g,_);else if(_.isLineBasicMaterial){if(c(g,_),_.isLineDashedMaterial)h(g,_)}else if(_.isPointsMaterial)u(g,_,S,b);else if(_.isSpriteMaterial)f(g,_);else if(_.isShadowMaterial)g.color.value.copy(_.color),g.opacity.value=_.opacity;else if(_.isShaderMaterial)_.uniformsNeedUpdate=!1}function l(g,_){if(g.opacity.value=_.opacity,_.color)g.diffuse.value.copy(_.color);if(_.emissive)g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity);if(_.map)g.map.value=_.map,s(_.map,g.mapTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.bumpMap){if(g.bumpMap.value=_.bumpMap,s(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===1)g.bumpScale.value*=-1}if(_.normalMap){if(g.normalMap.value=_.normalMap,s(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===1)g.normalScale.value.negate()}if(_.displacementMap)g.displacementMap.value=_.displacementMap,s(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias;if(_.emissiveMap)g.emissiveMap.value=_.emissiveMap,s(_.emissiveMap,g.emissiveMapTransform);if(_.specularMap)g.specularMap.value=_.specularMap,s(_.specularMap,g.specularMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest;let S=n.get(_),{envMap:b,envMapRotation:T}=S;if(b){if(g.envMap.value=b,wi.copy(T),wi.x*=-1,wi.y*=-1,wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1)wi.y*=-1,wi.z*=-1;g.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(wi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio}if(_.lightMap)g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,s(_.lightMap,g.lightMapTransform);if(_.aoMap)g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,s(_.aoMap,g.aoMapTransform)}function c(g,_){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map)g.map.value=_.map,s(_.map,g.mapTransform)}function h(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function u(g,_,S,b){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*S,g.scale.value=b*0.5,_.map)g.map.value=_.map,s(_.map,g.uvTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest}function f(g,_){if(g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map)g.map.value=_.map,s(_.map,g.mapTransform);if(_.alphaMap)g.alphaMap.value=_.alphaMap,s(_.alphaMap,g.alphaMapTransform);if(_.alphaTest>0)g.alphaTest.value=_.alphaTest}function p(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,0.0001)}function m(g,_){if(_.gradientMap)g.gradientMap.value=_.gradientMap}function d(g,_){if(g.metalness.value=_.metalness,_.metalnessMap)g.metalnessMap.value=_.metalnessMap,s(_.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=_.roughness,_.roughnessMap)g.roughnessMap.value=_.roughnessMap,s(_.roughnessMap,g.roughnessMapTransform);if(_.envMap)g.envMapIntensity.value=_.envMapIntensity}function x(g,_,S){if(g.ior.value=_.ior,_.sheen>0){if(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap)g.sheenColorMap.value=_.sheenColorMap,s(_.sheenColorMap,g.sheenColorMapTransform);if(_.sheenRoughnessMap)g.sheenRoughnessMap.value=_.sheenRoughnessMap,s(_.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(_.clearcoat>0){if(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap)g.clearcoatMap.value=_.clearcoatMap,s(_.clearcoatMap,g.clearcoatMapTransform);if(_.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,s(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(_.clearcoatNormalMap){if(g.clearcoatNormalMap.value=_.clearcoatNormalMap,s(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===1)g.clearcoatNormalScale.value.negate()}}if(_.dispersion>0)g.dispersion.value=_.dispersion;if(_.iridescence>0){if(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap)g.iridescenceMap.value=_.iridescenceMap,s(_.iridescenceMap,g.iridescenceMapTransform);if(_.iridescenceThicknessMap)g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,s(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(_.transmission>0){if(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap)g.transmissionMap.value=_.transmissionMap,s(_.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=_.thickness,_.thicknessMap)g.thicknessMap.value=_.thicknessMap,s(_.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)}if(_.anisotropy>0){if(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap)g.anisotropyMap.value=_.anisotropyMap,s(_.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap)g.specularColorMap.value=_.specularColorMap,s(_.specularColorMap,g.specularColorMapTransform);if(_.specularIntensityMap)g.specularIntensityMap.value=_.specularIntensityMap,s(_.specularIntensityMap,g.specularIntensityMapTransform)}function v(g,_){if(_.matcap)g.matcap.value=_.matcap}function y(g,_){let S=n.get(_).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function jm(t,n,s,o){let a={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(S,b){let T=b.program;o.uniformBlockBinding(S,T)}function f(S,b){let T=a[S.id];if(T===void 0)v(S),T=p(S),a[S.id]=T,S.addEventListener("dispose",g);let O=b.program;o.updateUBOMapping(S,O);let R=n.render.frame;if(l[S.id]!==R)d(S),l[S.id]=R}function p(S){let b=m();S.__bindingPointIndex=b;let T=t.createBuffer(),{__size:O,usage:R}=S;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,O,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,T),T}function m(){for(let S=0;S<h;S++)if(c.indexOf(S)===-1)return c.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let b=a[S.id],{uniforms:T,__cache:O}=S;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let R=0,P=T.length;R<P;R++){let G=Array.isArray(T[R])?T[R]:[T[R]];for(let E=0,w=G.length;E<w;E++){let F=G[E];if(x(F,R,E,O)===!0){let W=F.__offset,X=Array.isArray(F.value)?F.value:[F.value],Z=0;for(let ee=0;ee<X.length;ee++){let Y=X[ee],ne=y(Y);if(typeof Y==="number"||typeof Y==="boolean")F.__data[0]=Y,t.bufferSubData(t.UNIFORM_BUFFER,W+Z,F.__data);else if(Y.isMatrix3)F.__data[0]=Y.elements[0],F.__data[1]=Y.elements[1],F.__data[2]=Y.elements[2],F.__data[3]=0,F.__data[4]=Y.elements[3],F.__data[5]=Y.elements[4],F.__data[6]=Y.elements[5],F.__data[7]=0,F.__data[8]=Y.elements[6],F.__data[9]=Y.elements[7],F.__data[10]=Y.elements[8],F.__data[11]=0;else Y.toArray(F.__data,Z),Z+=ne.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,W,F.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(S,b,T,O){let R=S.value,P=b+"_"+T;if(O[P]===void 0){if(typeof R==="number"||typeof R==="boolean")O[P]=R;else O[P]=R.clone();return!0}else{let G=O[P];if(typeof R==="number"||typeof R==="boolean"){if(G!==R)return O[P]=R,!0}else if(G.equals(R)===!1)return G.copy(R),!0}return!1}function v(S){let b=S.uniforms,T=0,O=16;for(let P=0,G=b.length;P<G;P++){let E=Array.isArray(b[P])?b[P]:[b[P]];for(let w=0,F=E.length;w<F;w++){let W=E[w],X=Array.isArray(W.value)?W.value:[W.value];for(let Z=0,ee=X.length;Z<ee;Z++){let Y=X[Z],ne=y(Y),q=T%O,ue=q%ne.boundary,fe=q+ue;if(T+=ue,fe!==0&&O-fe<ne.storage)T+=O-fe;W.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=T,T+=ne.storage}}}let R=T%O;if(R>0)T+=O-R;return S.__size=T,S.__cache={},this}function y(S){let b={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")b.boundary=4,b.storage=4;else if(S.isVector2)b.boundary=8,b.storage=8;else if(S.isVector3||S.isColor)b.boundary=16,b.storage=12;else if(S.isVector4)b.boundary=16,b.storage=16;else if(S.isMatrix3)b.boundary=48,b.storage=48;else if(S.isMatrix4)b.boundary=64,b.storage=64;else if(S.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S);return b}function g(S){let b=S.target;b.removeEventListener("dispose",g);let T=c.indexOf(b.__bindingPointIndex);c.splice(T,1),t.deleteBuffer(a[b.id]),delete a[b.id],delete l[b.id]}function _(){for(let S in a)t.deleteBuffer(a[S]);c=[],a={},l={}}return{bind:u,update:f,dispose:_}}class Yo{constructor(t={}){let{canvas:n=nu(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=s.getContextAttributes().alpha}else d=l;let x=new Uint32Array(4),v=new Int32Array(4),y=null,g=null,_=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let b=this,T=!1,O=0,R=0,P=null,G=-1,E=null,w=new yt,F=new yt,W=null,X=new Te(0),Z=0,{width:ee,height:Y}=n,ne=1,q=null,ue=null,fe=new yt(0,0,ee,Y),De=new yt(0,0,ee,Y),Ve=!1,Q=new Ur,oe=!1,Oe=!1,Be=new qe,pe=new qe,Ge=new I,ut=new yt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Ht(){return P===null?ne:1}let D=s;function Vt(A,N){return n.getContext(A,N)}try{let A={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n)n.setAttribute("data-engine","three.js r170");if(n.addEventListener("webglcontextlost",j,!1),n.addEventListener("webglcontextrestored",te,!1),n.addEventListener("webglcontextcreationerror",_e,!1),D===null){if(D=Vt("webgl2",A),D===null)if(Vt("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let gt,ht,we,dt,Ue,Ze,C,M,k,se,ie,K,Ne,de,Ee,Ye,ae,be,je,We,Se,Me,Ke,Ct;function L(){if(gt=new mp(D),gt.init(),Me=new qm(D,gt),ht=new cp(D,gt,t,Me),we=new Vm(D,gt),ht.reverseDepthBuffer&&m)we.buffers.depth.setReversed(!0);dt=new xp(D),Ue=new Pm,Ze=new Xm(D,gt,we,Ue,ht,Me,dt),C=new up(b),M=new pp(b),k=new Au(D),Ke=new ap(D,k),se=new gp(D,k,dt,Ke),ie=new vp(D,se,k,dt),je=new yp(D,ht,Ze),Ye=new hp(Ue),K=new Im(b,C,M,gt,ht,Ke,Ye),Ne=new Qm(b,Ue),de=new Lm,Ee=new Hm(gt),be=new op(b,C,M,we,ie,d,h),ae=new $m(b,ie,ht),Ct=new jm(D,dt,ht,we),We=new lp(D,gt,dt),Se=new _p(D,gt,dt),dt.programs=K.programs,b.capabilities=ht,b.extensions=gt,b.properties=Ue,b.renderLists=de,b.shadowMap=ae,b.state=we,b.info=dt}L();let re=new _c(b,D);this.xr=re,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=gt.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=gt.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){if(A===void 0)return;ne=A,this.setSize(ee,Y,!1)},this.getSize=function(A){return A.set(ee,Y)},this.setSize=function(A,N,z=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ee=A,Y=N,n.width=Math.floor(A*ne),n.height=Math.floor(N*ne),z===!0)n.style.width=A+"px",n.style.height=N+"px";this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(ee*ne,Y*ne).floor()},this.setDrawingBufferSize=function(A,N,z){ee=A,Y=N,ne=z,n.width=Math.floor(A*z),n.height=Math.floor(N*z),this.setViewport(0,0,A,N)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,N,z,V){if(A.isVector4)fe.set(A.x,A.y,A.z,A.w);else fe.set(A,N,z,V);we.viewport(w.copy(fe).multiplyScalar(ne).round())},this.getScissor=function(A){return A.copy(De)},this.setScissor=function(A,N,z,V){if(A.isVector4)De.set(A.x,A.y,A.z,A.w);else De.set(A,N,z,V);we.scissor(F.copy(De).multiplyScalar(ne).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(A){we.setScissorTest(Ve=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){ue=A},this.getClearColor=function(A){return A.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(A=!0,N=!0,z=!0){let V=0;if(A){let U=!1;if(P!==null){let ce=P.texture.format;U=ce===1033||ce===1031||ce===1029}if(U){let ce=P.texture.type,xe=ce===1009||ce===1014||ce===1012||ce===1020||ce===1017||ce===1018,Pe=be.getClearColor(),ve=be.getClearAlpha(),{r:He,g:Xe,b:Ce}=Pe;if(xe)x[0]=He,x[1]=Xe,x[2]=Ce,x[3]=ve,D.clearBufferuiv(D.COLOR,0,x);else v[0]=He,v[1]=Xe,v[2]=Ce,v[3]=ve,D.clearBufferiv(D.COLOR,0,v)}else V|=D.COLOR_BUFFER_BIT}if(N)V|=D.DEPTH_BUFFER_BIT;if(z)V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",j,!1),n.removeEventListener("webglcontextrestored",te,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),de.dispose(),Ee.dispose(),Ue.dispose(),C.dispose(),M.dispose(),ie.dispose(),Ke.dispose(),Ct.dispose(),K.dispose(),re.dispose(),re.removeEventListener("sessionstart",on),re.removeEventListener("sessionend",ti),wn.stop()};function j(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=dt.autoReset,N=ae.enabled,z=ae.autoUpdate,V=ae.needsUpdate,U=ae.type;L(),dt.autoReset=A,ae.enabled=N,ae.autoUpdate=z,ae.needsUpdate=V,ae.type=U}function _e(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let N=A.target;N.removeEventListener("dispose",ge),Je(N)}function Je(A){It(A),Ue.remove(A)}function It(A){let N=Ue.get(A).programs;if(N!==void 0){if(N.forEach(function(z){K.releaseProgram(z)}),A.isShaderMaterial)K.releaseShaderCache(A)}}this.renderBufferDirect=function(A,N,z,V,U,ce){if(N===null)N=it;let xe=U.isMesh&&U.matrixWorld.determinant()<0,Pe=Bt(A,N,z,V,U);we.setMaterial(V,xe);let ve=z.index,He=1;if(V.wireframe===!0){if(ve=se.getWireframeAttribute(z),ve===void 0)return;He=2}let Xe=z.drawRange,Ce=z.attributes.position,tt=Xe.start*He,bt=(Xe.start+Xe.count)*He;if(ce!==null)tt=Math.max(tt,ce.start*He),bt=Math.min(bt,(ce.start+ce.count)*He);if(ve!==null)tt=Math.max(tt,0),bt=Math.min(bt,ve.count);else if(Ce!==void 0&&Ce!==null)tt=Math.max(tt,0),bt=Math.min(bt,Ce.count);let Mt=bt-tt;if(Mt<0||Mt===1/0)return;Ke.setup(U,V,Pe,z,ve);let Kt,mt=We;if(ve!==null)Kt=k.get(ve),mt=Se,mt.setIndex(Kt);if(U.isMesh)if(V.wireframe===!0)we.setLineWidth(V.wireframeLinewidth*Ht()),mt.setMode(D.LINES);else mt.setMode(D.TRIANGLES);else if(U.isLine){let Le=V.linewidth;if(Le===void 0)Le=1;if(we.setLineWidth(Le*Ht()),U.isLineSegments)mt.setMode(D.LINES);else if(U.isLineLoop)mt.setMode(D.LINE_LOOP);else mt.setMode(D.LINE_STRIP)}else if(U.isPoints)mt.setMode(D.POINTS);else if(U.isSprite)mt.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)mt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(!gt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Le,_multiDrawCounts:Rn,_multiDrawCount:ft}=U,tn=ve?k.get(ve).bytesPerElement:1,kn=Ue.get(V).currentProgram.getUniforms();for(let Wt=0;Wt<ft;Wt++)kn.setValue(D,"_gl_DrawID",Wt),mt.render(Le[Wt]/tn,Rn[Wt])}else mt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else if(U.isInstancedMesh)mt.renderInstances(tt,Mt,U.count);else if(z.isInstancedBufferGeometry){let Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Rn=Math.min(z.instanceCount,Le);mt.renderInstances(tt,Mt,Rn)}else mt.render(tt,Mt)};function Dt(A,N,z){if(A.transparent===!0&&A.side===2&&A.forceSinglePass===!1)A.side=1,A.needsUpdate=!0,Nn(A,N,z),A.side=0,A.needsUpdate=!0,Nn(A,N,z),A.side=2;else Nn(A,N,z)}this.compile=function(A,N,z=null){if(z===null)z=A;if(g=Ee.get(z),g.init(N),S.push(g),z.traverseVisible(function(U){if(U.isLight&&U.layers.test(N.layers)){if(g.pushLight(U),U.castShadow)g.pushShadow(U)}}),A!==z)A.traverseVisible(function(U){if(U.isLight&&U.layers.test(N.layers)){if(g.pushLight(U),U.castShadow)g.pushShadow(U)}});g.setupLights();let V=new Set;return A.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ce=U.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){let Pe=ce[xe];Dt(Pe,z,U),V.add(Pe)}else Dt(ce,z,U),V.add(ce)}),S.pop(),g=null,V},this.compileAsync=function(A,N,z=null){let V=this.compile(A,N,z);return new Promise((U)=>{function ce(){if(V.forEach(function(xe){if(Ue.get(xe).currentProgram.isReady())V.delete(xe)}),V.size===0){U(A);return}setTimeout(ce,10)}if(gt.get("KHR_parallel_shader_compile")!==null)ce();else setTimeout(ce,10)})};let ot=null;function Gt(A){if(ot)ot(A)}function on(){wn.stop()}function ti(){wn.start()}let wn=new ic;if(wn.setAnimationLoop(Gt),typeof self<"u")wn.setContext(self);this.setAnimationLoop=function(A){ot=A,re.setAnimationLoop(A),A===null?wn.stop():wn.start()},re.addEventListener("sessionstart",on),re.addEventListener("sessionend",ti),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(re.enabled===!0&&re.isPresenting===!0){if(re.cameraAutoUpdate===!0)re.updateCamera(N);N=re.getCamera()}if(A.isScene===!0)A.onBeforeRender(b,A,N,P);if(g=Ee.get(A,S.length),g.init(N),S.push(g),pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Q.setFromProjectionMatrix(pe),Oe=this.localClippingEnabled,oe=Ye.init(this.clippingPlanes,Oe),y=de.get(A,_.length),y.init(),_.push(y),re.enabled===!0&&re.isPresenting===!0){let ce=b.xr.getDepthSensingMesh();if(ce!==null)vi(ce,N,-1/0,b.sortObjects)}if(vi(A,N,0,b.sortObjects),y.finish(),b.sortObjects===!0)y.sort(q,ue);if(ct=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ct)be.addToRenderList(y,A);if(this.info.render.frame++,oe===!0)Ye.beginShadows();let z=g.state.shadowsArray;if(ae.render(z,A,N),oe===!0)Ye.endShadows();if(this.info.autoReset===!0)this.info.reset();let V=y.opaque,U=y.transmissive;if(g.setupLights(),N.isArrayCamera){let ce=N.cameras;if(U.length>0)for(let xe=0,Pe=ce.length;xe<Pe;xe++){let ve=ce[xe];Hi(V,U,A,ve)}if(ct)be.render(A);for(let xe=0,Pe=ce.length;xe<Pe;xe++){let ve=ce[xe];Qs(y,A,ve,ve.viewport)}}else{if(U.length>0)Hi(V,U,A,N);if(ct)be.render(A);Qs(y,A,N)}if(P!==null)Ze.updateMultisampleRenderTarget(P),Ze.updateRenderTargetMipmap(P);if(A.isScene===!0)A.onAfterRender(b,A,N);if(Ke.resetDefaultState(),G=-1,E=null,S.pop(),S.length>0){if(g=S[S.length-1],oe===!0)Ye.setGlobalState(b.clippingPlanes,g.state.camera)}else g=null;if(_.pop(),_.length>0)y=_[_.length-1];else y=null};function vi(A,N,z,V){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)z=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(N)}else if(A.isLight){if(g.pushLight(A),A.castShadow)g.pushShadow(A)}else if(A.isSprite){if(!A.frustumCulled||Q.intersectsSprite(A)){if(V)ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);let xe=ie.update(A),Pe=A.material;if(Pe.visible)y.push(A,xe,Pe,z,ut.z,null)}}else if(A.isMesh||A.isLine||A.isPoints){if(!A.frustumCulled||Q.intersectsObject(A)){let xe=ie.update(A),Pe=A.material;if(V){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();ut.copy(A.boundingSphere.center)}else{if(xe.boundingSphere===null)xe.computeBoundingSphere();ut.copy(xe.boundingSphere.center)}ut.applyMatrix4(A.matrixWorld).applyMatrix4(pe)}if(Array.isArray(Pe)){let ve=xe.groups;for(let He=0,Xe=ve.length;He<Xe;He++){let Ce=ve[He],tt=Pe[Ce.materialIndex];if(tt&&tt.visible)y.push(A,xe,tt,z,ut.z,Ce)}}else if(Pe.visible)y.push(A,xe,Pe,z,ut.z,null)}}}let ce=A.children;for(let xe=0,Pe=ce.length;xe<Pe;xe++)vi(ce[xe],N,z,V)}function Qs(A,N,z,V){let{opaque:U,transmissive:ce,transparent:xe}=A;if(g.setupLightsView(z),oe===!0)Ye.setGlobalState(b.clippingPlanes,z);if(V)we.viewport(w.copy(V));if(U.length>0)bi(U,N,z);if(ce.length>0)bi(ce,N,z);if(xe.length>0)bi(xe,N,z);we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Hi(A,N,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[V.id]===void 0)g.state.transmissionRenderTarget[V.id]=new di(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace});let ce=g.state.transmissionRenderTarget[V.id],xe=V.viewport||w;ce.setSize(xe.z,xe.w);let Pe=b.getRenderTarget();if(b.setRenderTarget(ce),b.getClearColor(X),Z=b.getClearAlpha(),Z<1)b.setClearColor(16777215,0.5);if(b.clear(),ct)be.render(z);let ve=b.toneMapping;b.toneMapping=0;let He=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(g.setupLightsView(V),oe===!0)Ye.setGlobalState(b.clippingPlanes,V);if(bi(A,z,V),Ze.updateMultisampleRenderTarget(ce),Ze.updateRenderTargetMipmap(ce),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ce=0,tt=N.length;Ce<tt;Ce++){let bt=N[Ce],{object:Mt,geometry:Kt,material:mt,group:Le}=bt;if(mt.side===2&&Mt.layers.test(V.layers)){let Rn=mt.side;mt.side=1,mt.needsUpdate=!0,zi(Mt,z,V,Kt,mt,Le),mt.side=Rn,mt.needsUpdate=!0,Xe=!0}}if(Xe===!0)Ze.updateMultisampleRenderTarget(ce),Ze.updateRenderTargetMipmap(ce)}if(b.setRenderTarget(Pe),b.setClearColor(X,Z),He!==void 0)V.viewport=He;b.toneMapping=ve}function bi(A,N,z){let V=N.isScene===!0?N.overrideMaterial:null;for(let U=0,ce=A.length;U<ce;U++){let xe=A[U],{object:Pe,geometry:ve}=xe,He=V===null?xe.material:V,Xe=xe.group;if(Pe.layers.test(z.layers))zi(Pe,N,z,ve,He,Xe)}}function zi(A,N,z,V,U,ce){if(A.onBeforeRender(b,N,z,V,U,ce),A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),U.onBeforeRender(b,N,z,V,A,ce),U.transparent===!0&&U.side===2&&U.forceSinglePass===!1)U.side=1,U.needsUpdate=!0,b.renderBufferDirect(z,N,V,U,A,ce),U.side=0,U.needsUpdate=!0,b.renderBufferDirect(z,N,V,U,A,ce),U.side=2;else b.renderBufferDirect(z,N,V,U,A,ce);A.onAfterRender(b,N,z,V,U,ce)}function Nn(A,N,z){if(N.isScene!==!0)N=it;let V=Ue.get(A),U=g.state.lights,ce=g.state.shadowsArray,xe=U.state.version,Pe=K.getParameters(A,U.state,ce,N,z),ve=K.getProgramCacheKey(Pe),He=V.programs;if(V.environment=A.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(A.isMeshStandardMaterial?M:C).get(A.envMap||V.environment),V.envMapRotation=V.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,He===void 0)A.addEventListener("dispose",ge),He=new Map,V.programs=He;let Xe=He.get(ve);if(Xe!==void 0){if(V.currentProgram===Xe&&V.lightsStateVersion===xe)return $i(A,Pe),Xe}else Pe.uniforms=K.getUniforms(A),A.onBeforeCompile(Pe,b),Xe=K.acquireProgram(Pe,ve),He.set(ve,Xe),V.uniforms=Pe.uniforms;let Ce=V.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)Ce.clippingPlanes=Ye.uniform;if($i(A,Pe),V.needsLights=Dn(A),V.lightsStateVersion=xe,V.needsLights)Ce.ambientLightColor.value=U.state.ambient,Ce.lightProbe.value=U.state.probe,Ce.directionalLights.value=U.state.directional,Ce.directionalLightShadows.value=U.state.directionalShadow,Ce.spotLights.value=U.state.spot,Ce.spotLightShadows.value=U.state.spotShadow,Ce.rectAreaLights.value=U.state.rectArea,Ce.ltc_1.value=U.state.rectAreaLTC1,Ce.ltc_2.value=U.state.rectAreaLTC2,Ce.pointLights.value=U.state.point,Ce.pointLightShadows.value=U.state.pointShadow,Ce.hemisphereLights.value=U.state.hemi,Ce.directionalShadowMap.value=U.state.directionalShadowMap,Ce.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ce.spotShadowMap.value=U.state.spotShadowMap,Ce.spotLightMatrix.value=U.state.spotLightMatrix,Ce.spotLightMap.value=U.state.spotLightMap,Ce.pointShadowMap.value=U.state.pointShadowMap,Ce.pointShadowMatrix.value=U.state.pointShadowMatrix;return V.currentProgram=Xe,V.uniformsList=null,Xe}function Gi(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Os.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function $i(A,N){let z=Ue.get(A);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Bt(A,N,z,V,U){if(N.isScene!==!0)N=it;Ze.resetTextureUnits();let ce=N.fog,xe=V.isMeshStandardMaterial?N.environment:null,Pe=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:"srgb-linear",ve=(V.isMeshStandardMaterial?M:C).get(V.envMap||xe),He=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Xe=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!z.morphAttributes.position,tt=!!z.morphAttributes.normal,bt=!!z.morphAttributes.color,Mt=0;if(V.toneMapped){if(P===null||P.isXRRenderTarget===!0)Mt=b.toneMapping}let Kt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=Kt!==void 0?Kt.length:0,Le=Ue.get(V),Rn=g.state.lights;if(oe===!0){if(Oe===!0||A!==E){let nn=A===E&&V.id===G;Ye.setState(V,A,nn)}}let ft=!1;if(V.version===Le.__version){if(Le.needsLights&&Le.lightsStateVersion!==Rn.state.version)ft=!0;else if(Le.outputColorSpace!==Pe)ft=!0;else if(U.isBatchedMesh&&Le.batching===!1)ft=!0;else if(!U.isBatchedMesh&&Le.batching===!0)ft=!0;else if(U.isBatchedMesh&&Le.batchingColor===!0&&U.colorTexture===null)ft=!0;else if(U.isBatchedMesh&&Le.batchingColor===!1&&U.colorTexture!==null)ft=!0;else if(U.isInstancedMesh&&Le.instancing===!1)ft=!0;else if(!U.isInstancedMesh&&Le.instancing===!0)ft=!0;else if(U.isSkinnedMesh&&Le.skinning===!1)ft=!0;else if(!U.isSkinnedMesh&&Le.skinning===!0)ft=!0;else if(U.isInstancedMesh&&Le.instancingColor===!0&&U.instanceColor===null)ft=!0;else if(U.isInstancedMesh&&Le.instancingColor===!1&&U.instanceColor!==null)ft=!0;else if(U.isInstancedMesh&&Le.instancingMorph===!0&&U.morphTexture===null)ft=!0;else if(U.isInstancedMesh&&Le.instancingMorph===!1&&U.morphTexture!==null)ft=!0;else if(Le.envMap!==ve)ft=!0;else if(V.fog===!0&&Le.fog!==ce)ft=!0;else if(Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Ye.numPlanes||Le.numIntersection!==Ye.numIntersection))ft=!0;else if(Le.vertexAlphas!==He)ft=!0;else if(Le.vertexTangents!==Xe)ft=!0;else if(Le.morphTargets!==Ce)ft=!0;else if(Le.morphNormals!==tt)ft=!0;else if(Le.morphColors!==bt)ft=!0;else if(Le.toneMapping!==Mt)ft=!0;else if(Le.morphTargetsCount!==mt)ft=!0}else ft=!0,Le.__version=V.version;let tn=Le.currentProgram;if(ft===!0)tn=Nn(V,N,U);let kn=!1,Wt=!1,Bn=!1,St=tn.getUniforms(),dn=Le.uniforms;if(we.useProgram(tn.program))kn=!0,Wt=!0,Bn=!0;if(V.id!==G)G=V.id,Wt=!0;if(kn||E!==A){if(we.buffers.depth.getReversed())Be.copy(A.projectionMatrix),su(Be),ru(Be),St.setValue(D,"projectionMatrix",Be);else St.setValue(D,"projectionMatrix",A.projectionMatrix);St.setValue(D,"viewMatrix",A.matrixWorldInverse);let pn=St.map.cameraPosition;if(pn!==void 0)pn.setValue(D,Ge.setFromMatrixPosition(A.matrixWorld));if(ht.logarithmicDepthBuffer)St.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)St.setValue(D,"isOrthographic",A.isOrthographicCamera===!0);if(E!==A)E=A,Wt=!0,Bn=!0}if(U.isSkinnedMesh){St.setOptional(D,U,"bindMatrix"),St.setOptional(D,U,"bindMatrixInverse");let nn=U.skeleton;if(nn){if(nn.boneTexture===null)nn.computeBoneTexture();St.setValue(D,"boneTexture",nn.boneTexture,Ze)}}if(U.isBatchedMesh){if(St.setOptional(D,U,"batchingTexture"),St.setValue(D,"batchingTexture",U._matricesTexture,Ze),St.setOptional(D,U,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",U._indirectTexture,Ze),St.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null)St.setValue(D,"batchingColorTexture",U._colorsTexture,Ze)}let ni=z.morphAttributes;if(ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)je.update(U,z,tn);if(Wt||Le.receiveShadow!==U.receiveShadow)Le.receiveShadow=U.receiveShadow,St.setValue(D,"receiveShadow",U.receiveShadow);if(V.isMeshGouraudMaterial&&V.envMap!==null)dn.envMap.value=ve,dn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1;if(V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null)dn.envMapIntensity.value=N.environmentIntensity;if(Wt){if(St.setValue(D,"toneMappingExposure",b.toneMappingExposure),Le.needsLights)en(dn,Bn);if(ce&&V.fog===!0)Ne.refreshFogUniforms(dn,ce);Ne.refreshMaterialUniforms(dn,V,ne,Y,g.state.transmissionRenderTarget[A.id]),Os.upload(D,Gi(Le),dn,Ze)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)Os.upload(D,Gi(Le),dn,Ze),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)St.setValue(D,"center",U.center);if(St.setValue(D,"modelViewMatrix",U.modelViewMatrix),St.setValue(D,"normalMatrix",U.normalMatrix),St.setValue(D,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let nn=V.uniformsGroups;for(let pn=0,yn=nn.length;pn<yn;pn++){let gs=nn[pn];Ct.update(gs,tn),Ct.bind(gs,tn)}}return tn}function en(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Dn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}if(this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,N,z){Ue.get(A.texture).__webglTexture=N,Ue.get(A.depthTexture).__webglTexture=z;let V=Ue.get(A);if(V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,!V.__autoAllocateDepthBuffer){if(gt.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(A,N){let z=Ue.get(A);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,z=0){P=A,O=N,R=z;let V=!0,U=null,ce=!1,xe=!1;if(A){let ve=Ue.get(A);if(ve.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(ve.__webglFramebuffer===void 0)Ze.setupRenderTarget(A);else if(ve.__hasExternalTextures)Ze.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ce=A.depthTexture;if(ve.__boundDepthTexture!==Ce){if(Ce!==null&&Ue.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(A)}}let He=A.texture;if(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)xe=!0;let Xe=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Xe[N]))U=Xe[N][z];else U=Xe[N];ce=!0}else if(A.samples>0&&Ze.useMultisampledRTT(A)===!1)U=Ue.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Xe))U=Xe[z];else U=Xe;w.copy(A.viewport),F.copy(A.scissor),W=A.scissorTest}else w.copy(fe).multiplyScalar(ne).floor(),F.copy(De).multiplyScalar(ne).floor(),W=Ve;if(we.bindFramebuffer(D.FRAMEBUFFER,U)&&V)we.drawBuffers(A,U);if(we.viewport(w),we.scissor(F),we.setScissorTest(W),ce){let ve=Ue.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,z)}else if(xe){let ve=Ue.get(A.texture),He=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.__webglTexture,z||0,He)}G=-1},this.readRenderTargetPixels=function(A,N,z,V,U,ce,xe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0)Pe=Pe[xe];if(Pe){we.bindFramebuffer(D.FRAMEBUFFER,Pe);try{let ve=A.texture,{format:He,type:Xe}=ve;if(!ht.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=A.width-V&&(z>=0&&z<=A.height-U))D.readPixels(N,z,V,U,Me.convert(He),Me.convert(Xe),ce)}finally{let ve=P!==null?Ue.get(P).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(A,N,z,V,U,ce,xe){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0)Pe=Pe[xe];if(Pe){let ve=A.texture,{format:He,type:Xe}=ve;if(!ht.textureFormatReadable(He))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Xe))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=A.width-V&&(z>=0&&z<=A.height-U)){we.bindFramebuffer(D.FRAMEBUFFER,Pe);let Ce=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ce),D.bufferData(D.PIXEL_PACK_BUFFER,ce.byteLength,D.STREAM_READ),D.readPixels(N,z,V,U,Me.convert(He),Me.convert(Xe),0);let tt=P!==null?Ue.get(P).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,tt);let bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await iu(D,bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ce),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ce),D.deleteBuffer(Ce),D.deleteSync(bt),ce}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,N=null,z=0){if(A.isTexture!==!0)Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,A=arguments[1];let V=Math.pow(2,-z),U=Math.floor(A.image.width*V),ce=Math.floor(A.image.height*V),xe=N!==null?N.x:0,Pe=N!==null?N.y:0;Ze.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,xe,Pe,U,ce),we.unbindTexture()},this.copyTextureToTexture=function(A,N,z=null,V=null,U=0){if(A.isTexture!==!0)Is("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1],N=arguments[2],U=arguments[3]||0,z=null;let ce,xe,Pe,ve,He,Xe,Ce,tt,bt,Mt=A.isCompressedTexture?A.mipmaps[U]:A.image;if(z!==null)ce=z.max.x-z.min.x,xe=z.max.y-z.min.y,Pe=z.isBox3?z.max.z-z.min.z:1,ve=z.min.x,He=z.min.y,Xe=z.isBox3?z.min.z:0;else ce=Mt.width,xe=Mt.height,Pe=Mt.depth||1,ve=0,He=0,Xe=0;if(V!==null)Ce=V.x,tt=V.y,bt=V.z;else Ce=0,tt=0,bt=0;let Kt=Me.convert(N.format),mt=Me.convert(N.type),Le;if(N.isData3DTexture)Ze.setTexture3D(N,0),Le=D.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)Ze.setTexture2DArray(N,0),Le=D.TEXTURE_2D_ARRAY;else Ze.setTexture2D(N,0),Le=D.TEXTURE_2D;D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Rn=D.getParameter(D.UNPACK_ROW_LENGTH),ft=D.getParameter(D.UNPACK_IMAGE_HEIGHT),tn=D.getParameter(D.UNPACK_SKIP_PIXELS),kn=D.getParameter(D.UNPACK_SKIP_ROWS),Wt=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xe);let Bn=A.isDataArrayTexture||A.isData3DTexture,St=N.isDataArrayTexture||N.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let dn=Ue.get(A),ni=Ue.get(N),nn=Ue.get(dn.__renderTarget),pn=Ue.get(ni.__renderTarget);we.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let yn=0;yn<Pe;yn++){if(Bn)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,U,Xe+yn);if(A.isDepthTexture){if(St)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,U,bt+yn);D.blitFramebuffer(ve,He,ce,xe,Ce,tt,ce,xe,D.DEPTH_BUFFER_BIT,D.NEAREST)}else if(St)D.copyTexSubImage3D(Le,U,Ce,tt,bt+yn,ve,He,ce,xe);else D.copyTexSubImage2D(Le,U,Ce,tt,bt+yn,ve,He,ce,xe)}we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(St)if(A.isDataTexture||A.isData3DTexture)D.texSubImage3D(Le,U,Ce,tt,bt,ce,xe,Pe,Kt,mt,Mt.data);else if(N.isCompressedArrayTexture)D.compressedTexSubImage3D(Le,U,Ce,tt,bt,ce,xe,Pe,Kt,Mt.data);else D.texSubImage3D(Le,U,Ce,tt,bt,ce,xe,Pe,Kt,mt,Mt);else if(A.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,U,Ce,tt,ce,xe,Kt,mt,Mt.data);else if(A.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,U,Ce,tt,Mt.width,Mt.height,Kt,Mt.data);else D.texSubImage2D(D.TEXTURE_2D,U,Ce,tt,ce,xe,Kt,mt,Mt);if(D.pixelStorei(D.UNPACK_ROW_LENGTH,Rn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft),D.pixelStorei(D.UNPACK_SKIP_PIXELS,tn),D.pixelStorei(D.UNPACK_SKIP_ROWS,kn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wt),U===0&&N.generateMipmaps)D.generateMipmap(Le);we.unbindTexture()},this.copyTextureToTexture3D=function(A,N,z=null,V=null,U=0){if(A.isTexture!==!0)Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,A=arguments[2],N=arguments[3],U=arguments[4]||0;return Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,N,z,V,U)},this.initRenderTarget=function(A){if(Ue.get(A).__webglFramebuffer===void 0)Ze.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Ze.setTextureCube(A,0);else if(A.isData3DTexture)Ze.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Ze.setTexture2DArray(A,0);else Ze.setTexture2D(A,0);we.unbindTexture()},this.resetState=function(){O=0,R=0,P=null,we.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=lt._getDrawingBufferColorSpace(t),n.unpackColorSpace=lt._getUnpackColorSpace()}}class Dr{constructor(t,n=1,s=1000){this.isFog=!0,this.name="",this.color=new Te(t),this.near=n,this.far=s}clone(){return new Dr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ko extends Rt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){if(super.copy(t,n),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);if(this.fog!==null)n.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)n.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)n.object.backgroundIntensity=this.backgroundIntensity;if(n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)n.object.environmentIntensity=this.environmentIntensity;return n.object.environmentRotation=this.environmentRotation.toArray(),n}}class $s{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,s){t*=this.stride,s*=n.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=n.array[s+o];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Ln();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Ln();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var an=new I;class Ii{constructor(t,n,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,s=this.data.count;n<s;n++)an.fromBufferAttribute(this,n),an.applyMatrix4(t),this.setXYZ(n,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)an.fromBufferAttribute(this,n),an.applyNormalMatrix(t),this.setXYZ(n,an.x,an.y,an.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)an.fromBufferAttribute(this,n),an.transformDirection(t),this.setXYZ(n,an.x,an.y,an.z);return this}getComponent(t,n){let s=this.array[t*this.data.stride+this.offset+n];if(this.normalized)s=Fn(s,this.array);return s}setComponent(t,n,s){if(this.normalized)s=wt(s,this.array);return this.data.array[t*this.data.stride+this.offset+n]=s,this}setX(t,n){if(this.normalized)n=wt(n,this.array);return this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){if(this.normalized)n=wt(n,this.array);return this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){if(this.normalized)n=wt(n,this.array);return this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){if(this.normalized)n=wt(n,this.array);return this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];if(this.normalized)n=Fn(n,this.array);return n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)n=Fn(n,this.array);return n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)n=Fn(n,this.array);return n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)n=Fn(n,this.array);return n}setXY(t,n,s){if(t=t*this.data.stride+this.offset,this.normalized)n=wt(n,this.array),s=wt(s,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this}setXYZ(t,n,s,o){if(t=t*this.data.stride+this.offset,this.normalized)n=wt(n,this.array),s=wt(s,this.array),o=wt(o,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,n,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)n=wt(n,this.array),s=wt(s,this.array),o=wt(o,this.array),a=wt(a,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[o+a])}return new Pt(new this.array.constructor(n),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new Ii(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Br extends xn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var is,Ss=new I,ss=new I,rs=new I,os=new ye,As=new ye,xc=new qe,yr=new I,Es=new I,vr=new I,gl=new ye,Eo=new ye,_l=new ye;class Hr extends Rt{constructor(t=new Br){super();if(this.isSprite=!0,this.type="Sprite",is===void 0){is=new Nt;let n=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new $s(n,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new Ii(s,3,0,!1)),is.setAttribute("uv",new Ii(s,2,3,!1))}this.geometry=is,this.material=t,this.center=new ye(0.5,0.5)}raycast(t,n){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(ss.setFromMatrixScale(this.matrixWorld),xc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)ss.multiplyScalar(-rs.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;br(yr.set(-0.5,-0.5,0),rs,l,ss,o,a),br(Es.set(0.5,-0.5,0),rs,l,ss,o,a),br(vr.set(0.5,0.5,0),rs,l,ss,o,a),gl.set(0,0),Eo.set(1,0),_l.set(1,1);let c=t.ray.intersectTriangle(yr,Es,vr,!1,Ss);if(c===null){if(br(Es.set(-0.5,0.5,0),rs,l,ss,o,a),Eo.set(0,1),c=t.ray.intersectTriangle(yr,vr,Es,!1,Ss),c===null)return}let h=t.ray.origin.distanceTo(Ss);if(h<t.near||h>t.far)return;n.push({distance:h,point:Ss.clone(),uv:Mn.getInterpolation(Ss,yr,Es,vr,gl,Eo,_l,new ye),face:null,object:this})}copy(t,n){if(super.copy(t,n),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function br(t,n,s,o,a,l){if(os.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)As.x=l*os.x-a*os.y,As.y=a*os.x+l*os.y;else As.copy(os);t.copy(n),t.x+=As.x,t.y+=As.y,t.applyMatrix4(xc)}var xl=new I,yl=new yt,vl=new yt,e0=new I,bl=new qe,Mr=new I,To=new An,Ml=new qe,wo=new zs;class Qo extends Ie{constructor(t,n){super(t,n);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new hn;this.boundingBox.makeEmpty();let n=t.getAttribute("position");for(let s=0;s<n.count;s++)this.getVertexPosition(s,Mr),this.boundingBox.expandByPoint(Mr)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new An;this.boundingSphere.makeEmpty();let n=t.getAttribute("position");for(let s=0;s<n.count;s++)this.getVertexPosition(s,Mr),this.boundingSphere.expandByPoint(Mr)}copy(t,n){if(super.copy(t,n),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,n){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(To.copy(this.boundingSphere),To.applyMatrix4(o),t.ray.intersectsSphere(To)===!1)return;if(Ml.copy(o).invert(),wo.copy(t.ray).applyMatrix4(Ml),this.boundingBox!==null){if(wo.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,n,wo)}getVertexPosition(t,n){return super.getVertexPosition(t,n),this.applyBoneTransform(t,n),n}bind(t,n){if(this.skeleton=t,n===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld;this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new yt,n=this.geometry.attributes.skinWeight;for(let s=0,o=n.count;s<o;s++){t.fromBufferAttribute(n,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);n.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,n){let s=this.skeleton,o=this.geometry;yl.fromBufferAttribute(o.attributes.skinIndex,t),vl.fromBufferAttribute(o.attributes.skinWeight,t),xl.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let a=0;a<4;a++){let l=vl.getComponent(a);if(l!==0){let c=yl.getComponent(a);bl.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),n.addScaledVector(e0.copy(xl).applyMatrix4(bl),l)}}return n.applyMatrix4(this.bindMatrixInverse)}}class zr extends Rt{constructor(){super();this.isBone=!0,this.type="Bone"}}class jo extends kt{constructor(t=null,n=1,s=1,o,a,l,c,h,u=1003,f=1003,p,m){super(null,l,c,h,u,f,o,a,p,m);this.isDataTexture=!0,this.image={data:t,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Sl=new qe,t0=new qe;class Gr{constructor(t=[],n=[]){this.uuid=Ln(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),n.length===0)this.calculateInverses();else if(t.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){let s=new qe;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,n=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let c=t[a]?t[a].matrixWorld:t0;Sl.multiplyMatrices(c,n[a]),Sl.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new Gr(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let n=new Float32Array(t*t*4);n.set(this.boneMatrices);let s=new jo(n,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=s,this}getBoneByName(t){for(let n=0,s=this.bones.length;n<s;n++){let o=this.bones[n];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,n){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=n[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new zr;this.bones.push(l),this.boneInverses.push(new qe().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let n=this.bones,s=this.boneInverses;for(let o=0,a=n.length;o<a;o++){let l=n[o];t.bones.push(l.uuid);let c=s[o];t.boneInverses.push(c.toArray())}return t}}class fs extends Pt{constructor(t,n,s,o=1){super(t,n,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var as=new qe,Al=new qe,Sr=[],El=new hn,n0=new qe,Ts=new Ie,ws=new An;class $n extends Ie{constructor(t,n,s){super(t,n);this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,n0)}computeBoundingBox(){let t=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new hn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,as),El.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(El)}computeBoundingSphere(){let t=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new An;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<n;s++)this.getMatrixAt(s,as),ws.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(ws)}copy(t,n){if(super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let s=n.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let c=0;c<s.length;c++)s[c]=o[l+c]}raycast(t,n){let s=this.matrixWorld,o=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ws.copy(this.boundingSphere),ws.applyMatrix4(s),t.ray.intersectsSphere(ws)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,as),Al.multiplyMatrices(s,as),Ts.matrixWorld=Al,Ts.raycast(t,Sr);for(let l=0,c=Sr.length;l<c;l++){let h=Sr[l];h.instanceId=a,h.object=this,n.push(h)}Sr.length=0}}setColorAt(t,n){if(this.instanceColor===null)this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3);n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let s=n.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new jo(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let u=0;u<s.length;u++)l+=s[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=o*t;a[h]=c,a.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class $r extends xn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Pr=new I,Fr=new I,Tl=new qe,Rs=new zs,Ar=new An,Ro=new I,wl=new I;class ks extends Rt{constructor(t=new Nt,n=new $r){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,s=[0];for(let o=1,a=n.count;o<a;o++)Pr.fromBufferAttribute(n,o-1),Fr.fromBufferAttribute(n,o),s[o]=s[o-1],s[o]+=Pr.distanceTo(Fr);t.setAttribute("lineDistance",new Ut(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Ar.copy(s.boundingSphere),Ar.applyMatrix4(o),Ar.radius+=a,t.ray.intersectsSphere(Ar)===!1)return;Tl.copy(o).invert(),Rs.copy(t.ray).applyMatrix4(Tl);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,f=s.index,m=s.attributes.position;if(f!==null){let d=Math.max(0,l.start),x=Math.min(f.count,l.start+l.count);for(let v=d,y=x-1;v<y;v+=u){let g=f.getX(v),_=f.getX(v+1),S=Er(this,t,Rs,h,g,_);if(S)n.push(S)}if(this.isLineLoop){let v=f.getX(x-1),y=f.getX(d),g=Er(this,t,Rs,h,v,y);if(g)n.push(g)}}else{let d=Math.max(0,l.start),x=Math.min(m.count,l.start+l.count);for(let v=d,y=x-1;v<y;v+=u){let g=Er(this,t,Rs,h,v,v+1);if(g)n.push(g)}if(this.isLineLoop){let v=Er(this,t,Rs,h,x-1,d);if(v)n.push(v)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Er(t,n,s,o,a,l){let c=t.geometry.attributes.position;if(Pr.fromBufferAttribute(c,a),Fr.fromBufferAttribute(c,l),s.distanceSqToSegment(Pr,Fr,Ro,wl)>o)return;Ro.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(Ro);if(u<n.near||u>n.far)return;return{distance:u,point:wl.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Rl=new I,Cl=new I;class ea extends ks{constructor(t,n){super(t,n);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,s=[];for(let o=0,a=n.count;o<a;o+=2)Rl.fromBufferAttribute(n,o),Cl.fromBufferAttribute(n,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Rl.distanceTo(Cl);t.setAttribute("lineDistance",new Ut(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ta extends ks{constructor(t,n){super(t,n);this.isLineLoop=!0,this.type="LineLoop"}}class Fi extends xn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Il=new qe,No=new zs,Tr=new An,wr=new I;class Li extends Rt{constructor(t=new Nt,n=new Fi){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Tr.copy(s.boundingSphere),Tr.applyMatrix4(o),Tr.radius+=a,t.ray.intersectsSphere(Tr)===!1)return;Il.copy(o).invert(),No.copy(t.ray).applyMatrix4(Il);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,p=s.attributes.position;if(u!==null){let m=Math.max(0,l.start),d=Math.min(u.count,l.start+l.count);for(let x=m,v=d;x<v;x++){let y=u.getX(x);wr.fromBufferAttribute(p,y),Pl(wr,y,h,o,t,n,this)}}else{let m=Math.max(0,l.start),d=Math.min(p.count,l.start+l.count);for(let x=m,v=d;x<v;x++)wr.fromBufferAttribute(p,x),Pl(wr,x,h,o,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){let o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Pl(t,n,s,o,a,l,c){let h=No.distanceSqToPoint(t);if(h<s){let u=new I;No.closestPointToPoint(t,u),u.applyMatrix4(o);let f=a.ray.origin.distanceTo(u);if(f<a.near||f>a.far)return;l.push({distance:f,distanceToRay:Math.sqrt(h),point:u,index:n,face:null,faceIndex:null,barycoord:null,object:c})}}class Vs extends kt{constructor(t,n,s,o,a,l,c,h,u){super(t,n,s,o,a,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let s=this.getUtoTmapping(t);return this.getPoint(s,n)}getPoints(t=5){let n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));return n}getSpacedPoints(t=5){let n=[];for(let s=0;s<=t;s++)n.push(this.getPointAt(s/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],s,o=this.getPoint(0),a=0;n.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),n.push(a),o=s;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let s=this.getLengths(),o=0,a=s.length,l;if(n)l=n;else l=t*s[a-1];let c=0,h=a-1,u;while(c<=h)if(o=Math.floor(c+(h-c)/2),u=s[o]-l,u<0)c=o+1;else if(u>0)h=o-1;else{h=o;break}if(o=h,s[o]===l)return o/(a-1);let f=s[o],m=s[o+1]-f,d=(l-f)/m;return(o+d)/(a-1)}getTangent(t,n){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),c=this.getPoint(a),h=n||(l.isVector2?new ye:new I);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,n){let s=this.getUtoTmapping(t);return this.getTangent(s,n)}computeFrenetFrames(t,n){let s=new I,o=[],a=[],l=[],c=new I,h=new qe;for(let d=0;d<=t;d++){let x=d/t;o[d]=this.getTangentAt(x,new I)}a[0]=new I,l[0]=new I;let u=Number.MAX_VALUE,f=Math.abs(o[0].x),p=Math.abs(o[0].y),m=Math.abs(o[0].z);if(f<=u)u=f,s.set(1,0,0);if(p<=u)u=p,s.set(0,1,0);if(m<=u)s.set(0,0,1);c.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),l[d]=l[d-1].clone(),c.crossVectors(o[d-1],o[d]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(qt(o[d-1].dot(o[d]),-1,1));a[d].applyMatrix4(h.makeRotationAxis(c,x))}l[d].crossVectors(o[d],a[d])}if(n===!0){let d=Math.acos(qt(a[0].dot(a[t]),-1,1));if(d/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0)d=-d;for(let x=1;x<=t;x++)a[x].applyMatrix4(h.makeRotationAxis(o[x],d*x)),l[x].crossVectors(o[x],a[x])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class kr extends On{constructor(t=0,n=0,s=1,o=1,a=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,n=new ye){let s=n,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let c=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,d=u-this.aY;h=m*f-d*p+this.aX,u=m*p+d*f+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yc extends kr{constructor(t,n,s,o,a,l){super(t,n,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function na(){let t=0,n=0,s=0,o=0;function a(l,c,h,u){t=l,n=h,s=-3*l+3*c-2*h-u,o=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,f){a(c,h,f*(h-l),f*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,f,p,m){let d=(c-l)/f-(h-l)/(f+p)+(h-c)/p,x=(h-c)/p-(u-c)/(p+m)+(u-h)/m;d*=p,x*=p,a(c,h,d,x)},calc:function(l){let c=l*l,h=c*l;return t+n*l+s*c+o*h}}}var Rr=new I,Co=new na,Io=new na,Po=new na;class vc extends On{constructor(t=[],n=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=s,this.tension=o}getPoint(t,n=new I){let s=n,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a;else if(h===0&&c===a-1)c=a-2,h=1;let u,f;if(this.closed||c>0)u=o[(c-1)%a];else Rr.subVectors(o[0],o[1]).add(o[0]),u=Rr;let p=o[c%a],m=o[(c+1)%a];if(this.closed||c+2<a)f=o[(c+2)%a];else Rr.subVectors(o[a-1],o[a-2]).add(o[a-1]),f=Rr;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,x=Math.pow(u.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(m),d),y=Math.pow(m.distanceToSquared(f),d);if(v<0.0001)v=1;if(x<0.0001)x=v;if(y<0.0001)y=v;Co.initNonuniformCatmullRom(u.x,p.x,m.x,f.x,x,v,y),Io.initNonuniformCatmullRom(u.y,p.y,m.y,f.y,x,v,y),Po.initNonuniformCatmullRom(u.z,p.z,m.z,f.z,x,v,y)}else if(this.curveType==="catmullrom")Co.initCatmullRom(u.x,p.x,m.x,f.x,this.tension),Io.initCatmullRom(u.y,p.y,m.y,f.y,this.tension),Po.initCatmullRom(u.z,p.z,m.z,f.z,this.tension);return s.set(Co.calc(h),Io.calc(h),Po.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){let o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(new I().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fl(t,n,s,o,a){let l=(o-n)*0.5,c=(a-s)*0.5,h=t*t,u=t*h;return(2*s-2*o+l+c)*u+(-3*s+3*o-2*l-c)*h+l*t+s}function i0(t,n){let s=1-t;return s*s*n}function s0(t,n){return 2*(1-t)*t*n}function r0(t,n){return t*t*n}function Us(t,n,s,o){return i0(t,n)+s0(t,s)+r0(t,o)}function o0(t,n){let s=1-t;return s*s*s*n}function a0(t,n){let s=1-t;return 3*s*s*t*n}function l0(t,n){return 3*(1-t)*t*t*n}function c0(t,n){return t*t*t*n}function Ns(t,n,s,o,a){return o0(t,n)+a0(t,s)+l0(t,o)+c0(t,a)}class ia extends On{constructor(t=new ye,n=new ye,s=new ye,o=new ye){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new ye){let s=n,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(Ns(t,o.x,a.x,l.x,c.x),Ns(t,o.y,a.y,l.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bc extends On{constructor(t=new I,n=new I,s=new I,o=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=s,this.v3=o}getPoint(t,n=new I){let s=n,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(Ns(t,o.x,a.x,l.x,c.x),Ns(t,o.y,a.y,l.y,c.y),Ns(t,o.z,a.z,l.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sa extends On{constructor(t=new ye,n=new ye){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ye){let s=n;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ye){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mc extends On{constructor(t=new I,n=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new I){let s=n;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ra extends On{constructor(t=new ye,n=new ye,s=new ye){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new ye){let s=n,o=this.v0,a=this.v1,l=this.v2;return s.set(Us(t,o.x,a.x,l.x),Us(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sc extends On{constructor(t=new I,n=new I,s=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=s}getPoint(t,n=new I){let s=n,o=this.v0,a=this.v1,l=this.v2;return s.set(Us(t,o.x,a.x,l.x),Us(t,o.y,a.y,l.y),Us(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oa extends On{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ye){let s=n,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,h=o[l===0?l:l-1],u=o[l],f=o[l>o.length-2?o.length-1:l+1],p=o[l>o.length-3?o.length-1:l+2];return s.set(Fl(c,h.x,u.x,f.x,p.x),Fl(c,h.y,u.y,f.y,p.y)),s}copy(t){super.copy(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,s=this.points.length;n<s;n++){let o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,s=t.points.length;n<s;n++){let o=t.points[n];this.points.push(new ye().fromArray(o))}return this}}var Ll=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:vc,CubicBezierCurve:ia,CubicBezierCurve3:bc,EllipseCurve:kr,LineCurve:sa,LineCurve3:Mc,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Sc,SplineCurve:oa});class Ac extends On{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[s](n,t))}return this}getPoint(t,n){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,c=this.curves[a],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let s=0,o=this.curves.length;s<o;s++)n+=this.curves[s].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let s=0;s<=t;s++)n.push(this.getPoint(s/t));if(this.autoClose)n.push(n[0]);return n}getPoints(t=12){let n=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let f=h[u];if(s&&s.equals(f))continue;n.push(f),s=f}}if(this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0]))n.push(n[0]);return n}copy(t){super.copy(t),this.curves=[];for(let n=0,s=t.curves.length;n<s;n++){let o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,s=this.curves.length;n<s;n++){let o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,s=t.curves.length;n<s;n++){let o=t.curves[n];this.curves.push(new Ll[o.type]().fromJSON(o))}return this}}class Ec extends Ac{constructor(t){super();if(this.type="Path",this.currentPoint=new ye,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,s=t.length;n<s;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let s=new sa(this.currentPoint.clone(),new ye(t,n));return this.curves.push(s),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,s,o){let a=new ra(this.currentPoint.clone(),new ye(t,n),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,n,s,o,a,l){let c=new ia(this.currentPoint.clone(),new ye(t,n),new ye(s,o),new ye(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),s=new oa(n);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,n+h,s,o,a,l),this}absarc(t,n,s,o,a,l){return this.absellipse(t,n,s,s,o,a,l),this}ellipse(t,n,s,o,a,l,c,h){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+u,n+f,s,o,a,l,c,h),this}absellipse(t,n,s,o,a,l,c,h){let u=new kr(t,n,s,o,a,l,c,h);if(this.curves.length>0){let p=u.getPoint(0);if(!p.equals(this.currentPoint))this.lineTo(p.x,p.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class aa extends Nt{constructor(t=[new ye(0,-0.5),new ye(0.5,0),new ye(0,0.5)],n=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:s,phiLength:o},n=Math.floor(n),o=qt(o,0,Math.PI*2);let a=[],l=[],c=[],h=[],u=[],f=1/n,p=new I,m=new ye,d=new I,x=new I,v=new I,y=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:y=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-y,d.z=g*0,v.copy(d),d.normalize(),h.push(d.x,d.y,d.z);break;case t.length-1:h.push(v.x,v.y,v.z);break;default:y=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-y,d.z=g*0,x.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),h.push(d.x,d.y,d.z),v.copy(x)}for(let _=0;_<=n;_++){let S=s+_*f*o,b=Math.sin(S),T=Math.cos(S);for(let O=0;O<=t.length-1;O++){p.x=t[O].x*b,p.y=t[O].y,p.z=t[O].x*T,l.push(p.x,p.y,p.z),m.x=_/n,m.y=O/(t.length-1),c.push(m.x,m.y);let R=h[3*O+0]*b,P=h[3*O+1],G=h[3*O+0]*T;u.push(R,P,G)}}for(let _=0;_<n;_++)for(let S=0;S<t.length-1;S++){let b=S+_*t.length,T=b,O=b+t.length,R=b+t.length+1,P=b+1;a.push(T,O,P),a.push(R,P,O)}this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2)),this.setAttribute("normal",new Ut(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.points,t.segments,t.phiStart,t.phiLength)}}class Vr extends aa{constructor(t=1,n=1,s=4,o=8){let a=new Ec;a.absarc(0,-n/2,t,Math.PI*1.5,0),a.absarc(0,n/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:s,radialSegments:o}}static fromJSON(t){return new Vr(t.radius,t.length,t.capSegments,t.radialSegments)}}class fn extends Nt{constructor(t=1,n=1,s=1,o=32,a=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};let u=this;o=Math.floor(o),a=Math.floor(a);let f=[],p=[],m=[],d=[],x=0,v=[],y=s/2,g=0;if(_(),l===!1){if(t>0)S(!0);if(n>0)S(!1)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(m,3)),this.setAttribute("uv",new Ut(d,2));function _(){let b=new I,T=new I,O=0,R=(n-t)/s;for(let P=0;P<=a;P++){let G=[],E=P/a,w=E*(n-t)+t;for(let F=0;F<=o;F++){let W=F/o,X=W*h+c,Z=Math.sin(X),ee=Math.cos(X);T.x=w*Z,T.y=-E*s+y,T.z=w*ee,p.push(T.x,T.y,T.z),b.set(Z,R,ee).normalize(),m.push(b.x,b.y,b.z),d.push(W,1-E),G.push(x++)}v.push(G)}for(let P=0;P<o;P++)for(let G=0;G<a;G++){let E=v[G][P],w=v[G+1][P],F=v[G+1][P+1],W=v[G][P+1];if(t>0||G!==0)f.push(E,w,W),O+=3;if(n>0||G!==a-1)f.push(w,F,W),O+=3}u.addGroup(g,O,0),g+=O}function S(b){let T=x,O=new ye,R=new I,P=0,G=b===!0?t:n,E=b===!0?1:-1;for(let F=1;F<=o;F++)p.push(0,y*E,0),m.push(0,E,0),d.push(0.5,0.5),x++;let w=x;for(let F=0;F<=o;F++){let X=F/o*h+c,Z=Math.cos(X),ee=Math.sin(X);R.x=G*ee,R.y=y*E,R.z=G*Z,p.push(R.x,R.y,R.z),m.push(0,E,0),O.x=Z*0.5+0.5,O.y=ee*0.5*E+0.5,d.push(O.x,O.y),x++}for(let F=0;F<o;F++){let W=T+F,X=w+F;if(b===!0)f.push(X,X+1,W);else f.push(X+1,X,W);P+=3}u.addGroup(g,P,b===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wr extends fn{constructor(t=1,n=1,s=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,n,s,o,a,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new Wr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xr extends Nt{constructor(t=1,n=32,s=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));let h=Math.min(l+c,Math.PI),u=0,f=[],p=new I,m=new I,d=[],x=[],v=[],y=[];for(let g=0;g<=s;g++){let _=[],S=g/s,b=0;if(g===0&&l===0)b=0.5/n;else if(g===s&&h===Math.PI)b=-0.5/n;for(let T=0;T<=n;T++){let O=T/n;p.x=-t*Math.cos(o+O*a)*Math.sin(l+S*c),p.y=t*Math.cos(l+S*c),p.z=t*Math.sin(o+O*a)*Math.sin(l+S*c),x.push(p.x,p.y,p.z),m.copy(p).normalize(),v.push(m.x,m.y,m.z),y.push(O+b,1-S),_.push(u++)}f.push(_)}for(let g=0;g<s;g++)for(let _=0;_<n;_++){let S=f[g][_+1],b=f[g][_],T=f[g+1][_],O=f[g+1][_+1];if(g!==0||l>0)d.push(S,b,O);if(g!==s-1||h<Math.PI)d.push(b,T,O)}this.setIndex(d),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jn extends Nt{constructor(t=1,n=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=new I,p=new I,m=new I;for(let d=0;d<=s;d++)for(let x=0;x<=o;x++){let v=x/o*a,y=d/s*Math.PI*2;p.x=(t+n*Math.cos(y))*Math.cos(v),p.y=(t+n*Math.cos(y))*Math.sin(v),p.z=n*Math.sin(y),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/o),u.push(d/s)}for(let d=1;d<=s;d++)for(let x=1;x<=o;x++){let v=(o+1)*d+x-1,y=(o+1)*(d-1)+x-1,g=(o+1)*(d-1)+x,_=(o+1)*d+x;l.push(v,y,_),l.push(y,g,_)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class st extends xn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class En extends st{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+0.4*n)/(1-0.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Cr(t,n,s){if(!t||!s&&t.constructor===n)return t;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(t);return Array.prototype.slice.call(t)}function h0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function u0(t){function n(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(n),o}function Ol(t,n,s){let o=t.length,a=new t.constructor(o);for(let l=0,c=0;c!==o;++l){let h=s[l]*n;for(let u=0;u!==n;++u)a[c++]=t[h+u]}return a}function Tc(t,n,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let c=l[o];if(c===void 0)return;if(Array.isArray(c))do{if(c=l[o],c!==void 0)n.push(l.time),s.push.apply(s,c);l=t[a++]}while(l!==void 0);else if(c.toArray!==void 0)do{if(c=l[o],c!==void 0)n.push(l.time),c.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(c=l[o],c!==void 0)n.push(l.time),s.push(c);l=t[a++]}while(l!==void 0)}class Oi{constructor(t,n,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new n.constructor(s),this.sampleValues=n,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,s=this._cachedIndex,o=n[s],a=n[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let c=s+2;;){if(o===void 0){if(t<a)break i;return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(a=o,o=n[++s],t<o)break e}l=n.length;break t}if(!(t>=a)){let c=n[1];if(t<c)s=2,a=c;for(let h=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(o=a,a=n[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let c=s+l>>>1;if(t<n[c])l=c;else s=c+1}if(o=n[s],a=n[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=n.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)n[l]=s[a+l];return n}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class wc extends Oi{constructor(t,n,s,o){super(t,n,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,n,s){let o=this.parameterPositions,a=t-2,l=t+1,c=o[a],h=o[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,c=2*n-s;break;case 2402:a=o.length-2,c=n+o[a]-o[a+1];break;default:a=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*s-n;break;case 2402:l=1,h=s+o[1]-o[0];break;default:l=t-1,h=n}let u=(s-n)*0.5,f=this.valueSize;this._weightPrev=u/(n-c),this._weightNext=u/(h-s),this._offsetPrev=a*f,this._offsetNext=l*f}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,x=(s-n)/(o-n),v=x*x,y=v*x,g=-m*y+2*m*v-m*x,_=(1+m)*y+(-1.5-2*m)*v+(-0.5+m)*x+1,S=(-1-d)*y+(1.5+d)*v+0.5*x,b=d*y-d*v;for(let T=0;T!==c;++T)a[T]=g*l[f+T]+_*l[u+T]+S*l[h+T]+b*l[p+T];return a}}class Rc extends Oi{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=(s-n)/(o-n),p=1-f;for(let m=0;m!==c;++m)a[m]=l[u+m]*p+l[h+m]*f;return a}}class Cc extends Oi{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class Un{constructor(t,n,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(n,this.TimeBufferType),this.values=Cr(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,s;if(n.toJSON!==this.toJSON)s=n.toJSON(t);else{s={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let s=0,o=n.length;s!==o;++s)n[s]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let s=0,o=n.length;s!==o;++s)n[s]*=t}return this}trim(t,n){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>n)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let c=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let t=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==a;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(o!==void 0){if(h0(o))for(let c=0,h=o.length;c!==h;++c){let u=o[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let c=1;c<a;++c){let h=!1,u=t[c],f=t[c+1];if(u!==f&&(c!==1||u!==t[0]))if(!o){let p=c*s,m=p-s,d=p+s;for(let x=0;x!==s;++x){let v=n[p+x];if(v!==n[m+x]||v!==n[d+x]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let p=c*s,m=l*s;for(let d=0;d!==s;++d)n[m+d]=n[p+d]}++l}}if(a>0){t[l]=t[a];for(let c=a*s,h=l*s,u=0;u!==s;++u)n[h+u]=n[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=n.slice(0,l*s);else this.times=t,this.values=n;return this}clone(){let t=this.times.slice(),n=this.values.slice(),o=new this.constructor(this.name,t,n);return o.createInterpolant=this.createInterpolant,o}}Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=2301;class Ui extends Un{constructor(t,n,s){super(t,n,s)}}Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=2300;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;class la extends Un{}la.prototype.ValueTypeName="color";class pi extends Un{}pi.prototype.ValueTypeName="number";class Ic extends Oi{constructor(t,n,s,o){super(t,n,s,o)}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(s-n)/(o-n),u=t*c;for(let f=u+c;u!==f;u+=4)cn.slerpFlat(a,0,l,u-c,l,u,h);return a}}class _i extends Un{InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}}_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;class Ni extends Un{constructor(t,n,s){super(t,n,s)}}Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=2300;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;class mi extends Un{}mi.prototype.ValueTypeName="vector";class ca{constructor(t="",n=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=n,this.blendMode=o,this.uuid=Ln(),this.duration<0)this.resetDuration()}static parse(t){let n=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,c=s.length;l!==c;++l)n.push(d0(s[l]).scale(o));let a=new this(t.name,t.duration,n,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let n=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:n,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)n.push(Un.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,n,s,o){let a=n.length,l=[];for(let c=0;c<a;c++){let h=[],u=[];h.push((c+a-1)%a,c,(c+1)%a),u.push(0,1,0);let f=u0(h);if(h=Ol(h,1,f),u=Ol(u,1,f),!o&&h[0]===0)h.push(a),u.push(u[0]);l.push(new pi(".morphTargetInfluences["+n[c].name+"]",h,u).scale(1/s))}return new this(t,-1,l)}static findByName(t,n){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===n)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,n,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.name.match(a);if(f&&f.length>1){let p=f[1],m=o[p];if(!m)o[p]=m=[];m.push(u)}}let l=[];for(let c in o)l.push(this.CreateFromMorphTargetSequence(c,o[c],n,s));return l}static parseAnimation(t,n){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(p,m,d,x,v){if(d.length!==0){let y=[],g=[];if(Tc(d,y,g,x),y.length!==0)v.push(new p(m,y,g))}},o=[],a=t.name||"default",l=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let p=0;p<u.length;p++){let m=u[p].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let d={},x;for(x=0;x<m.length;x++)if(m[x].morphTargets)for(let v=0;v<m[x].morphTargets.length;v++)d[m[x].morphTargets[v]]=-1;for(let v in d){let y=[],g=[];for(let _=0;_!==m[x].morphTargets.length;++_){let S=m[x];y.push(S.time),g.push(S.morphTarget===v?1:0)}o.push(new pi(".morphTargetInfluence["+v+"]",y,g))}h=d.length*l}else{let d=".bones["+n[p].name+"]";s(mi,d+".position",m,"pos",o),s(_i,d+".quaternion",m,"rot",o),s(mi,d+".scale",m,"scl",o)}}if(o.length===0)return null;return new this(a,h,o,c)}resetDuration(){let t=this.tracks,n=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];n=Math.max(n,a.times[a.times.length-1])}return this.duration=n,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let n=0;n<this.tracks.length;n++)t=t&&this.tracks[n].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function f0(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pi;case"vector":case"vector2":case"vector3":case"vector4":return mi;case"color":return la;case"quaternion":return _i;case"bool":case"boolean":return Ui;case"string":return Ni}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function d0(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let n=f0(t.type);if(t.times===void 0){let s=[],o=[];Tc(t.keys,s,o,"value"),t.times=s,t.values=o}if(n.parse!==void 0)return n.parse(t);else return new n(t.name,t.times,t.values,t.interpolation)}var fi={enabled:!1,files:{},add:function(t,n){if(this.enabled===!1)return;this.files[t]=n},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Pc{constructor(t,n,s){let o=this,a=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=s,this.itemStart=function(f){if(c++,a===!1){if(o.onStart!==void 0)o.onStart(f,l,c)}a=!0},this.itemEnd=function(f){if(l++,o.onProgress!==void 0)o.onProgress(f,l,c);if(l===c){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(f){if(o.onError!==void 0)o.onError(f)},this.resolveURL=function(f){if(h)return h(f);return f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);if(p!==-1)u.splice(p,2);return this},this.getHandler=function(f){for(let p=0,m=u.length;p<m;p+=2){let d=u[p],x=u[p+1];if(d.global)d.lastIndex=0;if(d.test(f))return x}return null}}}var p0=new Pc;class xi{constructor(t){this.manager=t!==void 0?t:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let s=this;return new Promise(function(o,a){s.load(t,o,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={};class Fc extends Error{constructor(t,n){super(t);this.response=n}}class qr extends xi{constructor(t){super(t)}load(t,n,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=fi.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(n)n(a);this.manager.itemEnd(t)},0),a;if(Zn[t]!==void 0){Zn[t].push({onLoad:n,onProgress:s,onError:o});return}Zn[t]=[],Zn[t].push({onLoad:n,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let f=Zn[t],p=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),d=m?parseInt(m):0,x=d!==0,v=0,y=new ReadableStream({start(g){_();function _(){p.read().then(({done:S,value:b})=>{if(S)g.close();else{v+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:d});for(let O=0,R=f.length;O<R;O++){let P=f[O];if(P.onProgress)P.onProgress(T)}g.enqueue(b),_()}},(S)=>{g.error(S)})}}});return new Response(y)}else throw new Fc(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((f)=>new DOMParser().parseFromString(f,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let p=/charset="?([^;"\s]*)"?/i.exec(c),m=p&&p[1]?p[1].toLowerCase():void 0,d=new TextDecoder(m);return u.arrayBuffer().then((x)=>d.decode(x))}}}).then((u)=>{fi.add(t,u);let f=Zn[t];delete Zn[t];for(let p=0,m=f.length;p<m;p++){let d=f[p];if(d.onLoad)d.onLoad(u)}}).catch((u)=>{let f=Zn[t];if(f===void 0)throw this.manager.itemError(t),u;delete Zn[t];for(let p=0,m=f.length;p<m;p++){let d=f[p];if(d.onError)d.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Lc extends xi{constructor(t){super(t)}load(t,n,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=fi.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(n)n(l);a.manager.itemEnd(t)},0),l;let c=Ds("img");function h(){if(f(),fi.add(t,this),n)n(this);a.manager.itemEnd(t)}function u(p){if(f(),o)o(p);a.manager.itemError(t),a.manager.itemEnd(t)}function f(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),c.src=t,c}}class ha extends xi{constructor(t){super(t)}load(t,n,s,o){let a=new kt,l=new Lc(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){if(a.image=c,a.needsUpdate=!0,n!==void 0)n(a)},s,o),a}}class Ws extends Rt{constructor(t,n=1){super();this.isLight=!0,this.type="Light",this.color=new Te(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);if(n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0)n.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)n.object.distance=this.distance;if(this.angle!==void 0)n.object.angle=this.angle;if(this.decay!==void 0)n.object.decay=this.decay;if(this.penumbra!==void 0)n.object.penumbra=this.penumbra;if(this.shadow!==void 0)n.object.shadow=this.shadow.toJSON();if(this.target!==void 0)n.object.target=this.target.uuid;return n}}class ua extends Ws{constructor(t,n,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}var Fo=new qe,Ul=new I,Nl=new I;class Jr{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,s=this.matrix;Ul.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ul),Nl.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Nl),n.updateMatrixWorld(),Fo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Oc extends Jr{constructor(){super(new Jt(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let n=this.camera,s=hs*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||n.far;if(s!==n.fov||o!==n.aspect||a!==n.far)n.fov=s,n.aspect=o,n.far=a,n.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class fa extends Ws{constructor(t,n,s=0,o=Math.PI/3,a=0,l=2){super(t,n);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new Oc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Dl=new qe,Cs=new I,Lo=new I;class Uc extends Jr{constructor(){super(new Jt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,n=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();Cs.setFromMatrixPosition(t.matrixWorld),s.position.copy(Cs),Lo.copy(s.position),Lo.add(this._cubeDirections[n]),s.up.copy(this._cubeUps[n]),s.lookAt(Lo),s.updateMatrixWorld(),o.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Dl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl)}}class Xs extends Ws{constructor(t,n,s=0,o=2){super(t,n);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Nc extends Jr{constructor(){super(new Gs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class qs extends Ws{constructor(t,n){super(t,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Di{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let n="";for(let s=0,o=t.length;s<o;s++)n+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(n))}catch(s){return n}}static extractUrlBase(t){let n=t.lastIndexOf("/");if(n===-1)return"./";return t.slice(0,n+1)}static resolveURL(t,n){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(n)&&/^\//.test(t))n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return n+t}}class da extends xi{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,n,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=fi.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((u)=>{if(n)n(u);a.manager.itemEnd(t)}).catch((u)=>{if(o)o(u)});return}return setTimeout(function(){if(n)n(l);a.manager.itemEnd(t)},0),l}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(u){if(fi.add(t,u),n)n(u);return a.manager.itemEnd(t),u}).catch(function(u){if(o)o(u);fi.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});fi.add(t,h),a.manager.itemStart(t)}}var pa="\\[\\]\\.:\\/",m0=new RegExp("["+pa+"]","g"),ma="[^"+pa+"]",g0="[^"+pa.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",ma),x0=/(WCOD+)?/.source.replace("WCOD",g0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ma),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ma),b0=new RegExp("^"+_0+x0+y0+v0+"$"),M0=["material","materials","bones","map"];class Dc{constructor(t,n,s){let o=s||vt.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,o)}getValue(t,n){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,n)}setValue(t,n){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].unbind()}}class vt{constructor(t,n,s){this.path=n,this.parsedPath=s||vt.parseTrackName(n),this.node=vt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,s){if(!(t&&t.isAnimationObjectGroup))return new vt(t,n,s);else return new vt.Composite(t,n,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(t){let n=b0.exec(t);if(n===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(M0.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(n);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===n||c.uuid===n)return c;let h=s(c.children);if(h)return h}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[n++]=s[o]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=n;if(!t)t=vt.findNode(this.rootNode,n.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=n.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[o];if(l===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=Dc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var og=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function ga(t,n){if(n===ql)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(n===Hs||n===Or){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(n===Hs)for(let c=1;c<=o;c++)a.push(s.getX(0)),a.push(s.getX(c)),a.push(s.getX(c+1));else for(let c=0;c<o;c++)if(c%2===0)a.push(s.getX(c)),a.push(s.getX(c+1)),a.push(s.getX(c+2));else a.push(s.getX(c+2)),a.push(s.getX(c+1)),a.push(s.getX(c));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),t}class Ma extends xi{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Wc(n)}),this.register(function(n){return new Xc(n)}),this.register(function(n){return new th(n)}),this.register(function(n){return new nh(n)}),this.register(function(n){return new ih(n)}),this.register(function(n){return new Jc(n)}),this.register(function(n){return new Zc(n)}),this.register(function(n){return new Yc(n)}),this.register(function(n){return new Kc(n)}),this.register(function(n){return new Vc(n)}),this.register(function(n){return new Qc(n)}),this.register(function(n){return new qc(n)}),this.register(function(n){return new eh(n)}),this.register(function(n){return new jc(n)}),this.register(function(n){return new $c(n)}),this.register(function(n){return new sh(n)}),this.register(function(n){return new rh(n)})}load(t,n,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let u=Di.extractUrlBase(t);l=Di.resolveURL(u,this.path)}else l=Di.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(o)o(u);else console.error(u);a.manager.itemError(t),a.manager.itemEnd(t)},h=new qr(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{a.parse(u,l,function(f){n(f),a.manager.itemEnd(t)},c)}catch(f){c(f)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,n,s,o){let a,l={},c={},h=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===oh){try{l[rt.KHR_BINARY_GLTF]=new ah(t)}catch(p){if(o)o(p);return}a=JSON.parse(l[rt.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new fh(a,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let p=this.pluginCallbacks[f](u);if(!p.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[p.name]=p,l[p.name]=!0}if(a.extensionsUsed)for(let f=0;f<a.extensionsUsed.length;++f){let p=a.extensionsUsed[f],m=a.extensionsRequired||[];switch(p){case rt.KHR_MATERIALS_UNLIT:l[p]=new kc;break;case rt.KHR_DRACO_MESH_COMPRESSION:l[p]=new lh(a,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:l[p]=new ch;break;case rt.KHR_MESH_QUANTIZATION:l[p]=new hh;break;default:if(m.indexOf(p)>=0&&c[p]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}u.setExtensions(l),u.setPlugins(c),u.parse(s,o)}parseAsync(t,n){let s=this;return new Promise(function(o,a){s.parse(t,n,o,a)})}}function A0(){let t={};return{get:function(n){return t[n]},add:function(n,s){t[n]=s},remove:function(n){delete t[n]},removeAll:function(){t={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class $c{constructor(t){this.parser=t,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,n=this.parser.json.nodes||[];for(let s=0,o=n.length;s<o;s++){let a=n[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let n=this.parser,s="light:"+t,o=n.cache.get(s);if(o)return o;let a=n.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],u,f=new Te(16777215);if(h.color!==void 0)f.setRGB(h.color[0],h.color[1],h.color[2],Gn);let p=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new qs(f),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Xs(f),u.distance=p;break;case"spot":u=new fa(f),u.distance=p,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,ei(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=n.createUniqueName(h.name||"light_"+t),o=Promise.resolve(u),n.cache.add(s,o),o}getDependency(t,n){if(t!=="light")return;return this._loadLight(n)}createNodeAttachment(t){let n=this,s=this.parser,a=s.json.nodes[t],c=(a.extensions&&a.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(n.cache,c,h)})}}class kc{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return un}extendParams(t,n,s){let o=[];t.color=new Te(1,1,1),t.opacity=1;let a=n.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],Gn),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,Qn))}return Promise.all(o)}}class Vc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)n.emissiveIntensity=a;return Promise.resolve()}}class Wc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)n.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(n,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)n.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(n,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(n,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let c=l.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new ye(c,c)}}return Promise.all(a)}}class Xc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return n.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class qc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)n.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(n,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)n.iridescenceIOR=l.iridescenceIor;if(n.iridescenceThicknessRange===void 0)n.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(n,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class Jc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];n.sheenColor=new Te(0,0,0),n.sheenRoughness=0,n.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let c=l.sheenColorFactor;n.sheenColor.setRGB(c[0],c[1],c[2],Gn)}if(l.sheenRoughnessFactor!==void 0)n.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(n,"sheenColorMap",l.sheenColorTexture,Qn));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(n,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class Zc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)n.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(n,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class Yc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(n,"thicknessMap",l.thicknessTexture));n.attenuationDistance=l.attenuationDistance||1/0;let c=l.attenuationColor||[1,1,1];return n.attenuationColor=new Te().setRGB(c[0],c[1],c[2],Gn),Promise.all(a)}}class Kc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return n.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Qc{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(n,"specularIntensityMap",l.specularTexture));let c=l.specularColorFactor||[1,1,1];if(n.specularColor=new Te().setRGB(c[0],c[1],c[2],Gn),l.specularColorTexture!==void 0)a.push(s.assignTexture(n,"specularColorMap",l.specularColorTexture,Qn));return Promise.all(a)}}class jc{constructor(t){this.parser=t,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(n.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(n,"bumpMap",l.bumpTexture));return Promise.all(a)}}class eh{constructor(t){this.parser=t,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return En}extendMaterialParams(t,n){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)n.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)n.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(n,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class th{constructor(t){this.parser=t,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(t){let n=this.parser,s=n.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=n.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return n.loadTextureImage(t,a.source,l)}}class nh{constructor(t){this.parser=t,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let n=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[n])return null;let l=a.extensions[n],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class ih{constructor(t){this.parser=t,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let n=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[n])return null;let l=a.extensions[n],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class sh{constructor(t){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let n=this.parser.json,s=n.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(c){let h=o.byteOffset||0,u=o.byteLength||0,{count:f,byteStride:p}=o,m=new Uint8Array(c,h,u);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(f,p,m,o.mode,o.filter).then(function(d){return d.buffer});else return l.ready.then(function(){let d=new ArrayBuffer(f*p);return l.decodeGltfBuffer(new Uint8Array(d),f,p,m,o.mode,o.filter),d})})}else return null}}class rh{constructor(t){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let n=this.parser.json,s=n.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=n.meshes[s.mesh];for(let u of o.primitives)if(u.mode!==Tn.TRIANGLES&&u.mode!==Tn.TRIANGLE_STRIP&&u.mode!==Tn.TRIANGLE_FAN&&u.mode!==void 0)return null;let l=s.extensions[this.name].attributes,c=[],h={};for(let u in l)c.push(this.parser.getDependency("accessor",l[u]).then((f)=>(h[u]=f,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let f=u.pop(),p=f.isGroup?f.children:[f],m=u[0].count,d=[];for(let x of p){let v=new qe,y=new I,g=new cn,_=new I(1,1,1),S=new $n(x.geometry,x.material,m);for(let b=0;b<m;b++){if(h.TRANSLATION)y.fromBufferAttribute(h.TRANSLATION,b);if(h.ROTATION)g.fromBufferAttribute(h.ROTATION,b);if(h.SCALE)_.fromBufferAttribute(h.SCALE,b);S.setMatrixAt(b,v.compose(y,g,_))}for(let b in h)if(b==="_COLOR_0"){let T=h[b];S.instanceColor=new fs(T.array,T.itemSize,T.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE")x.geometry.setAttribute(b,h[b]);Rt.prototype.copy.call(S,x),this.parser.assignFinalMaterial(S),d.push(S)}if(f.isGroup)return f.clear(),f.add(...d),f;return d[0]})}}var oh="glTF",Js=12,Bc={JSON:1313821514,BIN:5130562};class ah{constructor(t){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let n=new DataView(t,0,Js),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==oh)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-Js,a=new DataView(t,Js),l=0;while(l<o){let c=a.getUint32(l,!0);l+=4;let h=a.getUint32(l,!0);if(l+=4,h===Bc.JSON){let u=new Uint8Array(t,Js+l,c);this.content=s.decode(u)}else if(h===Bc.BIN){let u=Js+l;this.body=t.slice(u,u+c)}l+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class lh{constructor(t,n){if(!n)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,c={},h={},u={};for(let f in l){let p=va[f]||f.toLowerCase();c[p]=l[f]}for(let f in t.attributes){let p=va[f]||f.toLowerCase();if(l[f]!==void 0){let m=s.accessors[t.attributes[f]],d=ms[m.componentType];u[p]=d.name,h[p]=m.normalized===!0}}return n.getDependency("bufferView",a).then(function(f){return new Promise(function(p,m){o.decodeDracoFile(f,function(d){for(let x in d.attributes){let v=d.attributes[x],y=h[x];if(y!==void 0)v.normalized=y}p(d)},c,u,Gn,m)})})}}class ch{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){if((n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return t;if(t=t.clone(),n.texCoord!==void 0)t.channel=n.texCoord;if(n.offset!==void 0)t.offset.fromArray(n.offset);if(n.rotation!==void 0)t.rotation=n.rotation;if(n.scale!==void 0)t.repeat.fromArray(n.scale);return t.needsUpdate=!0,t}}class hh{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class Sa extends Oi{constructor(t,n,s,o){super(t,n,s,o)}copySampleValue_(t){let n=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)n[l]=s[a+l];return n}interpolate_(t,n,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,f=o-n,p=(s-n)/f,m=p*p,d=m*p,x=t*u,v=x-u,y=-2*d+3*m,g=d-m,_=1-y,S=g-m+p;for(let b=0;b!==c;b++){let T=l[v+b+c],O=l[v+b+h]*f,R=l[x+b+c],P=l[x+b]*f;a[b]=_*T+S*O+y*R+g*P}return a}}var E0=new cn;class uh extends Sa{interpolate_(t,n,s,o){let a=super.interpolate_(t,n,s,o);return E0.fromArray(a).normalize().toArray(a),a}}var Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hc={9728:Do,9729:Lr,9984:kl,9985:Wl,9986:Vl,9987:Bo},zc={33071:Gl,33648:$l,10497:ds},_a={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},va={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},T0={CUBICSPLINE:void 0,LINEAR:Ho,STEP:Xl},xa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function w0(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new st({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hl});return t.DefaultMaterial}function Bi(t,n,s){for(let o in s.extensions)if(t[o]===void 0)n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[o]=s.extensions[o]}function ei(t,n){if(n.extras!==void 0)if(typeof n.extras==="object")Object.assign(t.userData,n.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras)}function R0(t,n,s){let o=!1,a=!1,l=!1;for(let f=0,p=n.length;f<p;f++){let m=n[f];if(m.POSITION!==void 0)o=!0;if(m.NORMAL!==void 0)a=!0;if(m.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let c=[],h=[],u=[];for(let f=0,p=n.length;f<p;f++){let m=n[f];if(o){let d=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;c.push(d)}if(a){let d=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(d)}if(l){let d=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(d)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(f){let p=f[0],m=f[1],d=f[2];if(o)t.morphAttributes.position=p;if(a)t.morphAttributes.normal=m;if(l)t.morphAttributes.color=d;return t.morphTargetsRelative=!0,t})}function C0(t,n){if(t.updateMorphTargets(),n.weights!==void 0)for(let s=0,o=n.weights.length;s<o;s++)t.morphTargetInfluences[s]=n.weights[s];if(n.extras&&Array.isArray(n.extras.targetNames)){let s=n.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I0(t){let n,s=t.extensions&&t.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(s)n="draco:"+s.bufferView+":"+s.indices+":"+ya(s.attributes);else n=t.indices+":"+ya(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)n+=":"+ya(t.targets[o]);return n}function ya(t){let n="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)n+=s[o]+":"+t[s[o]]+";";return n}function ba(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function P0(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var F0=new qe;class fh{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new A0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);o=s&&h?parseInt(h[1],10):-1,a=c.indexOf("Firefox")>-1,l=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new ha(this.options.manager);else this.textureLoader=new da(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let c={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return Bi(a,c,o),ei(c,o),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(n)}_markDefs(){let t=this.json.nodes||[],n=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=n.length;o<a;o++){let l=n[o].joints;for(let c=0,h=l.length;c<h;c++)t[l[c]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,n){if(n===void 0)return;if(t.refs[n]===void 0)t.refs[n]=t.uses[n]=0;t.refs[n]++}_getNodeRef(t,n,s){if(t.refs[n]<=1)return s;let o=s.clone(),a=(l,c)=>{let h=this.associations.get(l);if(h!=null)this.associations.set(c,h);for(let[u,f]of l.children.entries())a(f,c.children[u])};return a(s,o),o.name+="_instance_"+t.uses[n]++,o}_invokeOne(t){let n=Object.values(this.plugins);n.push(this);for(let s=0;s<n.length;s++){let o=t(n[s]);if(o)return o}return null}_invokeAll(t){let n=Object.values(this.plugins);n.unshift(this);let s=[];for(let o=0;o<n.length;o++){let a=t(n[o]);if(a)s.push(a)}return s}getDependency(t,n){let s=t+":"+n,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(n);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(n)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(n)});break;case"accessor":o=this.loadAccessor(n);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(n)});break;case"buffer":o=this.loadBuffer(n);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(n)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(n)});break;case"skin":o=this.loadSkin(n);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(n)});break;case"camera":o=this.loadCamera(n);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,n)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let n=this.cache.get(t);if(!n){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,n)}return n}loadBuffer(t){let n=this.json.buffers[t],s=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(Di.resolveURL(n.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){let n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(s){let o=n.byteLength||0,a=n.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let n=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=_a[o.type],c=ms[o.componentType],h=o.normalized===!0,u=new c(o.count*l);return Promise.resolve(new Pt(u,l,h))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let c=l[0],h=_a[o.type],u=ms[o.componentType],f=u.BYTES_PER_ELEMENT,p=f*h,m=o.byteOffset||0,d=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,x=o.normalized===!0,v,y;if(d&&d!==p){let g=Math.floor(m/d),_="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+g+":"+o.count,S=n.cache.get(_);if(!S)v=new u(c,g*d,o.count*d/f),S=new $s(v,d/f),n.cache.add(_,S);y=new Ii(S,h,m%d/f,x)}else{if(c===null)v=new u(o.count*h);else v=new u(c,m,o.count*h);y=new Pt(v,h,x)}if(o.sparse!==void 0){let g=_a.SCALAR,_=ms[o.sparse.indices.componentType],S=o.sparse.indices.byteOffset||0,b=o.sparse.values.byteOffset||0,T=new _(l[1],S,o.sparse.count*g),O=new u(l[2],b,o.sparse.count*h);if(c!==null)y=new Pt(y.array.slice(),y.itemSize,y.normalized);y.normalized=!1;for(let R=0,P=T.length;R<P;R++){let G=T[R];if(y.setX(G,O[R*h]),h>=2)y.setY(G,O[R*h+1]);if(h>=3)y.setZ(G,O[R*h+2]);if(h>=4)y.setW(G,O[R*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=x}return y})}loadTexture(t){let n=this.json,s=this.options,a=n.textures[t].source,l=n.images[a],c=this.textureLoader;if(l.uri){let h=s.manager.getHandler(l.uri);if(h!==null)c=h}return this.loadTextureImage(t,a,c)}loadTextureImage(t,n,s){let o=this,a=this.json,l=a.textures[t],c=a.images[n],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(n,s).then(function(f){if(f.flipY=!1,f.name=l.name||c.name||"",f.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)f.name=c.uri;let m=(a.samplers||{})[l.sampler]||{};return f.magFilter=Hc[m.magFilter]||Lr,f.minFilter=Hc[m.minFilter]||Bo,f.wrapS=zc[m.wrapS]||ds,f.wrapT=zc[m.wrapT]||ds,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Do&&f.minFilter!==Lr,o.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,n){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((p)=>p.clone());let l=o.images[t],c=self.URL||self.webkitURL,h=l.uri||"",u=!1;if(l.bufferView!==void 0)h=s.getDependency("bufferView",l.bufferView).then(function(p){u=!0;let m=new Blob([p],{type:l.mimeType});return h=c.createObjectURL(m),h});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(h).then(function(p){return new Promise(function(m,d){let x=m;if(n.isImageBitmapLoader===!0)x=function(v){let y=new kt(v);y.needsUpdate=!0,m(y)};n.load(Di.resolveURL(p,a.path),x,void 0,d)})}).then(function(p){if(u===!0)c.revokeObjectURL(h);return ei(p,l),p.userData.mimeType=l.mimeType||P0(l.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),p});return this.sourceCache[t]=f,f}assignTexture(t,n,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[rt.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=a.associations.get(l);l=a.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}if(o!==void 0)l.colorSpace=o;return t[n]=l,l})}assignFinalMaterial(t){let{geometry:n,material:s}=t,o=n.attributes.tangent===void 0,a=n.attributes.color!==void 0,l=n.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Fi,xn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new $r,xn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(o||a||l){let c="ClonedMaterial:"+s.uuid+":";if(o)c+="derivative-tangents:";if(a)c+="vertex-colors:";if(l)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),a)h.vertexColors=!0;if(l)h.flatShading=!0;if(o){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return st}loadMaterial(t){let n=this,s=this.json,o=this.extensions,a=s.materials[t],l,c={},h=a.extensions||{},u=[];if(h[rt.KHR_MATERIALS_UNLIT]){let p=o[rt.KHR_MATERIALS_UNLIT];l=p.getMaterialType(),u.push(p.extendParams(c,a,n))}else{let p=a.pbrMetallicRoughness||{};if(c.color=new Te(1,1,1),c.opacity=1,Array.isArray(p.baseColorFactor)){let m=p.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],Gn),c.opacity=m[3]}if(p.baseColorTexture!==void 0)u.push(n.assignTexture(c,"map",p.baseColorTexture,Qn));if(c.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,c.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0)u.push(n.assignTexture(c,"metalnessMap",p.metallicRoughnessTexture)),u.push(n.assignTexture(c,"roughnessMap",p.metallicRoughnessTexture));l=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(a.doubleSided===!0)c.side=Bs;let f=a.alphaMode||xa.OPAQUE;if(f===xa.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,f===xa.MASK)c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==un){if(u.push(n.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new ye(1,1),a.normalTexture.scale!==void 0){let p=a.normalTexture.scale;c.normalScale.set(p,p)}}if(a.occlusionTexture!==void 0&&l!==un){if(u.push(n.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)c.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==un){let p=a.emissiveFactor;c.emissive=new Te().setRGB(p[0],p[1],p[2],Gn)}if(a.emissiveTexture!==void 0&&l!==un)u.push(n.assignTexture(c,"emissiveMap",a.emissiveTexture,Qn));return Promise.all(u).then(function(){let p=new l(c);if(a.name)p.name=a.name;if(ei(p,a),n.associations.set(p,{materials:t}),a.extensions)Bi(o,p,a);return p})}createUniqueName(t){let n=vt.sanitizeNodeName(t||"");if(n in this.nodeNamesUsed)return n+"_"+ ++this.nodeNamesUsed[n];else return this.nodeNamesUsed[n]=0,n}loadGeometries(t){let n=this,s=this.extensions,o=this.primitiveCache;function a(c){return s[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,n).then(function(h){return Gc(h,c,n)})}let l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],f=I0(u),p=o[f];if(p)l.push(p.promise);else{let m;if(u.extensions&&u.extensions[rt.KHR_DRACO_MESH_COMPRESSION])m=a(u);else m=Gc(new Nt,u,n);o[f]={primitive:u,promise:m},l.push(m)}}return Promise.all(l)}loadMesh(t){let n=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,c=[];for(let h=0,u=l.length;h<u;h++){let f=l[h].material===void 0?w0(this.cache):this.getDependency("material",l[h].material);c.push(f)}return c.push(n.loadGeometries(l)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),f=h[h.length-1],p=[];for(let d=0,x=f.length;d<x;d++){let v=f[d],y=l[d],g,_=u[d];if(y.mode===Tn.TRIANGLES||y.mode===Tn.TRIANGLE_STRIP||y.mode===Tn.TRIANGLE_FAN||y.mode===void 0){if(g=a.isSkinnedMesh===!0?new Qo(v,_):new Ie(v,_),g.isSkinnedMesh===!0)g.normalizeSkinWeights();if(y.mode===Tn.TRIANGLE_STRIP)g.geometry=ga(g.geometry,Or);else if(y.mode===Tn.TRIANGLE_FAN)g.geometry=ga(g.geometry,Hs)}else if(y.mode===Tn.LINES)g=new ea(v,_);else if(y.mode===Tn.LINE_STRIP)g=new ks(v,_);else if(y.mode===Tn.LINE_LOOP)g=new ta(v,_);else if(y.mode===Tn.POINTS)g=new Li(v,_);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);if(Object.keys(g.geometry.morphAttributes).length>0)C0(g,a);if(g.name=n.createUniqueName(a.name||"mesh_"+t),ei(g,a),y.extensions)Bi(o,g,y);n.assignFinalMaterial(g),p.push(g)}for(let d=0,x=p.length;d<x;d++)n.associations.set(p[d],{meshes:t,primitives:d});if(p.length===1){if(a.extensions)Bi(o,p[0],a);return p[0]}let m=new Ot;if(a.extensions)Bi(o,m,a);n.associations.set(m,{meshes:t});for(let d=0,x=p.length;d<x;d++)m.add(p[d]);return m})}loadCamera(t){let n,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")n=new Jt(Jl.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")n=new Gs(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)n.name=this.createUniqueName(s.name);return ei(n,s),Promise.resolve(n)}loadSkin(t){let n=this.json.skins[t],s=[];for(let o=0,a=n.joints.length;o<a;o++)s.push(this._loadNodeShallow(n.joints[o]));if(n.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",n.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,c=[],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];if(p){c.push(p);let m=new qe;if(a!==null)m.fromArray(a.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[u])}return new Gr(c,h)})}loadAnimation(t){let n=this.json,s=this,o=n.animations[t],a=o.name?o.name:"animation_"+t,l=[],c=[],h=[],u=[],f=[];for(let p=0,m=o.channels.length;p<m;p++){let d=o.channels[p],x=o.samplers[d.sampler],v=d.target,y=v.node,g=o.parameters!==void 0?o.parameters[x.input]:x.input,_=o.parameters!==void 0?o.parameters[x.output]:x.output;if(v.node===void 0)continue;l.push(this.getDependency("node",y)),c.push(this.getDependency("accessor",g)),h.push(this.getDependency("accessor",_)),u.push(x),f.push(v)}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(f)]).then(function(p){let m=p[0],d=p[1],x=p[2],v=p[3],y=p[4],g=[];for(let _=0,S=m.length;_<S;_++){let b=m[_],T=d[_],O=x[_],R=v[_],P=y[_];if(b===void 0)continue;if(b.updateMatrix)b.updateMatrix();let G=s._createAnimationTracks(b,T,O,R,P);if(G)for(let E=0;E<G.length;E++)g.push(G[E])}return new ca(a,void 0,g)})}createNodeMesh(t){let n=this.json,s=this,o=n.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=o.weights.length;h<u;h++)c.morphTargetInfluences[h]=o.weights[h]});return l})}loadNode(t){let n=this.json,s=this,o=n.nodes[t],a=s._loadNodeShallow(t),l=[],c=o.children||[];for(let u=0,f=c.length;u<f;u++)l.push(s.getDependency("node",c[u]));let h=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),h]).then(function(u){let f=u[0],p=u[1],m=u[2];if(m!==null)f.traverse(function(d){if(!d.isSkinnedMesh)return;d.bind(m,F0)});for(let d=0,x=p.length;d<x;d++)f.add(p[d]);return f})}_loadNodeShallow(t){let n=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=n.nodes[t],l=a.name?o.createUniqueName(a.name):"",c=[],h=o._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(a.camera!==void 0)c.push(o.getDependency("camera",a.camera).then(function(u){return o._getNodeRef(o.cameraCache,a.camera,u)}));return o._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let f;if(a.isBone===!0)f=new zr;else if(u.length>1)f=new Ot;else if(u.length===1)f=u[0];else f=new Rt;if(f!==u[0])for(let p=0,m=u.length;p<m;p++)f.add(u[p]);if(a.name)f.userData.name=a.name,f.name=l;if(ei(f,a),a.extensions)Bi(s,f,a);if(a.matrix!==void 0){let p=new qe;p.fromArray(a.matrix),f.applyMatrix4(p)}else{if(a.translation!==void 0)f.position.fromArray(a.translation);if(a.rotation!==void 0)f.quaternion.fromArray(a.rotation);if(a.scale!==void 0)f.scale.fromArray(a.scale)}if(!o.associations.has(f))o.associations.set(f,{});return o.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let n=this.extensions,s=this.json.scenes[t],o=this,a=new Ot;if(s.name)a.name=o.createUniqueName(s.name);if(ei(a,s),s.extensions)Bi(n,a,s);let l=s.nodes||[],c=[];for(let h=0,u=l.length;h<u;h++)c.push(o.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let f=0,p=h.length;f<p;f++)a.add(h[f]);let u=(f)=>{let p=new Map;for(let[m,d]of o.associations)if(m instanceof xn||m instanceof kt)p.set(m,d);return f.traverse((m)=>{let d=o.associations.get(m);if(d!=null)p.set(m,d)}),p};return o.associations=u(a),a})}_createAnimationTracks(t,n,s,o,a){let l=[],c=t.name?t.name:t.uuid,h=[];if(yi[a.path]===yi.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(yi[a.path]){case yi.weights:u=pi;break;case yi.rotation:u=_i;break;case yi.position:case yi.scale:u=mi;break;default:switch(s.itemSize){case 1:u=pi;break;case 2:case 3:default:u=mi;break}break}let f=o.interpolation!==void 0?T0[o.interpolation]:Ho,p=this._getArrayFromAccessor(s);for(let m=0,d=h.length;m<d;m++){let x=new u(h[m]+"."+yi[a.path],n.array,p,f);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);l.push(x)}return l}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){let s=ba(n.constructor),o=new Float32Array(n.length);for(let a=0,l=n.length;a<l;a++)o[a]=n[a]*s;n=o}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof _i?uh:Sa)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function L0(t,n,s){let o=n.attributes,a=new hn;if(o.POSITION!==void 0){let h=s.json.accessors[o.POSITION],{min:u,max:f}=h;if(u!==void 0&&f!==void 0){if(a.set(new I(u[0],u[1],u[2]),new I(f[0],f[1],f[2])),h.normalized){let p=ba(ms[h.componentType]);a.min.multiplyScalar(p),a.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=n.targets;if(l!==void 0){let h=new I,u=new I;for(let f=0,p=l.length;f<p;f++){let m=l[f];if(m.POSITION!==void 0){let d=s.json.accessors[m.POSITION],{min:x,max:v}=d;if(x!==void 0&&v!==void 0){if(u.setX(Math.max(Math.abs(x[0]),Math.abs(v[0]))),u.setY(Math.max(Math.abs(x[1]),Math.abs(v[1]))),u.setZ(Math.max(Math.abs(x[2]),Math.abs(v[2]))),d.normalized){let y=ba(ms[d.componentType]);u.multiplyScalar(y)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(h)}t.boundingBox=a;let c=new An;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=c}function Gc(t,n,s){let o=n.attributes,a=[];function l(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in o){let h=va[c]||c.toLowerCase();if(h in t.attributes)continue;a.push(l(o[c],h))}if(n.indices!==void 0&&!t.index){let c=s.getDependency("accessor",n.indices).then(function(h){t.setIndex(h)});a.push(c)}if(lt.workingColorSpace!==Gn&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`);return ei(t,n),L0(t,n,s),Promise.all(a).then(function(){return n.targets!==void 0?R0(t,n.targets,s):t})}var dh="./race-car-an5m43qk.glb";var ph="./cone-nkg3wyn5.glb";var mh="./tyre-ew7dp6ps.glb";var gh="./tree-pine-wa3pra95.glb";var _h="./tree-oak-xbv3vqn3.glb";var xh="./tree-default-1vzz41mn.glb";var yh="./bush-afs7wg3t.glb";var vh="./rock-cpebq1wq.glb";var bh="./grandstand-1s27wtcv.glb";var Mh="./barrier-red-sagyc5bd.glb";var Sh="./barrier-white-z7a6s81z.glb";var Ah="./fence-d380zts6.glb";var Eh="./pits-garage-t294efb0.glb";var Th="./pits-office-2fta83mb.glb";var wh="./light-post-124gww23.glb";var Rh="./overhead-lights-z3xh1zwn.glb";var Ch="./flag-checkers-7m5zfpt7.glb";var K0=(t)=>new URL(t,import.meta.url).href,Ih={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"};function Zr(t,n,s,o=!1){let a=new Ot,l=new Ot;a.add(l);let c=(Z,ee=0.45)=>new st({color:new Te(Z),roughness:ee,metalness:0.18,transparent:o,opacity:o?0.35:1,depthWrite:!o}),h=c("#17171d",0.72),u=c("#0b0b0d",0.95),f=c(t,0.32),p=c(n,0.4),m=c(s,0.5),d=(Z,ee,Y,ne,q,ue,fe,De=l)=>{let Ve=new Ie(new Ft(Z,ee,Y),fe);return Ve.position.set(ne,q,ue),Ve.castShadow=!o,De.add(Ve),Ve};d(4.7,0.1,1.62,-0.3,0.13,0,h),d(0.7,0.28,1.3,-2.55,0.28,0,h),d(2.6,0.44,0.56,-1.15,0.52,0,f),d(1.8,0.34,0.15,-1.55,0.86,0,p),d(0.55,0.3,0.42,-0.35,0.92,0,h),d(1.6,0.4,0.52,0.5,0.42,-0.56,f),d(1.6,0.4,0.52,0.5,0.42,0.56,f),d(0.5,0.22,0.06,0.95,0.55,-0.84,h),d(0.5,0.22,0.06,0.95,0.55,0.84,h),d(1.15,0.36,0.64,0.42,0.54,0,h);let x=new Ie(new Xr(0.22,18,14),p);x.position.set(0.38,0.82,0),x.castShadow=!o,l.add(x),d(0.3,0.1,0.34,0.52,0.84,0,h);let v=new Ie(new jn(0.52,0.055,10,24,Math.PI*1.25),h);v.position.set(0.42,0.86,0),v.rotation.set(Math.PI/2,0,Math.PI*0.87),v.castShadow=!o,l.add(v);let y=d(0.5,0.07,0.07,0.82,0.78,0,h);y.rotation.z=-0.35;let g=new Ie(new jn(0.17,0.028,8,20),h);g.position.set(0.78,0.72,0),g.rotation.y=Math.PI/2,l.add(g),d(0.06,0.06,0.3,0.78,0.72,0,p),d(0.08,0.09,0.2,0.86,0.78,-0.52,f),d(0.08,0.09,0.2,0.86,0.78,0.52,f);let _=d(1.95,0.2,0.3,1.78,0.36,0,f);_.rotation.z=-0.06,d(1.7,0.05,0.12,1.85,0.47,0,p),d(0.48,0.07,2.02,2.64,0.13,0,m),d(0.16,0.1,2.02,2.46,0.21,0,p),d(0.4,0.24,0.05,2.6,0.24,-1,m),d(0.4,0.24,0.05,2.6,0.24,1,m),d(0.52,0.08,1.06,-2.64,1,0,m);let S=d(0.34,0.06,1.06,-2.78,1.1,0,p);d(0.14,0.55,0.08,-2.52,0.68,0,h),d(0.55,0.42,0.05,-2.72,0.92,-0.54,m),d(0.55,0.42,0.05,-2.72,0.92,0.54,m);let b=new st({color:"#550000",emissive:new Te("#ff0000"),emissiveIntensity:0});d(0.08,0.22,0.12,-2.92,0.55,0,b);let T=new fn(0.36,0.36,0.44,22),O=new fn(0.2,0.2,0.46,14),R=new jn(0.3,0.028,8,22),P=new fn(0.15,0.15,0.47,14),G=[],E=[],w=[],F=[],W=[[1.72,-0.84,!0],[1.72,0.84,!0],[-1.95,-0.86,!1],[-1.95,0.86,!1]];for(let[Z,ee,Y]of W){let ne=new Ot;ne.position.set(Z,0.36,ee);let q=new Ie(T,u);q.rotation.x=Math.PI/2,q.castShadow=!o,ne.add(q),E.push(q);let ue=new Ie(O,c("#3a3a44",0.35));ue.rotation.x=Math.PI/2,ne.add(ue);let fe=new st({color:"#ffd12e",roughness:0.6,transparent:o,opacity:o?0.35:1}),De=new Ie(R,fe);De.position.z=ee>0?0.23:-0.23,ne.add(De),F.push(fe);let Ve=new st({color:"#1a0500",emissive:new Te("#ff4400"),emissiveIntensity:0}),Q=new Ie(P,Ve);if(Q.rotation.x=Math.PI/2,ne.add(Q),w.push(Ve),l.add(ne),Y)G.push(ne)}let X={group:a,proc:l,glbWheels:[],glbSpin:0,colors:{body:t,stripe:n,wing:s,ghost:o},frontWheels:G,extraFront:[],extraSpin:[],allWheels:E,steering:g,drsFlap:S,brakeGlow:w,rainLight:b,compoundRings:F};if(Ks)Aa(X);else Kr.add(X);return X}var Ks=null,Kr=new Set;function Q0(t,n,s,o,a){let l=a.clone();if(l.metalness=0.12,l.roughness=0.5,o)l.transparent=!0,l.opacity=0.35,l.depthWrite=!1;let c={uBody:{value:new Te(t)},uStripe:{value:new Te(n)},uWing:{value:new Te(s)}};return l.onBeforeCompile=(h)=>{Object.assign(h.uniforms,c),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uBody; uniform vec3 uStripe; uniform vec3 uWing;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec3 c = diffuseColor.rgb;
          float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float mx = max(c.r, max(c.g, c.b));
          float mn = min(c.r, min(c.g, c.b));
          float sat = mx > 0.0 ? (mx - mn) / mx : 0.0;
          float accent = smoothstep(0.30, 0.60, sat);
          float carbon = 1.0 - smoothstep(0.002, 0.010, lum);
          vec3 paint = uBody * clamp(0.55 + lum * 2.2, 0.55, 1.15);
          paint = mix(paint, uStripe * clamp(0.75 + lum * 1.5, 0.75, 1.10), accent);
          paint = mix(paint, uWing * clamp(0.55 + lum * 6.0, 0.55, 1.0), carbon * (1.0 - accent));
          diffuseColor.rgb = paint;
        }`)},l.customProgramCacheKey=()=>"mint-livery",l}var j0=2.8,Ph=2.55,Fh=2.961;function Aa(t){if(!Ks||t.glbWheels.length>0)return;let{body:n,stripe:s,wing:o,ghost:a}=t.colors,l=Ks.clone(!0);l.traverse((y)=>{let g=y;if(!g.isMesh)return;g.castShadow=!a,g.frustumCulled=!1;let _=g.material;if(y.name==="body")g.material=Q0(n,s,o,a,_);else{let S=_.clone();if(S.metalness=0,S.roughness=0.85,a)S.transparent=!0,S.opacity=0.35,S.depthWrite=!1;g.material=S}});let c=[];l.traverse((y)=>{if(y.name.startsWith("wheel-"))c.push(y)});for(let y of c){let g=y.parent,_=y.userData.axle;if(!g||!_)continue;let S=new Ot;S.position.set(_[0],_[1],_[2]),S.scale.set(1,1,Ph/Fh),g.remove(y),y.position.sub(S.position),S.add(y),g.add(S),t.glbWheels.push({wrap:S,node:y,front:y.name.includes("front")})}l.scale.set(j0,Ph,Fh),l.rotation.y=Math.PI/2,t.group.add(l);let h=new Ot,u=(y,g=0.5)=>new st({color:new Te(y),roughness:g,metalness:0.15,transparent:a,opacity:a?0.35:1,depthWrite:!a});for(let y of t.glbWheels)y.node.visible=!1;let f=new st({color:new Te("#26262e"),roughness:0.55,metalness:0.05,transparent:a,opacity:a?0.35:1,depthWrite:!a}),p=new st({color:new Te("#9aa0ac"),roughness:0.3,metalness:0.75,transparent:a,opacity:a?0.35:1,depthWrite:!a}),m=u("#34343e",0.6);t.compoundRings=[],t.brakeGlow=[],t.extraFront=[],t.extraSpin=[];for(let[y,g]of[[1.58,-1],[1.58,1],[-2.03,-1],[-2.03,1]]){let _=Math.sign(g),S=y>0,b=S?0.35:0.365,T=S?0.46:0.55,O=new Ot;O.position.set(y,b,_*(1-T/2));let R=new Ot;O.add(R);let P=new Ie(new fn(b,b,T,36),f);P.rotation.x=Math.PI/2,P.castShadow=!a,R.add(P);for(let Y of[-0.3,0,0.3]){let ne=new Ie(new jn(b+0.001,0.009,6,36),u("#3a3a44",0.7));ne.position.z=Y*T,R.add(ne)}let G=new Ie(new jn(b-0.045,0.05,10,36),f);G.position.z=_*(T/2-0.02),R.add(G);let E=new Ie(new fn(0.195,0.195,T+0.012,24),p);E.rotation.x=Math.PI/2,R.add(E);for(let Y=0;Y<5;Y++){let ne=new Ie(new Ft(0.055,0.34,0.03),p);ne.position.z=_*(T/2+0.012),ne.rotation.z=Y/5*Math.PI*2,R.add(ne)}let w=new Ie(new fn(0.06,0.06,0.05,12),u(s,0.4));w.rotation.x=Math.PI/2,w.position.z=_*(T/2+0.02),R.add(w);let F=new st({color:"#ffd12e",roughness:0.6,transparent:a,opacity:a?0.35:1}),W=new Ie(new jn(0.265,0.02,8,36),F);W.position.z=_*(T/2+0.008),R.add(W),t.compoundRings.push(F);let X=new st({color:"#1a0500",emissive:new Te("#ff4400"),emissiveIntensity:0}),Z=new Ie(new fn(0.12,0.12,0.04,14),X);if(Z.rotation.x=Math.PI/2,Z.position.z=_*(T/2-0.03),O.add(Z),t.brakeGlow.push(X),h.add(O),t.extraSpin.push(R),S)t.extraFront.push(O);for(let[Y,ne]of[[0.17,0.22],[0.17,-0.22],[-0.15,0.22],[-0.15,-0.22]]){let q=new Ie(new Ft(0.06,0.06,0.62),m);q.position.set(y+ne*0.5,b+Y,_*0.4),q.rotation.y=_*ne*1.05,q.castShadow=!a,h.add(q)}let ee=new Ie(new Ft(0.045,0.045,0.66),m);ee.position.set(y+0.08,b+0.22,_*0.42),ee.rotation.set(0,_*0.18,_*0.5),h.add(ee)}if(!a){let y=document.createElement("canvas");y.width=128,y.height=64;let g=y.getContext("2d"),_=g.createRadialGradient(64,32,4,64,32,62);_.addColorStop(0,"rgba(0,0,0,0.55)"),_.addColorStop(0.7,"rgba(0,0,0,0.32)"),_.addColorStop(1,"rgba(0,0,0,0)"),g.fillStyle=_,g.save(),g.translate(64,32),g.scale(1,0.5),g.translate(-64,-32),g.fillRect(0,-32,128,128),g.restore();let S=new Vs(y),b=new Ie(new gi(6,2.5),new un({map:S,transparent:!0,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.set(-0.2,0.015,0),b.renderOrder=1,h.add(b)}let d=new st({color:"#550000",emissive:new Te("#ff0000"),emissiveIntensity:0}),x=new Ie(new Ft(0.06,0.2,0.12),d);x.position.set(-2.84,0.45,0),h.add(x),t.rainLight=d;let v=new Ie(new Ft(0.16,0.025,0.78),u(o,0.45));v.position.set(-2.72,0.95,0),v.castShadow=!a,h.add(v),t.drsFlap=v,t.group.add(h),t.proc.visible=!1}function Zs(t,n=1){let s=document.createElement("canvas");s.width=s.height=256;let o=s.getContext("2d");t(o,256);let a=new Vs(s);return a.wrapS=a.wrapT=ds,a.repeat.set(n,n),a.anisotropy=4,a.colorSpace=Qn,a}function Ys(t,n,s,o=0,a=0.08,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),f=[],p=0;for(let d=0;d<c;d++){let x=t[d],v=t[(d+1)%c],y=t[(d-1+c)%c],g=v[0]-y[0],_=v[1]-y[1],S=Math.hypot(g,_)||1;g/=S,_/=S;let b=-_,T=g,O=x[0]+b*o,R=x[1]+T*o,P=s+(l?l[d]??0:0);h.set([O+b*n,P,R+T*n],d*6),h.set([O-b*n,P,R-T*n],d*6+3),u.set([p*a,1],d*4),u.set([p*a,0],d*4+2),p+=Math.hypot(v[0]-x[0],v[1]-x[1]);let G=(d+1)%c;f.push(d*2,G*2,d*2+1,d*2+1,G*2,G*2+1)}let m=new Nt;return m.setAttribute("position",new Pt(h,3)),m.setAttribute("uv",new Pt(u,2)),m.setIndex(f),m.computeVertexNormals(),m}function Lh(t,n="#16161d",s="#f2f0ea"){let o=document.createElement("canvas");o.width=256,o.height=128;let a=o.getContext("2d");a.fillStyle=n,a.fillRect(0,0,256,128),a.strokeStyle=s,a.lineWidth=6,a.strokeRect(4,4,248,120),a.fillStyle=s,a.font="bold 64px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,128,68);let l=new Vs(o);l.colorSpace=Qn;let c=new Hr(new Br({map:l,transparent:!0}));return c.scale.set(5.2,2.6,1),c}function eg(t,n,s){let o=t.length,a=new Float32Array(o*4*3),l=[];for(let h=0;h<o;h++){let u=t[h],f=t[(h+1)%o],p=t[(h-1+o)%o],m=f[0]-p[0],d=f[1]-p[1],x=Math.hypot(m,d)||1;m/=x,d/=x;let v=-d,y=m,g=n[h]??0,_=s+Math.min(26,g*1.1);a.set([u[0]+v*s,g-0.04,u[1]+y*s],h*12),a.set([u[0]+v*_,-0.12,u[1]+y*_],h*12+3),a.set([u[0]-v*s,g-0.04,u[1]-y*s],h*12+6),a.set([u[0]-v*_,-0.12,u[1]-y*_],h*12+9);let S=(h+1)%o;l.push(h*4,S*4,h*4+1,h*4+1,S*4,S*4+1),l.push(h*4+2,h*4+3,S*4+2,h*4+3,S*4+3,S*4+2)}let c=new Nt;return c.setAttribute("position",new Pt(a,3)),c.setIndex(l),c.computeVertexNormals(),c}var tg=["#2fbf71","#ffd12e","#e10600"];function Oh(t,n,s,o,a,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),f=[],p=new Te;for(let d=0;d<c;d++){let x=t[d],v=t[(d+1)%c],y=t[(d-1+c)%c],g=v[0]-y[0],_=v[1]-y[1],S=Math.hypot(g,_)||1;g/=S,_/=S;let b=-_,T=g,O=n[d]??0,R=x[0]+b*O,P=x[1]+T*O,G=(o[d]??0)+0.1,E=s[d]??0,w=l&&E===0?0:a;h.set([R+b*w,G,P+T*w],d*6),h.set([R-b*w,G,P-T*w],d*6+3),p.set(tg[E]??"#2fbf71"),u.set([p.r,p.g,p.b],d*6),u.set([p.r,p.g,p.b],d*6+3);let F=(d+1)%c;f.push(d*2,F*2,d*2+1,d*2+1,F*2,F*2+1)}let m=new Nt;return m.setAttribute("position",new Pt(h,3)),m.setAttribute("color",new Pt(u,3)),m.setIndex(f),m}var Uh=new cn,Nh=new cn,Dh=new cn,ng=new I(0,1,0),ig=new I(0,0,1),sg=new I(1,0,0);function Yr(t,n,s,o){Uh.setFromAxisAngle(ng,-n),Nh.setFromAxisAngle(ig,s),Dh.setFromAxisAngle(sg,o),t.quaternion.copy(Uh).multiply(Nh).multiply(Dh)}var rg={day:{bg:"#9fc3e2",fog:[320,1700],hemi:1.15,sun:2.2,sunColor:"#fff2dd",exposure:1.02},sunset:{bg:"#3a2b3d",fog:[240,1300],hemi:0.62,sun:1.5,sunColor:"#ff9a4d",exposure:1.05},night:{bg:"#070a12",fog:[200,1100],hemi:0.34,sun:0.35,sunColor:"#bcd2ff",exposure:1.1}};function Jg(t){let{geom:n,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,c=r(null),h=r(t);return h.current=t,i(()=>{let u=c.current;if(!u)return;let f=h.current.quality??"auto",p=f==="low"?1:f==="medium"?1.5:2,m=new Yo({antialias:f!=="low",powerPreference:"high-performance"});m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),m.shadowMap.enabled=f!=="low",m.shadowMap.type=Bl,m.toneMapping=zl,u.appendChild(m.domElement),m.domElement.style.display="block",m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.touchAction="none";let d=new Ko,x=new Jt(62,1.6,0.5,4200),v=new ua(14674175,2764582,1.15);d.add(v);let y=new qs(16773853,2.2);y.castShadow=f!=="low",y.shadow.mapSize.set(1024,1024),y.shadow.camera.left=-75,y.shadow.camera.right=75,y.shadow.camera.top=75,y.shadow.camera.bottom=-75,y.shadow.camera.far=420,d.add(y),d.add(y.target);let g=new Xs(13624575,0,260,1.4);d.add(g);let _=1234567,S=()=>(_=(_*1103515245+12345)%2147483648,_/2147483648),b=n.pts,T=b.length,O=(B)=>{let H=b[(B%T+T)%T],J=b[((B+4)%T+T)%T];return Math.atan2(J[1]-H[1],J[0]-H[0])},R=(B,H)=>{let J=(B%T+T)%T,Fe=b[J],Qe=O(J);return[Fe[0]-Math.sin(Qe)*H,Fe[1]+Math.cos(Qe)*H]},P=Math.max(1,...n.elevation??[0]),G=Math.max(0.16,Math.min(0.62,16/P)),E=b.map((B,H)=>(n.elevation?.[H]??0)*G),w=(B)=>E[(B%T+T)%T]??0,F=(B)=>{let H=(B%1+1)%1*T,J=Math.floor(H)%T,Fe=(J+1)%T,Qe=H-Math.floor(H);return(E[J]??0)*(1-Qe)+(E[Fe]??0)*Qe},W=(B)=>{let H=Math.floor((B%1+1)%1*T)%T;return n.grade?.[H]??0},X=(B,H)=>{let J=w(B);if(J<=0.05||H<=12.5)return J;let Fe=12.5+Math.min(26,J*1.1);if(H>=Fe)return 0;return J*(1-(H-12.5)/(Fe-12.5))},Z=(B,H)=>{let J=0,Fe=1/0;for(let Qe=0;Qe<T;Qe+=3){let le=b[Qe],At=(le[0]-B)**2+(le[1]-H)**2;if(At<Fe)Fe=At,J=Qe}return E[J]??0},ee=Zs((B,H)=>{B.fillStyle="#36552e",B.fillRect(0,0,H,H);for(let J=0;J<4;J++)B.fillStyle=J%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",B.fillRect(J*H/4,0,H/4,H);for(let J=0;J<5200;J++)B.fillStyle=["#3d6034","#2f4c29","#456b3a","#33552d"][J%4],B.fillRect(S()*H,S()*H,2,3)},150),Y=Zs((B,H)=>{B.fillStyle="#33333b",B.fillRect(0,0,H,H);for(let J=0;J<5200;J++){let Fe=42+Math.floor(S()*30);B.fillStyle=`rgb(${Fe},${Fe},${Fe+5})`,B.fillRect(S()*H,S()*H,2,2)}B.fillStyle="rgba(0,0,0,0.18)",B.fillRect(0,H*0.28,H,H*0.1),B.fillRect(0,H*0.62,H,H*0.1)}),ne=Zs((B,H)=>{for(let J=0;J<4;J++)B.fillStyle=J%2?"#e8e4da":"#c8102e",B.fillRect(J*H/4,0,H/4,H)}),q=Zs((B,H)=>{B.fillStyle="#8a7a5c",B.fillRect(0,0,H,H);for(let J=0;J<2200;J++)B.fillStyle=["#97855f","#7c6c4e","#a3916b"][J%3],B.fillRect(S()*H,S()*H,3,3)}),ue=b.map((B)=>B[0]),fe=b.map((B)=>B[1]),De=(Math.min(...ue)+Math.max(...ue))/2,Ve=(Math.min(...fe)+Math.max(...fe))/2,Q=Math.max(Math.max(...ue)-Math.min(...ue),Math.max(...fe)-Math.min(...fe)),oe=new Ie(new gi(Q*2.6,Q*2.6),new st({map:ee,roughness:1}));oe.rotation.x=-Math.PI/2,oe.position.set(De,-0.08,Ve),oe.receiveShadow=!0,d.add(oe);let Oe=new Ie(eg(b,E,12.5),new st({color:"#3d6034",roughness:1,side:Bs}));Oe.receiveShadow=!0,d.add(Oe);let Be=new Ie(Ys(b,12.5,-0.02,0,0.11,E),new st({map:q,roughness:1}));Be.receiveShadow=!0,d.add(Be);let pe=new Ie(Ys(b,8.7,0,0,0.22,E),new st({map:ne,roughness:0.9}));pe.receiveShadow=!0,d.add(pe);let Ge=new Ie(Ys(b,7.5,0.03,0,0.09,E),new st({map:Y,roughness:0.96}));Ge.receiveShadow=!0,d.add(Ge);for(let B of[-7.15,7.15]){let H=new Ie(Ys(b,0.18,0.055,B,0.05,E),new st({color:"#e8e4da",roughness:0.8}));d.add(H)}let ut=new un({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),it=new Ie(Oh(b,n.lineOffset??[],n.lineZone??[],E,0.2,!1),ut);it.renderOrder=2,d.add(it);let ct=new un({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Ht=new Ie(Oh(b,n.lineOffset??[],n.lineZone??[],E,0.3,!0),ct);Ht.renderOrder=3,d.add(Ht);let D=[];for(let B=-70;B<=70;B+=2)D.push(R(B,-13.5));let Vt=[...D,...[...D].reverse()],gt=new Ie(Ys(Vt,3.4,w(0)+0.02,0,0.06),new st({map:Y,roughness:0.95,color:"#b9b9c2"}));gt.receiveShadow=!0,d.add(gt);let ht=b[0],we=O(0),dt=new Ot,Ue=[],Ze=new st({color:"#23232c",roughness:0.7}),C=new st({color:"#10141c",emissive:new Te("#ffd98a"),emissiveIntensity:0.25}),M=new Ie(new Ft(150,13,16),Ze);M.position.set(0,6.5,-26),M.castShadow=!0,dt.add(M),Ue.push(M);for(let B=0;B<18;B++){let H=new Ie(new Ft(5.4,3.2,0.3),C);H.position.set(-68+B*8,8.6,-17.8),dt.add(H),Ue.push(H);let J=new Ie(new Ft(5.8,4.6,0.3),new st({color:["#c8102e","#3671c6","#f47600","#27a79c"][B%4],roughness:0.6}));J.position.set(-68+B*8,2.3,-17.8),dt.add(J),Ue.push(J)}let k=new Ie(new Ft(160,1,0.5),new st({color:"#d8d5cc",roughness:0.85}));k.position.set(0,0.5,-9.6),dt.add(k);let se=Lh("PIT","#16161d","#ffd12e");se.position.set(-55,5,-12),dt.add(se),dt.position.set(ht[0],w(0),ht[1]),dt.rotation.y=-we,d.add(dt);let ie=new Ot,K=[],Ne=new st({color:"#3a3a44",roughness:0.6});for(let B of[-9.5,9.5]){let H=new Ie(new Ft(0.5,7.5,0.5),Ne);H.position.set(0,3.75,B),H.castShadow=!0,ie.add(H),K.push(H)}let de=new Ie(new Ft(0.7,1.2,19.5),new st({color:"#e10600",roughness:0.5}));de.position.set(0,7.2,0),ie.add(de),K.push(de);for(let B=0;B<10;B++)for(let H=0;H<2;H++){let J=new Ie(new Ft(0.75,0.06,1.5),new st({color:(B+H)%2?"#101014":"#f2f0ea",roughness:0.8}));J.position.set(-0.38+H*0.76,0.06,-6.75+B*1.5),ie.add(J)}ie.position.set(ht[0],w(0),ht[1]),ie.rotation.y=-we,d.add(ie);let Ee=new st({color:"#f2f0ea",roughness:0.8});for(let B=0;B<20;B++){let H=Math.floor(B/2),J=B%2===0?-3.2:3.2,Fe=18+H*16,Qe=Math.round((1-Fe/n.total)*T)%T,[le,At]=R(Qe,J),_t=new Ie(new Ft(6.2,0.05,2.6),Ee);_t.position.set(le,w(Qe)+0.06,At),_t.rotation.y=-O(Qe),d.add(_t);let Et=new Ie(new Ft(5.6,0.055,2),new st({color:"#2b2b31",roughness:0.95}));Et.position.set(le,w(Qe)+0.065,At),Et.rotation.y=-O(Qe),d.add(Et)}let Ye=Zs((B,H)=>{B.fillStyle="#2a2a33",B.fillRect(0,0,H,H);for(let J=0;J<1800;J++)B.fillStyle=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600"][J%5],B.fillRect(S()*H,S()*H,3,4)},3),ae=(B,H,J=70)=>{let Fe=new Ot;for(let _t=0;_t<5;_t++){let Et=new Ie(new Ft(J,1.6,3.2),new st({map:Ye,roughness:0.95}));Et.position.set(0,1+_t*1.55,_t*3.1),Et.castShadow=!0,Fe.add(Et)}let Qe=new Ie(new Ft(J+4,0.35,19),new st({color:"#16161d",roughness:0.6}));Qe.position.set(0,11.5,7),Qe.rotation.x=0.1,Fe.add(Qe);for(let _t of[-J/2+2,0,J/2-2]){let Et=new Ie(new Ft(0.4,11.5,0.4),Ne);Et.position.set(_t,5.7,14.5),Fe.add(Et)}let[le,At]=R(B,H);Fe.position.set(le,X(B,29),At),Fe.rotation.y=-O(B)+(H>0?Math.PI:0),be.add(Fe)},be=new Ot;d.add(be),ae(0,30,90),ae(Math.floor(T*0.3),28),ae(Math.floor(T*0.55),-28),ae(Math.floor(T*0.8),28);let je=f==="low"?120:320,We=new $n(new fn(0.22,0.32,2.6,6),new st({color:"#4a3626",roughness:1}),je),Se=new $n(new Wr(2.3,7.5,8),new st({color:"#2e4a2c",roughness:1}),je),Me=new Rt;for(let B=0;B<je;B++){let H=Math.floor(S()*T),J=(S()>0.5?1:-1)*(24+S()*110),[Fe,Qe]=R(H,J),le=0.8+S()*1.2;Me.position.set(Fe,X(H,40)+1.3*le,Qe),Me.scale.set(le,le,le),Me.rotation.y=S()*Math.PI,Me.updateMatrix(),We.setMatrixAt(B,Me.matrix),Me.position.y=X(H,40)+6*le,Me.updateMatrix(),Se.setMatrixAt(B,Me.matrix)}Se.castShadow=f==="high";let Ke=new Ot;Ke.add(We),Ke.add(Se),d.add(Ke);let Ct=new st({color:"#2a2a33",emissive:new Te("#dfeaff"),emissiveIntensity:0}),L=28,re=new $n(new fn(0.16,0.22,17,6),Ne,L),j=new $n(new Ft(2.6,1.1,0.35),Ct,L);for(let B=0;B<L;B++){let H=Math.floor(B/L*T),[J,Fe]=R(H,B%2?17:-17);Me.position.set(J,X(H,17)+8.5,Fe),Me.scale.set(1,1,1),Me.rotation.set(0,-O(H),0),Me.updateMatrix(),re.setMatrixAt(B,Me.matrix),Me.position.y=X(H,17)+16.4,Me.updateMatrix(),j.setMatrixAt(B,Me.matrix)}d.add(re),d.add(j);let te=(B,H,J,Fe="#16161d",Qe="#f2f0ea")=>{let le=Math.floor(B*T)%T,[At,_t]=R(le,H),Et=w(le),Tt=new Ie(new Ft(0.18,3.4,0.18),Ne);Tt.position.set(At,Et+1.7,_t),d.add(Tt);let Qt=Lh(J,Fe,Qe);Qt.position.set(At,Et+4.6,_t),d.add(Qt)};te(0.3333333333333333,12,"S2"),te(0.6666666666666666,12,"S3"),te(0.995,12,"S1");let _e=[...n.corners??[]].sort((B,H)=>B.apexKmh-H.apexKmh).slice(0,6).map((B)=>({i:B.index,sign:B.sign}));for(let B of _e)for(let[H,J]of[[150,"150"],[100,"100"],[50,"50"]]){let Fe=Math.round(H/n.total*T);te(((B.i-Fe)%T+T)%T/T,-B.sign*11,J,"#f2f0ea","#16161d")}if(n.drsZone){let B=-9999;n.drsZone.forEach((H,J)=>{let Fe=n.drsZone?.[(J-1+T)%T];if(H&&!Fe&&J-B>T*0.1)B=J,te(J/T,11.5,"DRS","#0d3d24","#2fbf71")})}let ge=f==="low"?350:1100,Je=new Float32Array(ge*3);for(let B=0;B<ge;B++)Je[B*3]=(S()-0.5)*100,Je[B*3+1]=S()*36,Je[B*3+2]=(S()-0.5)*100;let It=new Nt;It.setAttribute("position",new Pt(Je,3));let Dt=new Li(It,new Fi({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));Dt.visible=!1,d.add(Dt);let ot=260,Gt=new Float32Array(ot*3),on=new Float32Array(ot*3),ti=new Float32Array(ot);Gt.fill(-999);let wn=new Nt;wn.setAttribute("position",new Pt(Gt,3));let vi=new Fi({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),Qs=new Li(wn,vi);d.add(Qs);let Hi=0,bi=(B,H,J,Fe,Qe,le)=>{let At=Hi;Hi=(Hi+1)%ot,Gt.set([B,H,J],At*3),on.set([Fe,Qe,le],At*3),ti[At]=0.9},zi=240,Nn=new $n(new gi(2.4,0.42),new un({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),zi);Nn.rotation.x=0;let Gi=0,$i=0;for(let B=0;B<zi;B++)Me.position.set(0,-10,0),Me.scale.set(1,1,1),Me.rotation.set(-Math.PI/2,0,0),Me.updateMatrix(),Nn.setMatrixAt(B,Me.matrix);d.add(Nn);let Bt=Zr(h.current.design.body,h.current.design.stripe,h.current.design.wing);d.add(Bt.group);let en=null,Dn=new Ot,A=[];for(let B=0;B<8;B++){let H=new Ie(new Vr(0.26,0.85,3,8),new st({color:B%2?"#23232c":"#c8102e",roughness:0.8}));H.position.set(-3+B*0.9,0.85,B%2?2.2:-2.2),H.castShadow=!0,Dn.add(H),A.push(H);let J=new Ie(new fn(0.36,0.36,0.5,14),new st({color:"#0b0b0d",roughness:0.95}));J.position.set(-3+B*0.9,0.25,B%2?3.1:-3.1),Dn.add(J)}Dn.visible=!1,d.add(Dn);let N=new Jt(48,3.2,0.5,900),z=Zr("#f2f0ea","#9b978c","#55555f",!0);z.group.visible=!1,d.add(z.group);let V=new Map,U=!1,ce=[],xe={leafsDark:{color:"#2c5a30"},leafsGreen:{color:"#3d7a38"},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},Pe=(B)=>{let H=B.clone(),J=xe[H.name];if(J?.color)H.color.set(J.color);if(J&&J.map===null)H.map=null;if(J?.emissive)H.emissive.set(J.emissive),H.emissiveIntensity=0,ce.push(H);if(H.name==="net")H.alphaTest=0.3,H.side=Bs,H.depthWrite=!0;return H.roughness=Math.max(H.roughness,0.75),H},ve=(B,H,J=!1)=>{if(H.length===0)return;B.updateMatrixWorld(!0);let Fe=new hn().setFromObject(B),Qe=Fe.getCenter(new I),le=Fe.getSize(new I);B.traverse((At)=>{let _t=At;if(!_t.isMesh)return;let Et=_t.geometry.clone();Et.applyMatrix4(_t.matrixWorld),Et.translate(-Qe.x,-Fe.min.y,-Qe.z);let Tt=new $n(Et,Pe(_t.material),H.length),Qt=new qe,Lt=new cn,Ae=new Sn;if(H.forEach((Re,he)=>{if(Ae.set(0,Re.rotY,Re.flat?Math.PI/2:0),Lt.setFromEuler(Ae),Qt.compose(new I(Re.x,Re.y,Re.z),Lt,new I(Re.scale[0]/le.x,Re.scale[1]/le.y,Re.scale[2]/le.z)),Tt.setMatrixAt(he,Qt),Re.tint)Tt.setColorAt(he,new Te(Re.tint))}),Tt.castShadow=J,Tt.receiveShadow=!0,Tt.instanceMatrix.needsUpdate=!0,Tt.instanceColor)Tt.instanceColor.needsUpdate=!0;d.add(Tt)})},He=(B,H,J,Fe,Qe,le,At)=>{let _t=new hn().setFromObject(B),Et=_t.getCenter(new I),Tt=_t.getSize(new I),Qt=B.clone(!0);Qt.traverse((Ae)=>{let Re=Ae;if(!Re.isMesh)return;Re.castShadow=!0,Re.receiveShadow=!0,Re.material=Pe(Re.material)});let Lt=new Ot;return Qt.position.set(-Et.x,-_t.min.y,-Et.z),Lt.add(Qt),Lt.scale.set(At[0]/Tt.x,At[1]/Tt.y,At[2]/Tt.z),Lt.position.set(J,Fe,Qe),Lt.rotation.y=le,H.add(Lt),Lt},Xe=25,Ce=new Map;for(let B of b){let H=`${Math.floor(B[0]/Xe)},${Math.floor(B[1]/Xe)}`,J=Ce.get(H)??[];J.push(B),Ce.set(H,J)}let tt=(B,H,J)=>{let Fe=J,Qe=Math.ceil(J/Xe),le=Math.floor(B/Xe),At=Math.floor(H/Xe);for(let _t=le-Qe;_t<=le+Qe;_t++)for(let Et=At-Qe;Et<=At+Qe;Et++)for(let Tt of Ce.get(`${_t},${Et}`)??[]){let Qt=Math.hypot(Tt[0]-B,Tt[1]-H);if(Qt<Fe)Fe=Qt}return Fe},bt=[[0,30],[Math.floor(T*0.3),28],[Math.floor(T*0.55),-28],[Math.floor(T*0.8),28]].map(([B,H])=>R(B,H)),Mt=(B,H)=>bt.every(([J,Fe])=>Math.hypot(J-B,Fe-H)>42)&&Math.hypot(ht[0]-B,ht[1]-H)>60,Kt=f==="low",mt=new Ma,Le=async(B)=>(await mt.loadAsync(K0(B))).scene;(async()=>{try{if(!Ks){if(Ks=await Le(dh),U)return;for(let he of[...Kr])Aa(he);Kr.clear()}else for(let he of[Bt,z,...V.values(),...en?[en]:[]])Aa(he)}catch{}let B=[[gh,(he)=>ve(he,H.pine,f==="high")],[_h,(he)=>ve(he,H.oak,f==="high")],[xh,(he)=>ve(he,H.def,f==="high")],[yh,(he)=>ve(he,Qe)],[vh,(he)=>ve(he,le)],[Ah,(he)=>ve(he,At)],[Mh,(he)=>ve(he,Tt.red)],[Sh,(he)=>ve(he,Tt.white)],[ph,(he)=>ve(he,Qt)],[mh,(he)=>ve(he,Lt)],[wh,(he)=>{ve(he,Ae),re.visible=!1}],[bh,(he)=>{let $e=[92,72,72,72];bt.forEach(([at,xt],ze)=>{let pt=[0,Math.floor(T*0.3),Math.floor(T*0.55),Math.floor(T*0.8)][ze],zt=[30,28,-28,28][ze];He(he,d,at,X(pt,29),xt,-O(pt)+(zt>0?Math.PI:0),[$e[ze],11.5,17])}),be.visible=!1}],[Eh,(he)=>{for(let $e=0;$e<7;$e++)He(he,dt,-63+$e*18,0,-25,0,[18,9.5,15]);for(let $e of Ue)$e.visible=!1}],[Th,(he)=>He(he,dt,80,0,-25,0,[16,10,15])],[Rh,(he)=>{He(he,ie,0,0,0,Math.PI/2,[21.5,7.8,2.2]);for(let $e of K)$e.visible=!1}],[Ch,(he)=>{He(he,ie,0,0,-11.5,0.3,[1.6,8.5,0.4]),He(he,ie,0,0,11.5,-0.3,[1.6,8.5,0.4])}]],H={pine:[],oak:[],def:[]},J=Kt?110:240,Fe=0;for(let he=0;he<2600&&Fe<J;he++){let $e=Math.floor(S()*T),at=S()>0.5?1:-1,[xt,ze]=R($e,at*(27+S()*68)),pt=2+Math.floor(S()*4);for(let zt=0;zt<pt&&Fe<J;zt++){let Xt=xt+(S()-0.5)*26,vn=ze+(S()-0.5)*26;if(tt(Xt,vn,20)<17.5||!Mt(Xt,vn))continue;let ii=S(),mn=ii<0.5?"pine":ii<0.8?"oak":"def",ki=mn==="pine"?9+S()*6:mn==="oak"?7+S()*4.5:8+S()*5,_s=mn==="pine"?ki*0.36:ki*0.52;H[mn].push({x:Xt,y:X($e,34),z:vn,rotY:S()*Math.PI*2,scale:[_s,ki,_s],tint:["#ffffff","#e8f2e2","#d4e6cc","#f4ecd8"][Math.floor(S()*4)]}),Fe++}}let Qe=[];for(let he=0;he<700&&Qe.length<(Kt?40:90);he++){let $e=Math.floor(S()*T),[at,xt]=R($e,(S()>0.5?1:-1)*(15.5+S()*26));if(tt(at,xt,18)<14.5||!Mt(at,xt))continue;let ze=1.1+S()*1.1;Qe.push({x:at,y:X($e,22),z:xt,rotY:S()*Math.PI*2,scale:[ze*1.7,ze,ze*1.7]})}let le=[];for(let he=0;he<400&&le.length<34;he++){let $e=Math.floor(S()*T),[at,xt]=R($e,(S()>0.5?1:-1)*(17+S()*44));if(tt(at,xt,18)<15||!Mt(at,xt))continue;let ze=0.8+S()*1.1;le.push({x:at,y:X($e,26),z:xt,rotY:S()*Math.PI*2,scale:[ze*2.6,ze,ze*3.2]})}let At=[],_t=Kt?14:9,Et=Math.max(2,Math.round(_t/n.total*T));for(let he=0;he<T;he+=Et)for(let $e of[-15.5,15.5]){if($e<0&&(he<T*0.045||he>T*0.955))continue;let[at,xt]=R(he,$e);if(tt(at,xt,16)<13.8)continue;At.push({x:at,y:X(he,15.5),z:xt,rotY:-O(he),scale:[_t+0.4,2.6,0.25]})}let Tt={red:[],white:[]},Qt=[],Lt=[];for(let he of _e){let $e=-he.sign,at=Math.max(1,Math.round(4.2/n.total*T)),xt=0;for(let ze=-9;ze<=9;ze++){let pt=he.i+ze*at,[zt,Xt]=R(pt,$e*12.9);if(tt(zt,Xt,14)>=11.8)Tt[xt++%2?"white":"red"].push({x:zt,y:X(pt,12.9),z:Xt,rotY:-O(pt),scale:[4.3,0.55,0.45]})}for(let ze=-1;ze<=1;ze++){let pt=he.i+ze*Math.max(1,Math.round(7/n.total*T)),[zt,Xt]=R(pt,-$e*9.4);if(tt(zt,Xt,12)>=8.6)Qt.push({x:zt,y:X(pt,9.4),z:Xt,rotY:S()*Math.PI,scale:[0.5,0.58,0.5]})}for(let ze=0;ze<5;ze++){let pt=he.i+(ze-2)*Math.max(1,Math.round(3.2/n.total*T)),[zt,Xt]=R(pt,$e*14.1);if(tt(zt,Xt,15)<12.6)continue;for(let vn=0;vn<3;vn++)Lt.push({x:zt,y:X(pt,14.1)+0.21+vn*0.42,z:Xt,rotY:S()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(ze+vn)%3]})}}let Ae=[];for(let he=0;he<L;he++){let $e=Math.floor(he/L*T),at=he%2?17:-17,[xt,ze]=R($e,at);Ae.push({x:xt,y:X($e,17),z:ze,rotY:-O($e)+(at>0?Math.PI:0),scale:[2.4,16.5,1.3]})}let Re=await Promise.allSettled(B.map(async([he,$e])=>{let at=await Le(he);if(!U)$e(at)}));if(!U&&Re.some((he)=>he.status==="fulfilled")){if(H.pine.length+H.oak.length+H.def.length>0)Ke.visible=!1;ft=""}})();let Rn=(B,H)=>{let J=rg[B];d.background=new Te(H&&B==="day"?"#5d6b78":J.bg),d.fog=new Dr(d.background,J.fog[0],J.fog[1]),v.intensity=J.hemi*(H?0.8:1),y.intensity=J.sun*(H?0.45:1),y.color.set(J.sunColor),m.toneMappingExposure=J.exposure,Ct.emissiveIntensity=B==="night"?2.4:B==="sunset"?1.1:0;for(let Fe of ce)Fe.emissiveIntensity=B==="night"?1.6:B==="sunset"?0.8:0.05;C.emissiveIntensity=B==="day"?0.15:0.9,g.intensity=B==="night"?900:B==="sunset"?350:0},ft="",tn=()=>{let B=u.clientWidth||640,H=u.clientHeight||400;m.setSize(B,H,!1),x.aspect=B/H,x.updateProjectionMatrix()};if(tn(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return m.render(d,x),m.domElement.toDataURL("image/png")}catch{return null}};let kn=new ResizeObserver(tn);kn.observe(u);let Wt=new I(De,60,Ve+80),Bn=new I(De,1,Ve),St=0,dn=performance.now(),ni="",nn=0,pn=0,yn=0,gs=(B)=>{St=requestAnimationFrame(gs);let H=Math.min(0.05,Math.max(0,(B-dn)/1000));dn=B;let J=h.current,Fe=J.timeOfDay??"day",Qe=`${Fe}-${J.rain}`;if(Qe!==ft)ft=Qe,Rn(Fe,J.rain);if((J.quality??"auto")==="auto"&&H>0){if(nn+=H,pn+=1,yn+=H,yn>2.5&&pn>20){let Ae=pn/nn;if(Ae<34&&p>1){if(p=Math.max(1,p-0.5),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),tn(),p<=1.25)m.shadowMap.enabled=!1,y.castShadow=!1}else if(Ae>57&&p<2)p=Math.min(2,p+0.5),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),tn();nn=0,pn=0,yn=0}}{let Ae=J.racingLineLevel??"full",Re=J.racingLine!==!1;if(it.visible=Re&&Ae!=="braking",Ht.visible=Re&&Ae==="braking",ut.vertexColors=Ae!=="minimal",ut.color.set(Ae==="minimal"?"#f2f0ea":"#ffffff"),ut.opacity=Ae==="minimal"?0.38:0.78,Ae!==ni)ni=Ae,ut.needsUpdate=!0}let le=s.current;if(le){let Ae=Math.hypot(le.vx,le.vy),Re=le.arc!==void 0?F(le.arc):Z(le.x,le.y),he=Math.atan(Math.max(-0.12,Math.min(0.12,le.grade??W(le.arc??0))));Bt.group.position.set(le.x,Re+0.05,le.y),Yr(Bt.group,le.heading,he,-(le.steer??0)*Math.min(0.05,Ae*0.0006));for(let ke of Bt.frontWheels)ke.rotation.y=-(le.steer??0)*0.42;for(let ke of Bt.extraFront)ke.rotation.y=-(le.steer??0)*0.42;for(let ke of Bt.allWheels)ke.rotation.y+=Ae*H/0.36;Bt.glbSpin+=Ae*H/0.35;for(let ke of Bt.extraSpin)ke.rotation.z=-Bt.glbSpin;for(let ke of Bt.glbWheels){if(ke.front)ke.wrap.rotation.y=-(le.steer??0)*0.42;ke.node.rotation.x=Bt.glbSpin}Bt.steering.rotation.x=-(le.steer??0)*1.9,Bt.drsFlap.rotation.z=le.drsOpen?0.55:0.08;let $e=J.brakingRef?.current??!1;for(let ke of Bt.brakeGlow)ke.emissiveIntensity+=(($e&&Ae>12?2.6:0)-ke.emissiveIntensity)*Math.min(1,H*9);Bt.rainLight.emissiveIntensity=J.rain?Math.sin(B/130)>0?3:0.2:0;let at=Ih[le.compound??"medium"]??"#ffd12e",xt=le.tyreTemp??95;for(let ke of Bt.compoundRings)if(ke.color.set(at),xt>114)ke.emissive.set("#ff4400"),ke.emissiveIntensity=Math.min(1.6,(xt-114)*0.08);else if(xt<82)ke.emissive.set("#2255aa"),ke.emissiveIntensity=Math.min(0.9,(82-xt)*0.04);else ke.emissiveIntensity=0;let ze=Math.cos(le.heading),pt=Math.sin(le.heading);if((J.throttleRef?.current??!1)&&Ae<14||le.offTrack){vi.color.set(le.offTrack?"#a3916b":"#d8d5cc");for(let ke=0;ke<2;ke++)bi(le.x-ze*2+(S()-0.5),Re+0.4,le.y-pt*2+(S()-0.5),-ze*3+(S()-0.5)*2,1.6+S(),-pt*3+(S()-0.5)*2)}else if(J.rain&&Ae>18){vi.color.set("#bcd2e8");for(let ke=0;ke<3;ke++)bi(le.x-ze*2.4+(S()-0.5)*1.4,Re+0.5,le.y-pt*2.4+(S()-0.5)*1.4,-ze*Ae*0.22,2.4+S()*2,-pt*Ae*0.22)}if($i-=H,$i<=0&&Ae>16&&(Math.abs(le.steer??0)>0.62||$e)){$i=0.05;for(let ke of[-0.85,0.85]){let Hn=Gi;Gi=(Gi+1)%zi,Me.position.set(le.x-ze*1.95-pt*ke,Re+0.075,le.y-pt*1.95+ze*ke),Me.scale.set(1,1,1),Me.rotation.set(-Math.PI/2,0,le.heading),Me.updateMatrix(),Nn.setMatrixAt(Hn,Me.matrix)}Nn.instanceMatrix.needsUpdate=!0}let Xt=(7.6+Ae*0.042)*(J.cameraDistance??1),vn=(2.45+Ae*0.011)*(J.cameraHeight??1),ii=new I(le.x-ze*Xt,Re+vn,le.y-pt*Xt),mn=5+Ae*0.13,ki=new I(le.x+ze*mn,Re+0.95,le.y+pt*mn);if(Wt.distanceTo(ii)>25)Wt.copy(ii),Bn.copy(ki);Wt.lerp(ii,1-Math.exp(-H*5.2)),x.position.copy(Wt),Bn.lerp(ki,1-Math.exp(-H*6)),x.lookAt(Bn);let _s=J.fovEffect===!1?62:60+Math.min(11,Ae*0.12);if(Math.abs(x.fov-_s)>0.05)x.fov+=(_s-x.fov)*Math.min(1,H*3),x.updateProjectionMatrix();if(J.cameraMode==="cockpit"&&!J.photoMode){if(x.position.set(le.x+ze*0.1,Re+1.14,le.y+pt*0.1),x.lookAt(le.x+ze*42,Re+0.66,le.y+pt*42),Math.abs(x.fov-66)>0.05)x.fov=66,x.updateProjectionMatrix()}if(J.photoMode&&J.photoRef){let ke=J.photoRef.current.orbit,Hn=Math.cos(ke.el)*Math.cos(ke.az)*ke.dist,xs=Math.cos(ke.el)*Math.sin(ke.az)*ke.dist,Hh=Math.sin(ke.el)*ke.dist;if(x.position.set(le.x+Hn,Re+0.8+Hh,le.y+xs),x.lookAt(le.x,Re+0.8,le.y),Wt.copy(x.position),Bn.set(le.x,Re+0.8,le.y),Math.abs(x.fov-55)>0.05)x.fov=55,x.updateProjectionMatrix()}let Bh=J.pitTimerRef?.current??0;if(Dn.visible=Bh>0,Dn.visible)Dn.position.set(le.x,Re,le.y),Dn.rotation.y=-le.heading,A.forEach((ke,Hn)=>{ke.position.y=0.85+Math.abs(Math.sin(B/130+Hn*1.3))*0.16});let si=J.remoteRef?.current;if(si&&Date.now()-si.ts<4000){if(!en)en=Zr(si.color,"#f2f0ea","#16161d"),d.add(en.group);en.group.visible=!0,en.group.position.set(si.x,Z(si.x,si.y)+0.05,si.y),Yr(en.group,si.h,0,0),en.glbSpin+=H*16;for(let ke of en.extraSpin)ke.rotation.z=-en.glbSpin;for(let ke of en.glbWheels)ke.node.rotation.x=en.glbSpin}else if(en)en.group.visible=!1;if(y.position.set(le.x+(Fe==="sunset"?-140:90),Re+(Fe==="sunset"?42:130),le.y+50),y.target.position.set(le.x,Re,le.y),g.position.set(le.x,Re+26,le.y),Dt.visible=J.rain,J.rain){Dt.position.set(le.x,Re,le.y);let ke=It.attributes.position;for(let Hn=0;Hn<ge;Hn++){let xs=ke.getY(Hn)-H*48;if(xs<0)xs=36;ke.setY(Hn,xs)}ke.needsUpdate=!0}}let At=!1;for(let Ae=0;Ae<ot;Ae++){if((ti[Ae]??0)<=0)continue;if(ti[Ae]=(ti[Ae]??0)-H,At=!0,(ti[Ae]??0)<=0){Gt.set([-999,-999,-999],Ae*3);continue}Gt[Ae*3]=(Gt[Ae*3]??0)+(on[Ae*3]??0)*H,Gt[Ae*3+1]=(Gt[Ae*3+1]??0)+(on[Ae*3+1]??0)*H,Gt[Ae*3+2]=(Gt[Ae*3+2]??0)+(on[Ae*3+2]??0)*H}if(At)wn.attributes.position.needsUpdate=!0;let _t=J.showAi?o.current:[],Et=new Set;for(let Ae of _t){Et.add(Ae.code);let Re=V.get(Ae.code);if(!Re)Re=Zr(Ae.color,"#f2f0ea","#16161d"),V.set(Ae.code,Re),d.add(Re.group);let he=(Ae.arc%1+1)%1*T,$e=Math.floor(he)%T,at=($e+1)%T,xt=he-Math.floor(he),ze=b[$e],pt=b[at],zt=Math.atan2(pt[1]-ze[1],pt[0]-ze[0]),Xt=-Math.sin(zt),vn=Math.cos(zt);Re.group.visible=!0,Re.group.position.set(ze[0]+(pt[0]-ze[0])*xt+Xt*Ae.lane,F(Ae.arc)+0.05,ze[1]+(pt[1]-ze[1])*xt+vn*Ae.lane),Yr(Re.group,zt,Math.atan(Math.max(-0.12,Math.min(0.12,W(Ae.arc)))),0),Re.glbSpin+=H*16;for(let mn of Re.extraSpin)mn.rotation.z=-Re.glbSpin;for(let mn of Re.glbWheels)mn.node.rotation.x=Re.glbSpin;let ii=Ih[Ae.compound??"medium"]??"#ffd12e";for(let mn of Re.compoundRings)mn.color.set(ii);Re.rainLight.emissiveIntensity=J.rain?Math.sin(B/130+$e)>0?3:0.2:0}for(let[Ae,Re]of V)if(!Et.has(Ae))Re.group.visible=!1;let Tt=a.current,Qt=l.current;if(J.showGhost&&Tt&&Qt!==null&&Tt.samples.length>1){let Ae=Qt%Tt.best,Re=0,he=Tt.samples.length-1;while(Re<he){let at=Math.floor((Re+he)/2);if((Tt.samples[at]?.t??0)<Ae)Re=at+1;else he=at}let $e=Tt.samples[Re];if($e){z.group.visible=!0,z.group.position.set($e.x,Z($e.x,$e.y)+0.05,$e.y),Yr(z.group,$e.h,0,0),z.glbSpin+=H*16;for(let at of z.extraSpin)at.rotation.z=-z.glbSpin;for(let at of z.glbWheels)at.node.rotation.x=z.glbSpin}}else z.group.visible=!1;m.render(d,x);let Lt=s.current;if(Lt&&J.showMirror&&!J.photoMode&&u.clientWidth>420){let Ae=Math.cos(Lt.heading),Re=Math.sin(Lt.heading),he=Lt.arc!==void 0?F(Lt.arc):Z(Lt.x,Lt.y);N.position.set(Lt.x+Ae*0.4,he+1.45,Lt.y+Re*0.4),N.lookAt(Lt.x-Ae*60,he+0.9,Lt.y-Re*60);let{clientWidth:$e,clientHeight:at}=u,xt=Math.min(170,Math.floor($e*0.2)),ze=Math.floor(xt/3.2),pt=Math.floor(($e-xt)/2),zt=at-ze-8,Xt=Bt.group.visible;Bt.group.visible=!1,m.setScissorTest(!0),m.setScissor(pt,zt,xt,ze),m.setViewport(pt,zt,xt,ze),m.render(d,N),m.setScissorTest(!1),m.setViewport(0,0,$e,at),Bt.group.visible=Xt}};return St=requestAnimationFrame(gs),()=>{if(U=!0,h.current.photoRef)h.current.photoRef.current.capture=null;Kr.clear(),cancelAnimationFrame(St),kn.disconnect(),m.dispose(),d.traverse((B)=>{if(B instanceof Ie||B instanceof Li||B instanceof Hr){let H=B;H.geometry?.dispose();let J=H.material;if(Array.isArray(J))J.forEach((Fe)=>Fe.dispose());else J?.dispose()}}),u.removeChild(m.domElement)}},[n]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${n.name}`,role:"img"})}export{Jg as Drive3D};
