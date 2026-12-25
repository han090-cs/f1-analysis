import{l,r,e}from"./main-5k135rrw.js";var bh=2;var Sh=0,Ro=1,ei=2;var Eh=4;var Ds=1000,Th=1001,wh=1002,el=1003,Ah=1004;var Rh=1005;var Co=1006,Ch=1007;var tl=1008;var Ph=2300,nl=2301;var Ih=0,Po=1,Sr=2;var En="srgb",oi="srgb-linear";class Zi{addEventListener(t,n){if(this._listeners===void 0)this._listeners={};let i=this._listeners;if(i[t]===void 0)i[t]=[];if(i[t].indexOf(n)===-1)i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let o=s.indexOf(n);if(o!==-1)s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}var fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ac=1234567,fr=Math.PI/180,Fs=180/Math.PI;function Bn(){let t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(fn[t&255]+fn[t>>8&255]+fn[t>>16&255]+fn[t>>24&255]+"-"+fn[n&255]+fn[n>>8&255]+"-"+fn[n>>16&15|64]+fn[n>>24&255]+"-"+fn[i&63|128]+fn[i>>8&255]+"-"+fn[i>>16&255]+fn[i>>24&255]+fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]).toLowerCase()}function tn(t,n,i){return Math.max(n,Math.min(i,t))}function il(t,n){return(t%n+n)%n}function Ef(t,n,i,s,o){return s+(t-n)*(o-s)/(i-n)}function Tf(t,n,i){if(t!==n)return(i-t)/(n-t);else return 0}function dr(t,n,i){return(1-i)*t+i*n}function wf(t,n,i,s){return dr(t,n,1-Math.exp(-i*s))}function Af(t,n=1){return n-Math.abs(il(t,n*2)-n)}function Rf(t,n,i){if(t<=n)return 0;if(t>=i)return 1;return t=(t-n)/(i-n),t*t*(3-2*t)}function Cf(t,n,i){if(t<=n)return 0;if(t>=i)return 1;return t=(t-n)/(i-n),t*t*t*(t*(t*6-15)+10)}function Pf(t,n){return t+Math.floor(Math.random()*(n-t+1))}function If(t,n){return t+Math.random()*(n-t)}function Lf(t){return t*(0.5-Math.random())}function Ff(t){if(t!==void 0)ac=t;let n=ac+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function Nf(t){return t*fr}function Of(t){return t*Fs}function Df(t){return(t&t-1)===0&&t!==0}function Uf(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Bf(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Hf(t,n,i,s,o){let{cos:a,sin:c}=Math,h=a(i/2),u=c(i/2),f=a((n+s)/2),p=c((n+s)/2),m=a((n-s)/2),d=c((n-s)/2),x=a((s-n)/2),v=c((s-n)/2);switch(o){case"XYX":t.set(h*p,u*m,u*d,h*f);break;case"YZY":t.set(u*d,h*p,u*m,h*f);break;case"ZXZ":t.set(u*m,u*d,h*p,h*f);break;case"XZX":t.set(h*p,u*v,u*x,h*f);break;case"YXY":t.set(u*x,h*p,u*v,h*f);break;case"ZYZ":t.set(u*v,u*x,h*p,h*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function jn(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function zt(t,n){switch(n.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var Lh={DEG2RAD:fr,RAD2DEG:Fs,generateUUID:Bn,clamp:tn,euclideanModulo:il,mapLinear:Ef,inverseLerp:Tf,lerp:dr,damp:wf,pingpong:Af,smoothstep:Rf,smootherstep:Cf,randInt:Pf,randFloat:If,randFloatSpread:Lf,seededRandom:Ff,degToRad:Nf,radToDeg:Of,isPowerOfTwo:Df,ceilPowerOfTwo:Uf,floorPowerOfTwo:Bf,setQuaternionFromProperEuler:Hf,normalize:zt,denormalize:jn};class be{constructor(t=0,n=0){be.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bt{constructor(t,n,i,s,o,a,c,h,u){if(bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,n,i,s,o,a,c,h,u)}set(t,n,i,s,o,a,c,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=c,f[3]=n,f[4]=o,f[5]=h,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,a=i[0],c=i[3],h=i[6],u=i[1],f=i[4],p=i[7],m=i[2],d=i[5],x=i[8],v=s[0],b=s[3],_=s[6],y=s[1],T=s[4],g=s[7],E=s[2],L=s[5],P=s[8];return o[0]=a*v+c*y+h*E,o[3]=a*b+c*T+h*L,o[6]=a*_+c*g+h*P,o[1]=u*v+f*y+p*E,o[4]=u*b+f*T+p*L,o[7]=u*_+f*g+p*P,o[2]=m*v+d*y+x*E,o[5]=m*b+d*T+x*L,o[8]=m*_+d*g+x*P,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8];return n*a*f-n*c*u-i*o*f+i*c*h+s*o*u-s*a*h}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8],p=f*a-c*u,m=c*h-f*o,d=u*o-a*h,x=n*p+i*m+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=p*v,t[1]=(s*u-f*i)*v,t[2]=(c*i-s*a)*v,t[3]=m*v,t[4]=(f*n-s*h)*v,t[5]=(s*o-c*n)*v,t[6]=d*v,t[7]=(i*h-u*n)*v,t[8]=(a*n-i*o)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,o,a,c){let h=Math.cos(o),u=Math.sin(o);return this.set(i*h,i*u,-i*(h*a+u*c)+a+t,-s*u,s*h,-s*(-u*a+h*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(ma.makeScale(t,n)),this}rotate(t){return this.premultiply(ma.makeRotation(-t)),this}translate(t,n){return this.premultiply(ma.makeTranslation(t,n)),this}makeTranslation(t,n){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,n,0,0,1);return this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var ma=new bt;function Fh(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1}function yr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function zf(){let t=yr("canvas");return t.style.display="block",t}var lc={};function hr(t){if(t in lc)return;lc[t]=!0,console.warn(t)}function Gf(t,n,i){return new Promise(function(s,o){function a(){switch(t.clientWaitSync(n,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:o();break;case t.TIMEOUT_EXPIRED:setTimeout(a,i);break;default:s()}}setTimeout(a,i)})}function kf(t){let n=t.elements;n[2]=0.5*n[2]+0.5*n[3],n[6]=0.5*n[6]+0.5*n[7],n[10]=0.5*n[10]+0.5*n[11],n[14]=0.5*n[14]+0.5*n[15]}function Wf(t){let n=t.elements;if(n[11]===-1)n[10]=-n[10]-1,n[14]=-n[14];else n[10]=-n[10],n[14]=-n[14]+1}var Rt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,n,i){if(this.enabled===!1||n===i||!n||!i)return t;if(this.spaces[n].transfer==="srgb")t.r=gi(t.r),t.g=gi(t.g),t.b=gi(t.b);if(this.spaces[n].primaries!==this.spaces[i].primaries)t.applyMatrix3(this.spaces[n].toXYZ),t.applyMatrix3(this.spaces[i].fromXYZ);if(this.spaces[i].transfer==="srgb")t.r=Ls(t.r),t.g=Ls(t.g),t.b=Ls(t.b);return t},fromWorkingColorSpace:function(t,n){return this.convert(t,this.workingColorSpace,n)},toWorkingColorSpace:function(t,n){return this.convert(t,n,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,n=this.workingColorSpace){return t.fromArray(this.spaces[n].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,n,i){return t.copy(this.spaces[n].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function gi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Ls(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var cc=[0.64,0.33,0.3,0.6,0.15,0.06],hc=[0.2126,0.7152,0.0722],uc=[0.3127,0.329],fc=new bt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),dc=new bt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);Rt.define({["srgb-linear"]:{primaries:cc,whitePoint:uc,transfer:"linear",toXYZ:fc,fromXYZ:dc,luminanceCoefficients:hc,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:cc,whitePoint:uc,transfer:"srgb",toXYZ:fc,fromXYZ:dc,luminanceCoefficients:hc,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var fs;class Nh{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(fs===void 0)fs=yr("canvas");fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=fs}if(n.width>2048||n.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",0.6);else return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=yr("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=gi(o[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[i]=Math.floor(gi(n[i]/255)*255);else n[i]=gi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Vf=0;class sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,c=s.length;a<c;a++)if(s[a].isDataTexture)o.push(ga(s[a].image));else o.push(ga(s[a]))}else o=ga(s);i.url=o}if(!n)t.images[this.uuid]=i;return i}}function ga(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Nh.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Xf=0;class Qt extends Zi{constructor(t=Qt.DEFAULT_IMAGE,n=Qt.DEFAULT_MAPPING,i=1001,s=1001,o=1006,a=1008,c=1023,h=1009,u=Qt.DEFAULT_ANISOTROPY,f=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Bn(),this.name="",this.source=new sl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t==="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)i.userData=this.userData;if(!n)t.textures[this.uuid]=i;return i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=300;Qt.DEFAULT_ANISOTROPY=1;class Ft{constructor(t=0,n=0,i=0,s=1){Ft.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let n,i,s,o,a=0.01,c=0.1,h=t.elements,u=h[0],f=h[4],p=h[8],m=h[1],d=h[5],x=h[9],v=h[2],b=h[6],_=h[10];if(Math.abs(f-m)<0.01&&Math.abs(p-v)<0.01&&Math.abs(x-b)<0.01){if(Math.abs(f+m)<0.1&&Math.abs(p+v)<0.1&&Math.abs(x+b)<0.1&&Math.abs(u+d+_-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(u+1)/2,g=(d+1)/2,E=(_+1)/2,L=(f+m)/4,P=(p+v)/4,F=(x+b)/4;if(T>g&&T>E)if(T<0.01)i=0,s=0.707106781,o=0.707106781;else i=Math.sqrt(T),s=L/i,o=P/i;else if(g>E)if(g<0.01)i=0.707106781,s=0,o=0.707106781;else s=Math.sqrt(g),i=L/s,o=F/s;else if(E<0.01)i=0.707106781,s=0.707106781,o=0;else o=Math.sqrt(E),i=P/o,s=F/o;return this.set(i,s,o,n),this}let y=Math.sqrt((b-x)*(b-x)+(p-v)*(p-v)+(m-f)*(m-f));if(Math.abs(y)<0.001)y=1;return this.x=(b-x)/y,this.y=(p-v)/y,this.z=(m-f)/y,this.w=Math.acos((u+d+_-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Oh extends Zi{constructor(t=1,n=1,i={}){super();this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Ft(0,0,t,n),this.scissorTest=!1,this.viewport=new Ft(0,0,t,n);let s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new Qt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);if(this.texture.source=new sl(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends Oh{constructor(t=1,n=1,i={}){super(t,n,i);this.isWebGLRenderTarget=!0}}class rl extends Qt{constructor(t=null,n=1,i=1,s=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dh extends Qt{constructor(t=null,n=1,i=1,s=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,o,a,c){let h=i[s+0],u=i[s+1],f=i[s+2],p=i[s+3],m=o[a+0],d=o[a+1],x=o[a+2],v=o[a+3];if(c===0){t[n+0]=h,t[n+1]=u,t[n+2]=f,t[n+3]=p;return}if(c===1){t[n+0]=m,t[n+1]=d,t[n+2]=x,t[n+3]=v;return}if(p!==v||h!==m||u!==d||f!==x){let b=1-c,_=h*m+u*d+f*x+p*v,y=_>=0?1:-1,T=1-_*_;if(T>Number.EPSILON){let E=Math.sqrt(T),L=Math.atan2(E,_*y);b=Math.sin(b*L)/E,c=Math.sin(c*L)/E}let g=c*y;if(h=h*b+m*g,u=u*b+d*g,f=f*b+x*g,p=p*b+v*g,b===1-c){let E=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=E,u*=E,f*=E,p*=E}}t[n]=h,t[n+1]=u,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,o,a){let c=i[s],h=i[s+1],u=i[s+2],f=i[s+3],p=o[a],m=o[a+1],d=o[a+2],x=o[a+3];return t[n]=c*x+f*p+h*d-u*m,t[n+1]=h*x+f*m+u*p-c*d,t[n+2]=u*x+f*d+c*m-h*p,t[n+3]=f*x-c*p-h*m-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let{_x:i,_y:s,_z:o,_order:a}=t,{cos:c,sin:h}=Math,u=c(i/2),f=c(s/2),p=c(o/2),m=h(i/2),d=h(s/2),x=h(o/2);switch(a){case"XYZ":this._x=m*f*p+u*d*x,this._y=u*d*p-m*f*x,this._z=u*f*x+m*d*p,this._w=u*f*p-m*d*x;break;case"YXZ":this._x=m*f*p+u*d*x,this._y=u*d*p-m*f*x,this._z=u*f*x-m*d*p,this._w=u*f*p+m*d*x;break;case"ZXY":this._x=m*f*p-u*d*x,this._y=u*d*p+m*f*x,this._z=u*f*x+m*d*p,this._w=u*f*p-m*d*x;break;case"ZYX":this._x=m*f*p-u*d*x,this._y=u*d*p+m*f*x,this._z=u*f*x-m*d*p,this._w=u*f*p+m*d*x;break;case"YZX":this._x=m*f*p+u*d*x,this._y=u*d*p+m*f*x,this._z=u*f*x-m*d*p,this._w=u*f*p-m*d*x;break;case"XZY":this._x=m*f*p-u*d*x,this._y=u*d*p-m*f*x,this._z=u*f*x+m*d*p,this._w=u*f*p+m*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],o=n[8],a=n[1],c=n[5],h=n[9],u=n[2],f=n[6],p=n[10],m=i+c+p;if(m>0){let d=0.5/Math.sqrt(m+1);this._w=0.25/d,this._x=(f-h)*d,this._y=(o-u)*d,this._z=(a-s)*d}else if(i>c&&i>p){let d=2*Math.sqrt(1+i-c-p);this._w=(f-h)/d,this._x=0.25*d,this._y=(s+a)/d,this._z=(o+u)/d}else if(c>p){let d=2*Math.sqrt(1+c-i-p);this._w=(o-u)/d,this._x=(s+a)/d,this._y=0.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-i-c);this._w=(a-s)/d,this._x=(o+u)/d,this._y=(h+f)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;if(i<Number.EPSILON)if(i=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=i;else this._x=0,this._y=-t.z,this._z=t.y,this._w=i;else this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let{_x:i,_y:s,_z:o,_w:a}=t,{_x:c,_y:h,_z:u,_w:f}=n;return this._x=i*f+a*c+s*u-o*h,this._y=s*f+a*h+o*c-i*u,this._z=o*f+a*u+i*h-s*c,this._w=a*f-i*c-s*h-o*u,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,o=this._z,a=this._w,c=a*t._w+i*t._x+s*t._y+o*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;let h=1-c*c;if(h<=Number.EPSILON){let d=1-n;return this._w=d*a+n*this._w,this._x=d*i+n*this._x,this._y=d*s+n*this._y,this._z=d*o+n*this._z,this.normalize(),this}let u=Math.sqrt(h),f=Math.atan2(u,c),p=Math.sin((1-n)*f)/u,m=Math.sin(n*f)/u;return this._w=a*p+this._w*m,this._x=i*p+this._x*m,this._y=s*p+this._y*m,this._z=o*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,n=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){if(i===void 0)i=this.z;return this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(pc.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(pc.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*s,this.y=o[1]*n+o[4]*i+o[7]*s,this.z=o[2]*n+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,{x:o,y:a,z:c,w:h}=t,u=2*(a*s-c*i),f=2*(c*n-o*s),p=2*(o*i-a*n);return this.x=n+h*u+a*p-c*f,this.y=i+h*f+c*u-o*p,this.z=s+h*p+o*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s,this.y=o[1]*n+o[5]*i+o[9]*s,this.z=o[2]*n+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let{x:i,y:s,z:o}=t,{x:a,y:c,z:h}=n;return this.x=s*h-o*c,this.y=o*a-i*h,this.z=i*c-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var _a=new O,pc=new Mn;class Tn{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint($n.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint($n.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=$n.copy(n).multiplyScalar(0.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++){if(t.isMesh===!0)t.getVertexPosition(a,$n);else $n.fromBufferAttribute(o,a);$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Wr.copy(t.boundingBox)}else{if(i.boundingBox===null)i.computeBoundingBox();Wr.copy(i.boundingBox)}Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}}let s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;if(t.normal.x>0)n=t.normal.x*this.min.x,i=t.normal.x*this.max.x;else n=t.normal.x*this.max.x,i=t.normal.x*this.min.x;if(t.normal.y>0)n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y;else n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y;if(t.normal.z>0)n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z;else n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z;return n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),Vr.subVectors(this.max,Qs),ds.subVectors(t.a,Qs),ps.subVectors(t.b,Qs),ms.subVectors(t.c,Qs),Si.subVectors(ps,ds),Ei.subVectors(ms,ps),Gi.subVectors(ds,ms);let n=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Gi.z,Gi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Gi.z,0,-Gi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Gi.y,Gi.x,0];if(!ya(n,ds,ps,ms,Vr))return!1;if(n=[1,0,0,0,1,0,0,0,1],!ya(n,ds,ps,ms,Vr))return!1;return Xr.crossVectors(Si,Ei),n=[Xr.x,Xr.y,Xr.z],ya(n,ds,ps,ms,Vr)}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize($n).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var hi=[new O,new O,new O,new O,new O,new O,new O,new O],$n=new O,Wr=new Tn,ds=new O,ps=new O,ms=new O,Si=new O,Ei=new O,Gi=new O,Qs=new O,Vr=new O,Xr=new O,ki=new O;function ya(t,n,i,s,o){for(let a=0,c=t.length-3;a<=c;a+=3){ki.fromArray(t,a);let h=o.x*Math.abs(ki.x)+o.y*Math.abs(ki.y)+o.z*Math.abs(ki.z),u=n.dot(ki),f=i.dot(ki),p=s.dot(ki);if(Math.max(-Math.max(u,f,p),Math.min(u,f,p))>h)return!1}return!0}var Yf=new Tn,er=new O,xa=new O;class zn{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;if(n!==void 0)i.copy(n);else Yf.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);if(n.copy(t),i>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let n=er.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*0.5;this.center.addScaledVector(er,s/i),this.radius+=s}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(xa)),this.expandByPoint(er.copy(t.center).sub(xa));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var ui=new O,va=new O,Yr=new O,Ti=new O,Ma=new O,qr=new O,ba=new O;class Er{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);if(i<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ui.subVectors(t,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(t);return ui.copy(this.origin).addScaledVector(this.direction,n),ui.distanceToSquared(t)}distanceSqToSegment(t,n,i,s){va.copy(t).add(n).multiplyScalar(0.5),Yr.copy(n).sub(t).normalize(),Ti.copy(this.origin).sub(va);let o=t.distanceTo(n)*0.5,a=-this.direction.dot(Yr),c=Ti.dot(this.direction),h=-Ti.dot(Yr),u=Ti.lengthSq(),f=Math.abs(1-a*a),p,m,d,x;if(f>0)if(p=a*h-c,m=a*c-h,x=o*f,p>=0)if(m>=-x)if(m<=x){let v=1/f;p*=v,m*=v,d=p*(p+a*m+2*c)+m*(a*p+m+2*h)+u}else m=o,p=Math.max(0,-(a*m+c)),d=-p*p+m*(m+2*h)+u;else m=-o,p=Math.max(0,-(a*m+c)),d=-p*p+m*(m+2*h)+u;else if(m<=-x)p=Math.max(0,-(-a*o+c)),m=p>0?-o:Math.min(Math.max(-o,-h),o),d=-p*p+m*(m+2*h)+u;else if(m<=x)p=0,m=Math.min(Math.max(-o,-h),o),d=m*(m+2*h)+u;else p=Math.max(0,-(a*o+c)),m=p>0?o:Math.min(Math.max(-o,-h),o),d=-p*p+m*(m+2*h)+u;else m=a>0?-o:o,p=Math.max(0,-(a*m+c)),d=-p*p+m*(m+2*h)+u;if(i)i.copy(this.origin).addScaledVector(this.direction,p);if(s)s.copy(va).addScaledVector(Yr,m);return d}intersectSphere(t,n){ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),s=ui.dot(ui)-i*i,o=t.radius*t.radius;if(s>o)return null;let a=Math.sqrt(o-s),c=i-a,h=i+a;if(h<0)return null;if(c<0)return this.at(h,n);return this.at(c,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);if(i===null)return null;return this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);if(n===0)return!0;if(t.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(t,n){let i,s,o,a,c,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;if(u>=0)i=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u;else i=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u;if(f>=0)o=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f;else o=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f;if(i>a||o>s)return null;if(o>i||isNaN(i))i=o;if(a<s||isNaN(s))s=a;if(p>=0)c=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p;else c=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p;if(i>h||c>s)return null;if(c>i||i!==i)i=c;if(h<s||s!==s)s=h;if(s<0)return null;return this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,n,i,s,o){Ma.subVectors(n,t),qr.subVectors(i,t),ba.crossVectors(Ma,qr);let a=this.direction.dot(ba),c;if(a>0){if(s)return null;c=1}else if(a<0)c=-1,a=-a;else return null;Ti.subVectors(this.origin,t);let h=c*this.direction.dot(qr.crossVectors(Ti,qr));if(h<0)return null;let u=c*this.direction.dot(Ma.cross(Ti));if(u<0)return null;if(h+u>a)return null;let f=-c*Ti.dot(ba);if(f<0)return null;return this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(t,n,i,s,o,a,c,h,u,f,p,m,d,x,v,b){if(xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,n,i,s,o,a,c,h,u,f,p,m,d,x,v,b)}set(t,n,i,s,o,a,c,h,u,f,p,m,d,x,v,b){let _=this.elements;return _[0]=t,_[4]=n,_[8]=i,_[12]=s,_[1]=o,_[5]=a,_[9]=c,_[13]=h,_[2]=u,_[6]=f,_[10]=p,_[14]=m,_[3]=d,_[7]=x,_[11]=v,_[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),o=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,{x:i,y:s,z:o}=t,a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s),f=Math.cos(o),p=Math.sin(o);if(t.order==="XYZ"){let m=a*f,d=a*p,x=c*f,v=c*p;n[0]=h*f,n[4]=-h*p,n[8]=u,n[1]=d+x*u,n[5]=m-v*u,n[9]=-c*h,n[2]=v-m*u,n[6]=x+d*u,n[10]=a*h}else if(t.order==="YXZ"){let m=h*f,d=h*p,x=u*f,v=u*p;n[0]=m+v*c,n[4]=x*c-d,n[8]=a*u,n[1]=a*p,n[5]=a*f,n[9]=-c,n[2]=d*c-x,n[6]=v+m*c,n[10]=a*h}else if(t.order==="ZXY"){let m=h*f,d=h*p,x=u*f,v=u*p;n[0]=m-v*c,n[4]=-a*p,n[8]=x+d*c,n[1]=d+x*c,n[5]=a*f,n[9]=v-m*c,n[2]=-a*u,n[6]=c,n[10]=a*h}else if(t.order==="ZYX"){let m=a*f,d=a*p,x=c*f,v=c*p;n[0]=h*f,n[4]=x*u-d,n[8]=m*u+v,n[1]=h*p,n[5]=v*u+m,n[9]=d*u-x,n[2]=-u,n[6]=c*h,n[10]=a*h}else if(t.order==="YZX"){let m=a*h,d=a*u,x=c*h,v=c*u;n[0]=h*f,n[4]=v-m*p,n[8]=x*p+d,n[1]=p,n[5]=a*f,n[9]=-c*f,n[2]=-u*f,n[6]=d*p+x,n[10]=m-v*p}else if(t.order==="XZY"){let m=a*h,d=a*u,x=c*h,v=c*u;n[0]=h*f,n[4]=-p,n[8]=u*f,n[1]=m*p+v,n[5]=a*f,n[9]=d*p-x,n[2]=x*p-d,n[6]=c*f,n[10]=v*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Kf)}lookAt(t,n,i){let s=this.elements;if(In.subVectors(t,n),In.lengthSq()===0)In.z=1;if(In.normalize(),wi.crossVectors(i,In),wi.lengthSq()===0){if(Math.abs(i.z)===1)In.x+=0.0001;else In.z+=0.0001;In.normalize(),wi.crossVectors(i,In)}return wi.normalize(),Kr.crossVectors(In,wi),s[0]=wi.x,s[4]=Kr.x,s[8]=In.x,s[1]=wi.y,s[5]=Kr.y,s[9]=In.y,s[2]=wi.z,s[6]=Kr.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,a=i[0],c=i[4],h=i[8],u=i[12],f=i[1],p=i[5],m=i[9],d=i[13],x=i[2],v=i[6],b=i[10],_=i[14],y=i[3],T=i[7],g=i[11],E=i[15],L=s[0],P=s[4],F=s[8],X=s[12],R=s[1],A=s[5],H=s[9],j=s[13],re=s[2],Q=s[6],fe=s[10],le=s[14],ye=s[3],Z=s[7],Le=s[11],Oe=s[15];return o[0]=a*L+c*R+h*re+u*ye,o[4]=a*P+c*A+h*Q+u*Z,o[8]=a*F+c*H+h*fe+u*Le,o[12]=a*X+c*j+h*le+u*Oe,o[1]=f*L+p*R+m*re+d*ye,o[5]=f*P+p*A+m*Q+d*Z,o[9]=f*F+p*H+m*fe+d*Le,o[13]=f*X+p*j+m*le+d*Oe,o[2]=x*L+v*R+b*re+_*ye,o[6]=x*P+v*A+b*Q+_*Z,o[10]=x*F+v*H+b*fe+_*Le,o[14]=x*X+v*j+b*le+_*Oe,o[3]=y*L+T*R+g*re+E*ye,o[7]=y*P+T*A+g*Q+E*Z,o[11]=y*F+T*H+g*fe+E*Le,o[15]=y*X+T*j+g*le+E*Oe,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],o=t[12],a=t[1],c=t[5],h=t[9],u=t[13],f=t[2],p=t[6],m=t[10],d=t[14],x=t[3],v=t[7],b=t[11],_=t[15];return x*(+o*h*p-s*u*p-o*c*m+i*u*m+s*c*d-i*h*d)+v*(+n*h*d-n*u*m+o*a*m-s*a*d+s*u*f-o*h*f)+b*(+n*u*p-n*c*d-o*a*p+i*a*d+o*c*f-i*u*f)+_*(-s*c*f-n*h*p+n*c*m+s*a*p-i*a*m+i*h*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;if(t.isVector3)s[12]=t.x,s[13]=t.y,s[14]=t.z;else s[12]=t,s[13]=n,s[14]=i;return this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],h=t[6],u=t[7],f=t[8],p=t[9],m=t[10],d=t[11],x=t[12],v=t[13],b=t[14],_=t[15],y=p*b*u-v*m*u+v*h*d-c*b*d-p*h*_+c*m*_,T=x*m*u-f*b*u-x*h*d+a*b*d+f*h*_-a*m*_,g=f*v*u-x*p*u+x*c*d-a*v*d-f*c*_+a*p*_,E=x*p*h-f*v*h-x*c*m+a*v*m+f*c*b-a*p*b,L=n*y+i*T+s*g+o*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return t[0]=y*P,t[1]=(v*m*o-p*b*o-v*s*d+i*b*d+p*s*_-i*m*_)*P,t[2]=(c*b*o-v*h*o+v*s*u-i*b*u-c*s*_+i*h*_)*P,t[3]=(p*h*o-c*m*o-p*s*u+i*m*u+c*s*d-i*h*d)*P,t[4]=T*P,t[5]=(f*b*o-x*m*o+x*s*d-n*b*d-f*s*_+n*m*_)*P,t[6]=(x*h*o-a*b*o-x*s*u+n*b*u+a*s*_-n*h*_)*P,t[7]=(a*m*o-f*h*o+f*s*u-n*m*u-a*s*d+n*h*d)*P,t[8]=g*P,t[9]=(x*p*o-f*v*o-x*i*d+n*v*d+f*i*_-n*p*_)*P,t[10]=(a*v*o-x*c*o+x*i*u-n*v*u-a*i*_+n*c*_)*P,t[11]=(f*c*o-a*p*o-f*i*u+n*p*u+a*i*d-n*c*d)*P,t[12]=E*P,t[13]=(f*v*s-x*p*s+x*i*m-n*v*m-f*i*b+n*p*b)*P,t[14]=(x*c*s-a*v*s-x*i*h+n*v*h+a*i*b-n*c*b)*P,t[15]=(a*p*s-f*c*s+f*i*h-n*p*h-a*i*m+n*c*m)*P,this}scale(t){let n=this.elements,{x:i,y:s,z:o}=t;return n[0]*=i,n[4]*=s,n[8]*=o,n[1]*=i,n[5]*=s,n[9]*=o,n[2]*=i,n[6]*=s,n[10]*=o,n[3]*=i,n[7]*=s,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1);return this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),o=1-i,{x:a,y:c,z:h}=t,u=o*a,f=o*c;return this.set(u*a+i,u*c-s*h,u*h+s*c,0,u*c+s*h,f*c+i,f*h-s*a,0,u*h-s*c,f*h+s*a,o*h*h+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,{_x:o,_y:a,_z:c,_w:h}=n,u=o+o,f=a+a,p=c+c,m=o*u,d=o*f,x=o*p,v=a*f,b=a*p,_=c*p,y=h*u,T=h*f,g=h*p,{x:E,y:L,z:P}=i;return s[0]=(1-(v+_))*E,s[1]=(d+g)*E,s[2]=(x-T)*E,s[3]=0,s[4]=(d-g)*L,s[5]=(1-(m+_))*L,s[6]=(b+y)*L,s[7]=0,s[8]=(x+T)*P,s[9]=(b-y)*P,s[10]=(1-(m+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,o=gs.set(s[0],s[1],s[2]).length(),a=gs.set(s[4],s[5],s[6]).length(),c=gs.set(s[8],s[9],s[10]).length();if(this.determinant()<0)o=-o;t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let u=1/o,f=1/a,p=1/c;return Jn.elements[0]*=u,Jn.elements[1]*=u,Jn.elements[2]*=u,Jn.elements[4]*=f,Jn.elements[5]*=f,Jn.elements[6]*=f,Jn.elements[8]*=p,Jn.elements[9]*=p,Jn.elements[10]*=p,n.setFromRotationMatrix(Jn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,n,i,s,o,a,c=2000){let h=this.elements,u=2*o/(n-t),f=2*o/(i-s),p=(n+t)/(n-t),m=(i+s)/(i-s),d,x;if(c===2000)d=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(c===2001)d=-a/(a-o),x=-a*o/(a-o);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=f,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,i,s,o,a,c=2000){let h=this.elements,u=1/(n-t),f=1/(i-s),p=1/(a-o),m=(n+t)*u,d=(i+s)*f,x,v;if(c===2000)x=(a+o)*p,v=-2*p;else if(c===2001)x=o*p,v=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*f,h[9]=0,h[13]=-d,h[2]=0,h[6]=0,h[10]=v,h[14]=-x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}var gs=new O,Jn=new xt,qf=new O(0,0,0),Kf=new O(1,1,1),wi=new O,Kr=new O,In=new O,mc=new xt,gc=new Mn;class Hn{constructor(t=0,n=0,i=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,o=s[0],a=s[4],c=s[8],h=s[1],u=s[5],f=s[9],p=s[2],m=s[6],d=s[10];switch(n){case"XYZ":if(this._y=Math.asin(tn(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,o);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-tn(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(c,d),this._z=Math.atan2(h,u);else this._y=Math.atan2(-p,o),this._z=0;break;case"ZXY":if(this._x=Math.asin(tn(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u);else this._y=0,this._z=Math.atan2(h,o);break;case"ZYX":if(this._y=Math.asin(-tn(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(m,d),this._z=Math.atan2(h,o);else this._x=0,this._z=Math.atan2(-a,u);break;case"YZX":if(this._z=Math.asin(tn(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,o);else this._x=0,this._y=Math.atan2(c,d);break;case"XZY":if(this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,o);else this._x=Math.atan2(-f,d),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,i===!0)this._onChangeCallback();return this}setFromQuaternion(t,n,i){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class ol{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var $f=0,_c=new O,_s=new Mn,fi=new xt,$r=new O,tr=new O,Jf=new O,Zf=new Mn,yc=new O(1,0,0),xc=new O(0,1,0),vc=new O(0,0,1),Mc={type:"added"},jf={type:"removed"},ys={type:"childadded",child:null},Sa={type:"childremoved",child:null};class Dt extends Zi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();let t=new O,n=new Hn,i=new Mn,s=new O(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new bt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return _s.setFromAxisAngle(t,n),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,n){return _s.setFromAxisAngle(t,n),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,n){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,n,i){if(t.isVector3)$r.copy(t);else $r.set(t,n,i);let s=this.parent;if(this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)fi.lookAt(tr,$r,this.up);else fi.lookAt($r,tr,this.up);if(this.quaternion.setFromRotationMatrix(fi),s)fi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(fi),this.quaternion.premultiply(_s.invert())}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),ys.child=t,this.dispatchEvent(ys),ys.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);if(n!==-1)t.parent=null,this.children.splice(n,1),t.dispatchEvent(jf),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld);return t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}return}getObjectsByProperty(t,n,i=[]){if(this[t]===n)i.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,Jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;if(n!==null)t(n),n.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(n===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t==="string",i={};if(n)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let s={};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.castShadow===!0)s.castShadow=!0;if(this.receiveShadow===!0)s.receiveShadow=!0;if(this.visible===!1)s.visible=!1;if(this.frustumCulled===!1)s.frustumCulled=!1;if(this.renderOrder!==0)s.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)s.userData=this.userData;if(s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1)s.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)s.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)s.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius};if(this.boundingBox!==null)s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}}function o(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)s.background=this.background.toJSON();else if(this.background.isTexture)s.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)s.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];o(t.shapes,p)}else o(t.shapes,h)}}if(this.isSkinnedMesh){if(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(o(t.materials,this.material[h]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(o(t.animations,h))}}if(n){let c=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),m=a(t.skeletons),d=a(t.animations),x=a(t.nodes);if(c.length>0)i.geometries=c;if(h.length>0)i.materials=h;if(u.length>0)i.textures=u;if(f.length>0)i.images=f;if(p.length>0)i.shapes=p;if(m.length>0)i.skeletons=m;if(d.length>0)i.animations=d;if(x.length>0)i.nodes=x}return i.object=s,i;function a(c){let h=[];for(let u in c){let f=c[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}}Dt.DEFAULT_UP=new O(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new O,di=new O,Ea=new O,pi=new O,xs=new O,vs=new O,bc=new O,Ta=new O,wa=new O,Aa=new O,Ra=new Ft,Ca=new Ft,Pa=new Ft;class Un{constructor(t=new O,n=new O,i=new O){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Zn.subVectors(t,n),s.cross(Zn);let o=s.lengthSq();if(o>0)return s.multiplyScalar(1/Math.sqrt(o));return s.set(0,0,0)}static getBarycoord(t,n,i,s,o){Zn.subVectors(s,n),di.subVectors(i,n),Ea.subVectors(t,n);let a=Zn.dot(Zn),c=Zn.dot(di),h=Zn.dot(Ea),u=di.dot(di),f=di.dot(Ea),p=a*u-c*c;if(p===0)return o.set(0,0,0),null;let m=1/p,d=(u*h-c*f)*m,x=(a*f-c*h)*m;return o.set(1-d-x,x,d)}static containsPoint(t,n,i,s){if(this.getBarycoord(t,n,i,s,pi)===null)return!1;return pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,n,i,s,o,a,c,h){if(this.getBarycoord(t,n,i,s,pi)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(o,pi.x),h.addScaledVector(a,pi.y),h.addScaledVector(c,pi.z),h}static getInterpolatedAttribute(t,n,i,s,o,a){return Ra.setScalar(0),Ca.setScalar(0),Pa.setScalar(0),Ra.fromBufferAttribute(t,n),Ca.fromBufferAttribute(t,i),Pa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ra,o.x),a.addScaledVector(Ca,o.y),a.addScaledVector(Pa,o.z),a}static isFrontFacing(t,n,i,s){return Zn.subVectors(i,n),di.subVectors(t,n),Zn.cross(di).dot(s)<0?!0:!1}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Zn.cross(di).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Un.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,o){return Un.getInterpolation(t,this.a,this.b,this.c,n,i,s,o)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,o=this.c,a,c;xs.subVectors(s,i),vs.subVectors(o,i),Ta.subVectors(t,i);let h=xs.dot(Ta),u=vs.dot(Ta);if(h<=0&&u<=0)return n.copy(i);wa.subVectors(t,s);let f=xs.dot(wa),p=vs.dot(wa);if(f>=0&&p<=f)return n.copy(s);let m=h*p-f*u;if(m<=0&&h>=0&&f<=0)return a=h/(h-f),n.copy(i).addScaledVector(xs,a);Aa.subVectors(t,o);let d=xs.dot(Aa),x=vs.dot(Aa);if(x>=0&&d<=x)return n.copy(o);let v=d*u-h*x;if(v<=0&&u>=0&&x<=0)return c=u/(u-x),n.copy(i).addScaledVector(vs,c);let b=f*x-d*p;if(b<=0&&p-f>=0&&d-x>=0)return bc.subVectors(o,s),c=(p-f)/(p-f+(d-x)),n.copy(s).addScaledVector(bc,c);let _=1/(b+v+m);return a=v*_,c=m*_,n.copy(i).addScaledVector(xs,a).addScaledVector(vs,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function Ia(t,n,i){if(i<0)i+=1;if(i>1)i-=1;if(i<0.16666666666666666)return t+(n-t)*6*i;if(i<0.5)return n;if(i<0.6666666666666666)return t+(n-t)*6*(0.6666666666666666-i);return t}class De{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;if(s&&s.isColor)this.copy(s);else if(typeof s==="number")this.setHex(s);else if(typeof s==="string")this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Rt.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=Rt.workingColorSpace){return this.r=t,this.g=n,this.b=i,Rt.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=Rt.workingColorSpace){if(t=il(t,1),n=tn(n,0,1),i=tn(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=0.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=Ia(a,o,t+0.3333333333333333),this.g=Ia(a,o,t),this.b=Ia(a,o,t-0.3333333333333333)}return Rt.toWorkingColorSpace(this,s),this}setStyle(t,n="srgb"){function i(o){if(o===void 0)return;if(parseFloat(o)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);else if(a===6)return this.setHex(parseInt(o,16),n);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n="srgb"){let i=Uh[t.toLowerCase()];if(i!==void 0)this.setHex(i,n);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Rt.fromWorkingColorSpace(dn.copy(this),t),Math.round(tn(dn.r*255,0,255))*65536+Math.round(tn(dn.g*255,0,255))*256+Math.round(tn(dn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Rt.workingColorSpace){Rt.fromWorkingColorSpace(dn.copy(this),n);let{r:i,g:s,b:o}=dn,a=Math.max(i,s,o),c=Math.min(i,s,o),h,u,f=(c+a)/2;if(c===a)h=0,u=0;else{let p=a-c;switch(u=f<=0.5?p/(a+c):p/(2-a-c),a){case i:h=(s-o)/p+(s<o?6:0);break;case s:h=(o-i)/p+2;break;case o:h=(i-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,n=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(dn.copy(this),n),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t="srgb"){Rt.fromWorkingColorSpace(dn.copy(this),t);let{r:n,g:i,b:s}=dn;if(t!=="srgb")return`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+n,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ai),t.getHSL(Jr);let i=dr(Ai.h,Jr.h,n),s=dr(Ai.s,Jr.s,n),o=dr(Ai.l,Jr.l,n);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*s,this.g=o[1]*n+o[4]*i+o[7]*s,this.b=o[2]*n+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var dn=new De;De.NAMES=Uh;var Qf=0;class Fn extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Bn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(s&&s.isColor)s.set(i);else if(s&&s.isVector3&&(i&&i.isVector3))s.copy(i);else this[n]=i}}toJSON(t){let n=t===void 0||typeof t==="string";if(n)t={textures:{},images:{}};let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.color&&this.color.isColor)i.color=this.color.getHex();if(this.roughness!==void 0)i.roughness=this.roughness;if(this.metalness!==void 0)i.metalness=this.metalness;if(this.sheen!==void 0)i.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)i.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)i.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)i.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)i.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)i.specular=this.specular.getHex();if(this.specularIntensity!==void 0)i.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)i.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)i.shininess=this.shininess;if(this.clearcoat!==void 0)i.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)i.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)i.dispersion=this.dispersion;if(this.iridescence!==void 0)i.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)i.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)i.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)i.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)i.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)i.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)i.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)i.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)i.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)i.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)i.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)i.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)i.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)i.combine=this.combine}if(this.envMapRotation!==void 0)i.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)i.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)i.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)i.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)i.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)i.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)i.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)i.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)i.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)i.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)i.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)i.size=this.size;if(this.shadowSide!==null)i.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)i.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)i.blending=this.blending;if(this.side!==0)i.side=this.side;if(this.vertexColors===!0)i.vertexColors=!0;if(this.opacity<1)i.opacity=this.opacity;if(this.transparent===!0)i.transparent=!0;if(this.blendSrc!==204)i.blendSrc=this.blendSrc;if(this.blendDst!==205)i.blendDst=this.blendDst;if(this.blendEquation!==100)i.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)i.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)i.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)i.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)i.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)i.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)i.depthFunc=this.depthFunc;if(this.depthTest===!1)i.depthTest=this.depthTest;if(this.depthWrite===!1)i.depthWrite=this.depthWrite;if(this.colorWrite===!1)i.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)i.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)i.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)i.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)i.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)i.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)i.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)i.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)i.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)i.rotation=this.rotation;if(this.polygonOffset===!0)i.polygonOffset=!0;if(this.polygonOffsetFactor!==0)i.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)i.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)i.linewidth=this.linewidth;if(this.dashSize!==void 0)i.dashSize=this.dashSize;if(this.gapSize!==void 0)i.gapSize=this.gapSize;if(this.scale!==void 0)i.scale=this.scale;if(this.dithering===!0)i.dithering=!0;if(this.alphaTest>0)i.alphaTest=this.alphaTest;if(this.alphaHash===!0)i.alphaHash=!0;if(this.alphaToCoverage===!0)i.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)i.premultipliedAlpha=!0;if(this.forceSinglePass===!0)i.forceSinglePass=!0;if(this.wireframe===!0)i.wireframe=!0;if(this.wireframeLinewidth>1)i.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")i.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")i.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)i.flatShading=!0;if(this.visible===!1)i.visible=!1;if(this.toneMapped===!1)i.toneMapped=!1;if(this.fog===!1)i.fog=!1;if(Object.keys(this.userData).length>0)i.userData=this.userData;function s(o){let a=[];for(let c in o){let h=o[c];delete h.metadata,a.push(h)}return a}if(n){let o=s(t.textures),a=s(t.images);if(o.length>0)i.textures=o;if(a.length>0)i.images=a}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=Array(s);for(let o=0;o!==s;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pn extends Fn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var jt=new O,Zr=new be;class kt{constructor(t,n,i=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Zr.fromBufferAttribute(this,n),Zr.applyMatrix3(t),this.setXY(n,Zr.x,Zr.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyMatrix3(t),this.setXYZ(n,jt.x,jt.y,jt.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyMatrix4(t),this.setXYZ(n,jt.x,jt.y,jt.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyNormalMatrix(t),this.setXYZ(n,jt.x,jt.y,jt.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.transformDirection(t),this.setXYZ(n,jt.x,jt.y,jt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];if(this.normalized)i=jn(i,this.array);return i}setComponent(t,n,i){if(this.normalized)i=zt(i,this.array);return this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];if(this.normalized)n=jn(n,this.array);return n}setX(t,n){if(this.normalized)n=zt(n,this.array);return this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];if(this.normalized)n=jn(n,this.array);return n}setY(t,n){if(this.normalized)n=zt(n,this.array);return this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];if(this.normalized)n=jn(n,this.array);return n}setZ(t,n){if(this.normalized)n=zt(n,this.array);return this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];if(this.normalized)n=jn(n,this.array);return n}setW(t,n){if(this.normalized)n=zt(n,this.array);return this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){if(t*=this.itemSize,this.normalized)n=zt(n,this.array),i=zt(i,this.array);return this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){if(t*=this.itemSize,this.normalized)n=zt(n,this.array),i=zt(i,this.array),s=zt(s,this.array);return this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,o){if(t*=this.itemSize,this.normalized)n=zt(n,this.array),i=zt(i,this.array),s=zt(s,this.array),o=zt(o,this.array);return this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class al extends kt{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class ll extends kt{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class wt extends kt{constructor(t,n,i){super(new Float32Array(t),n,i)}}var ed=0,Dn=new xt,La=new Dt,Ms=new O,Ln=new Tn,nr=new Tn,an=new O;class Gt extends Zi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Fh(t))?ll:al)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(t),n.needsUpdate=!0;let i=this.attributes.normal;if(i!==void 0){let o=new bt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;if(s!==void 0)s.transformDirection(t),s.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,n,i){return Dn.makeTranslation(t,n,i),this.applyMatrix4(Dn),this}scale(t,n,i){return Dn.makeScale(t,n,i),this.applyMatrix4(Dn),this}lookAt(t){return La.lookAt(t),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{for(let i=0,s=n.count;i<s;i++){let o=t[i];n.setXYZ(i,o.x,o.y,o.z||0)}if(t.length>n.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Tn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let o=n[i];if(Ln.setFromBufferAttribute(o),this.morphTargetsRelative)an.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(an);else this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new zn;let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){let c=n[o];if(nr.setFromBufferAttribute(c),this.morphTargetsRelative)an.addVectors(Ln.min,nr.min),Ln.expandByPoint(an),an.addVectors(Ln.max,nr.max),Ln.expandByPoint(an);else Ln.expandByPoint(nr.min),Ln.expandByPoint(nr.max)}Ln.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)an.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(an));if(n)for(let o=0,a=n.length;o<a;o++){let c=n[o],h=this.morphTargetsRelative;for(let u=0,f=c.count;u<f;u++){if(an.fromBufferAttribute(c,u),h)Ms.fromBufferAttribute(t,u),an.add(Ms);s=Math.max(s,i.distanceToSquared(an))}}if(this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:i,normal:s,uv:o}=n;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),c=[],h=[];for(let F=0;F<i.count;F++)c[F]=new O,h[F]=new O;let u=new O,f=new O,p=new O,m=new be,d=new be,x=new be,v=new O,b=new O;function _(F,X,R){u.fromBufferAttribute(i,F),f.fromBufferAttribute(i,X),p.fromBufferAttribute(i,R),m.fromBufferAttribute(o,F),d.fromBufferAttribute(o,X),x.fromBufferAttribute(o,R),f.sub(u),p.sub(u),d.sub(m),x.sub(m);let A=1/(d.x*x.y-x.x*d.y);if(!isFinite(A))return;v.copy(f).multiplyScalar(x.y).addScaledVector(p,-d.y).multiplyScalar(A),b.copy(p).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(A),c[F].add(v),c[X].add(v),c[R].add(v),h[F].add(b),h[X].add(b),h[R].add(b)}let y=this.groups;if(y.length===0)y=[{start:0,count:t.count}];for(let F=0,X=y.length;F<X;++F){let R=y[F],{start:A,count:H}=R;for(let j=A,re=A+H;j<re;j+=3)_(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let T=new O,g=new O,E=new O,L=new O;function P(F){E.fromBufferAttribute(s,F),L.copy(E);let X=c[F];T.copy(X),T.sub(E.multiplyScalar(E.dot(X))).normalize(),g.crossVectors(L,X);let A=g.dot(h[F])<0?-1:1;a.setXYZW(F,T.x,T.y,T.z,A)}for(let F=0,X=y.length;F<X;++F){let R=y[F],{start:A,count:H}=R;for(let j=A,re=A+H;j<re;j+=3)P(t.getX(j+0)),P(t.getX(j+1)),P(t.getX(j+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new O,o=new O,a=new O,c=new O,h=new O,u=new O,f=new O,p=new O;if(t)for(let m=0,d=t.count;m<d;m+=3){let x=t.getX(m+0),v=t.getX(m+1),b=t.getX(m+2);s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,v),a.fromBufferAttribute(n,b),f.subVectors(a,o),p.subVectors(s,o),f.cross(p),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,b),c.add(f),h.add(f),u.add(f),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(v,h.x,h.y,h.z),i.setXYZ(b,u.x,u.y,u.z)}else for(let m=0,d=n.count;m<d;m+=3)s.fromBufferAttribute(n,m+0),o.fromBufferAttribute(n,m+1),a.fromBufferAttribute(n,m+2),f.subVectors(a,o),p.subVectors(s,o),f.cross(p),i.setXYZ(m+0,f.x,f.y,f.z),i.setXYZ(m+1,f.x,f.y,f.z),i.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)an.fromBufferAttribute(t,n),an.normalize(),t.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:f,normalized:p}=c,m=new u.constructor(h.length*f),d=0,x=0;for(let v=0,b=h.length;v<b;v++){if(c.isInterleavedBufferAttribute)d=h[v]*c.data.stride+c.offset;else d=h[v]*f;for(let _=0;_<f;_++)m[x++]=u[d++]}return new kt(m,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new Gt,i=this.index.array,s=this.attributes;for(let c in s){let h=s[c],u=t(h,i);n.setAttribute(c,u)}let o=this.morphAttributes;for(let c in o){let h=[],u=o[c];for(let f=0,p=u.length;f<p;f++){let m=u[f],d=t(m,i);h.push(d)}n.morphAttributes[c]=h}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let n=this.index;if(n!==null)t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},o=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,m=u.length;p<m;p++){let d=u[p];f.push(d.toJSON(t.data))}if(f.length>0)s[h]=f,o=!0}if(o)t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;if(i!==null)this.setIndex(i.clone(n));let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(n))}let o=t.morphAttributes;for(let u in o){let f=[],p=o[u];for(let m=0,d=p.length;m<d;m++)f.push(p[m].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Sc=new xt,Wi=new Er,jr=new zn,Ec=new O,Qr=new O,eo=new O,to=new O,Fa=new O,no=new O,Tc=new O,io=new O;class se extends Dt{constructor(t=new Gt,n=new pn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){if(super.copy(t,n),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){no.set(0,0,0);for(let h=0,u=o.length;h<u;h++){let f=c[h],p=o[h];if(f===0)continue;if(Fa.fromBufferAttribute(p,t),a)no.addScaledVector(Fa,f);else no.addScaledVector(Fa.sub(n),f)}n.add(no)}return n}raycast(t,n){let i=this.geometry,s=this.material,o=this.matrixWorld;if(s===void 0)return;if(i.boundingSphere===null)i.computeBoundingSphere();if(jr.copy(i.boundingSphere),jr.applyMatrix4(o),Wi.copy(t.ray).recast(t.near),jr.containsPoint(Wi.origin)===!1){if(Wi.intersectSphere(jr,Ec)===null)return;if(Wi.origin.distanceToSquared(Ec)>(t.far-t.near)**2)return}if(Sc.copy(o).invert(),Wi.copy(t.ray).applyMatrix4(Sc),i.boundingBox!==null){if(Wi.intersectsBox(i.boundingBox)===!1)return}this._computeIntersections(t,n,Wi)}_computeIntersections(t,n,i){let s,o=this.geometry,a=this.material,c=o.index,h=o.attributes.position,u=o.attributes.uv,f=o.attributes.uv1,p=o.attributes.normal,{groups:m,drawRange:d}=o;if(c!==null)if(Array.isArray(a))for(let x=0,v=m.length;x<v;x++){let b=m[x],_=a[b.materialIndex],y=Math.max(b.start,d.start),T=Math.min(c.count,Math.min(b.start+b.count,d.start+d.count));for(let g=y,E=T;g<E;g+=3){let L=c.getX(g),P=c.getX(g+1),F=c.getX(g+2);if(s=so(this,_,t,i,u,f,p,L,P,F),s)s.faceIndex=Math.floor(g/3),s.face.materialIndex=b.materialIndex,n.push(s)}}else{let x=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let b=x,_=v;b<_;b+=3){let y=c.getX(b),T=c.getX(b+1),g=c.getX(b+2);if(s=so(this,a,t,i,u,f,p,y,T,g),s)s.faceIndex=Math.floor(b/3),n.push(s)}}else if(h!==void 0)if(Array.isArray(a))for(let x=0,v=m.length;x<v;x++){let b=m[x],_=a[b.materialIndex],y=Math.max(b.start,d.start),T=Math.min(h.count,Math.min(b.start+b.count,d.start+d.count));for(let g=y,E=T;g<E;g+=3){let L=g,P=g+1,F=g+2;if(s=so(this,_,t,i,u,f,p,L,P,F),s)s.faceIndex=Math.floor(g/3),s.face.materialIndex=b.materialIndex,n.push(s)}}else{let x=Math.max(0,d.start),v=Math.min(h.count,d.start+d.count);for(let b=x,_=v;b<_;b+=3){let y=b,T=b+1,g=b+2;if(s=so(this,a,t,i,u,f,p,y,T,g),s)s.faceIndex=Math.floor(b/3),n.push(s)}}}}function td(t,n,i,s,o,a,c,h){let u;if(n.side===1)u=s.intersectTriangle(c,a,o,!0,h);else u=s.intersectTriangle(o,a,c,n.side===0,h);if(u===null)return null;io.copy(h),io.applyMatrix4(t.matrixWorld);let f=i.ray.origin.distanceTo(io);if(f<i.near||f>i.far)return null;return{distance:f,point:io.clone(),object:t}}function so(t,n,i,s,o,a,c,h,u,f){t.getVertexPosition(h,Qr),t.getVertexPosition(u,eo),t.getVertexPosition(f,to);let p=td(t,n,i,s,Qr,eo,to,Tc);if(p){let m=new O;if(Un.getBarycoord(Tc,Qr,eo,to,m),o)p.uv=Un.getInterpolatedAttribute(o,h,u,f,m,new be);if(a)p.uv1=Un.getInterpolatedAttribute(a,h,u,f,m,new be);if(c){if(p.normal=Un.getInterpolatedAttribute(c,h,u,f,m,new O),p.normal.dot(s.direction)>0)p.normal.multiplyScalar(-1)}let d={a:h,b:u,c:f,normal:new O,materialIndex:0};Un.getNormal(Qr,eo,to,d.normal),p.face=d,p.barycoord=m}return p}class Ye extends Gt{constructor(t=1,n=1,i=1,s=1,o=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};let c=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);let h=[],u=[],f=[],p=[],m=0,d=0;x("z","y","x",-1,-1,i,n,t,a,o,0),x("z","y","x",1,-1,i,n,-t,a,o,1),x("x","z","y",1,1,t,i,n,s,a,2),x("x","z","y",1,-1,t,i,-n,s,a,3),x("x","y","z",1,-1,t,n,i,s,o,4),x("x","y","z",-1,-1,t,n,-i,s,o,5),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(p,2));function x(v,b,_,y,T,g,E,L,P,F,X){let R=g/P,A=E/F,H=g/2,j=E/2,re=L/2,Q=P+1,fe=F+1,le=0,ye=0,Z=new O;for(let Le=0;Le<fe;Le++){let Oe=Le*A-j;for(let st=0;st<Q;st++){let vt=st*R-H;Z[v]=vt*y,Z[b]=Oe*T,Z[_]=re,u.push(Z.x,Z.y,Z.z),Z[v]=0,Z[b]=0,Z[_]=L>0?1:-1,f.push(Z.x,Z.y,Z.z),p.push(st/P),p.push(1-Le/F),le+=1}}for(let Le=0;Le<F;Le++)for(let Oe=0;Oe<P;Oe++){let st=m+Oe+Q*Le,vt=m+Oe+Q*(Le+1),me=m+(Oe+1)+Q*(Le+1),we=m+(Oe+1)+Q*Le;h.push(st,vt,we),h.push(vt,me,we),ye+=6}c.addGroup(d,ye,X),d+=ye,m+=le}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(t){let n={};for(let i in t){n[i]={};for(let s in t[i]){let o=t[i][s];if(o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion))if(o.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[i][s]=null;else n[i][s]=o.clone();else if(Array.isArray(o))n[i][s]=o.slice();else n[i][s]=o}}return n}function vn(t){let n={};for(let i=0;i<t.length;i++){let s=Ns(t[i]);for(let o in s)n[o]=s[o]}return n}function nd(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}function Bh(t){let n=t.getRenderTarget();if(n===null)return t.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return Rt.workingColorSpace}var id={clone:Ns,merge:vn},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Fn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;if(a&&a.isTexture)n.uniforms[s]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)n.uniforms[s]={type:"c",value:a.getHex()};else if(a&&a.isVector2)n.uniforms[s]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)n.uniforms[s]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)n.uniforms[s]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)n.uniforms[s]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)n.uniforms[s]={type:"m4",value:a.toArray()};else n.uniforms[s]={value:a}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)if(this.extensions[s]===!0)i[s]=!0;if(Object.keys(i).length>0)n.extensions=i;return n}}class cl extends Dt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=2000}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Ri=new O,wc=new be,Ac=new be;class nn extends cl{constructor(t=50,n=1,i=0.1,s=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=0.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fr*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(fr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ri.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,n){return this.getViewBounds(t,wc,Ac),n.subVectors(Ac,wc)}setViewOffset(t,n,i,s,o,a){if(this.aspect=t/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(fr*0.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,o=-0.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=a;o+=a.offsetX*s/h,n-=a.offsetY*i/u,s*=a.width/h,i*=a.height/u}let c=this.filmOffset;if(c!==0)o+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(o,o+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}var bs=-90,Ss=1;class Hh extends Dt{constructor(t,n,i){super();this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(bs,Ss,t,n);s.layers=this.layers,this.add(s);let o=new nn(bs,Ss,t,n);o.layers=this.layers,this.add(o);let a=new nn(bs,Ss,t,n);a.layers=this.layers,this.add(a);let c=new nn(bs,Ss,t,n);c.layers=this.layers,this.add(c);let h=new nn(bs,Ss,t,n);h.layers=this.layers,this.add(h);let u=new nn(bs,Ss,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,o,a,c,h]=n;for(let u of n)this.remove(u);if(t===2000)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[o,a,c,h,u,f]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,o),t.setRenderTarget(i,1,s),t.render(n,a),t.setRenderTarget(i,2,s),t.render(n,c),t.setRenderTarget(i,3,s),t.render(n,h),t.setRenderTarget(i,4,s),t.render(n,u),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(n,f),t.setRenderTarget(p,m,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class hl extends Qt{constructor(t,n,i,s,o,a,c,h,u,f){t=t!==void 0?t:[],n=n!==void 0?n:301;super(t,n,i,s,o,a,c,h,u,f);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zh extends Ii{constructor(t=1,n={}){super(t,t,n);this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new hl(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),o=new Qn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});o.uniforms.tEquirect.value=n;let a=new se(s,o),c=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new Hh(1,10,this).update(t,a),n.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,n,i,s){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(o)}}var Na=new O,od=new O,ad=new bt;class Ci{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Na.subVectors(i,n).cross(od.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Na),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return n.copy(t.start);return null}let o=-(t.start.dot(this.normal)+this.constant)/s;if(o<0||o>1)return null;return n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||ad.getNormalMatrix(t),s=this.coplanarPoint(Na).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Vi=new zn,ro=new O;class Io{constructor(t=new Ci,n=new Ci,i=new Ci,s=new Ci,o=new Ci,a=new Ci){this.planes=[t,n,i,s,o,a]}set(t,n,i,s,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(s),c[4].copy(o),c[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=2000){let i=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],h=s[3],u=s[4],f=s[5],p=s[6],m=s[7],d=s[8],x=s[9],v=s[10],b=s[11],_=s[12],y=s[13],T=s[14],g=s[15];if(i[0].setComponents(h-o,m-u,b-d,g-_).normalize(),i[1].setComponents(h+o,m+u,b+d,g+_).normalize(),i[2].setComponents(h+a,m+f,b+x,g+y).normalize(),i[3].setComponents(h-a,m-f,b-x,g-y).normalize(),i[4].setComponents(h-c,m-p,b-v,g-T).normalize(),n===2000)i[5].setComponents(h+c,m+p,b+v,g+T).normalize();else if(n===2001)i[5].setComponents(c,p,v,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let n=t.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();Vi.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=0.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gh(){let t=null,n=!1,i=null,s=null;function o(a,c){i(a,c),s=t.requestAnimationFrame(o)}return{start:function(){if(n===!0)return;if(i===null)return;s=t.requestAnimationFrame(o),n=!0},stop:function(){t.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(a){i=a},setContext:function(a){t=a}}}function ld(t){let n=new WeakMap;function i(h,u){let{array:f,usage:p}=h,m=f.byteLength,d=t.createBuffer();t.bindBuffer(u,d),t.bufferData(u,f,p),h.onUploadCallback();let x;if(f instanceof Float32Array)x=t.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=t.SHORT;else if(f instanceof Uint32Array)x=t.UNSIGNED_INT;else if(f instanceof Int32Array)x=t.INT;else if(f instanceof Int8Array)x=t.BYTE;else if(f instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,u,f){let{array:p,updateRanges:m}=u;if(t.bindBuffer(f,h),m.length===0)t.bufferSubData(f,0,p);else{m.sort((x,v)=>x.start-v.start);let d=0;for(let x=1;x<m.length;x++){let v=m[d],b=m[x];if(b.start<=v.start+v.count+1)v.count=Math.max(v.count,b.start+b.count-v.start);else++d,m[d]=b}m.length=d+1;for(let x=0,v=m.length;x<v;x++){let b=m[x];t.bufferSubData(f,b.start*p.BYTES_PER_ELEMENT,p,b.start,b.count)}u.clearUpdateRanges()}u.onUploadCallback()}function o(h){if(h.isInterleavedBufferAttribute)h=h.data;return n.get(h)}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=n.get(h);if(u)t.deleteBuffer(u.buffer),n.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let p=n.get(h);if(!p||p.version<h.version)n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let f=n.get(h);if(f===void 0)n.set(h,i(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,h,u),f.version=h.version}}return{get:o,remove:a,update:c}}class bn extends Gt{constructor(t=1,n=1,i=1,s=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let o=t/2,a=n/2,c=Math.floor(i),h=Math.floor(s),u=c+1,f=h+1,p=t/c,m=n/h,d=[],x=[],v=[],b=[];for(let _=0;_<f;_++){let y=_*m-a;for(let T=0;T<u;T++){let g=T*p-o;x.push(g,-y,0),v.push(0,0,1),b.push(T/c),b.push(1-_/h)}}for(let _=0;_<h;_++)for(let y=0;y<c;y++){let T=y+u*_,g=y+u*(_+1),E=y+1+u*(_+1),L=y+1+u*_;d.push(T,g,L),d.push(g,E,L)}this.setIndex(d),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nd=`vec3 transformedNormal = objectNormal;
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
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,ap=`struct PhysicalMaterial {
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
}`,lp=`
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
#endif`;var cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
}`,gm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`,Tm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,Pm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Lm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Nm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:fd,alphatest_fragment:dd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:yd,begin_vertex:xd,beginnormal_vertex:vd,bsdfs:Md,iridescence_fragment:bd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Ad,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Pd,color_vertex:Id,common:Ld,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Nd,displacementmap_pars_vertex:Od,displacementmap_vertex:Dd,emissivemap_fragment:Ud,emissivemap_pars_fragment:Bd,colorspace_fragment:Hd,colorspace_pars_fragment:zd,envmap_fragment:Gd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Wd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:tp,envmap_vertex:Xd,fog_vertex:Yd,fog_pars_vertex:qd,fog_fragment:Kd,fog_pars_fragment:$d,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:Zd,lights_lambert_fragment:jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:ep,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:sp,lights_phong_pars_fragment:rp,lights_physical_fragment:op,lights_physical_pars_fragment:ap,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:hp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:pp,map_fragment:mp,map_pars_fragment:gp,map_particle_fragment:_p,map_particle_pars_fragment:yp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:vp,morphinstance_vertex:Mp,morphcolor_vertex:bp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Tp,normal_fragment_begin:wp,normal_fragment_maps:Ap,normal_pars_fragment:Rp,normal_pars_vertex:Cp,normal_vertex:Pp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Np,iridescence_pars_fragment:Op,opaque_fragment:Dp,packing:Up,premultiplied_alpha_fragment:Bp,project_vertex:Hp,dithering_fragment:zp,dithering_pars_fragment:Gp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Xp,shadowmap_vertex:Yp,shadowmask_pars_fragment:qp,skinbase_vertex:Kp,skinning_pars_vertex:$p,skinning_vertex:Jp,skinnormal_vertex:Zp,specularmap_fragment:jp,specularmap_pars_fragment:Qp,tonemapping_fragment:em,tonemapping_pars_fragment:tm,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:om,worldpos_vertex:am,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:fm,cube_frag:dm,depth_vert:pm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:_m,equirect_vert:ym,equirect_frag:xm,linedashed_vert:vm,linedashed_frag:Mm,meshbasic_vert:bm,meshbasic_frag:Sm,meshlambert_vert:Em,meshlambert_frag:Tm,meshmatcap_vert:wm,meshmatcap_frag:Am,meshnormal_vert:Rm,meshnormal_frag:Cm,meshphong_vert:Pm,meshphong_frag:Im,meshphysical_vert:Lm,meshphysical_frag:Fm,meshtoon_vert:Nm,meshtoon_frag:Om,points_vert:Dm,points_frag:Um,shadow_vert:Bm,shadow_frag:Hm,sprite_vert:zm,sprite_frag:Gm},ze={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new be(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},ri={basic:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new De(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:vn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:vn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new De(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:vn([ze.points,ze.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:vn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:vn([ze.common,ze.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:vn([ze.sprite,ze.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:vn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:vn([ze.lights,ze.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};ri.physical={uniforms:vn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var oo={r:0,b:0,g:0},Xi=new Hn,km=new xt;function Wm(t,n,i,s,o,a,c){let h=new De(0),u=a===!0?0:1,f,p,m=null,d=0,x=null;function v(T){let g=T.isScene===!0?T.background:null;if(g&&g.isTexture)g=(T.backgroundBlurriness>0?i:n).get(g);return g}function b(T){let g=!1,E=v(T);if(E===null)y(h,u);else if(E&&E.isColor)y(E,1),g=!0;let L=t.xr.getEnvironmentBlendMode();if(L==="additive")s.buffers.color.setClear(0,0,0,1,c);else if(L==="alpha-blend")s.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||g)s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function _(T,g){let E=v(g);if(E&&(E.isCubeTexture||E.mapping===306)){if(p===void 0)p=new se(new Ye(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ns(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p);if(Xi.copy(g.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1)Xi.y*=-1,Xi.z*=-1;if(p.material.uniforms.envMap.value=E,p.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(Xi)),p.material.toneMapped=Rt.getTransfer(E.colorSpace)!=="srgb",m!==E||d!==E.version||x!==t.toneMapping)p.material.needsUpdate=!0,m=E,d=E.version,x=t.toneMapping;p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null)}else if(E&&E.isTexture){if(f===void 0)f=new se(new bn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ns(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f);if(f.material.uniforms.t2D.value=E,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.toneMapped=Rt.getTransfer(E.colorSpace)!=="srgb",E.matrixAutoUpdate===!0)E.updateMatrix();if(f.material.uniforms.uvTransform.value.copy(E.matrix),m!==E||d!==E.version||x!==t.toneMapping)f.material.needsUpdate=!0,m=E,d=E.version,x=t.toneMapping;f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)}}function y(T,g){T.getRGB(oo,Bh(t)),s.buffers.color.setClear(oo.r,oo.g,oo.b,g,c)}return{getClearColor:function(){return h},setClearColor:function(T,g=1){h.set(T),u=g,y(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(T){u=T,y(h,u)},render:b,addToRenderList:_}}function Vm(t,n){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),s={},o=d(null),a=o,c=!1;function h(A,H,j,re,Q){let fe=!1,le=m(re,j,H);if(a!==le)a=le,f(a.object);if(fe=x(A,re,j,Q),fe)v(A,re,j,Q);if(Q!==null)n.update(Q,t.ELEMENT_ARRAY_BUFFER);if(fe||c){if(c=!1,E(A,H,j,re),Q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer)}}function u(){return t.createVertexArray()}function f(A){return t.bindVertexArray(A)}function p(A){return t.deleteVertexArray(A)}function m(A,H,j){let re=j.wireframe===!0,Q=s[A.id];if(Q===void 0)Q={},s[A.id]=Q;let fe=Q[H.id];if(fe===void 0)fe={},Q[H.id]=fe;let le=fe[re];if(le===void 0)le=d(u()),fe[re]=le;return le}function d(A){let H=[],j=[],re=[];for(let Q=0;Q<i;Q++)H[Q]=0,j[Q]=0,re[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:j,attributeDivisors:re,object:A,attributes:{},index:null}}function x(A,H,j,re){let Q=a.attributes,fe=H.attributes,le=0,ye=j.getAttributes();for(let Z in ye)if(ye[Z].location>=0){let Oe=Q[Z],st=fe[Z];if(st===void 0){if(Z==="instanceMatrix"&&A.instanceMatrix)st=A.instanceMatrix;if(Z==="instanceColor"&&A.instanceColor)st=A.instanceColor}if(Oe===void 0)return!0;if(Oe.attribute!==st)return!0;if(st&&Oe.data!==st.data)return!0;le++}if(a.attributesNum!==le)return!0;if(a.index!==re)return!0;return!1}function v(A,H,j,re){let Q={},fe=H.attributes,le=0,ye=j.getAttributes();for(let Z in ye)if(ye[Z].location>=0){let Oe=fe[Z];if(Oe===void 0){if(Z==="instanceMatrix"&&A.instanceMatrix)Oe=A.instanceMatrix;if(Z==="instanceColor"&&A.instanceColor)Oe=A.instanceColor}let st={};if(st.attribute=Oe,Oe&&Oe.data)st.data=Oe.data;Q[Z]=st,le++}a.attributes=Q,a.attributesNum=le,a.index=re}function b(){let A=a.newAttributes;for(let H=0,j=A.length;H<j;H++)A[H]=0}function _(A){y(A,0)}function y(A,H){let j=a.newAttributes,re=a.enabledAttributes,Q=a.attributeDivisors;if(j[A]=1,re[A]===0)t.enableVertexAttribArray(A),re[A]=1;if(Q[A]!==H)t.vertexAttribDivisor(A,H),Q[A]=H}function T(){let A=a.newAttributes,H=a.enabledAttributes;for(let j=0,re=H.length;j<re;j++)if(H[j]!==A[j])t.disableVertexAttribArray(j),H[j]=0}function g(A,H,j,re,Q,fe,le){if(le===!0)t.vertexAttribIPointer(A,H,j,Q,fe);else t.vertexAttribPointer(A,H,j,re,Q,fe)}function E(A,H,j,re){b();let Q=re.attributes,fe=j.getAttributes(),le=H.defaultAttributeValues;for(let ye in fe){let Z=fe[ye];if(Z.location>=0){let Le=Q[ye];if(Le===void 0){if(ye==="instanceMatrix"&&A.instanceMatrix)Le=A.instanceMatrix;if(ye==="instanceColor"&&A.instanceColor)Le=A.instanceColor}if(Le!==void 0){let Oe=Le.normalized,st=Le.itemSize,vt=n.get(Le);if(vt===void 0)continue;let{buffer:me,type:we,bytesPerElement:Qe}=vt,Ke=we===t.INT||we===t.UNSIGNED_INT||Le.gpuType===1013;if(Le.isInterleavedBufferAttribute){let B=Le.data,ie=B.stride,xe=Le.offset;if(B.isInstancedInterleavedBuffer){for(let G=0;G<Z.locationSize;G++)y(Z.location+G,B.meshPerAttribute);if(A.isInstancedMesh!==!0&&re._maxInstanceCount===void 0)re._maxInstanceCount=B.meshPerAttribute*B.count}else for(let G=0;G<Z.locationSize;G++)_(Z.location+G);t.bindBuffer(t.ARRAY_BUFFER,me);for(let G=0;G<Z.locationSize;G++)g(Z.location+G,st/Z.locationSize,we,Oe,ie*Qe,(xe+st/Z.locationSize*G)*Qe,Ke)}else{if(Le.isInstancedBufferAttribute){for(let B=0;B<Z.locationSize;B++)y(Z.location+B,Le.meshPerAttribute);if(A.isInstancedMesh!==!0&&re._maxInstanceCount===void 0)re._maxInstanceCount=Le.meshPerAttribute*Le.count}else for(let B=0;B<Z.locationSize;B++)_(Z.location+B);t.bindBuffer(t.ARRAY_BUFFER,me);for(let B=0;B<Z.locationSize;B++)g(Z.location+B,st/Z.locationSize,we,Oe,st*Qe,st/Z.locationSize*B*Qe,Ke)}}else if(le!==void 0){let Oe=le[ye];if(Oe!==void 0)switch(Oe.length){case 2:t.vertexAttrib2fv(Z.location,Oe);break;case 3:t.vertexAttrib3fv(Z.location,Oe);break;case 4:t.vertexAttrib4fv(Z.location,Oe);break;default:t.vertexAttrib1fv(Z.location,Oe)}}}}T()}function L(){X();for(let A in s){let H=s[A];for(let j in H){let re=H[j];for(let Q in re)p(re[Q].object),delete re[Q];delete H[j]}delete s[A]}}function P(A){if(s[A.id]===void 0)return;let H=s[A.id];for(let j in H){let re=H[j];for(let Q in re)p(re[Q].object),delete re[Q];delete H[j]}delete s[A.id]}function F(A){for(let H in s){let j=s[H];if(j[A.id]===void 0)continue;let re=j[A.id];for(let Q in re)p(re[Q].object),delete re[Q];delete j[A.id]}}function X(){if(R(),c=!0,a===o)return;a=o,f(a.object)}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:X,resetDefaultState:R,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:F,initAttributes:b,enableAttribute:_,disableUnusedAttributes:T}}function Xm(t,n,i){let s;function o(f){s=f}function a(f,p){t.drawArrays(s,f,p),i.update(p,s,1)}function c(f,p,m){if(m===0)return;t.drawArraysInstanced(s,f,p,m),i.update(p,s,m)}function h(f,p,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,f,0,p,0,m);let x=0;for(let v=0;v<m;v++)x+=p[v];i.update(x,s,1)}function u(f,p,m,d){if(m===0)return;let x=n.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<f.length;v++)c(f[v],p[v],d[v]);else{x.multiDrawArraysInstancedWEBGL(s,f,0,p,0,d,0,m);let v=0;for(let b=0;b<m;b++)v+=p[b]*d[b];i.update(v,s,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ym(t,n,i,s){let o;function a(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){let F=n.get("EXT_texture_filter_anisotropic");o=t.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(F){if(F!==1023&&s.convert(F)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(F){let X=F===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(F!==1009&&s.convert(F)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==1015&&!X)return!1;return!0}function u(F){if(F==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";F="mediump"}if(F==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let f=i.precision!==void 0?i.precision:"highp",p=u(f);if(p!==f)console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p;let m=i.logarithmicDepthBuffer===!0,d=i.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),T=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,P=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:m,reverseDepthBuffer:d,maxTextures:x,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:T,maxVaryings:g,maxFragmentUniforms:E,vertexTextures:L,maxSamples:P}}function qm(t){let n=this,i=null,s=0,o=!1,a=!1,c=new Ci,h=new bt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let x=m.length!==0||d||s!==0||o;return o=d,s=m.length,x},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,d){i=p(m,d,0)},this.setState=function(m,d,x){let{clippingPlanes:v,clipIntersection:b,clipShadows:_}=m,y=t.get(m);if(!o||v===null||v.length===0||a&&!_)if(a)p(null);else f();else{let T=a?0:s,g=T*4,E=y.clippingState||null;u.value=E,E=p(v,d,g,x);for(let L=0;L!==g;++L)E[L]=i[L];y.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function f(){if(u.value!==i)u.value=i,u.needsUpdate=s>0;n.numPlanes=s,n.numIntersection=0}function p(m,d,x,v){let b=m!==null?m.length:0,_=null;if(b!==0){if(_=u.value,v!==!0||_===null){let y=x+b*4,T=d.matrixWorldInverse;if(h.getNormalMatrix(T),_===null||_.length<y)_=new Float32Array(y);for(let g=0,E=x;g!==b;++g,E+=4)c.copy(m[g]).applyMatrix4(T,h),c.normal.toArray(_,E),_[E+3]=c.constant}u.value=_,u.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,_}}function Km(t){let n=new WeakMap;function i(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function s(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(n.has(c)){let u=n.get(c).texture;return i(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let f=new zh(u.height);return f.fromEquirectangularTexture(t,c),n.set(c,f),c.addEventListener("dispose",o),i(f.texture,c.mapping)}else return null}}return c}function o(c){let h=c.target;h.removeEventListener("dispose",o);let u=n.get(h);if(u!==void 0)n.delete(h),u.dispose()}function a(){n=new WeakMap}return{get:s,dispose:a}}class Tr extends cl{constructor(t=-1,n=1,i=1,s=-1,o=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,o,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,a=i+t,c=s+n,h=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,a=o+u*this.view.width,c-=f*this.view.offsetY,h=c-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}var Ps=4,Rc=[0.125,0.215,0.35,0.446,0.526,0.582],Ki=20,Oa=new Tr,Cc=new De,Da=null,Ua=0,Ba=0,Ha=!1,qi=(1+Math.sqrt(5))/2,Es=1/qi,Pc=[new O(-qi,Es,0),new O(qi,Es,0),new O(-Es,0,qi),new O(Es,0,qi),new O(0,qi,-Es),new O(0,qi,Es),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class xr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=0.1,s=100){Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),n>0)this._blur(o,0,0,n);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ua,Ba),this._renderer.xr.enabled=Ha,t.scissorTest=!1,ao(t,0,0,t.width,t.height)}_fromTexture(t,n){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},s=Ic(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Ic(t,n,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(o)),this._blurMaterial=Jm(o,t,n)}return s}_compileMaterial(t){let n=new se(this._lodPlanes[0],t);this._renderer.compile(n,Oa)}_sceneToCubeUV(t,n,i,s){let c=new nn(90,1,n,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,{autoClear:p,toneMapping:m}=f;f.getClearColor(Cc),f.toneMapping=0,f.autoClear=!1;let d=new pn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new se(new Ye,d),v=!1,b=t.background;if(b){if(b.isColor)d.color.copy(b),t.background=null,v=!0}else d.color.copy(Cc),v=!0;for(let _=0;_<6;_++){let y=_%3;if(y===0)c.up.set(0,h[_],0),c.lookAt(u[_],0,0);else if(y===1)c.up.set(0,0,h[_]),c.lookAt(0,u[_],0);else c.up.set(0,h[_],0),c.lookAt(0,0,u[_]);let T=this._cubeSize;if(ao(s,y*T,_>2?T:0,T,T),f.setRenderTarget(s),v)f.render(x,c);f.render(t,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=m,f.autoClear=p,t.background=b}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===301||t.mapping===302;if(s){if(this._cubemapMaterial===null)this._cubemapMaterial=Fc();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Lc();let o=s?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let h=this._cubeSize;ao(n,0,0,3*h,2*h),i.setRenderTarget(n),i.render(a,Oa)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=Pc[(s-o-1)%Pc.length];this._blur(t,o-1,o,a,c)}n.autoClear=i}_blur(t,n,i,s,o){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,s,"latitudinal",o),this._halfBlur(a,t,i,i,s,"longitudinal",o)}_halfBlur(t,n,i,s,o,a,c){let h=this._renderer,u=this._blurMaterial;if(a!=="latitudinal"&&a!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let f=3,p=new se(this._lodPlanes[s],u),m=u.uniforms,d=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),v=o/x,b=isFinite(o)?1+Math.floor(f*v):Ki;if(b>Ki)console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Ki}`);let _=[],y=0;for(let P=0;P<Ki;++P){let F=P/v,X=Math.exp(-F*F/2);if(_.push(X),P===0)y+=X;else if(P<b)y+=2*X}for(let P=0;P<_.length;P++)_[P]=_[P]/y;if(m.envMap.value=t.texture,m.samples.value=b,m.weights.value=_,m.latitudinal.value=a==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:T}=this;m.dTheta.value=x,m.mipInt.value=T-i;let g=this._sizeLods[s],E=3*g*(s>T-Ps?s-T+Ps:0),L=4*(this._cubeSize-g);ao(n,E,L,3*g,2*g),h.setRenderTarget(n),h.render(p,Oa)}}function $m(t){let n=[],i=[],s=[],o=t,a=t-Ps+1+Rc.length;for(let c=0;c<a;c++){let h=Math.pow(2,o);i.push(h);let u=1/h;if(c>t-Ps)u=Rc[c-t+Ps-1];else if(c===0)u=0;s.push(u);let f=1/(h-2),p=-f,m=1+f,d=[p,p,m,p,m,m,p,p,m,m,p,m],x=6,v=6,b=3,_=2,y=1,T=new Float32Array(b*v*x),g=new Float32Array(_*v*x),E=new Float32Array(y*v*x);for(let P=0;P<x;P++){let F=P%3*2/3-1,X=P>2?0:-1,R=[F,X,0,F+0.6666666666666666,X,0,F+0.6666666666666666,X+1,0,F,X,0,F+0.6666666666666666,X+1,0,F,X+1,0];T.set(R,b*v*P),g.set(d,_*v*P);let A=[P,P,P,P,P,P];E.set(A,y*v*P)}let L=new Gt;if(L.setAttribute("position",new kt(T,b)),L.setAttribute("uv",new kt(g,_)),L.setAttribute("faceIndex",new kt(E,y)),n.push(L),o>Ps)o--}return{lodPlanes:n,sizeLods:i,sigmas:s}}function Ic(t,n,i){let s=new Ii(t,n,i);return s.texture.mapping=306,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ao(t,n,i,s,o){t.viewport.set(n,i,s,o),t.scissor.set(n,i,s,o)}function Jm(t,n,i){let s=new Float32Array(Ki),o=new O(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:ul(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Lc(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fc(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}function Zm(t){let n=new WeakMap,i=null;function s(h){if(h&&h.isTexture){let u=h.mapping,f=u===303||u===304,p=u===301||u===302;if(f||p){let m=n.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d){if(i===null)i=new xr(t);return m=f?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let x=h.image;if(f&&x&&x.height>0||p&&x&&o(x)){if(i===null)i=new xr(t);return m=f?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",a),m.texture}else return null}}}return h}function o(h){let u=0,f=6;for(let p=0;p<f;p++)if(h[p]!==void 0)u++;return u===f}function a(h){let u=h.target;u.removeEventListener("dispose",a);let f=n.get(u);if(f!==void 0)n.delete(u),f.dispose()}function c(){if(n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:c}}function jm(t){let n={};function i(s){if(n[s]!==void 0)return n[s];let o;switch(s){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(s)}return n[s]=o,o}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){let o=i(s);if(o===null)hr("THREE.WebGLRenderer: "+s+" extension not supported.");return o}}}function Qm(t,n,i,s){let o={},a=new WeakMap;function c(m){let d=m.target;if(d.index!==null)n.remove(d.index);for(let v in d.attributes)n.remove(d.attributes[v]);for(let v in d.morphAttributes){let b=d.morphAttributes[v];for(let _=0,y=b.length;_<y;_++)n.remove(b[_])}d.removeEventListener("dispose",c),delete o[d.id];let x=a.get(d);if(x)n.remove(x),a.delete(d);if(s.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0)delete d._maxInstanceCount;i.memory.geometries--}function h(m,d){if(o[d.id]===!0)return d;return d.addEventListener("dispose",c),o[d.id]=!0,i.memory.geometries++,d}function u(m){let d=m.attributes;for(let v in d)n.update(d[v],t.ARRAY_BUFFER);let x=m.morphAttributes;for(let v in x){let b=x[v];for(let _=0,y=b.length;_<y;_++)n.update(b[_],t.ARRAY_BUFFER)}}function f(m){let d=[],x=m.index,v=m.attributes.position,b=0;if(x!==null){let T=x.array;b=x.version;for(let g=0,E=T.length;g<E;g+=3){let L=T[g+0],P=T[g+1],F=T[g+2];d.push(L,P,P,F,F,L)}}else if(v!==void 0){let T=v.array;b=v.version;for(let g=0,E=T.length/3-1;g<E;g+=3){let L=g+0,P=g+1,F=g+2;d.push(L,P,P,F,F,L)}}else return;let _=new((Fh(d))?ll:al)(d,1);_.version=b;let y=a.get(m);if(y)n.remove(y);a.set(m,_)}function p(m){let d=a.get(m);if(d){let x=m.index;if(x!==null){if(d.version<x.version)f(m)}}else f(m);return a.get(m)}return{get:h,update:u,getWireframeAttribute:p}}function e0(t,n,i){let s;function o(d){s=d}let a,c;function h(d){a=d.type,c=d.bytesPerElement}function u(d,x){t.drawElements(s,x,a,d*c),i.update(x,s,1)}function f(d,x,v){if(v===0)return;t.drawElementsInstanced(s,x,a,d*c,v),i.update(x,s,v)}function p(d,x,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,a,d,0,v);let _=0;for(let y=0;y<v;y++)_+=x[y];i.update(_,s,1)}function m(d,x,v,b){if(v===0)return;let _=n.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<d.length;y++)f(d[y]/c,x[y],b[y]);else{_.multiDrawElementsInstancedWEBGL(s,x,0,a,d,0,b,0,v);let y=0;for(let T=0;T<v;T++)y+=x[T]*b[T];i.update(y,s,1)}}this.setMode=o,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function t0(t){let n={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,c,h){switch(i.calls++,c){case t.TRIANGLES:i.triangles+=h*(a/3);break;case t.LINES:i.lines+=h*(a/2);break;case t.LINE_STRIP:i.lines+=h*(a-1);break;case t.LINE_LOOP:i.lines+=h*a;break;case t.POINTS:i.points+=h*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:n,render:i,programs:null,autoReset:!0,reset:o,update:s}}function n0(t,n,i){let s=new WeakMap,o=new Ft;function a(c,h,u){let f=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,d=s.get(h);if(d===void 0||d.count!==m){let R=function(){F.dispose(),s.delete(h),h.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let x=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],g=0;if(x===!0)g=1;if(v===!0)g=2;if(b===!0)g=3;let E=h.attributes.position.count*g,L=1;if(E>n.maxTextureSize)L=Math.ceil(E/n.maxTextureSize),E=n.maxTextureSize;let P=new Float32Array(E*L*4*m),F=new rl(P,E,L,m);F.type=1015,F.needsUpdate=!0;let X=g*4;for(let A=0;A<m;A++){let H=_[A],j=y[A],re=T[A],Q=E*L*4*A;for(let fe=0;fe<H.count;fe++){let le=fe*X;if(x===!0)o.fromBufferAttribute(H,fe),P[Q+le+0]=o.x,P[Q+le+1]=o.y,P[Q+le+2]=o.z,P[Q+le+3]=0;if(v===!0)o.fromBufferAttribute(j,fe),P[Q+le+4]=o.x,P[Q+le+5]=o.y,P[Q+le+6]=o.z,P[Q+le+7]=0;if(b===!0)o.fromBufferAttribute(re,fe),P[Q+le+8]=o.x,P[Q+le+9]=o.y,P[Q+le+10]=o.z,P[Q+le+11]=re.itemSize===4?o.w:1}}d={count:m,texture:F,size:new be(E,L)},s.set(h,d),h.addEventListener("dispose",R)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,i);else{let x=0;for(let b=0;b<f.length;b++)x+=f[b];let v=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(t,"morphTargetBaseInfluence",v),u.getUniforms().setValue(t,"morphTargetInfluences",f)}u.getUniforms().setValue(t,"morphTargetsTexture",d.texture,i),u.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:a}}function i0(t,n,i,s){let o=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,m=n.get(u,p);if(o.get(m)!==f)n.update(m),o.set(m,f);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(o.get(u)!==f){if(i.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)i.update(u.instanceColor,t.ARRAY_BUFFER);o.set(u,f)}}if(u.isSkinnedMesh){let d=u.skeleton;if(o.get(d)!==f)d.update(),o.set(d,f)}return m}function c(){o=new WeakMap}function h(u){let f=u.target;if(f.removeEventListener("dispose",h),i.remove(f.instanceMatrix),f.instanceColor!==null)i.remove(f.instanceColor)}return{update:a,dispose:c}}class fl extends Qt{constructor(t,n,i,s,o,a,c,h,u,f=1026){if(f!==1026&&f!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(i===void 0&&f===1026)i=1014;if(i===void 0&&f===1027)i=1020;super(null,s,o,a,c,h,f,i,u);this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);if(this.compareFunction!==null)n.compareFunction=this.compareFunction;return n}}var kh=new Qt,Nc=new fl(1,1),Wh=new rl,Vh=new Dh,Xh=new hl,Oc=[],Dc=[],Uc=new Float32Array(16),Bc=new Float32Array(9),Hc=new Float32Array(4);function Us(t,n,i){let s=t[0];if(s<=0||s>0)return t;let o=n*i,a=Oc[o];if(a===void 0)a=new Float32Array(o),Oc[o]=a;if(n!==0){s.toArray(a,0);for(let c=1,h=0;c!==n;++c)h+=i,t[c].toArray(a,h)}return a}function sn(t,n){if(t.length!==n.length)return!1;for(let i=0,s=t.length;i<s;i++)if(t[i]!==n[i])return!1;return!0}function rn(t,n){for(let i=0,s=n.length;i<s;i++)t[i]=n[i]}function Lo(t,n){let i=Dc[n];if(i===void 0)i=new Int32Array(n),Dc[n]=i;for(let s=0;s!==n;++s)i[s]=t.allocateTextureUnit();return i}function s0(t,n){let i=this.cache;if(i[0]===n)return;t.uniform1f(this.addr,n),i[0]=n}function r0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y)t.uniform2f(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y}else{if(sn(i,n))return;t.uniform2fv(this.addr,n),rn(i,n)}}function o0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)t.uniform3f(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z}else if(n.r!==void 0){if(i[0]!==n.r||i[1]!==n.g||i[2]!==n.b)t.uniform3f(this.addr,n.r,n.g,n.b),i[0]=n.r,i[1]=n.g,i[2]=n.b}else{if(sn(i,n))return;t.uniform3fv(this.addr,n),rn(i,n)}}function a0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)t.uniform4f(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w}else{if(sn(i,n))return;t.uniform4fv(this.addr,n),rn(i,n)}}function l0(t,n){let i=this.cache,s=n.elements;if(s===void 0){if(sn(i,n))return;t.uniformMatrix2fv(this.addr,!1,n),rn(i,n)}else{if(sn(i,s))return;Hc.set(s),t.uniformMatrix2fv(this.addr,!1,Hc),rn(i,s)}}function c0(t,n){let i=this.cache,s=n.elements;if(s===void 0){if(sn(i,n))return;t.uniformMatrix3fv(this.addr,!1,n),rn(i,n)}else{if(sn(i,s))return;Bc.set(s),t.uniformMatrix3fv(this.addr,!1,Bc),rn(i,s)}}function h0(t,n){let i=this.cache,s=n.elements;if(s===void 0){if(sn(i,n))return;t.uniformMatrix4fv(this.addr,!1,n),rn(i,n)}else{if(sn(i,s))return;Uc.set(s),t.uniformMatrix4fv(this.addr,!1,Uc),rn(i,s)}}function u0(t,n){let i=this.cache;if(i[0]===n)return;t.uniform1i(this.addr,n),i[0]=n}function f0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y)t.uniform2i(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y}else{if(sn(i,n))return;t.uniform2iv(this.addr,n),rn(i,n)}}function d0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)t.uniform3i(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z}else{if(sn(i,n))return;t.uniform3iv(this.addr,n),rn(i,n)}}function p0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)t.uniform4i(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w}else{if(sn(i,n))return;t.uniform4iv(this.addr,n),rn(i,n)}}function m0(t,n){let i=this.cache;if(i[0]===n)return;t.uniform1ui(this.addr,n),i[0]=n}function g0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y)t.uniform2ui(this.addr,n.x,n.y),i[0]=n.x,i[1]=n.y}else{if(sn(i,n))return;t.uniform2uiv(this.addr,n),rn(i,n)}}function _0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z)t.uniform3ui(this.addr,n.x,n.y,n.z),i[0]=n.x,i[1]=n.y,i[2]=n.z}else{if(sn(i,n))return;t.uniform3uiv(this.addr,n),rn(i,n)}}function y0(t,n){let i=this.cache;if(n.x!==void 0){if(i[0]!==n.x||i[1]!==n.y||i[2]!==n.z||i[3]!==n.w)t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),i[0]=n.x,i[1]=n.y,i[2]=n.z,i[3]=n.w}else{if(sn(i,n))return;t.uniform4uiv(this.addr,n),rn(i,n)}}function x0(t,n,i){let s=this.cache,o=i.allocateTextureUnit();if(s[0]!==o)t.uniform1i(this.addr,o),s[0]=o;let a;if(this.type===t.SAMPLER_2D_SHADOW)Nc.compareFunction=515,a=Nc;else a=kh;i.setTexture2D(n||a,o)}function v0(t,n,i){let s=this.cache,o=i.allocateTextureUnit();if(s[0]!==o)t.uniform1i(this.addr,o),s[0]=o;i.setTexture3D(n||Vh,o)}function M0(t,n,i){let s=this.cache,o=i.allocateTextureUnit();if(s[0]!==o)t.uniform1i(this.addr,o),s[0]=o;i.setTextureCube(n||Xh,o)}function b0(t,n,i){let s=this.cache,o=i.allocateTextureUnit();if(s[0]!==o)t.uniform1i(this.addr,o),s[0]=o;i.setTexture2DArray(n||Wh,o)}function S0(t){switch(t){case 5126:return s0;case 35664:return r0;case 35665:return o0;case 35666:return a0;case 35674:return l0;case 35675:return c0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return f0;case 35668:case 35672:return d0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return _0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return b0}}function E0(t,n){t.uniform1fv(this.addr,n)}function T0(t,n){let i=Us(n,this.size,2);t.uniform2fv(this.addr,i)}function w0(t,n){let i=Us(n,this.size,3);t.uniform3fv(this.addr,i)}function A0(t,n){let i=Us(n,this.size,4);t.uniform4fv(this.addr,i)}function R0(t,n){let i=Us(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function C0(t,n){let i=Us(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function P0(t,n){let i=Us(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function I0(t,n){t.uniform1iv(this.addr,n)}function L0(t,n){t.uniform2iv(this.addr,n)}function F0(t,n){t.uniform3iv(this.addr,n)}function N0(t,n){t.uniform4iv(this.addr,n)}function O0(t,n){t.uniform1uiv(this.addr,n)}function D0(t,n){t.uniform2uiv(this.addr,n)}function U0(t,n){t.uniform3uiv(this.addr,n)}function B0(t,n){t.uniform4uiv(this.addr,n)}function H0(t,n,i){let s=this.cache,o=n.length,a=Lo(i,o);if(!sn(s,a))t.uniform1iv(this.addr,a),rn(s,a);for(let c=0;c!==o;++c)i.setTexture2D(n[c]||kh,a[c])}function z0(t,n,i){let s=this.cache,o=n.length,a=Lo(i,o);if(!sn(s,a))t.uniform1iv(this.addr,a),rn(s,a);for(let c=0;c!==o;++c)i.setTexture3D(n[c]||Vh,a[c])}function G0(t,n,i){let s=this.cache,o=n.length,a=Lo(i,o);if(!sn(s,a))t.uniform1iv(this.addr,a),rn(s,a);for(let c=0;c!==o;++c)i.setTextureCube(n[c]||Xh,a[c])}function k0(t,n,i){let s=this.cache,o=n.length,a=Lo(i,o);if(!sn(s,a))t.uniform1iv(this.addr,a),rn(s,a);for(let c=0;c!==o;++c)i.setTexture2DArray(n[c]||Wh,a[c])}function W0(t){switch(t){case 5126:return E0;case 35664:return T0;case 35665:return w0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return F0;case 35669:case 35673:return N0;case 5125:return O0;case 36294:return D0;case 36295:return U0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return k0}}class Yh{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=S0(n.type)}}class qh{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=W0(n.type)}}class Kh{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let o=0,a=s.length;o!==a;++o){let c=s[o];c.setValue(t,n[c.id],i)}}}var za=/(\w+)(\])?(\[|\.)?/g;function zc(t,n){t.seq.push(n),t.map[n.id]=n}function V0(t,n,i){let s=t.name,o=s.length;za.lastIndex=0;while(!0){let a=za.exec(s),c=za.lastIndex,h=a[1],u=a[2]==="]",f=a[3];if(u)h=h|0;if(f===void 0||f==="["&&c+2===o){zc(i,f===void 0?new Yh(h,t,n):new qh(h,t,n));break}else{let m=i.map[h];if(m===void 0)m=new Kh(h),zc(i,m);i=m}}}class pr{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(n,s),a=t.getUniformLocation(n,o.name);V0(o,a,this)}}setValue(t,n,i,s){let o=this.map[n];if(o!==void 0)o.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];if(s!==void 0)this.setValue(t,i,s)}static upload(t,n,i,s){for(let o=0,a=n.length;o!==a;++o){let c=n[o],h=i[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,o=t.length;s!==o;++s){let a=t[s];if(a.id in n)i.push(a)}return i}}function Gc(t,n,i){let s=t.createShader(n);return t.shaderSource(s,i),t.compileShader(s),s}var X0=37297,Y0=0;function q0(t,n){let i=t.split(`
`),s=[],o=Math.max(n-6,0),a=Math.min(n+6,i.length);for(let c=o;c<a;c++){let h=c+1;s.push(`${h===n?">":" "} ${h}: ${i[c]}`)}return s.join(`
`)}var kc=new bt;function K0(t){Rt._getMatrix(kc,Rt.workingColorSpace,t);let n=`mat3( ${kc.elements.map((i)=>i.toFixed(4))} )`;switch(Rt.getTransfer(t)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[n,"LinearTransferOETF"]}}function Wc(t,n,i){let s=t.getShaderParameter(n,t.COMPILE_STATUS),o=t.getShaderInfoLog(n).trim();if(s&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return i.toUpperCase()+`

`+o+`

`+q0(t.getShaderSource(n),c)}else return o}function $0(t,n){let i=K0(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function J0(t,n){let i;switch(n){case 1:i="Linear";break;case 2:i="Reinhard";break;case 3:i="Cineon";break;case 4:i="ACESFilmic";break;case 6:i="AgX";break;case 7:i="Neutral";break;case 5:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),i="Linear"}return"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var lo=new O;function Z0(){Rt.getLuminanceCoefficients(lo);let t=lo.x.toFixed(4),n=lo.y.toFixed(4),i=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${n}, ${i} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function j0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Q0(t){let n=[];for(let i in t){let s=t[i];if(s===!1)continue;n.push("#define "+i+" "+s)}return n.join(`
`)}function eg(t,n){let i={},s=t.getProgramParameter(n,t.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let a=t.getActiveAttrib(n,o),c=a.name,h=1;if(a.type===t.FLOAT_MAT2)h=2;if(a.type===t.FLOAT_MAT3)h=3;if(a.type===t.FLOAT_MAT4)h=4;i[c]={type:a.type,location:t.getAttribLocation(n,c),locationSize:h}}return i}function ur(t){return t!==""}function Vc(t,n){let i=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Xc(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(t){return t.replace(tg,ig)}var ng=new Map;function ig(t,n){let i=St[n];if(i===void 0){let s=ng.get(n);if(s!==void 0)i=St[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw Error("Can not resolve #include <"+n+">")}return Ja(i)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(t){return t.replace(sg,rg)}function rg(t,n,i,s){let o="";for(let a=parseInt(n);a<parseInt(i);a++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function qc(t){let n=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return n}function og(t){let n="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)n="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)n="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)n="SHADOWMAP_TYPE_VSM";return n}function ag(t){let n="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:n="ENVMAP_TYPE_CUBE";break;case 306:n="ENVMAP_TYPE_CUBE_UV";break}return n}function lg(t){let n="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:n="ENVMAP_MODE_REFRACTION";break}return n}function cg(t){let n="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:n="ENVMAP_BLENDING_MULTIPLY";break;case 1:n="ENVMAP_BLENDING_MIX";break;case 2:n="ENVMAP_BLENDING_ADD";break}return n}function hg(t){let n=t.envMapCubeUVHeight;if(n===null)return null;let i=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function ug(t,n,i,s){let o=t.getContext(),{defines:a,vertexShader:c,fragmentShader:h}=i,u=og(i),f=ag(i),p=lg(i),m=cg(i),d=hg(i),x=j0(i),v=Q0(a),b=o.createProgram(),_,y,T=i.glslVersion?"#version "+i.glslVersion+`
`:"";if(i.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(ur).join(`
`),_.length>0)_+=`
`;if(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(ur).join(`
`),y.length>0)y+=`
`}else _=[qc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+u:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),y=[qc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+f:"",i.envMap?"#define "+p:"",i.envMap?"#define "+m:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+u:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==0?"#define TONE_MAPPING":"",i.toneMapping!==0?St.tonemapping_pars_fragment:"",i.toneMapping!==0?J0("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,$0("linearToOutputTexel",i.outputColorSpace),Z0(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ur).join(`
`);if(c=Ja(c),c=Vc(c,i),c=Xc(c,i),h=Ja(h),h=Vc(h,i),h=Xc(h,i),c=Yc(c),h=Yc(h),i.isRawShaderMaterial!==!0)T=`#version 300 es
`,_=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y;let g=T+_+c,E=T+y+h,L=Gc(o,o.VERTEX_SHADER,g),P=Gc(o,o.FRAGMENT_SHADER,E);if(o.attachShader(b,L),o.attachShader(b,P),i.index0AttributeName!==void 0)o.bindAttribLocation(b,0,i.index0AttributeName);else if(i.morphTargets===!0)o.bindAttribLocation(b,0,"position");o.linkProgram(b);function F(H){if(t.debug.checkShaderErrors){let j=o.getProgramInfoLog(b).trim(),re=o.getShaderInfoLog(L).trim(),Q=o.getShaderInfoLog(P).trim(),fe=!0,le=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(fe=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(o,b,L,P);else{let ye=Wc(o,L,"vertex"),Z=Wc(o,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+j+`
`+ye+`
`+Z)}else if(j!=="")console.warn("THREE.WebGLProgram: Program Info Log:",j);else if(re===""||Q==="")le=!1;if(le)H.diagnostics={runnable:fe,programLog:j,vertexShader:{log:re,prefix:_},fragmentShader:{log:Q,prefix:y}}}o.deleteShader(L),o.deleteShader(P),X=new pr(o,b),R=eg(o,b)}let X;this.getUniforms=function(){if(X===void 0)F(this);return X};let R;this.getAttributes=function(){if(R===void 0)F(this);return R};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=o.getProgramParameter(b,X0);return A},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Y0++,this.cacheKey=n,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=P,this}var fg=0;class $h{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:n,fragmentShader:i}=t,s=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);if(a.has(s)===!1)a.add(s),s.usedTimes++;if(a.has(o)===!1)a.add(o),o.usedTimes++;return this}remove(t){let n=this.materialCache.get(t);for(let i of n)if(i.usedTimes--,i.usedTimes===0)this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);if(i===void 0)i=new Set,n.set(t,i);return i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);if(i===void 0)i=new Jh(t),n.set(t,i);return i}}class Jh{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}}function dg(t,n,i,s,o,a,c){let h=new ol,u=new $h,f=new Set,p=[],{logarithmicDepthBuffer:m,vertexTextures:d,precision:x}=o,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(R){if(f.add(R),R===0)return"uv";return`uv${R}`}function _(R,A,H,j,re){let Q=j.fog,fe=re.geometry,le=R.isMeshStandardMaterial?j.environment:null,ye=(R.isMeshStandardMaterial?i:n).get(R.envMap||le),Z=!!ye&&ye.mapping===306?ye.image.height:null,Le=v[R.type];if(R.precision!==null){if(x=o.getMaxPrecision(R.precision),x!==R.precision)console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",x,"instead.")}let Oe=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,st=Oe!==void 0?Oe.length:0,vt=0;if(fe.morphAttributes.position!==void 0)vt=1;if(fe.morphAttributes.normal!==void 0)vt=2;if(fe.morphAttributes.color!==void 0)vt=3;let me,we,Qe,Ke;if(Le){let It=ri[Le];me=It.vertexShader,we=It.fragmentShader}else me=R.vertexShader,we=R.fragmentShader,u.update(R),Qe=u.getVertexShaderID(R),Ke=u.getFragmentShaderID(R);let B=t.getRenderTarget(),ie=t.state.buffers.depth.getReversed(),xe=re.isInstancedMesh===!0,G=re.isBatchedMesh===!0,k=!!R.map,J=!!R.matcap,N=!!ye,Me=!!R.aoMap,pe=!!R.lightMap,Te=!!R.bumpMap,ve=!!R.normalMap,ot=!!R.displacementMap,Fe=!!R.emissiveMap,Ce=!!R.metalnessMap,D=!!R.roughnessMap,w=R.anisotropy>0,V=R.clearcoat>0,ce=R.dispersion>0,de=R.iridescence>0,ae=R.sheen>0,rt=R.transmission>0,Be=w&&!!R.anisotropyMap,Xe=V&&!!R.clearcoatMap,ft=V&&!!R.clearcoatNormalMap,Pe=V&&!!R.clearcoatRoughnessMap,$e=de&&!!R.iridescenceMap,Et=de&&!!R.iridescenceThicknessMap,dt=ae&&!!R.sheenColorMap,Ze=ae&&!!R.sheenRoughnessMap,pt=!!R.specularMap,Mt=!!R.specularColorMap,Yt=!!R.specularIntensityMap,W=rt&&!!R.transmissionMap,Ae=rt&&!!R.thicknessMap,ge=!!R.gradientMap,_e=!!R.alphaMap,Ve=R.alphaTest>0,Ge=!!R.alphaHash,mt=!!R.extensions,Ut=0;if(R.toneMapped){if(B===null||B.isXRRenderTarget===!0)Ut=t.toneMapping}let gt={shaderID:Le,shaderType:R.type,shaderName:R.name,vertexShader:me,fragmentShader:we,defines:R.defines,customVertexShaderID:Qe,customFragmentShaderID:Ke,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:x,batching:G,batchingColor:G&&re._colorsTexture!==null,instancing:xe,instancingColor:xe&&re.instanceColor!==null,instancingMorph:xe&&re.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:B===null?t.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:"srgb-linear",alphaToCoverage:!!R.alphaToCoverage,map:k,matcap:J,envMap:N,envMapMode:N&&ye.mapping,envMapCubeUVHeight:Z,aoMap:Me,lightMap:pe,bumpMap:Te,normalMap:ve,displacementMap:d&&ot,emissiveMap:Fe,normalMapObjectSpace:ve&&R.normalMapType===1,normalMapTangentSpace:ve&&R.normalMapType===0,metalnessMap:Ce,roughnessMap:D,anisotropy:w,anisotropyMap:Be,clearcoat:V,clearcoatMap:Xe,clearcoatNormalMap:ft,clearcoatRoughnessMap:Pe,dispersion:ce,iridescence:de,iridescenceMap:$e,iridescenceThicknessMap:Et,sheen:ae,sheenColorMap:dt,sheenRoughnessMap:Ze,specularMap:pt,specularColorMap:Mt,specularIntensityMap:Yt,transmission:rt,transmissionMap:W,thicknessMap:Ae,gradientMap:ge,opaque:R.transparent===!1&&R.blending===1&&R.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ve,alphaHash:Ge,combine:R.combine,mapUv:k&&b(R.map.channel),aoMapUv:Me&&b(R.aoMap.channel),lightMapUv:pe&&b(R.lightMap.channel),bumpMapUv:Te&&b(R.bumpMap.channel),normalMapUv:ve&&b(R.normalMap.channel),displacementMapUv:ot&&b(R.displacementMap.channel),emissiveMapUv:Fe&&b(R.emissiveMap.channel),metalnessMapUv:Ce&&b(R.metalnessMap.channel),roughnessMapUv:D&&b(R.roughnessMap.channel),anisotropyMapUv:Be&&b(R.anisotropyMap.channel),clearcoatMapUv:Xe&&b(R.clearcoatMap.channel),clearcoatNormalMapUv:ft&&b(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&b(R.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&b(R.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&b(R.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&b(R.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&b(R.sheenRoughnessMap.channel),specularMapUv:pt&&b(R.specularMap.channel),specularColorMapUv:Mt&&b(R.specularColorMap.channel),specularIntensityMapUv:Yt&&b(R.specularIntensityMap.channel),transmissionMapUv:W&&b(R.transmissionMap.channel),thicknessMapUv:Ae&&b(R.thicknessMap.channel),alphaMapUv:_e&&b(R.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(ve||w),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!fe.attributes.uv&&(k||_e),fog:!!Q,useFog:R.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ie,skinning:re.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:vt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:R.dithering,shadowMapEnabled:t.shadowMap.enabled&&H.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ut,decodeVideoTexture:k&&R.map.isVideoTexture===!0&&Rt.getTransfer(R.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Fe&&R.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(R.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===2,flipSided:R.side===1,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:mt&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&R.extensions.multiDraw===!0||G)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return gt.vertexUv1s=f.has(1),gt.vertexUv2s=f.has(2),gt.vertexUv3s=f.has(3),f.clear(),gt}function y(R){let A=[];if(R.shaderID)A.push(R.shaderID);else A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID);if(R.defines!==void 0)for(let H in R.defines)A.push(H),A.push(R.defines[H]);if(R.isRawShaderMaterial===!1)T(A,R),g(A,R),A.push(t.outputColorSpace);return A.push(R.customProgramCacheKey),A.join()}function T(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function g(R,A){if(h.disableAll(),A.supportsVertexTextures)h.enable(0);if(A.instancing)h.enable(1);if(A.instancingColor)h.enable(2);if(A.instancingMorph)h.enable(3);if(A.matcap)h.enable(4);if(A.envMap)h.enable(5);if(A.normalMapObjectSpace)h.enable(6);if(A.normalMapTangentSpace)h.enable(7);if(A.clearcoat)h.enable(8);if(A.iridescence)h.enable(9);if(A.alphaTest)h.enable(10);if(A.vertexColors)h.enable(11);if(A.vertexAlphas)h.enable(12);if(A.vertexUv1s)h.enable(13);if(A.vertexUv2s)h.enable(14);if(A.vertexUv3s)h.enable(15);if(A.vertexTangents)h.enable(16);if(A.anisotropy)h.enable(17);if(A.alphaHash)h.enable(18);if(A.batching)h.enable(19);if(A.dispersion)h.enable(20);if(A.batchingColor)h.enable(21);if(R.push(h.mask),h.disableAll(),A.fog)h.enable(0);if(A.useFog)h.enable(1);if(A.flatShading)h.enable(2);if(A.logarithmicDepthBuffer)h.enable(3);if(A.reverseDepthBuffer)h.enable(4);if(A.skinning)h.enable(5);if(A.morphTargets)h.enable(6);if(A.morphNormals)h.enable(7);if(A.morphColors)h.enable(8);if(A.premultipliedAlpha)h.enable(9);if(A.shadowMapEnabled)h.enable(10);if(A.doubleSided)h.enable(11);if(A.flipSided)h.enable(12);if(A.useDepthPacking)h.enable(13);if(A.dithering)h.enable(14);if(A.transmission)h.enable(15);if(A.sheen)h.enable(16);if(A.opaque)h.enable(17);if(A.pointsUvs)h.enable(18);if(A.decodeVideoTexture)h.enable(19);if(A.decodeVideoTextureEmissive)h.enable(20);if(A.alphaToCoverage)h.enable(21);R.push(h.mask)}function E(R){let A=v[R.type],H;if(A){let j=ri[A];H=id.clone(j.uniforms)}else H=R.uniforms;return H}function L(R,A){let H;for(let j=0,re=p.length;j<re;j++){let Q=p[j];if(Q.cacheKey===A){H=Q,++H.usedTimes;break}}if(H===void 0)H=new ug(t,A,R,a),p.push(H);return H}function P(R){if(--R.usedTimes===0){let A=p.indexOf(R);p[A]=p[p.length-1],p.pop(),R.destroy()}}function F(R){u.remove(R)}function X(){u.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:E,acquireProgram:L,releaseProgram:P,releaseShaderCache:F,programs:p,dispose:X}}function pg(){let t=new WeakMap;function n(c){return t.has(c)}function i(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function s(c){t.delete(c)}function o(c,h,u){t.get(c)[h]=u}function a(){t=new WeakMap}return{has:n,get:i,remove:s,update:o,dispose:a}}function mg(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.material.id!==n.material.id)return t.material.id-n.material.id;else if(t.z!==n.z)return t.z-n.z;else return t.id-n.id}function Kc(t,n){if(t.groupOrder!==n.groupOrder)return t.groupOrder-n.groupOrder;else if(t.renderOrder!==n.renderOrder)return t.renderOrder-n.renderOrder;else if(t.z!==n.z)return n.z-t.z;else return t.id-n.id}function $c(){let t=[],n=0,i=[],s=[],o=[];function a(){n=0,i.length=0,s.length=0,o.length=0}function c(m,d,x,v,b,_){let y=t[n];if(y===void 0)y={id:m.id,object:m,geometry:d,material:x,groupOrder:v,renderOrder:m.renderOrder,z:b,group:_},t[n]=y;else y.id=m.id,y.object=m,y.geometry=d,y.material=x,y.groupOrder=v,y.renderOrder=m.renderOrder,y.z=b,y.group=_;return n++,y}function h(m,d,x,v,b,_){let y=c(m,d,x,v,b,_);if(x.transmission>0)s.push(y);else if(x.transparent===!0)o.push(y);else i.push(y)}function u(m,d,x,v,b,_){let y=c(m,d,x,v,b,_);if(x.transmission>0)s.unshift(y);else if(x.transparent===!0)o.unshift(y);else i.unshift(y)}function f(m,d){if(i.length>1)i.sort(m||mg);if(s.length>1)s.sort(d||Kc);if(o.length>1)o.sort(d||Kc)}function p(){for(let m=n,d=t.length;m<d;m++){let x=t[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:s,transparent:o,init:a,push:h,unshift:u,finish:p,sort:f}}function gg(){let t=new WeakMap;function n(s,o){let a=t.get(s),c;if(a===void 0)c=new $c,t.set(s,[c]);else if(o>=a.length)c=new $c,a.push(c);else c=a[o];return c}function i(){t=new WeakMap}return{get:n,dispose:i}}function _g(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let i;switch(n.type){case"DirectionalLight":i={direction:new O,color:new De};break;case"SpotLight":i={position:new O,direction:new O,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new O,color:new De,distance:0,decay:0};break;case"HemisphereLight":i={direction:new O,skyColor:new De,groundColor:new De};break;case"RectAreaLight":i={color:new De,position:new O,halfWidth:new O,halfHeight:new O};break}return t[n.id]=i,i}}}function yg(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let i;switch(n.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1000};break}return t[n.id]=i,i}}}var xg=0;function vg(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function Mg(t){let n=new _g,i=yg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new O);let o=new O,a=new xt,c=new xt;function h(f){let p=0,m=0,d=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let x=0,v=0,b=0,_=0,y=0,T=0,g=0,E=0,L=0,P=0,F=0;f.sort(vg);for(let R=0,A=f.length;R<A;R++){let H=f[R],{color:j,intensity:re,distance:Q}=H,fe=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)p+=j.r*re,m+=j.g*re,d+=j.b*re;else if(H.isLightProbe){for(let le=0;le<9;le++)s.probe[le].addScaledVector(H.sh.coefficients[le],re);F++}else if(H.isDirectionalLight){let le=n.get(H);if(le.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ye=H.shadow,Z=i.get(H);Z.shadowIntensity=ye.intensity,Z.shadowBias=ye.bias,Z.shadowNormalBias=ye.normalBias,Z.shadowRadius=ye.radius,Z.shadowMapSize=ye.mapSize,s.directionalShadow[x]=Z,s.directionalShadowMap[x]=fe,s.directionalShadowMatrix[x]=H.shadow.matrix,T++}s.directional[x]=le,x++}else if(H.isSpotLight){let le=n.get(H);le.position.setFromMatrixPosition(H.matrixWorld),le.color.copy(j).multiplyScalar(re),le.distance=Q,le.coneCos=Math.cos(H.angle),le.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),le.decay=H.decay,s.spot[b]=le;let ye=H.shadow;if(H.map){if(s.spotLightMap[L]=H.map,L++,ye.updateMatrices(H),H.castShadow)P++}if(s.spotLightMatrix[b]=ye.matrix,H.castShadow){let Z=i.get(H);Z.shadowIntensity=ye.intensity,Z.shadowBias=ye.bias,Z.shadowNormalBias=ye.normalBias,Z.shadowRadius=ye.radius,Z.shadowMapSize=ye.mapSize,s.spotShadow[b]=Z,s.spotShadowMap[b]=fe,E++}b++}else if(H.isRectAreaLight){let le=n.get(H);le.color.copy(j).multiplyScalar(re),le.halfWidth.set(H.width*0.5,0,0),le.halfHeight.set(0,H.height*0.5,0),s.rectArea[_]=le,_++}else if(H.isPointLight){let le=n.get(H);if(le.color.copy(H.color).multiplyScalar(H.intensity),le.distance=H.distance,le.decay=H.decay,H.castShadow){let ye=H.shadow,Z=i.get(H);Z.shadowIntensity=ye.intensity,Z.shadowBias=ye.bias,Z.shadowNormalBias=ye.normalBias,Z.shadowRadius=ye.radius,Z.shadowMapSize=ye.mapSize,Z.shadowCameraNear=ye.camera.near,Z.shadowCameraFar=ye.camera.far,s.pointShadow[v]=Z,s.pointShadowMap[v]=fe,s.pointShadowMatrix[v]=H.shadow.matrix,g++}s.point[v]=le,v++}else if(H.isHemisphereLight){let le=n.get(H);le.skyColor.copy(H.color).multiplyScalar(re),le.groundColor.copy(H.groundColor).multiplyScalar(re),s.hemi[y]=le,y++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)s.rectAreaLTC1=ze.LTC_FLOAT_1,s.rectAreaLTC2=ze.LTC_FLOAT_2;else s.rectAreaLTC1=ze.LTC_HALF_1,s.rectAreaLTC2=ze.LTC_HALF_2;s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=d;let X=s.hash;if(X.directionalLength!==x||X.pointLength!==v||X.spotLength!==b||X.rectAreaLength!==_||X.hemiLength!==y||X.numDirectionalShadows!==T||X.numPointShadows!==g||X.numSpotShadows!==E||X.numSpotMaps!==L||X.numLightProbes!==F)s.directional.length=x,s.spot.length=b,s.rectArea.length=_,s.point.length=v,s.hemi.length=y,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=g,s.pointShadowMap.length=g,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=g,s.spotLightMatrix.length=E+L-P,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=F,X.directionalLength=x,X.pointLength=v,X.spotLength=b,X.rectAreaLength=_,X.hemiLength=y,X.numDirectionalShadows=T,X.numPointShadows=g,X.numSpotShadows=E,X.numSpotMaps=L,X.numLightProbes=F,s.version=xg++}function u(f,p){let m=0,d=0,x=0,v=0,b=0,_=p.matrixWorldInverse;for(let y=0,T=f.length;y<T;y++){let g=f[y];if(g.isDirectionalLight){let E=s.directional[m];E.direction.setFromMatrixPosition(g.matrixWorld),o.setFromMatrixPosition(g.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(_),m++}else if(g.isSpotLight){let E=s.spot[x];E.position.setFromMatrixPosition(g.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(g.matrixWorld),o.setFromMatrixPosition(g.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(_),x++}else if(g.isRectAreaLight){let E=s.rectArea[v];E.position.setFromMatrixPosition(g.matrixWorld),E.position.applyMatrix4(_),c.identity(),a.copy(g.matrixWorld),a.premultiply(_),c.extractRotation(a),E.halfWidth.set(g.width*0.5,0,0),E.halfHeight.set(0,g.height*0.5,0),E.halfWidth.applyMatrix4(c),E.halfHeight.applyMatrix4(c),v++}else if(g.isPointLight){let E=s.point[d];E.position.setFromMatrixPosition(g.matrixWorld),E.position.applyMatrix4(_),d++}else if(g.isHemisphereLight){let E=s.hemi[b];E.direction.setFromMatrixPosition(g.matrixWorld),E.direction.transformDirection(_),b++}}}return{setup:h,setupView:u,state:s}}function Jc(t){let n=new Mg(t),i=[],s=[];function o(p){f.camera=p,i.length=0,s.length=0}function a(p){i.push(p)}function c(p){s.push(p)}function h(){n.setup(i)}function u(p){n.setupView(i,p)}let f={lightsArray:i,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:c}}function bg(t){let n=new WeakMap;function i(o,a=0){let c=n.get(o),h;if(c===void 0)h=new Jc(t),n.set(o,[h]);else if(a>=c.length)h=new Jc(t),c.push(h);else h=c[a];return h}function s(){n=new WeakMap}return{get:i,dispose:s}}class Zh extends Fn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jh extends Fn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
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
}`;function Tg(t,n,i){let s=new Io,o=new be,a=new be,c=new Ft,h=new Zh({depthPacking:3201}),u=new jh,f={},p=i.maxTextureSize,m={[0]:1,[1]:0,[2]:2},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Sg,fragmentShader:Eg}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let v=new Gt;v.setAttribute("position",new kt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new se(v,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(P,F,X){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(P.length===0)return;let R=t.getRenderTarget(),A=t.getActiveCubeFace(),H=t.getActiveMipmapLevel(),j=t.state;j.setBlending(0),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let re=y!==3&&this.type===3,Q=y===3&&this.type!==3;for(let fe=0,le=P.length;fe<le;fe++){let ye=P[fe],Z=ye.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ye,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);let Le=Z.getFrameExtents();if(o.multiply(Le),a.copy(Z.mapSize),o.x>p||o.y>p){if(o.x>p)a.x=Math.floor(p/Le.x),o.x=a.x*Le.x,Z.mapSize.x=a.x;if(o.y>p)a.y=Math.floor(p/Le.y),o.y=a.y*Le.y,Z.mapSize.y=a.y}if(Z.map===null||re===!0||Q===!0){let st=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(Z.map!==null)Z.map.dispose();Z.map=new Ii(o.x,o.y,st),Z.map.texture.name=ye.name+".shadowMap",Z.camera.updateProjectionMatrix()}t.setRenderTarget(Z.map),t.clear();let Oe=Z.getViewportCount();for(let st=0;st<Oe;st++){let vt=Z.getViewport(st);c.set(a.x*vt.x,a.y*vt.y,a.x*vt.z,a.y*vt.w),j.viewport(c),Z.updateMatrices(ye,st),s=Z.getFrustum(),E(F,X,Z.camera,ye,this.type)}if(Z.isPointLightShadow!==!0&&this.type===3)T(Z,X);Z.needsUpdate=!1}y=this.type,_.needsUpdate=!1,t.setRenderTarget(R,A,H)};function T(P,F){let X=n.update(b);if(d.defines.VSM_SAMPLES!==P.blurSamples)d.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new Ii(o.x,o.y);d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,t.setRenderTarget(P.mapPass),t.clear(),t.renderBufferDirect(F,null,X,d,b,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,t.setRenderTarget(P.map),t.clear(),t.renderBufferDirect(F,null,X,x,b,null)}function g(P,F,X,R){let A=null,H=X.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(H!==void 0)A=H;else if(A=X.isPointLight===!0?u:h,t.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let j=A.uuid,re=F.uuid,Q=f[j];if(Q===void 0)Q={},f[j]=Q;let fe=Q[re];if(fe===void 0)fe=A.clone(),Q[re]=fe,F.addEventListener("dispose",L);A=fe}if(A.visible=F.visible,A.wireframe=F.wireframe,R===3)A.side=F.shadowSide!==null?F.shadowSide:F.side;else A.side=F.shadowSide!==null?F.shadowSide:m[F.side];if(A.alphaMap=F.alphaMap,A.alphaTest=F.alphaTest,A.map=F.map,A.clipShadows=F.clipShadows,A.clippingPlanes=F.clippingPlanes,A.clipIntersection=F.clipIntersection,A.displacementMap=F.displacementMap,A.displacementScale=F.displacementScale,A.displacementBias=F.displacementBias,A.wireframeLinewidth=F.wireframeLinewidth,A.linewidth=F.linewidth,X.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let j=t.properties.get(A);j.light=X}return A}function E(P,F,X,R,A){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&A===3)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,P.matrixWorld);let re=n.update(P),Q=P.material;if(Array.isArray(Q)){let fe=re.groups;for(let le=0,ye=fe.length;le<ye;le++){let Z=fe[le],Le=Q[Z.materialIndex];if(Le&&Le.visible){let Oe=g(P,Le,R,A);P.onBeforeShadow(t,P,F,X,re,Oe,Z),t.renderBufferDirect(X,null,re,Oe,P,Z),P.onAfterShadow(t,P,F,X,re,Oe,Z)}}}else if(Q.visible){let fe=g(P,Q,R,A);P.onBeforeShadow(t,P,F,X,re,fe,null),t.renderBufferDirect(X,null,re,fe,P,null),P.onAfterShadow(t,P,F,X,re,fe,null)}}}let j=P.children;for(let re=0,Q=j.length;re<Q;re++)E(j[re],F,X,R,A)}function L(P){P.target.removeEventListener("dispose",L);for(let X in f){let R=f[X],A=P.target.uuid;if(A in R)R[A].dispose(),delete R[A]}}}var wg={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function Ag(t,n){function i(){let W=!1,Ae=new Ft,ge=null,_e=new Ft(0,0,0,0);return{setMask:function(Ve){if(ge!==Ve&&!W)t.colorMask(Ve,Ve,Ve,Ve),ge=Ve},setLocked:function(Ve){W=Ve},setClear:function(Ve,Ge,mt,Ut,gt){if(gt===!0)Ve*=Ut,Ge*=Ut,mt*=Ut;if(Ae.set(Ve,Ge,mt,Ut),_e.equals(Ae)===!1)t.clearColor(Ve,Ge,mt,Ut),_e.copy(Ae)},reset:function(){W=!1,ge=null,_e.set(-1,0,0,0)}}}function s(){let W=!1,Ae=!1,ge=null,_e=null,Ve=null;return{setReversed:function(Ge){if(Ae!==Ge){let mt=n.get("EXT_clip_control");if(Ae)mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT);else mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT);let Ut=Ve;Ve=null,this.setClear(Ut)}Ae=Ge},getReversed:function(){return Ae},setTest:function(Ge){if(Ge)B(t.DEPTH_TEST);else ie(t.DEPTH_TEST)},setMask:function(Ge){if(ge!==Ge&&!W)t.depthMask(Ge),ge=Ge},setFunc:function(Ge){if(Ae)Ge=wg[Ge];if(_e!==Ge){switch(Ge){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}_e=Ge}},setLocked:function(Ge){W=Ge},setClear:function(Ge){if(Ve!==Ge){if(Ae)Ge=1-Ge;t.clearDepth(Ge),Ve=Ge}},reset:function(){W=!1,ge=null,_e=null,Ve=null,Ae=!1}}}function o(){let W=!1,Ae=null,ge=null,_e=null,Ve=null,Ge=null,mt=null,Ut=null,gt=null;return{setTest:function(It){if(!W)if(It)B(t.STENCIL_TEST);else ie(t.STENCIL_TEST)},setMask:function(It){if(Ae!==It&&!W)t.stencilMask(It),Ae=It},setFunc:function(It,Rn,$t){if(ge!==It||_e!==Rn||Ve!==$t)t.stencilFunc(It,Rn,$t),ge=It,_e=Rn,Ve=$t},setOp:function(It,Rn,$t){if(Ge!==It||mt!==Rn||Ut!==$t)t.stencilOp(It,Rn,$t),Ge=It,mt=Rn,Ut=$t},setLocked:function(It){W=It},setClear:function(It){if(gt!==It)t.clearStencil(It),gt=It},reset:function(){W=!1,Ae=null,ge=null,_e=null,Ve=null,Ge=null,mt=null,Ut=null,gt=null}}}let a=new i,c=new s,h=new o,u=new WeakMap,f=new WeakMap,p={},m={},d=new WeakMap,x=[],v=null,b=!1,_=null,y=null,T=null,g=null,E=null,L=null,P=null,F=new De(0,0,0),X=0,R=!1,A=null,H=null,j=null,re=null,Q=null,fe=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,ye=0,Z=t.getParameter(t.VERSION);if(Z.indexOf("WebGL")!==-1)ye=parseFloat(/^WebGL (\d)/.exec(Z)[1]),le=ye>=1;else if(Z.indexOf("OpenGL ES")!==-1)ye=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),le=ye>=2;let Le=null,Oe={},st=t.getParameter(t.SCISSOR_BOX),vt=t.getParameter(t.VIEWPORT),me=new Ft().fromArray(st),we=new Ft().fromArray(vt);function Qe(W,Ae,ge,_e){let Ve=new Uint8Array(4),Ge=t.createTexture();t.bindTexture(W,Ge),t.texParameteri(W,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(W,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let mt=0;mt<ge;mt++)if(W===t.TEXTURE_3D||W===t.TEXTURE_2D_ARRAY)t.texImage3D(Ae,0,t.RGBA,1,1,_e,0,t.RGBA,t.UNSIGNED_BYTE,Ve);else t.texImage2D(Ae+mt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ve);return Ge}let Ke={};Ke[t.TEXTURE_2D]=Qe(t.TEXTURE_2D,t.TEXTURE_2D,1),Ke[t.TEXTURE_CUBE_MAP]=Qe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[t.TEXTURE_2D_ARRAY]=Qe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ke[t.TEXTURE_3D]=Qe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),B(t.DEPTH_TEST),c.setFunc(3),Te(!1),ve(1),B(t.CULL_FACE),Me(0);function B(W){if(p[W]!==!0)t.enable(W),p[W]=!0}function ie(W){if(p[W]!==!1)t.disable(W),p[W]=!1}function xe(W,Ae){if(m[W]!==Ae){if(t.bindFramebuffer(W,Ae),m[W]=Ae,W===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=Ae;if(W===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=Ae;return!0}return!1}function G(W,Ae){let ge=x,_e=!1;if(W){if(ge=d.get(Ae),ge===void 0)ge=[],d.set(Ae,ge);let Ve=W.textures;if(ge.length!==Ve.length||ge[0]!==t.COLOR_ATTACHMENT0){for(let Ge=0,mt=Ve.length;Ge<mt;Ge++)ge[Ge]=t.COLOR_ATTACHMENT0+Ge;ge.length=Ve.length,_e=!0}}else if(ge[0]!==t.BACK)ge[0]=t.BACK,_e=!0;if(_e)t.drawBuffers(ge)}function k(W){if(v!==W)return t.useProgram(W),v=W,!0;return!1}let J={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};J[103]=t.MIN,J[104]=t.MAX;let N={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Me(W,Ae,ge,_e,Ve,Ge,mt,Ut,gt,It){if(W===0){if(b===!0)ie(t.BLEND),b=!1;return}if(b===!1)B(t.BLEND),b=!0;if(W!==5){if(W!==_||It!==R){if(y!==100||E!==100)t.blendEquation(t.FUNC_ADD),y=100,E=100;if(It)switch(W){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}T=null,g=null,L=null,P=null,F.set(0,0,0),X=0,_=W,R=It}return}if(Ve=Ve||Ae,Ge=Ge||ge,mt=mt||_e,Ae!==y||Ve!==E)t.blendEquationSeparate(J[Ae],J[Ve]),y=Ae,E=Ve;if(ge!==T||_e!==g||Ge!==L||mt!==P)t.blendFuncSeparate(N[ge],N[_e],N[Ge],N[mt]),T=ge,g=_e,L=Ge,P=mt;if(Ut.equals(F)===!1||gt!==X)t.blendColor(Ut.r,Ut.g,Ut.b,gt),F.copy(Ut),X=gt;_=W,R=!1}function pe(W,Ae){W.side===2?ie(t.CULL_FACE):B(t.CULL_FACE);let ge=W.side===1;if(Ae)ge=!ge;Te(ge),W.blending===1&&W.transparent===!1?Me(0):Me(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),c.setFunc(W.depthFunc),c.setTest(W.depthTest),c.setMask(W.depthWrite),a.setMask(W.colorWrite);let _e=W.stencilWrite;if(h.setTest(_e),_e)h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass);Fe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?B(t.SAMPLE_ALPHA_TO_COVERAGE):ie(t.SAMPLE_ALPHA_TO_COVERAGE)}function Te(W){if(A!==W){if(W)t.frontFace(t.CW);else t.frontFace(t.CCW);A=W}}function ve(W){if(W!==0){if(B(t.CULL_FACE),W!==H)if(W===1)t.cullFace(t.BACK);else if(W===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ie(t.CULL_FACE);H=W}function ot(W){if(W!==j){if(le)t.lineWidth(W);j=W}}function Fe(W,Ae,ge){if(W){if(B(t.POLYGON_OFFSET_FILL),re!==Ae||Q!==ge)t.polygonOffset(Ae,ge),re=Ae,Q=ge}else ie(t.POLYGON_OFFSET_FILL)}function Ce(W){if(W)B(t.SCISSOR_TEST);else ie(t.SCISSOR_TEST)}function D(W){if(W===void 0)W=t.TEXTURE0+fe-1;if(Le!==W)t.activeTexture(W),Le=W}function w(W,Ae,ge){if(ge===void 0)if(Le===null)ge=t.TEXTURE0+fe-1;else ge=Le;let _e=Oe[ge];if(_e===void 0)_e={type:void 0,texture:void 0},Oe[ge]=_e;if(_e.type!==W||_e.texture!==Ae){if(Le!==ge)t.activeTexture(ge),Le=ge;t.bindTexture(W,Ae||Ke[W]),_e.type=W,_e.texture=Ae}}function V(){let W=Oe[Le];if(W!==void 0&&W.type!==void 0)t.bindTexture(W.type,null),W.type=void 0,W.texture=void 0}function ce(){try{t.compressedTexImage2D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{t.compressedTexImage3D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{t.texSubImage2D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{t.texSubImage3D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{t.texStorage2D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{t.texStorage3D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(){try{t.texImage2D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{t.texImage3D.apply(t,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(W){if(me.equals(W)===!1)t.scissor(W.x,W.y,W.z,W.w),me.copy(W)}function Ze(W){if(we.equals(W)===!1)t.viewport(W.x,W.y,W.z,W.w),we.copy(W)}function pt(W,Ae){let ge=f.get(Ae);if(ge===void 0)ge=new WeakMap,f.set(Ae,ge);let _e=ge.get(W);if(_e===void 0)_e=t.getUniformBlockIndex(Ae,W.name),ge.set(W,_e)}function Mt(W,Ae){let _e=f.get(Ae).get(W);if(u.get(Ae)!==_e)t.uniformBlockBinding(Ae,_e,W.__bindingPointIndex),u.set(Ae,_e)}function Yt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},Le=null,Oe={},m={},d=new WeakMap,x=[],v=null,b=!1,_=null,y=null,T=null,g=null,E=null,L=null,P=null,F=new De(0,0,0),X=0,R=!1,A=null,H=null,j=null,re=null,Q=null,me.set(0,0,t.canvas.width,t.canvas.height),we.set(0,0,t.canvas.width,t.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:B,disable:ie,bindFramebuffer:xe,drawBuffers:G,useProgram:k,setBlending:Me,setMaterial:pe,setFlipSided:Te,setCullFace:ve,setLineWidth:ot,setPolygonOffset:Fe,setScissorTest:Ce,activeTexture:D,bindTexture:w,unbindTexture:V,compressedTexImage2D:ce,compressedTexImage3D:de,texImage2D:$e,texImage3D:Et,updateUBOMapping:pt,uniformBlockBinding:Mt,texStorage2D:ft,texStorage3D:Pe,texSubImage2D:ae,texSubImage3D:rt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Xe,scissor:dt,viewport:Ze,reset:Yt}}function Zc(t,n,i,s){let o=Rg(s);switch(i){case 1021:return t*n;case 1024:return t*n;case 1025:return t*n*2;case 1028:return t*n/o.components*o.byteLength;case 1029:return t*n/o.components*o.byteLength;case 1030:return t*n*2/o.components*o.byteLength;case 1031:return t*n*2/o.components*o.byteLength;case 1022:return t*n*3/o.components*o.byteLength;case 1023:return t*n*4/o.components*o.byteLength;case 1033:return t*n*4/o.components*o.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(n,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function Rg(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function Cg(t,n,i,s,o,a,c){let h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new be,p=new WeakMap,m,d=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(D){}function v(D,w){return x?new OffscreenCanvas(D,w):yr("canvas")}function b(D,w,V){let ce=1,de=Ce(D);if(de.width>V||de.height>V)ce=V/Math.max(de.width,de.height);if(ce<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ae=Math.floor(ce*de.width),rt=Math.floor(ce*de.height);if(m===void 0)m=v(ae,rt);let Be=w?v(ae,rt):m;return Be.width=ae,Be.height=rt,Be.getContext("2d").drawImage(D,0,0,ae,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ae+"x"+rt+")."),Be}else{if("data"in D)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+").");return D}return D}function _(D){return D.generateMipmaps}function y(D){t.generateMipmap(D)}function T(D){if(D.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(D.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function g(D,w,V,ce,de=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae=w;if(w===t.RED){if(V===t.FLOAT)ae=t.R32F;if(V===t.HALF_FLOAT)ae=t.R16F;if(V===t.UNSIGNED_BYTE)ae=t.R8}if(w===t.RED_INTEGER){if(V===t.UNSIGNED_BYTE)ae=t.R8UI;if(V===t.UNSIGNED_SHORT)ae=t.R16UI;if(V===t.UNSIGNED_INT)ae=t.R32UI;if(V===t.BYTE)ae=t.R8I;if(V===t.SHORT)ae=t.R16I;if(V===t.INT)ae=t.R32I}if(w===t.RG){if(V===t.FLOAT)ae=t.RG32F;if(V===t.HALF_FLOAT)ae=t.RG16F;if(V===t.UNSIGNED_BYTE)ae=t.RG8}if(w===t.RG_INTEGER){if(V===t.UNSIGNED_BYTE)ae=t.RG8UI;if(V===t.UNSIGNED_SHORT)ae=t.RG16UI;if(V===t.UNSIGNED_INT)ae=t.RG32UI;if(V===t.BYTE)ae=t.RG8I;if(V===t.SHORT)ae=t.RG16I;if(V===t.INT)ae=t.RG32I}if(w===t.RGB_INTEGER){if(V===t.UNSIGNED_BYTE)ae=t.RGB8UI;if(V===t.UNSIGNED_SHORT)ae=t.RGB16UI;if(V===t.UNSIGNED_INT)ae=t.RGB32UI;if(V===t.BYTE)ae=t.RGB8I;if(V===t.SHORT)ae=t.RGB16I;if(V===t.INT)ae=t.RGB32I}if(w===t.RGBA_INTEGER){if(V===t.UNSIGNED_BYTE)ae=t.RGBA8UI;if(V===t.UNSIGNED_SHORT)ae=t.RGBA16UI;if(V===t.UNSIGNED_INT)ae=t.RGBA32UI;if(V===t.BYTE)ae=t.RGBA8I;if(V===t.SHORT)ae=t.RGBA16I;if(V===t.INT)ae=t.RGBA32I}if(w===t.RGB){if(V===t.UNSIGNED_INT_5_9_9_9_REV)ae=t.RGB9_E5}if(w===t.RGBA){let rt=de?"linear":Rt.getTransfer(ce);if(V===t.FLOAT)ae=t.RGBA32F;if(V===t.HALF_FLOAT)ae=t.RGBA16F;if(V===t.UNSIGNED_BYTE)ae=rt==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(V===t.UNSIGNED_SHORT_4_4_4_4)ae=t.RGBA4;if(V===t.UNSIGNED_SHORT_5_5_5_1)ae=t.RGB5_A1}if(ae===t.R16F||ae===t.R32F||ae===t.RG16F||ae===t.RG32F||ae===t.RGBA16F||ae===t.RGBA32F)n.get("EXT_color_buffer_float");return ae}function E(D,w){let V;if(D){if(w===null||w===1014||w===1020)V=t.DEPTH24_STENCIL8;else if(w===1015)V=t.DEPTH32F_STENCIL8;else if(w===1012)V=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(w===null||w===1014||w===1020)V=t.DEPTH_COMPONENT24;else if(w===1015)V=t.DEPTH_COMPONENT32F;else if(w===1012)V=t.DEPTH_COMPONENT16;return V}function L(D,w){if(_(D)===!0||D.isFramebufferTexture&&D.minFilter!==1003&&D.minFilter!==1006)return Math.log2(Math.max(w.width,w.height))+1;else if(D.mipmaps!==void 0&&D.mipmaps.length>0)return D.mipmaps.length;else if(D.isCompressedTexture&&Array.isArray(D.image))return w.mipmaps.length;else return 1}function P(D){let w=D.target;if(w.removeEventListener("dispose",P),X(w),w.isVideoTexture)p.delete(w)}function F(D){let w=D.target;w.removeEventListener("dispose",F),A(w)}function X(D){let w=s.get(D);if(w.__webglInit===void 0)return;let V=D.source,ce=d.get(V);if(ce){let de=ce[w.__cacheKey];if(de.usedTimes--,de.usedTimes===0)R(D);if(Object.keys(ce).length===0)d.delete(V)}s.remove(D)}function R(D){let w=s.get(D);t.deleteTexture(w.__webglTexture);let V=D.source,ce=d.get(V);delete ce[w.__cacheKey],c.memory.textures--}function A(D){let w=s.get(D);if(D.depthTexture)D.depthTexture.dispose(),s.remove(D.depthTexture);if(D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let de=0;de<w.__webglFramebuffer[ce].length;de++)t.deleteFramebuffer(w.__webglFramebuffer[ce][de]);else t.deleteFramebuffer(w.__webglFramebuffer[ce]);if(w.__webglDepthbuffer)t.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)t.deleteFramebuffer(w.__webglFramebuffer[ce]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer)t.deleteRenderbuffer(w.__webglDepthbuffer);if(w.__webglMultisampledFramebuffer)t.deleteFramebuffer(w.__webglMultisampledFramebuffer);if(w.__webglColorRenderbuffer){for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)if(w.__webglColorRenderbuffer[ce])t.deleteRenderbuffer(w.__webglColorRenderbuffer[ce])}if(w.__webglDepthRenderbuffer)t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=D.textures;for(let ce=0,de=V.length;ce<de;ce++){let ae=s.get(V[ce]);if(ae.__webglTexture)t.deleteTexture(ae.__webglTexture),c.memory.textures--;s.remove(V[ce])}s.remove(D)}let H=0;function j(){H=0}function re(){let D=H;if(D>=o.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures);return H+=1,D}function Q(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function fe(D,w){let V=s.get(D);if(D.isVideoTexture)ot(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){let ce=D.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{we(V,D,w);return}}i.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+w)}function le(D,w){let V=s.get(D);if(D.version>0&&V.__version!==D.version){we(V,D,w);return}i.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+w)}function ye(D,w){let V=s.get(D);if(D.version>0&&V.__version!==D.version){we(V,D,w);return}i.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+w)}function Z(D,w){let V=s.get(D);if(D.version>0&&V.__version!==D.version){Qe(V,D,w);return}i.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+w)}let Le={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},Oe={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},st={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function vt(D,w){if(w.type===1015&&n.has("OES_texture_float_linear")===!1&&(w.magFilter===1006||w.magFilter===1007||w.magFilter===1005||w.magFilter===1008||w.minFilter===1006||w.minFilter===1007||w.minFilter===1005||w.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(D,t.TEXTURE_WRAP_S,Le[w.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,Le[w.wrapT]),D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)t.texParameteri(D,t.TEXTURE_WRAP_R,Le[w.wrapR]);if(t.texParameteri(D,t.TEXTURE_MAG_FILTER,Oe[w.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,Oe[w.minFilter]),w.compareFunction)t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,st[w.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===1003)return;if(w.minFilter!==1005&&w.minFilter!==1008)return;if(w.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){let V=n.get("EXT_texture_filter_anisotropic");t.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function me(D,w){let V=!1;if(D.__webglInit===void 0)D.__webglInit=!0,w.addEventListener("dispose",P);let ce=w.source,de=d.get(ce);if(de===void 0)de={},d.set(ce,de);let ae=Q(w);if(ae!==D.__cacheKey){if(de[ae]===void 0)de[ae]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,V=!0;de[ae].usedTimes++;let rt=de[D.__cacheKey];if(rt!==void 0){if(de[D.__cacheKey].usedTimes--,rt.usedTimes===0)R(w)}D.__cacheKey=ae,D.__webglTexture=de[ae].texture}return V}function we(D,w,V){let ce=t.TEXTURE_2D;if(w.isDataArrayTexture||w.isCompressedArrayTexture)ce=t.TEXTURE_2D_ARRAY;if(w.isData3DTexture)ce=t.TEXTURE_3D;let de=me(D,w),ae=w.source;i.bindTexture(ce,D.__webglTexture,t.TEXTURE0+V);let rt=s.get(ae);if(ae.version!==rt.__version||de===!0){i.activeTexture(t.TEXTURE0+V);let Be=Rt.getPrimaries(Rt.workingColorSpace),Xe=w.colorSpace===""?null:Rt.getPrimaries(w.colorSpace),ft=w.colorSpace===""||Be===Xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Pe=b(w.image,!1,o.maxTextureSize);Pe=Fe(w,Pe);let $e=a.convert(w.format,w.colorSpace),Et=a.convert(w.type),dt=g(w.internalFormat,$e,Et,w.colorSpace,w.isVideoTexture);vt(ce,w);let Ze,pt=w.mipmaps,Mt=w.isVideoTexture!==!0,Yt=rt.__version===void 0||de===!0,W=ae.dataReady,Ae=L(w,Pe);if(w.isDepthTexture){if(dt=E(w.format===1027,w.type),Yt)if(Mt)i.texStorage2D(t.TEXTURE_2D,1,dt,Pe.width,Pe.height);else i.texImage2D(t.TEXTURE_2D,0,dt,Pe.width,Pe.height,0,$e,Et,null)}else if(w.isDataTexture)if(pt.length>0){if(Mt&&Yt)i.texStorage2D(t.TEXTURE_2D,Ae,dt,pt[0].width,pt[0].height);for(let ge=0,_e=pt.length;ge<_e;ge++)if(Ze=pt[ge],Mt){if(W)i.texSubImage2D(t.TEXTURE_2D,ge,0,0,Ze.width,Ze.height,$e,Et,Ze.data)}else i.texImage2D(t.TEXTURE_2D,ge,dt,Ze.width,Ze.height,0,$e,Et,Ze.data);w.generateMipmaps=!1}else if(Mt){if(Yt)i.texStorage2D(t.TEXTURE_2D,Ae,dt,Pe.width,Pe.height);if(W)i.texSubImage2D(t.TEXTURE_2D,0,0,0,Pe.width,Pe.height,$e,Et,Pe.data)}else i.texImage2D(t.TEXTURE_2D,0,dt,Pe.width,Pe.height,0,$e,Et,Pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){if(Mt&&Yt)i.texStorage3D(t.TEXTURE_2D_ARRAY,Ae,dt,pt[0].width,pt[0].height,Pe.depth);for(let ge=0,_e=pt.length;ge<_e;ge++)if(Ze=pt[ge],w.format!==1023)if($e!==null)if(Mt){if(W)if(w.layerUpdates.size>0){let Ve=Zc(Ze.width,Ze.height,w.format,w.type);for(let Ge of w.layerUpdates){let mt=Ze.data.subarray(Ge*Ve/Ze.data.BYTES_PER_ELEMENT,(Ge+1)*Ve/Ze.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,Ge,Ze.width,Ze.height,1,$e,mt)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,Ze.width,Ze.height,Pe.depth,$e,Ze.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ge,dt,Ze.width,Ze.height,Pe.depth,0,Ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Mt){if(W)i.texSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,Ze.width,Ze.height,Pe.depth,$e,Et,Ze.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,ge,dt,Ze.width,Ze.height,Pe.depth,0,$e,Et,Ze.data)}else{if(Mt&&Yt)i.texStorage2D(t.TEXTURE_2D,Ae,dt,pt[0].width,pt[0].height);for(let ge=0,_e=pt.length;ge<_e;ge++)if(Ze=pt[ge],w.format!==1023)if($e!==null)if(Mt){if(W)i.compressedTexSubImage2D(t.TEXTURE_2D,ge,0,0,Ze.width,Ze.height,$e,Ze.data)}else i.compressedTexImage2D(t.TEXTURE_2D,ge,dt,Ze.width,Ze.height,0,Ze.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Mt){if(W)i.texSubImage2D(t.TEXTURE_2D,ge,0,0,Ze.width,Ze.height,$e,Et,Ze.data)}else i.texImage2D(t.TEXTURE_2D,ge,dt,Ze.width,Ze.height,0,$e,Et,Ze.data)}else if(w.isDataArrayTexture)if(Mt){if(Yt)i.texStorage3D(t.TEXTURE_2D_ARRAY,Ae,dt,Pe.width,Pe.height,Pe.depth);if(W)if(w.layerUpdates.size>0){let ge=Zc(Pe.width,Pe.height,w.format,w.type);for(let _e of w.layerUpdates){let Ve=Pe.data.subarray(_e*ge/Pe.data.BYTES_PER_ELEMENT,(_e+1)*ge/Pe.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,_e,Pe.width,Pe.height,1,$e,Et,Ve)}w.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,$e,Et,Pe.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,dt,Pe.width,Pe.height,Pe.depth,0,$e,Et,Pe.data);else if(w.isData3DTexture)if(Mt){if(Yt)i.texStorage3D(t.TEXTURE_3D,Ae,dt,Pe.width,Pe.height,Pe.depth);if(W)i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,$e,Et,Pe.data)}else i.texImage3D(t.TEXTURE_3D,0,dt,Pe.width,Pe.height,Pe.depth,0,$e,Et,Pe.data);else if(w.isFramebufferTexture){if(Yt)if(Mt)i.texStorage2D(t.TEXTURE_2D,Ae,dt,Pe.width,Pe.height);else{let ge=Pe.width,_e=Pe.height;for(let Ve=0;Ve<Ae;Ve++)i.texImage2D(t.TEXTURE_2D,Ve,dt,ge,_e,0,$e,Et,null),ge>>=1,_e>>=1}}else if(pt.length>0){if(Mt&&Yt){let ge=Ce(pt[0]);i.texStorage2D(t.TEXTURE_2D,Ae,dt,ge.width,ge.height)}for(let ge=0,_e=pt.length;ge<_e;ge++)if(Ze=pt[ge],Mt){if(W)i.texSubImage2D(t.TEXTURE_2D,ge,0,0,$e,Et,Ze)}else i.texImage2D(t.TEXTURE_2D,ge,dt,$e,Et,Ze);w.generateMipmaps=!1}else if(Mt){if(Yt){let ge=Ce(Pe);i.texStorage2D(t.TEXTURE_2D,Ae,dt,ge.width,ge.height)}if(W)i.texSubImage2D(t.TEXTURE_2D,0,0,0,$e,Et,Pe)}else i.texImage2D(t.TEXTURE_2D,0,dt,$e,Et,Pe);if(_(w))y(ce);if(rt.__version=ae.version,w.onUpdate)w.onUpdate(w)}D.__version=w.version}function Qe(D,w,V){if(w.image.length!==6)return;let ce=me(D,w),de=w.source;i.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+V);let ae=s.get(de);if(de.version!==ae.__version||ce===!0){i.activeTexture(t.TEXTURE0+V);let rt=Rt.getPrimaries(Rt.workingColorSpace),Be=w.colorSpace===""?null:Rt.getPrimaries(w.colorSpace),Xe=w.colorSpace===""||rt===Be?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ft=w.isCompressedTexture||w.image[0].isCompressedTexture,Pe=w.image[0]&&w.image[0].isDataTexture,$e=[];for(let _e=0;_e<6;_e++){if(!ft&&!Pe)$e[_e]=b(w.image[_e],!0,o.maxCubemapSize);else $e[_e]=Pe?w.image[_e].image:w.image[_e];$e[_e]=Fe(w,$e[_e])}let Et=$e[0],dt=a.convert(w.format,w.colorSpace),Ze=a.convert(w.type),pt=g(w.internalFormat,dt,Ze,w.colorSpace),Mt=w.isVideoTexture!==!0,Yt=ae.__version===void 0||ce===!0,W=de.dataReady,Ae=L(w,Et);vt(t.TEXTURE_CUBE_MAP,w);let ge;if(ft){if(Mt&&Yt)i.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,pt,Et.width,Et.height);for(let _e=0;_e<6;_e++){ge=$e[_e].mipmaps;for(let Ve=0;Ve<ge.length;Ve++){let Ge=ge[Ve];if(w.format!==1023)if(dt!==null)if(Mt){if(W)i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,Ge.width,Ge.height,dt,Ge.data)}else i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,pt,Ge.width,Ge.height,0,Ge.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Mt){if(W)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,Ge.width,Ge.height,dt,Ze,Ge.data)}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,pt,Ge.width,Ge.height,0,dt,Ze,Ge.data)}}}else{if(ge=w.mipmaps,Mt&&Yt){if(ge.length>0)Ae++;let _e=Ce($e[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,pt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Pe){if(Mt){if(W)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,$e[_e].width,$e[_e].height,dt,Ze,$e[_e].data)}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pt,$e[_e].width,$e[_e].height,0,dt,Ze,$e[_e].data);for(let Ve=0;Ve<ge.length;Ve++){let mt=ge[Ve].image[_e].image;if(Mt){if(W)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,mt.width,mt.height,dt,Ze,mt.data)}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,pt,mt.width,mt.height,0,dt,Ze,mt.data)}}else{if(Mt){if(W)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,dt,Ze,$e[_e])}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pt,dt,Ze,$e[_e]);for(let Ve=0;Ve<ge.length;Ve++){let Ge=ge[Ve];if(Mt){if(W)i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,dt,Ze,Ge.image[_e])}else i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,pt,dt,Ze,Ge.image[_e])}}}if(_(w))y(t.TEXTURE_CUBE_MAP);if(ae.__version=de.version,w.onUpdate)w.onUpdate(w)}D.__version=w.version}function Ke(D,w,V,ce,de,ae){let rt=a.convert(V.format,V.colorSpace),Be=a.convert(V.type),Xe=g(V.internalFormat,rt,Be,V.colorSpace),ft=s.get(w),Pe=s.get(V);if(Pe.__renderTarget=w,!ft.__hasExternalTextures){let $e=Math.max(1,w.width>>ae),Et=Math.max(1,w.height>>ae);if(de===t.TEXTURE_3D||de===t.TEXTURE_2D_ARRAY)i.texImage3D(de,ae,Xe,$e,Et,w.depth,0,rt,Be,null);else i.texImage2D(de,ae,Xe,$e,Et,0,rt,Be,null)}if(i.bindFramebuffer(t.FRAMEBUFFER,D),ve(w))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,de,Pe.__webglTexture,0,Te(w));else if(de===t.TEXTURE_2D||de>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ce,de,Pe.__webglTexture,ae);i.bindFramebuffer(t.FRAMEBUFFER,null)}function B(D,w,V){if(t.bindRenderbuffer(t.RENDERBUFFER,D),w.depthBuffer){let ce=w.depthTexture,de=ce&&ce.isDepthTexture?ce.type:null,ae=E(w.stencilBuffer,de),rt=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Be=Te(w);if(ve(w))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Be,ae,w.width,w.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,Be,ae,w.width,w.height);else t.renderbufferStorage(t.RENDERBUFFER,ae,w.width,w.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,rt,t.RENDERBUFFER,D)}else{let ce=w.textures;for(let de=0;de<ce.length;de++){let ae=ce[de],rt=a.convert(ae.format,ae.colorSpace),Be=a.convert(ae.type),Xe=g(ae.internalFormat,rt,Be,ae.colorSpace),ft=Te(w);if(V&&ve(w)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,ft,Xe,w.width,w.height);else if(ve(w))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ft,Xe,w.width,w.height);else t.renderbufferStorage(t.RENDERBUFFER,Xe,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ie(D,w){if(w&&w.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(t.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=s.get(w.depthTexture);if(ce.__renderTarget=w,!ce.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0;fe(w.depthTexture,0);let de=ce.__webglTexture,ae=Te(w);if(w.depthTexture.format===1026)if(ve(w))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,de,0,ae);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,de,0);else if(w.depthTexture.format===1027)if(ve(w))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,de,0,ae);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,de,0);else throw Error("Unknown depthTexture format")}function xe(D){let w=s.get(D),V=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ce=D.depthTexture;if(w.__depthDisposeCallback)w.__depthDisposeCallback();if(ce){let de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",de)};ce.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=ce}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw Error("target.depthTexture not supported in Cube render targets");ie(w.__webglFramebuffer,D)}else if(V){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(i.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=t.createRenderbuffer(),B(w.__webglDepthbuffer[ce],D,!1);else{let de=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[ce];t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,de,t.RENDERBUFFER,ae)}}else if(i.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),B(w.__webglDepthbuffer,D,!1);else{let ce=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,de)}i.bindFramebuffer(t.FRAMEBUFFER,null)}function G(D,w,V){let ce=s.get(D);if(w!==void 0)Ke(ce.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(V!==void 0)xe(D)}function k(D){let w=D.texture,V=s.get(D),ce=s.get(w);D.addEventListener("dispose",F);let de=D.textures,ae=D.isWebGLCubeRenderTarget===!0,rt=de.length>1;if(!rt){if(ce.__webglTexture===void 0)ce.__webglTexture=t.createTexture();ce.__version=w.version,c.memory.textures++}if(ae){V.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[Be]=[];for(let Xe=0;Xe<w.mipmaps.length;Xe++)V.__webglFramebuffer[Be][Xe]=t.createFramebuffer()}else V.__webglFramebuffer[Be]=t.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let Be=0;Be<w.mipmaps.length;Be++)V.__webglFramebuffer[Be]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(rt)for(let Be=0,Xe=de.length;Be<Xe;Be++){let ft=s.get(de[Be]);if(ft.__webglTexture===void 0)ft.__webglTexture=t.createTexture(),c.memory.textures++}if(D.samples>0&&ve(D)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Be=0;Be<de.length;Be++){let Xe=de[Be];V.__webglColorRenderbuffer[Be]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[Be]);let ft=a.convert(Xe.format,Xe.colorSpace),Pe=a.convert(Xe.type),$e=g(Xe.internalFormat,ft,Pe,Xe.colorSpace,D.isXRRenderTarget===!0),Et=Te(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,Et,$e,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.RENDERBUFFER,V.__webglColorRenderbuffer[Be])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer)V.__webglDepthRenderbuffer=t.createRenderbuffer(),B(V.__webglDepthRenderbuffer,D,!0);i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ae){i.bindTexture(t.TEXTURE_CUBE_MAP,ce.__webglTexture),vt(t.TEXTURE_CUBE_MAP,w);for(let Be=0;Be<6;Be++)if(w.mipmaps&&w.mipmaps.length>0)for(let Xe=0;Xe<w.mipmaps.length;Xe++)Ke(V.__webglFramebuffer[Be][Xe],D,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Xe);else Ke(V.__webglFramebuffer[Be],D,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);if(_(w))y(t.TEXTURE_CUBE_MAP);i.unbindTexture()}else if(rt){for(let Be=0,Xe=de.length;Be<Xe;Be++){let ft=de[Be],Pe=s.get(ft);if(i.bindTexture(t.TEXTURE_2D,Pe.__webglTexture),vt(t.TEXTURE_2D,ft),Ke(V.__webglFramebuffer,D,ft,t.COLOR_ATTACHMENT0+Be,t.TEXTURE_2D,0),_(ft))y(t.TEXTURE_2D)}i.unbindTexture()}else{let Be=t.TEXTURE_2D;if(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)Be=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(i.bindTexture(Be,ce.__webglTexture),vt(Be,w),w.mipmaps&&w.mipmaps.length>0)for(let Xe=0;Xe<w.mipmaps.length;Xe++)Ke(V.__webglFramebuffer[Xe],D,w,t.COLOR_ATTACHMENT0,Be,Xe);else Ke(V.__webglFramebuffer,D,w,t.COLOR_ATTACHMENT0,Be,0);if(_(w))y(Be);i.unbindTexture()}if(D.depthBuffer)xe(D)}function J(D){let w=D.textures;for(let V=0,ce=w.length;V<ce;V++){let de=w[V];if(_(de)){let ae=T(D),rt=s.get(de).__webglTexture;i.bindTexture(ae,rt),y(ae),i.unbindTexture()}}}let N=[],Me=[];function pe(D){if(D.samples>0){if(ve(D)===!1){let{textures:w,width:V,height:ce}=D,de=t.COLOR_BUFFER_BIT,ae=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,rt=s.get(D),Be=w.length>1;if(Be)for(let Xe=0;Xe<w.length;Xe++)i.bindFramebuffer(t.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Xe,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,rt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Xe,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Xe=0;Xe<w.length;Xe++){if(D.resolveDepthBuffer){if(D.depthBuffer)de|=t.DEPTH_BUFFER_BIT;if(D.stencilBuffer&&D.resolveStencilBuffer)de|=t.STENCIL_BUFFER_BIT}if(Be){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,rt.__webglColorRenderbuffer[Xe]);let ft=s.get(w[Xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ft,0)}if(t.blitFramebuffer(0,0,V,ce,0,0,V,ce,de,t.NEAREST),u===!0){if(N.length=0,Me.length=0,N.push(t.COLOR_ATTACHMENT0+Xe),D.depthBuffer&&D.resolveDepthBuffer===!1)N.push(ae),Me.push(ae),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Me);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,N)}}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Be)for(let Xe=0;Xe<w.length;Xe++){i.bindFramebuffer(t.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Xe,t.RENDERBUFFER,rt.__webglColorRenderbuffer[Xe]);let ft=s.get(w[Xe]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,rt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Xe,t.TEXTURE_2D,ft,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&u){let w=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function Te(D){return Math.min(o.maxSamples,D.samples)}function ve(D){let w=s.get(D);return D.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ot(D){let w=c.render.frame;if(p.get(D)!==w)p.set(D,w),D.update()}function Fe(D,w){let{colorSpace:V,format:ce,type:de}=D;if(D.isCompressedTexture===!0||D.isVideoTexture===!0)return w;if(V!=="srgb-linear"&&V!=="")if(Rt.getTransfer(V)==="srgb"){if(ce!==1023||de!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",V);return w}function Ce(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement)f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height;else if(typeof VideoFrame<"u"&&D instanceof VideoFrame)f.width=D.displayWidth,f.height=D.displayHeight;else f.width=D.width,f.height=D.height;return f}this.allocateTextureUnit=re,this.resetTextureUnits=j,this.setTexture2D=fe,this.setTexture2DArray=le,this.setTexture3D=ye,this.setTextureCube=Z,this.rebindTextures=G,this.setupRenderTarget=k,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=ve}function Pg(t,n){function i(s,o=""){let a,c=Rt.getTransfer(o);if(s===1009)return t.UNSIGNED_BYTE;if(s===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(s===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(s===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(s===1010)return t.BYTE;if(s===1011)return t.SHORT;if(s===1012)return t.UNSIGNED_SHORT;if(s===1013)return t.INT;if(s===1014)return t.UNSIGNED_INT;if(s===1015)return t.FLOAT;if(s===1016)return t.HALF_FLOAT;if(s===1021)return t.ALPHA;if(s===1022)return t.RGB;if(s===1023)return t.RGBA;if(s===1024)return t.LUMINANCE;if(s===1025)return t.LUMINANCE_ALPHA;if(s===1026)return t.DEPTH_COMPONENT;if(s===1027)return t.DEPTH_STENCIL;if(s===1028)return t.RED;if(s===1029)return t.RED_INTEGER;if(s===1030)return t.RG;if(s===1031)return t.RG_INTEGER;if(s===1033)return t.RGBA_INTEGER;if(s===33776||s===33777||s===33778||s===33779)if(c==="srgb")if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===35840||s===35841||s===35842||s===35843)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===36196||s===37492||s===37496)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(s===36196||s===37492)return c==="srgb"?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===37496)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===37808||s===37809||s===37810||s===37811||s===37812||s===37813||s===37814||s===37815||s===37816||s===37817||s===37818||s===37819||s===37820||s===37821)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(s===37808)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===37809)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===37810)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===37811)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===37812)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===37813)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===37814)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===37815)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===37816)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===37817)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===37818)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===37819)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===37820)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===37821)return c==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===36492||s===36494||s===36495)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(s===36492)return c==="srgb"?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===36283||s===36284||s===36285||s===36286)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(s===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(s===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(s===1020)return t.UNSIGNED_INT_24_8;return t[s]!==void 0?t[s]:null}return{convert:i}}class Qh extends nn{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Xt extends Dt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Ig={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,n,i){let s=null,o=null,a=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let v of t.hand.values()){let b=n.getJointPose(v,i),_=this._getHandJoint(u,v);if(b!==null)_.matrix.fromArray(b.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=b.radius;_.visible=b!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=f.position.distanceTo(p.position),d=0.02,x=0.005;if(u.inputState.pinching&&m>d+x)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=d-x)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(o=n.getPose(t.gripSpace,i),o!==null){if(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity);else h.hasLinearVelocity=!1;if(o.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(s=n.getPose(t.targetRaySpace,i),s===null&&o!==null)s=o;if(s!==null){if(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity);else c.hasLinearVelocity=!1;if(s.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(Ig)}}}if(c!==null)c.visible=s!==null;if(h!==null)h.visible=o!==null;if(u!==null)u.visible=a!==null;return this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`;class eu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let s=new Qt,o=t.properties.get(s);if(o.__webglTexture=n.texture,n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)this.depthNear=n.depthNear,this.depthFar=n.depthFar;this.texture=s}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,i=new Qn({vertexShader:Lg,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new se(new bn(20,20),i)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tu extends Zi{constructor(t,n){super();let i=this,s=null,o=1,a=null,c="local-floor",h=1,u=null,f=null,p=null,m=null,d=null,x=null,v=new eu,b=n.getContextAttributes(),_=null,y=null,T=[],g=[],E=new be,L=null,P=new nn;P.viewport=new Ft;let F=new nn;F.viewport=new Ft;let X=[P,F],R=new Qh,A=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(me){let we=T[me];if(we===void 0)we=new So,T[me]=we;return we.getTargetRaySpace()},this.getControllerGrip=function(me){let we=T[me];if(we===void 0)we=new So,T[me]=we;return we.getGripSpace()},this.getHand=function(me){let we=T[me];if(we===void 0)we=new So,T[me]=we;return we.getHandSpace()};function j(me){let we=g.indexOf(me.inputSource);if(we===-1)return;let Qe=T[we];if(Qe!==void 0)Qe.update(me.inputSource,me.frame,u||a),Qe.dispatchEvent({type:me.type,data:me.inputSource})}function re(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",Q);for(let me=0;me<T.length;me++){let we=g[me];if(we===null)continue;g[me]=null,T[me].disconnect(we)}A=null,H=null,v.reset(),t.setRenderTarget(_),d=null,m=null,p=null,s=null,y=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(me){if(o=me,i.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(me){if(c=me,i.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(me){u=me},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(me){if(s=me,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",re),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0)await n.makeXRCompatible();if(L=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,n,we),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ii(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil})}else{let we=null,Qe=null,Ke=null;if(b.depth)Ke=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,we=b.stencil?1027:1026,Qe=b.stencil?1020:1014;let B={colorFormat:n.RGBA8,depthFormat:Ke,scaleFactor:o};p=new XRWebGLBinding(s,n),m=p.createProjectionLayer(B),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new Ii(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new fl(m.textureWidth,m.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(c),vt.setContext(s),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(me){for(let we=0;we<me.removed.length;we++){let Qe=me.removed[we],Ke=g.indexOf(Qe);if(Ke>=0)g[Ke]=null,T[Ke].disconnect(Qe)}for(let we=0;we<me.added.length;we++){let Qe=me.added[we],Ke=g.indexOf(Qe);if(Ke===-1){for(let ie=0;ie<T.length;ie++)if(ie>=g.length){g.push(Qe),Ke=ie;break}else if(g[ie]===null){g[ie]=Qe,Ke=ie;break}if(Ke===-1)break}let B=T[Ke];if(B)B.connect(Qe)}}let fe=new O,le=new O;function ye(me,we,Qe){fe.setFromMatrixPosition(we.matrixWorld),le.setFromMatrixPosition(Qe.matrixWorld);let Ke=fe.distanceTo(le),B=we.projectionMatrix.elements,ie=Qe.projectionMatrix.elements,xe=B[14]/(B[10]-1),G=B[14]/(B[10]+1),k=(B[9]+1)/B[5],J=(B[9]-1)/B[5],N=(B[8]-1)/B[0],Me=(ie[8]+1)/ie[0],pe=xe*N,Te=xe*Me,ve=Ke/(-N+Me),ot=ve*-N;if(we.matrixWorld.decompose(me.position,me.quaternion,me.scale),me.translateX(ot),me.translateZ(ve),me.matrixWorld.compose(me.position,me.quaternion,me.scale),me.matrixWorldInverse.copy(me.matrixWorld).invert(),B[10]===-1)me.projectionMatrix.copy(we.projectionMatrix),me.projectionMatrixInverse.copy(we.projectionMatrixInverse);else{let Fe=xe+ve,Ce=G+ve,D=pe-ot,w=Te+(Ke-ot),V=k*G/Ce*Fe,ce=J*G/Ce*Fe;me.projectionMatrix.makePerspective(D,w,V,ce,Fe,Ce),me.projectionMatrixInverse.copy(me.projectionMatrix).invert()}}function Z(me,we){if(we===null)me.matrixWorld.copy(me.matrix);else me.matrixWorld.multiplyMatrices(we.matrixWorld,me.matrix);me.matrixWorldInverse.copy(me.matrixWorld).invert()}this.updateCamera=function(me){if(s===null)return;let{near:we,far:Qe}=me;if(v.texture!==null){if(v.depthNear>0)we=v.depthNear;if(v.depthFar>0)Qe=v.depthFar}if(R.near=F.near=P.near=we,R.far=F.far=P.far=Qe,A!==R.near||H!==R.far)s.updateRenderState({depthNear:R.near,depthFar:R.far}),A=R.near,H=R.far;P.layers.mask=me.layers.mask|2,F.layers.mask=me.layers.mask|4,R.layers.mask=P.layers.mask|F.layers.mask;let Ke=me.parent,B=R.cameras;Z(R,Ke);for(let ie=0;ie<B.length;ie++)Z(B[ie],Ke);if(B.length===2)ye(R,P,F);else R.projectionMatrix.copy(P.projectionMatrix);Le(me,R,Ke)};function Le(me,we,Qe){if(Qe===null)me.matrix.copy(we.matrixWorld);else me.matrix.copy(Qe.matrixWorld),me.matrix.invert(),me.matrix.multiply(we.matrixWorld);if(me.matrix.decompose(me.position,me.quaternion,me.scale),me.updateMatrixWorld(!0),me.projectionMatrix.copy(we.projectionMatrix),me.projectionMatrixInverse.copy(we.projectionMatrixInverse),me.isPerspectiveCamera)me.fov=Fs*2*Math.atan(1/me.projectionMatrix.elements[5]),me.zoom=1}this.getCamera=function(){return R},this.getFoveation=function(){if(m===null&&d===null)return;return h},this.setFoveation=function(me){if(h=me,m!==null)m.fixedFoveation=me;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=me},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)};let Oe=null;function st(me,we){if(f=we.getViewerPose(u||a),x=we,f!==null){let Qe=f.views;if(d!==null)t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y);let Ke=!1;if(Qe.length!==R.cameras.length)R.cameras.length=0,Ke=!0;for(let ie=0;ie<Qe.length;ie++){let xe=Qe[ie],G=null;if(d!==null)G=d.getViewport(xe);else{let J=p.getViewSubImage(m,xe);if(G=J.viewport,ie===0)t.setRenderTargetTextures(y,J.colorTexture,m.ignoreDepthValues?void 0:J.depthStencilTexture),t.setRenderTarget(y)}let k=X[ie];if(k===void 0)k=new nn,k.layers.enable(ie),k.viewport=new Ft,X[ie]=k;if(k.matrix.fromArray(xe.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(xe.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(G.x,G.y,G.width,G.height),ie===0)R.matrix.copy(k.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);if(Ke===!0)R.cameras.push(k)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")){let ie=p.getDepthInformation(Qe[0]);if(ie&&ie.isValid&&ie.texture)v.init(t,ie,s.renderState)}}for(let Qe=0;Qe<T.length;Qe++){let Ke=g[Qe],B=T[Qe];if(Ke!==null&&B!==void 0)B.update(Ke,we,u||a)}if(Oe)Oe(me,we);if(we.detectedPlanes)i.dispatchEvent({type:"planesdetected",data:we});x=null}let vt=new Gh;vt.setAnimationLoop(st),this.setAnimationLoop=function(me){Oe=me},this.dispose=function(){}}}var Yi=new Hn,Ng=new xt;function Og(t,n){function i(_,y){if(_.matrixAutoUpdate===!0)_.updateMatrix();y.value.copy(_.matrix)}function s(_,y){if(y.color.getRGB(_.fogColor.value,Bh(t)),y.isFog)_.fogNear.value=y.near,_.fogFar.value=y.far;else if(y.isFogExp2)_.fogDensity.value=y.density}function o(_,y,T,g,E){if(y.isMeshBasicMaterial)a(_,y);else if(y.isMeshLambertMaterial)a(_,y);else if(y.isMeshToonMaterial)a(_,y),m(_,y);else if(y.isMeshPhongMaterial)a(_,y),p(_,y);else if(y.isMeshStandardMaterial){if(a(_,y),d(_,y),y.isMeshPhysicalMaterial)x(_,y,E)}else if(y.isMeshMatcapMaterial)a(_,y),v(_,y);else if(y.isMeshDepthMaterial)a(_,y);else if(y.isMeshDistanceMaterial)a(_,y),b(_,y);else if(y.isMeshNormalMaterial)a(_,y);else if(y.isLineBasicMaterial){if(c(_,y),y.isLineDashedMaterial)h(_,y)}else if(y.isPointsMaterial)u(_,y,T,g);else if(y.isSpriteMaterial)f(_,y);else if(y.isShadowMaterial)_.color.value.copy(y.color),_.opacity.value=y.opacity;else if(y.isShaderMaterial)y.uniformsNeedUpdate=!1}function a(_,y){if(_.opacity.value=y.opacity,y.color)_.diffuse.value.copy(y.color);if(y.emissive)_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity);if(y.map)_.map.value=y.map,i(y.map,_.mapTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,i(y.alphaMap,_.alphaMapTransform);if(y.bumpMap){if(_.bumpMap.value=y.bumpMap,i(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===1)_.bumpScale.value*=-1}if(y.normalMap){if(_.normalMap.value=y.normalMap,i(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===1)_.normalScale.value.negate()}if(y.displacementMap)_.displacementMap.value=y.displacementMap,i(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias;if(y.emissiveMap)_.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,_.emissiveMapTransform);if(y.specularMap)_.specularMap.value=y.specularMap,i(y.specularMap,_.specularMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest;let T=n.get(y),{envMap:g,envMapRotation:E}=T;if(g){if(_.envMap.value=g,Yi.copy(E),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1)Yi.y*=-1,Yi.z*=-1;_.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Yi)),_.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio}if(y.lightMap)_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,_.lightMapTransform);if(y.aoMap)_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,_.aoMapTransform)}function c(_,y){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map)_.map.value=y.map,i(y.map,_.mapTransform)}function h(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function u(_,y,T,g){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*T,_.scale.value=g*0.5,y.map)_.map.value=y.map,i(y.map,_.uvTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,i(y.alphaMap,_.alphaMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest}function f(_,y){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map)_.map.value=y.map,i(y.map,_.mapTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,i(y.alphaMap,_.alphaMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest}function p(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,0.0001)}function m(_,y){if(y.gradientMap)_.gradientMap.value=y.gradientMap}function d(_,y){if(_.metalness.value=y.metalness,y.metalnessMap)_.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,_.metalnessMapTransform);if(_.roughness.value=y.roughness,y.roughnessMap)_.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,_.roughnessMapTransform);if(y.envMap)_.envMapIntensity.value=y.envMapIntensity}function x(_,y,T){if(_.ior.value=y.ior,y.sheen>0){if(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap)_.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,_.sheenColorMapTransform);if(y.sheenRoughnessMap)_.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,_.sheenRoughnessMapTransform)}if(y.clearcoat>0){if(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap)_.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,_.clearcoatMapTransform);if(y.clearcoatRoughnessMap)_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform);if(y.clearcoatNormalMap){if(_.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===1)_.clearcoatNormalScale.value.negate()}}if(y.dispersion>0)_.dispersion.value=y.dispersion;if(y.iridescence>0){if(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap)_.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,_.iridescenceMapTransform);if(y.iridescenceThicknessMap)_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform)}if(y.transmission>0){if(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),y.transmissionMap)_.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,_.transmissionMapTransform);if(_.thickness.value=y.thickness,y.thicknessMap)_.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,_.thicknessMapTransform);_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)}if(y.anisotropy>0){if(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap)_.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,_.anisotropyMapTransform)}if(_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap)_.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,_.specularColorMapTransform);if(y.specularIntensityMap)_.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,_.specularIntensityMapTransform)}function v(_,y){if(y.matcap)_.matcap.value=y.matcap}function b(_,y){let T=n.get(y).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function Dg(t,n,i,s){let o={},a={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(T,g){let E=g.program;s.uniformBlockBinding(T,E)}function f(T,g){let E=o[T.id];if(E===void 0)v(T),E=p(T),o[T.id]=E,T.addEventListener("dispose",_);let L=g.program;s.updateUBOMapping(T,L);let P=n.render.frame;if(a[T.id]!==P)d(T),a[T.id]=P}function p(T){let g=m();T.__bindingPointIndex=g;let E=t.createBuffer(),{__size:L,usage:P}=T;return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,L,P),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,g,E),E}function m(){for(let T=0;T<h;T++)if(c.indexOf(T)===-1)return c.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let g=o[T.id],{uniforms:E,__cache:L}=T;t.bindBuffer(t.UNIFORM_BUFFER,g);for(let P=0,F=E.length;P<F;P++){let X=Array.isArray(E[P])?E[P]:[E[P]];for(let R=0,A=X.length;R<A;R++){let H=X[R];if(x(H,P,R,L)===!0){let j=H.__offset,re=Array.isArray(H.value)?H.value:[H.value],Q=0;for(let fe=0;fe<re.length;fe++){let le=re[fe],ye=b(le);if(typeof le==="number"||typeof le==="boolean")H.__data[0]=le,t.bufferSubData(t.UNIFORM_BUFFER,j+Q,H.__data);else if(le.isMatrix3)H.__data[0]=le.elements[0],H.__data[1]=le.elements[1],H.__data[2]=le.elements[2],H.__data[3]=0,H.__data[4]=le.elements[3],H.__data[5]=le.elements[4],H.__data[6]=le.elements[5],H.__data[7]=0,H.__data[8]=le.elements[6],H.__data[9]=le.elements[7],H.__data[10]=le.elements[8],H.__data[11]=0;else le.toArray(H.__data,Q),Q+=ye.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,j,H.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(T,g,E,L){let P=T.value,F=g+"_"+E;if(L[F]===void 0){if(typeof P==="number"||typeof P==="boolean")L[F]=P;else L[F]=P.clone();return!0}else{let X=L[F];if(typeof P==="number"||typeof P==="boolean"){if(X!==P)return L[F]=P,!0}else if(X.equals(P)===!1)return X.copy(P),!0}return!1}function v(T){let g=T.uniforms,E=0,L=16;for(let F=0,X=g.length;F<X;F++){let R=Array.isArray(g[F])?g[F]:[g[F]];for(let A=0,H=R.length;A<H;A++){let j=R[A],re=Array.isArray(j.value)?j.value:[j.value];for(let Q=0,fe=re.length;Q<fe;Q++){let le=re[Q],ye=b(le),Z=E%L,Le=Z%ye.boundary,Oe=Z+Le;if(E+=Le,Oe!==0&&L-Oe<ye.storage)E+=L-Oe;j.__data=new Float32Array(ye.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=E,E+=ye.storage}}}let P=E%L;if(P>0)E+=L-P;return T.__size=E,T.__cache={},this}function b(T){let g={boundary:0,storage:0};if(typeof T==="number"||typeof T==="boolean")g.boundary=4,g.storage=4;else if(T.isVector2)g.boundary=8,g.storage=8;else if(T.isVector3||T.isColor)g.boundary=16,g.storage=12;else if(T.isVector4)g.boundary=16,g.storage=16;else if(T.isMatrix3)g.boundary=48,g.storage=48;else if(T.isMatrix4)g.boundary=64,g.storage=64;else if(T.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T);return g}function _(T){let g=T.target;g.removeEventListener("dispose",_);let E=c.indexOf(g.__bindingPointIndex);c.splice(E,1),t.deleteBuffer(o[g.id]),delete o[g.id],delete a[g.id]}function y(){for(let T in o)t.deleteBuffer(o[T]);c=[],o={},a={}}return{bind:u,update:f,dispose:y}}class dl{constructor(t={}){let{canvas:n=zf(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=new Uint32Array(4),v=new Int32Array(4),b=null,_=null,y=[],T=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let g=this,E=!1,L=0,P=0,F=null,X=-1,R=null,A=new Ft,H=new Ft,j=null,re=new De(0),Q=0,{width:fe,height:le}=n,ye=1,Z=null,Le=null,Oe=new Ft(0,0,fe,le),st=new Ft(0,0,fe,le),vt=!1,me=new Io,we=!1,Qe=!1,Ke=new xt,B=new xt,ie=new O,xe=new Ft,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function J(){return F===null?ye:1}let N=i;function Me(C,q){return n.getContext(C,q)}try{let C={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n)n.setAttribute("data-engine","three.js r170");if(n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",_e,!1),n.addEventListener("webglcontextcreationerror",Ve,!1),N===null){if(N=Me("webgl2",C),N===null)if(Me("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let pe,Te,ve,ot,Fe,Ce,D,w,V,ce,de,ae,rt,Be,Xe,ft,Pe,$e,Et,dt,Ze,pt,Mt,Yt;function W(){if(pe=new jm(N),pe.init(),pt=new Pg(N,pe),Te=new Ym(N,pe,t,pt),ve=new Ag(N,pe),Te.reverseDepthBuffer&&m)ve.buffers.depth.setReversed(!0);ot=new t0(N),Fe=new pg,Ce=new Cg(N,pe,ve,Fe,Te,pt,ot),D=new Km(g),w=new Zm(g),V=new ld(N),Mt=new Vm(N,V),ce=new Qm(N,V,ot,Mt),de=new i0(N,ce,V,ot),Et=new n0(N,Te,Ce),ft=new qm(Fe),ae=new dg(g,D,w,pe,Te,Mt,ft),rt=new Og(g,Fe),Be=new gg,Xe=new bg(pe),$e=new Wm(g,D,w,ve,de,d,h),Pe=new Tg(g,de,Te),Yt=new Dg(N,ot,Te,ve),dt=new Xm(N,pe,ot),Ze=new e0(N,pe,ot),ot.programs=ae.programs,g.capabilities=Te,g.extensions=pe,g.properties=Fe,g.renderLists=Be,g.shadowMap=Pe,g.state=ve,g.info=ot}W();let Ae=new tu(g,N);this.xr=Ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=pe.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=pe.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(C){if(C===void 0)return;ye=C,this.setSize(fe,le,!1)},this.getSize=function(C){return C.set(fe,le)},this.setSize=function(C,q,ee=!0){if(Ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(fe=C,le=q,n.width=Math.floor(C*ye),n.height=Math.floor(q*ye),ee===!0)n.style.width=C+"px",n.style.height=q+"px";this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(fe*ye,le*ye).floor()},this.setDrawingBufferSize=function(C,q,ee){fe=C,le=q,ye=ee,n.width=Math.floor(C*ee),n.height=Math.floor(q*ee),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(Oe)},this.setViewport=function(C,q,ee,te){if(C.isVector4)Oe.set(C.x,C.y,C.z,C.w);else Oe.set(C,q,ee,te);ve.viewport(A.copy(Oe).multiplyScalar(ye).round())},this.getScissor=function(C){return C.copy(st)},this.setScissor=function(C,q,ee,te){if(C.isVector4)st.set(C.x,C.y,C.z,C.w);else st.set(C,q,ee,te);ve.scissor(H.copy(st).multiplyScalar(ye).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(C){ve.setScissorTest(vt=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){Le=C},this.getClearColor=function(C){return C.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(C=!0,q=!0,ee=!0){let te=0;if(C){let Y=!1;if(F!==null){let Ie=F.texture.format;Y=Ie===1033||Ie===1031||Ie===1029}if(Y){let Ie=F.texture.type,ke=Ie===1009||Ie===1014||Ie===1012||Ie===1020||Ie===1017||Ie===1018,He=$e.getClearColor(),Je=$e.getClearAlpha(),{r:ht,g:_t,b:et}=He;if(ke)x[0]=ht,x[1]=_t,x[2]=et,x[3]=Je,N.clearBufferuiv(N.COLOR,0,x);else v[0]=ht,v[1]=_t,v[2]=et,v[3]=Je,N.clearBufferiv(N.COLOR,0,v)}else te|=N.COLOR_BUFFER_BIT}if(q)te|=N.DEPTH_BUFFER_BIT;if(ee)te|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);N.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",_e,!1),n.removeEventListener("webglcontextcreationerror",Ve,!1),Be.dispose(),Xe.dispose(),Fe.dispose(),D.dispose(),w.dispose(),de.dispose(),Mt.dispose(),Yt.dispose(),ae.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",$t),Ae.removeEventListener("sessionend",Jt),kn.stop()};function ge(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=ot.autoReset,q=Pe.enabled,ee=Pe.autoUpdate,te=Pe.needsUpdate,Y=Pe.type;W(),ot.autoReset=C,Pe.enabled=q,Pe.autoUpdate=ee,Pe.needsUpdate=te,Pe.type=Y}function Ve(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ge(C){let q=C.target;q.removeEventListener("dispose",Ge),mt(q)}function mt(C){Ut(C),Fe.remove(C)}function Ut(C){let q=Fe.get(C).programs;if(q!==void 0){if(q.forEach(function(ee){ae.releaseProgram(ee)}),C.isShaderMaterial)ae.releaseShaderCache(C)}}this.renderBufferDirect=function(C,q,ee,te,Y,Ie){if(q===null)q=G;let ke=Y.isMesh&&Y.matrixWorld.determinant()<0,He=Or(C,q,ee,te,Y);ve.setMaterial(te,ke);let Je=ee.index,ht=1;if(te.wireframe===!0){if(Je=ce.getWireframeAttribute(ee),Je===void 0)return;ht=2}let _t=ee.drawRange,et=ee.attributes.position,Ct=_t.start*ht,Bt=(_t.start+_t.count)*ht;if(Ie!==null)Ct=Math.max(Ct,Ie.start*ht),Bt=Math.min(Bt,(Ie.start+Ie.count)*ht);if(Je!==null)Ct=Math.max(Ct,0),Bt=Math.min(Bt,Je.count);else if(et!==void 0&&et!==null)Ct=Math.max(Ct,0),Bt=Math.min(Bt,et.count);let Ht=Bt-Ct;if(Ht<0||Ht===1/0)return;Mt.setup(Y,te,He,ee,Je);let on,Pt=dt;if(Je!==null)on=V.get(Je),Pt=Ze,Pt.setIndex(on);if(Y.isMesh)if(te.wireframe===!0)ve.setLineWidth(te.wireframeLinewidth*J()),Pt.setMode(N.LINES);else Pt.setMode(N.TRIANGLES);else if(Y.isLine){let nt=te.linewidth;if(nt===void 0)nt=1;if(ve.setLineWidth(nt*J()),Y.isLineSegments)Pt.setMode(N.LINES);else if(Y.isLineLoop)Pt.setMode(N.LINE_LOOP);else Pt.setMode(N.LINE_STRIP)}else if(Y.isPoints)Pt.setMode(N.POINTS);else if(Y.isSprite)Pt.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Pt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(!pe.get("WEBGL_multi_draw")){let{_multiDrawStarts:nt,_multiDrawCounts:On,_multiDrawCount:Lt}=Y,_n=Je?V.get(Je).bytesPerElement:1,Vn=Fe.get(te).currentProgram.getUniforms();for(let hn=0;hn<Lt;hn++)Vn.setValue(N,"_gl_DrawID",hn),Pt.render(nt[hn]/_n,On[hn])}else Pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Pt.renderInstances(Ct,Ht,Y.count);else if(ee.isInstancedBufferGeometry){let nt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,On=Math.min(ee.instanceCount,nt);Pt.renderInstances(Ct,Ht,On)}else Pt.render(Ct,Ht)};function gt(C,q,ee){if(C.transparent===!0&&C.side===2&&C.forceSinglePass===!1)C.side=1,C.needsUpdate=!0,Nn(C,q,ee),C.side=0,C.needsUpdate=!0,Nn(C,q,ee),C.side=2;else Nn(C,q,ee)}this.compile=function(C,q,ee=null){if(ee===null)ee=C;if(_=Xe.get(ee),_.init(q),T.push(_),ee.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(q.layers)){if(_.pushLight(Y),Y.castShadow)_.pushShadow(Y)}}),C!==ee)C.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(q.layers)){if(_.pushLight(Y),Y.castShadow)_.pushShadow(Y)}});_.setupLights();let te=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ie=Y.material;if(Ie)if(Array.isArray(Ie))for(let ke=0;ke<Ie.length;ke++){let He=Ie[ke];gt(He,ee,Y),te.add(He)}else gt(Ie,ee,Y),te.add(Ie)}),T.pop(),_=null,te},this.compileAsync=function(C,q,ee=null){let te=this.compile(C,q,ee);return new Promise((Y)=>{function Ie(){if(te.forEach(function(ke){if(Fe.get(ke).currentProgram.isReady())te.delete(ke)}),te.size===0){Y(C);return}setTimeout(Ie,10)}if(pe.get("KHR_parallel_shader_compile")!==null)Ie();else setTimeout(Ie,10)})};let It=null;function Rn(C){if(It)It(C)}function $t(){kn.stop()}function Jt(){kn.start()}let kn=new Gh;if(kn.setAnimationLoop(Rn),typeof self<"u")kn.setContext(self);this.setAnimationLoop=function(C){It=C,Ae.setAnimationLoop(C),C===null?kn.stop():kn.start()},Ae.addEventListener("sessionstart",$t),Ae.addEventListener("sessionend",Jt),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(q.parent===null&&q.matrixWorldAutoUpdate===!0)q.updateMatrixWorld();if(Ae.enabled===!0&&Ae.isPresenting===!0){if(Ae.cameraAutoUpdate===!0)Ae.updateCamera(q);q=Ae.getCamera()}if(C.isScene===!0)C.onBeforeRender(g,C,q,F);if(_=Xe.get(C,T.length),_.init(q),T.push(_),B.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),me.setFromProjectionMatrix(B),Qe=this.localClippingEnabled,we=ft.init(this.clippingPlanes,Qe),b=Be.get(C,y.length),b.init(),y.push(b),Ae.enabled===!0&&Ae.isPresenting===!0){let Ie=g.xr.getDepthSensingMesh();if(Ie!==null)ls(Ie,q,-1/0,g.sortObjects)}if(ls(C,q,0,g.sortObjects),b.finish(),g.sortObjects===!0)b.sort(Z,Le);if(k=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,k)$e.addToRenderList(b,C);if(this.info.render.frame++,we===!0)ft.beginShadows();let ee=_.state.shadowsArray;if(Pe.render(ee,C,q),we===!0)ft.endShadows();if(this.info.autoReset===!0)this.info.reset();let te=b.opaque,Y=b.transmissive;if(_.setupLights(),q.isArrayCamera){let Ie=q.cameras;if(Y.length>0)for(let ke=0,He=Ie.length;ke<He;ke++){let Je=Ie[ke];cs(te,Y,C,Je)}if(k)$e.render(C);for(let ke=0,He=Ie.length;ke<He;ke++){let Je=Ie[ke];Ws(b,C,Je,Je.viewport)}}else{if(Y.length>0)cs(te,Y,C,q);if(k)$e.render(C);Ws(b,C,q)}if(F!==null)Ce.updateMultisampleRenderTarget(F),Ce.updateRenderTargetMipmap(F);if(C.isScene===!0)C.onAfterRender(g,C,q);if(Mt.resetDefaultState(),X=-1,R=null,T.pop(),T.length>0){if(_=T[T.length-1],we===!0)ft.setGlobalState(g.clippingPlanes,_.state.camera)}else _=null;if(y.pop(),y.length>0)b=y[y.length-1];else b=null};function ls(C,q,ee,te){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(q)}else if(C.isLight){if(_.pushLight(C),C.castShadow)_.pushShadow(C)}else if(C.isSprite){if(!C.frustumCulled||me.intersectsSprite(C)){if(te)xe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(B);let ke=de.update(C),He=C.material;if(He.visible)b.push(C,ke,He,ee,xe.z,null)}}else if(C.isMesh||C.isLine||C.isPoints){if(!C.frustumCulled||me.intersectsObject(C)){let ke=de.update(C),He=C.material;if(te){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();xe.copy(C.boundingSphere.center)}else{if(ke.boundingSphere===null)ke.computeBoundingSphere();xe.copy(ke.boundingSphere.center)}xe.applyMatrix4(C.matrixWorld).applyMatrix4(B)}if(Array.isArray(He)){let Je=ke.groups;for(let ht=0,_t=Je.length;ht<_t;ht++){let et=Je[ht],Ct=He[et.materialIndex];if(Ct&&Ct.visible)b.push(C,ke,Ct,ee,xe.z,et)}}else if(He.visible)b.push(C,ke,He,ee,xe.z,null)}}}let Ie=C.children;for(let ke=0,He=Ie.length;ke<He;ke++)ls(Ie[ke],q,ee,te)}function Ws(C,q,ee,te){let{opaque:Y,transmissive:Ie,transparent:ke}=C;if(_.setupLightsView(ee),we===!0)ft.setGlobalState(g.clippingPlanes,ee);if(te)ve.viewport(A.copy(te));if(Y.length>0)Bi(Y,q,ee);if(Ie.length>0)Bi(Ie,q,ee);if(ke.length>0)Bi(ke,q,ee);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function cs(C,q,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[te.id]===void 0)_.state.transmissionRenderTarget[te.id]=new Ii(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace});let Ie=_.state.transmissionRenderTarget[te.id],ke=te.viewport||A;Ie.setSize(ke.z,ke.w);let He=g.getRenderTarget();if(g.setRenderTarget(Ie),g.getClearColor(re),Q=g.getClearAlpha(),Q<1)g.setClearColor(16777215,0.5);if(g.clear(),k)$e.render(ee);let Je=g.toneMapping;g.toneMapping=0;let ht=te.viewport;if(te.viewport!==void 0)te.viewport=void 0;if(_.setupLightsView(te),we===!0)ft.setGlobalState(g.clippingPlanes,te);if(Bi(C,ee,te),Ce.updateMultisampleRenderTarget(Ie),Ce.updateRenderTargetMipmap(Ie),pe.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let et=0,Ct=q.length;et<Ct;et++){let Bt=q[et],{object:Ht,geometry:on,material:Pt,group:nt}=Bt;if(Pt.side===2&&Ht.layers.test(te.layers)){let On=Pt.side;Pt.side=1,Pt.needsUpdate=!0,Wn(Ht,ee,te,on,Pt,nt),Pt.side=On,Pt.needsUpdate=!0,_t=!0}}if(_t===!0)Ce.updateMultisampleRenderTarget(Ie),Ce.updateRenderTargetMipmap(Ie)}if(g.setRenderTarget(He),g.setClearColor(re,Q),ht!==void 0)te.viewport=ht;g.toneMapping=Je}function Bi(C,q,ee){let te=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Ie=C.length;Y<Ie;Y++){let ke=C[Y],{object:He,geometry:Je}=ke,ht=te===null?ke.material:te,_t=ke.group;if(He.layers.test(ee.layers))Wn(He,q,ee,Je,ht,_t)}}function Wn(C,q,ee,te,Y,Ie){if(C.onBeforeRender(g,q,ee,te,Y,Ie),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(g,q,ee,te,C,Ie),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1)Y.side=1,Y.needsUpdate=!0,g.renderBufferDirect(ee,q,te,Y,C,Ie),Y.side=0,Y.needsUpdate=!0,g.renderBufferDirect(ee,q,te,Y,C,Ie),Y.side=2;else g.renderBufferDirect(ee,q,te,Y,C,Ie);C.onAfterRender(g,q,ee,te,Y,Ie)}function Nn(C,q,ee){if(q.isScene!==!0)q=G;let te=Fe.get(C),Y=_.state.lights,Ie=_.state.shadowsArray,ke=Y.state.version,He=ae.getParameters(C,Y.state,Ie,q,ee),Je=ae.getProgramCacheKey(He),ht=te.programs;if(te.environment=C.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(C.isMeshStandardMaterial?w:D).get(C.envMap||te.environment),te.envMapRotation=te.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,ht===void 0)C.addEventListener("dispose",Ge),ht=new Map,te.programs=ht;let _t=ht.get(Je);if(_t!==void 0){if(te.currentProgram===_t&&te.lightsStateVersion===ke)return Xs(C,He),_t}else He.uniforms=ae.getUniforms(C),C.onBeforeCompile(He,g),_t=ae.acquireProgram(He,Je),ht.set(Je,_t),te.uniforms=He.uniforms;let et=te.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)et.clippingPlanes=ft.uniform;if(Xs(C,He),te.needsLights=hs(C),te.lightsStateVersion=ke,te.needsLights)et.ambientLightColor.value=Y.state.ambient,et.lightProbe.value=Y.state.probe,et.directionalLights.value=Y.state.directional,et.directionalLightShadows.value=Y.state.directionalShadow,et.spotLights.value=Y.state.spot,et.spotLightShadows.value=Y.state.spotShadow,et.rectAreaLights.value=Y.state.rectArea,et.ltc_1.value=Y.state.rectAreaLTC1,et.ltc_2.value=Y.state.rectAreaLTC2,et.pointLights.value=Y.state.point,et.pointLightShadows.value=Y.state.pointShadow,et.hemisphereLights.value=Y.state.hemi,et.directionalShadowMap.value=Y.state.directionalShadowMap,et.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,et.spotShadowMap.value=Y.state.spotShadowMap,et.spotLightMatrix.value=Y.state.spotLightMatrix,et.spotLightMap.value=Y.state.spotLightMap,et.pointShadowMap.value=Y.state.pointShadowMap,et.pointShadowMatrix.value=Y.state.pointShadowMatrix;return te.currentProgram=_t,te.uniformsList=null,_t}function Vs(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=pr.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Xs(C,q){let ee=Fe.get(C);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function Or(C,q,ee,te,Y){if(q.isScene!==!0)q=G;Ce.resetTextureUnits();let Ie=q.fog,ke=te.isMeshStandardMaterial?q.environment:null,He=F===null?g.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:"srgb-linear",Je=(te.isMeshStandardMaterial?w:D).get(te.envMap||ke),ht=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,_t=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),et=!!ee.morphAttributes.position,Ct=!!ee.morphAttributes.normal,Bt=!!ee.morphAttributes.color,Ht=0;if(te.toneMapped){if(F===null||F.isXRRenderTarget===!0)Ht=g.toneMapping}let on=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Pt=on!==void 0?on.length:0,nt=Fe.get(te),On=_.state.lights;if(we===!0){if(Qe===!0||C!==R){let it=C===R&&te.id===X;ft.setState(te,C,it)}}let Lt=!1;if(te.version===nt.__version){if(nt.needsLights&&nt.lightsStateVersion!==On.state.version)Lt=!0;else if(nt.outputColorSpace!==He)Lt=!0;else if(Y.isBatchedMesh&&nt.batching===!1)Lt=!0;else if(!Y.isBatchedMesh&&nt.batching===!0)Lt=!0;else if(Y.isBatchedMesh&&nt.batchingColor===!0&&Y.colorTexture===null)Lt=!0;else if(Y.isBatchedMesh&&nt.batchingColor===!1&&Y.colorTexture!==null)Lt=!0;else if(Y.isInstancedMesh&&nt.instancing===!1)Lt=!0;else if(!Y.isInstancedMesh&&nt.instancing===!0)Lt=!0;else if(Y.isSkinnedMesh&&nt.skinning===!1)Lt=!0;else if(!Y.isSkinnedMesh&&nt.skinning===!0)Lt=!0;else if(Y.isInstancedMesh&&nt.instancingColor===!0&&Y.instanceColor===null)Lt=!0;else if(Y.isInstancedMesh&&nt.instancingColor===!1&&Y.instanceColor!==null)Lt=!0;else if(Y.isInstancedMesh&&nt.instancingMorph===!0&&Y.morphTexture===null)Lt=!0;else if(Y.isInstancedMesh&&nt.instancingMorph===!1&&Y.morphTexture!==null)Lt=!0;else if(nt.envMap!==Je)Lt=!0;else if(te.fog===!0&&nt.fog!==Ie)Lt=!0;else if(nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==ft.numPlanes||nt.numIntersection!==ft.numIntersection))Lt=!0;else if(nt.vertexAlphas!==ht)Lt=!0;else if(nt.vertexTangents!==_t)Lt=!0;else if(nt.morphTargets!==et)Lt=!0;else if(nt.morphNormals!==Ct)Lt=!0;else if(nt.morphColors!==Bt)Lt=!0;else if(nt.toneMapping!==Ht)Lt=!0;else if(nt.morphTargetsCount!==Pt)Lt=!0}else Lt=!0,nt.__version=te.version;let _n=nt.currentProgram;if(Lt===!0)_n=Nn(te,q,Y);let Vn=!1,hn=!1,ii=!1,Nt=_n.getUniforms(),un=nt.uniforms;if(ve.useProgram(_n.program))Vn=!0,hn=!0,ii=!0;if(te.id!==X)X=te.id,hn=!0;if(Vn||R!==C){if(ve.buffers.depth.getReversed())Ke.copy(C.projectionMatrix),kf(Ke),Wf(Ke),Nt.setValue(N,"projectionMatrix",Ke);else Nt.setValue(N,"projectionMatrix",C.projectionMatrix);Nt.setValue(N,"viewMatrix",C.matrixWorldInverse);let Zt=Nt.map.cameraPosition;if(Zt!==void 0)Zt.setValue(N,ie.setFromMatrixPosition(C.matrixWorld));if(Te.logarithmicDepthBuffer)Nt.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)Nt.setValue(N,"isOrthographic",C.isOrthographicCamera===!0);if(R!==C)R=C,hn=!0,ii=!0}if(Y.isSkinnedMesh){Nt.setOptional(N,Y,"bindMatrix"),Nt.setOptional(N,Y,"bindMatrixInverse");let it=Y.skeleton;if(it){if(it.boneTexture===null)it.computeBoneTexture();Nt.setValue(N,"boneTexture",it.boneTexture,Ce)}}if(Y.isBatchedMesh){if(Nt.setOptional(N,Y,"batchingTexture"),Nt.setValue(N,"batchingTexture",Y._matricesTexture,Ce),Nt.setOptional(N,Y,"batchingIdTexture"),Nt.setValue(N,"batchingIdTexture",Y._indirectTexture,Ce),Nt.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null)Nt.setValue(N,"batchingColorTexture",Y._colorsTexture,Ce)}let Xn=ee.morphAttributes;if(Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)Et.update(Y,ee,_n);if(hn||nt.receiveShadow!==Y.receiveShadow)nt.receiveShadow=Y.receiveShadow,Nt.setValue(N,"receiveShadow",Y.receiveShadow);if(te.isMeshGouraudMaterial&&te.envMap!==null)un.envMap.value=Je,un.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1;if(te.isMeshStandardMaterial&&te.envMap===null&&q.environment!==null)un.envMapIntensity.value=q.environmentIntensity;if(hn){if(Nt.setValue(N,"toneMappingExposure",g.toneMappingExposure),nt.needsLights)Dr(un,ii);if(Ie&&te.fog===!0)rt.refreshFogUniforms(un,Ie);rt.refreshMaterialUniforms(un,te,ye,le,_.state.transmissionRenderTarget[C.id]),pr.upload(N,Vs(nt),un,Ce)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0)pr.upload(N,Vs(nt),un,Ce),te.uniformsNeedUpdate=!1;if(te.isSpriteMaterial)Nt.setValue(N,"center",Y.center);if(Nt.setValue(N,"modelViewMatrix",Y.modelViewMatrix),Nt.setValue(N,"normalMatrix",Y.normalMatrix),Nt.setValue(N,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let it=te.uniformsGroups;for(let Zt=0,Yn=it.length;Zt<Yn;Zt++){let yi=it[Zt];Yt.update(yi,_n),Yt.bind(yi,_n)}}return _n}function Dr(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function hs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}if(this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,q,ee){Fe.get(C.texture).__webglTexture=q,Fe.get(C.depthTexture).__webglTexture=ee;let te=Fe.get(C);if(te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ee===void 0,!te.__autoAllocateDepthBuffer){if(pe.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(C,q){let ee=Fe.get(C);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,ee=0){F=C,L=q,P=ee;let te=!0,Y=null,Ie=!1,ke=!1;if(C){let Je=Fe.get(C);if(Je.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(N.FRAMEBUFFER,null),te=!1;else if(Je.__webglFramebuffer===void 0)Ce.setupRenderTarget(C);else if(Je.__hasExternalTextures)Ce.rebindTextures(C,Fe.get(C.texture).__webglTexture,Fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let et=C.depthTexture;if(Je.__boundDepthTexture!==et){if(et!==null&&Fe.has(et)&&(C.width!==et.image.width||C.height!==et.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(C)}}let ht=C.texture;if(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)ke=!0;let _t=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(_t[q]))Y=_t[q][ee];else Y=_t[q];Ie=!0}else if(C.samples>0&&Ce.useMultisampledRTT(C)===!1)Y=Fe.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(_t))Y=_t[ee];else Y=_t;A.copy(C.viewport),H.copy(C.scissor),j=C.scissorTest}else A.copy(Oe).multiplyScalar(ye).floor(),H.copy(st).multiplyScalar(ye).floor(),j=vt;if(ve.bindFramebuffer(N.FRAMEBUFFER,Y)&&te)ve.drawBuffers(C,Y);if(ve.viewport(A),ve.scissor(H),ve.setScissorTest(j),Ie){let Je=Fe.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Je.__webglTexture,ee)}else if(ke){let Je=Fe.get(C.texture),ht=q||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,ee||0,ht)}X=-1},this.readRenderTargetPixels=function(C,q,ee,te,Y,Ie,ke){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0)He=He[ke];if(He){ve.bindFramebuffer(N.FRAMEBUFFER,He);try{let Je=C.texture,{format:ht,type:_t}=Je;if(!Te.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(q>=0&&q<=C.width-te&&(ee>=0&&ee<=C.height-Y))N.readPixels(q,ee,te,Y,pt.convert(ht),pt.convert(_t),Ie)}finally{let Je=F!==null?Fe.get(F).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,q,ee,te,Y,Ie,ke){if(!(C&&C.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0)He=He[ke];if(He){let Je=C.texture,{format:ht,type:_t}=Je;if(!Te.textureFormatReadable(ht))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(_t))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=C.width-te&&(ee>=0&&ee<=C.height-Y)){ve.bindFramebuffer(N.FRAMEBUFFER,He);let et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.bufferData(N.PIXEL_PACK_BUFFER,Ie.byteLength,N.STREAM_READ),N.readPixels(q,ee,te,Y,pt.convert(ht),pt.convert(_t),0);let Ct=F!==null?Fe.get(F).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Ct);let Bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gf(N,Bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ie),N.deleteBuffer(et),N.deleteSync(Bt),Ie}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,q=null,ee=0){if(C.isTexture!==!0)hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1];let te=Math.pow(2,-ee),Y=Math.floor(C.image.width*te),Ie=Math.floor(C.image.height*te),ke=q!==null?q.x:0,He=q!==null?q.y:0;Ce.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ee,0,0,ke,He,Y,Ie),ve.unbindTexture()},this.copyTextureToTexture=function(C,q,ee=null,te=null,Y=0){if(C.isTexture!==!0)hr("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,C=arguments[1],q=arguments[2],Y=arguments[3]||0,ee=null;let Ie,ke,He,Je,ht,_t,et,Ct,Bt,Ht=C.isCompressedTexture?C.mipmaps[Y]:C.image;if(ee!==null)Ie=ee.max.x-ee.min.x,ke=ee.max.y-ee.min.y,He=ee.isBox3?ee.max.z-ee.min.z:1,Je=ee.min.x,ht=ee.min.y,_t=ee.isBox3?ee.min.z:0;else Ie=Ht.width,ke=Ht.height,He=Ht.depth||1,Je=0,ht=0,_t=0;if(te!==null)et=te.x,Ct=te.y,Bt=te.z;else et=0,Ct=0,Bt=0;let on=pt.convert(q.format),Pt=pt.convert(q.type),nt;if(q.isData3DTexture)Ce.setTexture3D(q,0),nt=N.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)Ce.setTexture2DArray(q,0),nt=N.TEXTURE_2D_ARRAY;else Ce.setTexture2D(q,0),nt=N.TEXTURE_2D;N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);let On=N.getParameter(N.UNPACK_ROW_LENGTH),Lt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_n=N.getParameter(N.UNPACK_SKIP_PIXELS),Vn=N.getParameter(N.UNPACK_SKIP_ROWS),hn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Je),N.pixelStorei(N.UNPACK_SKIP_ROWS,ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,_t);let ii=C.isDataArrayTexture||C.isData3DTexture,Nt=q.isDataArrayTexture||q.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let un=Fe.get(C),Xn=Fe.get(q),it=Fe.get(un.__renderTarget),Zt=Fe.get(Xn.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,it.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Yn=0;Yn<He;Yn++){if(ii)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(C).__webglTexture,Y,_t+Yn);if(C.isDepthTexture){if(Nt)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(q).__webglTexture,Y,Bt+Yn);N.blitFramebuffer(Je,ht,Ie,ke,et,Ct,Ie,ke,N.DEPTH_BUFFER_BIT,N.NEAREST)}else if(Nt)N.copyTexSubImage3D(nt,Y,et,Ct,Bt+Yn,Je,ht,Ie,ke);else N.copyTexSubImage2D(nt,Y,et,Ct,Bt+Yn,Je,ht,Ie,ke)}ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Nt)if(C.isDataTexture||C.isData3DTexture)N.texSubImage3D(nt,Y,et,Ct,Bt,Ie,ke,He,on,Pt,Ht.data);else if(q.isCompressedArrayTexture)N.compressedTexSubImage3D(nt,Y,et,Ct,Bt,Ie,ke,He,on,Ht.data);else N.texSubImage3D(nt,Y,et,Ct,Bt,Ie,ke,He,on,Pt,Ht);else if(C.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,Y,et,Ct,Ie,ke,on,Pt,Ht.data);else if(C.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,Y,et,Ct,Ht.width,Ht.height,on,Ht.data);else N.texSubImage2D(N.TEXTURE_2D,Y,et,Ct,Ie,ke,on,Pt,Ht);if(N.pixelStorei(N.UNPACK_ROW_LENGTH,On),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Lt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_n),N.pixelStorei(N.UNPACK_SKIP_ROWS,Vn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,hn),Y===0&&q.generateMipmaps)N.generateMipmap(nt);ve.unbindTexture()},this.copyTextureToTexture3D=function(C,q,ee=null,te=null,Y=0){if(C.isTexture!==!0)hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,te=arguments[1]||null,C=arguments[2],q=arguments[3],Y=arguments[4]||0;return hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,q,ee,te,Y)},this.initRenderTarget=function(C){if(Fe.get(C).__webglFramebuffer===void 0)Ce.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)Ce.setTextureCube(C,0);else if(C.isData3DTexture)Ce.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)Ce.setTexture2DArray(C,0);else Ce.setTexture2D(C,0);ve.unbindTexture()},this.resetState=function(){L=0,P=0,F=null,ve.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Rt._getUnpackColorSpace()}}class Fo{constructor(t,n=1,i=1000){this.isFog=!0,this.name="",this.color=new De(t),this.near=n,this.far=i}clone(){return new Fo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wr extends Dt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){if(super.copy(t,n),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);if(this.fog!==null)n.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)n.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)n.object.backgroundIntensity=this.backgroundIntensity;if(n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)n.object.environmentIntensity=this.environmentIntensity;return n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Ar{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Bn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Bn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var xn=new O;class $i{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.applyMatrix4(t),this.setXYZ(n,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.applyNormalMatrix(t),this.setXYZ(n,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.transformDirection(t),this.setXYZ(n,xn.x,xn.y,xn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];if(this.normalized)i=jn(i,this.array);return i}setComponent(t,n,i){if(this.normalized)i=zt(i,this.array);return this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){if(this.normalized)n=zt(n,this.array);return this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){if(this.normalized)n=zt(n,this.array);return this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){if(this.normalized)n=zt(n,this.array);return this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){if(this.normalized)n=zt(n,this.array);return this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];if(this.normalized)n=jn(n,this.array);return n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)n=jn(n,this.array);return n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)n=jn(n,this.array);return n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)n=jn(n,this.array);return n}setXY(t,n,i){if(t=t*this.data.stride+this.offset,this.normalized)n=zt(n,this.array),i=zt(i,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){if(t=t*this.data.stride+this.offset,this.normalized)n=zt(n,this.array),i=zt(i,this.array),s=zt(s,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,o){if(t=t*this.data.stride+this.offset,this.normalized)n=zt(n,this.array),i=zt(i,this.array),s=zt(s,this.array),o=zt(o,this.array);return this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[s+o])}return new kt(new this.array.constructor(n),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new $i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Bs extends Fn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Ts,ir=new O,ws=new O,As=new O,Rs=new be,sr=new be,nu=new xt,co=new O,rr=new O,ho=new O,jc=new be,Ga=new be,Qc=new be;class Rr extends Dt{constructor(t=new Bs){super();if(this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Gt;let n=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),i=new Ar(n,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new $i(i,3,0,!1)),Ts.setAttribute("uv",new $i(i,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new be(0.5,0.5)}raycast(t,n){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(ws.setFromMatrixScale(this.matrixWorld),nu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)ws.multiplyScalar(-As.z);let i=this.material.rotation,s,o;if(i!==0)o=Math.cos(i),s=Math.sin(i);let a=this.center;uo(co.set(-0.5,-0.5,0),As,a,ws,s,o),uo(rr.set(0.5,-0.5,0),As,a,ws,s,o),uo(ho.set(0.5,0.5,0),As,a,ws,s,o),jc.set(0,0),Ga.set(1,0),Qc.set(1,1);let c=t.ray.intersectTriangle(co,rr,ho,!1,ir);if(c===null){if(uo(rr.set(-0.5,0.5,0),As,a,ws,s,o),Ga.set(0,1),c=t.ray.intersectTriangle(co,ho,rr,!1,ir),c===null)return}let h=t.ray.origin.distanceTo(ir);if(h<t.near||h>t.far)return;n.push({distance:h,point:ir.clone(),uv:Un.getInterpolation(ir,co,rr,ho,jc,Ga,Qc,new be),face:null,object:this})}copy(t,n){if(super.copy(t,n),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function uo(t,n,i,s,o,a){if(Rs.subVectors(t,i).addScalar(0.5).multiply(s),o!==void 0)sr.x=a*Rs.x-o*Rs.y,sr.y=o*Rs.x+a*Rs.y;else sr.copy(Rs);t.copy(n),t.x+=sr.x,t.y+=sr.y,t.applyMatrix4(nu)}var eh=new O,th=new Ft,nh=new Ft,Ug=new O,ih=new xt,fo=new O,ka=new zn,sh=new xt,Wa=new Er;class pl extends se{constructor(t,n){super(t,n);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new xt,this.bindMatrixInverse=new xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new Tn;this.boundingBox.makeEmpty();let n=t.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new zn;this.boundingSphere.makeEmpty();let n=t.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,fo),this.boundingSphere.expandByPoint(fo)}copy(t,n){if(super.copy(t,n),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,n){let i=this.material,s=this.matrixWorld;if(i===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ka.copy(this.boundingSphere),ka.applyMatrix4(s),t.ray.intersectsSphere(ka)===!1)return;if(sh.copy(s).invert(),Wa.copy(t.ray).applyMatrix4(sh),this.boundingBox!==null){if(Wa.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,n,Wa)}getVertexPosition(t,n){return super.getVertexPosition(t,n),this.applyBoneTransform(t,n),n}bind(t,n){if(this.skeleton=t,n===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld;this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ft,n=this.geometry.attributes.skinWeight;for(let i=0,s=n.count;i<s;i++){t.fromBufferAttribute(n,i);let o=1/t.manhattanLength();if(o!==1/0)t.multiplyScalar(o);else t.set(1,0,0,0);n.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,n){let i=this.skeleton,s=this.geometry;th.fromBufferAttribute(s.attributes.skinIndex,t),nh.fromBufferAttribute(s.attributes.skinWeight,t),eh.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let o=0;o<4;o++){let a=nh.getComponent(o);if(a!==0){let c=th.getComponent(o);ih.multiplyMatrices(i.bones[c].matrixWorld,i.boneInverses[c]),n.addScaledVector(Ug.copy(eh).applyMatrix4(ih),a)}}return n.applyMatrix4(this.bindMatrixInverse)}}class No extends Dt{constructor(){super();this.isBone=!0,this.type="Bone"}}class ml extends Qt{constructor(t=null,n=1,i=1,s,o,a,c,h,u=1003,f=1003,p,m){super(null,a,c,h,u,f,s,o,p,m);this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var rh=new xt,Bg=new xt;class Oo{constructor(t=[],n=[]){this.uuid=Bn(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),n.length===0)this.calculateInverses();else if(t.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){let i=new xt;if(this.bones[t])i.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(i)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i)i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i){if(i.parent&&i.parent.isBone)i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld);else i.matrix.copy(i.matrixWorld);i.matrix.decompose(i.position,i.quaternion,i.scale)}}}update(){let t=this.bones,n=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let o=0,a=t.length;o<a;o++){let c=t[o]?t[o].matrixWorld:Bg;rh.multiplyMatrices(c,n[o]),rh.toArray(i,o*16)}if(s!==null)s.needsUpdate=!0}clone(){return new Oo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let n=new Float32Array(t*t*4);n.set(this.boneMatrices);let i=new ml(n,t,t,1023,1015);return i.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=i,this}getBoneByName(t){for(let n=0,i=this.bones.length;n<i;n++){let s=this.bones[n];if(s.name===t)return s}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,n){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let o=t.bones[i],a=n[o];if(a===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",o),a=new No;this.bones.push(a),this.boneInverses.push(new xt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let n=this.bones,i=this.boneInverses;for(let s=0,o=n.length;s<o;s++){let a=n[s];t.bones.push(a.uuid);let c=i[s];t.boneInverses.push(c.toArray())}return t}}class Os extends kt{constructor(t,n,i,s=1){super(t,n,i);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Cs=new xt,oh=new xt,po=[],ah=new Tn,Hg=new xt,or=new se,ar=new zn;class mn extends se{constructor(t,n,i){super(t,n);this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){let t=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new Tn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Cs),ah.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(ah)}computeBoundingSphere(){let t=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new zn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Cs),ar.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(ar)}copy(t,n){if(super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ar.copy(this.boundingSphere),ar.applyMatrix4(i),t.ray.intersectsSphere(ar)===!1)return;for(let o=0;o<s;o++){this.getMatrixAt(o,Cs),oh.multiplyMatrices(i,Cs),or.matrixWorld=oh,or.raycast(t,po);for(let a=0,c=po.length;a<c;a++){let h=po[a];h.instanceId=o,h.object=this,n.push(h)}po.length=0}}setColorAt(t,n){if(this.instanceColor===null)this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3);n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;if(this.morphTexture===null)this.morphTexture=new ml(new Float32Array(s*this.count),s,this.count,1028,1015);let o=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let c=this.geometry.morphTargetsRelative?1:1-a,h=s*t;o[h]=c,o.set(i,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class Do extends Fn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Eo=new O,To=new O,lh=new xt,lr=new Er,mo=new zn,Va=new O,ch=new O;class Cr extends Dt{constructor(t=new Gt,n=new Do){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,o=n.count;s<o;s++)Eo.fromBufferAttribute(n,s-1),To.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Eo.distanceTo(To);t.setAttribute("lineDistance",new wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null)i.computeBoundingSphere();if(mo.copy(i.boundingSphere),mo.applyMatrix4(s),mo.radius+=o,t.ray.intersectsSphere(mo)===!1)return;lh.copy(s).invert(),lr.copy(t.ray).applyMatrix4(lh);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,f=i.index,m=i.attributes.position;if(f!==null){let d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let v=d,b=x-1;v<b;v+=u){let _=f.getX(v),y=f.getX(v+1),T=go(this,t,lr,h,_,y);if(T)n.push(T)}if(this.isLineLoop){let v=f.getX(x-1),b=f.getX(d),_=go(this,t,lr,h,v,b);if(_)n.push(_)}}else{let d=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let v=d,b=x-1;v<b;v+=u){let _=go(this,t,lr,h,v,v+1);if(_)n.push(_)}if(this.isLineLoop){let v=go(this,t,lr,h,x-1,d);if(v)n.push(v)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function go(t,n,i,s,o,a){let c=t.geometry.attributes.position;if(Eo.fromBufferAttribute(c,o),To.fromBufferAttribute(c,a),i.distanceSqToSegment(Eo,To,Va,ch)>s)return;Va.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(Va);if(u<n.near||u>n.far)return;return{distance:u,point:ch.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}var hh=new O,uh=new O;class gl extends Cr{constructor(t,n){super(t,n);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let s=0,o=n.count;s<o;s+=2)hh.fromBufferAttribute(n,s),uh.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+hh.distanceTo(uh);t.setAttribute("lineDistance",new wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _l extends Cr{constructor(t,n){super(t,n);this.isLineLoop=!0,this.type="LineLoop"}}class ji extends Fn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var fh=new xt,Za=new Er,_o=new zn,yo=new O;class Qi extends Dt{constructor(t=new Gt,n=new ji){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null)i.computeBoundingSphere();if(_o.copy(i.boundingSphere),_o.applyMatrix4(s),_o.radius+=o,t.ray.intersectsSphere(_o)===!1)return;fh.copy(s).invert(),Za.copy(t.ray).applyMatrix4(fh);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=i.index,p=i.attributes.position;if(u!==null){let m=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=m,v=d;x<v;x++){let b=u.getX(x);yo.fromBufferAttribute(p,b),dh(yo,b,h,s,t,n,this)}}else{let m=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let x=m,v=d;x<v;x++)yo.fromBufferAttribute(p,x),dh(yo,x,h,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function dh(t,n,i,s,o,a,c){let h=Za.distanceSqToPoint(t);if(h<i){let u=new O;Za.closestPointToPoint(t,u),u.applyMatrix4(s);let f=o.ray.origin.distanceTo(u);if(f<o.near||f>o.far)return;a.push({distance:f,distanceToRay:Math.sqrt(h),point:u,index:n,face:null,faceIndex:null,barycoord:null,object:c})}}class Ni extends Qt{constructor(t,n,i,s,o,a,c,h,u){super(t,n,i,s,o,a,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),o=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),n.push(o),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let i=this.getLengths(),s=0,o=i.length,a;if(n)a=n;else a=t*i[o-1];let c=0,h=o-1,u;while(c<=h)if(s=Math.floor(c+(h-c)/2),u=i[s]-a,u<0)c=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,i[s]===a)return s/(o-1);let f=i[s],m=i[s+1]-f,d=(a-f)/m;return(s+d)/(o-1)}getTangent(t,n){let s=t-0.0001,o=t+0.0001;if(s<0)s=0;if(o>1)o=1;let a=this.getPoint(s),c=this.getPoint(o),h=n||(a.isVector2?new be:new O);return h.copy(c).sub(a).normalize(),h}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n){let i=new O,s=[],o=[],a=[],c=new O,h=new xt;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new O)}o[0]=new O,a[0]=new O;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);if(f<=u)u=f,i.set(1,0,0);if(p<=u)u=p,i.set(0,1,0);if(m<=u)i.set(0,0,1);c.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],c),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),c.crossVectors(s[d-1],s[d]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(tn(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(h.makeRotationAxis(c,x))}a[d].crossVectors(s[d],o[d])}if(n===!0){let d=Math.acos(tn(o[0].dot(o[t]),-1,1));if(d/=t,s[0].dot(c.crossVectors(o[0],o[t]))>0)d=-d;for(let x=1;x<=t;x++)o[x].applyMatrix4(h.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Uo extends ti{constructor(t=0,n=0,i=1,s=1,o=0,a=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=h}getPoint(t,n=new be){let i=n,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;while(o<0)o+=s;while(o>s)o-=s;if(o<Number.EPSILON)if(a)o=0;else o=s;if(this.aClockwise===!0&&!a)if(o===s)o=-s;else o=o-s;let c=this.aStartAngle+t*o,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,d=u-this.aY;h=m*f-d*p+this.aX,u=m*p+d*f+this.aY}return i.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class iu extends Uo{constructor(t,n,i,s,o,a){super(t,n,i,i,s,o,a);this.isArcCurve=!0,this.type="ArcCurve"}}function yl(){let t=0,n=0,i=0,s=0;function o(a,c,h,u){t=a,n=h,i=-3*a+3*c-2*h-u,s=2*a-2*c+h+u}return{initCatmullRom:function(a,c,h,u,f){o(c,h,f*(h-a),f*(u-c))},initNonuniformCatmullRom:function(a,c,h,u,f,p,m){let d=(c-a)/f-(h-a)/(f+p)+(h-c)/p,x=(h-c)/p-(u-c)/(p+m)+(u-h)/m;d*=p,x*=p,o(c,h,d,x)},calc:function(a){let c=a*a,h=c*a;return t+n*a+i*c+s*h}}}var xo=new O,Xa=new yl,Ya=new yl,qa=new yl;class Bo extends ti{constructor(t=[],n=!1,i="centripetal",s=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new O){let i=n,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t,c=Math.floor(a),h=a-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o;else if(h===0&&c===o-1)c=o-2,h=1;let u,f;if(this.closed||c>0)u=s[(c-1)%o];else xo.subVectors(s[0],s[1]).add(s[0]),u=xo;let p=s[c%o],m=s[(c+1)%o];if(this.closed||c+2<o)f=s[(c+2)%o];else xo.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=xo;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,x=Math.pow(u.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(m),d),b=Math.pow(m.distanceToSquared(f),d);if(v<0.0001)v=1;if(x<0.0001)x=v;if(b<0.0001)b=v;Xa.initNonuniformCatmullRom(u.x,p.x,m.x,f.x,x,v,b),Ya.initNonuniformCatmullRom(u.y,p.y,m.y,f.y,x,v,b),qa.initNonuniformCatmullRom(u.z,p.z,m.z,f.z,x,v,b)}else if(this.curveType==="catmullrom")Xa.initCatmullRom(u.x,p.x,m.x,f.x,this.tension),Ya.initCatmullRom(u.y,p.y,m.y,f.y,this.tension),qa.initCatmullRom(u.z,p.z,m.z,f.z,this.tension);return i.set(Xa.calc(h),Ya.calc(h),qa.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ph(t,n,i,s,o){let a=(s-n)*0.5,c=(o-i)*0.5,h=t*t,u=t*h;return(2*i-2*s+a+c)*u+(-3*i+3*s-2*a-c)*h+a*t+i}function zg(t,n){let i=1-t;return i*i*n}function Gg(t,n){return 2*(1-t)*t*n}function kg(t,n){return t*t*n}function mr(t,n,i,s){return zg(t,n)+Gg(t,i)+kg(t,s)}function Wg(t,n){let i=1-t;return i*i*i*n}function Vg(t,n){let i=1-t;return 3*i*i*t*n}function Xg(t,n){return 3*(1-t)*t*t*n}function Yg(t,n){return t*t*t*n}function gr(t,n,i,s,o){return Wg(t,n)+Vg(t,i)+Xg(t,s)+Yg(t,o)}class xl extends ti{constructor(t=new be,n=new be,i=new be,s=new be){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new be){let i=n,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(gr(t,s.x,o.x,a.x,c.x),gr(t,s.y,o.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class su extends ti{constructor(t=new O,n=new O,i=new O,s=new O){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new O){let i=n,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(gr(t,s.x,o.x,a.x,c.x),gr(t,s.y,o.y,a.y,c.y),gr(t,s.z,o.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vl extends ti{constructor(t=new be,n=new be){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new be){let i=n;if(t===1)i.copy(this.v2);else i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1);return i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new be){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends ti{constructor(t=new O,n=new O){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new O){let i=n;if(t===1)i.copy(this.v2);else i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1);return i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new O){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ml extends ti{constructor(t=new be,n=new be,i=new be){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new be){let i=n,s=this.v0,o=this.v1,a=this.v2;return i.set(mr(t,s.x,o.x,a.x),mr(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bl extends ti{constructor(t=new O,n=new O,i=new O){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new O){let i=n,s=this.v0,o=this.v1,a=this.v2;return i.set(mr(t,s.x,o.x,a.x),mr(t,s.y,o.y,a.y),mr(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sl extends ti{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new be){let i=n,s=this.points,o=(s.length-1)*t,a=Math.floor(o),c=o-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(ph(c,h.x,u.x,f.x,p.x),ph(c,h.y,u.y,f.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new be().fromArray(s))}return this}}var wo=Object.freeze({__proto__:null,ArcCurve:iu,CatmullRomCurve3:Bo,CubicBezierCurve:xl,CubicBezierCurve3:su,EllipseCurve:Uo,LineCurve:vl,LineCurve3:ru,QuadraticBezierCurve:Ml,QuadraticBezierCurve3:bl,SplineCurve:Sl});class ou extends ti{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wo[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),o=0;while(o<s.length){if(s[o]>=i){let a=s[o]-i,c=this.curves[o],h=c.getLength(),u=h===0?0:1-a/h;return c.getPointAt(u,n)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));if(this.autoClose)n.push(n[0]);return n}getPoints(t=12){let n=[],i;for(let s=0,o=this.curves;s<o.length;s++){let a=o[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(c);for(let u=0;u<h.length;u++){let f=h[u];if(i&&i.equals(f))continue;n.push(f),i=f}}if(this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0]))n.push(n[0]);return n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new wo[s.type]().fromJSON(s))}return this}}class Ao extends ou{constructor(t){super();if(this.type="Path",this.currentPoint=new be,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new vl(this.currentPoint.clone(),new be(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let o=new Ml(this.currentPoint.clone(),new be(t,n),new be(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,o,a){let c=new xl(this.currentPoint.clone(),new be(t,n),new be(i,s),new be(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Sl(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,o,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,n+h,i,s,o,a),this}absarc(t,n,i,s,o,a){return this.absellipse(t,n,i,i,s,o,a),this}ellipse(t,n,i,s,o,a,c,h){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+u,n+f,i,s,o,a,c,h),this}absellipse(t,n,i,s,o,a,c,h){let u=new Uo(t,n,i,s,o,a,c,h);if(this.curves.length>0){let p=u.getPoint(0);if(!p.equals(this.currentPoint))this.lineTo(p.x,p.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pr extends Gt{constructor(t=[new be(0,-0.5),new be(0.5,0),new be(0,0.5)],n=12,i=0,s=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=tn(s,0,Math.PI*2);let o=[],a=[],c=[],h=[],u=[],f=1/n,p=new O,m=new be,d=new O,x=new O,v=new O,b=0,_=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:b=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,d.x=_*1,d.y=-b,d.z=_*0,v.copy(d),d.normalize(),h.push(d.x,d.y,d.z);break;case t.length-1:h.push(v.x,v.y,v.z);break;default:b=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,d.x=_*1,d.y=-b,d.z=_*0,x.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),h.push(d.x,d.y,d.z),v.copy(x)}for(let y=0;y<=n;y++){let T=i+y*f*s,g=Math.sin(T),E=Math.cos(T);for(let L=0;L<=t.length-1;L++){p.x=t[L].x*g,p.y=t[L].y,p.z=t[L].x*E,a.push(p.x,p.y,p.z),m.x=y/n,m.y=L/(t.length-1),c.push(m.x,m.y);let P=h[3*L+0]*g,F=h[3*L+1],X=h[3*L+0]*E;u.push(P,F,X)}}for(let y=0;y<n;y++)for(let T=0;T<t.length-1;T++){let g=T+y*t.length,E=g,L=g+t.length,P=g+t.length+1,F=g+1;o.push(E,L,F),o.push(P,F,L)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(c,2)),this.setAttribute("normal",new wt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.points,t.segments,t.phiStart,t.phiLength)}}class Ho extends Pr{constructor(t=1,n=1,i=4,s=8){let o=new Ao;o.absarc(0,-n/2,t,Math.PI*1.5,0),o.absarc(0,n/2,t,0,Math.PI*0.5);super(o.getPoints(i),s);this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:i,radialSegments:s}}static fromJSON(t){return new Ho(t.radius,t.length,t.capSegments,t.radialSegments)}}class zo extends Gt{constructor(t=1,n=32,i=0,s=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let o=[],a=[],c=[],h=[],u=new O,f=new be;a.push(0,0,0),c.push(0,0,1),h.push(0.5,0.5);for(let p=0,m=3;p<=n;p++,m+=3){let d=i+p/n*s;u.x=t*Math.cos(d),u.y=t*Math.sin(d),a.push(u.x,u.y,u.z),c.push(0,0,1),f.x=(a[m]/t+1)/2,f.y=(a[m+1]/t+1)/2,h.push(f.x,f.y)}for(let p=1;p<=n;p++)o.push(p,p+1,0);this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class cn extends Gt{constructor(t=1,n=1,i=1,s=32,o=1,a=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:h};let u=this;s=Math.floor(s),o=Math.floor(o);let f=[],p=[],m=[],d=[],x=0,v=[],b=i/2,_=0;if(y(),a===!1){if(t>0)T(!0);if(n>0)T(!1)}this.setIndex(f),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(d,2));function y(){let g=new O,E=new O,L=0,P=(n-t)/i;for(let F=0;F<=o;F++){let X=[],R=F/o,A=R*(n-t)+t;for(let H=0;H<=s;H++){let j=H/s,re=j*h+c,Q=Math.sin(re),fe=Math.cos(re);E.x=A*Q,E.y=-R*i+b,E.z=A*fe,p.push(E.x,E.y,E.z),g.set(Q,P,fe).normalize(),m.push(g.x,g.y,g.z),d.push(j,1-R),X.push(x++)}v.push(X)}for(let F=0;F<s;F++)for(let X=0;X<o;X++){let R=v[X][F],A=v[X+1][F],H=v[X+1][F+1],j=v[X][F+1];if(t>0||X!==0)f.push(R,A,j),L+=3;if(n>0||X!==o-1)f.push(A,H,j),L+=3}u.addGroup(_,L,0),_+=L}function T(g){let E=x,L=new be,P=new O,F=0,X=g===!0?t:n,R=g===!0?1:-1;for(let H=1;H<=s;H++)p.push(0,b*R,0),m.push(0,R,0),d.push(0.5,0.5),x++;let A=x;for(let H=0;H<=s;H++){let re=H/s*h+c,Q=Math.cos(re),fe=Math.sin(re);P.x=X*fe,P.y=b*R,P.z=X*Q,p.push(P.x,P.y,P.z),m.push(0,R,0),L.x=Q*0.5+0.5,L.y=fe*0.5*R+0.5,d.push(L.x,L.y),x++}for(let H=0;H<s;H++){let j=E+H,re=A+H;if(g===!0)f.push(re,re+1,j);else f.push(re+1,re,j);F+=3}u.addGroup(_,F,g===!0?1:2),_+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ir extends cn{constructor(t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(0,t,n,i,s,o,a,c);this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new Ir(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class El extends Gt{constructor(t=[],n=[],i=1,s=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let o=[],a=[];if(c(s),u(i),f(),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(o.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0)this.computeVertexNormals();else this.normalizeNormals();function c(y){let T=new O,g=new O,E=new O;for(let L=0;L<n.length;L+=3)d(n[L+0],T),d(n[L+1],g),d(n[L+2],E),h(T,g,E,y)}function h(y,T,g,E){let L=E+1,P=[];for(let F=0;F<=L;F++){P[F]=[];let X=y.clone().lerp(g,F/L),R=T.clone().lerp(g,F/L),A=L-F;for(let H=0;H<=A;H++)if(H===0&&F===L)P[F][H]=X;else P[F][H]=X.clone().lerp(R,H/A)}for(let F=0;F<L;F++)for(let X=0;X<2*(L-F)-1;X++){let R=Math.floor(X/2);if(X%2===0)m(P[F][R+1]),m(P[F+1][R]),m(P[F][R]);else m(P[F][R+1]),m(P[F+1][R+1]),m(P[F+1][R])}}function u(y){let T=new O;for(let g=0;g<o.length;g+=3)T.x=o[g+0],T.y=o[g+1],T.z=o[g+2],T.normalize().multiplyScalar(y),o[g+0]=T.x,o[g+1]=T.y,o[g+2]=T.z}function f(){let y=new O;for(let T=0;T<o.length;T+=3){y.x=o[T+0],y.y=o[T+1],y.z=o[T+2];let g=b(y)/2/Math.PI+0.5,E=_(y)/Math.PI+0.5;a.push(g,1-E)}x(),p()}function p(){for(let y=0;y<a.length;y+=6){let T=a[y+0],g=a[y+2],E=a[y+4],L=Math.max(T,g,E),P=Math.min(T,g,E);if(L>0.9&&P<0.1){if(T<0.2)a[y+0]+=1;if(g<0.2)a[y+2]+=1;if(E<0.2)a[y+4]+=1}}}function m(y){o.push(y.x,y.y,y.z)}function d(y,T){let g=y*3;T.x=t[g+0],T.y=t[g+1],T.z=t[g+2]}function x(){let y=new O,T=new O,g=new O,E=new O,L=new be,P=new be,F=new be;for(let X=0,R=0;X<o.length;X+=9,R+=6){y.set(o[X+0],o[X+1],o[X+2]),T.set(o[X+3],o[X+4],o[X+5]),g.set(o[X+6],o[X+7],o[X+8]),L.set(a[R+0],a[R+1]),P.set(a[R+2],a[R+3]),F.set(a[R+4],a[R+5]),E.copy(y).add(T).add(g).divideScalar(3);let A=b(E);v(L,R+0,y,A),v(P,R+2,T,A),v(F,R+4,g,A)}}function v(y,T,g,E){if(E<0&&y.x===1)a[T]=y.x-1;if(g.x===0&&g.z===0)a[T]=E/2/Math.PI+0.5}function b(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.vertices,t.indices,t.radius,t.details)}}class Go extends Ao{constructor(t){super(t);this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Ao().fromJSON(s))}return this}}var qg={triangulate:function(t,n,i=2){let s=n&&n.length,o=s?n[0]*i:t.length,a=au(t,0,o,i,!0),c=[];if(!a||a.next===a.prev)return c;let h,u,f,p,m,d,x;if(s)a=jg(t,n,a,i);if(t.length>80*i){h=f=t[0],u=p=t[1];for(let v=i;v<o;v+=i){if(m=t[v],d=t[v+1],m<h)h=m;if(d<u)u=d;if(m>f)f=m;if(d>p)p=d}x=Math.max(f-h,p-u),x=x!==0?32767/x:0}return vr(a,c,i,h,u,x,0),c}};function au(t,n,i,s,o){let a,c;if(o===c_(t,n,i,s)>0)for(a=n;a<i;a+=s)c=mh(a,t[a],t[a+1],c);else for(a=i-s;a>=n;a-=s)c=mh(a,t[a],t[a+1],c);if(c&&ko(c,c.next))br(c),c=c.next;return c}function Ji(t,n){if(!t)return t;if(!n)n=t;let i=t,s;do if(s=!1,!i.steiner&&(ko(i,i.next)||qt(i.prev,i,i.next)===0)){if(br(i),i=n=i.prev,i===i.next)break;s=!0}else i=i.next;while(s||i!==n);return n}function vr(t,n,i,s,o,a,c){if(!t)return;if(!c&&a)i_(t,s,o,a);let h=t,u,f;while(t.prev!==t.next){if(u=t.prev,f=t.next,a?$g(t,s,o,a):Kg(t)){n.push(u.i/i|0),n.push(t.i/i|0),n.push(f.i/i|0),br(t),t=f.next,h=f.next;continue}if(t=f,t===h){if(!c)vr(Ji(t),n,i,s,o,a,1);else if(c===1)t=Jg(Ji(t),n,i),vr(t,n,i,s,o,a,2);else if(c===2)Zg(t,n,i,s,o,a);break}}}function Kg(t){let n=t.prev,i=t,s=t.next;if(qt(n,i,s)>=0)return!1;let o=n.x,a=i.x,c=s.x,h=n.y,u=i.y,f=s.y,p=o<a?o<c?o:c:a<c?a:c,m=h<u?h<f?h:f:u<f?u:f,d=o>a?o>c?o:c:a>c?a:c,x=h>u?h>f?h:f:u>f?u:f,v=s.next;while(v!==n){if(v.x>=p&&v.x<=d&&v.y>=m&&v.y<=x&&Is(o,h,a,u,c,f,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function $g(t,n,i,s){let o=t.prev,a=t,c=t.next;if(qt(o,a,c)>=0)return!1;let h=o.x,u=a.x,f=c.x,p=o.y,m=a.y,d=c.y,x=h<u?h<f?h:f:u<f?u:f,v=p<m?p<d?p:d:m<d?m:d,b=h>u?h>f?h:f:u>f?u:f,_=p>m?p>d?p:d:m>d?m:d,y=ja(x,v,n,i,s),T=ja(b,_,n,i,s),{prevZ:g,nextZ:E}=t;while(g&&g.z>=y&&E&&E.z<=T){if(g.x>=x&&g.x<=b&&g.y>=v&&g.y<=_&&g!==o&&g!==c&&Is(h,p,u,m,f,d,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;if(g=g.prevZ,E.x>=x&&E.x<=b&&E.y>=v&&E.y<=_&&E!==o&&E!==c&&Is(h,p,u,m,f,d,E.x,E.y)&&qt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}while(g&&g.z>=y){if(g.x>=x&&g.x<=b&&g.y>=v&&g.y<=_&&g!==o&&g!==c&&Is(h,p,u,m,f,d,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}while(E&&E.z<=T){if(E.x>=x&&E.x<=b&&E.y>=v&&E.y<=_&&E!==o&&E!==c&&Is(h,p,u,m,f,d,E.x,E.y)&&qt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Jg(t,n,i){let s=t;do{let o=s.prev,a=s.next.next;if(!ko(o,a)&&lu(o,s,s.next,a)&&Mr(o,a)&&Mr(a,o))n.push(o.i/i|0),n.push(s.i/i|0),n.push(a.i/i|0),br(s),br(s.next),s=t=a;s=s.next}while(s!==t);return Ji(s)}function Zg(t,n,i,s,o,a){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&o_(c,h)){let u=cu(c,h);c=Ji(c,c.next),u=Ji(u,u.next),vr(c,n,i,s,o,a,0),vr(u,n,i,s,o,a,0);return}h=h.next}c=c.next}while(c!==t)}function jg(t,n,i,s){let o=[],a,c,h,u,f;for(a=0,c=n.length;a<c;a++){if(h=n[a]*s,u=a<c-1?n[a+1]*s:t.length,f=au(t,h,u,s,!1),f===f.next)f.steiner=!0;o.push(r_(f))}o.sort(Qg);for(a=0;a<o.length;a++)i=e_(o[a],i);return i}function Qg(t,n){return t.x-n.x}function e_(t,n){let i=t_(t,n);if(!i)return n;let s=cu(i,t);return Ji(s,s.next),Ji(i,i.next)}function t_(t,n){let i=n,s=-1/0,o,{x:a,y:c}=t;do{if(c<=i.y&&c>=i.next.y&&i.next.y!==i.y){let d=i.x+(c-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=a&&d>s){if(s=d,o=i.x<i.next.x?i:i.next,d===a)return o}}i=i.next}while(i!==n);if(!o)return null;let h=o,u=o.x,f=o.y,p=1/0,m;i=o;do{if(a>=i.x&&i.x>=u&&a!==i.x&&Is(c<f?a:s,c,u,f,c<f?s:a,c,i.x,i.y)){if(m=Math.abs(c-i.y)/(a-i.x),Mr(i,t)&&(m<p||m===p&&(i.x>o.x||i.x===o.x&&n_(o,i))))o=i,p=m}i=i.next}while(i!==h);return o}function n_(t,n){return qt(t.prev,t,n.prev)<0&&qt(n.next,t,t.next)<0}function i_(t,n,i,s){let o=t;do{if(o.z===0)o.z=ja(o.x,o.y,n,i,s);o.prevZ=o.prev,o.nextZ=o.next,o=o.next}while(o!==t);o.prevZ.nextZ=null,o.prevZ=null,s_(o)}function s_(t){let n,i,s,o,a,c,h,u,f=1;do{i=t,t=null,a=null,c=0;while(i){c++,s=i,h=0;for(n=0;n<f;n++)if(h++,s=s.nextZ,!s)break;u=f;while(h>0||u>0&&s){if(h!==0&&(u===0||!s||i.z<=s.z))o=i,i=i.nextZ,h--;else o=s,s=s.nextZ,u--;if(a)a.nextZ=o;else t=o;o.prevZ=a,a=o}i=s}a.nextZ=null,f*=2}while(c>1);return t}function ja(t,n,i,s,o){return t=(t-i)*o|0,n=(n-s)*o|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function r_(t){let n=t,i=t;do{if(n.x<i.x||n.x===i.x&&n.y<i.y)i=n;n=n.next}while(n!==t);return i}function Is(t,n,i,s,o,a,c,h){return(o-c)*(n-h)>=(t-c)*(a-h)&&(t-c)*(s-h)>=(i-c)*(n-h)&&(i-c)*(a-h)>=(o-c)*(s-h)}function o_(t,n){return t.next.i!==n.i&&t.prev.i!==n.i&&!a_(t,n)&&(Mr(t,n)&&Mr(n,t)&&l_(t,n)&&(qt(t.prev,t,n.prev)||qt(t,n.prev,n))||ko(t,n)&&qt(t.prev,t,t.next)>0&&qt(n.prev,n,n.next)>0)}function qt(t,n,i){return(n.y-t.y)*(i.x-n.x)-(n.x-t.x)*(i.y-n.y)}function ko(t,n){return t.x===n.x&&t.y===n.y}function lu(t,n,i,s){let o=Mo(qt(t,n,i)),a=Mo(qt(t,n,s)),c=Mo(qt(i,s,t)),h=Mo(qt(i,s,n));if(o!==a&&c!==h)return!0;if(o===0&&vo(t,i,n))return!0;if(a===0&&vo(t,s,n))return!0;if(c===0&&vo(i,t,s))return!0;if(h===0&&vo(i,n,s))return!0;return!1}function vo(t,n,i){return n.x<=Math.max(t.x,i.x)&&n.x>=Math.min(t.x,i.x)&&n.y<=Math.max(t.y,i.y)&&n.y>=Math.min(t.y,i.y)}function Mo(t){return t>0?1:t<0?-1:0}function a_(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&lu(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}function Mr(t,n){return qt(t.prev,t,t.next)<0?qt(t,n,t.next)>=0&&qt(t,t.prev,n)>=0:qt(t,n,t.prev)<0||qt(t,t.next,n)<0}function l_(t,n){let i=t,s=!1,o=(t.x+n.x)/2,a=(t.y+n.y)/2;do{if(i.y>a!==i.next.y>a&&i.next.y!==i.y&&o<(i.next.x-i.x)*(a-i.y)/(i.next.y-i.y)+i.x)s=!s;i=i.next}while(i!==t);return s}function cu(t,n){let i=new Qa(t.i,t.x,t.y),s=new Qa(n.i,n.x,n.y),o=t.next,a=n.prev;return t.next=n,n.prev=t,i.next=o,o.prev=i,s.next=i,i.prev=s,a.next=s,s.prev=a,s}function mh(t,n,i,s){let o=new Qa(t,n,i);if(!s)o.prev=o,o.next=o;else o.next=s.next,o.prev=s,s.next.prev=o,s.next=o;return o}function br(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Qa(t,n,i){this.i=t,this.x=n,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c_(t,n,i,s){let o=0;for(let a=n,c=i-s;a<i;a+=s)o+=(t[c]-t[a])*(t[a+1]+t[c+1]),c=a;return o}class _r{static area(t){let n=t.length,i=0;for(let s=n-1,o=0;o<n;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*0.5}static isClockWise(t){return _r.area(t)<0}static triangulateShape(t,n){let i=[],s=[],o=[];gh(t),_h(i,t);let a=t.length;n.forEach(gh);for(let h=0;h<n.length;h++)s.push(a),a+=n[h].length,_h(i,n[h]);let c=qg.triangulate(i,s);for(let h=0;h<c.length;h+=3)o.push(c.slice(h,h+3));return o}}function gh(t){let n=t.length;if(n>2&&t[n-1].equals(t[0]))t.pop()}function _h(t,n){for(let i=0;i<n.length;i++)t.push(n[i].x),t.push(n[i].y)}class Wo extends Gt{constructor(t=new Go([new be(0.5,0.5),new be(-0.5,0.5),new be(-0.5,-0.5),new be(0.5,-0.5)]),n={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],o=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];a(u)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(o,2)),this.computeVertexNormals();function a(c){let h=[],u=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,m=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:0.2,x=n.bevelSize!==void 0?n.bevelSize:d-0.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,b=n.bevelSegments!==void 0?n.bevelSegments:3,_=n.extrudePath,y=n.UVGenerator!==void 0?n.UVGenerator:h_,T,g=!1,E,L,P,F;if(_)T=_.getSpacedPoints(f),g=!0,m=!1,E=_.computeFrenetFrames(f,!1),L=new O,P=new O,F=new O;if(!m)b=0,d=0,x=0,v=0;let X=c.extractPoints(u),{shape:R,holes:A}=X;if(!_r.isClockWise(R)){R=R.reverse();for(let k=0,J=A.length;k<J;k++){let N=A[k];if(_r.isClockWise(N))A[k]=N.reverse()}}let j=_r.triangulateShape(R,A),re=R;for(let k=0,J=A.length;k<J;k++){let N=A[k];R=R.concat(N)}function Q(k,J,N){if(!J)console.error("THREE.ExtrudeGeometry: vec does not exist");return k.clone().addScaledVector(J,N)}let fe=R.length,le=j.length;function ye(k,J,N){let Me,pe,Te,ve=k.x-J.x,ot=k.y-J.y,Fe=N.x-k.x,Ce=N.y-k.y,D=ve*ve+ot*ot,w=ve*Ce-ot*Fe;if(Math.abs(w)>Number.EPSILON){let V=Math.sqrt(D),ce=Math.sqrt(Fe*Fe+Ce*Ce),de=J.x-ot/V,ae=J.y+ve/V,rt=N.x-Ce/ce,Be=N.y+Fe/ce,Xe=((rt-de)*Ce-(Be-ae)*Fe)/(ve*Ce-ot*Fe);Me=de+ve*Xe-k.x,pe=ae+ot*Xe-k.y;let ft=Me*Me+pe*pe;if(ft<=2)return new be(Me,pe);else Te=Math.sqrt(ft/2)}else{let V=!1;if(ve>Number.EPSILON){if(Fe>Number.EPSILON)V=!0}else if(ve<-Number.EPSILON){if(Fe<-Number.EPSILON)V=!0}else if(Math.sign(ot)===Math.sign(Ce))V=!0;if(V)Me=-ot,pe=ve,Te=Math.sqrt(D);else Me=ve,pe=ot,Te=Math.sqrt(D/2)}return new be(Me/Te,pe/Te)}let Z=[];for(let k=0,J=re.length,N=J-1,Me=k+1;k<J;k++,N++,Me++){if(N===J)N=0;if(Me===J)Me=0;Z[k]=ye(re[k],re[N],re[Me])}let Le=[],Oe,st=Z.concat();for(let k=0,J=A.length;k<J;k++){let N=A[k];Oe=[];for(let Me=0,pe=N.length,Te=pe-1,ve=Me+1;Me<pe;Me++,Te++,ve++){if(Te===pe)Te=0;if(ve===pe)ve=0;Oe[Me]=ye(N[Me],N[Te],N[ve])}Le.push(Oe),st=st.concat(Oe)}for(let k=0;k<b;k++){let J=k/b,N=d*Math.cos(J*Math.PI/2),Me=x*Math.sin(J*Math.PI/2)+v;for(let pe=0,Te=re.length;pe<Te;pe++){let ve=Q(re[pe],Z[pe],Me);Ke(ve.x,ve.y,-N)}for(let pe=0,Te=A.length;pe<Te;pe++){let ve=A[pe];Oe=Le[pe];for(let ot=0,Fe=ve.length;ot<Fe;ot++){let Ce=Q(ve[ot],Oe[ot],Me);Ke(Ce.x,Ce.y,-N)}}}let vt=x+v;for(let k=0;k<fe;k++){let J=m?Q(R[k],st[k],vt):R[k];if(!g)Ke(J.x,J.y,0);else P.copy(E.normals[0]).multiplyScalar(J.x),L.copy(E.binormals[0]).multiplyScalar(J.y),F.copy(T[0]).add(P).add(L),Ke(F.x,F.y,F.z)}for(let k=1;k<=f;k++)for(let J=0;J<fe;J++){let N=m?Q(R[J],st[J],vt):R[J];if(!g)Ke(N.x,N.y,p/f*k);else P.copy(E.normals[k]).multiplyScalar(N.x),L.copy(E.binormals[k]).multiplyScalar(N.y),F.copy(T[k]).add(P).add(L),Ke(F.x,F.y,F.z)}for(let k=b-1;k>=0;k--){let J=k/b,N=d*Math.cos(J*Math.PI/2),Me=x*Math.sin(J*Math.PI/2)+v;for(let pe=0,Te=re.length;pe<Te;pe++){let ve=Q(re[pe],Z[pe],Me);Ke(ve.x,ve.y,p+N)}for(let pe=0,Te=A.length;pe<Te;pe++){let ve=A[pe];Oe=Le[pe];for(let ot=0,Fe=ve.length;ot<Fe;ot++){let Ce=Q(ve[ot],Oe[ot],Me);if(!g)Ke(Ce.x,Ce.y,p+N);else Ke(Ce.x,Ce.y+T[f-1].y,T[f-1].x+N)}}}me(),we();function me(){let k=s.length/3;if(m){let J=0,N=fe*J;for(let Me=0;Me<le;Me++){let pe=j[Me];B(pe[2]+N,pe[1]+N,pe[0]+N)}J=f+b*2,N=fe*J;for(let Me=0;Me<le;Me++){let pe=j[Me];B(pe[0]+N,pe[1]+N,pe[2]+N)}}else{for(let J=0;J<le;J++){let N=j[J];B(N[2],N[1],N[0])}for(let J=0;J<le;J++){let N=j[J];B(N[0]+fe*f,N[1]+fe*f,N[2]+fe*f)}}i.addGroup(k,s.length/3-k,0)}function we(){let k=s.length/3,J=0;Qe(re,J),J+=re.length;for(let N=0,Me=A.length;N<Me;N++){let pe=A[N];Qe(pe,J),J+=pe.length}i.addGroup(k,s.length/3-k,1)}function Qe(k,J){let N=k.length;while(--N>=0){let Me=N,pe=N-1;if(pe<0)pe=k.length-1;for(let Te=0,ve=f+b*2;Te<ve;Te++){let ot=fe*Te,Fe=fe*(Te+1),Ce=J+Me+ot,D=J+pe+ot,w=J+pe+Fe,V=J+Me+Fe;ie(Ce,D,w,V)}}}function Ke(k,J,N){h.push(k),h.push(J),h.push(N)}function B(k,J,N){xe(k),xe(J),xe(N);let Me=s.length/3,pe=y.generateTopUV(i,s,Me-3,Me-2,Me-1);G(pe[0]),G(pe[1]),G(pe[2])}function ie(k,J,N,Me){xe(k),xe(J),xe(Me),xe(J),xe(N),xe(Me);let pe=s.length/3,Te=y.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);G(Te[0]),G(Te[1]),G(Te[3]),G(Te[1]),G(Te[2]),G(Te[3])}function xe(k){s.push(h[k*3+0]),s.push(h[k*3+1]),s.push(h[k*3+2])}function G(k){o.push(k.x),o.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return u_(n,i,t)}static fromJSON(t,n){let i=[];for(let o=0,a=t.shapes.length;o<a;o++){let c=n[t.shapes[o]];i.push(c)}let s=t.options.extrudePath;if(s!==void 0)t.options.extrudePath=new wo[s.type]().fromJSON(s);return new Wo(i,t.options)}}var h_={generateTopUV:function(t,n,i,s,o){let a=n[i*3],c=n[i*3+1],h=n[s*3],u=n[s*3+1],f=n[o*3],p=n[o*3+1];return[new be(a,c),new be(h,u),new be(f,p)]},generateSideWallUV:function(t,n,i,s,o,a){let c=n[i*3],h=n[i*3+1],u=n[i*3+2],f=n[s*3],p=n[s*3+1],m=n[s*3+2],d=n[o*3],x=n[o*3+1],v=n[o*3+2],b=n[a*3],_=n[a*3+1],y=n[a*3+2];if(Math.abs(h-p)<Math.abs(c-f))return[new be(c,1-u),new be(f,1-m),new be(d,1-v),new be(b,1-y)];else return[new be(h,1-u),new be(p,1-m),new be(x,1-v),new be(_,1-y)]}};function u_(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);if(i.options=Object.assign({},n),n.extrudePath!==void 0)i.options.extrudePath=n.extrudePath.toJSON();return i}class Vo extends El{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,n);this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Vo(t.radius,t.detail)}}class Hs extends Gt{constructor(t=1,n=32,i=16,s=0,o=Math.PI*2,a=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let h=Math.min(a+c,Math.PI),u=0,f=[],p=new O,m=new O,d=[],x=[],v=[],b=[];for(let _=0;_<=i;_++){let y=[],T=_/i,g=0;if(_===0&&a===0)g=0.5/n;else if(_===i&&h===Math.PI)g=-0.5/n;for(let E=0;E<=n;E++){let L=E/n;p.x=-t*Math.cos(s+L*o)*Math.sin(a+T*c),p.y=t*Math.cos(a+T*c),p.z=t*Math.sin(s+L*o)*Math.sin(a+T*c),x.push(p.x,p.y,p.z),m.copy(p).normalize(),v.push(m.x,m.y,m.z),b.push(L+g,1-T),y.push(u++)}f.push(y)}for(let _=0;_<i;_++)for(let y=0;y<n;y++){let T=f[_][y+1],g=f[_][y],E=f[_+1][y],L=f[_+1][y+1];if(_!==0||a>0)d.push(T,g,L);if(_!==i-1||h<Math.PI)d.push(g,E,L)}this.setIndex(d),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ai extends Gt{constructor(t=1,n=0.4,i=12,s=48,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new O,p=new O,m=new O;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let v=x/s*o,b=d/i*Math.PI*2;p.x=(t+n*Math.cos(b))*Math.cos(v),p.y=(t+n*Math.cos(b))*Math.sin(v),p.z=n*Math.sin(b),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let v=(s+1)*d+x-1,b=(s+1)*(d-1)+x-1,_=(s+1)*(d-1)+x,y=(s+1)*d+x;a.push(v,b,y),a.push(b,_,y)}this.setIndex(a),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xo extends Gt{constructor(t=new bl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),n=64,i=1,s=8,o=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:o};let a=t.computeFrenetFrames(n,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new O,h=new O,u=new be,f=new O,p=[],m=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(d,2));function v(){for(let T=0;T<n;T++)b(T);b(o===!1?n:0),y(),_()}function b(T){f=t.getPointAt(T/n,f);let g=a.normals[T],E=a.binormals[T];for(let L=0;L<=s;L++){let P=L/s*Math.PI*2,F=Math.sin(P),X=-Math.cos(P);h.x=X*g.x+F*E.x,h.y=X*g.y+F*E.y,h.z=X*g.z+F*E.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=f.x+i*h.x,c.y=f.y+i*h.y,c.z=f.z+i*h.z,p.push(c.x,c.y,c.z)}}function _(){for(let T=1;T<=n;T++)for(let g=1;g<=s;g++){let E=(s+1)*(T-1)+(g-1),L=(s+1)*T+(g-1),P=(s+1)*T+g,F=(s+1)*(T-1)+g;x.push(E,L,F),x.push(L,P,F)}}function y(){for(let T=0;T<=n;T++)for(let g=0;g<=s;g++)u.x=T/n,u.y=g/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Xo(new wo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Re extends Fn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wn extends Re{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+0.4*n)/(1-0.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function bo(t,n,i){if(!t||!i&&t.constructor===n)return t;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(t);return Array.prototype.slice.call(t)}function f_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function d_(t){function n(o,a){return t[o]-t[a]}let i=t.length,s=Array(i);for(let o=0;o!==i;++o)s[o]=o;return s.sort(n),s}function yh(t,n,i){let s=t.length,o=new t.constructor(s);for(let a=0,c=0;c!==s;++a){let h=i[a]*n;for(let u=0;u!==n;++u)o[c++]=t[h+u]}return o}function hu(t,n,i,s){let o=1,a=t[0];while(a!==void 0&&a[s]===void 0)a=t[o++];if(a===void 0)return;let c=a[s];if(c===void 0)return;if(Array.isArray(c))do{if(c=a[s],c!==void 0)n.push(a.time),i.push.apply(i,c);a=t[o++]}while(a!==void 0);else if(c.toArray!==void 0)do{if(c=a[s],c!==void 0)n.push(a.time),c.toArray(i,i.length);a=t[o++]}while(a!==void 0);else do{if(c=a[s],c!==void 0)n.push(a.time),i.push(c);a=t[o++]}while(a!==void 0)}class es{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],o=n[i-1];n:{e:{let a;t:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=s,s=n[++i],t<s)break e}a=n.length;break t}if(!(t>=o)){let c=n[1];if(t<c)i=2,o=c;for(let h=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=o,o=n[--i-1],t>=o)break e}a=i,i=0;break t}break n}while(i<a){let c=i+a>>>1;if(t<n[c])a=c;else i=c+1}if(s=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let a=0;a!==s;++a)n[a]=i[o+a];return n}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class uu extends es{constructor(t,n,i,s){super(t,n,i,s);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,n,i){let s=this.parameterPositions,o=t-2,a=t+1,c=s[o],h=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:o=t,c=2*n-i;break;case 2402:o=s.length-2,c=n+s[o]-s[o+1];break;default:o=t,c=i}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,h=2*i-n;break;case 2402:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=n}let u=(i-n)*0.5,f=this.valueSize;this._weightPrev=u/(n-c),this._weightNext=u/(h-i),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,x=(i-n)/(s-n),v=x*x,b=v*x,_=-m*b+2*m*v-m*x,y=(1+m)*b+(-1.5-2*m)*v+(-0.5+m)*x+1,T=(-1-d)*b+(1.5+d)*v+0.5*x,g=d*b-d*v;for(let E=0;E!==c;++E)o[E]=_*a[f+E]+y*a[u+E]+T*a[h+E]+g*a[p+E];return o}}class fu extends es{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,f=(i-n)/(s-n),p=1-f;for(let m=0;m!==c;++m)o[m]=a[u+m]*p+a[h+m]*f;return o}}class du extends es{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class ni{constructor(t,n,i,s){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(n,this.TimeBufferType),this.values=bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let s=t.getInterpolation();if(s!==t.DefaultInterpolation)i.interpolation=s}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,o=0,a=s-1;while(o!==s&&i[o]<t)++o;while(a!==-1&&i[a]>n)--a;if(++a,o!==0||a!==s){if(o>=a)a=Math.max(a,1),o=a-1;let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let i=this.times,s=this.values,o=i.length;if(o===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let c=0;c!==o;c++){let h=i[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,a),t=!1;break}a=h}if(s!==void 0){if(f_(s))for(let c=0,h=s.length;c!==h;++c){let u=s[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===2302,o=t.length-1,a=1;for(let c=1;c<o;++c){let h=!1,u=t[c],f=t[c+1];if(u!==f&&(c!==1||u!==t[0]))if(!s){let p=c*i,m=p-i,d=p+i;for(let x=0;x!==i;++x){let v=n[p+x];if(v!==n[m+x]||v!==n[d+x]){h=!0;break}}}else h=!0;if(h){if(c!==a){t[a]=t[c];let p=c*i,m=a*i;for(let d=0;d!==i;++d)n[m+d]=n[p+d]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,h=a*i,u=0;u!==i;++u)n[h+u]=n[c+u];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=n.slice(0,a*i);else this.times=t,this.values=n;return this}clone(){let t=this.times.slice(),n=this.values.slice(),s=new this.constructor(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}}ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=2301;class ts extends ni{constructor(t,n,i){super(t,n,i)}}ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=2300;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;class Tl extends ni{}Tl.prototype.ValueTypeName="color";class Li extends ni{}Li.prototype.ValueTypeName="number";class pu extends es{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(i-n)/(s-n),u=t*c;for(let f=u+c;u!==f;u+=4)Mn.slerpFlat(o,0,a,u-c,a,u,h);return o}}class Oi extends ni{InterpolantFactoryMethodLinear(t){return new pu(this.times,this.values,this.getValueSize(),t)}}Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;class ns extends ni{constructor(t,n,i){super(t,n,i)}}ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=2300;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;class Fi extends ni{}Fi.prototype.ValueTypeName="vector";class wl{constructor(t="",n=-1,i=[],s=2500){if(this.name=t,this.tracks=i,this.duration=n,this.blendMode=s,this.uuid=Bn(),this.duration<0)this.resetDuration()}static parse(t){let n=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,c=i.length;a!==c;++a)n.push(m_(i[a]).scale(s));let o=new this(t.name,t.duration,n,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){let n=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:n,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,a=i.length;o!==a;++o)n.push(ni.toJSON(i[o]));return s}static CreateFromMorphTargetSequence(t,n,i,s){let o=n.length,a=[];for(let c=0;c<o;c++){let h=[],u=[];h.push((c+o-1)%o,c,(c+1)%o),u.push(0,1,0);let f=d_(h);if(h=yh(h,1,f),u=yh(u,1,f),!s&&h[0]===0)h.push(o),u.push(u[0]);a.push(new Li(".morphTargetInfluences["+n[c].name+"]",h,u).scale(1/i))}return new this(t,-1,a)}static findByName(t,n){let i=t;if(!Array.isArray(t)){let s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===n)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,n,i){let s={},o=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.name.match(o);if(f&&f.length>1){let p=f[1],m=s[p];if(!m)s[p]=m=[];m.push(u)}}let a=[];for(let c in s)a.push(this.CreateFromMorphTargetSequence(c,s[c],n,i));return a}static parseAnimation(t,n){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(p,m,d,x,v){if(d.length!==0){let b=[],_=[];if(hu(d,b,_,x),b.length!==0)v.push(new p(m,b,_))}},s=[],o=t.name||"default",a=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let p=0;p<u.length;p++){let m=u[p].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let d={},x;for(x=0;x<m.length;x++)if(m[x].morphTargets)for(let v=0;v<m[x].morphTargets.length;v++)d[m[x].morphTargets[v]]=-1;for(let v in d){let b=[],_=[];for(let y=0;y!==m[x].morphTargets.length;++y){let T=m[x];b.push(T.time),_.push(T.morphTarget===v?1:0)}s.push(new Li(".morphTargetInfluence["+v+"]",b,_))}h=d.length*a}else{let d=".bones["+n[p].name+"]";i(Fi,d+".position",m,"pos",s),i(Oi,d+".quaternion",m,"rot",s),i(Fi,d+".scale",m,"scl",s)}}if(s.length===0)return null;return new this(o,h,s,c)}resetDuration(){let t=this.tracks,n=0;for(let i=0,s=t.length;i!==s;++i){let o=this.tracks[i];n=Math.max(n,o.times[o.times.length-1])}return this.duration=n,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let n=0;n<this.tracks.length;n++)t=t&&this.tracks[n].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function p_(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Fi;case"color":return Tl;case"quaternion":return Oi;case"bool":case"boolean":return ts;case"string":return ns}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function m_(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let n=p_(t.type);if(t.times===void 0){let i=[],s=[];hu(t.keys,i,s,"value"),t.times=i,t.values=s}if(n.parse!==void 0)return n.parse(t);else return new n(t.name,t.times,t.values,t.interpolation)}var Pi={enabled:!1,files:{},add:function(t,n){if(this.enabled===!1)return;this.files[t]=n},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class mu{constructor(t,n,i){let s=this,o=!1,a=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(f){if(c++,o===!1){if(s.onStart!==void 0)s.onStart(f,a,c)}o=!0},this.itemEnd=function(f){if(a++,s.onProgress!==void 0)s.onProgress(f,a,c);if(a===c){if(o=!1,s.onLoad!==void 0)s.onLoad()}},this.itemError=function(f){if(s.onError!==void 0)s.onError(f)},this.resolveURL=function(f){if(h)return h(f);return f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);if(p!==-1)u.splice(p,2);return this},this.getHandler=function(f){for(let p=0,m=u.length;p<m;p+=2){let d=u[p],x=u[p+1];if(d.global)d.lastIndex=0;if(d.test(f))return x}return null}}}var g_=new mu;class Di{constructor(t){this.manager=t!==void 0?t:g_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,o){i.load(t,s,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={};class gu extends Error{constructor(t,n){super(t);this.response=n}}class Yo extends Di{constructor(t){super(t)}load(t,n,i,s){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=Pi.get(t);if(o!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(n)n(o);this.manager.itemEnd(t)},0),o;if(mi[t]!==void 0){mi[t].push({onLoad:n,onProgress:i,onError:s});return}mi[t]=[],mi[t].push({onLoad:n,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(a).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let f=mi[t],p=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),d=m?parseInt(m):0,x=d!==0,v=0,b=new ReadableStream({start(_){y();function y(){p.read().then(({done:T,value:g})=>{if(T)_.close();else{v+=g.byteLength;let E=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:d});for(let L=0,P=f.length;L<P;L++){let F=f[L];if(F.onProgress)F.onProgress(E)}_.enqueue(g),y()}},(T)=>{_.error(T)})}}});return new Response(b)}else throw new gu(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((f)=>new DOMParser().parseFromString(f,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let p=/charset="?([^;"\s]*)"?/i.exec(c),m=p&&p[1]?p[1].toLowerCase():void 0,d=new TextDecoder(m);return u.arrayBuffer().then((x)=>d.decode(x))}}}).then((u)=>{Pi.add(t,u);let f=mi[t];delete mi[t];for(let p=0,m=f.length;p<m;p++){let d=f[p];if(d.onLoad)d.onLoad(u)}}).catch((u)=>{let f=mi[t];if(f===void 0)throw this.manager.itemError(t),u;delete mi[t];for(let p=0,m=f.length;p<m;p++){let d=f[p];if(d.onError)d.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class _u extends Di{constructor(t){super(t)}load(t,n,i,s){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=this,a=Pi.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){if(n)n(a);o.manager.itemEnd(t)},0),a;let c=yr("img");function h(){if(f(),Pi.add(t,this),n)n(this);o.manager.itemEnd(t)}function u(p){if(f(),s)s(p);o.manager.itemError(t),o.manager.itemEnd(t)}function f(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return o.manager.itemStart(t),c.src=t,c}}class Al extends Di{constructor(t){super(t)}load(t,n,i,s){let o=new Qt,a=new _u(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){if(o.image=c,o.needsUpdate=!0,n!==void 0)n(o)},i,s),o}}class Lr extends Dt{constructor(t,n=1){super();this.isLight=!0,this.type="Light",this.color=new De(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);if(n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0)n.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)n.object.distance=this.distance;if(this.angle!==void 0)n.object.angle=this.angle;if(this.decay!==void 0)n.object.decay=this.decay;if(this.penumbra!==void 0)n.object.penumbra=this.penumbra;if(this.shadow!==void 0)n.object.shadow=this.shadow.toJSON();if(this.target!==void 0)n.object.target=this.target.uuid;return n}}class Rl extends Lr{constructor(t,n,i){super(t,i);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}var Ka=new xt,xh=new O,vh=new O;class qo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;xh.setFromMatrixPosition(t.matrixWorld),n.position.copy(xh),vh.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(vh),n.updateMatrixWorld(),Ka.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),i.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),i.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class yu extends qo{constructor(){super(new nn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let n=this.camera,i=Fs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||n.far;if(i!==n.fov||s!==n.aspect||o!==n.far)n.fov=i,n.aspect=s,n.far=o,n.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Cl extends Lr{constructor(t,n,i=0,s=Math.PI/3,o=0,a=2){super(t,n);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=i,this.angle=s,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Mh=new xt,cr=new O,$a=new O;class xu extends qo{constructor(){super(new nn(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,s=this.matrix,o=t.distance||i.far;if(o!==i.far)i.far=o,i.updateProjectionMatrix();cr.setFromMatrixPosition(t.matrixWorld),i.position.copy(cr),$a.copy(i.position),$a.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt($a),i.updateMatrixWorld(),s.makeTranslation(-cr.x,-cr.y,-cr.z),Mh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh)}}class is extends Lr{constructor(t,n,i=0,s=2){super(t,n);this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vu extends qo{constructor(){super(new Tr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Fr extends Lr{constructor(t,n){super(t,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ss{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let n="";for(let i=0,s=t.length;i<s;i++)n+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(n))}catch(i){return n}}static extractUrlBase(t){let n=t.lastIndexOf("/");if(n===-1)return"./";return t.slice(0,n+1)}static resolveURL(t,n){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(n)&&/^\//.test(t))n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return n+t}}class Pl extends Di{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,n,i,s){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let o=this,a=Pi.get(t);if(a!==void 0){if(o.manager.itemStart(t),a.then){a.then((u)=>{if(n)n(u);o.manager.itemEnd(t)}).catch((u)=>{if(s)s(u)});return}return setTimeout(function(){if(n)n(a);o.manager.itemEnd(t)},0),a}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(u){if(Pi.add(t,u),n)n(u);return o.manager.itemEnd(t),u}).catch(function(u){if(s)s(u);Pi.remove(t),o.manager.itemError(t),o.manager.itemEnd(t)});Pi.add(t,h),o.manager.itemStart(t)}}var Il="\\[\\]\\.:\\/",__=new RegExp("["+Il+"]","g"),Ll="[^"+Il+"]",y_="[^"+Il.replace("\\.","")+"]",x_=/((?:WC+[\/:])*)/.source.replace("WC",Ll),v_=/(WCOD+)?/.source.replace("WCOD",y_),M_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),S_=new RegExp("^"+x_+v_+M_+b_+"$"),E_=["material","materials","bones","map"];class Mu{constructor(t,n,i){let s=i||Ot.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];if(s!==void 0)s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}}class Ot{constructor(t,n,i){this.path=n,this.parsedPath=i||Ot.parseTrackName(n),this.node=Ot.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){if(!(t&&t.isAnimationObjectGroup))return new Ot(t,n,i);else return new Ot.Composite(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(__,"")}static parseTrackName(t){let n=S_.exec(t);if(n===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);if(E_.indexOf(o)!==-1)i.nodeName=i.nodeName.substring(0,s),i.objectName=o}if(i.propertyName===null||i.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===n||c.uuid===n)return c;let h=i(c.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,{objectName:i,propertyName:s,propertyIndex:o}=n;if(!t)t=Ot.findNode(this.rootNode,n.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[o]!==void 0)o=t.morphTargetDictionary[o]}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else if(a.fromArray!==void 0&&a.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))h=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=Mu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ay=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function Fl(t,n){if(n===Ih)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(n===Sr||n===Po){let i=t.getIndex();if(i===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),i=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let s=i.count-2,o=[];if(n===Sr)for(let c=1;c<=s;c++)o.push(i.getX(0)),o.push(i.getX(c)),o.push(i.getX(c+1));else for(let c=0;c<s;c++)if(c%2===0)o.push(i.getX(c)),o.push(i.getX(c+1)),o.push(i.getX(c+2));else o.push(i.getX(c+2)),o.push(i.getX(c+1)),o.push(i.getX(c));if(o.length/3!==s)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=t.clone();return a.setIndex(o),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),t}class Hl extends Di{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Cu(n)}),this.register(function(n){return new Pu(n)}),this.register(function(n){return new Hu(n)}),this.register(function(n){return new zu(n)}),this.register(function(n){return new Gu(n)}),this.register(function(n){return new Lu(n)}),this.register(function(n){return new Fu(n)}),this.register(function(n){return new Nu(n)}),this.register(function(n){return new Ou(n)}),this.register(function(n){return new Ru(n)}),this.register(function(n){return new Du(n)}),this.register(function(n){return new Iu(n)}),this.register(function(n){return new Bu(n)}),this.register(function(n){return new Uu(n)}),this.register(function(n){return new wu(n)}),this.register(function(n){return new ku(n)}),this.register(function(n){return new Wu(n)})}load(t,n,i,s){let o=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let u=ss.extractUrlBase(t);a=ss.resolveURL(u,this.path)}else a=ss.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(s)s(u);else console.error(u);o.manager.itemError(t),o.manager.itemEnd(t)},h=new Yo(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{o.parse(u,a,function(f){n(f),o.manager.itemEnd(t)},c)}catch(f){c(f)}},i,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,n,i,s){let o,a={},c={},h=new TextDecoder;if(typeof t==="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===Vu){try{a[At.KHR_BINARY_GLTF]=new Xu(t)}catch(p){if(s)s(p);return}o=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else o=JSON.parse(h.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){if(s)s(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Ju(o,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let p=this.pluginCallbacks[f](u);if(!p.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[p.name]=p,a[p.name]=!0}if(o.extensionsUsed)for(let f=0;f<o.extensionsUsed.length;++f){let p=o.extensionsUsed[f],m=o.extensionsRequired||[];switch(p){case At.KHR_MATERIALS_UNLIT:a[p]=new Au;break;case At.KHR_DRACO_MESH_COMPRESSION:a[p]=new Yu(o,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[p]=new qu;break;case At.KHR_MESH_QUANTIZATION:a[p]=new Ku;break;default:if(m.indexOf(p)>=0&&c[p]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}u.setExtensions(a),u.setPlugins(c),u.parse(i,s)}parseAsync(t,n){let i=this;return new Promise(function(s,o){i.parse(t,n,s,o)})}}function w_(){let t={};return{get:function(n){return t[n]},add:function(n,i){t[n]=i},remove:function(n){delete t[n]},removeAll:function(){t={}}}}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class wu{constructor(t){this.parser=t,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,n=this.parser.json.nodes||[];for(let i=0,s=n.length;i<s;i++){let o=n[i];if(o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){let n=this.parser,i="light:"+t,s=n.cache.get(i);if(s)return s;let o=n.json,h=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t],u,f=new De(16777215);if(h.color!==void 0)f.setRGB(h.color[0],h.color[1],h.color[2],oi);let p=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new Fr(f),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new is(f),u.distance=p;break;case"spot":u=new Cl(f),u.distance=p,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,_i(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=n.createUniqueName(h.name||"light_"+t),s=Promise.resolve(u),n.cache.add(i,s),s}getDependency(t,n){if(t!=="light")return;return this._loadLight(n)}createNodeAttachment(t){let n=this,i=this.parser,o=i.json.nodes[t],c=(o.extensions&&o.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return i._getNodeRef(n.cache,c,h)})}}class Au{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(t,n,i){let s=[];t.color=new De(1,1,1),t.opacity=1;let o=n.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let a=o.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],oi),t.opacity=a[3]}if(o.baseColorTexture!==void 0)s.push(i.assignTexture(t,"map",o.baseColorTexture,En))}return Promise.all(s)}}class Ru{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name].emissiveStrength;if(o!==void 0)n.emissiveIntensity=o;return Promise.resolve()}}class Cu{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0)n.clearcoat=a.clearcoatFactor;if(a.clearcoatTexture!==void 0)o.push(i.assignTexture(n,"clearcoatMap",a.clearcoatTexture));if(a.clearcoatRoughnessFactor!==void 0)n.clearcoatRoughness=a.clearcoatRoughnessFactor;if(a.clearcoatRoughnessTexture!==void 0)o.push(i.assignTexture(n,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture));if(a.clearcoatNormalTexture!==void 0){if(o.push(i.assignTexture(n,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0){let c=a.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new be(c,c)}}return Promise.all(o)}}class Pu{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return n.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class Iu{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(a.iridescenceFactor!==void 0)n.iridescence=a.iridescenceFactor;if(a.iridescenceTexture!==void 0)o.push(i.assignTexture(n,"iridescenceMap",a.iridescenceTexture));if(a.iridescenceIor!==void 0)n.iridescenceIOR=a.iridescenceIor;if(n.iridescenceThicknessRange===void 0)n.iridescenceThicknessRange=[100,400];if(a.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum;if(a.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum;if(a.iridescenceThicknessTexture!==void 0)o.push(i.assignTexture(n,"iridescenceThicknessMap",a.iridescenceThicknessTexture));return Promise.all(o)}}class Lu{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[];n.sheenColor=new De(0,0,0),n.sheenRoughness=0,n.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let c=a.sheenColorFactor;n.sheenColor.setRGB(c[0],c[1],c[2],oi)}if(a.sheenRoughnessFactor!==void 0)n.sheenRoughness=a.sheenRoughnessFactor;if(a.sheenColorTexture!==void 0)o.push(i.assignTexture(n,"sheenColorMap",a.sheenColorTexture,En));if(a.sheenRoughnessTexture!==void 0)o.push(i.assignTexture(n,"sheenRoughnessMap",a.sheenRoughnessTexture));return Promise.all(o)}}class Fu{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(a.transmissionFactor!==void 0)n.transmission=a.transmissionFactor;if(a.transmissionTexture!==void 0)o.push(i.assignTexture(n,"transmissionMap",a.transmissionTexture));return Promise.all(o)}}class Nu{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(n.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0)o.push(i.assignTexture(n,"thicknessMap",a.thicknessTexture));n.attenuationDistance=a.attenuationDistance||1/0;let c=a.attenuationColor||[1,1,1];return n.attenuationColor=new De().setRGB(c[0],c[1],c[2],oi),Promise.all(o)}}class Ou{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_IOR}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return n.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class Du{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(n.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0)o.push(i.assignTexture(n,"specularIntensityMap",a.specularTexture));let c=a.specularColorFactor||[1,1,1];if(n.specularColor=new De().setRGB(c[0],c[1],c[2],oi),a.specularColorTexture!==void 0)o.push(i.assignTexture(n,"specularColorMap",a.specularColorTexture,En));return Promise.all(o)}}class Uu{constructor(t){this.parser=t,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(n.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0)o.push(i.assignTexture(n,"bumpMap",a.bumpTexture));return Promise.all(o)}}class Bu{constructor(t){this.parser=t,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return null;return wn}extendMaterialParams(t,n){let i=this.parser,s=i.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],a=s.extensions[this.name];if(a.anisotropyStrength!==void 0)n.anisotropy=a.anisotropyStrength;if(a.anisotropyRotation!==void 0)n.anisotropyRotation=a.anisotropyRotation;if(a.anisotropyTexture!==void 0)o.push(i.assignTexture(n,"anisotropyMap",a.anisotropyTexture));return Promise.all(o)}}class Hu{constructor(t){this.parser=t,this.name=At.KHR_TEXTURE_BASISU}loadTexture(t){let n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let o=s.extensions[this.name],a=n.options.ktx2Loader;if(!a)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return n.loadTextureImage(t,o.source,a)}}class zu{constructor(t){this.parser=t,this.name=At.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let n=this.name,i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[n])return null;let a=o.extensions[n],c=s.images[a.source],h=i.textureLoader;if(c.uri){let u=i.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return i.loadTextureImage(t,a.source,h);if(s.extensionsRequired&&s.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class Gu{constructor(t){this.parser=t,this.name=At.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let n=this.name,i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[n])return null;let a=o.extensions[n],c=s.images[a.source],h=i.textureLoader;if(c.uri){let u=i.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return i.loadTextureImage(t,a.source,h);if(s.extensionsRequired&&s.extensionsRequired.indexOf(n)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let n=new Image;n.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",n.onload=n.onerror=function(){t(n.height===1)}});return this.isSupported}}class ku{constructor(t){this.name=At.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let n=this.parser.json,i=n.bufferViews[t];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return o.then(function(c){let h=s.byteOffset||0,u=s.byteLength||0,{count:f,byteStride:p}=s,m=new Uint8Array(c,h,u);if(a.decodeGltfBufferAsync)return a.decodeGltfBufferAsync(f,p,m,s.mode,s.filter).then(function(d){return d.buffer});else return a.ready.then(function(){let d=new ArrayBuffer(f*p);return a.decodeGltfBuffer(new Uint8Array(d),f,p,m,s.mode,s.filter),d})})}else return null}}class Wu{constructor(t){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let n=this.parser.json,i=n.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=n.meshes[i.mesh];for(let u of s.primitives)if(u.mode!==Gn.TRIANGLES&&u.mode!==Gn.TRIANGLE_STRIP&&u.mode!==Gn.TRIANGLE_FAN&&u.mode!==void 0)return null;let a=i.extensions[this.name].attributes,c=[],h={};for(let u in a)c.push(this.parser.getDependency("accessor",a[u]).then((f)=>(h[u]=f,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let f=u.pop(),p=f.isGroup?f.children:[f],m=u[0].count,d=[];for(let x of p){let v=new xt,b=new O,_=new Mn,y=new O(1,1,1),T=new mn(x.geometry,x.material,m);for(let g=0;g<m;g++){if(h.TRANSLATION)b.fromBufferAttribute(h.TRANSLATION,g);if(h.ROTATION)_.fromBufferAttribute(h.ROTATION,g);if(h.SCALE)y.fromBufferAttribute(h.SCALE,g);T.setMatrixAt(g,v.compose(b,_,y))}for(let g in h)if(g==="_COLOR_0"){let E=h[g];T.instanceColor=new Os(E.array,E.itemSize,E.normalized)}else if(g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE")x.geometry.setAttribute(g,h[g]);Dt.prototype.copy.call(T,x),this.parser.assignFinalMaterial(T),d.push(T)}if(f.isGroup)return f.clear(),f.add(...d),f;return d[0]})}}var Vu="glTF",Nr=12,bu={JSON:1313821514,BIN:5130562};class Xu{constructor(t){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let n=new DataView(t,0,Nr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==Vu)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Nr,o=new DataView(t,Nr),a=0;while(a<s){let c=o.getUint32(a,!0);a+=4;let h=o.getUint32(a,!0);if(a+=4,h===bu.JSON){let u=new Uint8Array(t,Nr+a,c);this.content=i.decode(u)}else if(h===bu.BIN){let u=Nr+a;this.body=t.slice(u,u+c)}a+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Yu{constructor(t,n){if(!n)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){let i=this.json,s=this.dracoLoader,o=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,c={},h={},u={};for(let f in a){let p=Ul[f]||f.toLowerCase();c[p]=a[f]}for(let f in t.attributes){let p=Ul[f]||f.toLowerCase();if(a[f]!==void 0){let m=i.accessors[t.attributes[f]],d=zs[m.componentType];u[p]=d.name,h[p]=m.normalized===!0}}return n.getDependency("bufferView",o).then(function(f){return new Promise(function(p,m){s.decodeDracoFile(f,function(d){for(let x in d.attributes){let v=d.attributes[x],b=h[x];if(b!==void 0)v.normalized=b}p(d)},c,u,oi,m)})})}}class qu{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){if((n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return t;if(t=t.clone(),n.texCoord!==void 0)t.channel=n.texCoord;if(n.offset!==void 0)t.offset.fromArray(n.offset);if(n.rotation!==void 0)t.rotation=n.rotation;if(n.scale!==void 0)t.repeat.fromArray(n.scale);return t.needsUpdate=!0,t}}class Ku{constructor(){this.name=At.KHR_MESH_QUANTIZATION}}class zl extends es{constructor(t,n,i,s){super(t,n,i,s)}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s*3+s;for(let a=0;a!==s;a++)n[a]=i[o+a];return n}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,f=s-n,p=(i-n)/f,m=p*p,d=m*p,x=t*u,v=x-u,b=-2*d+3*m,_=d-m,y=1-b,T=_-m+p;for(let g=0;g!==c;g++){let E=a[v+g+c],L=a[v+g+h]*f,P=a[x+g+c],F=a[x+g]*f;o[g]=y*E+T*L+b*P+_*F}return o}}var A_=new Mn;class $u extends zl{interpolate_(t,n,i,s){let o=super.interpolate_(t,n,i,s);return A_.fromArray(o).normalize().toArray(o),o}}var Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Su={9728:el,9729:Co,9984:Ah,9985:Ch,9986:Rh,9987:tl},Eu={33071:Th,33648:wh,10497:Ds},Nl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ul={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},R_={CUBICSPLINE:void 0,LINEAR:nl,STEP:Ph},Ol={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function C_(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new Re({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sh});return t.DefaultMaterial}function rs(t,n,i){for(let s in i.extensions)if(t[s]===void 0)n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[s]=i.extensions[s]}function _i(t,n){if(n.extras!==void 0)if(typeof n.extras==="object")Object.assign(t.userData,n.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras)}function P_(t,n,i){let s=!1,o=!1,a=!1;for(let f=0,p=n.length;f<p;f++){let m=n[f];if(m.POSITION!==void 0)s=!0;if(m.NORMAL!==void 0)o=!0;if(m.COLOR_0!==void 0)a=!0;if(s&&o&&a)break}if(!s&&!o&&!a)return Promise.resolve(t);let c=[],h=[],u=[];for(let f=0,p=n.length;f<p;f++){let m=n[f];if(s){let d=m.POSITION!==void 0?i.getDependency("accessor",m.POSITION):t.attributes.position;c.push(d)}if(o){let d=m.NORMAL!==void 0?i.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(d)}if(a){let d=m.COLOR_0!==void 0?i.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(d)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(f){let p=f[0],m=f[1],d=f[2];if(s)t.morphAttributes.position=p;if(o)t.morphAttributes.normal=m;if(a)t.morphAttributes.color=d;return t.morphTargetsRelative=!0,t})}function I_(t,n){if(t.updateMorphTargets(),n.weights!==void 0)for(let i=0,s=n.weights.length;i<s;i++)t.morphTargetInfluences[i]=n.weights[i];if(n.extras&&Array.isArray(n.extras.targetNames)){let i=n.extras.targetNames;if(t.morphTargetInfluences.length===i.length){t.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++)t.morphTargetDictionary[i[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L_(t){let n,i=t.extensions&&t.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(i)n="draco:"+i.bufferView+":"+i.indices+":"+Dl(i.attributes);else n=t.indices+":"+Dl(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let s=0,o=t.targets.length;s<o;s++)n+=":"+Dl(t.targets[s]);return n}function Dl(t){let n="",i=Object.keys(t).sort();for(let s=0,o=i.length;s<o;s++)n+=i[s]+":"+t[i[s]]+";";return n}function Bl(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F_(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var N_=new xt;class Ju{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new w_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,o=!1,a=-1;if(typeof navigator<"u"){let c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);s=i&&h?parseInt(h[1],10):-1,o=c.indexOf("Firefox")>-1,a=o?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||i&&s<17||o&&a<98)this.textureLoader=new Al(this.options.manager);else this.textureLoader=new Pl(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){let i=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let c={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return rs(o,c,s),_i(c,s),Promise.all(i._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(n)}_markDefs(){let t=this.json.nodes||[],n=this.json.skins||[],i=this.json.meshes||[];for(let s=0,o=n.length;s<o;s++){let a=n[s].joints;for(let c=0,h=a.length;c<h;c++)t[a[c]].isBone=!0}for(let s=0,o=t.length;s<o;s++){let a=t[s];if(a.mesh!==void 0){if(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0)i[a.mesh].isSkinnedMesh=!0}if(a.camera!==void 0)this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,n){if(n===void 0)return;if(t.refs[n]===void 0)t.refs[n]=t.uses[n]=0;t.refs[n]++}_getNodeRef(t,n,i){if(t.refs[n]<=1)return i;let s=i.clone(),o=(a,c)=>{let h=this.associations.get(a);if(h!=null)this.associations.set(c,h);for(let[u,f]of a.children.entries())o(f,c.children[u])};return o(i,s),s.name+="_instance_"+t.uses[n]++,s}_invokeOne(t){let n=Object.values(this.plugins);n.push(this);for(let i=0;i<n.length;i++){let s=t(n[i]);if(s)return s}return null}_invokeAll(t){let n=Object.values(this.plugins);n.unshift(this);let i=[];for(let s=0;s<n.length;s++){let o=t(n[s]);if(o)i.push(o)}return i}getDependency(t,n){let i=t+":"+n,s=this.cache.get(i);if(!s){switch(t){case"scene":s=this.loadScene(n);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(n)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(n)});break;case"accessor":s=this.loadAccessor(n);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(n)});break;case"buffer":s=this.loadBuffer(n);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(n)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(n)});break;case"skin":s=this.loadSkin(n);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(n)});break;case"camera":s=this.loadCamera(n);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,n)}),!s)throw Error("Unknown type: "+t);break}this.cache.add(i,s)}return s}getDependencies(t){let n=this.cache.get(t);if(!n){let i=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(s.map(function(o,a){return i.getDependency(t,a)})),this.cache.add(t,n)}return n}loadBuffer(t){let n=this.json.buffers[t],i=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(o,a){i.load(ss.resolveURL(n.uri,s.path),o,void 0,function(){a(Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){let n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(i){let s=n.byteLength||0,o=n.byteOffset||0;return i.slice(o,o+s)})}loadAccessor(t){let n=this,i=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=Nl[s.type],c=zs[s.componentType],h=s.normalized===!0,u=new c(s.count*a);return Promise.resolve(new kt(u,a,h))}let o=[];if(s.bufferView!==void 0)o.push(this.getDependency("bufferView",s.bufferView));else o.push(null);if(s.sparse!==void 0)o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView));return Promise.all(o).then(function(a){let c=a[0],h=Nl[s.type],u=zs[s.componentType],f=u.BYTES_PER_ELEMENT,p=f*h,m=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,b;if(d&&d!==p){let _=Math.floor(m/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+_+":"+s.count,T=n.cache.get(y);if(!T)v=new u(c,_*d,s.count*d/f),T=new Ar(v,d/f),n.cache.add(y,T);b=new $i(T,h,m%d/f,x)}else{if(c===null)v=new u(s.count*h);else v=new u(c,m,s.count*h);b=new kt(v,h,x)}if(s.sparse!==void 0){let _=Nl.SCALAR,y=zs[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,E=new y(a[1],T,s.sparse.count*_),L=new u(a[2],g,s.sparse.count*h);if(c!==null)b=new kt(b.array.slice(),b.itemSize,b.normalized);b.normalized=!1;for(let P=0,F=E.length;P<F;P++){let X=E[P];if(b.setX(X,L[P*h]),h>=2)b.setY(X,L[P*h+1]);if(h>=3)b.setZ(X,L[P*h+2]);if(h>=4)b.setW(X,L[P*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=x}return b})}loadTexture(t){let n=this.json,i=this.options,o=n.textures[t].source,a=n.images[o],c=this.textureLoader;if(a.uri){let h=i.manager.getHandler(a.uri);if(h!==null)c=h}return this.loadTextureImage(t,o,c)}loadTextureImage(t,n,i){let s=this,o=this.json,a=o.textures[t],c=o.images[n],h=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(n,i).then(function(f){if(f.flipY=!1,f.name=a.name||c.name||"",f.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)f.name=c.uri;let m=(o.samplers||{})[a.sampler]||{};return f.magFilter=Su[m.magFilter]||Co,f.minFilter=Su[m.minFilter]||tl,f.wrapS=Eu[m.wrapS]||Ds,f.wrapT=Eu[m.wrapT]||Ds,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==el&&f.minFilter!==Co,s.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,n){let i=this,s=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((p)=>p.clone());let a=s.images[t],c=self.URL||self.webkitURL,h=a.uri||"",u=!1;if(a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(p){u=!0;let m=new Blob([p],{type:a.mimeType});return h=c.createObjectURL(m),h});else if(a.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(h).then(function(p){return new Promise(function(m,d){let x=m;if(n.isImageBitmapLoader===!0)x=function(v){let b=new Qt(v);b.needsUpdate=!0,m(b)};n.load(ss.resolveURL(p,o.path),x,void 0,d)})}).then(function(p){if(u===!0)c.revokeObjectURL(h);return _i(p,a),p.userData.mimeType=a.mimeType||F_(a.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),p});return this.sourceCache[t]=f,f}assignTexture(t,n,i,s){let o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0)a=a.clone(),a.channel=i.texCoord;if(o.extensions[At.KHR_TEXTURE_TRANSFORM]){let c=i.extensions!==void 0?i.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=o.associations.get(a);a=o.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),o.associations.set(a,h)}}if(s!==void 0)a.colorSpace=s;return t[n]=a,a})}assignFinalMaterial(t){let{geometry:n,material:i}=t,s=n.attributes.tangent===void 0,o=n.attributes.color!==void 0,a=n.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+i.uuid,h=this.cache.get(c);if(!h)h=new ji,Fn.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,h.sizeAttenuation=!1,this.cache.add(c,h);i=h}else if(t.isLine){let c="LineBasicMaterial:"+i.uuid,h=this.cache.get(c);if(!h)h=new Do,Fn.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,this.cache.add(c,h);i=h}if(s||o||a){let c="ClonedMaterial:"+i.uuid+":";if(s)c+="derivative-tangents:";if(o)c+="vertex-colors:";if(a)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=i.clone(),o)h.vertexColors=!0;if(a)h.flatShading=!0;if(s){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(i))}i=h}t.material=i}getMaterialType(){return Re}loadMaterial(t){let n=this,i=this.json,s=this.extensions,o=i.materials[t],a,c={},h=o.extensions||{},u=[];if(h[At.KHR_MATERIALS_UNLIT]){let p=s[At.KHR_MATERIALS_UNLIT];a=p.getMaterialType(),u.push(p.extendParams(c,o,n))}else{let p=o.pbrMetallicRoughness||{};if(c.color=new De(1,1,1),c.opacity=1,Array.isArray(p.baseColorFactor)){let m=p.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],oi),c.opacity=m[3]}if(p.baseColorTexture!==void 0)u.push(n.assignTexture(c,"map",p.baseColorTexture,En));if(c.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,c.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0)u.push(n.assignTexture(c,"metalnessMap",p.metallicRoughnessTexture)),u.push(n.assignTexture(c,"roughnessMap",p.metallicRoughnessTexture));a=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(o.doubleSided===!0)c.side=ei;let f=o.alphaMode||Ol.OPAQUE;if(f===Ol.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,f===Ol.MASK)c.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:0.5;if(o.normalTexture!==void 0&&a!==pn){if(u.push(n.assignTexture(c,"normalMap",o.normalTexture)),c.normalScale=new be(1,1),o.normalTexture.scale!==void 0){let p=o.normalTexture.scale;c.normalScale.set(p,p)}}if(o.occlusionTexture!==void 0&&a!==pn){if(u.push(n.assignTexture(c,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0)c.aoMapIntensity=o.occlusionTexture.strength}if(o.emissiveFactor!==void 0&&a!==pn){let p=o.emissiveFactor;c.emissive=new De().setRGB(p[0],p[1],p[2],oi)}if(o.emissiveTexture!==void 0&&a!==pn)u.push(n.assignTexture(c,"emissiveMap",o.emissiveTexture,En));return Promise.all(u).then(function(){let p=new a(c);if(o.name)p.name=o.name;if(_i(p,o),n.associations.set(p,{materials:t}),o.extensions)rs(s,p,o);return p})}createUniqueName(t){let n=Ot.sanitizeNodeName(t||"");if(n in this.nodeNamesUsed)return n+"_"+ ++this.nodeNamesUsed[n];else return this.nodeNamesUsed[n]=0,n}loadGeometries(t){let n=this,i=this.extensions,s=this.primitiveCache;function o(c){return i[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,n).then(function(h){return Tu(h,c,n)})}let a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],f=L_(u),p=s[f];if(p)a.push(p.promise);else{let m;if(u.extensions&&u.extensions[At.KHR_DRACO_MESH_COMPRESSION])m=o(u);else m=Tu(new Gt,u,n);s[f]={primitive:u,promise:m},a.push(m)}}return Promise.all(a)}loadMesh(t){let n=this,i=this.json,s=this.extensions,o=i.meshes[t],a=o.primitives,c=[];for(let h=0,u=a.length;h<u;h++){let f=a[h].material===void 0?C_(this.cache):this.getDependency("material",a[h].material);c.push(f)}return c.push(n.loadGeometries(a)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),f=h[h.length-1],p=[];for(let d=0,x=f.length;d<x;d++){let v=f[d],b=a[d],_,y=u[d];if(b.mode===Gn.TRIANGLES||b.mode===Gn.TRIANGLE_STRIP||b.mode===Gn.TRIANGLE_FAN||b.mode===void 0){if(_=o.isSkinnedMesh===!0?new pl(v,y):new se(v,y),_.isSkinnedMesh===!0)_.normalizeSkinWeights();if(b.mode===Gn.TRIANGLE_STRIP)_.geometry=Fl(_.geometry,Po);else if(b.mode===Gn.TRIANGLE_FAN)_.geometry=Fl(_.geometry,Sr)}else if(b.mode===Gn.LINES)_=new gl(v,y);else if(b.mode===Gn.LINE_STRIP)_=new Cr(v,y);else if(b.mode===Gn.LINE_LOOP)_=new _l(v,y);else if(b.mode===Gn.POINTS)_=new Qi(v,y);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);if(Object.keys(_.geometry.morphAttributes).length>0)I_(_,o);if(_.name=n.createUniqueName(o.name||"mesh_"+t),_i(_,o),b.extensions)rs(s,_,b);n.assignFinalMaterial(_),p.push(_)}for(let d=0,x=p.length;d<x;d++)n.associations.set(p[d],{meshes:t,primitives:d});if(p.length===1){if(o.extensions)rs(s,p[0],o);return p[0]}let m=new Xt;if(o.extensions)rs(s,m,o);n.associations.set(m,{meshes:t});for(let d=0,x=p.length;d<x;d++)m.add(p[d]);return m})}loadCamera(t){let n,i=this.json.cameras[t],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(i.type==="perspective")n=new nn(Lh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2000000);else if(i.type==="orthographic")n=new Tr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar);if(i.name)n.name=this.createUniqueName(i.name);return _i(n,i),Promise.resolve(n)}loadSkin(t){let n=this.json.skins[t],i=[];for(let s=0,o=n.joints.length;s<o;s++)i.push(this._loadNodeShallow(n.joints[s]));if(n.inverseBindMatrices!==void 0)i.push(this.getDependency("accessor",n.inverseBindMatrices));else i.push(null);return Promise.all(i).then(function(s){let o=s.pop(),a=s,c=[],h=[];for(let u=0,f=a.length;u<f;u++){let p=a[u];if(p){c.push(p);let m=new xt;if(o!==null)m.fromArray(o.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[u])}return new Oo(c,h)})}loadAnimation(t){let n=this.json,i=this,s=n.animations[t],o=s.name?s.name:"animation_"+t,a=[],c=[],h=[],u=[],f=[];for(let p=0,m=s.channels.length;p<m;p++){let d=s.channels[p],x=s.samplers[d.sampler],v=d.target,b=v.node,_=s.parameters!==void 0?s.parameters[x.input]:x.input,y=s.parameters!==void 0?s.parameters[x.output]:x.output;if(v.node===void 0)continue;a.push(this.getDependency("node",b)),c.push(this.getDependency("accessor",_)),h.push(this.getDependency("accessor",y)),u.push(x),f.push(v)}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(f)]).then(function(p){let m=p[0],d=p[1],x=p[2],v=p[3],b=p[4],_=[];for(let y=0,T=m.length;y<T;y++){let g=m[y],E=d[y],L=x[y],P=v[y],F=b[y];if(g===void 0)continue;if(g.updateMatrix)g.updateMatrix();let X=i._createAnimationTracks(g,E,L,P,F);if(X)for(let R=0;R<X.length;R++)_.push(X[R])}return new wl(o,void 0,_)})}createNodeMesh(t){let n=this.json,i=this,s=n.nodes[t];if(s.mesh===void 0)return null;return i.getDependency("mesh",s.mesh).then(function(o){let a=i._getNodeRef(i.meshCache,s.mesh,o);if(s.weights!==void 0)a.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=s.weights.length;h<u;h++)c.morphTargetInfluences[h]=s.weights[h]});return a})}loadNode(t){let n=this.json,i=this,s=n.nodes[t],o=i._loadNodeShallow(t),a=[],c=s.children||[];for(let u=0,f=c.length;u<f;u++)a.push(i.getDependency("node",c[u]));let h=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([o,Promise.all(a),h]).then(function(u){let f=u[0],p=u[1],m=u[2];if(m!==null)f.traverse(function(d){if(!d.isSkinnedMesh)return;d.bind(m,N_)});for(let d=0,x=p.length;d<x;d++)f.add(p[d]);return f})}_loadNodeShallow(t){let n=this.json,i=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let o=n.nodes[t],a=o.name?s.createUniqueName(o.name):"",c=[],h=s._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(o.camera!==void 0)c.push(s.getDependency("camera",o.camera).then(function(u){return s._getNodeRef(s.cameraCache,o.camera,u)}));return s._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let f;if(o.isBone===!0)f=new No;else if(u.length>1)f=new Xt;else if(u.length===1)f=u[0];else f=new Dt;if(f!==u[0])for(let p=0,m=u.length;p<m;p++)f.add(u[p]);if(o.name)f.userData.name=o.name,f.name=a;if(_i(f,o),o.extensions)rs(i,f,o);if(o.matrix!==void 0){let p=new xt;p.fromArray(o.matrix),f.applyMatrix4(p)}else{if(o.translation!==void 0)f.position.fromArray(o.translation);if(o.rotation!==void 0)f.quaternion.fromArray(o.rotation);if(o.scale!==void 0)f.scale.fromArray(o.scale)}if(!s.associations.has(f))s.associations.set(f,{});return s.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let n=this.extensions,i=this.json.scenes[t],s=this,o=new Xt;if(i.name)o.name=s.createUniqueName(i.name);if(_i(o,i),i.extensions)rs(n,o,i);let a=i.nodes||[],c=[];for(let h=0,u=a.length;h<u;h++)c.push(s.getDependency("node",a[h]));return Promise.all(c).then(function(h){for(let f=0,p=h.length;f<p;f++)o.add(h[f]);let u=(f)=>{let p=new Map;for(let[m,d]of s.associations)if(m instanceof Fn||m instanceof Qt)p.set(m,d);return f.traverse((m)=>{let d=s.associations.get(m);if(d!=null)p.set(m,d)}),p};return s.associations=u(o),o})}_createAnimationTracks(t,n,i,s,o){let a=[],c=t.name?t.name:t.uuid,h=[];if(Ui[o.path]===Ui.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(Ui[o.path]){case Ui.weights:u=Li;break;case Ui.rotation:u=Oi;break;case Ui.position:case Ui.scale:u=Fi;break;default:switch(i.itemSize){case 1:u=Li;break;case 2:case 3:default:u=Fi;break}break}let f=s.interpolation!==void 0?R_[s.interpolation]:nl,p=this._getArrayFromAccessor(i);for(let m=0,d=h.length;m<d;m++){let x=new u(h[m]+"."+Ui[o.path],n.array,p,f);if(s.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);a.push(x)}return a}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){let i=Bl(n.constructor),s=new Float32Array(n.length);for(let o=0,a=n.length;o<a;o++)s[o]=n[o]*i;n=s}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){return new(this instanceof Oi?$u:zl)(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function O_(t,n,i){let s=n.attributes,o=new Tn;if(s.POSITION!==void 0){let h=i.json.accessors[s.POSITION],{min:u,max:f}=h;if(u!==void 0&&f!==void 0){if(o.set(new O(u[0],u[1],u[2]),new O(f[0],f[1],f[2])),h.normalized){let p=Bl(zs[h.componentType]);o.min.multiplyScalar(p),o.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=n.targets;if(a!==void 0){let h=new O,u=new O;for(let f=0,p=a.length;f<p;f++){let m=a[f];if(m.POSITION!==void 0){let d=i.json.accessors[m.POSITION],{min:x,max:v}=d;if(x!==void 0&&v!==void 0){if(u.setX(Math.max(Math.abs(x[0]),Math.abs(v[0]))),u.setY(Math.max(Math.abs(x[1]),Math.abs(v[1]))),u.setZ(Math.max(Math.abs(x[2]),Math.abs(v[2]))),d.normalized){let b=Bl(zs[d.componentType]);u.multiplyScalar(b)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(h)}t.boundingBox=o;let c=new zn;o.getCenter(c.center),c.radius=o.min.distanceTo(o.max)/2,t.boundingSphere=c}function Tu(t,n,i){let s=n.attributes,o=[];function a(c,h){return i.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in s){let h=Ul[c]||c.toLowerCase();if(h in t.attributes)continue;o.push(a(s[c],h))}if(n.indices!==void 0&&!t.index){let c=i.getDependency("accessor",n.indices).then(function(h){t.setIndex(h)});o.push(c)}if(Rt.workingColorSpace!==oi&&"COLOR_0"in s)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`);return _i(t,n),O_(t,n,i),Promise.all(o).then(function(){return n.targets!==void 0?P_(t,n.targets,i):t})}class Gl extends wr{constructor(){super();let t=new Ye;t.deleteAttribute("uv");let n=new Re({side:Ro}),i=new Re,s=new is(16777215,900,28,2);s.position.set(0.418,16.199,0.3),this.add(s);let o=new se(t,n);o.position.set(-0.757,13.219,0.717),o.scale.set(31.713,28.305,28.591),this.add(o);let a=new se(t,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-0.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let c=new se(t,i);c.position.set(-5.607,-0.754,-0.758),c.rotation.set(0,0.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new se(t,i);h.position.set(6.167,0.857,7.803),h.rotation.set(0,0.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new se(t,i);u.position.set(-2.017,0.018,6.124),u.rotation.set(0,0.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new se(t,i);f.position.set(2.291,-0.756,-2.621),f.rotation.set(0,-0.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let p=new se(t,i);p.position.set(-2.193,-0.369,-5.547),p.rotation.set(0,0.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let m=new se(t,Gs(50));m.position.set(-16.116,14.37,8.208),m.scale.set(0.1,2.428,2.739),this.add(m);let d=new se(t,Gs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(0.1,2.425,2.751),this.add(d);let x=new se(t,Gs(17));x.position.set(14.904,12.198,-1.832),x.scale.set(0.15,4.265,6.331),this.add(x);let v=new se(t,Gs(43));v.position.set(-0.462,8.89,14.52),v.scale.set(4.38,5.441,0.088),this.add(v);let b=new se(t,Gs(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,0.1),this.add(b);let _=new se(t,Gs(100));_.position.set(0,20,0),_.scale.set(1,0.1,1),this.add(_)}dispose(){let t=new Set;this.traverse((n)=>{if(n.isMesh)t.add(n.geometry),t.add(n.material)});for(let n of t)n.dispose()}}function Gs(t){let n=new pn;return n.color.setScalar(t),n}var Zu="./cone-nkg3wyn5.glb";var ju="./tyre-ew7dp6ps.glb";var Qu="./tree-pine-wa3pra95.glb";var ef="./tree-oak-xbv3vqn3.glb";var tf="./tree-default-1vzz41mn.glb";var nf="./bush-afs7wg3t.glb";var sf="./rock-cpebq1wq.glb";var rf="./barrier-red-sagyc5bd.glb";var of="./barrier-white-z7a6s81z.glb";var af="./fence-d380zts6.glb";var lf="./light-post-124gww23.glb";var q_=(t)=>new URL(t,import.meta.url).href,cf={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6"},K_=new Set;function An(t,n,i,s){let a=[],c=[];t.forEach((p)=>{let m=(p.y0+p.y1)/2,d=Math.max(0.01,(p.y1-p.y0)/2);for(let x=0;x<14;x++){let v=x/14*Math.PI*2,b=Math.cos(v),_=Math.sin(v),y=Math.sign(b)*Math.pow(Math.abs(b),0.72)*p.w,T=m+Math.sign(_)*Math.pow(Math.abs(_),0.8)*d;a.push(p.x,T,y)}});for(let p=0;p<t.length-1;p++)for(let m=0;m<14;m++){let d=(m+1)%14,x=p*14+m,v=p*14+d,b=(p+1)*14+m,_=(p+1)*14+d;c.push(x,b,v,v,b,_)}let h=(p,m)=>{let d=a.length/3;a.push(p.x,(p.y0+p.y1)/2,0);let x=t.indexOf(p)*14;for(let v=0;v<14;v++){let b=(v+1)%14;if(m)c.push(d,x+b,x+v);else c.push(d,x+v,x+b)}};h(t[0],!0),h(t[t.length-1],!1);let u=new Gt;u.setAttribute("position",new wt(a,3)),u.setIndex(c),u.computeVertexNormals();let f=new se(u,n);return f.castShadow=!s,i.add(f),f}var hf=["1950s","1960s","1970s","1980s","1990s","2000s","2014","2022","2026"],ci={frontX:1.78,rearX:-1.72,halfW:0.95,tyreRF:0.35,tyreRR:0.36,tyreWF:0.42,tyreWR:0.5,noseTip:2.78,tailX:-2.82,helmetX:0.02,helmetY:0.94,bodyHalf:0.37,style:"active26",halo:!0,airbox:"modern",sidepod:"sculpted",fw:"active",fwW:1.9,rw:"active",rwW:1.02,rwY:0.98,floor:"ground",tyre:"slick",rim:"cover",fin:!0,barge:!1,beam:!0,drs:!0,exhaust:"modern",mirrors:"modern",openFace:!1,windscreen:!1,rollbar:!1,gills:!0,chimneys:!1},$_={"2026":{...ci},"2022":{...ci,style:"ground22",frontX:1.8,rearX:-1.8,halfW:1,tyreRF:0.36,tyreRR:0.37,tyreWF:0.46,tyreWR:0.55,noseTip:2.82,tailX:-2.9,fw:"modern",fwW:2,rw:"curved",rwW:1.08},"2014":{...ci,style:"hybrid14",halo:!1,frontX:1.75,rearX:-1.55,halfW:0.9,tyreRF:0.33,tyreRR:0.33,tyreWF:0.34,tyreWR:0.4,noseTip:2.72,tailX:-2.78,helmetX:0.1,helmetY:0.9,bodyHalf:0.34,sidepod:"undercut",fw:"complex",fwW:1.65,rw:"tall",rwW:0.78,rwY:1.02,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,gills:!0},"2000s":{...ci,style:"groove00",halo:!1,frontX:1.7,rearX:-1.3,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.38,noseTip:2.66,tailX:-2.62,helmetX:0.15,helmetY:0.88,bodyHalf:0.32,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"narrow",rwW:0.8,rwY:1,floor:"diffuser",tyre:"grooved",rim:"open",fin:!0,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1,chimneys:!0},"1990s":{...ci,style:"raised90",halo:!1,frontX:1.65,rearX:-1.25,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.4,noseTip:2.58,tailX:-2.55,helmetX:0.15,helmetY:0.9,bodyHalf:0.33,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"standard",rwW:0.92,rwY:0.96,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1980s":{...ci,style:"turbo80",halo:!1,frontX:1.6,rearX:-1.2,halfW:0.98,tyreRF:0.33,tyreRR:0.37,tyreWF:0.34,tyreWR:0.52,noseTip:2.5,tailX:-2.42,helmetX:0.1,helmetY:0.92,bodyHalf:0.34,airbox:"small",sidepod:"wide",fw:"simple",fwW:1.7,rw:"big",rwW:1.1,rwY:1,floor:"flat",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"turbo",mirrors:"small",gills:!1},"1970s":{...ci,style:"wedge70",halo:!1,frontX:1.55,rearX:-1.15,halfW:0.92,tyreRF:0.33,tyreRR:0.37,tyreWF:0.32,tyreWR:0.48,noseTip:2.42,tailX:-2.1,helmetX:0.05,helmetY:0.95,bodyHalf:0.32,airbox:"tall",sidepod:"rad",fw:"small",fwW:1.55,rw:"high",rwW:1.05,rwY:1.18,floor:"none",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1960s":{...ci,style:"cigar60",halo:!1,frontX:1.45,rearX:-1,halfW:0.75,tyreRF:0.33,tyreRR:0.35,tyreWF:0.24,tyreWR:0.3,noseTip:2.18,tailX:-1.88,helmetX:-0.15,helmetY:0.92,bodyHalf:0.27,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"lip",rwW:0.7,rwY:0.78,floor:"none",tyre:"tread",rim:"steel",fin:!1,beam:!1,drs:!1,exhaust:"trumpet",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!0,gills:!1},"1950s":{...ci,style:"classic50",halo:!1,frontX:1.5,rearX:-1,halfW:0.72,tyreRF:0.34,tyreRR:0.36,tyreWF:0.19,tyreWR:0.22,noseTip:2.28,tailX:-1.98,helmetX:-0.55,helmetY:1.02,bodyHalf:0.3,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"none",rwW:0,rwY:0,floor:"none",tyre:"tread",rim:"spoke",fin:!1,beam:!1,drs:!1,exhaust:"side",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!1,gills:!1}},os=new Ye(1,1,1),J_=new cn(0.5,0.5,1,10),kl=new Hs(1,20,14),uf=new bn(1,1),ff=new Map,li=new Map,df=new Map;function gn(t,n){let i=ff.get(t);if(!i)i=n(),ff.set(t,i);return i}function Wl(t,n,i,s){let o=df.get(t);if(!o){let a=document.createElement("canvas");a.width=n,a.height=i,s(a.getContext("2d")),o=new Ni(a),o.anisotropy=4,o.colorSpace=En,df.set(t,o)}return o}function Z_(t){return Wl(`tyre-${t}`,512,128,(n)=>{n.fillStyle="#1d1d22",n.fillRect(0,0,512,128);for(let s=0;s<2600;s++){let o=22+s*37%26;n.fillStyle=`rgb(${o},${o},${o+4})`,n.fillRect(s*53%512,s*29%128,2,2)}let i=(s)=>(1-s)*128;n.fillStyle="rgba(232,228,218,0.85)",n.font="bold 17px sans-serif",n.textAlign="center";for(let s of[0.07,0.93])for(let o=0;o<4;o++)n.fillText(t==="tread"?"• RACING •":"• SLICK • F1 •",64+o*128,i(s)+6);n.strokeStyle="rgba(232,228,218,0.35)",n.lineWidth=2;for(let s of[0.13,0.87])n.beginPath(),n.moveTo(0,i(s)),n.lineTo(512,i(s)),n.stroke();if(t==="grooved"){n.fillStyle="#0c0c0f";for(let s of[0.455,0.485,0.515,0.545])n.fillRect(0,i(s)-2,512,4)}else if(t==="tread"){n.strokeStyle="#0c0c0f",n.lineWidth=5;for(let s=0;s<24;s++){let o=s*21.333333333333332;n.beginPath(),n.moveTo(o,i(0.58)),n.lineTo(o+11,i(0.5)),n.lineTo(o,i(0.42)),n.stroke()}}else n.fillStyle="rgba(255,255,255,0.05)",n.fillRect(0,i(0.57),512,i(0.43)-i(0.57))})}function j_(t,n,i){return Wl(`roundel-${t}-${n}-${i}`,256,256,(s)=>{s.clearRect(0,0,256,256),s.beginPath(),s.arc(128,128,122,0,7),s.fillStyle=n,s.fill(),s.lineWidth=10,s.strokeStyle=i,s.stroke(),s.fillStyle=i,s.textAlign="center",s.textBaseline="middle",s.font=`900 ${t.length>2?92:138}px sans-serif`,s.fillText(t,128,134)})}function Ko(t,n,i,s=!1,o="",a="2026"){let c=$_[a]??ci,h=new Xt,u=new Xt;h.add(u);let f=(B,ie=0.3)=>{let xe=`p-${B}-${ie}-${s}`,G=li.get(xe);if(!G)G=new wn({color:new De(B),roughness:ie,metalness:0.16,clearcoat:s?0:1,clearcoatRoughness:0.08,envMapIntensity:s?0.35:1.25,transparent:s,opacity:s?0.3:1,depthWrite:!s}),li.set(xe,G);return G},p=(B,ie=0.6)=>{let xe=`f-${B}-${ie}-${s}`,G=li.get(xe);if(!G)G=new Re({color:new De(B),roughness:ie,metalness:0.12,envMapIntensity:s?0.35:1,transparent:s,opacity:s?0.3:1,depthWrite:!s}),li.set(xe,G);return G},m=f(t),d=f(n,0.36),x=f(i,0.4),v=f(`#${new De(t).multiplyScalar(0.52).getHexString()}`,0.42),b=p("#141419",0.55),_=f("#1b1b22",0.34),y=p("#2c2c34",0.42),T=p("#c8ccd4",0.22),g=p("#0a0d14",0.14),E=(B,ie,xe,G,k,J,N,Me=u,pe=!0)=>{let Te=new se(os,N);return Te.scale.set(B,ie,xe),Te.position.set(G,k,J),Te.castShadow=pe&&!s,Me.add(Te),Te},L=(B,ie,xe,G,k,J=1,N=1,Me=1)=>{let pe=new se(kl,k);return pe.scale.set(B*J,B*N,B*Me),pe.position.set(ie,xe,G),pe.castShadow=!s,u.add(pe),pe},P=(B,ie,xe,G,k=u)=>{let J=new O(...B),N=new O(...ie),Me=N.clone().sub(J),pe=Me.length(),Te=new se(J_,G);return Te.scale.set(xe*2,pe,xe*2),Te.position.copy(J).add(N).multiplyScalar(0.5),Te.quaternion.setFromUnitVectors(new O(0,1,0),Me.normalize()),Te.castShadow=!s,k.add(Te),Te},F=(B,ie,xe=0.1,G=0.028)=>{let k=ie[0]-B[0],J=ie[2]-B[2],N=Math.hypot(k,J),Me=E(N,G,xe,(B[0]+ie[0])/2,(B[1]+ie[1])/2,(B[2]+ie[2])/2,b);return Me.rotation.y=-Math.atan2(J,k),Me.rotation.z=Math.atan2(ie[1]-B[1],N),Me},X=(B,ie,xe,G,k)=>{let J=gn(B,()=>{let Me=new Go;return ie.forEach(([pe,Te],ve)=>ve===0?Me.moveTo(pe,Te):Me.lineTo(pe,Te)),Me.closePath(),new Wo(Me,{depth:xe,bevelEnabled:!1})}),N=new se(J,G);return N.position.z=k,N.castShadow=!s,u.add(N),N},R=(B,ie,xe,G,k,J=0,N=0)=>{if(!o)return;let Me=`rm-${o}-${n}-${t}-${s}`,pe=li.get(Me);if(!pe)pe=new Re({map:j_(o,n,t),transparent:!0,roughness:0.4,opacity:s?0.35:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),li.set(Me,pe);let Te=new se(uf,pe);Te.scale.set(G,G,1),Te.position.set(B,ie,xe),Te.rotation.set(J,k,N),Te.renderOrder=2,u.add(Te)};if(c.floor!=="none"){let B=c.halfW-0.14,ie=X(`floor-${a}`,[[c.frontX+0.35,-0.5],[c.frontX+0.35,0.5],[0.9,B-0.04],[c.rearX-0.1,B],[c.tailX+0.05,B-0.2],[c.tailX+0.05,-(B-0.2)],[c.rearX-0.1,-B],[0.9,-(B-0.04)]],0.045,b,0);if(ie.rotation.x=Math.PI/2,ie.position.y=0.115,c.floor==="diffuser"||c.floor==="ground"){let xe=E(0.66,0.035,1.15,c.tailX+0.28,0.4,0,b);xe.rotation.z=0.34;let G=c.floor==="ground"?7:5;for(let k=0;k<G;k++){let J=(k/(G-1)-0.5)*1.05,N=E(0.6,0.3,0.022,c.tailX+0.26,0.25,J,b,u,!1);N.rotation.z=0.34}for(let k of[-1,1]){let J=E(0.62,0.34,0.03,c.tailX+0.26,0.27,k*0.58,b);J.rotation.z=0.34}}if(c.floor==="ground")for(let xe of[-1,1]){let G=E(1.9,0.025,0.17,-0.55,0.16,xe*(c.halfW-0.1),_);G.rotation.x=xe*0.22;for(let J=0;J<3;J++){let N=E(0.5,0.13,0.02,0.15-J*0.55,0.13,xe*(c.halfW-0.16),b,u,!1);N.rotation.y=xe*0.1}let k=E(1.9,0.05,0.02,-0.55,0.21,xe*(c.halfW-0.02),d,u,!1);k.rotation.x=xe*0.22}}let A=c.helmetX;if(c.style==="classic50"){An([{x:2.24,w:0.2,y0:0.3,y1:0.66},{x:1.9,w:0.27,y0:0.26,y1:0.74},{x:1.2,w:0.3,y0:0.24,y1:0.78},{x:0.4,w:0.32,y0:0.24,y1:0.8},{x:-0.2,w:0.33,y0:0.24,y1:0.82}],m,u,s),An([{x:-0.2,w:0.33,y0:0.24,y1:0.82},{x:-0.95,w:0.3,y0:0.26,y1:0.8},{x:-1.55,w:0.22,y0:0.32,y1:0.7},{x:-1.95,w:0.1,y0:0.4,y1:0.58}],m,u,s);let B=L(0.24,2.26,0.48,0,b,0.28,0.82,0.95);B.castShadow=!1;let ie=new se(gn("grille-ring",()=>new ai(0.23,0.022,8,28)),T);ie.position.set(2.28,0.48,0),ie.rotation.y=Math.PI/2,ie.scale.set(1,0.84,1),u.add(ie),E(0.03,0.34,0.035,2.3,0.48,0,T,u,!1);let xe=E(2.1,0.02,0.16,1.05,0.795,0,d,u,!1);xe.rotation.z=0.012;for(let G of[-1,1]){for(let k=0;k<5;k++)E(0.16,0.018,0.02,1.55-k*0.24,0.62,G*0.305,v,u,!1);R(-1.25,0.58,G*0.285,0.42,G>0?0:Math.PI)}L(0.05,-1.35,0.76,0,T,1,0.5,1),An([{x:-0.78,w:0.13,y0:0.74,y1:0.98},{x:-1.15,w:0.1,y0:0.7,y1:0.88},{x:-1.5,w:0.05,y0:0.64,y1:0.74}],d,u,s)}else if(c.style==="cigar60"){An([{x:2.16,w:0.13,y0:0.34,y1:0.58},{x:1.7,w:0.2,y0:0.28,y1:0.66},{x:0.9,w:0.26,y0:0.24,y1:0.74},{x:0.1,w:0.29,y0:0.24,y1:0.78},{x:-0.55,w:0.28,y0:0.26,y1:0.76}],m,u,s),An([{x:-0.55,w:0.27,y0:0.28,y1:0.74},{x:-1.25,w:0.22,y0:0.32,y1:0.68},{x:-1.85,w:0.1,y0:0.4,y1:0.56}],m,u,s);let B=E(1.9,0.02,0.13,1.15,0.715,0,d,u,!1);B.rotation.z=0.055,L(0.13,2.17,0.45,0,b,0.3,0.62,1.15),E(0.62,0.3,0.42,-0.92,0.66,0,y);for(let ie of[-1,1]){let xe=E(0.58,0.1,0.13,-0.92,0.82,ie*0.16,T);xe.rotation.x=ie*0.35;for(let G=0;G<4;G++)P([-1.12+G*0.14,0.8,ie*0.07],[-1.16+G*0.14,0.95,ie*0.1],0.032,T);R(0.55,0.52,ie*0.285,0.4,ie>0?0:Math.PI)}}else{let B=c.style==="ground22"||c.style==="active26",ie=c.style==="raised90"||c.style==="groove00";if(c.style==="wedge70"||c.style==="turbo80"){An([{x:c.noseTip,w:0.34,y0:0.16,y1:0.34},{x:1.9,w:0.36,y0:0.2,y1:0.46},{x:1.25,w:0.34,y0:0.26,y1:0.62},{x:0.8,w:0.32,y0:0.3,y1:0.74}],m,u,s);let G=E(1.7,0.02,0.3,1.62,0.5,0,d,u,!1);G.rotation.z=0.21,R(2.05,0.47,0,0.34,0,-Math.PI/2+0.21,-Math.PI/2)}else if(c.style==="hybrid14"){An([{x:2.7,w:0.07,y0:0.16,y1:0.3},{x:2.3,w:0.1,y0:0.22,y1:0.42},{x:1.8,w:0.15,y0:0.34,y1:0.6},{x:1.25,w:0.2,y0:0.4,y1:0.7},{x:0.8,w:0.27,y0:0.4,y1:0.76}],m,u,s);let G=E(1.85,0.022,0.12,1.78,0.555,0,d,u,!1);G.rotation.z=0.16,R(1.95,0.62,0,0.26,0,-Math.PI/2+0.16,-Math.PI/2)}else{let G=ie?0.42:0.27;An([{x:c.noseTip,w:0.085,y0:G-0.07,y1:G+0.07},{x:2.3,w:0.11,y0:G-0.02,y1:G+0.18},{x:1.8,w:0.14,y0:0.34,y1:0.58},{x:1.25,w:0.19,y0:0.38,y1:0.68},{x:0.78,w:0.27,y0:0.4,y1:0.76}],m,u,s);let k=E(1.95,0.024,0.13,1.78,ie?0.6:0.545,0,d,u,!1);k.rotation.z=ie?0.1:0.145;let J=E(1.95,0.02,0.035,1.78,ie?0.585:0.53,0.085,v,u,!1);if(J.rotation.z=k.rotation.z,R(2,ie?0.66:0.6,0,0.27,0,-Math.PI/2+k.rotation.z,-Math.PI/2),B){for(let Me of[-1,1]){let pe=E(0.42,0.16,0.02,1.05,0.3,Me*0.3,b,u,!1);pe.rotation.y=Me*0.4;let Te=E(0.3,0.12,0.02,0.72,0.28,Me*0.38,b,u,!1);Te.rotation.y=Me*-0.3}P([2.05,0.56,0],[2.05,0.72,0],0.012,y),P([2.05,0.72,0],[2.22,0.72,0],0.01,y);let N=E(0.16,0.07,0.02,1.35,0.72,0,_,u,!1);N.rotation.z=0.1}}if(An([{x:0.95,w:c.bodyHalf-0.07,y0:0.3,y1:0.78},{x:0.45,w:c.bodyHalf-0.01,y0:0.26,y1:0.82},{x:-0.15,w:c.bodyHalf+0.01,y0:0.26,y1:0.84},{x:-0.75,w:c.bodyHalf-0.03,y0:0.3,y1:0.86}],m,u,s),c.sidepod!=="none"){let G=c.sidepod==="wide"?0.56:c.sidepod==="rad"?0.52:0.5,k=c.sidepod==="wide"?0.3:c.sidepod==="rad"?0.28:0.26;for(let J of[-1,1]){let N=An([{x:0.72,w:k-0.06,y0:0.3,y1:0.66},{x:0.25,w:k,y0:0.24,y1:0.72},{x:-0.45,w:k-0.01,y0:0.24,y1:0.74},{x:-1.25,w:k-0.08,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],m,u,s);N.position.z=J*G;let Me=E(2.3,0.2,0.02,-0.5,0.36,J*(G+k-0.015),v,u,!1);Me.rotation.z=0.02;let pe=E(1.85,0.075,0.02,-0.38,0.58,J*(G+k-0.005),d,u,!1);pe.rotation.z=-0.035;let Te=c.sidepod==="sculpted"?0.36:0.3,ve=E(0.1,Te,k*1.25,0.74,0.5,J*G,b);if(ve.rotation.z=-0.08,E(0.05,0.035,k*1.32,0.76,0.5+Te/2,J*G,d,u,!1),E(0.16,0.02,0.03,0.72,0.5,J*G,_,u,!1),c.sidepod==="rad")for(let Fe=0;Fe<4;Fe++)E(0.02,0.02,k*1.2,0.8,0.4+Fe*0.07,J*G,T,u,!1);let ot=B||c.style==="hybrid14"?5:3;for(let Fe=0;Fe<ot;Fe++){let Ce=E(0.3,0.016,k*1.05,-0.42-Fe*0.19,0.735,J*G,b,u,!1);Ce.rotation.z=0.18}if(c.chimneys){let Fe=E(0.3,0.22,0.05,-0.85,0.8,J*(G+0.12),_,u,!1);Fe.rotation.z=0.25;let Ce=E(0.34,0.025,0.3,-1.35,0.72,J*(G+0.1),x,u,!1);Ce.rotation.z=0.2}if(R(-0.15,0.5,J*(G+k+0.02),0.34,J>0?0:Math.PI),c.barge){let Fe=E(0.55,0.3,0.025,0.95,0.42,J*0.7,b);Fe.rotation.y=J*0.35;let Ce=E(0.4,0.22,0.02,0.78,0.38,J*0.6,_,u,!1);Ce.rotation.y=J*0.5}if(B)E(0.4,0.02,0.22,0.55,0.74,J*(G+0.18),_,u,!1).rotation.set(J*0.15,J*-0.25,0.12)}}if(An([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:c.tailX+0.32,w:0.1,y0:0.44,y1:0.7}],m,u,s),c.fin)X(`fin-${a}`,[[-0.72,0.92],[-1.5,1.02],[c.tailX+0.4,0.98],[c.tailX+0.4,0.68],[-1.4,0.8],[-0.72,0.8]],0.035,d,-0.0175);if(c.gills)for(let G of[-1,1])for(let k=0;k<4;k++){let J=E(0.26,0.018,0.02,-1.05-k*0.24,0.8-k*0.03,G*(0.27-k*0.028),b,u,!1);J.rotation.z=0.3}if(c.airbox==="tall")An([{x:-0.3,w:0.14,y0:0.84,y1:1.32},{x:-0.58,w:0.16,y0:0.82,y1:1.34},{x:-0.85,w:0.12,y0:0.82,y1:1.18}],d,u,s),L(0.15,-0.28,1.16,0,b,0.35,1.05,0.95);else if(c.airbox==="small")An([{x:-0.4,w:0.13,y0:0.84,y1:1.02},{x:-0.7,w:0.14,y0:0.82,y1:1},{x:-0.95,w:0.11,y0:0.82,y1:0.94}],_,u,s),L(0.11,-0.38,0.94,0,b,0.35,0.8,1.1);else if(c.airbox==="modern"){An([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],_,u,s),L(0.16,-0.3,1,0,b,0.32,0.78,1.05);let G=new se(gn("airbox-lip",()=>new ai(0.155,0.018,8,26)),d);G.position.set(-0.31,1,0),G.rotation.y=Math.PI/2,G.scale.set(1,0.8,1),u.add(G),E(0.2,0.05,0.3,-0.55,1.19,0,d,u,!1);for(let k of[-1,1])E(0.16,0.07,0.07,-0.48,1.08,k*0.24,d,u,!1),P([-0.7,1.1,k*0.1],[-0.78,1.3,k*0.12],0.008,b)}}let H=E(1.05,0.1,0.52,A+0.16,c.openFace?Math.min(0.8,c.helmetY-0.14):c.helmetY-0.14,0,b);if(H.rotation.z=0.03,E(0.34,0.24,0.44,A-0.4,c.helmetY-0.12,0,_),c.windscreen){let B=E(0.03,0.2,0.42,A+0.52,c.helmetY-0.02,0,g,u,!1);B.rotation.z=-0.5}if(c.rollbar)P([A-0.42,c.helmetY-0.18,-0.2],[A-0.5,c.helmetY+0.22,0],0.028,T),P([A-0.42,c.helmetY-0.18,0.2],[A-0.5,c.helmetY+0.22,0],0.028,T);let j=c.openFace?p("#e8e2d4",0.8):f(t,0.55);L(0.24,A-0.08,c.helmetY-0.3,0,j,1.25,0.95,1.15);for(let B of[-1,1])L(0.11,A-0.02,c.helmetY-0.2,B*0.24,j,1,0.85,1),P([A-0.02,c.helmetY-0.22,B*0.24],[A+0.42,c.helmetY-0.14,B*0.15],0.055,j);if(!c.openFace){let B=E(0.3,0.16,0.34,A+0.08,c.helmetY-0.26,0,d,u,!1);B.rotation.z=0.35}let re=L(0.185,A,c.helmetY,0,d,1.12,0.95,0.92);re.castShadow=!s;let Q=new se(gn("helmet-band",()=>new ai(0.185,0.042,8,22,Math.PI)),m);if(Q.position.set(A,c.helmetY,0),Q.scale.set(1.12,0.95,1.7),u.add(Q),c.openFace){L(0.13,A+0.1,c.helmetY-0.04,0,p("#c89878",0.7),0.85,0.9,0.9);let B=E(0.1,0.07,0.26,A+0.15,c.helmetY+0.03,0,g,u,!1);B.rotation.z=-0.1,E(0.3,0.035,0.34,A-0.02,c.helmetY+0.03,0,b,u,!1)}else{let B=E(0.16,0.09,0.27,A+0.15,c.helmetY+0.03,0,g,u,!1);B.rotation.z=-0.18;let ie=E(0.02,0.025,0.24,A+0.2,c.helmetY+0.085,0,p("#dfe8f2",0.25),u,!1);ie.rotation.z=-0.18,E(0.14,0.07,0.2,A+0.14,c.helmetY-0.11,0,d,u,!1)}let fe=c.openFace?0.19:0.145,le=new se(gn(`steer-${fe}`,()=>new ai(fe,c.openFace?0.016:0.024,8,24)),c.openFace?p("#5a3a22",0.6):b);if(le.position.set(A+0.5,c.helmetY-0.12,0),le.rotation.y=Math.PI/2,le.scale.set(1,0.82,1),u.add(le),!c.openFace){let B=E(0.05,0.09,0.2,A+0.5,c.helmetY-0.12,0,_,u,!1);B.rotation.z=0.1,E(0.055,0.03,0.1,A+0.52,c.helmetY-0.08,0,d,u,!1)}P([A+0.5,c.helmetY-0.12,0],[A+0.72,c.helmetY-0.24,0],0.028,y);for(let B of[-1,1]){let ie=new se(kl,c.openFace?p("#7a5a3a",0.75):d);ie.scale.set(0.055,0.075,0.055),ie.position.set(B*fe*0.92,0.03,-0.03),le.add(ie)}if(c.halo){let B=[new O(-0.52,0.86,-0.3),new O(-0.28,1.02,-0.42),new O(0.22,1.06,-0.44),new O(0.62,1,-0.3),new O(0.78,0.92,0),new O(0.62,1,0.3),new O(0.22,1.06,0.44),new O(-0.28,1.02,0.42),new O(-0.52,0.86,0.3)],ie=new se(gn("halo",()=>new Xo(new Bo(B),42,0.04,10)),_);ie.castShadow=!s,u.add(ie);for(let G of[-1,1])X("halo-fairing",[[-0.5,0.9],[-0.26,1.07],[0.24,1.11],[0.6,1.04],[0.58,0.98],[0.22,1.02],[-0.28,0.98],[-0.48,0.86]],0.03,m,G*0.452-0.015);let xe=E(0.3,0.3,0.05,0.86,0.78,0,m);xe.rotation.z=-0.62}for(let B of[-1,1]){let ie=c.openFace?0.42:0.6;if(P([A+0.62,c.helmetY-0.14,B*(c.bodyHalf-0.02)],[A+0.7,c.helmetY-0.04,B*ie],0.014,b),c.mirrors==="round"){let xe=L(0.055,A+0.7,c.helmetY-0.02,B*(ie+0.02),T,0.45,1,1);xe.castShadow=!1}else E(0.05,0.075,0.14,A+0.72,c.helmetY-0.02,B*(ie+0.02),m,u,!1),E(0.015,0.06,0.12,A+0.69,c.helmetY-0.02,B*(ie+0.02),T,u,!1)}if(c.fw!=="none"){let B=c.noseTip-0.18,ie=c.fwW/2,xe=c.fw==="small"||c.fw==="simple"?2:c.fw==="standard"?3:4;for(let G=0;G<xe;G++){let k=c.fwW-G*0.14,J=E(0.5-G*0.07,0.03,k,B-G*0.1,0.09+G*0.075,0,G===0?_:G===xe-1?d:x);J.rotation.z=-0.04+G*0.17}for(let G of[-1,1]){let k=E(0.46,0.025,0.3,B,0.13,G*(ie-0.12),_,u,!1);k.rotation.x=G*-0.38,X(`fw-ep-${a}`,[[B-0.34,0.05],[B+0.3,0.05],[B+0.3,0.28],[B-0.05,0.37],[B-0.34,0.29]],0.03,x,G*ie-0.015);for(let J=0;J<3;J++){let N=E(0.3,0.016,0.02,B-0.02,0.16+J*0.07,G*(ie+0.012),b,u,!1);N.rotation.z=0.22}if(xe>=3)E(0.26,0.022,0.32,B-0.12,0.36,G*(ie-0.18),_,u,!1).rotation.set(G*0.12,G*-0.2,0.3),E(0.2,0.02,0.16,B+0.05,0.3,G*(ie-0.05),d,u,!1).rotation.set(G*0.3,0,0.15);P([B,0.13,G*0.1],[c.noseTip-0.05,0.28,G*0.05],0.022,b)}}let ye;if(c.rw==="none"||c.rw==="lip"){if(c.rw==="lip"){let B=E(0.22,0.025,c.rwW,c.tailX+0.08,c.rwY,0,m);B.rotation.z=0.3}ye=new se(os,b),ye.scale.set(0.001,0.001,0.001),ye.visible=!1,u.add(ye)}else{let B=c.tailX+0.16;if(c.beam)for(let G=0;G<2;G++){let k=E(0.28-G*0.05,0.032,c.rwW*0.92,B+0.02-G*0.07,0.56+G*0.11,0,_);k.rotation.z=0.3+G*0.12}let ie=E(0.42,0.04,c.rwW,B,c.rwY-0.08,0,x);ie.rotation.z=0.34,ye=new se(gn(`drs-${c.rwW}`,()=>new Ye(0.36,0.035,c.rwW)),x),ye.position.set(B-0.16,c.rwY+0.04,0),ye.rotation.z=0.42,ye.castShadow=!s,u.add(ye);let xe=new se(os,d);if(xe.scale.set(0.02,0.055,c.rwW),xe.position.set(-0.18,0.03,0),ye.add(xe),!c.drs){let G=new se(os,b);G.scale.set(0.001,0.001,0.001),G.visible=!1,u.add(G),ye=G}if(P([B+0.24,0.66,0],[B,c.rwY-0.08,0],0.045,b),c.drs)E(0.2,0.12,0.14,B-0.06,c.rwY-0.02,0,b,u,!1);for(let G of[-1,1]){X(`rw-ep-${a}`,[[B+0.3,c.rwY-0.46],[B-0.32,c.rwY-0.38],[B-0.32,c.rwY+0.16],[B+0.08,c.rwY+0.14],[B+0.3,c.rwY-0.12]],0.03,m,G*(c.rwW/2+0.005)-0.015);for(let J=0;J<3;J++){let N=E(0.38,0.018,0.02,B-0.1,c.rwY-0.28+J*0.09,G*(c.rwW/2+0.028),b,u,!1);N.rotation.z=0.25}let k=E(0.5,0.06,0.015,B-0.02,c.rwY+0.08,G*(c.rwW/2+0.025),d,u,!1);if(k.rotation.z=0.06,R(B-0.02,c.rwY-0.08,G*(c.rwW/2+0.034),0.28,G>0?0:Math.PI),c.rw==="high")P([c.rearX-0.55,0.55,G*0.18],[B-0.05,c.rwY-0.1,G*0.3],0.03,y)}}if(c.exhaust==="side")for(let B of[-1,1])P([1.5,0.5,B*0.3],[-0.6,0.44,B*0.36],0.045,T),P([-0.6,0.44,B*0.36],[-1.7,0.5,B*0.24],0.05,T);else if(c.exhaust==="trumpet")for(let B of[-1,1])P([-0.7,0.6,B*0.24],[-1.8,0.52,B*0.2],0.04,T);else{let B=new se(gn("exhaust",()=>new cn(0.055,0.068,0.24,12)),y);if(B.rotation.z=Math.PI/2,B.position.set(c.tailX+0.24,0.62,0),u.add(B),c.exhaust==="modern"||c.exhaust==="turbo")for(let ie of[-1,1]){let xe=new se(gn("wastegate",()=>new cn(0.026,0.03,0.18,8)),T);xe.rotation.z=Math.PI/2,xe.position.set(c.tailX+0.26,0.56,ie*0.11),u.add(xe)}if(c.exhaust==="rear"){let ie=B.clone();ie.position.z=0.14,B.position.z=-0.14,u.add(ie)}}let Z=new Re({color:"#550000",emissive:new De("#ff0000"),emissiveIntensity:0,transparent:s,opacity:s?0.3:1,depthWrite:!s});if(c.floor!=="none")E(0.06,0.24,0.13,c.tailX+0.02,0.52,0,Z,u,!1);else L(0.045,c.tailX+0.06,0.55,0,Z,0.6,1,1);let Le=`tyre-mat-${c.tyre}-${s}`,Oe=li.get(Le);if(!Oe)Oe=new Re({map:Z_(c.tyre),roughness:0.72,metalness:0.02,envMapIntensity:s?0.35:0.7,transparent:s,opacity:s?0.3:1,depthWrite:!s}),li.set(Le,Oe);let st=p("#8f96a3",0.3),vt=[],me=[],we=[],Qe=[],Ke=[[c.frontX,-1,!0],[c.frontX,1,!0],[c.rearX,-1,!1],[c.rearX,1,!1]];for(let[B,ie,xe]of Ke){let G=xe?c.tyreRF:c.tyreRR,k=xe?c.tyreWF:c.tyreWR,J=k/2,N=new Xt;N.position.set(B,G,ie*(c.halfW-J));let Me=new Xt;N.add(Me);let pe=gn(`tyre-${G}-${k}`,()=>{let V=[new be(G*0.52,-J),new be(G*0.86,-J),new be(G*0.985,-J*0.82),new be(G,-J*0.45),new be(G,J*0.45),new be(G*0.985,J*0.82),new be(G*0.86,J),new be(G*0.52,J)];return new Pr(V,40)}),Te=new se(pe,Oe);Te.rotation.x=Math.PI/2,Te.castShadow=!s,Me.add(Te);let ve=ie*(J+0.004);if(c.rim==="spoke"){let V=new se(gn(`rimring-${G}`,()=>new ai(G*0.54,0.028,8,28)),T);V.position.z=ve,Me.add(V);for(let de=0;de<12;de++){let ae=new se(os,T);ae.scale.set(0.012,G*1.04,0.012),ae.position.z=ve,ae.rotation.z=de/12*Math.PI*2,Me.add(ae)}let ce=new se(kl,T);ce.scale.set(0.07,0.07,0.05),ce.position.z=ve,Me.add(ce)}else{let V=new se(gn(`rim-${G}-${k}`,()=>new cn(G*0.54,G*0.54,k*0.92,28)),c.rim==="cover"?_:st);if(V.rotation.x=Math.PI/2,Me.add(V),c.rim==="cover"){let de=new se(gn(`coverring-${G}`,()=>new ai(G*0.4,0.02,8,32)),d);de.position.z=ve,Me.add(de);let ae=new se(os,d);ae.scale.set(0.07,G*0.95,0.02),ae.position.z=ve,Me.add(ae)}else for(let de=0;de<5;de++){let ae=new se(os,c.rim==="steel"?st:_);ae.scale.set(0.07,G*1.02,0.035),ae.position.z=ve,ae.rotation.z=de/5*Math.PI*2,Me.add(ae)}let ce=new se(gn("hubnut",()=>new cn(0.062,0.062,0.06,6)),d);ce.rotation.x=Math.PI/2,ce.position.z=ie*(J+0.02),Me.add(ce)}if(c.tyre!=="tread"){let V=new Re({color:"#ffd12e",roughness:0.55,transparent:s,opacity:s?0.3:1,depthWrite:!s}),ce=new se(gn(`ring-${G}`,()=>new ai(G*0.8,0.018,8,40)),V);ce.position.z=ie*(J+0.002),Me.add(ce),Qe.push(V)}let ot=new Re({color:"#1a0500",emissive:new De("#ff4400"),emissiveIntensity:0,transparent:s,opacity:s?0.3:1,depthWrite:!s}),Fe=new se(gn("brakedisc",()=>new cn(0.13,0.13,0.05,16)),ot);if(Fe.rotation.x=Math.PI/2,Fe.position.z=ie*(J-0.05),N.add(Fe),we.push(ot),c.fw!=="none"){let V=E(xe?0.36:0.28,xe?0.36:0.3,0.14,B+0.05,G+0.02,ie*(c.halfW-k-0.06),b);V.rotation.z=-0.06,E(0.2,0.2,0.03,B+0.22,G+0.04,ie*(c.halfW-k-0.06),_,u,!1)}if(u.add(N),me.push(Me),xe)vt.push(N);let Ce=G,D=ie*(c.halfW-k+0.04),w=ie*(c.bodyHalf-0.06);if(c.openFace)P([B+0.3,Ce+0.12,w],[B,Ce+0.14,D],0.024,y),P([B-0.3,Ce+0.12,w],[B,Ce+0.14,D],0.024,y),P([B+0.32,Ce-0.14,w],[B,Ce-0.12,D],0.024,y),P([B-0.32,Ce-0.14,w],[B,Ce-0.12,D],0.024,y);else F([B+0.34,Ce+0.15,w],[B+0.04,Ce+0.17,D]),F([B-0.34,Ce+0.15,w],[B-0.04,Ce+0.17,D]),F([B+0.36,Ce-0.15,w],[B+0.04,Ce-0.13,D],0.11,0.032),F([B-0.36,Ce-0.15,w],[B-0.04,Ce-0.13,D],0.11,0.032),P([B+(xe?0.18:-0.2),Ce+0.42,ie*0.24],[B,Ce+0.18,D],0.02,y),P([B-0.3,Ce+0.02,w],[B-0.06,Ce,D],0.018,y)}if(!s){let B=Wl("blob",128,64,(k)=>{let J=k.createRadialGradient(64,32,4,64,32,62);J.addColorStop(0,"rgba(0,0,0,0.5)"),J.addColorStop(0.72,"rgba(0,0,0,0.28)"),J.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=J,k.save(),k.translate(64,32),k.scale(1,0.5),k.translate(-64,-32),k.fillRect(0,-32,128,128),k.restore()}),ie="blob-mat",xe=li.get("blob-mat");if(!xe)xe=new pn({map:B,transparent:!0,depthWrite:!1}),li.set("blob-mat",xe);let G=new se(uf,xe);G.scale.set(c.noseTip-c.tailX+0.5,c.halfW*2+0.45,1),G.rotation.x=-Math.PI/2,G.position.set((c.noseTip+c.tailX)/2,0.012,0),G.renderOrder=1,u.add(G)}return{group:h,proc:u,glbWheels:[],glbSpin:0,colors:{body:t,stripe:n,wing:i,ghost:s},frontWheels:vt,extraFront:vt,extraSpin:me,allWheels:[],steering:le,drsFlap:ye,brakeGlow:we,rainLight:Z,compoundRings:Qe}}function Sn(t,n=1,i=256){let s=document.createElement("canvas");s.width=s.height=i;let o=s.getContext("2d");t(o,i);let a=new Ni(s);return a.wrapS=a.wrapT=Ds,a.repeat.set(n,n),a.anisotropy=8,a.colorSpace=En,a}function ks(t,n,i,s=0,o=0.08,a){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),f=[],p=0;for(let d=0;d<c;d++){let x=t[d],v=t[(d+1)%c],b=t[(d-1+c)%c],_=v[0]-b[0],y=v[1]-b[1],T=Math.hypot(_,y)||1;_/=T,y/=T;let g=-y,E=_,L=x[0]+g*s,P=x[1]+E*s,F=i+(a?a[d]??0:0);h.set([L+g*n,F,P+E*n],d*6),h.set([L-g*n,F,P-E*n],d*6+3),u.set([p*o,1],d*4),u.set([p*o,0],d*4+2),p+=Math.hypot(v[0]-x[0],v[1]-x[1]);let X=(d+1)%c;f.push(d*2,X*2,d*2+1,d*2+1,X*2,X*2+1)}let m=new Gt;return m.setAttribute("position",new kt(h,3)),m.setAttribute("uv",new kt(u,2)),m.setIndex(f),m.computeVertexNormals(),m}function as(t,n,i,s,o){let a=document.createElement("canvas");a.width=512,a.height=Math.max(64,Math.min(256,Math.round(512*o/s)));let c=a.getContext("2d");c.fillStyle=n,c.fillRect(0,0,a.width,a.height),c.strokeStyle=i,c.lineWidth=Math.max(4,a.height*0.045),c.strokeRect(c.lineWidth,c.lineWidth,a.width-c.lineWidth*2,a.height-c.lineWidth*2),c.fillStyle=i,c.textAlign="center",c.textBaseline="middle";let h=a.height*0.54;c.font=`bold ${h}px sans-serif`;while(c.measureText(t).width>a.width*0.88&&h>12)h*=0.9,c.font=`bold ${h}px sans-serif`;c.fillText(t,a.width/2,a.height/2+h*0.04);let u=new Ni(a);return u.colorSpace=En,u.anisotropy=8,new se(new bn(s,o),new Re({map:u,roughness:0.55}))}function Q_(t,n,i){let s=t.length,o=new Float32Array(s*4*3),a=new Float32Array(s*4*2),c=[],h=0;for(let f=0;f<s;f++){let p=t[f],m=t[(f+1)%s],d=t[(f-1+s)%s],x=m[0]-d[0],v=m[1]-d[1],b=Math.hypot(x,v)||1;x/=b,v/=b;let _=-v,y=x,T=n[f]??0,g=i+Math.min(26,T*1.1);o.set([p[0]+_*i,T-0.04,p[1]+y*i],f*12),o.set([p[0]+_*g,-0.12,p[1]+y*g],f*12+3),o.set([p[0]-_*i,T-0.04,p[1]-y*i],f*12+6),o.set([p[0]-_*g,-0.12,p[1]-y*g],f*12+9);let E=h*0.045;a.set([E,1,E,0,E,1,E,0],f*8),h+=Math.hypot(m[0]-p[0],m[1]-p[1]);let L=(f+1)%s;c.push(f*4,L*4,f*4+1,f*4+1,L*4,L*4+1),c.push(f*4+2,f*4+3,L*4+2,f*4+3,L*4+3,L*4+2)}let u=new Gt;return u.setAttribute("position",new kt(o,3)),u.setAttribute("uv",new kt(a,2)),u.setIndex(c),u.computeVertexNormals(),u}function ey(t,n,i,s,o){let a=t.length,c=[],h=[],u=[],f=0,p=(d)=>{let x=(d%a+a)%a,v=t[x],b=t[(x+1)%a],_=t[(x-1+a)%a],y=b[0]-_[0],T=b[1]-_[1],g=Math.hypot(y,T)||1;return y/=g,T/=g,[v[0]-T*i,n[x]??0,v[1]+y*i]};for(let d=0;d<a;d++){let[x,v,b]=p(d);c.push(x,v-0.05,b,x,v+s,b),h.push(f*0.14,0,f*0.14,1);let _=t[d],y=t[(d+1)%a];f+=Math.hypot(y[0]-_[0],y[1]-_[1]);let T=(d+1)%a,g=d<a*0.055||d>a*0.945;if(o&&g)continue;u.push(d*2,T*2,d*2+1,d*2+1,T*2,T*2+1)}let m=new Gt;return m.setAttribute("position",new wt(c,3)),m.setAttribute("uv",new wt(h,2)),m.setIndex(u),m.computeVertexNormals(),m}var ty=["#2fbf71","#ffd12e","#e10600"];function pf(t,n,i,s,o,a){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),f=[],p=new De;for(let d=0;d<c;d++){let x=t[d],v=t[(d+1)%c],b=t[(d-1+c)%c],_=v[0]-b[0],y=v[1]-b[1],T=Math.hypot(_,y)||1;_/=T,y/=T;let g=-y,E=_,L=n[d]??0,P=x[0]+g*L,F=x[1]+E*L,X=(s[d]??0)+0.1,R=i[d]??0,A=a&&R===0?0:o;h.set([P+g*A,X,F+E*A],d*6),h.set([P-g*A,X,F-E*A],d*6+3),p.set(ty[R]??"#2fbf71"),u.set([p.r,p.g,p.b],d*6),u.set([p.r,p.g,p.b],d*6+3);let H=(d+1)%c;f.push(d*2,H*2,d*2+1,d*2+1,H*2,H*2+1)}let m=new Gt;return m.setAttribute("position",new kt(h,3)),m.setAttribute("color",new kt(u,3)),m.setIndex(f),m}var mf=new Mn,gf=new Mn,_f=new Mn,ny=new O(0,1,0),iy=new O(0,0,1),sy=new O(1,0,0);function $o(t,n,i,s){mf.setFromAxisAngle(ny,-n),gf.setFromAxisAngle(iy,i),_f.setFromAxisAngle(sy,s),t.quaternion.copy(mf).multiply(gf).multiply(_f)}var ry={day:{bg:"#9fc3e2",fog:[420,2100],hemi:1.28,sun:2.35,sunColor:"#fff2dd",exposure:1.03},sunset:{bg:"#3a2b3d",fog:[300,1550],hemi:0.58,sun:1.65,sunColor:"#ff9a4d",exposure:1.06},night:{bg:"#070a12",fog:[240,1250],hemi:0.32,sun:0.4,sunColor:"#bcd2ff",exposure:1.1}};function zy(t){let{geom:n,carRef:i,aiRef:s,ghostRef:o,lapClockRef:a}=t,c=r(null),h=r(t);return h.current=t,l(()=>{let u=c.current;if(!u)return;let f=h.current.quality??"auto",p=f==="low"?1:f==="medium"?1.35:f==="high"?2:1.75,m=new dl({antialias:f!=="low",powerPreference:"high-performance"});m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),m.shadowMap.enabled=f!=="low",m.shadowMap.type=bh,m.toneMapping=Eh,m.outputColorSpace=En,u.appendChild(m.domElement),m.domElement.style.display="block",m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.touchAction="none";let d=new wr,x=new xr(m);d.environment=x.fromScene(new Gl,0.04).texture,d.environmentIntensity=0.5;let v=new nn(54,1.6,0.18,4200),b=new Rl(14674175,2764582,1.15);d.add(b);let _=new Fr(16773853,2.2);_.castShadow=f!=="low",_.shadow.mapSize.set(f==="medium"?1024:2048,f==="medium"?1024:2048),_.shadow.radius=3,_.shadow.bias=-0.0004,_.shadow.normalBias=0.03,_.shadow.camera.left=-90,_.shadow.camera.right=90,_.shadow.camera.top=90,_.shadow.camera.bottom=-90,_.shadow.camera.far=420,d.add(_),d.add(_.target);let y=new is(13624575,0,260,1.4);d.add(y);let T=1234567,g=()=>(T=(T*1103515245+12345)%2147483648,T/2147483648),E=n.pts,L=E.length,P=(M)=>{let S=E[(M%L+L)%L],I=E[((M+4)%L+L)%L];return Math.atan2(I[1]-S[1],I[0]-S[0])},F=(M,S)=>{let I=(M%L+L)%L,U=E[I],ne=P(I);return[U[0]-Math.sin(ne)*S,U[1]+Math.cos(ne)*S]},X=Math.max(1,...n.elevation??[0]),R=Math.max(0.16,Math.min(0.62,16/X)),A=E.map((M,S)=>(n.elevation?.[S]??0)*R),H=(M)=>A[(M%L+L)%L]??0,j=(M)=>{let S=(M%1+1)%1*L,I=Math.floor(S)%L,U=(I+1)%L,ne=S-Math.floor(S);return(A[I]??0)*(1-ne)+(A[U]??0)*ne},re=(M)=>{let S=Math.floor((M%1+1)%1*L)%L;return n.grade?.[S]??0},Q=(M,S)=>{let I=H(M);if(I<=0.05||S<=12.5)return I;let U=12.5+Math.min(26,I*1.1);if(S>=U)return 0;return I*(1-(S-12.5)/(U-12.5))},fe=(M,S)=>{let I=0,U=1/0;for(let ne=0;ne<L;ne+=3){let z=E[ne],he=(z[0]-M)**2+(z[1]-S)**2;if(he<U)U=he,I=ne}return A[I]??0},le=25,ye=new Map;for(let M of E){let S=`${Math.floor(M[0]/le)},${Math.floor(M[1]/le)}`,I=ye.get(S)??[];I.push(M),ye.set(S,I)}let Z=(M,S,I)=>{let U=I,ne=Math.ceil(I/le),z=Math.floor(M/le),he=Math.floor(S/le);for(let Se=z-ne;Se<=z+ne;Se++)for(let Ne=he-ne;Ne<=he+ne;Ne++)for(let Ue of ye.get(`${Se},${Ne}`)??[]){let at=Math.hypot(Ue[0]-M,Ue[1]-S);if(at<U)U=at}return U},Le=(M,S,I,U,ne,z)=>{let he=P(M),[Se,Ne]=F(M,S),Ue=Math.cos(he),at=Math.sin(he),Ee=-Math.sin(he),K=Math.cos(he),oe=S>=0?1:-1;for(let ue=-I;ue<=I+0.01;ue+=4)for(let We of[U,(U+ne)/2,ne]){let tt=Se+Ue*ue+Ee*oe*We,lt=Ne+at*ue+K*oe*We;if(Z(tt,lt,z)<z)return!1}return!0},Oe=Sn((M,S)=>{M.fillStyle="#3a5c31",M.fillRect(0,0,S,S);for(let I=0;I<4;I++)M.fillStyle=I%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",M.fillRect(I*S/4,0,S/4,S);for(let I=0;I<22000;I++)M.fillStyle=["#446a39","#33552d","#4d753f","#3a6034","#557f45","#2e4f2a"][I%6],M.fillRect(g()*S,g()*S,2,3);M.lineWidth=1;for(let I=0;I<2600;I++){M.strokeStyle=I%2?"rgba(96,140,74,0.5)":"rgba(38,66,34,0.55)";let U=g()*S,ne=g()*S;M.beginPath(),M.moveTo(U,ne),M.lineTo(U+(g()-0.5)*3,ne-3-g()*4),M.stroke()}for(let I=0;I<26;I++)M.fillStyle="rgba(122,110,72,0.10)",M.beginPath(),M.ellipse(g()*S,g()*S,12+g()*30,6+g()*14,g()*3,0,7),M.fill();for(let I=0;I<130;I++)M.fillStyle=I%3?"rgba(240,238,220,0.75)":"rgba(232,196,84,0.8)",M.fillRect(g()*S,g()*S,2,2)},150,512),st=Sn((M,S)=>{M.fillStyle="#35353e",M.fillRect(0,0,S,S);for(let U=0;U<34000;U++){let ne=38+Math.floor(g()*48);M.fillStyle=`rgb(${ne},${ne},${ne+6})`,M.fillRect(g()*S,g()*S,2,2)}for(let U=0;U<1600;U++){let ne=105+Math.floor(g()*55);M.fillStyle=`rgba(${ne},${ne},${ne+4},0.7)`,M.fillRect(g()*S,g()*S,2,1)}for(let U=0;U<46;U++)M.fillStyle=U%2?"rgba(16,16,20,0.10)":"rgba(140,140,150,0.06)",M.fillRect(g()*S*0.4,g()*S,S*(0.35+g()*0.6),2+g()*4);for(let[U,ne,z]of[[0.24,0.13,0.22],[0.63,0.13,0.22],[0.44,0.12,0.1]]){let he=M.createLinearGradient(0,S*U,0,S*(U+ne));he.addColorStop(0,"rgba(8,8,10,0)"),he.addColorStop(0.5,`rgba(8,8,10,${z})`),he.addColorStop(1,"rgba(8,8,10,0)"),M.fillStyle=he,M.fillRect(0,S*U,S,S*ne)}M.fillStyle="rgba(12,12,15,0.5)",M.fillRect(S*0.02,0,3,S),M.fillRect(S*0.55,0,2,S);for(let U=0;U<7;U++){let ne=g()*S,z=g()*S,he=26+g()*60,Se=14+g()*30;M.fillStyle=`rgba(${20+g()*22},${20+g()*22},${26+g()*22},0.35)`,M.fillRect(ne,z,he,Se),M.strokeStyle="rgba(10,10,13,0.55)",M.lineWidth=2,M.strokeRect(ne,z,he,Se)}M.strokeStyle="rgba(14,14,17,0.5)",M.lineWidth=1;for(let U=0;U<13;U++){let ne=g()*S,z=g()*S;M.beginPath(),M.moveTo(ne,z);for(let he=0;he<7;he++)ne+=(g()-0.3)*34,z+=(g()-0.5)*30,M.lineTo(ne,z);M.stroke()}for(let U=0;U<9;U++)M.fillStyle="rgba(10,10,14,0.16)",M.beginPath(),M.ellipse(g()*S,S*(0.3+g()*0.4),14+g()*36,5+g()*10,0,0,7),M.fill();for(let U=0;U<900;U++){let ne=g()>0.5?g()*S*0.07:S*(0.93+g()*0.07);M.fillStyle="rgba(12,12,15,0.65)",M.fillRect(g()*S,ne,3,2)}let I=M.createLinearGradient(0,0,0,S);I.addColorStop(0,"rgba(150,138,110,0.20)"),I.addColorStop(0.09,"rgba(150,138,110,0)"),I.addColorStop(0.91,"rgba(150,138,110,0)"),I.addColorStop(1,"rgba(150,138,110,0.20)"),M.fillStyle=I,M.fillRect(0,0,S,S)},1,512),vt=Sn((M,S)=>{M.fillStyle="#2e4a3a",M.fillRect(0,0,S,S);for(let U=0;U<9000;U++){let ne=34+Math.floor(g()*30);M.fillStyle=`rgb(${ne*0.7},${ne+18},${ne*0.8})`,M.fillRect(g()*S,g()*S,2,2)}let I=S*0.125;for(let U of[!0,!1]){let ne=U?0:S-I;for(let z=0;z<4;z++)M.fillStyle=z%2?"rgba(255,255,240,0.07)":"rgba(0,0,0,0.08)",M.fillRect(z*S/4,ne,S/4,I);M.fillStyle="rgba(236,232,222,0.9)",M.fillRect(0,U?1:S-5,S,4),M.fillStyle="rgba(8,14,10,0.55)",M.fillRect(0,U?I-3:S-I,S,3),M.fillStyle="rgba(236,232,222,0.28)";for(let z=0;z<4;z++){let he=z*S/4+S*0.06;if(M.beginPath(),U)M.moveTo(he,I-4),M.lineTo(he+16,5),M.lineTo(he+26,5),M.lineTo(he+10,I-4);else M.moveTo(he,S-I+4),M.lineTo(he+16,S-5),M.lineTo(he+26,S-5),M.lineTo(he+10,S-I+4);M.closePath(),M.fill()}for(let z=0;z<42;z++){M.strokeStyle="rgba(12,14,12,0.30)",M.lineWidth=3;let he=g()*S,Se=ne+g()*I;M.beginPath(),M.moveTo(he,Se),M.quadraticCurveTo(he+22,Se+(g()-0.5)*8,he+46,Se+(g()-0.5)*12),M.stroke()}}}),me=Sn((M,S)=>{for(let I=0;I<4;I++){M.fillStyle=I%2?"#e9e5db":"#c8102e",M.fillRect(I*S/4,0,S/4,S),M.fillStyle=`rgba(${I%2?"90,84,70":"70,10,16"},${0.05+g()*0.1})`,M.fillRect(I*S/4,0,S/4,S);for(let U of[!0,!1]){let ne=M.createLinearGradient(0,U?0:S,0,U?S*0.09:S*0.91);ne.addColorStop(0,"rgba(0,0,0,0.42)"),ne.addColorStop(0.35,"rgba(255,255,255,0.16)"),ne.addColorStop(1,"rgba(0,0,0,0.18)"),M.fillStyle=ne,M.fillRect(I*S/4,U?0:S*0.91,S/4,S*0.09)}M.fillStyle="rgba(20,16,14,0.6)",M.fillRect(I*S/4,0,3,S)}for(let I=0;I<520;I++){let U=g()>0.35?g()>0.5?g()*S*0.08:S*(0.92+g()*0.08):g()*S;M.fillStyle="rgba(15,15,18,0.32)",M.fillRect(g()*S,U,5+g()*16,2)}for(let I=0;I<240;I++){M.fillStyle="rgba(70,66,60,0.5)";let U=g()>0.5?g()*S*0.08:S*(0.92+g()*0.08);M.fillRect(g()*S,U,3,2)}}),we=Sn((M,S)=>{M.fillStyle="#8a7a5c",M.fillRect(0,0,S,S);for(let I=0;I<11000;I++){M.fillStyle=["#97855f","#7c6c4e","#a3916b","#6d5f45","#b3a37e","#5d5040"][I%6];let U=2+g()*3;M.fillRect(g()*S,g()*S,U,U*0.8)}for(let I of[!0,!1]){let U=I?0:S*0.9;for(let z=0;z<5;z++)M.fillStyle=z%2?"rgba(60,50,36,0.28)":"rgba(210,196,160,0.20)",M.fillRect(0,U+z*S*0.02,S,2);let ne=M.createLinearGradient(0,I?0:S,0,I?S*0.1:S*0.9);ne.addColorStop(0,"rgba(46,40,30,0.5)"),ne.addColorStop(1,"rgba(46,40,30,0)"),M.fillStyle=ne,M.fillRect(0,U,S,S*0.1)}for(let I=0;I<260;I++){M.fillStyle="rgba(74,104,58,0.65)";let U=g()>0.5?g()*S*0.1:S*(0.9+g()*0.1);M.fillRect(g()*S,U,3,4)}}),Qe=E.map((M)=>M[0]),Ke=E.map((M)=>M[1]),B=(Math.min(...Qe)+Math.max(...Qe))/2,ie=(Math.min(...Ke)+Math.max(...Ke))/2,xe=Math.max(Math.max(...Qe)-Math.min(...Qe),Math.max(...Ke)-Math.min(...Ke)),G=(M,S,I)=>{let U=Math.min(1,Math.max(0,(I-M)/(S-M)));return U*U*(3-2*U)},k=(M,S)=>0.5+0.28*Math.sin(M*0.0085+Math.sin(S*0.0062)*2.1)*Math.cos(S*0.0074+Math.sin(M*0.0051)*1.7)+0.22*Math.sin(M*0.021+S*0.017)*Math.cos(S*0.019-M*0.013),J=(M,S,I)=>{let U=Math.hypot(M-B,S-ie),ne=Math.pow(Math.max(0,k(M,S)),1.5)*6.5*G(65,260,I),z=G(xe*0.8,xe*1.3,U)*(24+k(M*0.6+900,S*0.6)*52)*G(90,280,I);return ne+z},N=(M,S)=>{let I=1/0;for(let U=0;U<L;U+=3){let ne=E[U],z=(ne[0]-M)**2+(ne[1]-S)**2;if(z<I)I=z}return Math.sqrt(I)},Me=f==="low"?56:104,pe=new bn(xe*2.6,xe*2.6,Me,Me);pe.rotateX(-Math.PI/2);{let M=pe.attributes.position,S=new Float32Array(M.count*3),I=new De(0.74,0.86,0.7),U=new De(1.06,1.04,0.9),ne=new De(1.14,1.02,0.72),z=new De(0.58,0.76,0.72),he=new De;for(let Se=0;Se<M.count;Se++){let Ne=B+M.getX(Se),Ue=ie+M.getZ(Se),at=N(Ne,Ue),Ee=J(Ne,Ue,at);M.setY(Se,Ee);let K=k(Ne*1.7+400,Ue*1.7);if(he.copy(I).lerp(U,Math.min(1,Math.max(0,K))),K>0.78)he.lerp(ne,(K-0.78)*2.2);if(Ee>4)he.lerp(z,Math.min(0.75,(Ee-4)/46));if(at<48)he.lerp(new De(0.94,1,0.88),0.55);S.set([he.r,he.g,he.b],Se*3)}pe.setAttribute("color",new kt(S,3)),pe.computeVertexNormals()}let Te=new se(pe,new Re({map:Oe,roughness:1,vertexColors:!0}));Te.position.set(B,-0.08,ie),Te.receiveShadow=!0,d.add(Te);{let M=f==="low"?90:230,S=new mn(new Ir(1,1,7),new Re({color:"#ffffff",roughness:1}),M),I=new Dt,U=0;for(let ne=0;ne<M*4&&U<M;ne++){let z=g()*Math.PI*2,he=xe*(0.84+g()*0.36),Se=B+Math.cos(z)*he,Ne=ie+Math.sin(z)*he,Ue=N(Se,Ne);if(Ue<120)continue;let at=17+g()*19;I.position.set(Se,J(Se,Ne,Ue)-0.5+at/2,Ne),I.scale.set(6+g()*7,at,6+g()*7),I.rotation.set(0,g()*Math.PI,0),I.updateMatrix(),S.setMatrixAt(U,I.matrix),S.setColorAt(U,new De(["#2c5231","#355e36","#274a30","#3f6b3a"][U%4])),U++}S.count=U,d.add(S)}let ve={top:{value:new De("#5f93c4")},horizon:{value:new De("#cfe0ee")}},ot=new se(new Hs(2600,24,14),new Qn({side:Ro,depthWrite:!1,fog:!1,uniforms:ve,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));ot.position.set(B,0,ie),d.add(ot);let Fe=Sn((M,S)=>{M.clearRect(0,0,S,S);for(let I=0;I<16;I++){let U=S*(0.22+g()*0.56),ne=S*(0.56+g()*0.1),z=22+g()*40,he=M.createRadialGradient(U,ne,2,U,ne,z);he.addColorStop(0,"rgba(168,182,198,0.42)"),he.addColorStop(1,"rgba(168,182,198,0)"),M.fillStyle=he,M.beginPath(),M.arc(U,ne,z,0,7),M.fill()}for(let I=0;I<30;I++){let U=S*(0.18+g()*0.64),ne=S*(0.34+g()*0.26),z=16+g()*44,he=M.createRadialGradient(U,ne-z*0.25,2,U,ne,z);he.addColorStop(0,"rgba(255,255,255,0.62)"),he.addColorStop(0.7,"rgba(248,250,252,0.28)"),he.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=he,M.beginPath(),M.arc(U,ne,z,0,7),M.fill()}}),Ce=[new Bs({map:Fe,transparent:!0,opacity:0.6,depthWrite:!1,fog:!1}),new Bs({map:Fe,transparent:!0,opacity:0.42,depthWrite:!1,fog:!1})],D=f==="low"?22:44;for(let M=0;M<D;M++){let S=M%3===0,I=new Rr(Ce[S?1:0]),U=g()*Math.PI*2,ne=xe*(S?0.55+g()*0.5:0.85+g()*0.85);I.position.set(B+Math.cos(U)*ne,(S?170:250)+g()*210,ie+Math.sin(U)*ne);let z=S?200+g()*240:380+g()*460;I.scale.set(z,z*(0.24+g()*0.12),1),d.add(I)}let w=Sn((M,S)=>{M.clearRect(0,0,S,S);let I=M.createRadialGradient(S/2,S/2,2,S/2,S/2,S/2);I.addColorStop(0,"rgba(255,255,255,1)"),I.addColorStop(0.14,"rgba(255,246,220,0.95)"),I.addColorStop(0.3,"rgba(255,230,180,0.38)"),I.addColorStop(1,"rgba(255,220,160,0)"),M.fillStyle=I,M.fillRect(0,0,S,S)}),V=new Bs({map:w,transparent:!0,opacity:0.95,depthWrite:!1,fog:!1}),ce=new Rr(V);ce.position.set(B+1250,640,ie+700),ce.scale.set(560,560,1),d.add(ce);let de=Oe.clone();de.repeat.set(1,1),de.needsUpdate=!0;let ae=new se(Q_(E,A,12.5),new Re({map:de,color:"#b9c4ae",roughness:1,side:ei}));ae.receiveShadow=!0,d.add(ae);let rt=new se(ks(E,13.6,-0.03,0,0.11,A),new Re({map:we,roughness:1}));rt.receiveShadow=!0,d.add(rt);let Be=new se(ks(E,11.1,-0.005,0,0.07,A),new Re({map:vt,roughness:0.94}));Be.receiveShadow=!0,d.add(Be);let Xe=new se(ks(E,8.55,0.012,0,0.22,A),new Re({map:me,roughness:0.85}));Xe.receiveShadow=!0,d.add(Xe);let ft=new Re({map:st,roughness:0.96,metalness:0.02}),Pe=new se(ks(E,7.5,0.03,0,0.09,A),ft);Pe.receiveShadow=!0,d.add(Pe);let $e=Sn((M,S)=>{M.fillStyle="#e8e4da",M.fillRect(0,0,S,S);for(let I=0;I<2600;I++)M.fillStyle=["rgba(120,116,104,0.35)","rgba(70,68,62,0.3)","rgba(255,255,250,0.5)"][I%3],M.fillRect(g()*S,g()*S,3,2);for(let I=0;I<26;I++){M.strokeStyle="rgba(18,18,20,0.4)",M.lineWidth=5+g()*6;let U=g()*S;M.beginPath(),M.moveTo(U,-6),M.lineTo(U+(g()-0.5)*60,S+6),M.stroke()}M.fillStyle="rgba(52,52,58,0.55)",M.fillRect(0,0,S,5),M.fillRect(0,S-5,S,5)}),Et=new Re({map:$e,roughness:0.82});for(let M of[-7.15,7.15]){let S=new se(ks(E,0.18,0.055,M,0.05,A),Et);S.receiveShadow=!0,d.add(S)}let dt=Sn((M,S)=>{M.fillStyle="#b9bcc2",M.fillRect(0,0,S,S);for(let U=0;U<3;U++){let ne=26+U*78,z=M.createLinearGradient(0,ne,0,ne+62);z.addColorStop(0,"#d7dade"),z.addColorStop(0.45,"#9fa3ab"),z.addColorStop(1,"#6f737c"),M.fillStyle=z,M.fillRect(0,ne,S,62),M.fillStyle="rgba(30,30,36,0.55)",M.fillRect(0,ne+60,S,4)}M.fillStyle="#c8102e",M.fillRect(0,0,S,22),M.fillStyle="#e9e5db";for(let U=0;U<4;U++)M.beginPath(),M.moveTo(U*64+18,22),M.lineTo(U*64+34,0),M.lineTo(U*64+48,0),M.lineTo(U*64+32,22),M.closePath(),M.fill();M.fillStyle="rgba(20,20,24,0.35)";for(let U=0;U<8;U++)M.fillRect(U*32+12,34,7,200);for(let U=0;U<3;U++)for(let ne=0;ne<8;ne++)M.fillStyle="rgba(38,40,46,0.8)",M.beginPath(),M.arc(ne*32+16,56+U*78,4,0,7),M.fill(),M.fillStyle="rgba(230,233,238,0.75)",M.beginPath(),M.arc(ne*32+15,55+U*78,1.6,0,7),M.fill();M.fillStyle="#e8b93c";for(let U=0;U<2;U++)M.fillRect(U*128+58,118,12,12);for(let U=0;U<30;U++)M.fillStyle=U%3?"rgba(30,30,34,0.28)":"rgba(200,60,50,0.3)",M.fillRect(g()*S,40+g()*190,24+g()*70,3);for(let U=0;U<700;U++)M.fillStyle="rgba(60,58,52,0.18)",M.fillRect(g()*S,g()*S,3,3);let I=M.createLinearGradient(0,S*0.72,0,S);I.addColorStop(0,"rgba(52,48,40,0)"),I.addColorStop(1,"rgba(52,48,40,0.45)"),M.fillStyle=I,M.fillRect(0,S*0.72,S,S*0.28)}),Ze=new Re({map:dt,roughness:0.62,metalness:0.08,side:ei});for(let M of[-14.3,14.3]){let S=new se(ey(E,A,M,1.02,M<0),Ze);S.castShadow=!0,S.receiveShadow=!0,d.add(S)}{let M=Sn((K,oe)=>{K.fillStyle="#f4f2ec",K.fillRect(0,0,oe,oe),K.fillStyle="#23232b",K.beginPath(),K.arc(oe*0.14,oe*0.5,oe*0.3,0,7),K.fill(),K.fillStyle="#f4f2ec",K.beginPath(),K.arc(oe*0.14,oe*0.5,oe*0.19,0,7),K.fill(),K.fillStyle="#23232b",K.fillRect(oe*0.3,oe*0.3,oe*0.58,oe*0.17),K.fillRect(oe*0.3,oe*0.56,oe*0.4,oe*0.13),K.fillStyle="rgba(35,35,43,0.55)",K.fillRect(0,oe*0.88,oe,oe*0.12);for(let ue=0;ue<500;ue++)K.fillStyle="rgba(80,76,66,0.16)",K.fillRect(g()*oe,g()*oe,3,2)}),I=Math.max(2,Math.round((f==="low"?30:20)/n.total*L)),U=[],z=Math.max(2,Math.round((f==="low"?18:12)/n.total*L)),he=[],Se=(K,oe)=>oe<0&&(K<L*0.06||K>L*0.94);for(let K=0;K<L;K+=I)for(let oe of[-1,1]){if(Se(K,oe))continue;let[ue,We]=F(K,oe*15.15),tt=P(K),lt=6.5;if(Z(ue,We,16)<14.6)continue;if(Z(ue+Math.cos(tt)*lt,We+Math.sin(tt)*lt,16)<14.35)continue;if(Z(ue-Math.cos(tt)*lt,We-Math.sin(tt)*lt,16)<14.35)continue;U.push({idx:K,side:oe,x:ue,y:We})}for(let K=0;K<L;K+=z)for(let oe of[-1,1]){if(Se(K,oe))continue;let[ue,We]=F(K,oe*15.62);if(Z(ue,We,16)<14.9)continue;he.push({idx:K,side:oe,x:ue,y:We})}let Ne=new Dt,Ue=new mn(new Ye(13,1.2,0.12),new Re({map:M,roughness:0.62}),Math.max(1,U.length)),at=["#ffffff","#e8b4b0","#a9c6e8","#f2d492","#a8d8c8","#d8d5cc","#f0c8a0","#b8c4e0"];U.forEach((K,oe)=>{let ue=Math.max(Q(K.idx,15.15),H(K.idx)-0.55);Ne.position.set(K.x,ue+0.6,K.y),Ne.rotation.set(0,-P(K.idx),0),Ne.scale.set(1,1,1),Ne.updateMatrix(),Ue.setMatrixAt(oe,Ne.matrix),Ue.setColorAt(oe,new De(at[(oe+(K.side>0?3:0))%at.length]))}),Ue.count=U.length,Ue.receiveShadow=!0,d.add(Ue);let Ee=new mn(new Ye(0.13,3.2,0.13),new Re({color:"#4a4e58",roughness:0.5,metalness:0.55}),Math.max(1,he.length));he.forEach((K,oe)=>{let ue=Math.max(Q(K.idx,15.62),H(K.idx)-0.6);Ne.position.set(K.x,ue+1.5,K.y),Ne.rotation.set(0,-P(K.idx),0),Ne.scale.set(1,1,1),Ne.updateMatrix(),Ee.setMatrixAt(oe,Ne.matrix)}),Ee.count=he.length,d.add(Ee)}let pt=new pn({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Mt=new se(pf(E,n.lineOffset??[],n.lineZone??[],A,0.2,!1),pt);Mt.renderOrder=2,d.add(Mt);let Yt=new pn({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),W=new se(pf(E,n.lineOffset??[],n.lineZone??[],A,0.3,!0),Yt);W.renderOrder=3,d.add(W);let Ae=new Re({color:"#3a3a44",roughness:0.6}),ge=new Re({color:"#e8e4da",roughness:0.8}),_e=[];for(let M=-70;M<=70;M+=2)_e.push(F(M,-13.5));let Ve=[..._e,...[..._e].reverse()],Ge=new se(ks(Ve,3.4,H(0)+0.02,0,0.06),new Re({map:st,roughness:0.95,color:"#b9b9c2"}));Ge.receiveShadow=!0,d.add(Ge);let mt=E[0],Ut=P(0),gt=new Xt,It=new Re({color:"#2b2e36",roughness:0.65}),Rn=Sn((M,S)=>{M.fillStyle="#141c26",M.fillRect(0,0,S,S);for(let I=0;I<4;I++)for(let U=0;U<10;U++){let ne=g()>0.7,z=6+U*25,he=8+I*62;M.fillStyle=ne?"#9a7a42":["#22303f","#2a3c4e","#1d2a38","#31465c"][Math.floor(g()*4)],M.fillRect(z,he,19,50);let Se=M.createLinearGradient(z,he,z+19,he+50);if(Se.addColorStop(0,"rgba(200,222,244,0.34)"),Se.addColorStop(0.45,"rgba(200,222,244,0.04)"),Se.addColorStop(1,"rgba(200,222,244,0.16)"),M.fillStyle=Se,M.fillRect(z,he,19,50),g()>0.55){M.fillStyle="rgba(226,222,210,0.5)";let Ne=12+g()*26;for(let Ue=0;Ue<Ne;Ue+=4)M.fillRect(z+1,he+Ue,17,2)}if(ne)M.fillStyle="rgba(40,30,18,0.55)",M.fillRect(z+2,he+34,15,16),M.beginPath(),M.arc(z+6+g()*8,he+30,3.4,0,7),M.fill()}M.fillStyle="rgba(10,12,16,0.85)";for(let I=0;I<=4;I++)M.fillRect(0,I*62+2,S,5)},6),$t=88;while($t>44&&!Le(0,-9.9,$t,0,0,9))$t-=8;let Jt=84;while(Jt>40&&!Le(0,-31,Jt,-8,8,19))Jt-=8;let kn=new se(new Ye(Jt*2,10.5,14),It);kn.position.set(0,5.25,-31),kn.castShadow=!0,gt.add(kn),Rn.repeat.set(9,1);let ls=new Re({map:Rn,roughness:0.28,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.15,emissiveMap:Rn}),Ws=new se(new Ye(Jt*2,4.6,0.25),ls);Ws.position.set(0,7.9,-23.85),gt.add(Ws);let cs=new se(new Ye(Jt*2+4,0.35,16),new Re({color:"#454a55",roughness:0.6,metalness:0.25}));cs.position.set(0,10.75,-31),cs.castShadow=!0,gt.add(cs);let Bi=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],Wn=Jt*2/10;for(let M=0;M<10;M++){let S=-Jt+(M+0.5)*Wn,I=new se(new Ye(Wn-3,4.9,0.3),new Re({color:"#101216",roughness:0.85}));I.position.set(S,2.45,-23.85),gt.add(I);let U=new se(new Ye(Wn-3,1.15,0.34),new Re({color:Bi[M],roughness:0.5}));U.position.set(S,5.45,-23.85),gt.add(U);let ne=new se(new Ye(0.14,4.9,0.34),new Re({color:"#3c4048",roughness:0.7}));ne.position.set(S,2.45,-23.83),gt.add(ne);let z=new se(new Ye(Wn-4.5,0.32,0.1),new Re({color:"#3a2c14",emissive:new De("#ffc46b"),emissiveIntensity:1.15}));z.position.set(S,4.45,-23.66),gt.add(z);let he=new se(new Ye(2.6,1.5,0.24),new Re({color:"#23262e",roughness:0.8}));he.position.set(S-Wn*0.22,0.78,-23.68),gt.add(he);let Se=new se(new Ye(0.5,2.1,0.24),new Re({color:"#0c0c0f",roughness:0.95}));Se.position.set(S+Wn*0.3,1.08,-23.68),gt.add(Se);let Ne=new se(new Ye(0.55,6.1,0.55),new Re({color:"#454a55",roughness:0.6,metalness:0.3}));Ne.position.set(S-Wn/2,3.05,-23.7),gt.add(Ne);let Ue=new se(new Ye(Wn-3,0.04,0.28),ge);Ue.position.set(S,0.07,-16.4),gt.add(Ue)}let Nn=Math.min(19,Jt*0.55);while(Nn>7&&!Le(0,-23.4,Nn,0,0,19))Nn-=3;let Vs=as("F1 ANALYSIS · PIT LANE","#101014","#f2f0ea",Nn*2,2.1);Vs.position.set(0,12.15,-23.4),gt.add(Vs);let Xs=new se(new Ye(Nn*2,2.1,0.16),new Re({color:"#101014",roughness:0.6}));Xs.position.set(0,12.15,-23.52),gt.add(Xs);for(let M of[-Nn*0.7,Nn*0.7]){let S=new se(new Ye(0.24,1.6,0.24),Ae);S.position.set(M,10.9,-23.5),gt.add(S)}let Or=new se(new Ye(Jt*2+4,0.55,0.3),new Re({color:"#59606c",roughness:0.55,metalness:0.3}));Or.position.set(0,11.15,-23.15),gt.add(Or);for(let M=0;M<9;M++){let S=new se(new Ye(2.6+g()*2.4,1.1+g()*0.7,2+g()*1.6),new Re({color:["#6a707c","#7c828e","#565c68"][M%3],roughness:0.6,metalness:0.35}));S.position.set(-Jt*0.85+M/8*Jt*1.7,11.45,-33+g()*6),S.castShadow=!0,gt.add(S)}let Dr=new se(new Ye(Jt*2,0.09,0.09),new Re({color:"#9aa0ac",roughness:0.4,metalness:0.65}));Dr.position.set(0,6.35,-23.45),gt.add(Dr);let hs=Jt;while(hs>30&&!Le(0,-20.4,hs,-3.4,3.4,16.4))hs-=6;let C=Sn((M,S)=>{M.fillStyle="#8f8c84",M.fillRect(0,0,S,S);for(let I=0;I<9000;I++){let U=118+Math.floor(g()*44);M.fillStyle=`rgb(${U},${U-3},${U-10})`,M.fillRect(g()*S,g()*S,2,2)}M.fillStyle="rgba(52,50,46,0.65)",M.fillRect(0,0,S,3),M.fillRect(0,0,3,S);for(let I=0;I<16;I++)M.fillStyle="rgba(40,38,34,0.16)",M.beginPath(),M.ellipse(g()*S,g()*S,12+g()*30,5+g()*10,g()*3,0,7),M.fill()},10),q=new se(new Ye(hs*2,0.07,6.8),new Re({map:C,roughness:0.95}));q.position.set(0,0.035,-20.4),q.receiveShadow=!0,gt.add(q);let ee=$t;while(ee>30&&!Le(0,-13.5,ee,-3.4,3.4,9.8))ee-=6;for(let[M,S]of[[-16.75,"#e8e4da"],[-10.35,"#ffd12e"]]){let I=new se(new Ye(ee*2,0.045,0.24),new Re({color:S,roughness:0.8}));I.position.set(0,0.06,M),gt.add(I)}let te=as("60","#f2f0ea","#16161d",1.5,1.5);if(te.position.set(-$t*0.82,2.6,-10.6),te.rotation.y=-Math.PI/2,gt.add(te),Le(0,-47,Jt,-5,5,20)){let M=new se(new Ye(Jt*2,0.06,11),new Re({map:C,color:"#9a978e",roughness:0.97}));M.position.set(0,0.03,-47),M.receiveShadow=!0,gt.add(M);for(let S=0;S<6;S++){let I=-Jt*0.78+S/5*Jt*1.56,U=new Xt,ne=new se(new Ye(11.5,3.3,2.7),new Re({color:Bi[S*2%10],roughness:0.45,metalness:0.15}));ne.position.y=2.15,ne.castShadow=!0,U.add(ne);let z=new se(new Ye(11.54,0.55,2.74),new Re({color:"#f2f0ea",roughness:0.5}));z.position.y=1.15,U.add(z);let he=new se(new Ye(2.4,2.5,2.5),new Re({color:"#22242c",roughness:0.5}));he.position.set(7.1,1.55,0),U.add(he);for(let Se of[-4.2,-2.8,5.6,7.6]){let Ne=new se(new cn(0.52,0.52,0.3,14),new Re({color:"#101013",roughness:0.95}));Ne.rotation.x=Math.PI/2,Ne.position.set(Se,0.52,1.32),U.add(Ne)}U.position.set(I,0,-48.5),gt.add(U)}}let Y=new se(new Ye($t*2,1.05,0.45),new Re({color:"#cfccc2",roughness:0.85}));Y.position.set(0,0.52,-9.9),Y.castShadow=!0,gt.add(Y);let Ie=new se(new Ye($t*2,0.16,0.55),new Re({color:"#c8102e",roughness:0.6}));Ie.position.set(0,1.12,-9.9),gt.add(Ie);for(let M=0;M<=Math.floor($t/4);M++){let S=new se(new Ye(0.22,2.5,0.22),Ae);S.position.set(-$t+M*8,2.2,-9.9),gt.add(S)}let ke=new se(new Ye($t*2,1.7,0.05),new Re({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:ei}));ke.position.set(0,2.5,-9.9),gt.add(ke),gt.position.set(mt[0],H(0),mt[1]),gt.rotation.y=-Ut,d.add(gt);let He=new Xt,Je=new Re({color:"#3a3a44",roughness:0.6}),ht=new Re({color:"#22242c",roughness:0.45,metalness:0.55});for(let M of[-15.4,15.4]){for(let I of[-0.55,0.55]){let U=new se(new Ye(0.32,8.6,0.32),ht);U.position.set(I,4.3,M),U.castShadow=!0,He.add(U)}for(let I=0;I<5;I++){let U=new se(new Ye(1.35,0.14,0.14),ht);U.position.set(0,1+I*1.7,M),U.rotation.z=I%2?0.7:-0.7,He.add(U)}let S=new se(new Ye(1.8,0.7,1.4),new Re({color:"#8f8c82",roughness:0.9}));S.position.set(0,0.35,M),He.add(S)}for(let[M,S]of[[8.35,0],[7.35,0]]){let I=new se(new Ye(0.3,0.3,31.6),ht);I.position.set(0,M,S),I.castShadow=!0,He.add(I)}for(let M=0;M<=12;M++){let S=new se(new Ye(0.13,1.25,0.13),ht);S.position.set(0,7.85,-14.4+M*2.4),S.rotation.x=M%2?0.62:-0.62,He.add(S)}let _t=document.createElement("canvas");_t.width=1024,_t.height=96;{let M=_t.getContext("2d");M.fillStyle="#101014",M.fillRect(0,0,1024,96),M.fillStyle="#e10600",M.fillRect(0,72,1024,24),M.fillStyle="#f2f0ea",M.font="bold 52px sans-serif",M.textAlign="center",M.textBaseline="middle",M.fillText("F1 ANALYSIS",512,38)}let et=new Ni(_t);et.colorSpace=En,et.anisotropy=8;let Ct=new se(new Ye(0.18,1.5,16),new Re({color:"#101014",roughness:0.55}));Ct.position.set(0.32,7.85,0),He.add(Ct);let Bt=new Re({map:et,roughness:0.55}),Ht=new se(new bn(16,1.5),Bt);Ht.rotation.y=-Math.PI/2,Ht.position.set(0.225,7.85,0),He.add(Ht);let on=new se(new bn(16,1.5),Bt);on.rotation.y=Math.PI/2,on.position.set(0.41500000000000004,7.85,0),He.add(on);let Pt=new se(new Ye(0.34,0.85,3.4),new Re({color:"#0c0c10",roughness:0.6}));Pt.position.set(-0.45,6.55,0),He.add(Pt);for(let M=0;M<5;M++){let S=new se(new cn(0.21,0.21,0.1,18),new Re({color:"#2a0505",emissive:new De("#ff1a1a"),emissiveIntensity:0.12}));S.rotation.z=Math.PI/2,S.position.set(-0.66,6.55,-1.28+M*0.64),He.add(S)}{let M=document.createElement("canvas");M.width=128,M.height=512;let S=M.getContext("2d");S.fillStyle="#101014",S.fillRect(0,0,128,512),S.fillStyle="#e10600",S.fillRect(0,0,128,64),S.fillRect(0,448,128,64),S.fillStyle="#f2f0ea",S.font="bold 44px sans-serif",S.textAlign="center",S.save(),S.translate(64,256),S.rotate(-Math.PI/2),S.fillText("F1 ANALYSIS",0,15),S.restore();let I=new Ni(M);I.colorSpace=En,I.anisotropy=8;let U=new Re({map:I,roughness:0.6,side:ei});for(let Ue of[-15.4,15.4]){let at=new se(new bn(1.15,4.6),U);at.rotation.y=-Math.PI/2,at.position.set(-0.78,4.35,Ue),He.add(at)}let ne=document.createElement("canvas");ne.width=256,ne.height=128;let z=ne.getContext("2d");for(let Ue=0;Ue<6;Ue++)for(let at=0;at<12;at++)z.fillStyle=(Ue+at)%2?"#101014":"#f2f0ea",z.fillRect(at*22,Ue*22,22,22);let he=new Ni(ne);he.colorSpace=En;let Se=new se(new bn(3.2,1.6),new Re({map:he,roughness:0.65,side:ei}));Se.rotation.y=-Math.PI/2,Se.position.set(-0.1,9.45,0),He.add(Se);let Ne=new se(new Ye(0.09,1.9,0.09),ht);Ne.position.set(-0.1,9.1,-1.65),He.add(Ne)}for(let M=0;M<10;M++)for(let S=0;S<2;S++){let I=new se(new Ye(0.75,0.06,1.5),new Re({color:(M+S)%2?"#101014":"#f2f0ea",roughness:0.8}));I.position.set(-0.38+S*0.76,0.06,-6.75+M*1.5),He.add(I)}He.position.set(mt[0],H(0),mt[1]),He.rotation.y=-Ut,d.add(He);let nt=new Re({color:"#f2f0ea",roughness:0.8});for(let M=0;M<20;M++){let S=Math.floor(M/2),I=M%2===0?-3.2:3.2,U=18+S*16,ne=Math.round((1-U/n.total)*L)%L,[z,he]=F(ne,I),Se=new Xt;for(let[Ne,Ue,at,Ee]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let K=new se(new Ye(Ne,0.045,Ue),nt);K.position.set(at,0,Ee),Se.add(K)}Se.position.set(z,H(ne)+0.065,he),Se.rotation.y=-P(ne),d.add(Se)}let On=Sn((M,S)=>{M.fillStyle="#26262f",M.fillRect(0,0,S,S);let I=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600","#27a79c","#e8e4da","#3a3f4a","#ff87bc","#64c4ff"],U=["#d9a878","#b87f52","#8a5a38","#eec39a"],ne=S/14;for(let z=0;z<14;z++){let he=z*ne;M.fillStyle=z%2?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.16)",M.fillRect(0,he,S,ne);for(let Se=4;Se<S;Se+=11){if(Se%128>112)continue;if(g()>0.88)continue;let Ne=Se+(g()-0.5)*3;if(M.fillStyle=I[Math.floor(g()*I.length)],M.fillRect(Ne-3.4,he+ne*0.42,6.8,ne*0.52),M.fillStyle=U[Math.floor(g()*U.length)],M.beginPath(),M.arc(Ne,he+ne*0.3,3.1,0,7),M.fill(),g()>0.72)M.fillStyle=I[Math.floor(g()*I.length)],M.fillRect(Ne-3.4,he+ne*0.3-3.4,6.8,2.6)}}for(let z=112;z<S;z+=128)M.fillStyle="rgba(16,16,20,0.75)",M.fillRect(z,0,16,S),M.fillStyle="rgba(210,214,220,0.5)",M.fillRect(z+7,0,2,S)},3,512);On.repeat.set(7,1);let Lt=Sn((M,S)=>{M.fillStyle="#c9ced6",M.fillRect(0,0,S,S);for(let I=0;I<8;I++){let U=M.createLinearGradient(I*S/8,0,(I+1)*S/8,0);U.addColorStop(0,"rgba(70,76,88,0.4)"),U.addColorStop(0.3,"rgba(255,255,255,0.28)"),U.addColorStop(1,"rgba(70,76,88,0.32)"),M.fillStyle=U,M.fillRect(I*S/8,0,S/8,S)}M.fillStyle="rgba(90,96,108,0.5)";for(let I=0;I<4;I++)M.fillRect(0,I*S/4,S,3)},6),_n=[],Vn=(M,S,I)=>{for(let U of[I,I*0.8,I*0.62])for(let ne of[30,35,40,46])for(let z of[0,0.01,-0.01,0.025,-0.025]){let he=Math.floor(M+z*L),Se=S*ne;if(!Le(he,Se,U/2,-6.5,7,19))continue;let Ne=new Xt,Ue=new Re({color:"#565a63",roughness:0.9}),at=new Re({map:On,roughness:0.95});for(let yt=0;yt<5;yt++){let ut=new se(new Ye(U,1.5,2.7),[Ue,Ue,at,Ue,Ue,at]);ut.position.set(0,0.95+yt*1.35,-4.5+yt*2.5),ut.castShadow=!0,Ne.add(ut)}let Ee=new se(new Ye(U,7.8,0.35),Ue);Ee.position.set(0,3.9,6.6),Ne.add(Ee);let K=new se(new Ye(U,1.4,0.3),new Re({color:"#c8102e",roughness:0.6}));K.position.set(0,0.7,-6.1),Ne.add(K);let oe=as("F1 ANALYSIS","#101014","#f2f0ea",Math.min(U*0.62,30),1.15);oe.rotation.y=Math.PI,oe.position.set(0,0.72,-6.28),Ne.add(oe);for(let yt of[-U/2,U/2]){let ut=new se(new Ye(0.35,7.6,13),Ue);ut.position.set(yt,3.8,0.4),Ne.add(ut);let Tt=new se(new Ye(2.6,8.6,3.2),new Re({color:"#6a6e78",roughness:0.85}));Tt.position.set(yt*0.94,4.3,4.6),Tt.castShadow=!0,Ne.add(Tt);let Kt=new se(new Ye(0.7,6.8,0.18),new Re({color:"#22303f",roughness:0.3,metalness:0.3,emissive:new De("#ffd98a"),emissiveIntensity:0.22}));Kt.position.set(yt*0.94,4.4,2.95),Ne.add(Kt)}let ue=new se(new Ye(U+3,0.28,13.5),new Re({map:Lt,roughness:0.5,metalness:0.35}));ue.position.set(0,9.4,0.4),ue.rotation.x=0.045,ue.castShadow=!0,Ne.add(ue);let We=new se(new Ye(U+3,0.55,0.25),new Re({color:"#16161d",roughness:0.6}));We.position.set(0,9.15,-6.3),Ne.add(We);let tt=as("GRANDSTAND","#e10600","#ffffff",Math.min(U*0.5,24),0.95);tt.rotation.y=Math.PI,tt.position.set(0,8.35,-6.32),Ne.add(tt);for(let yt of[-U/2+2,-U/4,0,U/4,U/2-2]){let ut=new se(new Ye(0.38,9.4,0.38),Je);ut.position.set(yt,4.7,6.2),Ne.add(ut);let Tt=new se(new Ye(0.16,0.16,12.4),Je);Tt.position.set(yt,8.55,0.2),Tt.rotation.x=-0.1,Ne.add(Tt)}let lt=["#e10600","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea"];for(let yt=0;yt<6;yt++){let ut=-U/2+3+yt/5*(U-6),Tt=new se(new cn(0.045,0.045,2.6,6),Je);Tt.position.set(ut,10.7,5.6),Ne.add(Tt);let Kt=new se(new bn(1.7,1),new Re({color:lt[yt],roughness:0.8,side:ei}));Kt.position.set(ut+0.87,11.45,5.6),Kt.rotation.y=0.35,Ne.add(Kt)}let[qe,ct]=F(he,Se);Ne.position.set(qe,Q(he,30),ct),Ne.rotation.y=-P(he)+(Se>0?0:Math.PI),hn.add(Ne),_n.push([qe,ct,U/2+9]);return}},hn=new Xt;d.add(hn),Vn(0,1,56),Vn(Math.floor(L*0.3),1,42),Vn(Math.floor(L*0.55),-1,42),Vn(Math.floor(L*0.8),1,42);let ii=f==="low"?130:340,Nt=new mn(new cn(0.2,0.34,2.8,6),new Re({color:"#ffffff",roughness:1}),ii),un=new mn(new Ir(2.3,7.5,8),new Re({color:"#ffffff",roughness:1}),ii),Xn=new mn(new Vo(1.85,1),new Re({color:"#ffffff",roughness:1,flatShading:!0}),ii),it=new Dt,Zt=0,Yn=["#3c6b38","#2f5c33","#4a7a3c","#5d8438","#35663a","#6b8a3c"];for(let M=0;M<ii;M++){let S=0,I=0,U=0,ne=!1;for(let Ue=0;Ue<14&&!ne;Ue++){U=Math.floor(g()*L);let at=(g()>0.5?1:-1)*(30+g()*100);[S,I]=F(U,at),ne=Z(S,I,21)>=20.5}if(!ne)continue;let z=0.7+g()*1.05,he=Q(U,40),Se=g()>0.55;it.position.set(S,he+1.4*z,I),it.scale.set(z,z,z),it.rotation.set(0,g()*Math.PI,(g()-0.5)*0.05),it.updateMatrix(),Nt.setMatrixAt(Zt,it.matrix),Nt.setColorAt(Zt,new De(["#4a3626","#5a4230","#3e2e20"][Zt%3]));let Ne=new De(Yn[Math.floor(g()*Yn.length)]);it.position.set(S,he+(Se?4.6:6)*z,I),it.scale.set(z*(Se?1.25:1),z*(Se?0.62:1),z*(Se?1.25:1)),it.rotation.set(0,g()*Math.PI,0),it.updateMatrix(),un.setMatrixAt(Zt,it.matrix),un.setColorAt(Zt,Ne),it.position.set(S+(g()-0.5)*1.2*z,he+(Se?6.1:8.6)*z,I+(g()-0.5)*1.2*z),it.scale.set(z*(Se?0.95:0.55),z*(Se?0.8:0.9),z*(Se?0.95:0.55)),it.rotation.set(g()*0.6,g()*Math.PI,g()*0.6),it.updateMatrix(),Xn.setMatrixAt(Zt,it.matrix),Xn.setColorAt(Zt,Ne.clone().multiplyScalar(1.18)),Zt++}Nt.count=Zt,un.count=Zt,Xn.count=Zt,un.castShadow=f==="high",Xn.castShadow=f==="high";let yi=new Xt;yi.add(Nt),yi.add(un),yi.add(Xn),d.add(yi);let Vl=new Re({color:"#2a2a33",emissive:new De("#dfeaff"),emissiveIntensity:0}),Xl=28,Hi=[];for(let M=0;M<Xl;M++){let S=Math.floor(M/Xl*L),I=M%2?1:-1;for(let U of[I,-I]){let ne=!1;for(let z of[19.5,23,27]){let[he,Se]=F(S,U*z);if(Z(he,Se,18)<17.5)continue;Hi.push({idx:S,x:he,y:Se,side:U}),ne=!0;break}if(ne)break}}let Ur=new mn(new cn(0.16,0.22,15,6),Je,Math.max(1,Hi.length)),Jo=new mn(new Ye(2.6,1.1,0.35),Vl,Math.max(1,Hi.length));Hi.forEach((M,S)=>{it.position.set(M.x,Q(M.idx,20)+7.5,M.y),it.scale.set(1,1,1),it.rotation.set(0,-P(M.idx),0),it.updateMatrix(),Ur.setMatrixAt(S,it.matrix),it.position.y=Q(M.idx,20)+14.6,it.updateMatrix(),Jo.setMatrixAt(S,it.matrix)}),Ur.count=Hi.length,Jo.count=Hi.length,d.add(Ur),d.add(Jo);let Ys=(M,S,I,U="#16161d",ne="#f2f0ea")=>{let z=Math.floor(M*L)%L,he=0,Se=0,Ne=!1,Ue=S;for(let qe of[S,-S])if([he,Se]=F(z,qe),Z(he,Se,16)>=15){Ne=!0,Ue=qe;break}if(!Ne)return;let at=Math.max(Q(z,Math.abs(Ue)),H(z)-0.5),Ee=P(z),K=-Math.cos(Ee)-Math.sin(Ee)*Math.sign(Ue)*-0.35,oe=-Math.sin(Ee)+Math.cos(Ee)*Math.sign(Ue)*-0.35,ue=Math.atan2(K,oe),We=new Xt;for(let qe of[-1.15,1.15]){let ct=new se(new Ye(0.16,3.6,0.16),Je);ct.position.set(qe,1.8,-0.14),We.add(ct)}let tt=new se(new Ye(3.5,1.85,0.12),new Re({color:"#22242c",roughness:0.6}));tt.position.set(0,4.35,-0.07),tt.castShadow=!0,We.add(tt);let lt=as(I,U,ne,3.4,1.75);lt.position.set(0,4.35,0.01),We.add(lt),We.position.set(he,at,Se),We.rotation.y=ue,d.add(We)};Ys(0.3333333333333333,15.8,"S2"),Ys(0.6666666666666666,15.8,"S3"),Ys(0.995,15.8,"S1");let Yl=[...n.corners??[]].sort((M,S)=>M.apexKmh-S.apexKmh).slice(0,6).map((M)=>({i:M.index,sign:M.sign}));for(let M of Yl)for(let[S,I]of[[150,"150"],[100,"100"],[50,"50"]]){let U=Math.round(S/n.total*L);Ys(((M.i-U)%L+L)%L/L,-M.sign*15.8,I,"#f2f0ea","#16161d")}if(n.drsZone){let M=-9999;n.drsZone.forEach((S,I)=>{let U=n.drsZone?.[(I-1+L)%L];if(S&&!U&&I-M>L*0.1)M=I,Ys(I/L,15.8,"DRS","#0d3d24","#2fbf71")})}let ql=[];{let M=(Ee,K,oe)=>_n.every(([ue,We,tt])=>Math.hypot(ue-Ee,We-K)>tt+oe),S=(Ee,K)=>K<0&&(Ee<L*0.1||Ee>L*0.9);[[0.09,1],[0.21,-1],[0.34,1],[0.47,-1],[0.6,1],[0.73,-1],[0.86,1],[0.96,1]].forEach(([Ee,K],oe)=>{let ue=Math.floor(Ee*L)%L;for(let We of[K,-K]){if(S(ue,We))continue;let tt=!1;for(let lt of[19.5,22.5,26]){let qe=We*lt,[ct,yt]=F(ue,qe);if(!Le(ue,qe,2.9,-1.4,1.4,16.8))continue;if(!M(ct,yt,3))continue;let ut=new Xt,Tt=new se(new Ye(3.1,2.4,2.7),new Re({color:"#7a766c",roughness:0.95}));Tt.position.y=-0.9,ut.add(Tt);let Kt=new se(new Ye(2.8,2.35,2.4),new Re({color:"#e6e1d4",roughness:0.85}));Kt.position.y=1.18,Kt.castShadow=!0,ut.add(Kt);let Vt=new se(new Ye(2.5,0.85,0.14),new Re({color:"#1d2a38",roughness:0.25,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.18}));Vt.position.set(0,1.62,-1.22),ut.add(Vt);let ln=new se(new Ye(3.3,0.22,2.9),new Re({color:"#e8641c",roughness:0.65}));ln.position.y=2.48,ln.castShadow=!0,ut.add(ln);let Wt=as(`M${oe+1}`,"#16161d","#f47600",1.1,0.62);Wt.rotation.y=Math.PI,Wt.position.set(0,0.72,-1.24),ut.add(Wt);let vi=new se(new cn(0.04,0.04,3.4,6),Je);vi.position.set(1.7,1.7,-0.9),ut.add(vi);let Mi=new se(new bn(1.05,0.65),new Re({color:"#f47600",roughness:0.85,side:ei}));Mi.position.set(2.24,3.05,-0.9),Mi.rotation.y=0.4,ut.add(Mi),ut.position.set(ct,Q(ue,lt),yt),ut.rotation.y=-P(ue)+(qe>0?0:Math.PI),d.add(ut),tt=!0;break}if(tt)break}});let U=Sn((Ee,K)=>{Ee.fillStyle="#0d1017",Ee.fillRect(0,0,K,K),Ee.fillStyle="#e10600",Ee.fillRect(14,14,74,34),Ee.fillStyle="#ffffff",Ee.font="bold 24px sans-serif",Ee.textAlign="center",Ee.fillText("LIVE",51,39);let oe=["#e10600","#3671c6","#f47600","#27a79c","#ffd12e","#e8e4da","#64c4ff","#ff87bc"];for(let ue=0;ue<8;ue++)Ee.fillStyle="rgba(255,255,255,0.09)",Ee.fillRect(14,64+ue*22,118,17),Ee.fillStyle=oe[ue],Ee.fillRect(14,64+ue*22,7,17),Ee.fillStyle="rgba(255,255,255,0.75)",Ee.fillRect(30,70+ue*22,52-ue*4,6);Ee.strokeStyle="#f2f0ea",Ee.lineWidth=5,Ee.beginPath(),Ee.moveTo(168,196),Ee.bezierCurveTo(160,120,210,66,238,96),Ee.bezierCurveTo(262,122,226,150,240,186),Ee.bezierCurveTo(248,208,196,216,168,196),Ee.stroke(),Ee.fillStyle="#e10600",Ee.beginPath(),Ee.arc(206,84,7,0,7),Ee.fill(),Ee.fillStyle="rgba(255,255,255,0.85)",Ee.font="bold 19px sans-serif",Ee.textAlign="left",Ee.fillText("F1 ANALYSIS",150,36)});for(let[Ee,K]of[[0.17,1],[0.44,-1],[0.7,1]]){let oe=Math.floor(Ee*L)%L;for(let ue of[K,-K]){if(S(oe,ue))continue;let We=!1;for(let tt of[27,31,36]){let lt=ue*tt,[qe,ct]=F(oe,lt);if(!Le(oe,lt,4.8,-0.6,0.6,23))continue;if(!M(qe,ct,4))continue;let yt=new Xt;for(let ln of[-3.4,3.4]){let Wt=new se(new Ye(0.42,8.6,0.42),Je);Wt.position.set(ln,2.6,0.5),Wt.castShadow=!0,yt.add(Wt)}let ut=new Re({map:U,roughness:0.4,emissive:new De("#ffffff"),emissiveMap:U,emissiveIntensity:0.5});ql.push(ut);let Tt=new Re({color:"#16181f",roughness:0.6}),Kt=new se(new Ye(9.4,5.3,0.4),[Tt,Tt,Tt,Tt,Tt,ut]);Kt.position.y=7.4,Kt.castShadow=!0,yt.add(Kt);let Vt=as("F1 ANALYSIS","#101014","#f2f0ea",6.4,0.85);Vt.rotation.y=Math.PI,Vt.position.set(0,4.35,-0.24),yt.add(Vt),yt.position.set(qe,Q(oe,tt),ct),yt.rotation.y=-P(oe)+(lt>0?0:Math.PI),d.add(yt),We=!0;break}if(We)break}}let z=Math.max(2,Math.round((f==="low"?36:24)/n.total*L)),he=[];for(let Ee=0;Ee<L;Ee+=z)for(let K of[-1,1]){if(S(Ee,K)||g()>0.5)continue;let[oe,ue]=F(Ee,K*17.6),We=P(Ee);if(Z(oe,ue,18)<16.4)continue;if(Z(oe+Math.cos(We)*7.5,ue+Math.sin(We)*7.5,18)<15.9)continue;if(Z(oe-Math.cos(We)*7.5,ue-Math.sin(We)*7.5,18)<15.9)continue;if(!M(oe,ue,-4))continue;he.push({idx:Ee,x:oe,y:ue})}let Se=new mn(new Hs(1,10,7),new Re({color:"#ffffff",roughness:1}),Math.max(1,he.length));he.forEach((Ee,K)=>{it.position.set(Ee.x,Q(Ee.idx,17.6)+0.62,Ee.y),it.rotation.set(0,-P(Ee.idx),0),it.scale.set(5.4+g()*2.2,0.95+g()*0.4,1.15+g()*0.4),it.updateMatrix(),Se.setMatrixAt(K,it.matrix),Se.setColorAt(K,new De(["#2e5c30","#356636","#2a522c","#3d7038"][K%4]))}),Se.count=he.length,Se.receiveShadow=!0,d.add(Se);let Ne=f==="low"?60:150,Ue=new mn(new zo(1,18),new Re({color:"#ffffff",roughness:1,transparent:!0,opacity:0.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),Ne),at=0;for(let Ee=0;Ee<Ne*5&&at<Ne;Ee++){let K=Math.floor(g()*L),oe=19+g()*52,[ue,We]=F(K,(g()>0.5?1:-1)*oe),tt=3+g()*6,lt=2.2+g()*4.5;if(Z(ue,We,30)<15.4+Math.max(tt,lt))continue;it.position.set(ue,Q(K,oe)+0.05,We),it.rotation.set(-Math.PI/2,0,g()*Math.PI),it.scale.set(tt,lt,1),it.updateMatrix(),Ue.setMatrixAt(at,it.matrix),Ue.setColorAt(at,new De(["#2c4f2a","#5d7a38","#7a7a48","#3a6034","#8a7a52"][at%5])),at++}Ue.count=at,Ue.renderOrder=1,d.add(Ue)}let Zo=f==="low"?350:1100,Br=new Float32Array(Zo*3);for(let M=0;M<Zo;M++)Br[M*3]=(g()-0.5)*100,Br[M*3+1]=g()*36,Br[M*3+2]=(g()-0.5)*100;let jo=new Gt;jo.setAttribute("position",new kt(Br,3));let Hr=new Qi(jo,new ji({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));Hr.visible=!1,d.add(Hr);let qs=260,si=new Float32Array(qs*3),zr=new Float32Array(qs*3),Ks=new Float32Array(qs);si.fill(-999);let Qo=new Gt;Qo.setAttribute("position",new kt(si,3));let ea=new ji({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),yf=new Qi(Qo,ea);d.add(yf);let ta=0,Kl=(M,S,I,U,ne,z)=>{let he=ta;ta=(ta+1)%qs,si.set([M,S,I],he*3),zr.set([U,ne,z],he*3),Ks[he]=0.9},na=240,$s=new mn(new bn(2.4,0.42),new pn({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),na);$s.rotation.x=0;let ia=0,sa=0;for(let M=0;M<na;M++)it.position.set(0,-10,0),it.scale.set(1,1,1),it.rotation.set(-Math.PI/2,0,0),it.updateMatrix(),$s.setMatrixAt(M,it.matrix);d.add($s);let en=Ko(h.current.design.body,h.current.design.stripe,h.current.design.wing,!1,h.current.design.number,h.current.design.era??"2026");d.add(en.group);let Cn=null,xi=new Xt,$l=[];for(let M=0;M<8;M++){let S=new se(new Ho(0.26,0.85,3,8),new Re({color:M%2?"#23232c":"#c8102e",roughness:0.8}));S.position.set(-3+M*0.9,0.85,M%2?2.2:-2.2),S.castShadow=!0,xi.add(S),$l.push(S);let I=new se(new cn(0.36,0.36,0.5,14),new Re({color:"#0b0b0d",roughness:0.95}));I.position.set(-3+M*0.9,0.25,M%2?3.1:-3.1),xi.add(I)}xi.visible=!1,d.add(xi);let ra=new nn(50,3.8,0.3,900),qn=Ko("#2e7fd9","#bfe0ff","#1d4e79",!0,h.current.design.number,h.current.design.era??"2026");qn.group.visible=!1,d.add(qn.group);let oa=new Map,aa=!1,Jl=[],xf={leafsDark:{color:"#2f6636",map:null},leafsGreen:{color:"#478a3e",map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},Zl=(M)=>{let S=M.clone(),I=xf[S.name];if(I?.color)S.color.set(I.color);if(I&&I.map===null)S.map=null;if(I?.emissive)S.emissive.set(I.emissive),S.emissiveIntensity=0,Jl.push(S);if(S.name==="net")S.alphaTest=0.3,S.side=ei,S.depthWrite=!0;return S.roughness=Math.max(S.roughness,0.85),S.metalness=0,S},Kn=(M,S,I=!1)=>{if(S.length===0)return;M.updateMatrixWorld(!0);let U=new Tn().setFromObject(M),ne=U.getCenter(new O),z=U.getSize(new O);M.traverse((he)=>{let Se=he;if(!Se.isMesh)return;let Ne=Se.geometry.clone();Ne.applyMatrix4(Se.matrixWorld),Ne.translate(-ne.x,-U.min.y,-ne.z);let Ue=new mn(Ne,Zl(Se.material),S.length),at=new xt,Ee=new Mn,K=new Hn;if(S.forEach((oe,ue)=>{if(K.set(0,oe.rotY,oe.flat?Math.PI/2:0),Ee.setFromEuler(K),at.compose(new O(oe.x,oe.y,oe.z),Ee,new O(oe.scale[0]/z.x,oe.scale[1]/z.y,oe.scale[2]/z.z)),Ue.setMatrixAt(ue,at),oe.tint)Ue.setColorAt(ue,new De(oe.tint))}),Ue.castShadow=I,Ue.receiveShadow=!0,Ue.instanceMatrix.needsUpdate=!0,Ue.instanceColor)Ue.instanceColor.needsUpdate=!0;d.add(Ue)})},oy=(M,S,I,U,ne,z,he)=>{let Se=new Tn().setFromObject(M),Ne=Se.getCenter(new O),Ue=Se.getSize(new O),at=M.clone(!0);at.traverse((K)=>{let oe=K;if(!oe.isMesh)return;oe.castShadow=!0,oe.receiveShadow=!0,oe.material=Zl(oe.material)});let Ee=new Xt;return at.position.set(-Ne.x,-Se.min.y,-Ne.z),Ee.add(at),Ee.scale.set(he[0]/Ue.x,he[1]/Ue.y,he[2]/Ue.z),Ee.position.set(I,U,ne),Ee.rotation.y=z,S.add(Ee),Ee},la=(M,S)=>{if(!_n.every(([he,Se,Ne])=>Math.hypot(he-M,Se-S)>Ne))return!1;let I=M-mt[0],U=S-mt[1],ne=I*Math.cos(Ut)+U*Math.sin(Ut),z=-I*Math.sin(Ut)+U*Math.cos(Ut);if(Math.abs(ne)<92&&z<-17&&z>-42)return!1;return Math.hypot(I,U)>55},ca=f==="low",vf=new Hl,Mf=async(M)=>(await vf.loadAsync(q_(M))).scene;(async()=>{let M=[[Qu,(ue)=>Kn(ue,S.pine,f==="high")],[ef,(ue)=>Kn(ue,S.oak,f==="high")],[tf,(ue)=>Kn(ue,S.def,f==="high")],[nf,(ue)=>Kn(ue,ne)],[sf,(ue)=>Kn(ue,z)],[af,(ue)=>Kn(ue,he)],[rf,(ue)=>Kn(ue,Ue.red)],[of,(ue)=>Kn(ue,Ue.white)],[Zu,(ue)=>Kn(ue,at)],[ju,(ue)=>Kn(ue,Ee)],[lf,(ue)=>{Kn(ue,K),Ur.visible=!1}]],S={pine:[],oak:[],def:[]},I=ca?130:310,U=0;for(let ue=0;ue<3400&&U<I;ue++){let We=Math.floor(g()*L),tt=g()>0.5?1:-1,[lt,qe]=F(We,tt*(32+g()*84)),ct=2+Math.floor(g()*5);for(let yt=0;yt<ct&&U<I;yt++){let ut=lt+(g()-0.5)*20,Tt=qe+(g()-0.5)*20;if(Z(ut,Tt,21)<20||!la(ut,Tt))continue;let Kt=g(),Vt=Kt<0.46?"pine":Kt<0.8?"oak":"def",ln=Vt==="pine"?8+g()*6:Vt==="oak"?6.5+g()*4.5:7+g()*5,Wt=(Vt==="pine"?ln*0.36:ln*0.52)*(0.85+g()*0.4);S[Vt].push({x:ut,y:Q(We,34),z:Tt,rotY:g()*Math.PI*2,scale:[Wt,ln,Wt*(0.85+g()*0.3)],tint:["#ffffff","#e8f2e2","#d4e6cc","#cfe0c2","#e2ecc8","#f4ecd8","#e8d8b0"][Math.floor(g()*7)]}),U++}}let ne=[];for(let ue=0;ue<1000&&ne.length<(ca?55:135);ue++){let We=Math.floor(g()*L),[tt,lt]=F(We,(g()>0.5?1:-1)*(18+g()*30));if(Z(tt,lt,18)<16.5||!la(tt,lt))continue;let qe=1+g()*1.3;ne.push({x:tt,y:Q(We,22),z:lt,rotY:g()*Math.PI*2,scale:[qe*(1.5+g()*0.7),qe,qe*(1.5+g()*0.7)],tint:["#ffffff","#dceccf","#c8deb8","#eef0d8"][Math.floor(g()*4)]})}let z=[];for(let ue=0;ue<500&&z.length<44;ue++){let We=Math.floor(g()*L),[tt,lt]=F(We,(g()>0.5?1:-1)*(20+g()*48));if(Z(tt,lt,18)<17||!la(tt,lt))continue;let qe=0.7+g()*1.2;z.push({x:tt,y:Q(We,26),z:lt,rotY:g()*Math.PI*2,scale:[qe*(2.2+g()*1.2),qe,qe*(2.6+g()*1.4)],tint:["#ffffff","#d8d2c6","#c2bcb0","#e6e0d2"][Math.floor(g()*4)]})}let he=[],Se=ca?14:9,Ne=Math.max(2,Math.round(Se/n.total*L));for(let ue=0;ue<L;ue+=Ne)for(let We of[-15.5,15.5]){if(We<0&&(ue<L*0.045||ue>L*0.955))continue;let[tt,lt]=F(ue,We),qe=P(ue),ct=(Se+0.4)/2;if(Z(tt,lt,16)<14.6)continue;if(Z(tt+Math.cos(qe)*ct,lt+Math.sin(qe)*ct,16)<14.2)continue;if(Z(tt-Math.cos(qe)*ct,lt-Math.sin(qe)*ct,16)<14.2)continue;he.push({x:tt,y:Q(ue,15.5),z:lt,rotY:-P(ue),scale:[Se+0.4,2.6,0.25]})}let Ue={red:[],white:[]},at=[],Ee=[];for(let ue of Yl){let We=-ue.sign,tt=Math.max(1,Math.round(4.2/n.total*L)),lt=0;for(let qe=-9;qe<=9;qe++){let ct=ue.i+qe*tt,[yt,ut]=F(ct,We*12.9);if(Z(yt,ut,14)>=11.8)Ue[lt++%2?"white":"red"].push({x:yt,y:Q(ct,12.9),z:ut,rotY:-P(ct),scale:[4.3,0.55,0.45]})}for(let qe=-1;qe<=1;qe++){let ct=ue.i+qe*Math.max(1,Math.round(7/n.total*L)),[yt,ut]=F(ct,-We*9.4);if(Z(yt,ut,12)>=8.6)at.push({x:yt,y:Q(ct,9.4),z:ut,rotY:g()*Math.PI,scale:[0.5,0.58,0.5]})}for(let qe=0;qe<5;qe++){let ct=ue.i+(qe-2)*Math.max(1,Math.round(3.2/n.total*L)),[yt,ut]=F(ct,We*14.1);if(Z(yt,ut,15)<12.6)continue;for(let Tt=0;Tt<3;Tt++)Ee.push({x:yt,y:Q(ct,14.1)+0.21+Tt*0.42,z:ut,rotY:g()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(qe+Tt)%3]})}}let K=Hi.map((ue)=>({x:ue.x,y:Q(ue.idx,20),z:ue.y,rotY:-P(ue.idx)+(ue.side>0?Math.PI:0),scale:[2.4,15,1.3]})),oe=await Promise.allSettled(M.map(async([ue,We])=>{let tt=await Mf(ue);if(!aa)We(tt)}));if(!aa&&oe.some((ue)=>ue.status==="fulfilled")){if(S.pine.length+S.oak.length+S.def.length>0)yi.visible=!1;ha=""}})();let bf=(M,S)=>{let I=ry[M];d.background=new De(S&&M==="day"?"#5d6b78":I.bg);let U={day:["#4f86bd","#d7e5f0"],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[ne,z]=U[M];if(ve.top.value.set(S&&M==="day"?"#54626e":ne),ve.horizon.value.set(S&&M==="day"?"#93a1ab":z),Ce.forEach((Se,Ne)=>{Se.opacity=(M==="night"?0.1:S?0.85:0.58)*(Ne===0?1:0.72),Se.color.set(M==="sunset"?"#f0b28a":M==="night"?"#5a6a86":S?"#8b98a3":"#ffffff")}),M==="sunset")ce.position.set(B-1650,190,ie+620),ce.scale.set(760,760,1),V.color.set("#ff8a3c"),V.opacity=S?0.12:0.95;else if(M==="night")ce.position.set(B+1150,780,ie-900),ce.scale.set(240,240,1),V.color.set("#cfe0f4"),V.opacity=S?0.08:0.85;else ce.position.set(B+1250,640,ie+700),ce.scale.set(560,560,1),V.color.set("#fff3d0"),V.opacity=S?0.1:0.95;let he={day:["#dfe8ff","#3d4f36"],sunset:["#8a6474","#33281f"],night:["#2c3d63","#0d1016"]};b.color.set(S&&M==="day"?"#aebac4":he[M][0]),b.groundColor.set(he[M][1]);for(let Se of ql)Se.emissiveIntensity=M==="night"?1.15:M==="sunset"?0.8:0.5;ft.roughness=S?0.34:0.96,ft.metalness=S?0.32:0.02,ft.color.set(S?"#8d939e":"#ffffff"),d.fog=new Fo(d.background,I.fog[0],I.fog[1]),b.intensity=I.hemi*(S?0.8:1),_.intensity=I.sun*(S?0.45:1),_.color.set(I.sunColor),m.toneMappingExposure=I.exposure,d.environmentIntensity=M==="day"?S?0.35:0.55:M==="sunset"?0.4:0.22,Vl.emissiveIntensity=M==="night"?2.4:M==="sunset"?1.1:0;for(let Se of Jl)Se.emissiveIntensity=M==="night"?1.6:M==="sunset"?0.8:0.05;ls.emissiveIntensity=M==="day"?0.15:0.9,y.intensity=M==="night"?900:M==="sunset"?350:0},ha="",Gr=()=>{let M=u.clientWidth||640,S=u.clientHeight||400;m.setSize(M,S,!1),v.aspect=M/S,v.updateProjectionMatrix()};if(Gr(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return m.render(d,v),m.domElement.toDataURL("image/png")}catch{return null}};let jl=new ResizeObserver(Gr);jl.observe(u);let zi=new O(B,60,ie+80),Js=new O(B,1,ie),ua=0,Ql=performance.now(),ec="",fa=0,kr=0,da=0,tc=(M)=>{ua=requestAnimationFrame(tc);let S=Math.min(0.05,Math.max(0,(M-Ql)/1000));Ql=M;let I=h.current,U=I.timeOfDay??"day",ne=`${U}-${I.rain}`;if(ne!==ha)ha=ne,bf(U,I.rain);if((I.quality??"auto")==="auto"&&S>0){if(fa+=S,kr+=1,da+=S,da>2&&kr>20){let K=kr/fa;if(K<38&&p>1){if(p=Math.max(1,p-0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),Gr(),p<=1.25)m.shadowMap.enabled=!1,_.castShadow=!1}else if(K>57&&p<2)p=Math.min(2,p+0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),Gr();fa=0,kr=0,da=0}}{let K=I.racingLineLevel??"full",oe=I.racingLine!==!1;if(Mt.visible=oe&&K!=="braking",W.visible=oe&&K==="braking",pt.vertexColors=K!=="minimal",pt.color.set(K==="minimal"?"#f2f0ea":"#ffffff"),pt.opacity=K==="minimal"?0.38:0.78,K!==ec)ec=K,pt.needsUpdate=!0}let z=i.current;if(z){let K=Math.hypot(z.vx,z.vy),oe=z.arc!==void 0?j(z.arc):fe(z.x,z.y),ue=Math.atan(Math.max(-0.12,Math.min(0.12,z.grade??re(z.arc??0))));en.group.position.set(z.x,oe+0.05,z.y),$o(en.group,z.heading,ue,-(z.steer??0)*Math.min(0.05,K*0.0006));for(let je of en.frontWheels)je.rotation.y=-(z.steer??0)*0.42;for(let je of en.extraFront)je.rotation.y=-(z.steer??0)*0.42;for(let je of en.allWheels)je.rotation.y+=K*S/0.36;en.glbSpin+=K*S/0.35;for(let je of en.extraSpin)je.rotation.z=-en.glbSpin;for(let je of en.glbWheels){if(je.front)je.wrap.rotation.y=-(z.steer??0)*0.42;je.node.rotation.x=en.glbSpin}en.steering.rotation.x=-(z.steer??0)*1.9,en.drsFlap.rotation.z=z.drsOpen?0.55:0.08;let We=I.brakingRef?.current??!1;for(let je of en.brakeGlow)je.emissiveIntensity+=((We&&K>12?2.6:0)-je.emissiveIntensity)*Math.min(1,S*9);en.rainLight.emissiveIntensity=I.rain?Math.sin(M/130)>0?3:0.2:0;let tt=cf[z.compound??"medium"]??"#ffd12e",lt=z.tyreTemp??95;for(let je of en.compoundRings)if(je.color.set(tt),lt>114)je.emissive.set("#ff4400"),je.emissiveIntensity=Math.min(1.6,(lt-114)*0.08);else if(lt<82)je.emissive.set("#2255aa"),je.emissiveIntensity=Math.min(0.9,(82-lt)*0.04);else je.emissiveIntensity=0;let qe=Math.cos(z.heading),ct=Math.sin(z.heading);if((I.throttleRef?.current??!1)&&K<14||z.offTrack){ea.color.set(z.offTrack?"#a3916b":"#d8d5cc");for(let je=0;je<2;je++)Kl(z.x-qe*2+(g()-0.5),oe+0.4,z.y-ct*2+(g()-0.5),-qe*3+(g()-0.5)*2,1.6+g(),-ct*3+(g()-0.5)*2)}else if(I.rain&&K>18){ea.color.set("#bcd2e8");for(let je=0;je<3;je++)Kl(z.x-qe*2.4+(g()-0.5)*1.4,oe+0.5,z.y-ct*2.4+(g()-0.5)*1.4,-qe*K*0.22,2.4+g()*2,-ct*K*0.22)}if(sa-=S,sa<=0&&K>16&&(Math.abs(z.steer??0)>0.62||We)){sa=0.05;for(let je of[-0.85,0.85]){let yn=ia;ia=(ia+1)%na,it.position.set(z.x-qe*1.95-ct*je,oe+0.075,z.y-ct*1.95+qe*je),it.scale.set(1,1,1),it.rotation.set(-Math.PI/2,0,z.heading),it.updateMatrix(),$s.setMatrixAt(yn,it.matrix)}$s.instanceMatrix.needsUpdate=!0}let ut=z.steer??0,Tt=I.cameraMode==="tv",Kt=(Tt?15.5:7.4+K*0.016)*(I.cameraDistance??1),Vt=(Tt?6.8:2.3+K*0.005)*(I.cameraHeight??1),ln=Tt?0:-ut*Math.min(1.3,K*0.018),Wt=new O(z.x+z.vx*0.06-qe*Kt-ct*ln,oe+Vt,z.y+z.vy*0.06-ct*Kt+qe*ln);for(let je of[1,0.78,0.58,0.4]){let yn=z.x+(Wt.x-z.x)*je,Pn=z.y+(Wt.z-z.y)*je;if(Z(yn,Pn,20)<=13||je===0.4){Wt.x=yn,Wt.z=Pn,Wt.y=oe+Vt*(0.55+0.45*je);break}}Wt.y=Math.max(Wt.y,fe(Wt.x,Wt.z)+Vt*0.8);let vi=Tt?11:8.5+K*0.11,Mi=Tt?0:ut*Math.min(4,K*0.05),Zs=z.x+qe*vi-ct*Mi,js=z.y+ct*vi+qe*Mi,nc=new O(Zs,fe(Zs,js)+0.85,js);if(zi.distanceTo(Wt)>18||zi.distanceTo(new O(z.x,oe,z.y))<4.2)zi.copy(Wt),Js.copy(nc);zi.lerp(Wt,1-Math.exp(-S*(5.2+K*0.05))),v.position.copy(zi),v.up.set(0,1,0);let pa=(z.offTrack?0.04:0.01)*Math.min(1,K/55);if(pa>0.004&&!I.photoMode&&!Tt)v.position.y+=Math.sin(M/31)*pa,v.position.x+=Math.sin(M/47)*pa*0.6;Js.lerp(nc,1-Math.exp(-S*7.5)),v.lookAt(Js);let ic=u.clientWidth/Math.max(1,u.clientHeight),sc=Tt?44:ic>1.9?52:ic>1.35?56:64,rc=I.fovEffect===!1?sc:sc+Math.min(8,K*0.09);if(Math.abs(v.fov-rc)>0.05)v.fov+=(rc-v.fov)*(1-Math.exp(-S*2.2)),v.updateProjectionMatrix();if((I.cameraMode==="cockpit"||I.cameraMode==="nose"||I.cameraMode==="pod")&&!I.photoMode){let je=I.cameraMode==="nose"?{fwd:2.2,up:0.78,lat:0,lookUp:0.52,fov:60}:I.cameraMode==="pod"?{fwd:-0.55,up:1.66,lat:0,lookUp:0.72,fov:56}:{fwd:0.2,up:1.42,lat:0.14,lookUp:0.78,fov:62},yn=(z.offTrack?0.03:0.008)*Math.min(1,K/50);v.position.set(z.x+qe*je.fwd-ct*ut*je.lat,oe+je.up+Math.sin(M/29)*yn,z.y+ct*je.fwd+qe*ut*je.lat),v.up.set(0,1,0);let Pn=z.x+qe*45-ct*ut*5,us=z.y+ct*45+qe*ut*5;v.lookAt(Pn,fe(Pn,us)+je.lookUp,us),zi.copy(v.position),Js.set(Pn,fe(Pn,us)+je.lookUp,us);let oc=I.fovEffect===!1?je.fov:je.fov+Math.min(5,K*0.06);if(Math.abs(v.fov-oc)>0.05)v.fov+=(oc-v.fov)*(1-Math.exp(-S*2.2)),v.updateProjectionMatrix()}if(I.photoMode&&I.photoRef){let je=I.photoRef.current.orbit,yn=Math.cos(je.el)*Math.cos(je.az)*je.dist,Pn=Math.cos(je.el)*Math.sin(je.az)*je.dist,us=Math.sin(je.el)*je.dist;if(v.position.set(z.x+yn,oe+0.8+us,z.y+Pn),v.lookAt(z.x,oe+0.8,z.y),zi.copy(v.position),Js.set(z.x,oe+0.8,z.y),Math.abs(v.fov-55)>0.05)v.fov=55,v.updateProjectionMatrix()}let Sf=I.pitTimerRef?.current??0;if(xi.visible=Sf>0,xi.visible)xi.position.set(z.x,oe,z.y),xi.rotation.y=-z.heading,$l.forEach((je,yn)=>{je.position.y=0.85+Math.abs(Math.sin(M/130+yn*1.3))*0.16});let bi=I.remoteRef?.current;if(bi&&Date.now()-bi.ts<4000){if(!Cn)Cn=Ko(bi.color,"#f2f0ea","#16161d"),d.add(Cn.group);Cn.group.visible=!0,Cn.group.position.set(bi.x,fe(bi.x,bi.y)+0.05,bi.y),$o(Cn.group,bi.h,0,0),Cn.glbSpin+=S*16;for(let je of Cn.extraSpin)je.rotation.z=-Cn.glbSpin;for(let je of Cn.glbWheels)je.node.rotation.x=Cn.glbSpin}else if(Cn)Cn.group.visible=!1;if(_.position.set(z.x+(U==="sunset"?-140:90),oe+(U==="sunset"?42:130),z.y+50),_.target.position.set(z.x,oe,z.y),y.position.set(z.x,oe+26,z.y),Hr.visible=I.rain,I.rain){Hr.position.set(z.x,oe,z.y);let je=jo.attributes.position;for(let yn=0;yn<Zo;yn++){let Pn=je.getY(yn)-S*48;if(Pn<0)Pn=36;je.setY(yn,Pn)}je.needsUpdate=!0}}let he=!1;for(let K=0;K<qs;K++){if((Ks[K]??0)<=0)continue;if(Ks[K]=(Ks[K]??0)-S,he=!0,(Ks[K]??0)<=0){si.set([-999,-999,-999],K*3);continue}si[K*3]=(si[K*3]??0)+(zr[K*3]??0)*S,si[K*3+1]=(si[K*3+1]??0)+(zr[K*3+1]??0)*S,si[K*3+2]=(si[K*3+2]??0)+(zr[K*3+2]??0)*S}if(he)Qo.attributes.position.needsUpdate=!0;let Se=I.showAi?[...s.current,...I.safetyCarRef?.current?[I.safetyCarRef.current]:[]]:[],Ne=new Set;for(let K of Se){Ne.add(K.code);let oe=oa.get(K.code);if(!oe){let Vt=K.safetyCar?"2026":I.design.aiMixedEras?hf[[...K.code].reduce((ln,Wt)=>ln+Wt.charCodeAt(0),0)%hf.length]:I.design.era??"2026";if(oe=Ko(K.color,K.safetyCar?"#ff7a00":"#f2f0ea","#16161d",!1,K.safetyCar?"":K.code,Vt),K.safetyCar){let ln=new se(new Ye(0.55,0.16,1.15),new Re({color:"#16161d",roughness:0.6}));ln.position.set(-0.1,1.18,0),oe.group.add(ln);let Wt=oe.group;oe.scLightMats=["#ff7a00","#ffd12e"].map((vi,Mi)=>{let Zs=new Re({color:vi,emissive:new De(vi),emissiveIntensity:2.4,roughness:0.35}),js=new se(new Ye(0.42,0.2,0.42),Zs);return js.position.set(-0.1,1.34,Mi===0?-0.3:0.3),Wt.add(js),Zs})}oa.set(K.code,oe),d.add(oe.group)}if(K.safetyCar&&oe.scLightMats){let Vt=Math.sin(M/110)>0;oe.scLightMats[0].emissiveIntensity=Vt?3.2:0.25,oe.scLightMats[1].emissiveIntensity=Vt?0.25:3.2}let ue=(K.arc%1+1)%1*L,We=Math.floor(ue)%L,tt=(We+1)%L,lt=ue-Math.floor(ue),qe=E[We],ct=E[tt],yt=Math.atan2(ct[1]-qe[1],ct[0]-qe[0]),ut=-Math.sin(yt),Tt=Math.cos(yt);oe.group.visible=!0,oe.group.position.set(qe[0]+(ct[0]-qe[0])*lt+ut*K.lane,j(K.arc)+0.05,qe[1]+(ct[1]-qe[1])*lt+Tt*K.lane),$o(oe.group,yt,Math.atan(Math.max(-0.12,Math.min(0.12,re(K.arc)))),0),oe.glbSpin+=S*16;for(let Vt of oe.extraSpin)Vt.rotation.z=-oe.glbSpin;for(let Vt of oe.glbWheels)Vt.node.rotation.x=oe.glbSpin;let Kt=cf[K.compound??"medium"]??"#ffd12e";for(let Vt of oe.compoundRings)Vt.color.set(Kt);oe.rainLight.emissiveIntensity=I.rain?Math.sin(M/130+We)>0?3:0.2:0}for(let[K,oe]of oa)if(!Ne.has(K))oe.group.visible=!1;let Ue=o.current,at=a.current;if(I.showGhost&&Ue&&at!==null&&Ue.samples.length>1){let K=at%Ue.best,oe=0,ue=Ue.samples.length-1;while(oe<ue){let tt=Math.floor((oe+ue)/2);if((Ue.samples[tt]?.t??0)<K)oe=tt+1;else ue=tt}let We=Ue.samples[oe];if(We){qn.group.visible=!0,qn.group.position.set(We.x,fe(We.x,We.y)+0.05,We.y),$o(qn.group,We.h,0,0),qn.glbSpin+=S*16;for(let tt of qn.extraSpin)tt.rotation.z=-qn.glbSpin;for(let tt of qn.glbWheels)tt.node.rotation.x=qn.glbSpin}}else qn.group.visible=!1;m.render(d,v);let Ee=i.current;if(Ee&&I.showMirror&&!I.photoMode&&u.clientWidth>420){let K=Math.cos(Ee.heading),oe=Math.sin(Ee.heading),ue=Ee.arc!==void 0?j(Ee.arc):fe(Ee.x,Ee.y);ra.position.set(Ee.x+K*0.4,ue+1.45,Ee.y+oe*0.4),ra.lookAt(Ee.x-K*60,ue+0.9,Ee.y-oe*60);let{clientWidth:We,clientHeight:tt}=u,lt=Math.min(148,Math.floor(We*0.165)),qe=Math.floor(lt/3.8),ct=Math.floor((We-lt)/2),yt=tt-qe-8,ut=en.group.visible;en.group.visible=!1,m.setScissorTest(!0),m.setScissor(ct,yt,lt,qe),m.setViewport(ct,yt,lt,qe),m.render(d,ra),m.setScissorTest(!1),m.setViewport(0,0,We,tt),en.group.visible=ut}};return ua=requestAnimationFrame(tc),()=>{if(aa=!0,h.current.photoRef)h.current.photoRef.current.capture=null;K_.clear(),cancelAnimationFrame(ua),jl.disconnect(),m.dispose(),d.traverse((M)=>{if(M instanceof se||M instanceof Qi||M instanceof Rr){let S=M;S.geometry?.dispose();let I=S.material;if(Array.isArray(I))I.forEach((U)=>U.dispose());else I?.dispose()}}),u.removeChild(m.domElement)}},[n]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${n.name}`,role:"img"})}export{zy as Drive3D};
