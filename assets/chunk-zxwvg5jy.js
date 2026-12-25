import{n,r,e}from"./main-xycm56s5.js";var Qh=2;var eu=0,Qo=1,Pn=2;var tu=4;var Ys=1000,nu=1001,iu=1002,wl=1003,su=1004;var ru=1005;var ea=1006,ou=1007;var Al=1008;var au=2300,Rl=2301;var lu=0,ta=1,Hr=2;var In="srgb",fi="srgb-linear";class hs{addEventListener(t,i){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(i)===-1)s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(i);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hc=1234567,Ar=Math.PI/180,Ws=180/Math.PI;function Xn(){let t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(Mn[t&255]+Mn[t>>8&255]+Mn[t>>16&255]+Mn[t>>24&255]+"-"+Mn[i&255]+Mn[i>>8&255]+"-"+Mn[i>>16&15|64]+Mn[i>>24&255]+"-"+Mn[s&63|128]+Mn[s>>8&255]+"-"+Mn[s>>16&255]+Mn[s>>24&255]+Mn[o&255]+Mn[o>>8&255]+Mn[o>>16&255]+Mn[o>>24&255]).toLowerCase()}function cn(t,i,s){return Math.max(i,Math.min(s,t))}function Cl(t,i){return(t%i+i)%i}function nf(t,i,s,o,a){return o+(t-i)*(a-o)/(s-i)}function sf(t,i,s){if(t!==i)return(s-t)/(i-t);else return 0}function Rr(t,i,s){return(1-s)*t+s*i}function rf(t,i,s,o){return Rr(t,i,1-Math.exp(-s*o))}function of(t,i=1){return i-Math.abs(Cl(t,i*2)-i)}function af(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*(3-2*t)}function lf(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*t*(t*(t*6-15)+10)}function cf(t,i){return t+Math.floor(Math.random()*(i-t+1))}function hf(t,i){return t+Math.random()*(i-t)}function uf(t){return t*(0.5-Math.random())}function df(t){if(t!==void 0)Hc=t;let i=Hc+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}function ff(t){return t*Ar}function pf(t){return t*Ws}function mf(t){return(t&t-1)===0&&t!==0}function gf(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function yf(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function _f(t,i,s,o,a){let{cos:l,sin:h}=Math,c=l(s/2),d=h(s/2),u=l((i+o)/2),p=h((i+o)/2),m=l((i-o)/2),f=h((i-o)/2),_=l((o-i)/2),E=h((o-i)/2);switch(a){case"XYX":t.set(c*p,d*m,d*f,c*u);break;case"YZY":t.set(d*f,c*p,d*m,c*u);break;case"ZXZ":t.set(d*m,d*f,c*p,c*u);break;case"XZX":t.set(c*p,d*E,d*_,c*u);break;case"YXY":t.set(d*_,c*p,d*E,c*u);break;case"ZYZ":t.set(d*E,d*_,c*p,c*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function oi(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Xt(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var cu={DEG2RAD:Ar,RAD2DEG:Ws,generateUUID:Xn,clamp:cn,euclideanModulo:Cl,mapLinear:nf,inverseLerp:sf,lerp:Rr,damp:rf,pingpong:of,smoothstep:af,smootherstep:lf,randInt:cf,randFloat:hf,randFloatSpread:uf,seededRandom:df,degToRad:ff,radToDeg:pf,isPowerOfTwo:mf,ceilPowerOfTwo:gf,floorPowerOfTwo:yf,setQuaternionFromProperEuler:_f,normalize:Xt,denormalize:oi};class Pe{constructor(t=0,i=0){Pe.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,s=this.y,o=t.elements;return this.x=o[0]*i+o[3]*s+o[6],this.y=o[1]*i+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(cn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let s=Math.cos(i),o=Math.sin(i),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class St{constructor(t,i,s,o,a,l,h,c,d){if(St.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,h,c,d)}set(t,i,s,o,a,l,h,c,d){let u=this.elements;return u[0]=t,u[1]=o,u[2]=h,u[3]=i,u[4]=a,u[5]=c,u[6]=s,u[7]=l,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],h=s[3],c=s[6],d=s[1],u=s[4],p=s[7],m=s[2],f=s[5],_=s[8],E=o[0],S=o[3],y=o[6],x=o[1],C=o[4],b=o[7],D=o[2],M=o[5],O=o[8];return a[0]=l*E+h*x+c*D,a[3]=l*S+h*C+c*M,a[6]=l*y+h*b+c*O,a[1]=d*E+u*x+p*D,a[4]=d*S+u*C+p*M,a[7]=d*y+u*b+p*O,a[2]=m*E+f*x+_*D,a[5]=m*S+f*C+_*M,a[8]=m*y+f*b+_*O,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],h=t[5],c=t[6],d=t[7],u=t[8];return i*l*u-i*h*d-s*a*u+s*h*c+o*a*d-o*l*c}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],h=t[5],c=t[6],d=t[7],u=t[8],p=u*l-h*d,m=h*c-u*a,f=d*a-l*c,_=i*p+s*m+o*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/_;return t[0]=p*E,t[1]=(o*d-u*s)*E,t[2]=(h*s-o*l)*E,t[3]=m*E,t[4]=(u*i-o*c)*E,t[5]=(o*a-h*i)*E,t[6]=f*E,t[7]=(s*c-d*i)*E,t[8]=(l*i-s*a)*E,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,o,a,l,h){let c=Math.cos(a),d=Math.sin(a);return this.set(s*c,s*d,-s*(c*l+d*h)+l+t,-o*d,o*c,-o*(-d*l+c*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(Ga.makeScale(t,i)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,i){return this.premultiply(Ga.makeTranslation(t,i)),this}makeTranslation(t,i){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,i,0,0,1);return this}makeRotation(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<9;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Ga=new St;function hu(t){for(let i=t.length-1;i>=0;--i)if(t[i]>=65535)return!0;return!1}function Fr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function xf(){let t=Fr("canvas");return t.style.display="block",t}var Bc={};function Tr(t){if(t in Bc)return;Bc[t]=!0,console.warn(t)}function Mf(t,i,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(i,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function bf(t){let i=t.elements;i[2]=0.5*i[2]+0.5*i[3],i[6]=0.5*i[6]+0.5*i[7],i[10]=0.5*i[10]+0.5*i[11],i[14]=0.5*i[14]+0.5*i[15]}function vf(t){let i=t.elements;if(i[11]===-1)i[10]=-i[10]-1,i[14]=-i[14];else i[10]=-i[10],i[14]=-i[14]+1}var It={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,i,s){if(this.enabled===!1||i===s||!i||!s)return t;if(this.spaces[i].transfer==="srgb")t.r=Si(t.r),t.g=Si(t.g),t.b=Si(t.b);if(this.spaces[i].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[i].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=ks(t.r),t.g=ks(t.g),t.b=ks(t.b);return t},fromWorkingColorSpace:function(t,i){return this.convert(t,this.workingColorSpace,i)},toWorkingColorSpace:function(t,i){return this.convert(t,i,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,i=this.workingColorSpace){return t.fromArray(this.spaces[i].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,i,s){return t.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Si(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ks(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var zc=[0.64,0.33,0.3,0.6,0.15,0.06],Gc=[0.2126,0.7152,0.0722],kc=[0.3127,0.329],Wc=new St().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Vc=new St().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);It.define({["srgb-linear"]:{primaries:zc,whitePoint:kc,transfer:"linear",toXYZ:Wc,fromXYZ:Vc,luminanceCoefficients:Gc,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:zc,whitePoint:kc,transfer:"srgb",toXYZ:Wc,fromXYZ:Vc,luminanceCoefficients:Gc,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var vs;class uu{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{if(vs===void 0)vs=Fr("canvas");vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);i=vs}if(i.width>2048||i.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",0.6);else return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=Fr("canvas");i.width=t.width,i.height=t.height;let s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Si(a[l]/255)*255;return s.putImageData(o,0,0),i}else if(t.data){let i=t.data.slice(0);for(let s=0;s<i.length;s++)if(i instanceof Uint8Array||i instanceof Uint8ClampedArray)i[s]=Math.floor(Si(i[s]/255)*255);else i[s]=Si(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Ef=0;class Pl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,h=o.length;l<h;l++)if(o[l].isDataTexture)a.push(ka(o[l].image));else a.push(ka(o[l]))}else a=ka(o);s.url=a}if(!i)t.images[this.uuid]=s;return s}}function ka(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return uu.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Sf=0;class sn extends hs{constructor(t=sn.DEFAULT_IMAGE,i=sn.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,h=1023,c=1009,d=sn.DEFAULT_ANISOTROPY,u=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Xn(),this.name="",this.source=new Pl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!i)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=300;sn.DEFAULT_ANISOTROPY=1;class kt{constructor(t=0,i=0,s=0,o=1){kt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,o){return this.x=t,this.y=i,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*i+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*i+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*i+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*i+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);if(i<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/i,this.y=t.y/i,this.z=t.z/i;return this}setAxisAngleFromRotationMatrix(t){let i,s,o,a,l=0.01,h=0.1,c=t.elements,d=c[0],u=c[4],p=c[8],m=c[1],f=c[5],_=c[9],E=c[2],S=c[6],y=c[10];if(Math.abs(u-m)<0.01&&Math.abs(p-E)<0.01&&Math.abs(_-S)<0.01){if(Math.abs(u+m)<0.1&&Math.abs(p+E)<0.1&&Math.abs(_+S)<0.1&&Math.abs(d+f+y-3)<0.1)return this.set(1,0,0,0),this;i=Math.PI;let C=(d+1)/2,b=(f+1)/2,D=(y+1)/2,M=(u+m)/4,O=(p+E)/4,A=(_+S)/4;if(C>b&&C>D)if(C<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(C),o=M/s,a=O/s;else if(b>D)if(b<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(b),s=M/o,a=A/o;else if(D<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(D),s=O/a,o=A/a;return this.set(s,o,a,i),this}let x=Math.sqrt((S-_)*(S-_)+(p-E)*(p-E)+(m-u)*(m-u));if(Math.abs(x)<0.001)x=1;return this.x=(S-_)/x,this.y=(p-E)/x,this.z=(m-u)/x,this.w=Math.acos((d+f+y-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class du extends hs{constructor(t=1,i=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new kt(0,0,t,i),this.scissorTest=!1,this.viewport=new kt(0,0,t,i);let o={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new sn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let h=0;h<l;h++)this.textures[h]=a.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=i,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let i=Object.assign({},t.texture.image);if(this.texture.source=new Pl(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends du{constructor(t=1,i=1,s={}){super(t,i,s);this.isWebGLRenderTarget=!0}}class Il extends sn{constructor(t=null,i=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fu extends sn{constructor(t=null,i=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn{constructor(t=0,i=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=o}static slerpFlat(t,i,s,o,a,l,h){let c=s[o+0],d=s[o+1],u=s[o+2],p=s[o+3],m=a[l+0],f=a[l+1],_=a[l+2],E=a[l+3];if(h===0){t[i+0]=c,t[i+1]=d,t[i+2]=u,t[i+3]=p;return}if(h===1){t[i+0]=m,t[i+1]=f,t[i+2]=_,t[i+3]=E;return}if(p!==E||c!==m||d!==f||u!==_){let S=1-h,y=c*m+d*f+u*_+p*E,x=y>=0?1:-1,C=1-y*y;if(C>Number.EPSILON){let D=Math.sqrt(C),M=Math.atan2(D,y*x);S=Math.sin(S*M)/D,h=Math.sin(h*M)/D}let b=h*x;if(c=c*S+m*b,d=d*S+f*b,u=u*S+_*b,p=p*S+E*b,S===1-h){let D=1/Math.sqrt(c*c+d*d+u*u+p*p);c*=D,d*=D,u*=D,p*=D}}t[i]=c,t[i+1]=d,t[i+2]=u,t[i+3]=p}static multiplyQuaternionsFlat(t,i,s,o,a,l){let h=s[o],c=s[o+1],d=s[o+2],u=s[o+3],p=a[l],m=a[l+1],f=a[l+2],_=a[l+3];return t[i]=h*_+u*p+c*f-d*m,t[i+1]=c*_+u*m+d*p-h*f,t[i+2]=d*_+u*f+h*m-c*p,t[i+3]=u*_-h*p-c*m-d*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,o){return this._x=t,this._y=i,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:h,sin:c}=Math,d=h(s/2),u=h(o/2),p=h(a/2),m=c(s/2),f=c(o/2),_=c(a/2);switch(l){case"XYZ":this._x=m*u*p+d*f*_,this._y=d*f*p-m*u*_,this._z=d*u*_+m*f*p,this._w=d*u*p-m*f*_;break;case"YXZ":this._x=m*u*p+d*f*_,this._y=d*f*p-m*u*_,this._z=d*u*_-m*f*p,this._w=d*u*p+m*f*_;break;case"ZXY":this._x=m*u*p-d*f*_,this._y=d*f*p+m*u*_,this._z=d*u*_+m*f*p,this._w=d*u*p-m*f*_;break;case"ZYX":this._x=m*u*p-d*f*_,this._y=d*f*p+m*u*_,this._z=d*u*_-m*f*p,this._w=d*u*p+m*f*_;break;case"YZX":this._x=m*u*p+d*f*_,this._y=d*f*p+m*u*_,this._z=d*u*_-m*f*p,this._w=d*u*p-m*f*_;break;case"XZY":this._x=m*u*p-d*f*_,this._y=d*f*p-m*u*_,this._z=d*u*_+m*f*p,this._w=d*u*p+m*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(i===!0)this._onChangeCallback();return this}setFromAxisAngle(t,i){let s=i/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],d=i[2],u=i[6],p=i[10],m=s+h+p;if(m>0){let f=0.5/Math.sqrt(m+1);this._w=0.25/f,this._x=(u-c)*f,this._y=(a-d)*f,this._z=(l-o)*f}else if(s>h&&s>p){let f=2*Math.sqrt(1+s-h-p);this._w=(u-c)/f,this._x=0.25*f,this._y=(o+l)/f,this._z=(a+d)/f}else if(h>p){let f=2*Math.sqrt(1+h-s-p);this._w=(a-d)/f,this._x=(o+l)/f,this._y=0.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+p-s-h);this._w=(l-o)/f,this._x=(a+d)/f,this._y=(c+u)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,i){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,i/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:h,_y:c,_z:d,_w:u}=i;return this._x=s*u+l*h+o*d-a*c,this._y=o*u+l*c+a*h-s*d,this._z=a*u+l*d+s*c-o*h,this._w=l*u-s*h-o*c-a*d,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,h=l*t._w+s*t._x+o*t._y+a*t._z;if(h<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h;else this.copy(t);if(h>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let c=1-h*h;if(c<=Number.EPSILON){let f=1-i;return this._w=f*l+i*this._w,this._x=f*s+i*this._x,this._y=f*o+i*this._y,this._z=f*a+i*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,h),p=Math.sin((1-i)*u)/d,m=Math.sin(i*u)/d;return this._w=l*p+this._w*m,this._x=s*p+this._x*m,this._y=o*p+this._y*m,this._z=a*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(i),a*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,i=0,s=0){H.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){if(s===void 0)s=this.z;return this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Xc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[3]*s+a[6]*o,this.y=a[1]*i+a[4]*s+a[7]*o,this.z=a[2]*i+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*i+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*i+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*i+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*i+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let i=this.x,s=this.y,o=this.z,{x:a,y:l,z:h,w:c}=t,d=2*(l*o-h*s),u=2*(h*i-a*o),p=2*(a*s-l*i);return this.x=i+c*d+l*p-h*u,this.y=s+c*u+h*d-a*p,this.z=o+c*p+a*u-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[4]*s+a[8]*o,this.y=a[1]*i+a[5]*s+a[9]*o,this.z=a[2]*i+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let{x:s,y:o,z:a}=t,{x:l,y:h,z:c}=i;return this.x=o*c-a*h,this.y=a*l-s*c,this.z=s*h-o*l,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(cn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return i*i+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){let o=Math.sin(i)*t;return this.x=o*Math.sin(s),this.y=Math.cos(i)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=o,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Wa=new H,Xc=new Rn;class Ln{constructor(t=new H(1/0,1/0,1/0),i=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ii.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ii.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let s=ii.copy(i).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(i===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,h=a.count;l<h;l++){if(t.isMesh===!0)t.getVertexPosition(l,ii);else ii.fromBufferAttribute(a,l);ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();mo.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();mo.copy(s.boundingBox)}mo.applyMatrix4(t.matrixWorld),this.union(mo)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;if(t.normal.x>0)i=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else i=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),go.subVectors(this.max,pr),Es.subVectors(t.a,pr),Ss.subVectors(t.b,pr),Ts.subVectors(t.c,pr),Fi.subVectors(Ss,Es),Di.subVectors(Ts,Ss),es.subVectors(Es,Ts);let i=[0,-Fi.z,Fi.y,0,-Di.z,Di.y,0,-es.z,es.y,Fi.z,0,-Fi.x,Di.z,0,-Di.x,es.z,0,-es.x,-Fi.y,Fi.x,0,-Di.y,Di.x,0,-es.y,es.x,0];if(!Va(i,Es,Ss,Ts,go))return!1;if(i=[1,0,0,0,1,0,0,0,1],!Va(i,Es,Ss,Ts,go))return!1;return yo.crossVectors(Fi,Di),i=[yo.x,yo.y,yo.z],Va(i,Es,Ss,Ts,go)}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(ii).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return _i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var _i=[new H,new H,new H,new H,new H,new H,new H,new H],ii=new H,mo=new Ln,Es=new H,Ss=new H,Ts=new H,Fi=new H,Di=new H,es=new H,pr=new H,go=new H,yo=new H,ts=new H;function Va(t,i,s,o,a){for(let l=0,h=t.length-3;l<=h;l+=3){ts.fromArray(t,l);let c=a.x*Math.abs(ts.x)+a.y*Math.abs(ts.y)+a.z*Math.abs(ts.z),d=i.dot(ts),u=s.dot(ts),p=o.dot(ts);if(Math.max(-Math.max(d,u,p),Math.min(d,u,p))>c)return!1}return!0}var Tf=new Ln,mr=new H,Xa=new H;class qn{constructor(t=new H,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let s=this.center;if(i!==void 0)s.copy(i);else Tf.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let s=this.center.distanceToSquared(t);if(i.copy(t),s>this.radius*this.radius)i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center);return i}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let i=mr.lengthSq();if(i>this.radius*this.radius){let s=Math.sqrt(i),o=(s-this.radius)*0.5;this.center.addScaledVector(mr,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Xa)),this.expandByPoint(mr.copy(t.center).sub(Xa));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var xi=new H,Ya=new H,_o=new H,Oi=new H,qa=new H,xo=new H,Ka=new H;class Br{constructor(t=new H,i=new H(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let s=i.dot(this.direction);if(s<0)return i.copy(this.origin);return i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=xi.subVectors(t,this.origin).dot(this.direction);if(i<0)return this.origin.distanceToSquared(t);return xi.copy(this.origin).addScaledVector(this.direction,i),xi.distanceToSquared(t)}distanceSqToSegment(t,i,s,o){Ya.copy(t).add(i).multiplyScalar(0.5),_o.copy(i).sub(t).normalize(),Oi.copy(this.origin).sub(Ya);let a=t.distanceTo(i)*0.5,l=-this.direction.dot(_o),h=Oi.dot(this.direction),c=-Oi.dot(_o),d=Oi.lengthSq(),u=Math.abs(1-l*l),p,m,f,_;if(u>0)if(p=l*c-h,m=l*h-c,_=a*u,p>=0)if(m>=-_)if(m<=_){let E=1/u;p*=E,m*=E,f=p*(p+l*m+2*h)+m*(l*p+m+2*c)+d}else m=a,p=Math.max(0,-(l*m+h)),f=-p*p+m*(m+2*c)+d;else m=-a,p=Math.max(0,-(l*m+h)),f=-p*p+m*(m+2*c)+d;else if(m<=-_)p=Math.max(0,-(-l*a+h)),m=p>0?-a:Math.min(Math.max(-a,-c),a),f=-p*p+m*(m+2*c)+d;else if(m<=_)p=0,m=Math.min(Math.max(-a,-c),a),f=m*(m+2*c)+d;else p=Math.max(0,-(l*a+h)),m=p>0?a:Math.min(Math.max(-a,-c),a),f=-p*p+m*(m+2*c)+d;else m=l>0?-a:a,p=Math.max(0,-(l*m+h)),f=-p*p+m*(m+2*c)+d;if(s)s.copy(this.origin).addScaledVector(this.direction,p);if(o)o.copy(Ya).addScaledVector(_o,m);return f}intersectSphere(t,i){xi.subVectors(t.center,this.origin);let s=xi.dot(this.direction),o=xi.dot(xi)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),h=s-l,c=s+l;if(c<0)return null;if(h<0)return this.at(c,i);return this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);if(i===0)return!0;if(t.normal.dot(this.direction)*i<0)return!0;return!1}intersectBox(t,i){let s,o,a,l,h,c,d=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,m=this.origin;if(d>=0)s=(t.min.x-m.x)*d,o=(t.max.x-m.x)*d;else s=(t.max.x-m.x)*d,o=(t.min.x-m.x)*d;if(u>=0)a=(t.min.y-m.y)*u,l=(t.max.y-m.y)*u;else a=(t.max.y-m.y)*u,l=(t.min.y-m.y)*u;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(p>=0)h=(t.min.z-m.z)*p,c=(t.max.z-m.z)*p;else h=(t.max.z-m.z)*p,c=(t.min.z-m.z)*p;if(s>c||h>o)return null;if(h>s||s!==s)s=h;if(c<o||o!==o)o=c;if(o<0)return null;return this.at(s>=0?s:o,i)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,i,s,o,a){qa.subVectors(i,t),xo.subVectors(s,t),Ka.crossVectors(qa,xo);let l=this.direction.dot(Ka),h;if(l>0){if(o)return null;h=1}else if(l<0)h=-1,l=-l;else return null;Oi.subVectors(this.origin,t);let c=h*this.direction.dot(xo.crossVectors(Oi,xo));if(c<0)return null;let d=h*this.direction.dot(qa.cross(Oi));if(d<0)return null;if(c+d>l)return null;let u=-h*Oi.dot(Ka);if(u<0)return null;return this.at(u/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(t,i,s,o,a,l,h,c,d,u,p,m,f,_,E,S){if(vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,h,c,d,u,p,m,f,_,E,S)}set(t,i,s,o,a,l,h,c,d,u,p,m,f,_,E,S){let y=this.elements;return y[0]=t,y[4]=i,y[8]=s,y[12]=o,y[1]=a,y[5]=l,y[9]=h,y[13]=c,y[2]=d,y[6]=u,y[10]=p,y[14]=m,y[3]=f,y[7]=_,y[11]=E,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){let i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,s=t.elements,o=1/ws.setFromMatrixColumn(t,0).length(),a=1/ws.setFromMatrixColumn(t,1).length(),l=1/ws.setFromMatrixColumn(t,2).length();return i[0]=s[0]*o,i[1]=s[1]*o,i[2]=s[2]*o,i[3]=0,i[4]=s[4]*a,i[5]=s[5]*a,i[6]=s[6]*a,i[7]=0,i[8]=s[8]*l,i[9]=s[9]*l,i[10]=s[10]*l,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),h=Math.sin(s),c=Math.cos(o),d=Math.sin(o),u=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let m=l*u,f=l*p,_=h*u,E=h*p;i[0]=c*u,i[4]=-c*p,i[8]=d,i[1]=f+_*d,i[5]=m-E*d,i[9]=-h*c,i[2]=E-m*d,i[6]=_+f*d,i[10]=l*c}else if(t.order==="YXZ"){let m=c*u,f=c*p,_=d*u,E=d*p;i[0]=m+E*h,i[4]=_*h-f,i[8]=l*d,i[1]=l*p,i[5]=l*u,i[9]=-h,i[2]=f*h-_,i[6]=E+m*h,i[10]=l*c}else if(t.order==="ZXY"){let m=c*u,f=c*p,_=d*u,E=d*p;i[0]=m-E*h,i[4]=-l*p,i[8]=_+f*h,i[1]=f+_*h,i[5]=l*u,i[9]=E-m*h,i[2]=-l*d,i[6]=h,i[10]=l*c}else if(t.order==="ZYX"){let m=l*u,f=l*p,_=h*u,E=h*p;i[0]=c*u,i[4]=_*d-f,i[8]=m*d+E,i[1]=c*p,i[5]=E*d+m,i[9]=f*d-_,i[2]=-d,i[6]=h*c,i[10]=l*c}else if(t.order==="YZX"){let m=l*c,f=l*d,_=h*c,E=h*d;i[0]=c*u,i[4]=E-m*p,i[8]=_*p+f,i[1]=p,i[5]=l*u,i[9]=-h*u,i[2]=-d*u,i[6]=f*p+_,i[10]=m-E*p}else if(t.order==="XZY"){let m=l*c,f=l*d,_=h*c,E=h*d;i[0]=c*u,i[4]=-p,i[8]=d*u,i[1]=m*p+E,i[5]=l*u,i[9]=f*p-_,i[2]=_*p-f,i[6]=h*u,i[10]=E*p+m}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wf,t,Af)}lookAt(t,i,s){let o=this.elements;if(Un.subVectors(t,i),Un.lengthSq()===0)Un.z=1;if(Un.normalize(),Ni.crossVectors(s,Un),Ni.lengthSq()===0){if(Math.abs(s.z)===1)Un.x+=0.0001;else Un.z+=0.0001;Un.normalize(),Ni.crossVectors(s,Un)}return Ni.normalize(),Mo.crossVectors(Un,Ni),o[0]=Ni.x,o[4]=Mo.x,o[8]=Un.x,o[1]=Ni.y,o[5]=Mo.y,o[9]=Un.y,o[2]=Ni.z,o[6]=Mo.z,o[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],h=s[4],c=s[8],d=s[12],u=s[1],p=s[5],m=s[9],f=s[13],_=s[2],E=s[6],S=s[10],y=s[14],x=s[3],C=s[7],b=s[11],D=s[15],M=o[0],O=o[4],A=o[8],X=o[12],w=o[1],L=o[5],k=o[9],ie=o[13],ce=o[2],pe=o[6],ve=o[10],oe=o[14],Re=o[3],le=o[7],Ye=o[11],Ae=o[15];return a[0]=l*M+h*w+c*ce+d*Re,a[4]=l*O+h*L+c*pe+d*le,a[8]=l*A+h*k+c*ve+d*Ye,a[12]=l*X+h*ie+c*oe+d*Ae,a[1]=u*M+p*w+m*ce+f*Re,a[5]=u*O+p*L+m*pe+f*le,a[9]=u*A+p*k+m*ve+f*Ye,a[13]=u*X+p*ie+m*oe+f*Ae,a[2]=_*M+E*w+S*ce+y*Re,a[6]=_*O+E*L+S*pe+y*le,a[10]=_*A+E*k+S*ve+y*Ye,a[14]=_*X+E*ie+S*oe+y*Ae,a[3]=x*M+C*w+b*ce+D*Re,a[7]=x*O+C*L+b*pe+D*le,a[11]=x*A+C*k+b*ve+D*Ye,a[15]=x*X+C*ie+b*oe+D*Ae,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[4],o=t[8],a=t[12],l=t[1],h=t[5],c=t[9],d=t[13],u=t[2],p=t[6],m=t[10],f=t[14],_=t[3],E=t[7],S=t[11],y=t[15];return _*(+a*c*p-o*d*p-a*h*m+s*d*m+o*h*f-s*c*f)+E*(+i*c*f-i*d*m+a*l*m-o*l*f+o*d*u-a*c*u)+S*(+i*d*p-i*h*f-a*l*p+s*l*f+a*h*u-s*d*u)+y*(-o*h*u-i*c*p+i*h*m+o*l*p-s*l*m+s*c*u)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=i,o[14]=s;return this}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],h=t[5],c=t[6],d=t[7],u=t[8],p=t[9],m=t[10],f=t[11],_=t[12],E=t[13],S=t[14],y=t[15],x=p*S*d-E*m*d+E*c*f-h*S*f-p*c*y+h*m*y,C=_*m*d-u*S*d-_*c*f+l*S*f+u*c*y-l*m*y,b=u*E*d-_*p*d+_*h*f-l*E*f-u*h*y+l*p*y,D=_*p*c-u*E*c-_*h*m+l*E*m+u*h*S-l*p*S,M=i*x+s*C+o*b+a*D;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/M;return t[0]=x*O,t[1]=(E*m*a-p*S*a-E*o*f+s*S*f+p*o*y-s*m*y)*O,t[2]=(h*S*a-E*c*a+E*o*d-s*S*d-h*o*y+s*c*y)*O,t[3]=(p*c*a-h*m*a-p*o*d+s*m*d+h*o*f-s*c*f)*O,t[4]=C*O,t[5]=(u*S*a-_*m*a+_*o*f-i*S*f-u*o*y+i*m*y)*O,t[6]=(_*c*a-l*S*a-_*o*d+i*S*d+l*o*y-i*c*y)*O,t[7]=(l*m*a-u*c*a+u*o*d-i*m*d-l*o*f+i*c*f)*O,t[8]=b*O,t[9]=(_*p*a-u*E*a-_*s*f+i*E*f+u*s*y-i*p*y)*O,t[10]=(l*E*a-_*h*a+_*s*d-i*E*d-l*s*y+i*h*y)*O,t[11]=(u*h*a-l*p*a-u*s*d+i*p*d+l*s*f-i*h*f)*O,t[12]=D*O,t[13]=(u*E*o-_*p*o+_*s*m-i*E*m-u*s*S+i*p*S)*O,t[14]=(_*h*o-l*E*o-_*s*c+i*E*c+l*s*S-i*h*S)*O,t[15]=(l*p*o-u*h*o+u*s*c-i*p*c-l*s*m+i*h*m)*O,this}scale(t){let i=this.elements,{x:s,y:o,z:a}=t;return i[0]*=s,i[4]*=o,i[8]*=a,i[1]*=s,i[5]*=o,i[9]*=a,i[2]*=s,i[6]*=o,i[10]*=a,i[3]*=s,i[7]*=o,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,o))}makeTranslation(t,i,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let s=Math.cos(i),o=Math.sin(i),a=1-s,{x:l,y:h,z:c}=t,d=a*l,u=a*h;return this.set(d*l+s,d*h-o*c,d*c+o*h,0,d*h+o*c,u*h+s,u*c-o*l,0,d*c-o*h,u*c+o*l,a*c*c+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,i,o,1,0,0,0,0,1),this}compose(t,i,s){let o=this.elements,{_x:a,_y:l,_z:h,_w:c}=i,d=a+a,u=l+l,p=h+h,m=a*d,f=a*u,_=a*p,E=l*u,S=l*p,y=h*p,x=c*d,C=c*u,b=c*p,{x:D,y:M,z:O}=s;return o[0]=(1-(E+y))*D,o[1]=(f+b)*D,o[2]=(_-C)*D,o[3]=0,o[4]=(f-b)*M,o[5]=(1-(m+y))*M,o[6]=(S+x)*M,o[7]=0,o[8]=(_+C)*O,o[9]=(S-x)*O,o[10]=(1-(m+E))*O,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,i,s){let o=this.elements,a=ws.set(o[0],o[1],o[2]).length(),l=ws.set(o[4],o[5],o[6]).length(),h=ws.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],si.copy(this);let d=1/a,u=1/l,p=1/h;return si.elements[0]*=d,si.elements[1]*=d,si.elements[2]*=d,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=p,si.elements[9]*=p,si.elements[10]*=p,i.setFromRotationMatrix(si),s.x=a,s.y=l,s.z=h,this}makePerspective(t,i,s,o,a,l,h=2000){let c=this.elements,d=2*a/(i-t),u=2*a/(s-o),p=(i+t)/(i-t),m=(s+o)/(s-o),f,_;if(h===2000)f=-(l+a)/(l-a),_=-2*l*a/(l-a);else if(h===2001)f=-l/(l-a),_=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,s,o,a,l,h=2000){let c=this.elements,d=1/(i-t),u=1/(s-o),p=1/(l-a),m=(i+t)*d,f=(s+o)*u,_,E;if(h===2000)_=(l+a)*p,E=-2*p;else if(h===2001)_=a*p,E=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=E,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<16;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}var ws=new H,si=new vt,wf=new H(0,0,0),Af=new H(1,1,1),Ni=new H,Mo=new H,Un=new H,Yc=new vt,qc=new Rn;class Yn{constructor(t=0,i=0,s=0,o=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,o=this._order){return this._x=t,this._y=i,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],h=o[8],c=o[1],d=o[5],u=o[9],p=o[2],m=o[6],f=o[10];switch(i){case"XYZ":if(this._y=Math.asin(cn(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-u,f),this._z=Math.atan2(-l,a);else this._x=Math.atan2(m,d),this._z=0;break;case"YXZ":if(this._x=Math.asin(-cn(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(h,f),this._z=Math.atan2(c,d);else this._y=Math.atan2(-p,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(cn(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-p,f),this._z=Math.atan2(-l,d);else this._y=0,this._z=Math.atan2(c,a);break;case"ZYX":if(this._y=Math.asin(-cn(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(m,f),this._z=Math.atan2(c,a);else this._x=0,this._z=Math.atan2(-l,d);break;case"YZX":if(this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-u,d),this._y=Math.atan2(-p,a);else this._x=0,this._y=Math.atan2(h,f);break;case"XZY":if(this._z=Math.asin(-cn(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(m,d),this._y=Math.atan2(h,a);else this._x=Math.atan2(-u,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}if(this._order=i,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,i,s){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Rf=0,Kc=new H,As=new Rn,Mi=new vt,bo=new H,gr=new H,Cf=new H,Pf=new Rn,$c=new H(1,0,0),Jc=new H(0,1,0),Zc=new H(0,0,1),jc={type:"added"},If={type:"removed"},Rs={type:"childadded",child:null},$a={type:"childremoved",child:null};class Bt extends hs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();let t=new H,i=new Yn,s=new Rn,o=new H(1,1,1);function a(){s.setFromEuler(i,!1)}function l(){i.setFromQuaternion(s,void 0,!1)}i._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new vt},normalMatrix:{value:new St}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return As.setFromAxisAngle(t,i),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,i){return As.setFromAxisAngle(t,i),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,i){return Kc.copy(t).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,i,s){if(t.isVector3)bo.copy(t);else bo.set(t,i,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Mi.lookAt(gr,bo,this.up);else Mi.lookAt(bo,gr,this.up);if(this.quaternion.setFromRotationMatrix(Mi),o)Mi.extractRotation(o.matrixWorld),As.setFromRotationMatrix(Mi),this.quaternion.premultiply(As.invert())}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let i=this.children.indexOf(t);if(i!==-1)t.parent=null,this.children.splice(i,1),t.dispatchEvent(If),$a.child=t,this.dispatchEvent($a),$a.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld);return t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,i);if(l!==void 0)return l}return}getObjectsByProperty(t,i,s=[]){if(this[t]===i)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverseVisible(t)}traverseAncestors(t){let i=this.parent;if(i!==null)t(i),i.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t==="string",s={};if(i)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((h)=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(h,c){if(h[c.uuid]===void 0)h[c.uuid]=c.toJSON(t);return c.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let c=h.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let p=c[d];a(t.shapes,p)}else a(t.shapes,c)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let c=0,d=this.material.length;c<d;c++)h.push(a(t.materials,this.material[c]));o.material=h}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){let c=this.animations[h];o.animations.push(a(t.animations,c))}}if(i){let h=l(t.geometries),c=l(t.materials),d=l(t.textures),u=l(t.images),p=l(t.shapes),m=l(t.skeletons),f=l(t.animations),_=l(t.nodes);if(h.length>0)s.geometries=h;if(c.length>0)s.materials=c;if(d.length>0)s.textures=d;if(u.length>0)s.images=u;if(p.length>0)s.shapes=p;if(m.length>0)s.skeletons=m;if(f.length>0)s.animations=f;if(_.length>0)s.nodes=_}return s.object=o,s;function l(h){let c=[];for(let d in h){let u=h[d];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Bt.DEFAULT_UP=new H(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new H,bi=new H,Ja=new H,vi=new H,Cs=new H,Ps=new H,Qc=new H,Za=new H,ja=new H,Qa=new H,el=new kt,tl=new kt,nl=new kt;class Vn{constructor(t=new H,i=new H,s=new H){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,o){o.subVectors(s,i),ri.subVectors(t,i),o.cross(ri);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,i,s,o,a){ri.subVectors(o,i),bi.subVectors(s,i),Ja.subVectors(t,i);let l=ri.dot(ri),h=ri.dot(bi),c=ri.dot(Ja),d=bi.dot(bi),u=bi.dot(Ja),p=l*d-h*h;if(p===0)return a.set(0,0,0),null;let m=1/p,f=(d*c-h*u)*m,_=(l*u-h*c)*m;return a.set(1-f-_,_,f)}static containsPoint(t,i,s,o){if(this.getBarycoord(t,i,s,o,vi)===null)return!1;return vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,i,s,o,a,l,h,c){if(this.getBarycoord(t,i,s,o,vi)===null){if(c.x=0,c.y=0,"z"in c)c.z=0;if("w"in c)c.w=0;return null}return c.setScalar(0),c.addScaledVector(a,vi.x),c.addScaledVector(l,vi.y),c.addScaledVector(h,vi.z),c}static getInterpolatedAttribute(t,i,s,o,a,l){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(t,i),tl.fromBufferAttribute(t,s),nl.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(el,a.x),l.addScaledVector(tl,a.y),l.addScaledVector(nl,a.z),l}static isFrontFacing(t,i,s,o){return ri.subVectors(s,i),bi.subVectors(t,i),ri.cross(bi).dot(o)<0?!0:!1}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,o){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,i,s,o){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ri.cross(bi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Vn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,o,a){return Vn.getInterpolation(t,this.a,this.b,this.c,i,s,o,a)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let s=this.a,o=this.b,a=this.c,l,h;Cs.subVectors(o,s),Ps.subVectors(a,s),Za.subVectors(t,s);let c=Cs.dot(Za),d=Ps.dot(Za);if(c<=0&&d<=0)return i.copy(s);ja.subVectors(t,o);let u=Cs.dot(ja),p=Ps.dot(ja);if(u>=0&&p<=u)return i.copy(o);let m=c*p-u*d;if(m<=0&&c>=0&&u<=0)return l=c/(c-u),i.copy(s).addScaledVector(Cs,l);Qa.subVectors(t,a);let f=Cs.dot(Qa),_=Ps.dot(Qa);if(_>=0&&f<=_)return i.copy(a);let E=f*d-c*_;if(E<=0&&d>=0&&_<=0)return h=d/(d-_),i.copy(s).addScaledVector(Ps,h);let S=u*_-f*p;if(S<=0&&p-u>=0&&f-_>=0)return Qc.subVectors(a,o),h=(p-u)/(p-u+(f-_)),i.copy(o).addScaledVector(Qc,h);let y=1/(S+E+m);return l=E*y,h=m*y,i.copy(s).addScaledVector(Cs,l).addScaledVector(Ps,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},vo={h:0,s:0,l:0};function il(t,i,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(i-t)*6*s;if(s<0.5)return i;if(s<0.6666666666666666)return t+(i-t)*6*(0.6666666666666666-s);return t}class De{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,It.toWorkingColorSpace(this,i),this}setRGB(t,i,s,o=It.workingColorSpace){return this.r=t,this.g=i,this.b=s,It.toWorkingColorSpace(this,o),this}setHSL(t,i,s,o=It.workingColorSpace){if(t=Cl(t,1),i=cn(i,0,1),s=cn(s,0,1),i===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+i):s+i-s*i,l=2*s-a;this.r=il(l,a,t+0.3333333333333333),this.g=il(l,a,t),this.b=il(l,a,t-0.3333333333333333)}return It.toWorkingColorSpace(this,o),this}setStyle(t,i="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],h=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,i);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,i);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,i);else if(l===6)return this.setHex(parseInt(a,16),i);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i="srgb"){let s=pu[t.toLowerCase()];if(s!==void 0)this.setHex(s,i);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return It.fromWorkingColorSpace(bn.copy(this),t),Math.round(cn(bn.r*255,0,255))*65536+Math.round(cn(bn.g*255,0,255))*256+Math.round(cn(bn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=It.workingColorSpace){It.fromWorkingColorSpace(bn.copy(this),i);let{r:s,g:o,b:a}=bn,l=Math.max(s,o,a),h=Math.min(s,o,a),c,d,u=(h+l)/2;if(h===l)c=0,d=0;else{let p=l-h;switch(d=u<=0.5?p/(l+h):p/(2-l-h),l){case s:c=(o-a)/p+(o<a?6:0);break;case o:c=(a-s)/p+2;break;case a:c=(s-o)/p+4;break}c/=6}return t.h=c,t.s=d,t.l=u,t}getRGB(t,i=It.workingColorSpace){return It.fromWorkingColorSpace(bn.copy(this),i),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t="srgb"){It.fromWorkingColorSpace(bn.copy(this),t);let{r:i,g:s,b:o}=bn;if(t!=="srgb")return`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,i,s){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+i,Ui.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ui),t.getHSL(vo);let s=Rr(Ui.h,vo.h,i),o=Rr(Ui.s,vo.s,i),a=Rr(Ui.l,vo.l,i);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*i+a[3]*s+a[6]*o,this.g=a[1]*i+a[4]*s+a[7]*o,this.b=a[2]*i+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var bn=new De;De.NAMES=pu;var Lf=0;class Bn extends hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Xn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let i in t){let s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let o=this[i];if(o===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[i]=s}}toJSON(t){let i=t===void 0||typeof t==="string";if(i)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}if(i){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,s=null;if(i!==null){let o=i.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=i[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vn extends Bn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var nn=new H,Eo=new Pe;class Kt{constructor(t,i,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=i.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Eo.fromBufferAttribute(this,i),Eo.applyMatrix3(t),this.setXY(i,Eo.x,Eo.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)nn.fromBufferAttribute(this,i),nn.applyMatrix3(t),this.setXYZ(i,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)nn.fromBufferAttribute(this,i),nn.applyMatrix4(t),this.setXYZ(i,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)nn.fromBufferAttribute(this,i),nn.applyNormalMatrix(t),this.setXYZ(i,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)nn.fromBufferAttribute(this,i),nn.transformDirection(t),this.setXYZ(i,nn.x,nn.y,nn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];if(this.normalized)s=oi(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Xt(s,this.array);return this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];if(this.normalized)i=oi(i,this.array);return i}setX(t,i){if(this.normalized)i=Xt(i,this.array);return this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];if(this.normalized)i=oi(i,this.array);return i}setY(t,i){if(this.normalized)i=Xt(i,this.array);return this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];if(this.normalized)i=oi(i,this.array);return i}setZ(t,i){if(this.normalized)i=Xt(i,this.array);return this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];if(this.normalized)i=oi(i,this.array);return i}setW(t,i){if(this.normalized)i=Xt(i,this.array);return this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){if(t*=this.itemSize,this.normalized)i=Xt(i,this.array),s=Xt(s,this.array);return this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,o){if(t*=this.itemSize,this.normalized)i=Xt(i,this.array),s=Xt(s,this.array),o=Xt(o,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t*=this.itemSize,this.normalized)i=Xt(i,this.array),s=Xt(s,this.array),o=Xt(o,this.array),a=Xt(a,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Fl extends Kt{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Dl extends Kt{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class At extends Kt{constructor(t,i,s){super(new Float32Array(t),i,s)}}var Ff=0,Wn=new vt,sl=new Bt,Is=new H,Hn=new Ln,yr=new Ln,mn=new H;class Yt extends hs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((hu(t))?Dl:Fl)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;if(i!==void 0)i.applyMatrix4(t),i.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new St().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,i,s){return Wn.makeTranslation(t,i,s),this.applyMatrix4(Wn),this}scale(t,i,s){return Wn.makeScale(t,i,s),this.applyMatrix4(Wn),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new At(s,3))}else{for(let s=0,o=i.count;s<o;s++){let a=t[s];i.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>i.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");i.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ln;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let a=i[s];if(Hn.setFromBufferAttribute(a),this.morphTargetsRelative)mn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(mn);else this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new qn;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let s=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),i)for(let a=0,l=i.length;a<l;a++){let h=i[a];if(yr.setFromBufferAttribute(h),this.morphTargetsRelative)mn.addVectors(Hn.min,yr.min),Hn.expandByPoint(mn),mn.addVectors(Hn.max,yr.max),Hn.expandByPoint(mn);else Hn.expandByPoint(yr.min),Hn.expandByPoint(yr.max)}Hn.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)mn.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(mn));if(i)for(let a=0,l=i.length;a<l;a++){let h=i[a],c=this.morphTargetsRelative;for(let d=0,u=h.count;d<u;d++){if(mn.fromBufferAttribute(h,d),c)Is.fromBufferAttribute(t,d),mn.add(Is);o=Math.max(o,s.distanceToSquared(mn))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=i;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Kt(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),h=[],c=[];for(let A=0;A<s.count;A++)h[A]=new H,c[A]=new H;let d=new H,u=new H,p=new H,m=new Pe,f=new Pe,_=new Pe,E=new H,S=new H;function y(A,X,w){d.fromBufferAttribute(s,A),u.fromBufferAttribute(s,X),p.fromBufferAttribute(s,w),m.fromBufferAttribute(a,A),f.fromBufferAttribute(a,X),_.fromBufferAttribute(a,w),u.sub(d),p.sub(d),f.sub(m),_.sub(m);let L=1/(f.x*_.y-_.x*f.y);if(!isFinite(L))return;E.copy(u).multiplyScalar(_.y).addScaledVector(p,-f.y).multiplyScalar(L),S.copy(p).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(L),h[A].add(E),h[X].add(E),h[w].add(E),c[A].add(S),c[X].add(S),c[w].add(S)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let A=0,X=x.length;A<X;++A){let w=x[A],{start:L,count:k}=w;for(let ie=L,ce=L+k;ie<ce;ie+=3)y(t.getX(ie+0),t.getX(ie+1),t.getX(ie+2))}let C=new H,b=new H,D=new H,M=new H;function O(A){D.fromBufferAttribute(o,A),M.copy(D);let X=h[A];C.copy(X),C.sub(D.multiplyScalar(D.dot(X))).normalize(),b.crossVectors(M,X);let L=b.dot(c[A])<0?-1:1;l.setXYZW(A,C.x,C.y,C.z,L)}for(let A=0,X=x.length;A<X;++A){let w=x[A],{start:L,count:k}=w;for(let ie=L,ce=L+k;ie<ce;ie+=3)O(t.getX(ie+0)),O(t.getX(ie+1)),O(t.getX(ie+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Kt(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let m=0,f=s.count;m<f;m++)s.setXYZ(m,0,0,0);let o=new H,a=new H,l=new H,h=new H,c=new H,d=new H,u=new H,p=new H;if(t)for(let m=0,f=t.count;m<f;m+=3){let _=t.getX(m+0),E=t.getX(m+1),S=t.getX(m+2);o.fromBufferAttribute(i,_),a.fromBufferAttribute(i,E),l.fromBufferAttribute(i,S),u.subVectors(l,a),p.subVectors(o,a),u.cross(p),h.fromBufferAttribute(s,_),c.fromBufferAttribute(s,E),d.fromBufferAttribute(s,S),h.add(u),c.add(u),d.add(u),s.setXYZ(_,h.x,h.y,h.z),s.setXYZ(E,c.x,c.y,c.z),s.setXYZ(S,d.x,d.y,d.z)}else for(let m=0,f=i.count;m<f;m+=3)o.fromBufferAttribute(i,m+0),a.fromBufferAttribute(i,m+1),l.fromBufferAttribute(i,m+2),u.subVectors(l,a),p.subVectors(o,a),u.cross(p),s.setXYZ(m+0,u.x,u.y,u.z),s.setXYZ(m+1,u.x,u.y,u.z),s.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)mn.fromBufferAttribute(t,i),mn.normalize(),t.setXYZ(i,mn.x,mn.y,mn.z)}toNonIndexed(){function t(h,c){let{array:d,itemSize:u,normalized:p}=h,m=new d.constructor(c.length*u),f=0,_=0;for(let E=0,S=c.length;E<S;E++){if(h.isInterleavedBufferAttribute)f=c[E]*h.data.stride+h.offset;else f=c[E]*u;for(let y=0;y<u;y++)m[_++]=d[f++]}return new Kt(m,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Yt,s=this.index.array,o=this.attributes;for(let h in o){let c=o[h],d=t(c,s);i.setAttribute(h,d)}let a=this.morphAttributes;for(let h in a){let c=[],d=a[h];for(let u=0,p=d.length;u<p;u++){let m=d[u],f=t(m,s);c.push(f)}i.morphAttributes[h]=c}i.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,c=l.length;h<c;h++){let d=l[h];i.addGroup(d.start,d.count,d.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let c=this.parameters;for(let d in c)if(c[d]!==void 0)t[d]=c[d];return t}t.data={attributes:{}};let i=this.index;if(i!==null)t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)};let s=this.attributes;for(let c in s){let d=s[c];t.data.attributes[c]=d.toJSON(t.data)}let o={},a=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let p=0,m=d.length;p<m;p++){let f=d[p];u.push(f.toJSON(t.data))}if(u.length>0)o[c]=u,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let h=this.boundingSphere;if(h!==null)t.data.boundingSphere={center:h.center.toArray(),radius:h.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(i));let o=t.attributes;for(let d in o){let u=o[d];this.setAttribute(d,u.clone(i))}let a=t.morphAttributes;for(let d in a){let u=[],p=a[d];for(let m=0,f=p.length;m<f;m++)u.push(p[m].clone(i));this.morphAttributes[d]=u}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let d=0,u=l.length;d<u;d++){let p=l[d];this.addGroup(p.start,p.count,p.materialIndex)}let h=t.boundingBox;if(h!==null)this.boundingBox=h.clone();let c=t.boundingSphere;if(c!==null)this.boundingSphere=c.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var eh=new vt,ns=new Br,So=new qn,th=new H,To=new H,wo=new H,Ao=new H,rl=new H,Ro=new H,nh=new H,Co=new H;class te extends Bt{constructor(t=new Yt,i=new vn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){if(super.copy(t,i),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let h=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,i){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;i.fromBufferAttribute(o,t);let h=this.morphTargetInfluences;if(a&&h){Ro.set(0,0,0);for(let c=0,d=a.length;c<d;c++){let u=h[c],p=a[c];if(u===0)continue;if(rl.fromBufferAttribute(p,t),l)Ro.addScaledVector(rl,u);else Ro.addScaledVector(rl.sub(i),u)}i.add(Ro)}return i}raycast(t,i){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(So.copy(s.boundingSphere),So.applyMatrix4(a),ns.copy(t.ray).recast(t.near),So.containsPoint(ns.origin)===!1){if(ns.intersectSphere(So,th)===null)return;if(ns.origin.distanceToSquared(th)>(t.far-t.near)**2)return}if(eh.copy(a).invert(),ns.copy(t.ray).applyMatrix4(eh),s.boundingBox!==null){if(ns.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,i,ns)}_computeIntersections(t,i,s){let o,a=this.geometry,l=this.material,h=a.index,c=a.attributes.position,d=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,{groups:m,drawRange:f}=a;if(h!==null)if(Array.isArray(l))for(let _=0,E=m.length;_<E;_++){let S=m[_],y=l[S.materialIndex],x=Math.max(S.start,f.start),C=Math.min(h.count,Math.min(S.start+S.count,f.start+f.count));for(let b=x,D=C;b<D;b+=3){let M=h.getX(b),O=h.getX(b+1),A=h.getX(b+2);if(o=Po(this,y,t,s,d,u,p,M,O,A),o)o.faceIndex=Math.floor(b/3),o.face.materialIndex=S.materialIndex,i.push(o)}}else{let _=Math.max(0,f.start),E=Math.min(h.count,f.start+f.count);for(let S=_,y=E;S<y;S+=3){let x=h.getX(S),C=h.getX(S+1),b=h.getX(S+2);if(o=Po(this,l,t,s,d,u,p,x,C,b),o)o.faceIndex=Math.floor(S/3),i.push(o)}}else if(c!==void 0)if(Array.isArray(l))for(let _=0,E=m.length;_<E;_++){let S=m[_],y=l[S.materialIndex],x=Math.max(S.start,f.start),C=Math.min(c.count,Math.min(S.start+S.count,f.start+f.count));for(let b=x,D=C;b<D;b+=3){let M=b,O=b+1,A=b+2;if(o=Po(this,y,t,s,d,u,p,M,O,A),o)o.faceIndex=Math.floor(b/3),o.face.materialIndex=S.materialIndex,i.push(o)}}else{let _=Math.max(0,f.start),E=Math.min(c.count,f.start+f.count);for(let S=_,y=E;S<y;S+=3){let x=S,C=S+1,b=S+2;if(o=Po(this,l,t,s,d,u,p,x,C,b),o)o.faceIndex=Math.floor(S/3),i.push(o)}}}}function Df(t,i,s,o,a,l,h,c){let d;if(i.side===1)d=o.intersectTriangle(h,l,a,!0,c);else d=o.intersectTriangle(a,l,h,i.side===0,c);if(d===null)return null;Co.copy(c),Co.applyMatrix4(t.matrixWorld);let u=s.ray.origin.distanceTo(Co);if(u<s.near||u>s.far)return null;return{distance:u,point:Co.clone(),object:t}}function Po(t,i,s,o,a,l,h,c,d,u){t.getVertexPosition(c,To),t.getVertexPosition(d,wo),t.getVertexPosition(u,Ao);let p=Df(t,i,s,o,To,wo,Ao,nh);if(p){let m=new H;if(Vn.getBarycoord(nh,To,wo,Ao,m),a)p.uv=Vn.getInterpolatedAttribute(a,c,d,u,m,new Pe);if(l)p.uv1=Vn.getInterpolatedAttribute(l,c,d,u,m,new Pe);if(h){if(p.normal=Vn.getInterpolatedAttribute(h,c,d,u,m,new H),p.normal.dot(o.direction)>0)p.normal.multiplyScalar(-1)}let f={a:c,b:d,c:u,normal:new H,materialIndex:0};Vn.getNormal(To,wo,Ao,f.normal),p.face=f,p.barycoord=m}return p}class ke extends Yt{constructor(t=1,i=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let h=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let c=[],d=[],u=[],p=[],m=0,f=0;_("z","y","x",-1,-1,s,i,t,l,a,0),_("z","y","x",1,-1,s,i,-t,l,a,1),_("x","z","y",1,1,t,s,i,o,l,2),_("x","z","y",1,-1,t,s,-i,o,l,3),_("x","y","z",1,-1,t,i,s,o,a,4),_("x","y","z",-1,-1,t,i,-s,o,a,5),this.setIndex(c),this.setAttribute("position",new At(d,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(p,2));function _(E,S,y,x,C,b,D,M,O,A,X){let w=b/O,L=D/A,k=b/2,ie=D/2,ce=M/2,pe=O+1,ve=A+1,oe=0,Re=0,le=new H;for(let Ye=0;Ye<ve;Ye++){let Ae=Ye*L-ie;for(let nt=0;nt<pe;nt++){let bt=nt*w-k;le[E]=bt*x,le[S]=Ae*C,le[y]=ce,d.push(le.x,le.y,le.z),le[E]=0,le[S]=0,le[y]=M>0?1:-1,u.push(le.x,le.y,le.z),p.push(nt/O),p.push(1-Ye/A),oe+=1}}for(let Ye=0;Ye<A;Ye++)for(let Ae=0;Ae<O;Ae++){let nt=m+Ae+pe*Ye,bt=m+Ae+pe*(Ye+1),be=m+(Ae+1)+pe*(Ye+1),Ne=m+(Ae+1)+pe*Ye;c.push(nt,bt,Ne),c.push(bt,be,Ne),Re+=6}h.addGroup(f,Re,X),f+=Re,m+=oe}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(t){let i={};for(let s in t){i[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),i[s][o]=null;else i[s][o]=a.clone();else if(Array.isArray(a))i[s][o]=a.slice();else i[s][o]=a}}return i}function An(t){let i={};for(let s=0;s<t.length;s++){let o=Vs(t[s]);for(let a in o)i[a]=o[a]}return i}function Of(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i}function mu(t){let i=t.getRenderTarget();if(i===null)return t.outputColorSpace;if(i.isXRRenderTarget===!0)return i.texture.colorSpace;return It.workingColorSpace}var Nf={clone:Vs,merge:An},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends Bn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)i.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)i.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)i.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)i.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)i.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)i.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)i.uniforms[o]={type:"m4",value:l.toArray()};else i.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)i.defines=this.defines;i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)i.extensions=s;return i}}class Ol extends Bt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=2000}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Hi=new H,ih=new Pe,sh=new Pe;class hn extends Ol{constructor(t=50,i=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=0.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Ar*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Hi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,i){return this.getViewBounds(t,ih,sh),i.subVectors(sh,ih)}setViewOffset(t,i,s,o,a,l){if(this.aspect=t/i,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(Ar*0.5*this.fov)/this.zoom,s=2*i,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:c,fullHeight:d}=l;a+=l.offsetX*o/c,i-=l.offsetY*s/d,o*=l.width/c,s*=l.height/d}let h=this.filmOffset;if(h!==0)a+=t*h/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null)i.object.view=Object.assign({},this.view);return i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}var Ls=-90,Fs=1;class gu extends Bt{constructor(t,i,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new hn(Ls,Fs,t,i);o.layers=this.layers,this.add(o);let a=new hn(Ls,Fs,t,i);a.layers=this.layers,this.add(a);let l=new hn(Ls,Fs,t,i);l.layers=this.layers,this.add(l);let h=new hn(Ls,Fs,t,i);h.layers=this.layers,this.add(h);let c=new hn(Ls,Fs,t,i);c.layers=this.layers,this.add(c);let d=new hn(Ls,Fs,t,i);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[s,o,a,l,h,c]=i;for(let d of i)this.remove(d);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of i)this.add(d),d.updateMatrixWorld()}update(t,i){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,h,c,d,u]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(i,a),t.setRenderTarget(s,1,o),t.render(i,l),t.setRenderTarget(s,2,o),t.render(i,h),t.setRenderTarget(s,3,o),t.render(i,c),t.setRenderTarget(s,4,o),t.render(i,d),s.texture.generateMipmaps=E,t.setRenderTarget(s,5,o),t.render(i,u),t.setRenderTarget(p,m,f),t.xr.enabled=_,s.texture.needsPMREMUpdate=!0}}class Nl extends sn{constructor(t,i,s,o,a,l,h,c,d,u){t=t!==void 0?t:[],i=i!==void 0?i:301;super(t,i,s,o,a,l,h,c,d,u);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yu extends Gi{constructor(t=1,i={}){super(t,t,i);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Nl(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:1006}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ke(5,5,5),a=new ai({name:"CubemapFromEquirect",uniforms:Vs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=i;let l=new te(o,a),h=i.minFilter;if(i.minFilter===1008)i.minFilter=1006;return new gu(1,10,this).update(t,l),i.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,i,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(i,s,o);t.setRenderTarget(a)}}var ol=new H,Bf=new H,zf=new St;class Bi{constructor(t=new H(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,o){return this.normal.set(t,i,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){let o=ol.subVectors(s,i).cross(Bf.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){let s=t.delta(ol),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return i.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return i.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let s=i||zf.getNormalMatrix(t),o=this.coplanarPoint(ol).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var is=new qn,Io=new H;class na{constructor(t=new Bi,i=new Bi,s=new Bi,o=new Bi,a=new Bi,l=new Bi){this.planes=[t,i,s,o,a,l]}set(t,i,s,o,a,l){let h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(o),h[4].copy(a),h[5].copy(l),this}copy(t){let i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],h=o[2],c=o[3],d=o[4],u=o[5],p=o[6],m=o[7],f=o[8],_=o[9],E=o[10],S=o[11],y=o[12],x=o[13],C=o[14],b=o[15];if(s[0].setComponents(c-a,m-d,S-f,b-y).normalize(),s[1].setComponents(c+a,m+d,S+f,b+y).normalize(),s[2].setComponents(c+l,m+u,S+_,b+x).normalize(),s[3].setComponents(c-l,m-u,S-_,b-x).normalize(),s[4].setComponents(c-h,m-p,S-E,b-C).normalize(),i===2000)s[5].setComponents(c+h,m+p,S+E,b+C).normalize();else if(i===2001)s[5].setComponents(h,p,E,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let i=t.geometry;if(i.boundingSphere===null)i.computeBoundingSphere();is.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=0.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let i=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(i[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let i=this.planes;for(let s=0;s<6;s++){let o=i[s];if(Io.x=o.normal.x>0?t.max.x:t.min.x,Io.y=o.normal.y>0?t.max.y:t.min.y,Io.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function _u(){let t=null,i=!1,s=null,o=null;function a(l,h){s(l,h),o=t.requestAnimationFrame(a)}return{start:function(){if(i===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),i=!0},stop:function(){t.cancelAnimationFrame(o),i=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function Gf(t){let i=new WeakMap;function s(c,d){let{array:u,usage:p}=c,m=u.byteLength,f=t.createBuffer();t.bindBuffer(d,f),t.bufferData(d,u,p),c.onUploadCallback();let _;if(u instanceof Float32Array)_=t.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)_=t.HALF_FLOAT;else _=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=t.SHORT;else if(u instanceof Uint32Array)_=t.UNSIGNED_INT;else if(u instanceof Int32Array)_=t.INT;else if(u instanceof Int8Array)_=t.BYTE;else if(u instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function o(c,d,u){let{array:p,updateRanges:m}=d;if(t.bindBuffer(u,c),m.length===0)t.bufferSubData(u,0,p);else{m.sort((_,E)=>_.start-E.start);let f=0;for(let _=1;_<m.length;_++){let E=m[f],S=m[_];if(S.start<=E.start+E.count+1)E.count=Math.max(E.count,S.start+S.count-E.start);else++f,m[f]=S}m.length=f+1;for(let _=0,E=m.length;_<E;_++){let S=m[_];t.bufferSubData(u,S.start*p.BYTES_PER_ELEMENT,p,S.start,S.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(c){if(c.isInterleavedBufferAttribute)c=c.data;return i.get(c)}function l(c){if(c.isInterleavedBufferAttribute)c=c.data;let d=i.get(c);if(d)t.deleteBuffer(d.buffer),i.delete(c)}function h(c,d){if(c.isInterleavedBufferAttribute)c=c.data;if(c.isGLBufferAttribute){let p=i.get(c);if(!p||p.version<c.version)i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=i.get(c);if(u===void 0)i.set(c,s(c,d));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(u.buffer,c,d),u.version=c.version}}return{get:a,remove:l,update:h}}class rn extends Yt{constructor(t=1,i=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:o};let a=t/2,l=i/2,h=Math.floor(s),c=Math.floor(o),d=h+1,u=c+1,p=t/h,m=i/c,f=[],_=[],E=[],S=[];for(let y=0;y<u;y++){let x=y*m-l;for(let C=0;C<d;C++){let b=C*p-a;_.push(b,-x,0),E.push(0,0,1),S.push(C/h),S.push(1-y/c)}}for(let y=0;y<c;y++)for(let x=0;x<h;x++){let C=x+d*y,b=x+d*(y+1),D=x+1+d*(y+1),M=x+1+d*y;f.push(C,b,M),f.push(b,D,M)}this.setIndex(f),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(E,3)),this.setAttribute("uv",new At(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.widthSegments,t.heightSegments)}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,zp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`;var kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,K0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,am=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,hm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:kf,alphahash_pars_fragment:Wf,alphamap_fragment:Vf,alphamap_pars_fragment:Xf,alphatest_fragment:Yf,alphatest_pars_fragment:qf,aomap_fragment:Kf,aomap_pars_fragment:$f,batching_pars_vertex:Jf,batching_vertex:Zf,begin_vertex:jf,beginnormal_vertex:Qf,bsdfs:ep,iridescence_fragment:tp,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:op,color_fragment:ap,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,cube_uv_reflection_fragment:dp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:yp,colorspace_fragment:_p,colorspace_pars_fragment:xp,envmap_fragment:Mp,envmap_common_pars_fragment:bp,envmap_pars_fragment:vp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Dp,envmap_vertex:Sp,fog_vertex:Tp,fog_pars_vertex:wp,fog_fragment:Ap,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Lp,lights_pars_begin:Fp,lights_toon_fragment:Op,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:Hp,lights_physical_fragment:Bp,lights_physical_pars_fragment:zp,lights_fragment_begin:Gp,lights_fragment_maps:kp,lights_fragment_end:Wp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:qp,map_fragment:Kp,map_pars_fragment:$p,map_particle_fragment:Jp,map_particle_pars_fragment:Zp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:e0,morphcolor_vertex:t0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:o0,normal_pars_fragment:a0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:y0,project_vertex:_0,dithering_fragment:x0,dithering_pars_fragment:M0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:S0,shadowmap_vertex:T0,shadowmask_pars_fragment:w0,skinbase_vertex:A0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:L0,tonemapping_fragment:F0,tonemapping_pars_fragment:D0,transmission_fragment:O0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:H0,uv_vertex:B0,worldpos_vertex:z0,background_vert:G0,background_frag:k0,backgroundCube_vert:W0,backgroundCube_frag:V0,cube_vert:X0,cube_frag:Y0,depth_vert:q0,depth_frag:K0,distanceRGBA_vert:$0,distanceRGBA_frag:J0,equirect_vert:Z0,equirect_frag:j0,linedashed_vert:Q0,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:om,meshnormal_vert:am,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:hm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:ym,shadow_frag:_m,sprite_vert:xm,sprite_frag:Mm},Je={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Pe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},di={basic:{uniforms:An([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:An([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new De(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:An([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:An([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:An([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new De(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:An([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:An([Je.points,Je.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:An([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:An([Je.common,Je.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:An([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:An([Je.sprite,Je.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:An([Je.common,Je.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:An([Je.lights,Je.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};di.physical={uniforms:An([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Lo={r:0,b:0,g:0},ss=new Yn,bm=new vt;function vm(t,i,s,o,a,l,h){let c=new De(0),d=l===!0?0:1,u,p,m=null,f=0,_=null;function E(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture)b=(C.backgroundBlurriness>0?s:i).get(b);return b}function S(C){let b=!1,D=E(C);if(D===null)x(c,d);else if(D&&D.isColor)x(D,1),b=!0;let M=t.xr.getEnvironmentBlendMode();if(M==="additive")o.buffers.color.setClear(0,0,0,1,h);else if(M==="alpha-blend")o.buffers.color.setClear(0,0,0,0,h);if(t.autoClear||b)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function y(C,b){let D=E(b);if(D&&(D.isCubeTexture||D.mapping===306)){if(p===void 0)p=new te(new ke(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Vs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(M,O,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p);if(ss.copy(b.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1)ss.y*=-1,ss.z*=-1;if(p.material.uniforms.envMap.value=D,p.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(ss)),p.material.toneMapped=It.getTransfer(D.colorSpace)!=="srgb",m!==D||f!==D.version||_!==t.toneMapping)p.material.needsUpdate=!0,m=D,f=D.version,_=t.toneMapping;p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null)}else if(D&&D.isTexture){if(u===void 0)u=new te(new rn(2,2),new ai({name:"BackgroundMaterial",uniforms:Vs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u);if(u.material.uniforms.t2D.value=D,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=It.getTransfer(D.colorSpace)!=="srgb",D.matrixAutoUpdate===!0)D.updateMatrix();if(u.material.uniforms.uvTransform.value.copy(D.matrix),m!==D||f!==D.version||_!==t.toneMapping)u.material.needsUpdate=!0,m=D,f=D.version,_=t.toneMapping;u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)}}function x(C,b){C.getRGB(Lo,mu(t)),o.buffers.color.setClear(Lo.r,Lo.g,Lo.b,b,h)}return{getClearColor:function(){return c},setClearColor:function(C,b=1){c.set(C),d=b,x(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(C){d=C,x(c,d)},render:S,addToRenderList:y}}function Em(t,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=f(null),l=a,h=!1;function c(L,k,ie,ce,pe){let ve=!1,oe=m(ce,ie,k);if(l!==oe)l=oe,u(l.object);if(ve=_(L,ce,ie,pe),ve)E(L,ce,ie,pe);if(pe!==null)i.update(pe,t.ELEMENT_ARRAY_BUFFER);if(ve||h){if(h=!1,D(L,k,ie,ce),pe!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i.get(pe).buffer)}}function d(){return t.createVertexArray()}function u(L){return t.bindVertexArray(L)}function p(L){return t.deleteVertexArray(L)}function m(L,k,ie){let ce=ie.wireframe===!0,pe=o[L.id];if(pe===void 0)pe={},o[L.id]=pe;let ve=pe[k.id];if(ve===void 0)ve={},pe[k.id]=ve;let oe=ve[ce];if(oe===void 0)oe=f(d()),ve[ce]=oe;return oe}function f(L){let k=[],ie=[],ce=[];for(let pe=0;pe<s;pe++)k[pe]=0,ie[pe]=0,ce[pe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:ie,attributeDivisors:ce,object:L,attributes:{},index:null}}function _(L,k,ie,ce){let pe=l.attributes,ve=k.attributes,oe=0,Re=ie.getAttributes();for(let le in Re)if(Re[le].location>=0){let Ae=pe[le],nt=ve[le];if(nt===void 0){if(le==="instanceMatrix"&&L.instanceMatrix)nt=L.instanceMatrix;if(le==="instanceColor"&&L.instanceColor)nt=L.instanceColor}if(Ae===void 0)return!0;if(Ae.attribute!==nt)return!0;if(nt&&Ae.data!==nt.data)return!0;oe++}if(l.attributesNum!==oe)return!0;if(l.index!==ce)return!0;return!1}function E(L,k,ie,ce){let pe={},ve=k.attributes,oe=0,Re=ie.getAttributes();for(let le in Re)if(Re[le].location>=0){let Ae=ve[le];if(Ae===void 0){if(le==="instanceMatrix"&&L.instanceMatrix)Ae=L.instanceMatrix;if(le==="instanceColor"&&L.instanceColor)Ae=L.instanceColor}let nt={};if(nt.attribute=Ae,Ae&&Ae.data)nt.data=Ae.data;pe[le]=nt,oe++}l.attributes=pe,l.attributesNum=oe,l.index=ce}function S(){let L=l.newAttributes;for(let k=0,ie=L.length;k<ie;k++)L[k]=0}function y(L){x(L,0)}function x(L,k){let ie=l.newAttributes,ce=l.enabledAttributes,pe=l.attributeDivisors;if(ie[L]=1,ce[L]===0)t.enableVertexAttribArray(L),ce[L]=1;if(pe[L]!==k)t.vertexAttribDivisor(L,k),pe[L]=k}function C(){let L=l.newAttributes,k=l.enabledAttributes;for(let ie=0,ce=k.length;ie<ce;ie++)if(k[ie]!==L[ie])t.disableVertexAttribArray(ie),k[ie]=0}function b(L,k,ie,ce,pe,ve,oe){if(oe===!0)t.vertexAttribIPointer(L,k,ie,pe,ve);else t.vertexAttribPointer(L,k,ie,ce,pe,ve)}function D(L,k,ie,ce){S();let pe=ce.attributes,ve=ie.getAttributes(),oe=k.defaultAttributeValues;for(let Re in ve){let le=ve[Re];if(le.location>=0){let Ye=pe[Re];if(Ye===void 0){if(Re==="instanceMatrix"&&L.instanceMatrix)Ye=L.instanceMatrix;if(Re==="instanceColor"&&L.instanceColor)Ye=L.instanceColor}if(Ye!==void 0){let Ae=Ye.normalized,nt=Ye.itemSize,bt=i.get(Ye);if(bt===void 0)continue;let{buffer:be,type:Ne,bytesPerElement:ct}=bt,it=Ne===t.INT||Ne===t.UNSIGNED_INT||Ye.gpuType===1013;if(Ye.isInterleavedBufferAttribute){let Ve=Ye.data,W=Ve.stride,ae=Ye.offset;if(Ve.isInstancedInterleavedBuffer){for(let xe=0;xe<le.locationSize;xe++)x(le.location+xe,Ve.meshPerAttribute);if(L.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0)ce._maxInstanceCount=Ve.meshPerAttribute*Ve.count}else for(let xe=0;xe<le.locationSize;xe++)y(le.location+xe);t.bindBuffer(t.ARRAY_BUFFER,be);for(let xe=0;xe<le.locationSize;xe++)b(le.location+xe,nt/le.locationSize,Ne,Ae,W*ct,(ae+nt/le.locationSize*xe)*ct,it)}else{if(Ye.isInstancedBufferAttribute){for(let Ve=0;Ve<le.locationSize;Ve++)x(le.location+Ve,Ye.meshPerAttribute);if(L.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0)ce._maxInstanceCount=Ye.meshPerAttribute*Ye.count}else for(let Ve=0;Ve<le.locationSize;Ve++)y(le.location+Ve);t.bindBuffer(t.ARRAY_BUFFER,be);for(let Ve=0;Ve<le.locationSize;Ve++)b(le.location+Ve,nt/le.locationSize,Ne,Ae,nt*ct,nt/le.locationSize*Ve*ct,it)}}else if(oe!==void 0){let Ae=oe[Re];if(Ae!==void 0)switch(Ae.length){case 2:t.vertexAttrib2fv(le.location,Ae);break;case 3:t.vertexAttrib3fv(le.location,Ae);break;case 4:t.vertexAttrib4fv(le.location,Ae);break;default:t.vertexAttrib1fv(le.location,Ae)}}}}C()}function M(){X();for(let L in o){let k=o[L];for(let ie in k){let ce=k[ie];for(let pe in ce)p(ce[pe].object),delete ce[pe];delete k[ie]}delete o[L]}}function O(L){if(o[L.id]===void 0)return;let k=o[L.id];for(let ie in k){let ce=k[ie];for(let pe in ce)p(ce[pe].object),delete ce[pe];delete k[ie]}delete o[L.id]}function A(L){for(let k in o){let ie=o[k];if(ie[L.id]===void 0)continue;let ce=ie[L.id];for(let pe in ce)p(ce[pe].object),delete ce[pe];delete ie[L.id]}}function X(){if(w(),h=!0,l===a)return;l=a,u(l.object)}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:X,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:O,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:y,disableUnusedAttributes:C}}function Sm(t,i,s){let o;function a(u){o=u}function l(u,p){t.drawArrays(o,u,p),s.update(p,o,1)}function h(u,p,m){if(m===0)return;t.drawArraysInstanced(o,u,p,m),s.update(p,o,m)}function c(u,p,m){if(m===0)return;i.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,u,0,p,0,m);let _=0;for(let E=0;E<m;E++)_+=p[E];s.update(_,o,1)}function d(u,p,m,f){if(m===0)return;let _=i.get("WEBGL_multi_draw");if(_===null)for(let E=0;E<u.length;E++)h(u[E],p[E],f[E]);else{_.multiDrawArraysInstancedWEBGL(o,u,0,p,0,f,0,m);let E=0;for(let S=0;S<m;S++)E+=p[S]*f[S];s.update(E,o,1)}}this.setMode=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Tm(t,i,s,o){let a;function l(){if(a!==void 0)return a;if(i.has("EXT_texture_filter_anisotropic")===!0){let A=i.get("EXT_texture_filter_anisotropic");a=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function h(A){if(A!==1023&&o.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function c(A){let X=A===1016&&(i.has("EXT_color_buffer_half_float")||i.has("EXT_color_buffer_float"));if(A!==1009&&o.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!X)return!1;return!0}function d(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}if(A==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let u=s.precision!==void 0?s.precision:"highp",p=d(u);if(p!==u)console.warn("THREE.WebGLRenderer:",u,"not supported, using",p,"instead."),u=p;let m=s.logarithmicDepthBuffer===!0,f=s.reverseDepthBuffer===!0&&i.has("EXT_clip_control"),_=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),y=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),C=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),D=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=E>0,O=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:h,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:m,reverseDepthBuffer:f,maxTextures:_,maxVertexTextures:E,maxTextureSize:S,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:D,vertexTextures:M,maxSamples:O}}function wm(t){let i=this,s=null,o=0,a=!1,l=!1,h=new Bi,c=new St,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let _=m.length!==0||f||o!==0||a;return a=f,o=m.length,_},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,f){s=p(m,f,0)},this.setState=function(m,f,_){let{clippingPlanes:E,clipIntersection:S,clipShadows:y}=m,x=t.get(m);if(!a||E===null||E.length===0||l&&!y)if(l)p(null);else u();else{let C=l?0:o,b=C*4,D=x.clippingState||null;d.value=D,D=p(E,f,b,_);for(let M=0;M!==b;++M)D[M]=s[M];x.clippingState=D,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function u(){if(d.value!==s)d.value=s,d.needsUpdate=o>0;i.numPlanes=o,i.numIntersection=0}function p(m,f,_,E){let S=m!==null?m.length:0,y=null;if(S!==0){if(y=d.value,E!==!0||y===null){let x=_+S*4,C=f.matrixWorldInverse;if(c.getNormalMatrix(C),y===null||y.length<x)y=new Float32Array(x);for(let b=0,D=_;b!==S;++b,D+=4)h.copy(m[b]).applyMatrix4(C,c),h.normal.toArray(y,D),y[D+3]=h.constant}d.value=y,d.needsUpdate=!0}return i.numPlanes=S,i.numIntersection=0,y}}function Am(t){let i=new WeakMap;function s(h,c){if(c===303)h.mapping=301;else if(c===304)h.mapping=302;return h}function o(h){if(h&&h.isTexture){let c=h.mapping;if(c===303||c===304)if(i.has(h)){let d=i.get(h).texture;return s(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let u=new yu(d.height);return u.fromEquirectangularTexture(t,h),i.set(h,u),h.addEventListener("dispose",a),s(u.texture,h.mapping)}else return null}}return h}function a(h){let c=h.target;c.removeEventListener("dispose",a);let d=i.get(c);if(d!==void 0)i.delete(c),d.dispose()}function l(){i=new WeakMap}return{get:o,dispose:l}}class zr extends Ol{constructor(t=-1,i=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,h=o+i,c=o-i;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,h-=u*this.view.offsetY,c=h-u*this.view.height}this.projectionMatrix.makeOrthographic(a,l,h,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null)i.object.view=Object.assign({},this.view);return i}}var zs=4,rh=[0.125,0.215,0.35,0.446,0.526,0.582],as=20,al=new zr,oh=new De,ll=null,cl=0,hl=0,ul=!1,os=(1+Math.sqrt(5))/2,Ds=1/os,ah=[new H(-os,Ds,0),new H(os,Ds,0),new H(-Ds,0,os),new H(Ds,0,os),new H(0,os,-Ds),new H(0,os,Ds),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Dr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=0.1,o=100){ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),i>0)this._blur(a,0,0,i);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,cl,hl),this._renderer.xr.enabled=ul,t.scissorTest=!1,Fo(t,0,0,t.width,t.height)}_fromTexture(t,i){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=lh(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=lh(t,i,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(a)),this._blurMaterial=Cm(a,t,i)}return o}_compileMaterial(t){let i=new te(this._lodPlanes[0],t);this._renderer.compile(i,al)}_sceneToCubeUV(t,i,s,o){let h=new hn(90,1,i,s),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,{autoClear:p,toneMapping:m}=u;u.getClearColor(oh),u.toneMapping=0,u.autoClear=!1;let f=new vn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new te(new ke,f),E=!1,S=t.background;if(S){if(S.isColor)f.color.copy(S),t.background=null,E=!0}else f.color.copy(oh),E=!0;for(let y=0;y<6;y++){let x=y%3;if(x===0)h.up.set(0,c[y],0),h.lookAt(d[y],0,0);else if(x===1)h.up.set(0,0,c[y]),h.lookAt(0,d[y],0);else h.up.set(0,c[y],0),h.lookAt(0,0,d[y]);let C=this._cubeSize;if(Fo(o,x*C,y>2?C:0,C,C),u.setRenderTarget(o),E)u.render(_,h);u.render(t,h)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=m,u.autoClear=p,t.background=S}_textureToCubeUV(t,i){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=hh();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=ch();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new te(this._lodPlanes[0],a),h=a.uniforms;h.envMap.value=t;let c=this._cubeSize;Fo(i,0,0,3*c,2*c),s.setRenderTarget(i),s.render(l,al)}_applyPMREM(t){let i=this._renderer,s=i.autoClear;i.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),h=ah[(o-a-1)%ah.length];this._blur(t,a-1,a,l,h)}i.autoClear=s}_blur(t,i,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,i,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,i,s,o,a,l,h){let c=this._renderer,d=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new te(this._lodPlanes[o],d),m=d.uniforms,f=this._sizeLods[s]-1,_=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*as-1),E=a/_,S=isFinite(a)?1+Math.floor(u*E):as;if(S>as)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${as}`);let y=[],x=0;for(let O=0;O<as;++O){let A=O/E,X=Math.exp(-A*A/2);if(y.push(X),O===0)x+=X;else if(O<S)x+=2*X}for(let O=0;O<y.length;O++)y[O]=y[O]/x;if(m.envMap.value=t.texture,m.samples.value=S,m.weights.value=y,m.latitudinal.value=l==="latitudinal",h)m.poleAxis.value=h;let{_lodMax:C}=this;m.dTheta.value=_,m.mipInt.value=C-s;let b=this._sizeLods[o],D=3*b*(o>C-zs?o-C+zs:0),M=4*(this._cubeSize-b);Fo(i,D,M,3*b,2*b),c.setRenderTarget(i),c.render(p,al)}}function Rm(t){let i=[],s=[],o=[],a=t,l=t-zs+1+rh.length;for(let h=0;h<l;h++){let c=Math.pow(2,a);s.push(c);let d=1/c;if(h>t-zs)d=rh[h-t+zs-1];else if(h===0)d=0;o.push(d);let u=1/(c-2),p=-u,m=1+u,f=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,E=6,S=3,y=2,x=1,C=new Float32Array(S*E*_),b=new Float32Array(y*E*_),D=new Float32Array(x*E*_);for(let O=0;O<_;O++){let A=O%3*2/3-1,X=O>2?0:-1,w=[A,X,0,A+0.6666666666666666,X,0,A+0.6666666666666666,X+1,0,A,X,0,A+0.6666666666666666,X+1,0,A,X+1,0];C.set(w,S*E*O),b.set(f,y*E*O);let L=[O,O,O,O,O,O];D.set(L,x*E*O)}let M=new Yt;if(M.setAttribute("position",new Kt(C,S)),M.setAttribute("uv",new Kt(b,y)),M.setAttribute("faceIndex",new Kt(D,x)),i.push(M),a>zs)a--}return{lodPlanes:i,sizeLods:s,sigmas:o}}function lh(t,i,s){let o=new Gi(t,i,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Fo(t,i,s,o,a){t.viewport.set(i,s,o,a),t.scissor.set(i,s,o,a)}function Cm(t,i,s){let o=new Float32Array(as),a=new H(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ch(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function hh(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function Pm(t){let i=new WeakMap,s=null;function o(c){if(c&&c.isTexture){let d=c.mapping,u=d===303||d===304,p=d===301||d===302;if(u||p){let m=i.get(c),f=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f){if(s===null)s=new Dr(t);return m=u?s.fromEquirectangular(c,m):s.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,i.set(c,m),m.texture}else if(m!==void 0)return m.texture;else{let _=c.image;if(u&&_&&_.height>0||p&&_&&a(_)){if(s===null)s=new Dr(t);return m=u?s.fromEquirectangular(c):s.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,i.set(c,m),c.addEventListener("dispose",l),m.texture}else return null}}}return c}function a(c){let d=0,u=6;for(let p=0;p<u;p++)if(c[p]!==void 0)d++;return d===u}function l(c){let d=c.target;d.removeEventListener("dispose",l);let u=i.get(d);if(u!==void 0)i.delete(d),u.dispose()}function h(){if(i=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:h}}function Im(t){let i={};function s(o){if(i[o]!==void 0)return i[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return i[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)Tr("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function Lm(t,i,s,o){let a={},l=new WeakMap;function h(m){let f=m.target;if(f.index!==null)i.remove(f.index);for(let E in f.attributes)i.remove(f.attributes[E]);for(let E in f.morphAttributes){let S=f.morphAttributes[E];for(let y=0,x=S.length;y<x;y++)i.remove(S[y])}f.removeEventListener("dispose",h),delete a[f.id];let _=l.get(f);if(_)i.remove(_),l.delete(f);if(o.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;s.memory.geometries--}function c(m,f){if(a[f.id]===!0)return f;return f.addEventListener("dispose",h),a[f.id]=!0,s.memory.geometries++,f}function d(m){let f=m.attributes;for(let E in f)i.update(f[E],t.ARRAY_BUFFER);let _=m.morphAttributes;for(let E in _){let S=_[E];for(let y=0,x=S.length;y<x;y++)i.update(S[y],t.ARRAY_BUFFER)}}function u(m){let f=[],_=m.index,E=m.attributes.position,S=0;if(_!==null){let C=_.array;S=_.version;for(let b=0,D=C.length;b<D;b+=3){let M=C[b+0],O=C[b+1],A=C[b+2];f.push(M,O,O,A,A,M)}}else if(E!==void 0){let C=E.array;S=E.version;for(let b=0,D=C.length/3-1;b<D;b+=3){let M=b+0,O=b+1,A=b+2;f.push(M,O,O,A,A,M)}}else return;let y=new((hu(f))?Dl:Fl)(f,1);y.version=S;let x=l.get(m);if(x)i.remove(x);l.set(m,y)}function p(m){let f=l.get(m);if(f){let _=m.index;if(_!==null){if(f.version<_.version)u(m)}}else u(m);return l.get(m)}return{get:c,update:d,getWireframeAttribute:p}}function Fm(t,i,s){let o;function a(f){o=f}let l,h;function c(f){l=f.type,h=f.bytesPerElement}function d(f,_){t.drawElements(o,_,l,f*h),s.update(_,o,1)}function u(f,_,E){if(E===0)return;t.drawElementsInstanced(o,_,l,f*h,E),s.update(_,o,E)}function p(f,_,E){if(E===0)return;i.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,_,0,l,f,0,E);let y=0;for(let x=0;x<E;x++)y+=_[x];s.update(y,o,1)}function m(f,_,E,S){if(E===0)return;let y=i.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<f.length;x++)u(f[x]/h,_[x],S[x]);else{y.multiDrawElementsInstancedWEBGL(o,_,0,l,f,0,S,0,E);let x=0;for(let C=0;C<E;C++)x+=_[C]*S[C];s.update(x,o,1)}}this.setMode=a,this.setIndex=c,this.render=d,this.renderInstances=u,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function Dm(t){let i={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,h,c){switch(s.calls++,h){case t.TRIANGLES:s.triangles+=c*(l/3);break;case t.LINES:s.lines+=c*(l/2);break;case t.LINE_STRIP:s.lines+=c*(l-1);break;case t.LINE_LOOP:s.lines+=c*l;break;case t.POINTS:s.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:i,render:s,programs:null,autoReset:!0,reset:a,update:o}}function Om(t,i,s){let o=new WeakMap,a=new kt;function l(h,c,d){let u=h.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=p!==void 0?p.length:0,f=o.get(c);if(f===void 0||f.count!==m){let w=function(){A.dispose(),o.delete(c),c.removeEventListener("dispose",w)};if(f!==void 0)f.texture.dispose();let _=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,S=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],C=c.morphAttributes.color||[],b=0;if(_===!0)b=1;if(E===!0)b=2;if(S===!0)b=3;let D=c.attributes.position.count*b,M=1;if(D>i.maxTextureSize)M=Math.ceil(D/i.maxTextureSize),D=i.maxTextureSize;let O=new Float32Array(D*M*4*m),A=new Il(O,D,M,m);A.type=1015,A.needsUpdate=!0;let X=b*4;for(let L=0;L<m;L++){let k=y[L],ie=x[L],ce=C[L],pe=D*M*4*L;for(let ve=0;ve<k.count;ve++){let oe=ve*X;if(_===!0)a.fromBufferAttribute(k,ve),O[pe+oe+0]=a.x,O[pe+oe+1]=a.y,O[pe+oe+2]=a.z,O[pe+oe+3]=0;if(E===!0)a.fromBufferAttribute(ie,ve),O[pe+oe+4]=a.x,O[pe+oe+5]=a.y,O[pe+oe+6]=a.z,O[pe+oe+7]=0;if(S===!0)a.fromBufferAttribute(ce,ve),O[pe+oe+8]=a.x,O[pe+oe+9]=a.y,O[pe+oe+10]=a.z,O[pe+oe+11]=ce.itemSize===4?a.w:1}}f={count:m,texture:A,size:new Pe(D,M)},o.set(c,f),c.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)d.getUniforms().setValue(t,"morphTexture",h.morphTexture,s);else{let _=0;for(let S=0;S<u.length;S++)_+=u[S];let E=c.morphTargetsRelative?1:1-_;d.getUniforms().setValue(t,"morphTargetBaseInfluence",E),d.getUniforms().setValue(t,"morphTargetInfluences",u)}d.getUniforms().setValue(t,"morphTargetsTexture",f.texture,s),d.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:l}}function Nm(t,i,s,o){let a=new WeakMap;function l(d){let u=o.render.frame,p=d.geometry,m=i.get(d,p);if(a.get(m)!==u)i.update(m),a.set(m,u);if(d.isInstancedMesh){if(d.hasEventListener("dispose",c)===!1)d.addEventListener("dispose",c);if(a.get(d)!==u){if(s.update(d.instanceMatrix,t.ARRAY_BUFFER),d.instanceColor!==null)s.update(d.instanceColor,t.ARRAY_BUFFER);a.set(d,u)}}if(d.isSkinnedMesh){let f=d.skeleton;if(a.get(f)!==u)f.update(),a.set(f,u)}return m}function h(){a=new WeakMap}function c(d){let u=d.target;if(u.removeEventListener("dispose",c),s.remove(u.instanceMatrix),u.instanceColor!==null)s.remove(u.instanceColor)}return{update:l,dispose:h}}class Hl extends sn{constructor(t,i,s,o,a,l,h,c,d,u=1026){if(u!==1026&&u!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&u===1026)s=1014;if(s===void 0&&u===1027)s=1020;super(null,o,a,l,h,c,u,s,d);this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);if(this.compareFunction!==null)i.compareFunction=this.compareFunction;return i}}var xu=new sn,uh=new Hl(1,1),Mu=new Il,bu=new fu,vu=new Nl,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function qs(t,i,s){let o=t[0];if(o<=0||o>0)return t;let a=i*s,l=dh[a];if(l===void 0)l=new Float32Array(a),dh[a]=l;if(i!==0){o.toArray(l,0);for(let h=1,c=0;h!==i;++h)c+=s,t[h].toArray(l,c)}return l}function un(t,i){if(t.length!==i.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==i[s])return!1;return!0}function dn(t,i){for(let s=0,o=i.length;s<o;s++)t[s]=i[s]}function ia(t,i){let s=fh[i];if(s===void 0)s=new Int32Array(i),fh[i]=s;for(let o=0;o!==i;++o)s[o]=t.allocateTextureUnit();return s}function Um(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1f(this.addr,i),s[0]=i}function Hm(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2f(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(un(s,i))return;t.uniform2fv(this.addr,i),dn(s,i)}}function Bm(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3f(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else if(i.r!==void 0){if(s[0]!==i.r||s[1]!==i.g||s[2]!==i.b)t.uniform3f(this.addr,i.r,i.g,i.b),s[0]=i.r,s[1]=i.g,s[2]=i.b}else{if(un(s,i))return;t.uniform3fv(this.addr,i),dn(s,i)}}function zm(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4f(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(un(s,i))return;t.uniform4fv(this.addr,i),dn(s,i)}}function Gm(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(un(s,i))return;t.uniformMatrix2fv(this.addr,!1,i),dn(s,i)}else{if(un(s,o))return;gh.set(o),t.uniformMatrix2fv(this.addr,!1,gh),dn(s,o)}}function km(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(un(s,i))return;t.uniformMatrix3fv(this.addr,!1,i),dn(s,i)}else{if(un(s,o))return;mh.set(o),t.uniformMatrix3fv(this.addr,!1,mh),dn(s,o)}}function Wm(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(un(s,i))return;t.uniformMatrix4fv(this.addr,!1,i),dn(s,i)}else{if(un(s,o))return;ph.set(o),t.uniformMatrix4fv(this.addr,!1,ph),dn(s,o)}}function Vm(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1i(this.addr,i),s[0]=i}function Xm(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2i(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(un(s,i))return;t.uniform2iv(this.addr,i),dn(s,i)}}function Ym(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3i(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(un(s,i))return;t.uniform3iv(this.addr,i),dn(s,i)}}function qm(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4i(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(un(s,i))return;t.uniform4iv(this.addr,i),dn(s,i)}}function Km(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1ui(this.addr,i),s[0]=i}function $m(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2ui(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(un(s,i))return;t.uniform2uiv(this.addr,i),dn(s,i)}}function Jm(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3ui(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(un(s,i))return;t.uniform3uiv(this.addr,i),dn(s,i)}}function Zm(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4ui(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(un(s,i))return;t.uniform4uiv(this.addr,i),dn(s,i)}}function jm(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)uh.compareFunction=515,l=uh;else l=xu;s.setTexture2D(i||l,a)}function Qm(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(i||bu,a)}function eg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(i||vu,a)}function tg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(i||Mu,a)}function ng(t){switch(t){case 5126:return Um;case 35664:return Hm;case 35665:return Bm;case 35666:return zm;case 35674:return Gm;case 35675:return km;case 35676:return Wm;case 5124:case 35670:return Vm;case 35667:case 35671:return Xm;case 35668:case 35672:return Ym;case 35669:case 35673:return qm;case 5125:return Km;case 36294:return $m;case 36295:return Jm;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}function ig(t,i){t.uniform1fv(this.addr,i)}function sg(t,i){let s=qs(i,this.size,2);t.uniform2fv(this.addr,s)}function rg(t,i){let s=qs(i,this.size,3);t.uniform3fv(this.addr,s)}function og(t,i){let s=qs(i,this.size,4);t.uniform4fv(this.addr,s)}function ag(t,i){let s=qs(i,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function lg(t,i){let s=qs(i,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function cg(t,i){let s=qs(i,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function hg(t,i){t.uniform1iv(this.addr,i)}function ug(t,i){t.uniform2iv(this.addr,i)}function dg(t,i){t.uniform3iv(this.addr,i)}function fg(t,i){t.uniform4iv(this.addr,i)}function pg(t,i){t.uniform1uiv(this.addr,i)}function mg(t,i){t.uniform2uiv(this.addr,i)}function gg(t,i){t.uniform3uiv(this.addr,i)}function yg(t,i){t.uniform4uiv(this.addr,i)}function _g(t,i,s){let o=this.cache,a=i.length,l=ia(s,a);if(!un(o,l))t.uniform1iv(this.addr,l),dn(o,l);for(let h=0;h!==a;++h)s.setTexture2D(i[h]||xu,l[h])}function xg(t,i,s){let o=this.cache,a=i.length,l=ia(s,a);if(!un(o,l))t.uniform1iv(this.addr,l),dn(o,l);for(let h=0;h!==a;++h)s.setTexture3D(i[h]||bu,l[h])}function Mg(t,i,s){let o=this.cache,a=i.length,l=ia(s,a);if(!un(o,l))t.uniform1iv(this.addr,l),dn(o,l);for(let h=0;h!==a;++h)s.setTextureCube(i[h]||vu,l[h])}function bg(t,i,s){let o=this.cache,a=i.length,l=ia(s,a);if(!un(o,l))t.uniform1iv(this.addr,l),dn(o,l);for(let h=0;h!==a;++h)s.setTexture2DArray(i[h]||Mu,l[h])}function vg(t){switch(t){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return og;case 35674:return ag;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}class Eu{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=ng(i.type)}}class Su{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=vg(i.type)}}class Tu{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let h=o[a];h.setValue(t,i[h.id],s)}}}var dl=/(\w+)(\])?(\[|\.)?/g;function yh(t,i){t.seq.push(i),t.map[i.id]=i}function Eg(t,i,s){let o=t.name,a=o.length;dl.lastIndex=0;while(!0){let l=dl.exec(o),h=dl.lastIndex,c=l[1],d=l[2]==="]",u=l[3];if(d)c=c|0;if(u===void 0||u==="["&&h+2===a){yh(s,u===void 0?new Eu(c,t,i):new Su(c,t,i));break}else{let m=s.map[c];if(m===void 0)m=new Tu(c),yh(s,m);s=m}}}class Cr{constructor(t,i){this.seq=[],this.map={};let s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(i,o),l=t.getUniformLocation(i,a.name);Eg(a,l,this)}}setValue(t,i,s,o){let a=this.map[i];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,i,s){let o=i[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,i,s,o){for(let a=0,l=i.length;a!==l;++a){let h=i[a],c=s[h.id];if(c.needsUpdate!==!1)h.setValue(t,c.value,o)}}static seqWithValue(t,i){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in i)s.push(l)}return s}}function _h(t,i,s){let o=t.createShader(i);return t.shaderSource(o,s),t.compileShader(o),o}var Sg=37297,Tg=0;function wg(t,i){let s=t.split(`
`),o=[],a=Math.max(i-6,0),l=Math.min(i+6,s.length);for(let h=a;h<l;h++){let c=h+1;o.push(`${c===i?">":" "} ${c}: ${s[h]}`)}return o.join(`
`)}var xh=new St;function Ag(t){It._getMatrix(xh,It.workingColorSpace,t);let i=`mat3( ${xh.elements.map((s)=>s.toFixed(4))} )`;switch(It.getTransfer(t)){case"linear":return[i,"LinearTransferOETF"];case"srgb":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[i,"LinearTransferOETF"]}}function Mh(t,i,s){let o=t.getShaderParameter(i,t.COMPILE_STATUS),a=t.getShaderInfoLog(i).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let h=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+wg(t.getShaderSource(i),h)}else return a}function Rg(t,i){let s=Ag(i);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function Cg(t,i){let s;switch(i){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var Do=new H;function Pg(){It.getLuminanceCoefficients(Do);let t=Do.x.toFixed(4),i=Do.y.toFixed(4),s=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${i}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ig(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function Lg(t){let i=[];for(let s in t){let o=t[s];if(o===!1)continue;i.push("#define "+s+" "+o)}return i.join(`
`)}function Fg(t,i){let s={},o=t.getProgramParameter(i,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(i,a),h=l.name,c=1;if(l.type===t.FLOAT_MAT2)c=2;if(l.type===t.FLOAT_MAT3)c=3;if(l.type===t.FLOAT_MAT4)c=4;s[h]={type:l.type,location:t.getAttribLocation(i,h),locationSize:c}}return s}function wr(t){return t!==""}function bh(t,i){let s=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function vh(t,i){return t.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(t){return t.replace(Dg,Ng)}var Og=new Map;function Ng(t,i){let s=Tt[i];if(s===void 0){let o=Og.get(i);if(o!==void 0)s=Tt[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',i,o);else throw Error("Can not resolve #include <"+i+">")}return vl(s)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(t){return t.replace(Ug,Hg)}function Hg(t,i,s,o){let a="";for(let l=parseInt(i);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Sh(t){let i=`precision ${t.precision} float;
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
	`;if(t.precision==="highp")i+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")i+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")i+=`
#define LOW_PRECISION`;return i}function Bg(t){let i="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)i="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)i="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)i="SHADOWMAP_TYPE_VSM";return i}function zg(t){let i="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:i="ENVMAP_TYPE_CUBE";break;case 306:i="ENVMAP_TYPE_CUBE_UV";break}return i}function Gg(t){let i="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:i="ENVMAP_MODE_REFRACTION";break}return i}function kg(t){let i="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:i="ENVMAP_BLENDING_MULTIPLY";break;case 1:i="ENVMAP_BLENDING_MIX";break;case 2:i="ENVMAP_BLENDING_ADD";break}return i}function Wg(t){let i=t.envMapCubeUVHeight;if(i===null)return null;let s=Math.log2(i)-2,o=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function Vg(t,i,s,o){let a=t.getContext(),{defines:l,vertexShader:h,fragmentShader:c}=s,d=Bg(s),u=zg(s),p=Gg(s),m=kg(s),f=Wg(s),_=Ig(s),E=Lg(l),S=a.createProgram(),y,x,C=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E].filter(wr).join(`
`),y.length>0)y+=`
`;if(x=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E].filter(wr).join(`
`),x.length>0)x+=`
`}else y=[Sh(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+p:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+d:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),x=[Sh(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+u:"",s.envMap?"#define "+p:"",s.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+d:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?Tt.tonemapping_pars_fragment:"",s.toneMapping!==0?Cg("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Rg("linearToOutputTexel",s.outputColorSpace),Pg(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(wr).join(`
`);if(h=vl(h),h=bh(h,s),h=vh(h,s),c=vl(c),c=bh(c,s),c=vh(c,s),h=Eh(h),c=Eh(c),s.isRawShaderMaterial!==!0)C=`#version 300 es
`,y=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let b=C+y+h,D=C+x+c,M=_h(a,a.VERTEX_SHADER,b),O=_h(a,a.FRAGMENT_SHADER,D);if(a.attachShader(S,M),a.attachShader(S,O),s.index0AttributeName!==void 0)a.bindAttribLocation(S,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(S,0,"position");a.linkProgram(S);function A(k){if(t.debug.checkShaderErrors){let ie=a.getProgramInfoLog(S).trim(),ce=a.getShaderInfoLog(M).trim(),pe=a.getShaderInfoLog(O).trim(),ve=!0,oe=!0;if(a.getProgramParameter(S,a.LINK_STATUS)===!1)if(ve=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,S,M,O);else{let Re=Mh(a,M,"vertex"),le=Mh(a,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(S,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ie+`
`+Re+`
`+le)}else if(ie!=="")console.warn("THREE.WebGLProgram: Program Info Log:",ie);else if(ce===""||pe==="")oe=!1;if(oe)k.diagnostics={runnable:ve,programLog:ie,vertexShader:{log:ce,prefix:y},fragmentShader:{log:pe,prefix:x}}}a.deleteShader(M),a.deleteShader(O),X=new Cr(a,S),w=Fg(a,S)}let X;this.getUniforms=function(){if(X===void 0)A(this);return X};let w;this.getAttributes=function(){if(w===void 0)A(this);return w};let L=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=a.getProgramParameter(S,Sg);return L},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(S),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=Tg++,this.cacheKey=i,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=O,this}var Xg=0;class wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:i,fragmentShader:s}=t,o=this._getShaderStage(i),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let i=this.materialCache.get(t);for(let s of i)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,s=i.get(t);if(s===void 0)s=new Set,i.set(t,s);return s}_getShaderStage(t){let i=this.shaderCache,s=i.get(t);if(s===void 0)s=new Au(t),i.set(t,s);return s}}class Au{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}}function Yg(t,i,s,o,a,l,h){let c=new Ll,d=new wu,u=new Set,p=[],{logarithmicDepthBuffer:m,vertexTextures:f,precision:_}=a,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(w){if(u.add(w),w===0)return"uv";return`uv${w}`}function y(w,L,k,ie,ce){let pe=ie.fog,ve=ce.geometry,oe=w.isMeshStandardMaterial?ie.environment:null,Re=(w.isMeshStandardMaterial?s:i).get(w.envMap||oe),le=!!Re&&Re.mapping===306?Re.image.height:null,Ye=E[w.type];if(w.precision!==null){if(_=a.getMaxPrecision(w.precision),_!==w.precision)console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",_,"instead.")}let Ae=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,nt=Ae!==void 0?Ae.length:0,bt=0;if(ve.morphAttributes.position!==void 0)bt=1;if(ve.morphAttributes.normal!==void 0)bt=2;if(ve.morphAttributes.color!==void 0)bt=3;let be,Ne,ct,it;if(Ye){let Ot=di[Ye];be=Ot.vertexShader,Ne=Ot.fragmentShader}else be=w.vertexShader,Ne=w.fragmentShader,d.update(w),ct=d.getVertexShaderID(w),it=d.getFragmentShaderID(w);let Ve=t.getRenderTarget(),W=t.state.buffers.depth.getReversed(),ae=ce.isInstancedMesh===!0,xe=ce.isBatchedMesh===!0,B=!!w.map,ne=!!w.matcap,P=!!Re,Ee=!!w.aoMap,ue=!!w.lightMap,Te=!!w.bumpMap,fe=!!w.normalMap,st=!!w.displacementMap,Xe=!!w.emissiveMap,Be=!!w.metalnessMap,N=!!w.roughnessMap,R=w.anisotropy>0,Q=w.clearcoat>0,ge=w.dispersion>0,Me=w.iridescence>0,de=w.sheen>0,qe=w.transmission>0,We=R&&!!w.anisotropyMap,Ke=Q&&!!w.clearcoatMap,xt=Q&&!!w.clearcoatNormalMap,He=Q&&!!w.clearcoatRoughnessMap,tt=Me&&!!w.iridescenceMap,et=Me&&!!w.iridescenceThicknessMap,Oe=de&&!!w.sheenColorMap,Ue=de&&!!w.sheenRoughnessMap,ft=!!w.specularMap,mt=!!w.specularColorMap,wt=!!w.specularIntensityMap,Y=qe&&!!w.transmissionMap,Le=qe&&!!w.thicknessMap,Se=!!w.gradientMap,we=!!w.alphaMap,Ze=w.alphaTest>0,je=!!w.alphaHash,Et=!!w.extensions,$t=0;if(w.toneMapped){if(Ve===null||Ve.isXRRenderTarget===!0)$t=t.toneMapping}let tn={shaderID:Ye,shaderType:w.type,shaderName:w.name,vertexShader:be,fragmentShader:Ne,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:_,batching:xe,batchingColor:xe&&ce._colorsTexture!==null,instancing:ae,instancingColor:ae&&ce.instanceColor!==null,instancingMorph:ae&&ce.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ve===null?t.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:"srgb-linear",alphaToCoverage:!!w.alphaToCoverage,map:B,matcap:ne,envMap:P,envMapMode:P&&Re.mapping,envMapCubeUVHeight:le,aoMap:Ee,lightMap:ue,bumpMap:Te,normalMap:fe,displacementMap:f&&st,emissiveMap:Xe,normalMapObjectSpace:fe&&w.normalMapType===1,normalMapTangentSpace:fe&&w.normalMapType===0,metalnessMap:Be,roughnessMap:N,anisotropy:R,anisotropyMap:We,clearcoat:Q,clearcoatMap:Ke,clearcoatNormalMap:xt,clearcoatRoughnessMap:He,dispersion:ge,iridescence:Me,iridescenceMap:tt,iridescenceThicknessMap:et,sheen:de,sheenColorMap:Oe,sheenRoughnessMap:Ue,specularMap:ft,specularColorMap:mt,specularIntensityMap:wt,transmission:qe,transmissionMap:Y,thicknessMap:Le,gradientMap:Se,opaque:w.transparent===!1&&w.blending===1&&w.alphaToCoverage===!1,alphaMap:we,alphaTest:Ze,alphaHash:je,combine:w.combine,mapUv:B&&S(w.map.channel),aoMapUv:Ee&&S(w.aoMap.channel),lightMapUv:ue&&S(w.lightMap.channel),bumpMapUv:Te&&S(w.bumpMap.channel),normalMapUv:fe&&S(w.normalMap.channel),displacementMapUv:st&&S(w.displacementMap.channel),emissiveMapUv:Xe&&S(w.emissiveMap.channel),metalnessMapUv:Be&&S(w.metalnessMap.channel),roughnessMapUv:N&&S(w.roughnessMap.channel),anisotropyMapUv:We&&S(w.anisotropyMap.channel),clearcoatMapUv:Ke&&S(w.clearcoatMap.channel),clearcoatNormalMapUv:xt&&S(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&S(w.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&S(w.iridescenceMap.channel),iridescenceThicknessMapUv:et&&S(w.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&S(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&S(w.sheenRoughnessMap.channel),specularMapUv:ft&&S(w.specularMap.channel),specularColorMapUv:mt&&S(w.specularColorMap.channel),specularIntensityMapUv:wt&&S(w.specularIntensityMap.channel),transmissionMapUv:Y&&S(w.transmissionMap.channel),thicknessMapUv:Le&&S(w.thicknessMap.channel),alphaMapUv:we&&S(w.alphaMap.channel),vertexTangents:!!ve.attributes.tangent&&(fe||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,pointsUvs:ce.isPoints===!0&&!!ve.attributes.uv&&(B||we),fog:!!pe,useFog:w.fog===!0,fogExp2:!!pe&&pe.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:W,skinning:ce.isSkinnedMesh===!0,morphTargets:ve.morphAttributes.position!==void 0,morphNormals:ve.morphAttributes.normal!==void 0,morphColors:ve.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:bt,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&k.length>0,shadowMapType:t.shadowMap.type,toneMapping:$t,decodeVideoTexture:B&&w.map.isVideoTexture===!0&&It.getTransfer(w.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Xe&&w.emissiveMap.isVideoTexture===!0&&It.getTransfer(w.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===2,flipSided:w.side===1,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Et&&w.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&w.extensions.multiDraw===!0||xe)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return tn.vertexUv1s=u.has(1),tn.vertexUv2s=u.has(2),tn.vertexUv3s=u.has(3),u.clear(),tn}function x(w){let L=[];if(w.shaderID)L.push(w.shaderID);else L.push(w.customVertexShaderID),L.push(w.customFragmentShaderID);if(w.defines!==void 0)for(let k in w.defines)L.push(k),L.push(w.defines[k]);if(w.isRawShaderMaterial===!1)C(L,w),b(L,w),L.push(t.outputColorSpace);return L.push(w.customProgramCacheKey),L.join()}function C(w,L){w.push(L.precision),w.push(L.outputColorSpace),w.push(L.envMapMode),w.push(L.envMapCubeUVHeight),w.push(L.mapUv),w.push(L.alphaMapUv),w.push(L.lightMapUv),w.push(L.aoMapUv),w.push(L.bumpMapUv),w.push(L.normalMapUv),w.push(L.displacementMapUv),w.push(L.emissiveMapUv),w.push(L.metalnessMapUv),w.push(L.roughnessMapUv),w.push(L.anisotropyMapUv),w.push(L.clearcoatMapUv),w.push(L.clearcoatNormalMapUv),w.push(L.clearcoatRoughnessMapUv),w.push(L.iridescenceMapUv),w.push(L.iridescenceThicknessMapUv),w.push(L.sheenColorMapUv),w.push(L.sheenRoughnessMapUv),w.push(L.specularMapUv),w.push(L.specularColorMapUv),w.push(L.specularIntensityMapUv),w.push(L.transmissionMapUv),w.push(L.thicknessMapUv),w.push(L.combine),w.push(L.fogExp2),w.push(L.sizeAttenuation),w.push(L.morphTargetsCount),w.push(L.morphAttributeCount),w.push(L.numDirLights),w.push(L.numPointLights),w.push(L.numSpotLights),w.push(L.numSpotLightMaps),w.push(L.numHemiLights),w.push(L.numRectAreaLights),w.push(L.numDirLightShadows),w.push(L.numPointLightShadows),w.push(L.numSpotLightShadows),w.push(L.numSpotLightShadowsWithMaps),w.push(L.numLightProbes),w.push(L.shadowMapType),w.push(L.toneMapping),w.push(L.numClippingPlanes),w.push(L.numClipIntersection),w.push(L.depthPacking)}function b(w,L){if(c.disableAll(),L.supportsVertexTextures)c.enable(0);if(L.instancing)c.enable(1);if(L.instancingColor)c.enable(2);if(L.instancingMorph)c.enable(3);if(L.matcap)c.enable(4);if(L.envMap)c.enable(5);if(L.normalMapObjectSpace)c.enable(6);if(L.normalMapTangentSpace)c.enable(7);if(L.clearcoat)c.enable(8);if(L.iridescence)c.enable(9);if(L.alphaTest)c.enable(10);if(L.vertexColors)c.enable(11);if(L.vertexAlphas)c.enable(12);if(L.vertexUv1s)c.enable(13);if(L.vertexUv2s)c.enable(14);if(L.vertexUv3s)c.enable(15);if(L.vertexTangents)c.enable(16);if(L.anisotropy)c.enable(17);if(L.alphaHash)c.enable(18);if(L.batching)c.enable(19);if(L.dispersion)c.enable(20);if(L.batchingColor)c.enable(21);if(w.push(c.mask),c.disableAll(),L.fog)c.enable(0);if(L.useFog)c.enable(1);if(L.flatShading)c.enable(2);if(L.logarithmicDepthBuffer)c.enable(3);if(L.reverseDepthBuffer)c.enable(4);if(L.skinning)c.enable(5);if(L.morphTargets)c.enable(6);if(L.morphNormals)c.enable(7);if(L.morphColors)c.enable(8);if(L.premultipliedAlpha)c.enable(9);if(L.shadowMapEnabled)c.enable(10);if(L.doubleSided)c.enable(11);if(L.flipSided)c.enable(12);if(L.useDepthPacking)c.enable(13);if(L.dithering)c.enable(14);if(L.transmission)c.enable(15);if(L.sheen)c.enable(16);if(L.opaque)c.enable(17);if(L.pointsUvs)c.enable(18);if(L.decodeVideoTexture)c.enable(19);if(L.decodeVideoTextureEmissive)c.enable(20);if(L.alphaToCoverage)c.enable(21);w.push(c.mask)}function D(w){let L=E[w.type],k;if(L){let ie=di[L];k=Nf.clone(ie.uniforms)}else k=w.uniforms;return k}function M(w,L){let k;for(let ie=0,ce=p.length;ie<ce;ie++){let pe=p[ie];if(pe.cacheKey===L){k=pe,++k.usedTimes;break}}if(k===void 0)k=new Vg(t,L,w,l),p.push(k);return k}function O(w){if(--w.usedTimes===0){let L=p.indexOf(w);p[L]=p[p.length-1],p.pop(),w.destroy()}}function A(w){d.remove(w)}function X(){d.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:D,acquireProgram:M,releaseProgram:O,releaseShaderCache:A,programs:p,dispose:X}}function qg(){let t=new WeakMap;function i(h){return t.has(h)}function s(h){let c=t.get(h);if(c===void 0)c={},t.set(h,c);return c}function o(h){t.delete(h)}function a(h,c,d){t.get(h)[c]=d}function l(){t=new WeakMap}return{has:i,get:s,remove:o,update:a,dispose:l}}function Kg(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.material.id!==i.material.id)return t.material.id-i.material.id;else if(t.z!==i.z)return t.z-i.z;else return t.id-i.id}function Th(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.z!==i.z)return i.z-t.z;else return t.id-i.id}function wh(){let t=[],i=0,s=[],o=[],a=[];function l(){i=0,s.length=0,o.length=0,a.length=0}function h(m,f,_,E,S,y){let x=t[i];if(x===void 0)x={id:m.id,object:m,geometry:f,material:_,groupOrder:E,renderOrder:m.renderOrder,z:S,group:y},t[i]=x;else x.id=m.id,x.object=m,x.geometry=f,x.material=_,x.groupOrder=E,x.renderOrder=m.renderOrder,x.z=S,x.group=y;return i++,x}function c(m,f,_,E,S,y){let x=h(m,f,_,E,S,y);if(_.transmission>0)o.push(x);else if(_.transparent===!0)a.push(x);else s.push(x)}function d(m,f,_,E,S,y){let x=h(m,f,_,E,S,y);if(_.transmission>0)o.unshift(x);else if(_.transparent===!0)a.unshift(x);else s.unshift(x)}function u(m,f){if(s.length>1)s.sort(m||Kg);if(o.length>1)o.sort(f||Th);if(a.length>1)a.sort(f||Th)}function p(){for(let m=i,f=t.length;m<f;m++){let _=t[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:c,unshift:d,finish:p,sort:u}}function $g(){let t=new WeakMap;function i(o,a){let l=t.get(o),h;if(l===void 0)h=new wh,t.set(o,[h]);else if(a>=l.length)h=new wh,l.push(h);else h=l[a];return h}function s(){t=new WeakMap}return{get:i,dispose:s}}function Jg(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={direction:new H,color:new De};break;case"SpotLight":s={position:new H,direction:new H,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new H,color:new De,distance:0,decay:0};break;case"HemisphereLight":s={direction:new H,skyColor:new De,groundColor:new De};break;case"RectAreaLight":s={color:new De,position:new H,halfWidth:new H,halfHeight:new H};break}return t[i.id]=s,s}}}function Zg(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1000};break}return t[i.id]=s,s}}}var jg=0;function Qg(t,i){return(i.castShadow?2:0)-(t.castShadow?2:0)+(i.map?1:0)-(t.map?1:0)}function ey(t){let i=new Jg,s=Zg(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)o.probe.push(new H);let a=new H,l=new vt,h=new vt;function c(u){let p=0,m=0,f=0;for(let w=0;w<9;w++)o.probe[w].set(0,0,0);let _=0,E=0,S=0,y=0,x=0,C=0,b=0,D=0,M=0,O=0,A=0;u.sort(Qg);for(let w=0,L=u.length;w<L;w++){let k=u[w],{color:ie,intensity:ce,distance:pe}=k,ve=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)p+=ie.r*ce,m+=ie.g*ce,f+=ie.b*ce;else if(k.isLightProbe){for(let oe=0;oe<9;oe++)o.probe[oe].addScaledVector(k.sh.coefficients[oe],ce);A++}else if(k.isDirectionalLight){let oe=i.get(k);if(oe.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Re=k.shadow,le=s.get(k);le.shadowIntensity=Re.intensity,le.shadowBias=Re.bias,le.shadowNormalBias=Re.normalBias,le.shadowRadius=Re.radius,le.shadowMapSize=Re.mapSize,o.directionalShadow[_]=le,o.directionalShadowMap[_]=ve,o.directionalShadowMatrix[_]=k.shadow.matrix,C++}o.directional[_]=oe,_++}else if(k.isSpotLight){let oe=i.get(k);oe.position.setFromMatrixPosition(k.matrixWorld),oe.color.copy(ie).multiplyScalar(ce),oe.distance=pe,oe.coneCos=Math.cos(k.angle),oe.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),oe.decay=k.decay,o.spot[S]=oe;let Re=k.shadow;if(k.map){if(o.spotLightMap[M]=k.map,M++,Re.updateMatrices(k),k.castShadow)O++}if(o.spotLightMatrix[S]=Re.matrix,k.castShadow){let le=s.get(k);le.shadowIntensity=Re.intensity,le.shadowBias=Re.bias,le.shadowNormalBias=Re.normalBias,le.shadowRadius=Re.radius,le.shadowMapSize=Re.mapSize,o.spotShadow[S]=le,o.spotShadowMap[S]=ve,D++}S++}else if(k.isRectAreaLight){let oe=i.get(k);oe.color.copy(ie).multiplyScalar(ce),oe.halfWidth.set(k.width*0.5,0,0),oe.halfHeight.set(0,k.height*0.5,0),o.rectArea[y]=oe,y++}else if(k.isPointLight){let oe=i.get(k);if(oe.color.copy(k.color).multiplyScalar(k.intensity),oe.distance=k.distance,oe.decay=k.decay,k.castShadow){let Re=k.shadow,le=s.get(k);le.shadowIntensity=Re.intensity,le.shadowBias=Re.bias,le.shadowNormalBias=Re.normalBias,le.shadowRadius=Re.radius,le.shadowMapSize=Re.mapSize,le.shadowCameraNear=Re.camera.near,le.shadowCameraFar=Re.camera.far,o.pointShadow[E]=le,o.pointShadowMap[E]=ve,o.pointShadowMatrix[E]=k.shadow.matrix,b++}o.point[E]=oe,E++}else if(k.isHemisphereLight){let oe=i.get(k);oe.skyColor.copy(k.color).multiplyScalar(ce),oe.groundColor.copy(k.groundColor).multiplyScalar(ce),o.hemi[x]=oe,x++}}if(y>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=Je.LTC_FLOAT_1,o.rectAreaLTC2=Je.LTC_FLOAT_2;else o.rectAreaLTC1=Je.LTC_HALF_1,o.rectAreaLTC2=Je.LTC_HALF_2;o.ambient[0]=p,o.ambient[1]=m,o.ambient[2]=f;let X=o.hash;if(X.directionalLength!==_||X.pointLength!==E||X.spotLength!==S||X.rectAreaLength!==y||X.hemiLength!==x||X.numDirectionalShadows!==C||X.numPointShadows!==b||X.numSpotShadows!==D||X.numSpotMaps!==M||X.numLightProbes!==A)o.directional.length=_,o.spot.length=S,o.rectArea.length=y,o.point.length=E,o.hemi.length=x,o.directionalShadow.length=C,o.directionalShadowMap.length=C,o.pointShadow.length=b,o.pointShadowMap.length=b,o.spotShadow.length=D,o.spotShadowMap.length=D,o.directionalShadowMatrix.length=C,o.pointShadowMatrix.length=b,o.spotLightMatrix.length=D+M-O,o.spotLightMap.length=M,o.numSpotLightShadowsWithMaps=O,o.numLightProbes=A,X.directionalLength=_,X.pointLength=E,X.spotLength=S,X.rectAreaLength=y,X.hemiLength=x,X.numDirectionalShadows=C,X.numPointShadows=b,X.numSpotShadows=D,X.numSpotMaps=M,X.numLightProbes=A,o.version=jg++}function d(u,p){let m=0,f=0,_=0,E=0,S=0,y=p.matrixWorldInverse;for(let x=0,C=u.length;x<C;x++){let b=u[x];if(b.isDirectionalLight){let D=o.directional[m];D.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(y),m++}else if(b.isSpotLight){let D=o.spot[_];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(y),_++}else if(b.isRectAreaLight){let D=o.rectArea[E];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(y),h.identity(),l.copy(b.matrixWorld),l.premultiply(y),h.extractRotation(l),D.halfWidth.set(b.width*0.5,0,0),D.halfHeight.set(0,b.height*0.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(b.isPointLight){let D=o.point[f];D.position.setFromMatrixPosition(b.matrixWorld),D.position.applyMatrix4(y),f++}else if(b.isHemisphereLight){let D=o.hemi[S];D.direction.setFromMatrixPosition(b.matrixWorld),D.direction.transformDirection(y),S++}}}return{setup:c,setupView:d,state:o}}function Ah(t){let i=new ey(t),s=[],o=[];function a(p){u.camera=p,s.length=0,o.length=0}function l(p){s.push(p)}function h(p){o.push(p)}function c(){i.setup(s)}function d(p){i.setupView(s,p)}let u={lightsArray:s,shadowsArray:o,camera:null,lights:i,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:c,setupLightsView:d,pushLight:l,pushShadow:h}}function ty(t){let i=new WeakMap;function s(a,l=0){let h=i.get(a),c;if(h===void 0)c=new Ah(t),i.set(a,[c]);else if(l>=h.length)c=new Ah(t),h.push(c);else c=h[l];return c}function o(){i=new WeakMap}return{get:s,dispose:o}}class Ru extends Bn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cu extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`;function sy(t,i,s){let o=new na,a=new Pe,l=new Pe,h=new kt,c=new Ru({depthPacking:3201}),d=new Cu,u={},p=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let E=new Yt;E.setAttribute("position",new Kt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new te(E,f),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(O,A,X){if(y.enabled===!1)return;if(y.autoUpdate===!1&&y.needsUpdate===!1)return;if(O.length===0)return;let w=t.getRenderTarget(),L=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),ie=t.state;ie.setBlending(0),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let ce=x!==3&&this.type===3,pe=x===3&&this.type!==3;for(let ve=0,oe=O.length;ve<oe;ve++){let Re=O[ve],le=Re.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",Re,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;a.copy(le.mapSize);let Ye=le.getFrameExtents();if(a.multiply(Ye),l.copy(le.mapSize),a.x>p||a.y>p){if(a.x>p)l.x=Math.floor(p/Ye.x),a.x=l.x*Ye.x,le.mapSize.x=l.x;if(a.y>p)l.y=Math.floor(p/Ye.y),a.y=l.y*Ye.y,le.mapSize.y=l.y}if(le.map===null||ce===!0||pe===!0){let nt=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(le.map!==null)le.map.dispose();le.map=new Gi(a.x,a.y,nt),le.map.texture.name=Re.name+".shadowMap",le.camera.updateProjectionMatrix()}t.setRenderTarget(le.map),t.clear();let Ae=le.getViewportCount();for(let nt=0;nt<Ae;nt++){let bt=le.getViewport(nt);h.set(l.x*bt.x,l.y*bt.y,l.x*bt.z,l.y*bt.w),ie.viewport(h),le.updateMatrices(Re,nt),o=le.getFrustum(),D(A,X,le.camera,Re,this.type)}if(le.isPointLightShadow!==!0&&this.type===3)C(le,X);le.needsUpdate=!1}x=this.type,y.needsUpdate=!1,t.setRenderTarget(w,L,k)};function C(O,A){let X=i.update(S);if(f.defines.VSM_SAMPLES!==O.blurSamples)f.defines.VSM_SAMPLES=O.blurSamples,_.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0;if(O.mapPass===null)O.mapPass=new Gi(a.x,a.y);f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,t.setRenderTarget(O.mapPass),t.clear(),t.renderBufferDirect(A,null,X,f,S,null),_.uniforms.shadow_pass.value=O.mapPass.texture,_.uniforms.resolution.value=O.mapSize,_.uniforms.radius.value=O.radius,t.setRenderTarget(O.map),t.clear(),t.renderBufferDirect(A,null,X,_,S,null)}function b(O,A,X,w){let L=null,k=X.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(k!==void 0)L=k;else if(L=X.isPointLight===!0?d:c,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let ie=L.uuid,ce=A.uuid,pe=u[ie];if(pe===void 0)pe={},u[ie]=pe;let ve=pe[ce];if(ve===void 0)ve=L.clone(),pe[ce]=ve,A.addEventListener("dispose",M);L=ve}if(L.visible=A.visible,L.wireframe=A.wireframe,w===3)L.side=A.shadowSide!==null?A.shadowSide:A.side;else L.side=A.shadowSide!==null?A.shadowSide:m[A.side];if(L.alphaMap=A.alphaMap,L.alphaTest=A.alphaTest,L.map=A.map,L.clipShadows=A.clipShadows,L.clippingPlanes=A.clippingPlanes,L.clipIntersection=A.clipIntersection,L.displacementMap=A.displacementMap,L.displacementScale=A.displacementScale,L.displacementBias=A.displacementBias,L.wireframeLinewidth=A.wireframeLinewidth,L.linewidth=A.linewidth,X.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let ie=t.properties.get(L);ie.light=X}return L}function D(O,A,X,w,L){if(O.visible===!1)return;if(O.layers.test(A.layers)&&(O.isMesh||O.isLine||O.isPoints)){if((O.castShadow||O.receiveShadow&&L===3)&&(!O.frustumCulled||o.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,O.matrixWorld);let ce=i.update(O),pe=O.material;if(Array.isArray(pe)){let ve=ce.groups;for(let oe=0,Re=ve.length;oe<Re;oe++){let le=ve[oe],Ye=pe[le.materialIndex];if(Ye&&Ye.visible){let Ae=b(O,Ye,w,L);O.onBeforeShadow(t,O,A,X,ce,Ae,le),t.renderBufferDirect(X,null,ce,Ae,O,le),O.onAfterShadow(t,O,A,X,ce,Ae,le)}}}else if(pe.visible){let ve=b(O,pe,w,L);O.onBeforeShadow(t,O,A,X,ce,ve,null),t.renderBufferDirect(X,null,ce,ve,O,null),O.onAfterShadow(t,O,A,X,ce,ve,null)}}}let ie=O.children;for(let ce=0,pe=ie.length;ce<pe;ce++)D(ie[ce],A,X,w,L)}function M(O){O.target.removeEventListener("dispose",M);for(let X in u){let w=u[X],L=O.target.uuid;if(L in w)w[L].dispose(),delete w[L]}}}var ry={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function oy(t,i){function s(){let Y=!1,Le=new kt,Se=null,we=new kt(0,0,0,0);return{setMask:function(Ze){if(Se!==Ze&&!Y)t.colorMask(Ze,Ze,Ze,Ze),Se=Ze},setLocked:function(Ze){Y=Ze},setClear:function(Ze,je,Et,$t,tn){if(tn===!0)Ze*=$t,je*=$t,Et*=$t;if(Le.set(Ze,je,Et,$t),we.equals(Le)===!1)t.clearColor(Ze,je,Et,$t),we.copy(Le)},reset:function(){Y=!1,Se=null,we.set(-1,0,0,0)}}}function o(){let Y=!1,Le=!1,Se=null,we=null,Ze=null;return{setReversed:function(je){if(Le!==je){let Et=i.get("EXT_clip_control");if(Le)Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT);else Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);let $t=Ze;Ze=null,this.setClear($t)}Le=je},getReversed:function(){return Le},setTest:function(je){if(je)Ve(t.DEPTH_TEST);else W(t.DEPTH_TEST)},setMask:function(je){if(Se!==je&&!Y)t.depthMask(je),Se=je},setFunc:function(je){if(Le)je=ry[je];if(we!==je){switch(je){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}we=je}},setLocked:function(je){Y=je},setClear:function(je){if(Ze!==je){if(Le)je=1-je;t.clearDepth(je),Ze=je}},reset:function(){Y=!1,Se=null,we=null,Ze=null,Le=!1}}}function a(){let Y=!1,Le=null,Se=null,we=null,Ze=null,je=null,Et=null,$t=null,tn=null;return{setTest:function(Ot){if(!Y)if(Ot)Ve(t.STENCIL_TEST);else W(t.STENCIL_TEST)},setMask:function(Ot){if(Le!==Ot&&!Y)t.stencilMask(Ot),Le=Ot},setFunc:function(Ot,Jn,Gn){if(Se!==Ot||we!==Jn||Ze!==Gn)t.stencilFunc(Ot,Jn,Gn),Se=Ot,we=Jn,Ze=Gn},setOp:function(Ot,Jn,Gn){if(je!==Ot||Et!==Jn||$t!==Gn)t.stencilOp(Ot,Jn,Gn),je=Ot,Et=Jn,$t=Gn},setLocked:function(Ot){Y=Ot},setClear:function(Ot){if(tn!==Ot)t.clearStencil(Ot),tn=Ot},reset:function(){Y=!1,Le=null,Se=null,we=null,Ze=null,je=null,Et=null,$t=null,tn=null}}}let l=new s,h=new o,c=new a,d=new WeakMap,u=new WeakMap,p={},m={},f=new WeakMap,_=[],E=null,S=!1,y=null,x=null,C=null,b=null,D=null,M=null,O=null,A=new De(0,0,0),X=0,w=!1,L=null,k=null,ie=null,ce=null,pe=null,ve=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,Re=0,le=t.getParameter(t.VERSION);if(le.indexOf("WebGL")!==-1)Re=parseFloat(/^WebGL (\d)/.exec(le)[1]),oe=Re>=1;else if(le.indexOf("OpenGL ES")!==-1)Re=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),oe=Re>=2;let Ye=null,Ae={},nt=t.getParameter(t.SCISSOR_BOX),bt=t.getParameter(t.VIEWPORT),be=new kt().fromArray(nt),Ne=new kt().fromArray(bt);function ct(Y,Le,Se,we){let Ze=new Uint8Array(4),je=t.createTexture();t.bindTexture(Y,je),t.texParameteri(Y,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(Y,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Et=0;Et<Se;Et++)if(Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY)t.texImage3D(Le,0,t.RGBA,1,1,we,0,t.RGBA,t.UNSIGNED_BYTE,Ze);else t.texImage2D(Le+Et,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ze);return je}let it={};it[t.TEXTURE_2D]=ct(t.TEXTURE_2D,t.TEXTURE_2D,1),it[t.TEXTURE_CUBE_MAP]=ct(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[t.TEXTURE_2D_ARRAY]=ct(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),it[t.TEXTURE_3D]=ct(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),h.setClear(1),c.setClear(0),Ve(t.DEPTH_TEST),h.setFunc(3),Te(!1),fe(1),Ve(t.CULL_FACE),Ee(0);function Ve(Y){if(p[Y]!==!0)t.enable(Y),p[Y]=!0}function W(Y){if(p[Y]!==!1)t.disable(Y),p[Y]=!1}function ae(Y,Le){if(m[Y]!==Le){if(t.bindFramebuffer(Y,Le),m[Y]=Le,Y===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=Le;if(Y===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=Le;return!0}return!1}function xe(Y,Le){let Se=_,we=!1;if(Y){if(Se=f.get(Le),Se===void 0)Se=[],f.set(Le,Se);let Ze=Y.textures;if(Se.length!==Ze.length||Se[0]!==t.COLOR_ATTACHMENT0){for(let je=0,Et=Ze.length;je<Et;je++)Se[je]=t.COLOR_ATTACHMENT0+je;Se.length=Ze.length,we=!0}}else if(Se[0]!==t.BACK)Se[0]=t.BACK,we=!0;if(we)t.drawBuffers(Se)}function B(Y){if(E!==Y)return t.useProgram(Y),E=Y,!0;return!1}let ne={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};ne[103]=t.MIN,ne[104]=t.MAX;let P={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Ee(Y,Le,Se,we,Ze,je,Et,$t,tn,Ot){if(Y===0){if(S===!0)W(t.BLEND),S=!1;return}if(S===!1)Ve(t.BLEND),S=!0;if(Y!==5){if(Y!==y||Ot!==w){if(x!==100||D!==100)t.blendEquation(t.FUNC_ADD),x=100,D=100;if(Ot)switch(Y){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}C=null,b=null,M=null,O=null,A.set(0,0,0),X=0,y=Y,w=Ot}return}if(Ze=Ze||Le,je=je||Se,Et=Et||we,Le!==x||Ze!==D)t.blendEquationSeparate(ne[Le],ne[Ze]),x=Le,D=Ze;if(Se!==C||we!==b||je!==M||Et!==O)t.blendFuncSeparate(P[Se],P[we],P[je],P[Et]),C=Se,b=we,M=je,O=Et;if($t.equals(A)===!1||tn!==X)t.blendColor($t.r,$t.g,$t.b,tn),A.copy($t),X=tn;y=Y,w=!1}function ue(Y,Le){Y.side===2?W(t.CULL_FACE):Ve(t.CULL_FACE);let Se=Y.side===1;if(Le)Se=!Se;Te(Se),Y.blending===1&&Y.transparent===!1?Ee(0):Ee(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),l.setMask(Y.colorWrite);let we=Y.stencilWrite;if(c.setTest(we),we)c.setMask(Y.stencilWriteMask),c.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),c.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass);Xe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Ve(t.SAMPLE_ALPHA_TO_COVERAGE):W(t.SAMPLE_ALPHA_TO_COVERAGE)}function Te(Y){if(L!==Y){if(Y)t.frontFace(t.CW);else t.frontFace(t.CCW);L=Y}}function fe(Y){if(Y!==0){if(Ve(t.CULL_FACE),Y!==k)if(Y===1)t.cullFace(t.BACK);else if(Y===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else W(t.CULL_FACE);k=Y}function st(Y){if(Y!==ie){if(oe)t.lineWidth(Y);ie=Y}}function Xe(Y,Le,Se){if(Y){if(Ve(t.POLYGON_OFFSET_FILL),ce!==Le||pe!==Se)t.polygonOffset(Le,Se),ce=Le,pe=Se}else W(t.POLYGON_OFFSET_FILL)}function Be(Y){if(Y)Ve(t.SCISSOR_TEST);else W(t.SCISSOR_TEST)}function N(Y){if(Y===void 0)Y=t.TEXTURE0+ve-1;if(Ye!==Y)t.activeTexture(Y),Ye=Y}function R(Y,Le,Se){if(Se===void 0)if(Ye===null)Se=t.TEXTURE0+ve-1;else Se=Ye;let we=Ae[Se];if(we===void 0)we={type:void 0,texture:void 0},Ae[Se]=we;if(we.type!==Y||we.texture!==Le){if(Ye!==Se)t.activeTexture(Se),Ye=Se;t.bindTexture(Y,Le||it[Y]),we.type=Y,we.texture=Le}}function Q(){let Y=Ae[Ye];if(Y!==void 0&&Y.type!==void 0)t.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0}function ge(){try{t.compressedTexImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{t.compressedTexImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function de(){try{t.texSubImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(){try{t.texSubImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function We(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ke(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{t.texStorage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(){try{t.texStorage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function tt(){try{t.texImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(){try{t.texImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(Y){if(be.equals(Y)===!1)t.scissor(Y.x,Y.y,Y.z,Y.w),be.copy(Y)}function Ue(Y){if(Ne.equals(Y)===!1)t.viewport(Y.x,Y.y,Y.z,Y.w),Ne.copy(Y)}function ft(Y,Le){let Se=u.get(Le);if(Se===void 0)Se=new WeakMap,u.set(Le,Se);let we=Se.get(Y);if(we===void 0)we=t.getUniformBlockIndex(Le,Y.name),Se.set(Y,we)}function mt(Y,Le){let we=u.get(Le).get(Y);if(d.get(Le)!==we)t.uniformBlockBinding(Le,we,Y.__bindingPointIndex),d.set(Le,we)}function wt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),h.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},Ye=null,Ae={},m={},f=new WeakMap,_=[],E=null,S=!1,y=null,x=null,C=null,b=null,D=null,M=null,O=null,A=new De(0,0,0),X=0,w=!1,L=null,k=null,ie=null,ce=null,pe=null,be.set(0,0,t.canvas.width,t.canvas.height),Ne.set(0,0,t.canvas.width,t.canvas.height),l.reset(),h.reset(),c.reset()}return{buffers:{color:l,depth:h,stencil:c},enable:Ve,disable:W,bindFramebuffer:ae,drawBuffers:xe,useProgram:B,setBlending:Ee,setMaterial:ue,setFlipSided:Te,setCullFace:fe,setLineWidth:st,setPolygonOffset:Xe,setScissorTest:Be,activeTexture:N,bindTexture:R,unbindTexture:Q,compressedTexImage2D:ge,compressedTexImage3D:Me,texImage2D:tt,texImage3D:et,updateUBOMapping:ft,uniformBlockBinding:mt,texStorage2D:xt,texStorage3D:He,texSubImage2D:de,texSubImage3D:qe,compressedTexSubImage2D:We,compressedTexSubImage3D:Ke,scissor:Oe,viewport:Ue,reset:wt}}function Rh(t,i,s,o){let a=ay(o);switch(s){case 1021:return t*i;case 1024:return t*i;case 1025:return t*i*2;case 1028:return t*i/a.components*a.byteLength;case 1029:return t*i/a.components*a.byteLength;case 1030:return t*i*2/a.components*a.byteLength;case 1031:return t*i*2/a.components*a.byteLength;case 1022:return t*i*3/a.components*a.byteLength;case 1023:return t*i*4/a.components*a.byteLength;case 1033:return t*i*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(i,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(i,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((i+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((i+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((i+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((i+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((i+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((i+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((i+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((i+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((i+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((i+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((i+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((i+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((i+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(i/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(i/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(i/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function ay(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function ly(t,i,s,o,a,l,h){let c=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pe,p=new WeakMap,m,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(N){}function E(N,R){return _?new OffscreenCanvas(N,R):Fr("canvas")}function S(N,R,Q){let ge=1,Me=Be(N);if(Me.width>Q||Me.height>Q)ge=Q/Math.max(Me.width,Me.height);if(ge<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let de=Math.floor(ge*Me.width),qe=Math.floor(ge*Me.height);if(m===void 0)m=E(de,qe);let We=R?E(de,qe):m;return We.width=de,We.height=qe,We.getContext("2d").drawImage(N,0,0,de,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+de+"x"+qe+")."),We}else{if("data"in N)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+").");return N}return N}function y(N){return N.generateMipmaps}function x(N){t.generateMipmap(N)}function C(N){if(N.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(N.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function b(N,R,Q,ge,Me=!1){if(N!==null){if(t[N]!==void 0)return t[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let de=R;if(R===t.RED){if(Q===t.FLOAT)de=t.R32F;if(Q===t.HALF_FLOAT)de=t.R16F;if(Q===t.UNSIGNED_BYTE)de=t.R8}if(R===t.RED_INTEGER){if(Q===t.UNSIGNED_BYTE)de=t.R8UI;if(Q===t.UNSIGNED_SHORT)de=t.R16UI;if(Q===t.UNSIGNED_INT)de=t.R32UI;if(Q===t.BYTE)de=t.R8I;if(Q===t.SHORT)de=t.R16I;if(Q===t.INT)de=t.R32I}if(R===t.RG){if(Q===t.FLOAT)de=t.RG32F;if(Q===t.HALF_FLOAT)de=t.RG16F;if(Q===t.UNSIGNED_BYTE)de=t.RG8}if(R===t.RG_INTEGER){if(Q===t.UNSIGNED_BYTE)de=t.RG8UI;if(Q===t.UNSIGNED_SHORT)de=t.RG16UI;if(Q===t.UNSIGNED_INT)de=t.RG32UI;if(Q===t.BYTE)de=t.RG8I;if(Q===t.SHORT)de=t.RG16I;if(Q===t.INT)de=t.RG32I}if(R===t.RGB_INTEGER){if(Q===t.UNSIGNED_BYTE)de=t.RGB8UI;if(Q===t.UNSIGNED_SHORT)de=t.RGB16UI;if(Q===t.UNSIGNED_INT)de=t.RGB32UI;if(Q===t.BYTE)de=t.RGB8I;if(Q===t.SHORT)de=t.RGB16I;if(Q===t.INT)de=t.RGB32I}if(R===t.RGBA_INTEGER){if(Q===t.UNSIGNED_BYTE)de=t.RGBA8UI;if(Q===t.UNSIGNED_SHORT)de=t.RGBA16UI;if(Q===t.UNSIGNED_INT)de=t.RGBA32UI;if(Q===t.BYTE)de=t.RGBA8I;if(Q===t.SHORT)de=t.RGBA16I;if(Q===t.INT)de=t.RGBA32I}if(R===t.RGB){if(Q===t.UNSIGNED_INT_5_9_9_9_REV)de=t.RGB9_E5}if(R===t.RGBA){let qe=Me?"linear":It.getTransfer(ge);if(Q===t.FLOAT)de=t.RGBA32F;if(Q===t.HALF_FLOAT)de=t.RGBA16F;if(Q===t.UNSIGNED_BYTE)de=qe==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(Q===t.UNSIGNED_SHORT_4_4_4_4)de=t.RGBA4;if(Q===t.UNSIGNED_SHORT_5_5_5_1)de=t.RGB5_A1}if(de===t.R16F||de===t.R32F||de===t.RG16F||de===t.RG32F||de===t.RGBA16F||de===t.RGBA32F)i.get("EXT_color_buffer_float");return de}function D(N,R){let Q;if(N){if(R===null||R===1014||R===1020)Q=t.DEPTH24_STENCIL8;else if(R===1015)Q=t.DEPTH32F_STENCIL8;else if(R===1012)Q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===1014||R===1020)Q=t.DEPTH_COMPONENT24;else if(R===1015)Q=t.DEPTH_COMPONENT32F;else if(R===1012)Q=t.DEPTH_COMPONENT16;return Q}function M(N,R){if(y(N)===!0||N.isFramebufferTexture&&N.minFilter!==1003&&N.minFilter!==1006)return Math.log2(Math.max(R.width,R.height))+1;else if(N.mipmaps!==void 0&&N.mipmaps.length>0)return N.mipmaps.length;else if(N.isCompressedTexture&&Array.isArray(N.image))return R.mipmaps.length;else return 1}function O(N){let R=N.target;if(R.removeEventListener("dispose",O),X(R),R.isVideoTexture)p.delete(R)}function A(N){let R=N.target;R.removeEventListener("dispose",A),L(R)}function X(N){let R=o.get(N);if(R.__webglInit===void 0)return;let Q=N.source,ge=f.get(Q);if(ge){let Me=ge[R.__cacheKey];if(Me.usedTimes--,Me.usedTimes===0)w(N);if(Object.keys(ge).length===0)f.delete(Q)}o.remove(N)}function w(N){let R=o.get(N);t.deleteTexture(R.__webglTexture);let Q=N.source,ge=f.get(Q);delete ge[R.__cacheKey],h.memory.textures--}function L(N){let R=o.get(N);if(N.depthTexture)N.depthTexture.dispose(),o.remove(N.depthTexture);if(N.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(R.__webglFramebuffer[ge]))for(let Me=0;Me<R.__webglFramebuffer[ge].length;Me++)t.deleteFramebuffer(R.__webglFramebuffer[ge][Me]);else t.deleteFramebuffer(R.__webglFramebuffer[ge]);if(R.__webglDepthbuffer)t.deleteRenderbuffer(R.__webglDepthbuffer[ge])}else{if(Array.isArray(R.__webglFramebuffer))for(let ge=0;ge<R.__webglFramebuffer.length;ge++)t.deleteFramebuffer(R.__webglFramebuffer[ge]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)t.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)t.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let ge=0;ge<R.__webglColorRenderbuffer.length;ge++)if(R.__webglColorRenderbuffer[ge])t.deleteRenderbuffer(R.__webglColorRenderbuffer[ge])}if(R.__webglDepthRenderbuffer)t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Q=N.textures;for(let ge=0,Me=Q.length;ge<Me;ge++){let de=o.get(Q[ge]);if(de.__webglTexture)t.deleteTexture(de.__webglTexture),h.memory.textures--;o.remove(Q[ge])}o.remove(N)}let k=0;function ie(){k=0}function ce(){let N=k;if(N>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures);return k+=1,N}function pe(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function ve(N,R){let Q=o.get(N);if(N.isVideoTexture)st(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){let ge=N.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(Q,N,R);return}}s.bindTexture(t.TEXTURE_2D,Q.__webglTexture,t.TEXTURE0+R)}function oe(N,R){let Q=o.get(N);if(N.version>0&&Q.__version!==N.version){Ne(Q,N,R);return}s.bindTexture(t.TEXTURE_2D_ARRAY,Q.__webglTexture,t.TEXTURE0+R)}function Re(N,R){let Q=o.get(N);if(N.version>0&&Q.__version!==N.version){Ne(Q,N,R);return}s.bindTexture(t.TEXTURE_3D,Q.__webglTexture,t.TEXTURE0+R)}function le(N,R){let Q=o.get(N);if(N.version>0&&Q.__version!==N.version){ct(Q,N,R);return}s.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture,t.TEXTURE0+R)}let Ye={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},Ae={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},nt={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function bt(N,R){if(R.type===1015&&i.has("OES_texture_float_linear")===!1&&(R.magFilter===1006||R.magFilter===1007||R.magFilter===1005||R.magFilter===1008||R.minFilter===1006||R.minFilter===1007||R.minFilter===1005||R.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(N,t.TEXTURE_WRAP_S,Ye[R.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,Ye[R.wrapT]),N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texParameteri(N,t.TEXTURE_WRAP_R,Ye[R.wrapR]);if(t.texParameteri(N,t.TEXTURE_MAG_FILTER,Ae[R.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,Ae[R.minFilter]),R.compareFunction)t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,nt[R.compareFunction]);if(i.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===1003)return;if(R.minFilter!==1005&&R.minFilter!==1008)return;if(R.type===1015&&i.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||o.get(R).__currentAnisotropy){let Q=i.get("EXT_texture_filter_anisotropic");t.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,a.getMaxAnisotropy())),o.get(R).__currentAnisotropy=R.anisotropy}}}function be(N,R){let Q=!1;if(N.__webglInit===void 0)N.__webglInit=!0,R.addEventListener("dispose",O);let ge=R.source,Me=f.get(ge);if(Me===void 0)Me={},f.set(ge,Me);let de=pe(R);if(de!==N.__cacheKey){if(Me[de]===void 0)Me[de]={texture:t.createTexture(),usedTimes:0},h.memory.textures++,Q=!0;Me[de].usedTimes++;let qe=Me[N.__cacheKey];if(qe!==void 0){if(Me[N.__cacheKey].usedTimes--,qe.usedTimes===0)w(R)}N.__cacheKey=de,N.__webglTexture=Me[de].texture}return Q}function Ne(N,R,Q){let ge=t.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)ge=t.TEXTURE_2D_ARRAY;if(R.isData3DTexture)ge=t.TEXTURE_3D;let Me=be(N,R),de=R.source;s.bindTexture(ge,N.__webglTexture,t.TEXTURE0+Q);let qe=o.get(de);if(de.version!==qe.__version||Me===!0){s.activeTexture(t.TEXTURE0+Q);let We=It.getPrimaries(It.workingColorSpace),Ke=R.colorSpace===""?null:It.getPrimaries(R.colorSpace),xt=R.colorSpace===""||We===Ke?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let He=S(R.image,!1,a.maxTextureSize);He=Xe(R,He);let tt=l.convert(R.format,R.colorSpace),et=l.convert(R.type),Oe=b(R.internalFormat,tt,et,R.colorSpace,R.isVideoTexture);bt(ge,R);let Ue,ft=R.mipmaps,mt=R.isVideoTexture!==!0,wt=qe.__version===void 0||Me===!0,Y=de.dataReady,Le=M(R,He);if(R.isDepthTexture){if(Oe=D(R.format===1027,R.type),wt)if(mt)s.texStorage2D(t.TEXTURE_2D,1,Oe,He.width,He.height);else s.texImage2D(t.TEXTURE_2D,0,Oe,He.width,He.height,0,tt,et,null)}else if(R.isDataTexture)if(ft.length>0){if(mt&&wt)s.texStorage2D(t.TEXTURE_2D,Le,Oe,ft[0].width,ft[0].height);for(let Se=0,we=ft.length;Se<we;Se++)if(Ue=ft[Se],mt){if(Y)s.texSubImage2D(t.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,tt,et,Ue.data)}else s.texImage2D(t.TEXTURE_2D,Se,Oe,Ue.width,Ue.height,0,tt,et,Ue.data);R.generateMipmaps=!1}else if(mt){if(wt)s.texStorage2D(t.TEXTURE_2D,Le,Oe,He.width,He.height);if(Y)s.texSubImage2D(t.TEXTURE_2D,0,0,0,He.width,He.height,tt,et,He.data)}else s.texImage2D(t.TEXTURE_2D,0,Oe,He.width,He.height,0,tt,et,He.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(mt&&wt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Le,Oe,ft[0].width,ft[0].height,He.depth);for(let Se=0,we=ft.length;Se<we;Se++)if(Ue=ft[Se],R.format!==1023)if(tt!==null)if(mt){if(Y)if(R.layerUpdates.size>0){let Ze=Rh(Ue.width,Ue.height,R.format,R.type);for(let je of R.layerUpdates){let Et=Ue.data.subarray(je*Ze/Ue.data.BYTES_PER_ELEMENT,(je+1)*Ze/Ue.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Se,0,0,je,Ue.width,Ue.height,1,tt,Et)}R.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Se,0,0,0,Ue.width,Ue.height,He.depth,tt,Ue.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Se,Oe,Ue.width,Ue.height,He.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(mt){if(Y)s.texSubImage3D(t.TEXTURE_2D_ARRAY,Se,0,0,0,Ue.width,Ue.height,He.depth,tt,et,Ue.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,Se,Oe,Ue.width,Ue.height,He.depth,0,tt,et,Ue.data)}else{if(mt&&wt)s.texStorage2D(t.TEXTURE_2D,Le,Oe,ft[0].width,ft[0].height);for(let Se=0,we=ft.length;Se<we;Se++)if(Ue=ft[Se],R.format!==1023)if(tt!==null)if(mt){if(Y)s.compressedTexSubImage2D(t.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,tt,Ue.data)}else s.compressedTexImage2D(t.TEXTURE_2D,Se,Oe,Ue.width,Ue.height,0,Ue.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(mt){if(Y)s.texSubImage2D(t.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,tt,et,Ue.data)}else s.texImage2D(t.TEXTURE_2D,Se,Oe,Ue.width,Ue.height,0,tt,et,Ue.data)}else if(R.isDataArrayTexture)if(mt){if(wt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Le,Oe,He.width,He.height,He.depth);if(Y)if(R.layerUpdates.size>0){let Se=Rh(He.width,He.height,R.format,R.type);for(let we of R.layerUpdates){let Ze=He.data.subarray(we*Se/He.data.BYTES_PER_ELEMENT,(we+1)*Se/He.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,we,He.width,He.height,1,tt,et,Ze)}R.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,He.width,He.height,He.depth,tt,et,He.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,Oe,He.width,He.height,He.depth,0,tt,et,He.data);else if(R.isData3DTexture)if(mt){if(wt)s.texStorage3D(t.TEXTURE_3D,Le,Oe,He.width,He.height,He.depth);if(Y)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,He.width,He.height,He.depth,tt,et,He.data)}else s.texImage3D(t.TEXTURE_3D,0,Oe,He.width,He.height,He.depth,0,tt,et,He.data);else if(R.isFramebufferTexture){if(wt)if(mt)s.texStorage2D(t.TEXTURE_2D,Le,Oe,He.width,He.height);else{let Se=He.width,we=He.height;for(let Ze=0;Ze<Le;Ze++)s.texImage2D(t.TEXTURE_2D,Ze,Oe,Se,we,0,tt,et,null),Se>>=1,we>>=1}}else if(ft.length>0){if(mt&&wt){let Se=Be(ft[0]);s.texStorage2D(t.TEXTURE_2D,Le,Oe,Se.width,Se.height)}for(let Se=0,we=ft.length;Se<we;Se++)if(Ue=ft[Se],mt){if(Y)s.texSubImage2D(t.TEXTURE_2D,Se,0,0,tt,et,Ue)}else s.texImage2D(t.TEXTURE_2D,Se,Oe,tt,et,Ue);R.generateMipmaps=!1}else if(mt){if(wt){let Se=Be(He);s.texStorage2D(t.TEXTURE_2D,Le,Oe,Se.width,Se.height)}if(Y)s.texSubImage2D(t.TEXTURE_2D,0,0,0,tt,et,He)}else s.texImage2D(t.TEXTURE_2D,0,Oe,tt,et,He);if(y(R))x(ge);if(qe.__version=de.version,R.onUpdate)R.onUpdate(R)}N.__version=R.version}function ct(N,R,Q){if(R.image.length!==6)return;let ge=be(N,R),Me=R.source;s.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+Q);let de=o.get(Me);if(Me.version!==de.__version||ge===!0){s.activeTexture(t.TEXTURE0+Q);let qe=It.getPrimaries(It.workingColorSpace),We=R.colorSpace===""?null:It.getPrimaries(R.colorSpace),Ke=R.colorSpace===""||qe===We?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let xt=R.isCompressedTexture||R.image[0].isCompressedTexture,He=R.image[0]&&R.image[0].isDataTexture,tt=[];for(let we=0;we<6;we++){if(!xt&&!He)tt[we]=S(R.image[we],!0,a.maxCubemapSize);else tt[we]=He?R.image[we].image:R.image[we];tt[we]=Xe(R,tt[we])}let et=tt[0],Oe=l.convert(R.format,R.colorSpace),Ue=l.convert(R.type),ft=b(R.internalFormat,Oe,Ue,R.colorSpace),mt=R.isVideoTexture!==!0,wt=de.__version===void 0||ge===!0,Y=Me.dataReady,Le=M(R,et);bt(t.TEXTURE_CUBE_MAP,R);let Se;if(xt){if(mt&&wt)s.texStorage2D(t.TEXTURE_CUBE_MAP,Le,ft,et.width,et.height);for(let we=0;we<6;we++){Se=tt[we].mipmaps;for(let Ze=0;Ze<Se.length;Ze++){let je=Se[Ze];if(R.format!==1023)if(Oe!==null)if(mt){if(Y)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze,0,0,je.width,je.height,Oe,je.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze,ft,je.width,je.height,0,je.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(mt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze,0,0,je.width,je.height,Oe,Ue,je.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze,ft,je.width,je.height,0,Oe,Ue,je.data)}}}else{if(Se=R.mipmaps,mt&&wt){if(Se.length>0)Le++;let we=Be(tt[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,Le,ft,we.width,we.height)}for(let we=0;we<6;we++)if(He){if(mt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,tt[we].width,tt[we].height,Oe,Ue,tt[we].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ft,tt[we].width,tt[we].height,0,Oe,Ue,tt[we].data);for(let Ze=0;Ze<Se.length;Ze++){let Et=Se[Ze].image[we].image;if(mt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze+1,0,0,Et.width,Et.height,Oe,Ue,Et.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze+1,ft,Et.width,Et.height,0,Oe,Ue,Et.data)}}else{if(mt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Oe,Ue,tt[we])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ft,Oe,Ue,tt[we]);for(let Ze=0;Ze<Se.length;Ze++){let je=Se[Ze];if(mt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze+1,0,0,Oe,Ue,je.image[we])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ze+1,ft,Oe,Ue,je.image[we])}}}if(y(R))x(t.TEXTURE_CUBE_MAP);if(de.__version=Me.version,R.onUpdate)R.onUpdate(R)}N.__version=R.version}function it(N,R,Q,ge,Me,de){let qe=l.convert(Q.format,Q.colorSpace),We=l.convert(Q.type),Ke=b(Q.internalFormat,qe,We,Q.colorSpace),xt=o.get(R),He=o.get(Q);if(He.__renderTarget=R,!xt.__hasExternalTextures){let tt=Math.max(1,R.width>>de),et=Math.max(1,R.height>>de);if(Me===t.TEXTURE_3D||Me===t.TEXTURE_2D_ARRAY)s.texImage3D(Me,de,Ke,tt,et,R.depth,0,qe,We,null);else s.texImage2D(Me,de,Ke,tt,et,0,qe,We,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,N),fe(R))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,Me,He.__webglTexture,0,Te(R));else if(Me===t.TEXTURE_2D||Me>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ge,Me,He.__webglTexture,de);s.bindFramebuffer(t.FRAMEBUFFER,null)}function Ve(N,R,Q){if(t.bindRenderbuffer(t.RENDERBUFFER,N),R.depthBuffer){let ge=R.depthTexture,Me=ge&&ge.isDepthTexture?ge.type:null,de=D(R.stencilBuffer,Me),qe=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,We=Te(R);if(fe(R))c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,We,de,R.width,R.height);else if(Q)t.renderbufferStorageMultisample(t.RENDERBUFFER,We,de,R.width,R.height);else t.renderbufferStorage(t.RENDERBUFFER,de,R.width,R.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,qe,t.RENDERBUFFER,N)}else{let ge=R.textures;for(let Me=0;Me<ge.length;Me++){let de=ge[Me],qe=l.convert(de.format,de.colorSpace),We=l.convert(de.type),Ke=b(de.internalFormat,qe,We,de.colorSpace),xt=Te(R);if(Q&&fe(R)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,xt,Ke,R.width,R.height);else if(fe(R))c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt,Ke,R.width,R.height);else t.renderbufferStorage(t.RENDERBUFFER,Ke,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function W(N,R){if(R&&R.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ge=o.get(R.depthTexture);if(ge.__renderTarget=R,!ge.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0;ve(R.depthTexture,0);let Me=ge.__webglTexture,de=Te(R);if(R.depthTexture.format===1026)if(fe(R))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Me,0,de);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Me,0);else if(R.depthTexture.format===1027)if(fe(R))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Me,0,de);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Me,0);else throw Error("Unknown depthTexture format")}function ae(N){let R=o.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let ge=N.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(ge){let Me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ge.removeEventListener("dispose",Me)};ge.addEventListener("dispose",Me),R.__depthDisposeCallback=Me}R.__boundDepthTexture=ge}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(Q)throw Error("target.depthTexture not supported in Cube render targets");W(R.__webglFramebuffer,N)}else if(Q){R.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(s.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[ge]),R.__webglDepthbuffer[ge]===void 0)R.__webglDepthbuffer[ge]=t.createRenderbuffer(),Ve(R.__webglDepthbuffer[ge],N,!1);else{let Me=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=R.__webglDepthbuffer[ge];t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,Me,t.RENDERBUFFER,de)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),Ve(R.__webglDepthbuffer,N,!1);else{let ge=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Me),t.framebufferRenderbuffer(t.FRAMEBUFFER,ge,t.RENDERBUFFER,Me)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function xe(N,R,Q){let ge=o.get(N);if(R!==void 0)it(ge.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(Q!==void 0)ae(N)}function B(N){let R=N.texture,Q=o.get(N),ge=o.get(R);N.addEventListener("dispose",A);let Me=N.textures,de=N.isWebGLCubeRenderTarget===!0,qe=Me.length>1;if(!qe){if(ge.__webglTexture===void 0)ge.__webglTexture=t.createTexture();ge.__version=R.version,h.memory.textures++}if(de){Q.__webglFramebuffer=[];for(let We=0;We<6;We++)if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer[We]=[];for(let Ke=0;Ke<R.mipmaps.length;Ke++)Q.__webglFramebuffer[We][Ke]=t.createFramebuffer()}else Q.__webglFramebuffer[We]=t.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let We=0;We<R.mipmaps.length;We++)Q.__webglFramebuffer[We]=t.createFramebuffer()}else Q.__webglFramebuffer=t.createFramebuffer();if(qe)for(let We=0,Ke=Me.length;We<Ke;We++){let xt=o.get(Me[We]);if(xt.__webglTexture===void 0)xt.__webglTexture=t.createTexture(),h.memory.textures++}if(N.samples>0&&fe(N)===!1){Q.__webglMultisampledFramebuffer=t.createFramebuffer(),Q.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let We=0;We<Me.length;We++){let Ke=Me[We];Q.__webglColorRenderbuffer[We]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Q.__webglColorRenderbuffer[We]);let xt=l.convert(Ke.format,Ke.colorSpace),He=l.convert(Ke.type),tt=b(Ke.internalFormat,xt,He,Ke.colorSpace,N.isXRRenderTarget===!0),et=Te(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,et,tt,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+We,t.RENDERBUFFER,Q.__webglColorRenderbuffer[We])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer)Q.__webglDepthRenderbuffer=t.createRenderbuffer(),Ve(Q.__webglDepthRenderbuffer,N,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(de){s.bindTexture(t.TEXTURE_CUBE_MAP,ge.__webglTexture),bt(t.TEXTURE_CUBE_MAP,R);for(let We=0;We<6;We++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ke=0;Ke<R.mipmaps.length;Ke++)it(Q.__webglFramebuffer[We][Ke],N,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ke);else it(Q.__webglFramebuffer[We],N,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+We,0);if(y(R))x(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(qe){for(let We=0,Ke=Me.length;We<Ke;We++){let xt=Me[We],He=o.get(xt);if(s.bindTexture(t.TEXTURE_2D,He.__webglTexture),bt(t.TEXTURE_2D,xt),it(Q.__webglFramebuffer,N,xt,t.COLOR_ATTACHMENT0+We,t.TEXTURE_2D,0),y(xt))x(t.TEXTURE_2D)}s.unbindTexture()}else{let We=t.TEXTURE_2D;if(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)We=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(We,ge.__webglTexture),bt(We,R),R.mipmaps&&R.mipmaps.length>0)for(let Ke=0;Ke<R.mipmaps.length;Ke++)it(Q.__webglFramebuffer[Ke],N,R,t.COLOR_ATTACHMENT0,We,Ke);else it(Q.__webglFramebuffer,N,R,t.COLOR_ATTACHMENT0,We,0);if(y(R))x(We);s.unbindTexture()}if(N.depthBuffer)ae(N)}function ne(N){let R=N.textures;for(let Q=0,ge=R.length;Q<ge;Q++){let Me=R[Q];if(y(Me)){let de=C(N),qe=o.get(Me).__webglTexture;s.bindTexture(de,qe),x(de),s.unbindTexture()}}}let P=[],Ee=[];function ue(N){if(N.samples>0){if(fe(N)===!1){let{textures:R,width:Q,height:ge}=N,Me=t.COLOR_BUFFER_BIT,de=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,qe=o.get(N),We=R.length>1;if(We)for(let Ke=0;Ke<R.length;Ke++)s.bindFramebuffer(t.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ke,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,qe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ke,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Ke=0;Ke<R.length;Ke++){if(N.resolveDepthBuffer){if(N.depthBuffer)Me|=t.DEPTH_BUFFER_BIT;if(N.stencilBuffer&&N.resolveStencilBuffer)Me|=t.STENCIL_BUFFER_BIT}if(We){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,qe.__webglColorRenderbuffer[Ke]);let xt=o.get(R[Ke]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,xt,0)}if(t.blitFramebuffer(0,0,Q,ge,0,0,Q,ge,Me,t.NEAREST),d===!0){if(P.length=0,Ee.length=0,P.push(t.COLOR_ATTACHMENT0+Ke),N.depthBuffer&&N.resolveDepthBuffer===!1)P.push(de),Ee.push(de),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ee);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,P)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),We)for(let Ke=0;Ke<R.length;Ke++){s.bindFramebuffer(t.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ke,t.RENDERBUFFER,qe.__webglColorRenderbuffer[Ke]);let xt=o.get(R[Ke]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,qe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ke,t.TEXTURE_2D,xt,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){let R=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function Te(N){return Math.min(a.maxSamples,N.samples)}function fe(N){let R=o.get(N);return N.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function st(N){let R=h.render.frame;if(p.get(N)!==R)p.set(N,R),N.update()}function Xe(N,R){let{colorSpace:Q,format:ge,type:Me}=N;if(N.isCompressedTexture===!0||N.isVideoTexture===!0)return R;if(Q!=="srgb-linear"&&Q!=="")if(It.getTransfer(Q)==="srgb"){if(ge!==1023||Me!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",Q);return R}function Be(N){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement)u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height;else if(typeof VideoFrame<"u"&&N instanceof VideoFrame)u.width=N.displayWidth,u.height=N.displayHeight;else u.width=N.width,u.height=N.height;return u}this.allocateTextureUnit=ce,this.resetTextureUnits=ie,this.setTexture2D=ve,this.setTexture2DArray=oe,this.setTexture3D=Re,this.setTextureCube=le,this.rebindTextures=xe,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=it,this.useMultisampledRTT=fe}function cy(t,i){function s(o,a=""){let l,h=It.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(h==="srgb")if(l=i.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=i.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=i.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=i.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return h==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=i.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=i.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return h==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=i.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class Pu extends hn{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Ft extends Bt{constructor(){super();this.isGroup=!0,this.type="Group"}}var hy={type:"move"};class Ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,i,s){let o=null,a=null,l=null,h=this._targetRay,c=this._grip,d=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(let E of t.hand.values()){let S=i.getJointPose(E,s),y=this._getHandJoint(d,E);if(S!==null)y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius;y.visible=S!==null}let u=d.joints["index-finger-tip"],p=d.joints["thumb-tip"],m=u.position.distanceTo(p.position),f=0.02,_=0.005;if(d.inputState.pinching&&m>f+_)d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!d.inputState.pinching&&m<=f-_)d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(c!==null&&t.gripSpace){if(a=i.getPose(t.gripSpace,s),a!==null){if(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity);else c.hasLinearVelocity=!1;if(a.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity);else c.hasAngularVelocity=!1}}if(h!==null){if(o=i.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity);else h.hasLinearVelocity=!1;if(o.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity);else h.hasAngularVelocity=!1;this.dispatchEvent(hy)}}}if(h!==null)h.visible=o!==null;if(c!==null)c.visible=a!==null;if(d!==null)d.visible=l!==null;return this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let s=new Ft;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`;class Iu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){let o=new sn,a=t.properties.get(o);if(a.__webglTexture=i.texture,i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)this.depthNear=i.depthNear,this.depthFar=i.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new ai({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new te(new rn(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lu extends hs{constructor(t,i){super();let s=this,o=null,a=1,l=null,h="local-floor",c=1,d=null,u=null,p=null,m=null,f=null,_=null,E=new Iu,S=i.getContextAttributes(),y=null,x=null,C=[],b=[],D=new Pe,M=null,O=new hn;O.viewport=new kt;let A=new hn;A.viewport=new kt;let X=[O,A],w=new Pu,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(be){let Ne=C[be];if(Ne===void 0)Ne=new Ko,C[be]=Ne;return Ne.getTargetRaySpace()},this.getControllerGrip=function(be){let Ne=C[be];if(Ne===void 0)Ne=new Ko,C[be]=Ne;return Ne.getGripSpace()},this.getHand=function(be){let Ne=C[be];if(Ne===void 0)Ne=new Ko,C[be]=Ne;return Ne.getHandSpace()};function ie(be){let Ne=b.indexOf(be.inputSource);if(Ne===-1)return;let ct=C[Ne];if(ct!==void 0)ct.update(be.inputSource,be.frame,d||l),ct.dispatchEvent({type:be.type,data:be.inputSource})}function ce(){o.removeEventListener("select",ie),o.removeEventListener("selectstart",ie),o.removeEventListener("selectend",ie),o.removeEventListener("squeeze",ie),o.removeEventListener("squeezestart",ie),o.removeEventListener("squeezeend",ie),o.removeEventListener("end",ce),o.removeEventListener("inputsourceschange",pe);for(let be=0;be<C.length;be++){let Ne=b[be];if(Ne===null)continue;b[be]=null,C[be].disconnect(Ne)}L=null,k=null,E.reset(),t.setRenderTarget(y),f=null,m=null,p=null,o=null,x=null,bt.stop(),s.isPresenting=!1,t.setPixelRatio(M),t.setSize(D.width,D.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(be){if(a=be,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(be){if(h=be,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(be){d=be},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(be){if(o=be,o!==null){if(y=t.getRenderTarget(),o.addEventListener("select",ie),o.addEventListener("selectstart",ie),o.addEventListener("selectend",ie),o.addEventListener("squeeze",ie),o.addEventListener("squeezestart",ie),o.addEventListener("squeezeend",ie),o.addEventListener("end",ce),o.addEventListener("inputsourceschange",pe),S.xrCompatible!==!0)await i.makeXRCompatible();if(M=t.getPixelRatio(),t.getSize(D),o.renderState.layers===void 0){let Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(o,i,Ne),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Gi(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil})}else{let Ne=null,ct=null,it=null;if(S.depth)it=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ne=S.stencil?1027:1026,ct=S.stencil?1020:1014;let Ve={colorFormat:i.RGBA8,depthFormat:it,scaleFactor:a};p=new XRWebGLBinding(o,i),m=p.createProjectionLayer(Ve),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new Gi(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Hl(m.textureWidth,m.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),d=null,l=await o.requestReferenceSpace(h),bt.setContext(o),bt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function pe(be){for(let Ne=0;Ne<be.removed.length;Ne++){let ct=be.removed[Ne],it=b.indexOf(ct);if(it>=0)b[it]=null,C[it].disconnect(ct)}for(let Ne=0;Ne<be.added.length;Ne++){let ct=be.added[Ne],it=b.indexOf(ct);if(it===-1){for(let W=0;W<C.length;W++)if(W>=b.length){b.push(ct),it=W;break}else if(b[W]===null){b[W]=ct,it=W;break}if(it===-1)break}let Ve=C[it];if(Ve)Ve.connect(ct)}}let ve=new H,oe=new H;function Re(be,Ne,ct){ve.setFromMatrixPosition(Ne.matrixWorld),oe.setFromMatrixPosition(ct.matrixWorld);let it=ve.distanceTo(oe),Ve=Ne.projectionMatrix.elements,W=ct.projectionMatrix.elements,ae=Ve[14]/(Ve[10]-1),xe=Ve[14]/(Ve[10]+1),B=(Ve[9]+1)/Ve[5],ne=(Ve[9]-1)/Ve[5],P=(Ve[8]-1)/Ve[0],Ee=(W[8]+1)/W[0],ue=ae*P,Te=ae*Ee,fe=it/(-P+Ee),st=fe*-P;if(Ne.matrixWorld.decompose(be.position,be.quaternion,be.scale),be.translateX(st),be.translateZ(fe),be.matrixWorld.compose(be.position,be.quaternion,be.scale),be.matrixWorldInverse.copy(be.matrixWorld).invert(),Ve[10]===-1)be.projectionMatrix.copy(Ne.projectionMatrix),be.projectionMatrixInverse.copy(Ne.projectionMatrixInverse);else{let Xe=ae+fe,Be=xe+fe,N=ue-st,R=Te+(it-st),Q=B*xe/Be*Xe,ge=ne*xe/Be*Xe;be.projectionMatrix.makePerspective(N,R,Q,ge,Xe,Be),be.projectionMatrixInverse.copy(be.projectionMatrix).invert()}}function le(be,Ne){if(Ne===null)be.matrixWorld.copy(be.matrix);else be.matrixWorld.multiplyMatrices(Ne.matrixWorld,be.matrix);be.matrixWorldInverse.copy(be.matrixWorld).invert()}this.updateCamera=function(be){if(o===null)return;let{near:Ne,far:ct}=be;if(E.texture!==null){if(E.depthNear>0)Ne=E.depthNear;if(E.depthFar>0)ct=E.depthFar}if(w.near=A.near=O.near=Ne,w.far=A.far=O.far=ct,L!==w.near||k!==w.far)o.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,k=w.far;O.layers.mask=be.layers.mask|2,A.layers.mask=be.layers.mask|4,w.layers.mask=O.layers.mask|A.layers.mask;let it=be.parent,Ve=w.cameras;le(w,it);for(let W=0;W<Ve.length;W++)le(Ve[W],it);if(Ve.length===2)Re(w,O,A);else w.projectionMatrix.copy(O.projectionMatrix);Ye(be,w,it)};function Ye(be,Ne,ct){if(ct===null)be.matrix.copy(Ne.matrixWorld);else be.matrix.copy(ct.matrixWorld),be.matrix.invert(),be.matrix.multiply(Ne.matrixWorld);if(be.matrix.decompose(be.position,be.quaternion,be.scale),be.updateMatrixWorld(!0),be.projectionMatrix.copy(Ne.projectionMatrix),be.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),be.isPerspectiveCamera)be.fov=Ws*2*Math.atan(1/be.projectionMatrix.elements[5]),be.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(m===null&&f===null)return;return c},this.setFoveation=function(be){if(c=be,m!==null)m.fixedFoveation=be;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=be},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(w)};let Ae=null;function nt(be,Ne){if(u=Ne.getViewerPose(d||l),_=Ne,u!==null){let ct=u.views;if(f!==null)t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x);let it=!1;if(ct.length!==w.cameras.length)w.cameras.length=0,it=!0;for(let W=0;W<ct.length;W++){let ae=ct[W],xe=null;if(f!==null)xe=f.getViewport(ae);else{let ne=p.getViewSubImage(m,ae);if(xe=ne.viewport,W===0)t.setRenderTargetTextures(x,ne.colorTexture,m.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(x)}let B=X[W];if(B===void 0)B=new hn,B.layers.enable(W),B.viewport=new kt,X[W]=B;if(B.matrix.fromArray(ae.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(ae.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(xe.x,xe.y,xe.width,xe.height),W===0)w.matrix.copy(B.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(it===!0)w.cameras.push(B)}let Ve=o.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")){let W=p.getDepthInformation(ct[0]);if(W&&W.isValid&&W.texture)E.init(t,W,o.renderState)}}for(let ct=0;ct<C.length;ct++){let it=b[ct],Ve=C[ct];if(it!==null&&Ve!==void 0)Ve.update(it,Ne,d||l)}if(Ae)Ae(be,Ne);if(Ne.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:Ne});_=null}let bt=new _u;bt.setAnimationLoop(nt),this.setAnimationLoop=function(be){Ae=be},this.dispose=function(){}}}var rs=new Yn,fy=new vt;function py(t,i){function s(y,x){if(y.matrixAutoUpdate===!0)y.updateMatrix();x.value.copy(y.matrix)}function o(y,x){if(x.color.getRGB(y.fogColor.value,mu(t)),x.isFog)y.fogNear.value=x.near,y.fogFar.value=x.far;else if(x.isFogExp2)y.fogDensity.value=x.density}function a(y,x,C,b,D){if(x.isMeshBasicMaterial)l(y,x);else if(x.isMeshLambertMaterial)l(y,x);else if(x.isMeshToonMaterial)l(y,x),m(y,x);else if(x.isMeshPhongMaterial)l(y,x),p(y,x);else if(x.isMeshStandardMaterial){if(l(y,x),f(y,x),x.isMeshPhysicalMaterial)_(y,x,D)}else if(x.isMeshMatcapMaterial)l(y,x),E(y,x);else if(x.isMeshDepthMaterial)l(y,x);else if(x.isMeshDistanceMaterial)l(y,x),S(y,x);else if(x.isMeshNormalMaterial)l(y,x);else if(x.isLineBasicMaterial){if(h(y,x),x.isLineDashedMaterial)c(y,x)}else if(x.isPointsMaterial)d(y,x,C,b);else if(x.isSpriteMaterial)u(y,x);else if(x.isShadowMaterial)y.color.value.copy(x.color),y.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function l(y,x){if(y.opacity.value=x.opacity,x.color)y.diffuse.value.copy(x.color);if(x.emissive)y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)y.map.value=x.map,s(x.map,y.mapTransform);if(x.alphaMap)y.alphaMap.value=x.alphaMap,s(x.alphaMap,y.alphaMapTransform);if(x.bumpMap){if(y.bumpMap.value=x.bumpMap,s(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===1)y.bumpScale.value*=-1}if(x.normalMap){if(y.normalMap.value=x.normalMap,s(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===1)y.normalScale.value.negate()}if(x.displacementMap)y.displacementMap.value=x.displacementMap,s(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias;if(x.emissiveMap)y.emissiveMap.value=x.emissiveMap,s(x.emissiveMap,y.emissiveMapTransform);if(x.specularMap)y.specularMap.value=x.specularMap,s(x.specularMap,y.specularMapTransform);if(x.alphaTest>0)y.alphaTest.value=x.alphaTest;let C=i.get(x),{envMap:b,envMapRotation:D}=C;if(b){if(y.envMap.value=b,rs.copy(D),rs.x*=-1,rs.y*=-1,rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1)rs.y*=-1,rs.z*=-1;y.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(rs)),y.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio}if(x.lightMap)y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,s(x.lightMap,y.lightMapTransform);if(x.aoMap)y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,s(x.aoMap,y.aoMapTransform)}function h(y,x){if(y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map)y.map.value=x.map,s(x.map,y.mapTransform)}function c(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function d(y,x,C,b){if(y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*C,y.scale.value=b*0.5,x.map)y.map.value=x.map,s(x.map,y.uvTransform);if(x.alphaMap)y.alphaMap.value=x.alphaMap,s(x.alphaMap,y.alphaMapTransform);if(x.alphaTest>0)y.alphaTest.value=x.alphaTest}function u(y,x){if(y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map)y.map.value=x.map,s(x.map,y.mapTransform);if(x.alphaMap)y.alphaMap.value=x.alphaMap,s(x.alphaMap,y.alphaMapTransform);if(x.alphaTest>0)y.alphaTest.value=x.alphaTest}function p(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,0.0001)}function m(y,x){if(x.gradientMap)y.gradientMap.value=x.gradientMap}function f(y,x){if(y.metalness.value=x.metalness,x.metalnessMap)y.metalnessMap.value=x.metalnessMap,s(x.metalnessMap,y.metalnessMapTransform);if(y.roughness.value=x.roughness,x.roughnessMap)y.roughnessMap.value=x.roughnessMap,s(x.roughnessMap,y.roughnessMapTransform);if(x.envMap)y.envMapIntensity.value=x.envMapIntensity}function _(y,x,C){if(y.ior.value=x.ior,x.sheen>0){if(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)y.sheenColorMap.value=x.sheenColorMap,s(x.sheenColorMap,y.sheenColorMapTransform);if(x.sheenRoughnessMap)y.sheenRoughnessMap.value=x.sheenRoughnessMap,s(x.sheenRoughnessMap,y.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)y.clearcoatMap.value=x.clearcoatMap,s(x.clearcoatMap,y.clearcoatMapTransform);if(x.clearcoatRoughnessMap)y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,s(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(y.clearcoatNormalMap.value=x.clearcoatNormalMap,s(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)y.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)y.dispersion.value=x.dispersion;if(x.iridescence>0){if(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap)y.iridescenceMap.value=x.iridescenceMap,s(x.iridescenceMap,y.iridescenceMapTransform);if(x.iridescenceThicknessMap)y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,s(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform)}if(x.transmission>0){if(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap)y.transmissionMap.value=x.transmissionMap,s(x.transmissionMap,y.transmissionMapTransform);if(y.thickness.value=x.thickness,x.thicknessMap)y.thicknessMap.value=x.thicknessMap,s(x.thicknessMap,y.thicknessMapTransform);y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)y.anisotropyMap.value=x.anisotropyMap,s(x.anisotropyMap,y.anisotropyMapTransform)}if(y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap)y.specularColorMap.value=x.specularColorMap,s(x.specularColorMap,y.specularColorMapTransform);if(x.specularIntensityMap)y.specularIntensityMap.value=x.specularIntensityMap,s(x.specularIntensityMap,y.specularIntensityMapTransform)}function E(y,x){if(x.matcap)y.matcap.value=x.matcap}function S(y,x){let C=i.get(x).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function my(t,i,s,o){let a={},l={},h=[],c=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function d(C,b){let D=b.program;o.uniformBlockBinding(C,D)}function u(C,b){let D=a[C.id];if(D===void 0)E(C),D=p(C),a[C.id]=D,C.addEventListener("dispose",y);let M=b.program;o.updateUBOMapping(C,M);let O=i.render.frame;if(l[C.id]!==O)f(C),l[C.id]=O}function p(C){let b=m();C.__bindingPointIndex=b;let D=t.createBuffer(),{__size:M,usage:O}=C;return t.bindBuffer(t.UNIFORM_BUFFER,D),t.bufferData(t.UNIFORM_BUFFER,M,O),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,D),D}function m(){for(let C=0;C<c;C++)if(h.indexOf(C)===-1)return h.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let b=a[C.id],{uniforms:D,__cache:M}=C;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let O=0,A=D.length;O<A;O++){let X=Array.isArray(D[O])?D[O]:[D[O]];for(let w=0,L=X.length;w<L;w++){let k=X[w];if(_(k,O,w,M)===!0){let ie=k.__offset,ce=Array.isArray(k.value)?k.value:[k.value],pe=0;for(let ve=0;ve<ce.length;ve++){let oe=ce[ve],Re=S(oe);if(typeof oe==="number"||typeof oe==="boolean")k.__data[0]=oe,t.bufferSubData(t.UNIFORM_BUFFER,ie+pe,k.__data);else if(oe.isMatrix3)k.__data[0]=oe.elements[0],k.__data[1]=oe.elements[1],k.__data[2]=oe.elements[2],k.__data[3]=0,k.__data[4]=oe.elements[3],k.__data[5]=oe.elements[4],k.__data[6]=oe.elements[5],k.__data[7]=0,k.__data[8]=oe.elements[6],k.__data[9]=oe.elements[7],k.__data[10]=oe.elements[8],k.__data[11]=0;else oe.toArray(k.__data,pe),pe+=Re.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,ie,k.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function _(C,b,D,M){let O=C.value,A=b+"_"+D;if(M[A]===void 0){if(typeof O==="number"||typeof O==="boolean")M[A]=O;else M[A]=O.clone();return!0}else{let X=M[A];if(typeof O==="number"||typeof O==="boolean"){if(X!==O)return M[A]=O,!0}else if(X.equals(O)===!1)return X.copy(O),!0}return!1}function E(C){let b=C.uniforms,D=0,M=16;for(let A=0,X=b.length;A<X;A++){let w=Array.isArray(b[A])?b[A]:[b[A]];for(let L=0,k=w.length;L<k;L++){let ie=w[L],ce=Array.isArray(ie.value)?ie.value:[ie.value];for(let pe=0,ve=ce.length;pe<ve;pe++){let oe=ce[pe],Re=S(oe),le=D%M,Ye=le%Re.boundary,Ae=le+Ye;if(D+=Ye,Ae!==0&&M-Ae<Re.storage)D+=M-Ae;ie.__data=new Float32Array(Re.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=D,D+=Re.storage}}}let O=D%M;if(O>0)D+=M-O;return C.__size=D,C.__cache={},this}function S(C){let b={boundary:0,storage:0};if(typeof C==="number"||typeof C==="boolean")b.boundary=4,b.storage=4;else if(C.isVector2)b.boundary=8,b.storage=8;else if(C.isVector3||C.isColor)b.boundary=16,b.storage=12;else if(C.isVector4)b.boundary=16,b.storage=16;else if(C.isMatrix3)b.boundary=48,b.storage=48;else if(C.isMatrix4)b.boundary=64,b.storage=64;else if(C.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C);return b}function y(C){let b=C.target;b.removeEventListener("dispose",y);let D=h.indexOf(b.__bindingPointIndex);h.splice(D,1),t.deleteBuffer(a[b.id]),delete a[b.id],delete l[b.id]}function x(){for(let C in a)t.deleteBuffer(a[C]);h=[],a={},l={}}return{bind:d,update:u,dispose:x}}class Bl{constructor(t={}){let{canvas:i=xf(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=s.getContextAttributes().alpha}else f=l;let _=new Uint32Array(4),E=new Int32Array(4),S=null,y=null,x=[],C=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let b=this,D=!1,M=0,O=0,A=null,X=-1,w=null,L=new kt,k=new kt,ie=null,ce=new De(0),pe=0,{width:ve,height:oe}=i,Re=1,le=null,Ye=null,Ae=new kt(0,0,ve,oe),nt=new kt(0,0,ve,oe),bt=!1,be=new na,Ne=!1,ct=!1,it=new vt,Ve=new vt,W=new H,ae=new kt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function ne(){return A===null?Re:1}let P=s;function Ee(I,Z){return i.getContext(I,Z)}try{let I={alpha:!0,depth:o,stencil:a,antialias:h,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in i)i.setAttribute("data-engine","three.js r170");if(i.addEventListener("webglcontextlost",Se,!1),i.addEventListener("webglcontextrestored",we,!1),i.addEventListener("webglcontextcreationerror",Ze,!1),P===null){if(P=Ee("webgl2",I),P===null)if(Ee("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ue,Te,fe,st,Xe,Be,N,R,Q,ge,Me,de,qe,We,Ke,xt,He,tt,et,Oe,Ue,ft,mt,wt;function Y(){if(ue=new Im(P),ue.init(),ft=new cy(P,ue),Te=new Tm(P,ue,t,ft),fe=new oy(P,ue),Te.reverseDepthBuffer&&m)fe.buffers.depth.setReversed(!0);st=new Dm(P),Xe=new qg,Be=new ly(P,ue,fe,Xe,Te,ft,st),N=new Am(b),R=new Pm(b),Q=new Gf(P),mt=new Em(P,Q),ge=new Lm(P,Q,st,mt),Me=new Nm(P,ge,Q,st),et=new Om(P,Te,Be),xt=new wm(Xe),de=new Yg(b,N,R,ue,Te,mt,xt),qe=new py(b,Xe),We=new $g,Ke=new ty(ue),tt=new vm(b,N,R,fe,Me,f,c),He=new sy(b,Me,Te),wt=new my(P,st,Te,fe),Oe=new Sm(P,ue,st),Ue=new Fm(P,ue,st),st.programs=de.programs,b.capabilities=Te,b.extensions=ue,b.properties=Xe,b.renderLists=We,b.shadowMap=He,b.state=fe,b.info=st}Y();let Le=new Lu(b,P);this.xr=Le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=ue.get("WEBGL_lose_context");if(I)I.loseContext()},this.forceContextRestore=function(){let I=ue.get("WEBGL_lose_context");if(I)I.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(I){if(I===void 0)return;Re=I,this.setSize(ve,oe,!1)},this.getSize=function(I){return I.set(ve,oe)},this.setSize=function(I,Z,re=!0){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ve=I,oe=Z,i.width=Math.floor(I*Re),i.height=Math.floor(Z*Re),re===!0)i.style.width=I+"px",i.style.height=Z+"px";this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(ve*Re,oe*Re).floor()},this.setDrawingBufferSize=function(I,Z,re){ve=I,oe=Z,Re=re,i.width=Math.floor(I*re),i.height=Math.floor(Z*re),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(Ae)},this.setViewport=function(I,Z,re,se){if(I.isVector4)Ae.set(I.x,I.y,I.z,I.w);else Ae.set(I,Z,re,se);fe.viewport(L.copy(Ae).multiplyScalar(Re).round())},this.getScissor=function(I){return I.copy(nt)},this.setScissor=function(I,Z,re,se){if(I.isVector4)nt.set(I.x,I.y,I.z,I.w);else nt.set(I,Z,re,se);fe.scissor(k.copy(nt).multiplyScalar(Re).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(I){fe.setScissorTest(bt=I)},this.setOpaqueSort=function(I){le=I},this.setTransparentSort=function(I){Ye=I},this.getClearColor=function(I){return I.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(I=!0,Z=!0,re=!0){let se=0;if(I){let j=!1;if(A!==null){let ze=A.texture.format;j=ze===1033||ze===1031||ze===1029}if(j){let ze=A.texture.type,Qe=ze===1009||ze===1014||ze===1012||ze===1020||ze===1017||ze===1018,lt=tt.getClearColor(),ht=tt.getClearAlpha(),{r:_t,g:Mt,b:ut}=lt;if(Qe)_[0]=_t,_[1]=Mt,_[2]=ut,_[3]=ht,P.clearBufferuiv(P.COLOR,0,_);else E[0]=_t,E[1]=Mt,E[2]=ut,E[3]=ht,P.clearBufferiv(P.COLOR,0,E)}else se|=P.COLOR_BUFFER_BIT}if(Z)se|=P.DEPTH_BUFFER_BIT;if(re)se|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);P.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Se,!1),i.removeEventListener("webglcontextrestored",we,!1),i.removeEventListener("webglcontextcreationerror",Ze,!1),We.dispose(),Ke.dispose(),Xe.dispose(),N.dispose(),R.dispose(),Me.dispose(),mt.dispose(),wt.dispose(),de.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Gn),Le.removeEventListener("sessionend",Zr),On.stop()};function Se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let I=st.autoReset,Z=He.enabled,re=He.autoUpdate,se=He.needsUpdate,j=He.type;Y(),st.autoReset=I,He.enabled=Z,He.autoUpdate=re,He.needsUpdate=se,He.type=j}function Ze(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function je(I){let Z=I.target;Z.removeEventListener("dispose",je),Et(Z)}function Et(I){$t(I),Xe.remove(I)}function $t(I){let Z=Xe.get(I).programs;if(Z!==void 0){if(Z.forEach(function(re){de.releaseProgram(re)}),I.isShaderMaterial)de.releaseShaderCache(I)}}this.renderBufferDirect=function(I,Z,re,se,j,ze){if(Z===null)Z=xe;let Qe=j.isMesh&&j.matrixWorld.determinant()<0,lt=Ri(I,Z,re,se,j);fe.setMaterial(se,Qe);let ht=re.index,_t=1;if(se.wireframe===!0){if(ht=ge.getWireframeAttribute(re),ht===void 0)return;_t=2}let Mt=re.drawRange,ut=re.attributes.position,Lt=Mt.start*_t,Vt=(Mt.start+Mt.count)*_t;if(ze!==null)Lt=Math.max(Lt,ze.start*_t),Vt=Math.min(Vt,(ze.start+ze.count)*_t);if(ht!==null)Lt=Math.max(Lt,0),Vt=Math.min(Vt,ht.count);else if(ut!==void 0&&ut!==null)Lt=Math.max(Lt,0),Vt=Math.min(Vt,ut.count);let qt=Vt-Lt;if(qt<0||qt===1/0)return;mt.setup(j,se,lt,re,ht);let an,Nt=Oe;if(ht!==null)an=Q.get(ht),Nt=Ue,Nt.setIndex(an);if(j.isMesh)if(se.wireframe===!0)fe.setLineWidth(se.wireframeLinewidth*ne()),Nt.setMode(P.LINES);else Nt.setMode(P.TRIANGLES);else if(j.isLine){let dt=se.linewidth;if(dt===void 0)dt=1;if(fe.setLineWidth(dt*ne()),j.isLineSegments)Nt.setMode(P.LINES);else if(j.isLineLoop)Nt.setMode(P.LINE_LOOP);else Nt.setMode(P.LINE_STRIP)}else if(j.isPoints)Nt.setMode(P.POINTS);else if(j.isSprite)Nt.setMode(P.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Nt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(!ue.get("WEBGL_multi_draw")){let{_multiDrawStarts:dt,_multiDrawCounts:Cn,_multiDrawCount:Dt}=j,Sn=ht?Q.get(ht).bytesPerElement:1,gi=Xe.get(se).currentProgram.getUniforms();for(let yn=0;yn<Dt;yn++)gi.setValue(P,"_gl_DrawID",yn),Nt.render(dt[yn]/Sn,Cn[yn])}else Nt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)Nt.renderInstances(Lt,qt,j.count);else if(re.isInstancedBufferGeometry){let dt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Cn=Math.min(re.instanceCount,dt);Nt.renderInstances(Lt,qt,Cn)}else Nt.render(Lt,qt)};function tn(I,Z,re){if(I.transparent===!0&&I.side===2&&I.forceSinglePass===!1)I.side=1,I.needsUpdate=!0,Ai(I,Z,re),I.side=0,I.needsUpdate=!0,Ai(I,Z,re),I.side=2;else Ai(I,Z,re)}this.compile=function(I,Z,re=null){if(re===null)re=I;if(y=Ke.get(re),y.init(Z),C.push(y),re.traverseVisible(function(j){if(j.isLight&&j.layers.test(Z.layers)){if(y.pushLight(j),j.castShadow)y.pushShadow(j)}}),I!==re)I.traverseVisible(function(j){if(j.isLight&&j.layers.test(Z.layers)){if(y.pushLight(j),j.castShadow)y.pushShadow(j)}});y.setupLights();let se=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ze=j.material;if(ze)if(Array.isArray(ze))for(let Qe=0;Qe<ze.length;Qe++){let lt=ze[Qe];tn(lt,re,j),se.add(lt)}else tn(ze,re,j),se.add(ze)}),C.pop(),y=null,se},this.compileAsync=function(I,Z,re=null){let se=this.compile(I,Z,re);return new Promise((j)=>{function ze(){if(se.forEach(function(Qe){if(Xe.get(Qe).currentProgram.isReady())se.delete(Qe)}),se.size===0){j(I);return}setTimeout(ze,10)}if(ue.get("KHR_parallel_shader_compile")!==null)ze();else setTimeout(ze,10)})};let Ot=null;function Jn(I){if(Ot)Ot(I)}function Gn(){On.stop()}function Zr(){On.start()}let On=new _u;if(On.setAnimationLoop(Jn),typeof self<"u")On.setContext(self);this.setAnimationLoop=function(I){Ot=I,Le.setAnimationLoop(I),I===null?On.stop():On.start()},Le.addEventListener("sessionstart",Gn),Le.addEventListener("sessionend",Zr),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(Z.parent===null&&Z.matrixWorldAutoUpdate===!0)Z.updateMatrixWorld();if(Le.enabled===!0&&Le.isPresenting===!0){if(Le.cameraAutoUpdate===!0)Le.updateCamera(Z);Z=Le.getCamera()}if(I.isScene===!0)I.onBeforeRender(b,I,Z,A);if(y=Ke.get(I,C.length),y.init(Z),C.push(y),Ve.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),be.setFromProjectionMatrix(Ve),ct=this.localClippingEnabled,Ne=xt.init(this.clippingPlanes,ct),S=We.get(I,x.length),S.init(),x.push(S),Le.enabled===!0&&Le.isPresenting===!0){let ze=b.xr.getDepthSensingMesh();if(ze!==null)$i(ze,Z,-1/0,b.sortObjects)}if($i(I,Z,0,b.sortObjects),S.finish(),b.sortObjects===!0)S.sort(le,Ye);if(B=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,B)tt.addToRenderList(S,I);if(this.info.render.frame++,Ne===!0)xt.beginShadows();let re=y.state.shadowsArray;if(He.render(re,I,Z),Ne===!0)xt.endShadows();if(this.info.autoReset===!0)this.info.reset();let se=S.opaque,j=S.transmissive;if(y.setupLights(),Z.isArrayCamera){let ze=Z.cameras;if(j.length>0)for(let Qe=0,lt=ze.length;Qe<lt;Qe++){let ht=ze[Qe];Ms(se,j,I,ht)}if(B)tt.render(I);for(let Qe=0,lt=ze.length;Qe<lt;Qe++){let ht=ze[Qe];jr(S,I,ht,ht.viewport)}}else{if(j.length>0)Ms(se,j,I,Z);if(B)tt.render(I);jr(S,I,Z)}if(A!==null)Be.updateMultisampleRenderTarget(A),Be.updateRenderTargetMipmap(A);if(I.isScene===!0)I.onAfterRender(b,I,Z);if(mt.resetDefaultState(),X=-1,w=null,C.pop(),C.length>0){if(y=C[C.length-1],Ne===!0)xt.setGlobalState(b.clippingPlanes,y.state.camera)}else y=null;if(x.pop(),x.length>0)S=x[x.length-1];else S=null};function $i(I,Z,re,se){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD){if(I.autoUpdate===!0)I.update(Z)}else if(I.isLight){if(y.pushLight(I),I.castShadow)y.pushShadow(I)}else if(I.isSprite){if(!I.frustumCulled||be.intersectsSprite(I)){if(se)ae.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ve);let Qe=Me.update(I),lt=I.material;if(lt.visible)S.push(I,Qe,lt,re,ae.z,null)}}else if(I.isMesh||I.isLine||I.isPoints){if(!I.frustumCulled||be.intersectsObject(I)){let Qe=Me.update(I),lt=I.material;if(se){if(I.boundingSphere!==void 0){if(I.boundingSphere===null)I.computeBoundingSphere();ae.copy(I.boundingSphere.center)}else{if(Qe.boundingSphere===null)Qe.computeBoundingSphere();ae.copy(Qe.boundingSphere.center)}ae.applyMatrix4(I.matrixWorld).applyMatrix4(Ve)}if(Array.isArray(lt)){let ht=Qe.groups;for(let _t=0,Mt=ht.length;_t<Mt;_t++){let ut=ht[_t],Lt=lt[ut.materialIndex];if(Lt&&Lt.visible)S.push(I,Qe,Lt,re,ae.z,ut)}}else if(lt.visible)S.push(I,Qe,lt,re,ae.z,null)}}}let ze=I.children;for(let Qe=0,lt=ze.length;Qe<lt;Qe++)$i(ze[Qe],Z,re,se)}function jr(I,Z,re,se){let{opaque:j,transmissive:ze,transparent:Qe}=I;if(y.setupLightsView(re),Ne===!0)xt.setGlobalState(b.clippingPlanes,re);if(se)fe.viewport(L.copy(se));if(j.length>0)Ji(j,Z,re);if(ze.length>0)Ji(ze,Z,re);if(Qe.length>0)Ji(Qe,Z,re);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ms(I,Z,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[se.id]===void 0)y.state.transmissionRenderTarget[se.id]=new Gi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace});let ze=y.state.transmissionRenderTarget[se.id],Qe=se.viewport||L;ze.setSize(Qe.z,Qe.w);let lt=b.getRenderTarget();if(b.setRenderTarget(ze),b.getClearColor(ce),pe=b.getClearAlpha(),pe<1)b.setClearColor(16777215,0.5);if(b.clear(),B)tt.render(re);let ht=b.toneMapping;b.toneMapping=0;let _t=se.viewport;if(se.viewport!==void 0)se.viewport=void 0;if(y.setupLightsView(se),Ne===!0)xt.setGlobalState(b.clippingPlanes,se);if(Ji(I,re,se),Be.updateMultisampleRenderTarget(ze),Be.updateRenderTargetMipmap(ze),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let ut=0,Lt=Z.length;ut<Lt;ut++){let Vt=Z[ut],{object:qt,geometry:an,material:Nt,group:dt}=Vt;if(Nt.side===2&&qt.layers.test(se.layers)){let Cn=Nt.side;Nt.side=1,Nt.needsUpdate=!0,Qr(qt,re,se,an,Nt,dt),Nt.side=Cn,Nt.needsUpdate=!0,Mt=!0}}if(Mt===!0)Be.updateMultisampleRenderTarget(ze),Be.updateRenderTargetMipmap(ze)}if(b.setRenderTarget(lt),b.setClearColor(ce,pe),_t!==void 0)se.viewport=_t;b.toneMapping=ht}function Ji(I,Z,re){let se=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,ze=I.length;j<ze;j++){let Qe=I[j],{object:lt,geometry:ht}=Qe,_t=se===null?Qe.material:se,Mt=Qe.group;if(lt.layers.test(re.layers))Qr(lt,Z,re,ht,_t,Mt)}}function Qr(I,Z,re,se,j,ze){if(I.onBeforeRender(b,Z,re,se,j,ze),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(b,Z,re,se,I,ze),j.transparent===!0&&j.side===2&&j.forceSinglePass===!1)j.side=1,j.needsUpdate=!0,b.renderBufferDirect(re,Z,se,j,I,ze),j.side=0,j.needsUpdate=!0,b.renderBufferDirect(re,Z,se,j,I,ze),j.side=2;else b.renderBufferDirect(re,Z,se,j,I,ze);I.onAfterRender(b,Z,re,se,j,ze)}function Ai(I,Z,re){if(Z.isScene!==!0)Z=xe;let se=Xe.get(I),j=y.state.lights,ze=y.state.shadowsArray,Qe=j.state.version,lt=de.getParameters(I,j.state,ze,Z,re),ht=de.getProgramCacheKey(lt),_t=se.programs;if(se.environment=I.isMeshStandardMaterial?Z.environment:null,se.fog=Z.fog,se.envMap=(I.isMeshStandardMaterial?R:N).get(I.envMap||se.environment),se.envMapRotation=se.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,_t===void 0)I.addEventListener("dispose",je),_t=new Map,se.programs=_t;let Mt=_t.get(ht);if(Mt!==void 0){if(se.currentProgram===Mt&&se.lightsStateVersion===Qe)return er(I,lt),Mt}else lt.uniforms=de.getUniforms(I),I.onBeforeCompile(lt,b),Mt=de.acquireProgram(lt,ht),_t.set(ht,Mt),se.uniforms=lt.uniforms;let ut=se.uniforms;if(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)ut.clippingPlanes=xt.uniform;if(er(I,lt),se.needsLights=zt(I),se.lightsStateVersion=Qe,se.needsLights)ut.ambientLightColor.value=j.state.ambient,ut.lightProbe.value=j.state.probe,ut.directionalLights.value=j.state.directional,ut.directionalLightShadows.value=j.state.directionalShadow,ut.spotLights.value=j.state.spot,ut.spotLightShadows.value=j.state.spotShadow,ut.rectAreaLights.value=j.state.rectArea,ut.ltc_1.value=j.state.rectAreaLTC1,ut.ltc_2.value=j.state.rectAreaLTC2,ut.pointLights.value=j.state.point,ut.pointLightShadows.value=j.state.pointShadow,ut.hemisphereLights.value=j.state.hemi,ut.directionalShadowMap.value=j.state.directionalShadowMap,ut.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ut.spotShadowMap.value=j.state.spotShadowMap,ut.spotLightMatrix.value=j.state.spotLightMatrix,ut.spotLightMap.value=j.state.spotLightMap,ut.pointShadowMap.value=j.state.pointShadowMap,ut.pointShadowMatrix.value=j.state.pointShadowMatrix;return se.currentProgram=Mt,se.uniformsList=null,Mt}function eo(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=Cr.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function er(I,Z){let re=Xe.get(I);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}function Ri(I,Z,re,se,j){if(Z.isScene!==!0)Z=xe;Be.resetTextureUnits();let ze=Z.fog,Qe=se.isMeshStandardMaterial?Z.environment:null,lt=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:"srgb-linear",ht=(se.isMeshStandardMaterial?R:N).get(se.envMap||Qe),_t=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Mt=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ut=!!re.morphAttributes.position,Lt=!!re.morphAttributes.normal,Vt=!!re.morphAttributes.color,qt=0;if(se.toneMapped){if(A===null||A.isXRRenderTarget===!0)qt=b.toneMapping}let an=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Nt=an!==void 0?an.length:0,dt=Xe.get(se),Cn=y.state.lights;if(Ne===!0){if(ct===!0||I!==w){let xn=I===w&&se.id===X;xt.setState(se,I,xn)}}let Dt=!1;if(se.version===dt.__version){if(dt.needsLights&&dt.lightsStateVersion!==Cn.state.version)Dt=!0;else if(dt.outputColorSpace!==lt)Dt=!0;else if(j.isBatchedMesh&&dt.batching===!1)Dt=!0;else if(!j.isBatchedMesh&&dt.batching===!0)Dt=!0;else if(j.isBatchedMesh&&dt.batchingColor===!0&&j.colorTexture===null)Dt=!0;else if(j.isBatchedMesh&&dt.batchingColor===!1&&j.colorTexture!==null)Dt=!0;else if(j.isInstancedMesh&&dt.instancing===!1)Dt=!0;else if(!j.isInstancedMesh&&dt.instancing===!0)Dt=!0;else if(j.isSkinnedMesh&&dt.skinning===!1)Dt=!0;else if(!j.isSkinnedMesh&&dt.skinning===!0)Dt=!0;else if(j.isInstancedMesh&&dt.instancingColor===!0&&j.instanceColor===null)Dt=!0;else if(j.isInstancedMesh&&dt.instancingColor===!1&&j.instanceColor!==null)Dt=!0;else if(j.isInstancedMesh&&dt.instancingMorph===!0&&j.morphTexture===null)Dt=!0;else if(j.isInstancedMesh&&dt.instancingMorph===!1&&j.morphTexture!==null)Dt=!0;else if(dt.envMap!==ht)Dt=!0;else if(se.fog===!0&&dt.fog!==ze)Dt=!0;else if(dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==xt.numPlanes||dt.numIntersection!==xt.numIntersection))Dt=!0;else if(dt.vertexAlphas!==_t)Dt=!0;else if(dt.vertexTangents!==Mt)Dt=!0;else if(dt.morphTargets!==ut)Dt=!0;else if(dt.morphNormals!==Lt)Dt=!0;else if(dt.morphColors!==Vt)Dt=!0;else if(dt.toneMapping!==qt)Dt=!0;else if(dt.morphTargetsCount!==Nt)Dt=!0}else Dt=!0,dt.__version=se.version;let Sn=dt.currentProgram;if(Dt===!0)Sn=Ai(se,Z,j);let gi=!1,yn=!1,Jt=!1,Ut=Sn.getUniforms(),_n=dt.uniforms;if(fe.useProgram(Sn.program))gi=!0,yn=!0,Jt=!0;if(se.id!==X)X=se.id,yn=!0;if(gi||w!==I){if(fe.buffers.depth.getReversed())it.copy(I.projectionMatrix),bf(it),vf(it),Ut.setValue(P,"projectionMatrix",it);else Ut.setValue(P,"projectionMatrix",I.projectionMatrix);Ut.setValue(P,"viewMatrix",I.matrixWorldInverse);let Zn=Ut.map.cameraPosition;if(Zn!==void 0)Zn.setValue(P,W.setFromMatrixPosition(I.matrixWorld));if(Te.logarithmicDepthBuffer)Ut.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2));if(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)Ut.setValue(P,"isOrthographic",I.isOrthographicCamera===!0);if(w!==I)w=I,yn=!0,Jt=!0}if(j.isSkinnedMesh){Ut.setOptional(P,j,"bindMatrix"),Ut.setOptional(P,j,"bindMatrixInverse");let xn=j.skeleton;if(xn){if(xn.boneTexture===null)xn.computeBoneTexture();Ut.setValue(P,"boneTexture",xn.boneTexture,Be)}}if(j.isBatchedMesh){if(Ut.setOptional(P,j,"batchingTexture"),Ut.setValue(P,"batchingTexture",j._matricesTexture,Be),Ut.setOptional(P,j,"batchingIdTexture"),Ut.setValue(P,"batchingIdTexture",j._indirectTexture,Be),Ut.setOptional(P,j,"batchingColorTexture"),j._colorsTexture!==null)Ut.setValue(P,"batchingColorTexture",j._colorsTexture,Be)}let hi=re.morphAttributes;if(hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)et.update(j,re,Sn);if(yn||dt.receiveShadow!==j.receiveShadow)dt.receiveShadow=j.receiveShadow,Ut.setValue(P,"receiveShadow",j.receiveShadow);if(se.isMeshGouraudMaterial&&se.envMap!==null)_n.envMap.value=ht,_n.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1;if(se.isMeshStandardMaterial&&se.envMap===null&&Z.environment!==null)_n.envMapIntensity.value=Z.environmentIntensity;if(yn){if(Ut.setValue(P,"toneMappingExposure",b.toneMappingExposure),dt.needsLights)Ci(_n,Jt);if(ze&&se.fog===!0)qe.refreshFogUniforms(_n,ze);qe.refreshMaterialUniforms(_n,se,Re,oe,y.state.transmissionRenderTarget[I.id]),Cr.upload(P,eo(dt),_n,Be)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0)Cr.upload(P,eo(dt),_n,Be),se.uniformsNeedUpdate=!1;if(se.isSpriteMaterial)Ut.setValue(P,"center",j.center);if(Ut.setValue(P,"modelViewMatrix",j.modelViewMatrix),Ut.setValue(P,"normalMatrix",j.normalMatrix),Ut.setValue(P,"modelMatrix",j.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let xn=se.uniformsGroups;for(let Zn=0,jn=xn.length;Zn<jn;Zn++){let bs=xn[Zn];wt.update(bs,Sn),wt.bind(bs,Sn)}}return Sn}function Ci(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function zt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}if(this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Z,re){Xe.get(I.texture).__webglTexture=Z,Xe.get(I.depthTexture).__webglTexture=re;let se=Xe.get(I);if(se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,!se.__autoAllocateDepthBuffer){if(ue.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(I,Z){let re=Xe.get(I);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,re=0){A=I,M=Z,O=re;let se=!0,j=null,ze=!1,Qe=!1;if(I){let ht=Xe.get(I);if(ht.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(P.FRAMEBUFFER,null),se=!1;else if(ht.__webglFramebuffer===void 0)Be.setupRenderTarget(I);else if(ht.__hasExternalTextures)Be.rebindTextures(I,Xe.get(I.texture).__webglTexture,Xe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ut=I.depthTexture;if(ht.__boundDepthTexture!==ut){if(ut!==null&&Xe.has(ut)&&(I.width!==ut.image.width||I.height!==ut.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(I)}}let _t=I.texture;if(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)Qe=!0;let Mt=Xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget){if(Array.isArray(Mt[Z]))j=Mt[Z][re];else j=Mt[Z];ze=!0}else if(I.samples>0&&Be.useMultisampledRTT(I)===!1)j=Xe.get(I).__webglMultisampledFramebuffer;else if(Array.isArray(Mt))j=Mt[re];else j=Mt;L.copy(I.viewport),k.copy(I.scissor),ie=I.scissorTest}else L.copy(Ae).multiplyScalar(Re).floor(),k.copy(nt).multiplyScalar(Re).floor(),ie=bt;if(fe.bindFramebuffer(P.FRAMEBUFFER,j)&&se)fe.drawBuffers(I,j);if(fe.viewport(L),fe.scissor(k),fe.setScissorTest(ie),ze){let ht=Xe.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht.__webglTexture,re)}else if(Qe){let ht=Xe.get(I.texture),_t=Z||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ht.__webglTexture,re||0,_t)}X=-1},this.readRenderTargetPixels=function(I,Z,re,se,j,ze,Qe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=Xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qe!==void 0)lt=lt[Qe];if(lt){fe.bindFramebuffer(P.FRAMEBUFFER,lt);try{let ht=I.texture,{format:_t,type:Mt}=ht;if(!Te.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Z>=0&&Z<=I.width-se&&(re>=0&&re<=I.height-j))P.readPixels(Z,re,se,j,ft.convert(_t),ft.convert(Mt),ze)}finally{let ht=A!==null?Xe.get(A).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(I,Z,re,se,j,ze,Qe){if(!(I&&I.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=Xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qe!==void 0)lt=lt[Qe];if(lt){let ht=I.texture,{format:_t,type:Mt}=ht;if(!Te.textureFormatReadable(_t))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Mt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=I.width-se&&(re>=0&&re<=I.height-j)){fe.bindFramebuffer(P.FRAMEBUFFER,lt);let ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.bufferData(P.PIXEL_PACK_BUFFER,ze.byteLength,P.STREAM_READ),P.readPixels(Z,re,se,j,ft.convert(_t),ft.convert(Mt),0);let Lt=A!==null?Xe.get(A).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,Lt);let Vt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Mf(P,Vt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ze),P.deleteBuffer(ut),P.deleteSync(Vt),ze}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,re=0){if(I.isTexture!==!0)Tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,I=arguments[1];let se=Math.pow(2,-re),j=Math.floor(I.image.width*se),ze=Math.floor(I.image.height*se),Qe=Z!==null?Z.x:0,lt=Z!==null?Z.y:0;Be.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,re,0,0,Qe,lt,j,ze),fe.unbindTexture()},this.copyTextureToTexture=function(I,Z,re=null,se=null,j=0){if(I.isTexture!==!0)Tr("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,I=arguments[1],Z=arguments[2],j=arguments[3]||0,re=null;let ze,Qe,lt,ht,_t,Mt,ut,Lt,Vt,qt=I.isCompressedTexture?I.mipmaps[j]:I.image;if(re!==null)ze=re.max.x-re.min.x,Qe=re.max.y-re.min.y,lt=re.isBox3?re.max.z-re.min.z:1,ht=re.min.x,_t=re.min.y,Mt=re.isBox3?re.min.z:0;else ze=qt.width,Qe=qt.height,lt=qt.depth||1,ht=0,_t=0,Mt=0;if(se!==null)ut=se.x,Lt=se.y,Vt=se.z;else ut=0,Lt=0,Vt=0;let an=ft.convert(Z.format),Nt=ft.convert(Z.type),dt;if(Z.isData3DTexture)Be.setTexture3D(Z,0),dt=P.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)Be.setTexture2DArray(Z,0),dt=P.TEXTURE_2D_ARRAY;else Be.setTexture2D(Z,0),dt=P.TEXTURE_2D;P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);let Cn=P.getParameter(P.UNPACK_ROW_LENGTH),Dt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Sn=P.getParameter(P.UNPACK_SKIP_PIXELS),gi=P.getParameter(P.UNPACK_SKIP_ROWS),yn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,qt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,_t),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Mt);let Jt=I.isDataArrayTexture||I.isData3DTexture,Ut=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let _n=Xe.get(I),hi=Xe.get(Z),xn=Xe.get(_n.__renderTarget),Zn=Xe.get(hi.__renderTarget);fe.bindFramebuffer(P.READ_FRAMEBUFFER,xn.__webglFramebuffer),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let jn=0;jn<lt;jn++){if(Jt)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xe.get(I).__webglTexture,j,Mt+jn);if(I.isDepthTexture){if(Ut)P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xe.get(Z).__webglTexture,j,Vt+jn);P.blitFramebuffer(ht,_t,ze,Qe,ut,Lt,ze,Qe,P.DEPTH_BUFFER_BIT,P.NEAREST)}else if(Ut)P.copyTexSubImage3D(dt,j,ut,Lt,Vt+jn,ht,_t,ze,Qe);else P.copyTexSubImage2D(dt,j,ut,Lt,Vt+jn,ht,_t,ze,Qe)}fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Ut)if(I.isDataTexture||I.isData3DTexture)P.texSubImage3D(dt,j,ut,Lt,Vt,ze,Qe,lt,an,Nt,qt.data);else if(Z.isCompressedArrayTexture)P.compressedTexSubImage3D(dt,j,ut,Lt,Vt,ze,Qe,lt,an,qt.data);else P.texSubImage3D(dt,j,ut,Lt,Vt,ze,Qe,lt,an,Nt,qt);else if(I.isDataTexture)P.texSubImage2D(P.TEXTURE_2D,j,ut,Lt,ze,Qe,an,Nt,qt.data);else if(I.isCompressedTexture)P.compressedTexSubImage2D(P.TEXTURE_2D,j,ut,Lt,qt.width,qt.height,an,qt.data);else P.texSubImage2D(P.TEXTURE_2D,j,ut,Lt,ze,Qe,an,Nt,qt);if(P.pixelStorei(P.UNPACK_ROW_LENGTH,Cn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Sn),P.pixelStorei(P.UNPACK_SKIP_ROWS,gi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,yn),j===0&&Z.generateMipmaps)P.generateMipmap(dt);fe.unbindTexture()},this.copyTextureToTexture3D=function(I,Z,re=null,se=null,j=0){if(I.isTexture!==!0)Tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,I=arguments[2],Z=arguments[3],j=arguments[4]||0;return Tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Z,re,se,j)},this.initRenderTarget=function(I){if(Xe.get(I).__webglFramebuffer===void 0)Be.setupRenderTarget(I)},this.initTexture=function(I){if(I.isCubeTexture)Be.setTextureCube(I,0);else if(I.isData3DTexture)Be.setTexture3D(I,0);else if(I.isDataArrayTexture||I.isCompressedArrayTexture)Be.setTexture2DArray(I,0);else Be.setTexture2D(I,0);fe.unbindTexture()},this.resetState=function(){M=0,O=0,A=null,fe.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorspace=It._getDrawingBufferColorSpace(t),i.unpackColorSpace=It._getUnpackColorSpace()}}class sa{constructor(t,i=1,s=1000){this.isFog=!0,this.name="",this.color=new De(t),this.near=i,this.far=s}clone(){return new sa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gr extends Bt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){if(super.copy(t,i),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);if(this.fog!==null)i.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)i.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)i.object.backgroundIntensity=this.backgroundIntensity;if(i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)i.object.environmentIntensity=this.environmentIntensity;return i.object.environmentRotation=this.environmentRotation.toArray(),i}}class kr{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=i.array[s+o];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Xn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Xn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var wn=new H;class ls{constructor(t,i,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)wn.fromBufferAttribute(this,i),wn.applyMatrix4(t),this.setXYZ(i,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)wn.fromBufferAttribute(this,i),wn.applyNormalMatrix(t),this.setXYZ(i,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)wn.fromBufferAttribute(this,i),wn.transformDirection(t),this.setXYZ(i,wn.x,wn.y,wn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];if(this.normalized)s=oi(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Xt(s,this.array);return this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){if(this.normalized)i=Xt(i,this.array);return this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){if(this.normalized)i=Xt(i,this.array);return this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){if(this.normalized)i=Xt(i,this.array);return this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){if(this.normalized)i=Xt(i,this.array);return this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];if(this.normalized)i=oi(i,this.array);return i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)i=oi(i,this.array);return i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)i=oi(i,this.array);return i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)i=oi(i,this.array);return i}setXY(t,i,s){if(t=t*this.data.stride+this.offset,this.normalized)i=Xt(i,this.array),s=Xt(s,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,o){if(t=t*this.data.stride+this.offset,this.normalized)i=Xt(i,this.array),s=Xt(s,this.array),o=Xt(o,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)i=Xt(i,this.array),s=Xt(s,this.array),o=Xt(o,this.array),a=Xt(a,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return new Kt(new this.array.constructor(i),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new ls(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Ks extends Bn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Os,_r=new H,Ns=new H,Us=new H,Hs=new Pe,xr=new Pe,Fu=new vt,Oo=new H,Mr=new H,No=new H,Ch=new Pe,fl=new Pe,Ph=new Pe;class Wr extends Bt{constructor(t=new Ks){super();if(this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Yt;let i=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new kr(i,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new ls(s,3,0,!1)),Os.setAttribute("uv",new ls(s,2,3,!1))}this.geometry=Os,this.material=t,this.center=new Pe(0.5,0.5)}raycast(t,i){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Ns.setFromMatrixScale(this.matrixWorld),Fu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Ns.multiplyScalar(-Us.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;Uo(Oo.set(-0.5,-0.5,0),Us,l,Ns,o,a),Uo(Mr.set(0.5,-0.5,0),Us,l,Ns,o,a),Uo(No.set(0.5,0.5,0),Us,l,Ns,o,a),Ch.set(0,0),fl.set(1,0),Ph.set(1,1);let h=t.ray.intersectTriangle(Oo,Mr,No,!1,_r);if(h===null){if(Uo(Mr.set(-0.5,0.5,0),Us,l,Ns,o,a),fl.set(0,1),h=t.ray.intersectTriangle(Oo,No,Mr,!1,_r),h===null)return}let c=t.ray.origin.distanceTo(_r);if(c<t.near||c>t.far)return;i.push({distance:c,point:_r.clone(),uv:Vn.getInterpolation(_r,Oo,Mr,No,Ch,fl,Ph,new Pe),face:null,object:this})}copy(t,i){if(super.copy(t,i),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function Uo(t,i,s,o,a,l){if(Hs.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)xr.x=l*Hs.x-a*Hs.y,xr.y=a*Hs.x+l*Hs.y;else xr.copy(Hs);t.copy(i),t.x+=xr.x,t.y+=xr.y,t.applyMatrix4(Fu)}var Ih=new H,Lh=new kt,Fh=new kt,gy=new H,Dh=new vt,Ho=new H,pl=new qn,Oh=new vt,ml=new Br;class zl extends te{constructor(t,i){super(t,i);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new Ln;this.boundingBox.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new qn;this.boundingSphere.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,Ho),this.boundingSphere.expandByPoint(Ho)}copy(t,i){if(super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,i){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(pl.copy(this.boundingSphere),pl.applyMatrix4(o),t.ray.intersectsSphere(pl)===!1)return;if(Oh.copy(o).invert(),ml.copy(t.ray).applyMatrix4(Oh),this.boundingBox!==null){if(ml.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,i,ml)}getVertexPosition(t,i){return super.getVertexPosition(t,i),this.applyBoneTransform(t,i),i}bind(t,i){if(this.skeleton=t,i===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld;this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new kt,i=this.geometry.attributes.skinWeight;for(let s=0,o=i.count;s<o;s++){t.fromBufferAttribute(i,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);i.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){let s=this.skeleton,o=this.geometry;Lh.fromBufferAttribute(o.attributes.skinIndex,t),Fh.fromBufferAttribute(o.attributes.skinWeight,t),Ih.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let a=0;a<4;a++){let l=Fh.getComponent(a);if(l!==0){let h=Lh.getComponent(a);Dh.multiplyMatrices(s.bones[h].matrixWorld,s.boneInverses[h]),i.addScaledVector(gy.copy(Ih).applyMatrix4(Dh),l)}}return i.applyMatrix4(this.bindMatrixInverse)}}class ra extends Bt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Gl extends sn{constructor(t=null,i=1,s=1,o,a,l,h,c,d=1003,u=1003,p,m){super(null,l,h,c,d,u,o,a,p,m);this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Nh=new vt,yy=new vt;class oa{constructor(t=[],i=[]){this.uuid=Xn(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let s=new vt;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,i=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let h=t[a]?t[a].matrixWorld:yy;Nh.multiplyMatrices(h,i[a]),Nh.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new oa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let s=new Gl(i,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=s,this}getBoneByName(t){for(let i=0,s=this.bones.length;i<s;i++){let o=this.bones[i];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,i){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=i[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new ra;this.bones.push(l),this.boneInverses.push(new vt().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,s=this.boneInverses;for(let o=0,a=i.length;o<a;o++){let l=i[o];t.bones.push(l.uuid);let h=s[o];t.boneInverses.push(h.toArray())}return t}}class Xs extends Kt{constructor(t,i,s,o=1){super(t,i,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Bs=new vt,Uh=new vt,Bo=[],Hh=new Ln,_y=new vt,br=new te,vr=new qn;class Ht extends te{constructor(t,i,s){super(t,i);this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,_y)}computeBoundingBox(){let t=this.geometry,i=this.count;if(this.boundingBox===null)this.boundingBox=new Ln;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Bs),Hh.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,i=this.count;if(this.boundingSphere===null)this.boundingSphere=new qn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Bs),vr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(vr)}copy(t,i){if(super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let s=i.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let h=0;h<s.length;h++)s[h]=o[l+h]}raycast(t,i){let s=this.matrixWorld,o=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(vr.copy(this.boundingSphere),vr.applyMatrix4(s),t.ray.intersectsSphere(vr)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,Bs),Uh.multiplyMatrices(s,Bs),br.matrixWorld=Uh,br.raycast(t,Bo);for(let l=0,h=Bo.length;l<h;l++){let c=Bo[l];c.instanceId=a,c.object=this,i.push(c)}Bo.length=0}}setColorAt(t,i){if(this.instanceColor===null)this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3);i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){let s=i.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new Gl(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let d=0;d<s.length;d++)l+=s[d];let h=this.geometry.morphTargetsRelative?1:1-l,c=o*t;a[c]=h,a.set(s,c+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class aa extends Bn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var $o=new H,Jo=new H,Bh=new vt,Er=new Br,zo=new qn,gl=new H,zh=new H;class Vr extends Bt{constructor(t=new Yt,i=new aa){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[0];for(let o=1,a=i.count;o<a;o++)$o.fromBufferAttribute(i,o-1),Jo.fromBufferAttribute(i,o),s[o]=s[o-1],s[o]+=$o.distanceTo(Jo);t.setAttribute("lineDistance",new At(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(zo.copy(s.boundingSphere),zo.applyMatrix4(o),zo.radius+=a,t.ray.intersectsSphere(zo)===!1)return;Bh.copy(o).invert(),Er.copy(t.ray).applyMatrix4(Bh);let h=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=h*h,d=this.isLineSegments?2:1,u=s.index,m=s.attributes.position;if(u!==null){let f=Math.max(0,l.start),_=Math.min(u.count,l.start+l.count);for(let E=f,S=_-1;E<S;E+=d){let y=u.getX(E),x=u.getX(E+1),C=Go(this,t,Er,c,y,x);if(C)i.push(C)}if(this.isLineLoop){let E=u.getX(_-1),S=u.getX(f),y=Go(this,t,Er,c,E,S);if(y)i.push(y)}}else{let f=Math.max(0,l.start),_=Math.min(m.count,l.start+l.count);for(let E=f,S=_-1;E<S;E+=d){let y=Go(this,t,Er,c,E,E+1);if(y)i.push(y)}if(this.isLineLoop){let E=Go(this,t,Er,c,_-1,f);if(E)i.push(E)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let h=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}}function Go(t,i,s,o,a,l){let h=t.geometry.attributes.position;if($o.fromBufferAttribute(h,a),Jo.fromBufferAttribute(h,l),s.distanceSqToSegment($o,Jo,gl,zh)>o)return;gl.applyMatrix4(t.matrixWorld);let d=i.ray.origin.distanceTo(gl);if(d<i.near||d>i.far)return;return{distance:d,point:zh.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Gh=new H,kh=new H;class kl extends Vr{constructor(t,i){super(t,i);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[];for(let o=0,a=i.count;o<a;o+=2)Gh.fromBufferAttribute(i,o),kh.fromBufferAttribute(i,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Gh.distanceTo(kh);t.setAttribute("lineDistance",new At(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wl extends Vr{constructor(t,i){super(t,i);this.isLineLoop=!0,this.type="LineLoop"}}class us extends Bn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Wh=new vt,El=new Br,ko=new qn,Wo=new H;class ds extends Bt{constructor(t=new Yt,i=new us){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(ko.copy(s.boundingSphere),ko.applyMatrix4(o),ko.radius+=a,t.ray.intersectsSphere(ko)===!1)return;Wh.copy(o).invert(),El.copy(t.ray).applyMatrix4(Wh);let h=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=h*h,d=s.index,p=s.attributes.position;if(d!==null){let m=Math.max(0,l.start),f=Math.min(d.count,l.start+l.count);for(let _=m,E=f;_<E;_++){let S=d.getX(_);Wo.fromBufferAttribute(p,S),Vh(Wo,S,c,o,t,i,this)}}else{let m=Math.max(0,l.start),f=Math.min(p.count,l.start+l.count);for(let _=m,E=f;_<E;_++)Wo.fromBufferAttribute(p,_),Vh(Wo,_,c,o,t,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let h=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}}function Vh(t,i,s,o,a,l,h){let c=El.distanceSqToPoint(t);if(c<s){let d=new H;El.closestPointToPoint(t,d),d.applyMatrix4(o);let u=a.ray.origin.distanceTo(d);if(u<a.near||u>a.far)return;l.push({distance:u,distanceToRay:Math.sqrt(c),point:d,index:i,face:null,faceIndex:null,barycoord:null,object:h})}}class Vi extends sn{constructor(t,i,s,o,a,l,h,c,d){super(t,i,s,o,a,l,h,c,d);this.isCanvasTexture=!0,this.needsUpdate=!0}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){let s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],s,o=this.getPoint(0),a=0;i.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),i.push(a),o=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){let s=this.getLengths(),o=0,a=s.length,l;if(i)l=i;else l=t*s[a-1];let h=0,c=a-1,d;while(h<=c)if(o=Math.floor(h+(c-h)/2),d=s[o]-l,d<0)h=o+1;else if(d>0)c=o-1;else{c=o;break}if(o=c,s[o]===l)return o/(a-1);let u=s[o],m=s[o+1]-u,f=(l-u)/m;return(o+f)/(a-1)}getTangent(t,i){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),h=this.getPoint(a),c=i||(l.isVector2?new Pe:new H);return c.copy(h).sub(l).normalize(),c}getTangentAt(t,i){let s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i){let s=new H,o=[],a=[],l=[],h=new H,c=new vt;for(let f=0;f<=t;f++){let _=f/t;o[f]=this.getTangentAt(_,new H)}a[0]=new H,l[0]=new H;let d=Number.MAX_VALUE,u=Math.abs(o[0].x),p=Math.abs(o[0].y),m=Math.abs(o[0].z);if(u<=d)d=u,s.set(1,0,0);if(p<=d)d=p,s.set(0,1,0);if(m<=d)s.set(0,0,1);h.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],h),l[0].crossVectors(o[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),l[f]=l[f-1].clone(),h.crossVectors(o[f-1],o[f]),h.length()>Number.EPSILON){h.normalize();let _=Math.acos(cn(o[f-1].dot(o[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(h,_))}l[f].crossVectors(o[f],a[f])}if(i===!0){let f=Math.acos(cn(a[0].dot(a[t]),-1,1));if(f/=t,o[0].dot(h.crossVectors(a[0],a[t]))>0)f=-f;for(let _=1;_<=t;_++)a[_].applyMatrix4(c.makeRotationAxis(o[_],f*_)),l[_].crossVectors(o[_],a[_])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class la extends li{constructor(t=0,i=0,s=1,o=1,a=0,l=Math.PI*2,h=!1,c=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=h,this.aRotation=c}getPoint(t,i=new Pe){let s=i,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let h=this.aStartAngle+t*a,c=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=c-this.aX,f=d-this.aY;c=m*u-f*p+this.aX,d=m*p+f*u+this.aY}return s.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Du extends la{constructor(t,i,s,o,a,l){super(t,i,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let t=0,i=0,s=0,o=0;function a(l,h,c,d){t=l,i=c,s=-3*l+3*h-2*c-d,o=2*l-2*h+c+d}return{initCatmullRom:function(l,h,c,d,u){a(h,c,u*(c-l),u*(d-h))},initNonuniformCatmullRom:function(l,h,c,d,u,p,m){let f=(h-l)/u-(c-l)/(u+p)+(c-h)/p,_=(c-h)/p-(d-h)/(p+m)+(d-c)/m;f*=p,_*=p,a(h,c,f,_)},calc:function(l){let h=l*l,c=h*l;return t+i*l+s*h+o*c}}}var Vo=new H,yl=new Vl,_l=new Vl,xl=new Vl;class ca extends li{constructor(t=[],i=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=o}getPoint(t,i=new H){let s=i,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,h=Math.floor(l),c=l-h;if(this.closed)h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a;else if(c===0&&h===a-1)h=a-2,c=1;let d,u;if(this.closed||h>0)d=o[(h-1)%a];else Vo.subVectors(o[0],o[1]).add(o[0]),d=Vo;let p=o[h%a],m=o[(h+1)%a];if(this.closed||h+2<a)u=o[(h+2)%a];else Vo.subVectors(o[a-1],o[a-2]).add(o[a-1]),u=Vo;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,_=Math.pow(d.distanceToSquared(p),f),E=Math.pow(p.distanceToSquared(m),f),S=Math.pow(m.distanceToSquared(u),f);if(E<0.0001)E=1;if(_<0.0001)_=E;if(S<0.0001)S=E;yl.initNonuniformCatmullRom(d.x,p.x,m.x,u.x,_,E,S),_l.initNonuniformCatmullRom(d.y,p.y,m.y,u.y,_,E,S),xl.initNonuniformCatmullRom(d.z,p.z,m.z,u.z,_,E,S)}else if(this.curveType==="catmullrom")yl.initCatmullRom(d.x,p.x,m.x,u.x,this.tension),_l.initCatmullRom(d.y,p.y,m.y,u.y,this.tension),xl.initCatmullRom(d.z,p.z,m.z,u.z,this.tension);return s.set(yl.calc(c),_l.calc(c),xl.calc(c)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new H().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xh(t,i,s,o,a){let l=(o-i)*0.5,h=(a-s)*0.5,c=t*t,d=t*c;return(2*s-2*o+l+h)*d+(-3*s+3*o-2*l-h)*c+l*t+s}function xy(t,i){let s=1-t;return s*s*i}function My(t,i){return 2*(1-t)*t*i}function by(t,i){return t*t*i}function Pr(t,i,s,o){return xy(t,i)+My(t,s)+by(t,o)}function vy(t,i){let s=1-t;return s*s*s*i}function Ey(t,i){let s=1-t;return 3*s*s*t*i}function Sy(t,i){return 3*(1-t)*t*t*i}function Ty(t,i){return t*t*t*i}function Ir(t,i,s,o,a){return vy(t,i)+Ey(t,s)+Sy(t,o)+Ty(t,a)}class Xl extends li{constructor(t=new Pe,i=new Pe,s=new Pe,o=new Pe){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new Pe){let s=i,o=this.v0,a=this.v1,l=this.v2,h=this.v3;return s.set(Ir(t,o.x,a.x,l.x,h.x),Ir(t,o.y,a.y,l.y,h.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ou extends li{constructor(t=new H,i=new H,s=new H,o=new H){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new H){let s=i,o=this.v0,a=this.v1,l=this.v2,h=this.v3;return s.set(Ir(t,o.x,a.x,l.x,h.x),Ir(t,o.y,a.y,l.y,h.y),Ir(t,o.z,a.z,l.z,h.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yl extends li{constructor(t=new Pe,i=new Pe){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Pe){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Pe){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nu extends li{constructor(t=new H,i=new H){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new H){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new H){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ql extends li{constructor(t=new Pe,i=new Pe,s=new Pe){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Pe){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(Pr(t,o.x,a.x,l.x),Pr(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends li{constructor(t=new H,i=new H,s=new H){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new H){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(Pr(t,o.x,a.x,l.x),Pr(t,o.y,a.y,l.y),Pr(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends li{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Pe){let s=i,o=this.points,a=(o.length-1)*t,l=Math.floor(a),h=a-l,c=o[l===0?l:l-1],d=o[l],u=o[l>o.length-2?o.length-1:l+1],p=o[l>o.length-3?o.length-1:l+2];return s.set(Xh(h,c.x,d.x,u.x,p.x),Xh(h,c.y,d.y,u.y,p.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new Pe().fromArray(o))}return this}}var Zo=Object.freeze({__proto__:null,ArcCurve:Du,CatmullRomCurve3:ca,CubicBezierCurve:Xl,CubicBezierCurve3:Ou,EllipseCurve:la,LineCurve:Yl,LineCurve3:Nu,QuadraticBezierCurve:ql,QuadraticBezierCurve3:Kl,SplineCurve:$l});class Uu extends li{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[s](i,t))}return this}getPoint(t,i){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,h=this.curves[a],c=h.getLength(),d=c===0?0:1-l/c;return h.getPointAt(d,i)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],i=0;for(let s=0,o=this.curves.length;s<o;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));if(this.autoClose)i.push(i[0]);return i}getPoints(t=12){let i=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,c=l.getPoints(h);for(let d=0;d<c.length;d++){let u=c[d];if(s&&s.equals(u))continue;i.push(u),s=u}}if(this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0]))i.push(i[0]);return i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){let o=this.curves[i];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(new Zo[o.type]().fromJSON(o))}return this}}class jo extends Uu{constructor(t){super();if(this.type="Path",this.currentPoint=new Pe,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){let s=new Yl(this.currentPoint.clone(),new Pe(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,o){let a=new ql(this.currentPoint.clone(),new Pe(t,i),new Pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,i,s,o,a,l){let h=new Xl(this.currentPoint.clone(),new Pe(t,i),new Pe(s,o),new Pe(a,l));return this.curves.push(h),this.currentPoint.set(a,l),this}splineThru(t){let i=[this.currentPoint.clone()].concat(t),s=new $l(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+h,i+c,s,o,a,l),this}absarc(t,i,s,o,a,l){return this.absellipse(t,i,s,s,o,a,l),this}ellipse(t,i,s,o,a,l,h,c){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+d,i+u,s,o,a,l,h,c),this}absellipse(t,i,s,o,a,l,h,c){let d=new la(t,i,s,o,a,l,h,c);if(this.curves.length>0){let p=d.getPoint(0);if(!p.equals(this.currentPoint))this.lineTo(p.x,p.y)}this.curves.push(d);let u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Xr extends Yt{constructor(t=[new Pe(0,-0.5),new Pe(0.5,0),new Pe(0,0.5)],i=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:s,phiLength:o},i=Math.floor(i),o=cn(o,0,Math.PI*2);let a=[],l=[],h=[],c=[],d=[],u=1/i,p=new H,m=new Pe,f=new H,_=new H,E=new H,S=0,y=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:S=t[x+1].x-t[x].x,y=t[x+1].y-t[x].y,f.x=y*1,f.y=-S,f.z=y*0,E.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(E.x,E.y,E.z);break;default:S=t[x+1].x-t[x].x,y=t[x+1].y-t[x].y,f.x=y*1,f.y=-S,f.z=y*0,_.copy(f),f.x+=E.x,f.y+=E.y,f.z+=E.z,f.normalize(),c.push(f.x,f.y,f.z),E.copy(_)}for(let x=0;x<=i;x++){let C=s+x*u*o,b=Math.sin(C),D=Math.cos(C);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*b,p.y=t[M].y,p.z=t[M].x*D,l.push(p.x,p.y,p.z),m.x=x/i,m.y=M/(t.length-1),h.push(m.x,m.y);let O=c[3*M+0]*b,A=c[3*M+1],X=c[3*M+0]*D;d.push(O,A,X)}}for(let x=0;x<i;x++)for(let C=0;C<t.length-1;C++){let b=C+x*t.length,D=b,M=b+t.length,O=b+t.length+1,A=b+1;a.push(D,M,A),a.push(O,A,M)}this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("uv",new At(h,2)),this.setAttribute("normal",new At(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.points,t.segments,t.phiStart,t.phiLength)}}class $s extends Xr{constructor(t=1,i=1,s=4,o=8){let a=new jo;a.absarc(0,-i/2,t,Math.PI*1.5,0),a.absarc(0,i/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:s,radialSegments:o}}static fromJSON(t){return new $s(t.radius,t.length,t.capSegments,t.radialSegments)}}class Yr extends Yt{constructor(t=1,i=32,s=0,o=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:o},i=Math.max(3,i);let a=[],l=[],h=[],c=[],d=new H,u=new Pe;l.push(0,0,0),h.push(0,0,1),c.push(0.5,0.5);for(let p=0,m=3;p<=i;p++,m+=3){let f=s+p/i*o;d.x=t*Math.cos(f),d.y=t*Math.sin(f),l.push(d.x,d.y,d.z),h.push(0,0,1),u.x=(l[m]/t+1)/2,u.y=(l[m+1]/t+1)/2,c.push(u.x,u.y)}for(let p=1;p<=i;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class on extends Yt{constructor(t=1,i=1,s=1,o=32,a=1,l=!1,h=0,c=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:h,thetaLength:c};let d=this;o=Math.floor(o),a=Math.floor(a);let u=[],p=[],m=[],f=[],_=0,E=[],S=s/2,y=0;if(x(),l===!1){if(t>0)C(!0);if(i>0)C(!1)}this.setIndex(u),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(m,3)),this.setAttribute("uv",new At(f,2));function x(){let b=new H,D=new H,M=0,O=(i-t)/s;for(let A=0;A<=a;A++){let X=[],w=A/a,L=w*(i-t)+t;for(let k=0;k<=o;k++){let ie=k/o,ce=ie*c+h,pe=Math.sin(ce),ve=Math.cos(ce);D.x=L*pe,D.y=-w*s+S,D.z=L*ve,p.push(D.x,D.y,D.z),b.set(pe,O,ve).normalize(),m.push(b.x,b.y,b.z),f.push(ie,1-w),X.push(_++)}E.push(X)}for(let A=0;A<o;A++)for(let X=0;X<a;X++){let w=E[X][A],L=E[X+1][A],k=E[X+1][A+1],ie=E[X][A+1];if(t>0||X!==0)u.push(w,L,ie),M+=3;if(i>0||X!==a-1)u.push(L,k,ie),M+=3}d.addGroup(y,M,0),y+=M}function C(b){let D=_,M=new Pe,O=new H,A=0,X=b===!0?t:i,w=b===!0?1:-1;for(let k=1;k<=o;k++)p.push(0,S*w,0),m.push(0,w,0),f.push(0.5,0.5),_++;let L=_;for(let k=0;k<=o;k++){let ce=k/o*c+h,pe=Math.cos(ce),ve=Math.sin(ce);O.x=X*ve,O.y=S*w,O.z=X*pe,p.push(O.x,O.y,O.z),m.push(0,w,0),M.x=pe*0.5+0.5,M.y=ve*0.5*w+0.5,f.push(M.x,M.y),_++}for(let k=0;k<o;k++){let ie=D+k,ce=L+k;if(b===!0)u.push(ce,ce+1,ie);else u.push(ce+1,ce,ie);A+=3}d.addGroup(y,A,b===!0?1:2),y+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qr extends on{constructor(t=1,i=1,s=32,o=1,a=!1,l=0,h=Math.PI*2){super(0,t,i,s,o,a,l,h);this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:h}}static fromJSON(t){return new qr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jl extends Yt{constructor(t=[],i=[],s=1,o=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:o};let a=[],l=[];if(h(o),d(s),u(),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(a.slice(),3)),this.setAttribute("uv",new At(l,2)),o===0)this.computeVertexNormals();else this.normalizeNormals();function h(x){let C=new H,b=new H,D=new H;for(let M=0;M<i.length;M+=3)f(i[M+0],C),f(i[M+1],b),f(i[M+2],D),c(C,b,D,x)}function c(x,C,b,D){let M=D+1,O=[];for(let A=0;A<=M;A++){O[A]=[];let X=x.clone().lerp(b,A/M),w=C.clone().lerp(b,A/M),L=M-A;for(let k=0;k<=L;k++)if(k===0&&A===M)O[A][k]=X;else O[A][k]=X.clone().lerp(w,k/L)}for(let A=0;A<M;A++)for(let X=0;X<2*(M-A)-1;X++){let w=Math.floor(X/2);if(X%2===0)m(O[A][w+1]),m(O[A+1][w]),m(O[A][w]);else m(O[A][w+1]),m(O[A+1][w+1]),m(O[A+1][w])}}function d(x){let C=new H;for(let b=0;b<a.length;b+=3)C.x=a[b+0],C.y=a[b+1],C.z=a[b+2],C.normalize().multiplyScalar(x),a[b+0]=C.x,a[b+1]=C.y,a[b+2]=C.z}function u(){let x=new H;for(let C=0;C<a.length;C+=3){x.x=a[C+0],x.y=a[C+1],x.z=a[C+2];let b=S(x)/2/Math.PI+0.5,D=y(x)/Math.PI+0.5;l.push(b,1-D)}_(),p()}function p(){for(let x=0;x<l.length;x+=6){let C=l[x+0],b=l[x+2],D=l[x+4],M=Math.max(C,b,D),O=Math.min(C,b,D);if(M>0.9&&O<0.1){if(C<0.2)l[x+0]+=1;if(b<0.2)l[x+2]+=1;if(D<0.2)l[x+4]+=1}}}function m(x){a.push(x.x,x.y,x.z)}function f(x,C){let b=x*3;C.x=t[b+0],C.y=t[b+1],C.z=t[b+2]}function _(){let x=new H,C=new H,b=new H,D=new H,M=new Pe,O=new Pe,A=new Pe;for(let X=0,w=0;X<a.length;X+=9,w+=6){x.set(a[X+0],a[X+1],a[X+2]),C.set(a[X+3],a[X+4],a[X+5]),b.set(a[X+6],a[X+7],a[X+8]),M.set(l[w+0],l[w+1]),O.set(l[w+2],l[w+3]),A.set(l[w+4],l[w+5]),D.copy(x).add(C).add(b).divideScalar(3);let L=S(D);E(M,w+0,x,L),E(O,w+2,C,L),E(A,w+4,b,L)}}function E(x,C,b,D){if(D<0&&x.x===1)l[C]=x.x-1;if(b.x===0&&b.z===0)l[C]=D/2/Math.PI+0.5}function S(x){return Math.atan2(x.z,-x.x)}function y(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jl(t.vertices,t.indices,t.radius,t.details)}}class ha extends jo{constructor(t){super(t);this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let i=[];for(let s=0,o=this.holes.length;s<o;s++)i[s]=this.holes[s].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,s=this.holes.length;i<s;i++){let o=this.holes[i];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(new jo().fromJSON(o))}return this}}var wy={triangulate:function(t,i,s=2){let o=i&&i.length,a=o?i[0]*s:t.length,l=Hu(t,0,a,s,!0),h=[];if(!l||l.next===l.prev)return h;let c,d,u,p,m,f,_;if(o)l=Iy(t,i,l,s);if(t.length>80*s){c=u=t[0],d=p=t[1];for(let E=s;E<a;E+=s){if(m=t[E],f=t[E+1],m<c)c=m;if(f<d)d=f;if(m>u)u=m;if(f>p)p=f}_=Math.max(u-c,p-d),_=_!==0?32767/_:0}return Or(l,h,s,c,d,_,0),h}};function Hu(t,i,s,o,a){let l,h;if(a===ky(t,i,s,o)>0)for(l=i;l<s;l+=o)h=Yh(l,t[l],t[l+1],h);else for(l=s-o;l>=i;l-=o)h=Yh(l,t[l],t[l+1],h);if(h&&ua(h,h.next))Ur(h),h=h.next;return h}function cs(t,i){if(!t)return t;if(!i)i=t;let s=t,o;do if(o=!1,!s.steiner&&(ua(s,s.next)||Zt(s.prev,s,s.next)===0)){if(Ur(s),s=i=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==i);return i}function Or(t,i,s,o,a,l,h){if(!t)return;if(!h&&l)Ny(t,o,a,l);let c=t,d,u;while(t.prev!==t.next){if(d=t.prev,u=t.next,l?Ry(t,o,a,l):Ay(t)){i.push(d.i/s|0),i.push(t.i/s|0),i.push(u.i/s|0),Ur(t),t=u.next,c=u.next;continue}if(t=u,t===c){if(!h)Or(cs(t),i,s,o,a,l,1);else if(h===1)t=Cy(cs(t),i,s),Or(t,i,s,o,a,l,2);else if(h===2)Py(t,i,s,o,a,l);break}}}function Ay(t){let i=t.prev,s=t,o=t.next;if(Zt(i,s,o)>=0)return!1;let a=i.x,l=s.x,h=o.x,c=i.y,d=s.y,u=o.y,p=a<l?a<h?a:h:l<h?l:h,m=c<d?c<u?c:u:d<u?d:u,f=a>l?a>h?a:h:l>h?l:h,_=c>d?c>u?c:u:d>u?d:u,E=o.next;while(E!==i){if(E.x>=p&&E.x<=f&&E.y>=m&&E.y<=_&&Gs(a,c,l,d,h,u,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function Ry(t,i,s,o){let a=t.prev,l=t,h=t.next;if(Zt(a,l,h)>=0)return!1;let c=a.x,d=l.x,u=h.x,p=a.y,m=l.y,f=h.y,_=c<d?c<u?c:u:d<u?d:u,E=p<m?p<f?p:f:m<f?m:f,S=c>d?c>u?c:u:d>u?d:u,y=p>m?p>f?p:f:m>f?m:f,x=Sl(_,E,i,s,o),C=Sl(S,y,i,s,o),{prevZ:b,nextZ:D}=t;while(b&&b.z>=x&&D&&D.z<=C){if(b.x>=_&&b.x<=S&&b.y>=E&&b.y<=y&&b!==a&&b!==h&&Gs(c,p,d,m,u,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,D.x>=_&&D.x<=S&&D.y>=E&&D.y<=y&&D!==a&&D!==h&&Gs(c,p,d,m,u,f,D.x,D.y)&&Zt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}while(b&&b.z>=x){if(b.x>=_&&b.x<=S&&b.y>=E&&b.y<=y&&b!==a&&b!==h&&Gs(c,p,d,m,u,f,b.x,b.y)&&Zt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(D&&D.z<=C){if(D.x>=_&&D.x<=S&&D.y>=E&&D.y<=y&&D!==a&&D!==h&&Gs(c,p,d,m,u,f,D.x,D.y)&&Zt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function Cy(t,i,s){let o=t;do{let a=o.prev,l=o.next.next;if(!ua(a,l)&&Bu(a,o,o.next,l)&&Nr(a,l)&&Nr(l,a))i.push(a.i/s|0),i.push(o.i/s|0),i.push(l.i/s|0),Ur(o),Ur(o.next),o=t=l;o=o.next}while(o!==t);return cs(o)}function Py(t,i,s,o,a,l){let h=t;do{let c=h.next.next;while(c!==h.prev){if(h.i!==c.i&&By(h,c)){let d=zu(h,c);h=cs(h,h.next),d=cs(d,d.next),Or(h,i,s,o,a,l,0),Or(d,i,s,o,a,l,0);return}c=c.next}h=h.next}while(h!==t)}function Iy(t,i,s,o){let a=[],l,h,c,d,u;for(l=0,h=i.length;l<h;l++){if(c=i[l]*o,d=l<h-1?i[l+1]*o:t.length,u=Hu(t,c,d,o,!1),u===u.next)u.steiner=!0;a.push(Hy(u))}a.sort(Ly);for(l=0;l<a.length;l++)s=Fy(a[l],s);return s}function Ly(t,i){return t.x-i.x}function Fy(t,i){let s=Dy(t,i);if(!s)return i;let o=zu(s,t);return cs(o,o.next),cs(s,s.next)}function Dy(t,i){let s=i,o=-1/0,a,{x:l,y:h}=t;do{if(h<=s.y&&h>=s.next.y&&s.next.y!==s.y){let f=s.x+(h-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(f<=l&&f>o){if(o=f,a=s.x<s.next.x?s:s.next,f===l)return a}}s=s.next}while(s!==i);if(!a)return null;let c=a,d=a.x,u=a.y,p=1/0,m;s=a;do{if(l>=s.x&&s.x>=d&&l!==s.x&&Gs(h<u?l:o,h,d,u,h<u?o:l,h,s.x,s.y)){if(m=Math.abs(h-s.y)/(l-s.x),Nr(s,t)&&(m<p||m===p&&(s.x>a.x||s.x===a.x&&Oy(a,s))))a=s,p=m}s=s.next}while(s!==c);return a}function Oy(t,i){return Zt(t.prev,t,i.prev)<0&&Zt(i.next,t,t.next)<0}function Ny(t,i,s,o){let a=t;do{if(a.z===0)a.z=Sl(a.x,a.y,i,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,Uy(a)}function Uy(t){let i,s,o,a,l,h,c,d,u=1;do{s=t,t=null,l=null,h=0;while(s){h++,o=s,c=0;for(i=0;i<u;i++)if(c++,o=o.nextZ,!o)break;d=u;while(c>0||d>0&&o){if(c!==0&&(d===0||!o||s.z<=o.z))a=s,s=s.nextZ,c--;else a=o,o=o.nextZ,d--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,u*=2}while(h>1);return t}function Sl(t,i,s,o,a){return t=(t-s)*a|0,i=(i-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t|i<<1}function Hy(t){let i=t,s=t;do{if(i.x<s.x||i.x===s.x&&i.y<s.y)s=i;i=i.next}while(i!==t);return s}function Gs(t,i,s,o,a,l,h,c){return(a-h)*(i-c)>=(t-h)*(l-c)&&(t-h)*(o-c)>=(s-h)*(i-c)&&(s-h)*(l-c)>=(a-h)*(o-c)}function By(t,i){return t.next.i!==i.i&&t.prev.i!==i.i&&!zy(t,i)&&(Nr(t,i)&&Nr(i,t)&&Gy(t,i)&&(Zt(t.prev,t,i.prev)||Zt(t,i.prev,i))||ua(t,i)&&Zt(t.prev,t,t.next)>0&&Zt(i.prev,i,i.next)>0)}function Zt(t,i,s){return(i.y-t.y)*(s.x-i.x)-(i.x-t.x)*(s.y-i.y)}function ua(t,i){return t.x===i.x&&t.y===i.y}function Bu(t,i,s,o){let a=Yo(Zt(t,i,s)),l=Yo(Zt(t,i,o)),h=Yo(Zt(s,o,t)),c=Yo(Zt(s,o,i));if(a!==l&&h!==c)return!0;if(a===0&&Xo(t,s,i))return!0;if(l===0&&Xo(t,o,i))return!0;if(h===0&&Xo(s,t,o))return!0;if(c===0&&Xo(s,i,o))return!0;return!1}function Xo(t,i,s){return i.x<=Math.max(t.x,s.x)&&i.x>=Math.min(t.x,s.x)&&i.y<=Math.max(t.y,s.y)&&i.y>=Math.min(t.y,s.y)}function Yo(t){return t>0?1:t<0?-1:0}function zy(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&Bu(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1}function Nr(t,i){return Zt(t.prev,t,t.next)<0?Zt(t,i,t.next)>=0&&Zt(t,t.prev,i)>=0:Zt(t,i,t.prev)<0||Zt(t,t.next,i)<0}function Gy(t,i){let s=t,o=!1,a=(t.x+i.x)/2,l=(t.y+i.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function zu(t,i){let s=new Tl(t.i,t.x,t.y),o=new Tl(i.i,i.x,i.y),a=t.next,l=i.prev;return t.next=i,i.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function Yh(t,i,s,o){let a=new Tl(t,i,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function Ur(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Tl(t,i,s){this.i=t,this.x=i,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ky(t,i,s,o){let a=0;for(let l=i,h=s-o;l<s;l+=o)a+=(t[h]-t[l])*(t[l+1]+t[h+1]),h=l;return a}class Lr{static area(t){let i=t.length,s=0;for(let o=i-1,a=0;a<i;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return Lr.area(t)<0}static triangulateShape(t,i){let s=[],o=[],a=[];qh(t),Kh(s,t);let l=t.length;i.forEach(qh);for(let c=0;c<i.length;c++)o.push(l),l+=i[c].length,Kh(s,i[c]);let h=wy.triangulate(s,o);for(let c=0;c<h.length;c+=3)a.push(h.slice(c,c+3));return a}}function qh(t){let i=t.length;if(i>2&&t[i-1].equals(t[0]))t.pop()}function Kh(t,i){for(let s=0;s<i.length;s++)t.push(i[s].x),t.push(i[s].y)}class da extends Yt{constructor(t=new ha([new Pe(0.5,0.5),new Pe(-0.5,0.5),new Pe(-0.5,-0.5),new Pe(0.5,-0.5)]),i={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let h=0,c=t.length;h<c;h++){let d=t[h];l(d)}this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.computeVertexNormals();function l(h){let c=[],d=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,p=i.depth!==void 0?i.depth:1,m=i.bevelEnabled!==void 0?i.bevelEnabled:!0,f=i.bevelThickness!==void 0?i.bevelThickness:0.2,_=i.bevelSize!==void 0?i.bevelSize:f-0.1,E=i.bevelOffset!==void 0?i.bevelOffset:0,S=i.bevelSegments!==void 0?i.bevelSegments:3,y=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:Wy,C,b=!1,D,M,O,A;if(y)C=y.getSpacedPoints(u),b=!0,m=!1,D=y.computeFrenetFrames(u,!1),M=new H,O=new H,A=new H;if(!m)S=0,f=0,_=0,E=0;let X=h.extractPoints(d),{shape:w,holes:L}=X;if(!Lr.isClockWise(w)){w=w.reverse();for(let B=0,ne=L.length;B<ne;B++){let P=L[B];if(Lr.isClockWise(P))L[B]=P.reverse()}}let ie=Lr.triangulateShape(w,L),ce=w;for(let B=0,ne=L.length;B<ne;B++){let P=L[B];w=w.concat(P)}function pe(B,ne,P){if(!ne)console.error("THREE.ExtrudeGeometry: vec does not exist");return B.clone().addScaledVector(ne,P)}let ve=w.length,oe=ie.length;function Re(B,ne,P){let Ee,ue,Te,fe=B.x-ne.x,st=B.y-ne.y,Xe=P.x-B.x,Be=P.y-B.y,N=fe*fe+st*st,R=fe*Be-st*Xe;if(Math.abs(R)>Number.EPSILON){let Q=Math.sqrt(N),ge=Math.sqrt(Xe*Xe+Be*Be),Me=ne.x-st/Q,de=ne.y+fe/Q,qe=P.x-Be/ge,We=P.y+Xe/ge,Ke=((qe-Me)*Be-(We-de)*Xe)/(fe*Be-st*Xe);Ee=Me+fe*Ke-B.x,ue=de+st*Ke-B.y;let xt=Ee*Ee+ue*ue;if(xt<=2)return new Pe(Ee,ue);else Te=Math.sqrt(xt/2)}else{let Q=!1;if(fe>Number.EPSILON){if(Xe>Number.EPSILON)Q=!0}else if(fe<-Number.EPSILON){if(Xe<-Number.EPSILON)Q=!0}else if(Math.sign(st)===Math.sign(Be))Q=!0;if(Q)Ee=-st,ue=fe,Te=Math.sqrt(N);else Ee=fe,ue=st,Te=Math.sqrt(N/2)}return new Pe(Ee/Te,ue/Te)}let le=[];for(let B=0,ne=ce.length,P=ne-1,Ee=B+1;B<ne;B++,P++,Ee++){if(P===ne)P=0;if(Ee===ne)Ee=0;le[B]=Re(ce[B],ce[P],ce[Ee])}let Ye=[],Ae,nt=le.concat();for(let B=0,ne=L.length;B<ne;B++){let P=L[B];Ae=[];for(let Ee=0,ue=P.length,Te=ue-1,fe=Ee+1;Ee<ue;Ee++,Te++,fe++){if(Te===ue)Te=0;if(fe===ue)fe=0;Ae[Ee]=Re(P[Ee],P[Te],P[fe])}Ye.push(Ae),nt=nt.concat(Ae)}for(let B=0;B<S;B++){let ne=B/S,P=f*Math.cos(ne*Math.PI/2),Ee=_*Math.sin(ne*Math.PI/2)+E;for(let ue=0,Te=ce.length;ue<Te;ue++){let fe=pe(ce[ue],le[ue],Ee);it(fe.x,fe.y,-P)}for(let ue=0,Te=L.length;ue<Te;ue++){let fe=L[ue];Ae=Ye[ue];for(let st=0,Xe=fe.length;st<Xe;st++){let Be=pe(fe[st],Ae[st],Ee);it(Be.x,Be.y,-P)}}}let bt=_+E;for(let B=0;B<ve;B++){let ne=m?pe(w[B],nt[B],bt):w[B];if(!b)it(ne.x,ne.y,0);else O.copy(D.normals[0]).multiplyScalar(ne.x),M.copy(D.binormals[0]).multiplyScalar(ne.y),A.copy(C[0]).add(O).add(M),it(A.x,A.y,A.z)}for(let B=1;B<=u;B++)for(let ne=0;ne<ve;ne++){let P=m?pe(w[ne],nt[ne],bt):w[ne];if(!b)it(P.x,P.y,p/u*B);else O.copy(D.normals[B]).multiplyScalar(P.x),M.copy(D.binormals[B]).multiplyScalar(P.y),A.copy(C[B]).add(O).add(M),it(A.x,A.y,A.z)}for(let B=S-1;B>=0;B--){let ne=B/S,P=f*Math.cos(ne*Math.PI/2),Ee=_*Math.sin(ne*Math.PI/2)+E;for(let ue=0,Te=ce.length;ue<Te;ue++){let fe=pe(ce[ue],le[ue],Ee);it(fe.x,fe.y,p+P)}for(let ue=0,Te=L.length;ue<Te;ue++){let fe=L[ue];Ae=Ye[ue];for(let st=0,Xe=fe.length;st<Xe;st++){let Be=pe(fe[st],Ae[st],Ee);if(!b)it(Be.x,Be.y,p+P);else it(Be.x,Be.y+C[u-1].y,C[u-1].x+P)}}}be(),Ne();function be(){let B=o.length/3;if(m){let ne=0,P=ve*ne;for(let Ee=0;Ee<oe;Ee++){let ue=ie[Ee];Ve(ue[2]+P,ue[1]+P,ue[0]+P)}ne=u+S*2,P=ve*ne;for(let Ee=0;Ee<oe;Ee++){let ue=ie[Ee];Ve(ue[0]+P,ue[1]+P,ue[2]+P)}}else{for(let ne=0;ne<oe;ne++){let P=ie[ne];Ve(P[2],P[1],P[0])}for(let ne=0;ne<oe;ne++){let P=ie[ne];Ve(P[0]+ve*u,P[1]+ve*u,P[2]+ve*u)}}s.addGroup(B,o.length/3-B,0)}function Ne(){let B=o.length/3,ne=0;ct(ce,ne),ne+=ce.length;for(let P=0,Ee=L.length;P<Ee;P++){let ue=L[P];ct(ue,ne),ne+=ue.length}s.addGroup(B,o.length/3-B,1)}function ct(B,ne){let P=B.length;while(--P>=0){let Ee=P,ue=P-1;if(ue<0)ue=B.length-1;for(let Te=0,fe=u+S*2;Te<fe;Te++){let st=ve*Te,Xe=ve*(Te+1),Be=ne+Ee+st,N=ne+ue+st,R=ne+ue+Xe,Q=ne+Ee+Xe;W(Be,N,R,Q)}}}function it(B,ne,P){c.push(B),c.push(ne),c.push(P)}function Ve(B,ne,P){ae(B),ae(ne),ae(P);let Ee=o.length/3,ue=x.generateTopUV(s,o,Ee-3,Ee-2,Ee-1);xe(ue[0]),xe(ue[1]),xe(ue[2])}function W(B,ne,P,Ee){ae(B),ae(ne),ae(Ee),ae(ne),ae(P),ae(Ee);let ue=o.length/3,Te=x.generateSideWallUV(s,o,ue-6,ue-3,ue-2,ue-1);xe(Te[0]),xe(Te[1]),xe(Te[3]),xe(Te[1]),xe(Te[2]),xe(Te[3])}function ae(B){o.push(c[B*3+0]),o.push(c[B*3+1]),o.push(c[B*3+2])}function xe(B){a.push(B.x),a.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,s=this.parameters.options;return Vy(i,s,t)}static fromJSON(t,i){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let h=i[t.shapes[a]];s.push(h)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new Zo[o.type]().fromJSON(o);return new da(s,t.options)}}var Wy={generateTopUV:function(t,i,s,o,a){let l=i[s*3],h=i[s*3+1],c=i[o*3],d=i[o*3+1],u=i[a*3],p=i[a*3+1];return[new Pe(l,h),new Pe(c,d),new Pe(u,p)]},generateSideWallUV:function(t,i,s,o,a,l){let h=i[s*3],c=i[s*3+1],d=i[s*3+2],u=i[o*3],p=i[o*3+1],m=i[o*3+2],f=i[a*3],_=i[a*3+1],E=i[a*3+2],S=i[l*3],y=i[l*3+1],x=i[l*3+2];if(Math.abs(c-p)<Math.abs(h-u))return[new Pe(h,1-d),new Pe(u,1-m),new Pe(f,1-E),new Pe(S,1-x)];else return[new Pe(c,1-d),new Pe(p,1-m),new Pe(_,1-E),new Pe(y,1-x)]}};function Vy(t,i,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},i),i.extrudePath!==void 0)s.options.extrudePath=i.extrudePath.toJSON();return s}class fa extends Jl{constructor(t=1,i=0){let s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,a,t,i);this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new fa(t.radius,t.detail)}}class fs extends Yt{constructor(t=1,i=32,s=16,o=0,a=Math.PI*2,l=0,h=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));let c=Math.min(l+h,Math.PI),d=0,u=[],p=new H,m=new H,f=[],_=[],E=[],S=[];for(let y=0;y<=s;y++){let x=[],C=y/s,b=0;if(y===0&&l===0)b=0.5/i;else if(y===s&&c===Math.PI)b=-0.5/i;for(let D=0;D<=i;D++){let M=D/i;p.x=-t*Math.cos(o+M*a)*Math.sin(l+C*h),p.y=t*Math.cos(l+C*h),p.z=t*Math.sin(o+M*a)*Math.sin(l+C*h),_.push(p.x,p.y,p.z),m.copy(p).normalize(),E.push(m.x,m.y,m.z),S.push(M+b,1-C),x.push(d++)}u.push(x)}for(let y=0;y<s;y++)for(let x=0;x<i;x++){let C=u[y][x+1],b=u[y][x],D=u[y+1][x],M=u[y+1][x+1];if(y!==0||l>0)f.push(C,b,M);if(y!==s-1||c<Math.PI)f.push(b,D,M)}this.setIndex(f),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(E,3)),this.setAttribute("uv",new At(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kn extends Yt{constructor(t=1,i=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=new H,p=new H,m=new H;for(let f=0;f<=s;f++)for(let _=0;_<=o;_++){let E=_/o*a,S=f/s*Math.PI*2;p.x=(t+i*Math.cos(S))*Math.cos(E),p.y=(t+i*Math.cos(S))*Math.sin(E),p.z=i*Math.sin(S),h.push(p.x,p.y,p.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),m.subVectors(p,u).normalize(),c.push(m.x,m.y,m.z),d.push(_/o),d.push(f/s)}for(let f=1;f<=s;f++)for(let _=1;_<=o;_++){let E=(o+1)*f+_-1,S=(o+1)*(f-1)+_-1,y=(o+1)*(f-1)+_,x=(o+1)*f+_;l.push(E,S,x),l.push(S,y,x)}this.setIndex(l),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pa extends Yt{constructor(t=new Kl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),i=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(i,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let h=new H,c=new H,d=new Pe,u=new H,p=[],m=[],f=[],_=[];E(),this.setIndex(_),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(m,3)),this.setAttribute("uv",new At(f,2));function E(){for(let C=0;C<i;C++)S(C);S(a===!1?i:0),x(),y()}function S(C){u=t.getPointAt(C/i,u);let b=l.normals[C],D=l.binormals[C];for(let M=0;M<=o;M++){let O=M/o*Math.PI*2,A=Math.sin(O),X=-Math.cos(O);c.x=X*b.x+A*D.x,c.y=X*b.y+A*D.y,c.z=X*b.z+A*D.z,c.normalize(),m.push(c.x,c.y,c.z),h.x=u.x+s*c.x,h.y=u.y+s*c.y,h.z=u.z+s*c.z,p.push(h.x,h.y,h.z)}}function y(){for(let C=1;C<=i;C++)for(let b=1;b<=o;b++){let D=(o+1)*(C-1)+(b-1),M=(o+1)*C+(b-1),O=(o+1)*C+b,A=(o+1)*(C-1)+b;_.push(D,M,A),_.push(M,O,A)}}function x(){for(let C=0;C<=i;C++)for(let b=0;b<=o;b++)d.x=C/i,d.y=b/o,f.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new pa(new Zo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _e extends Bn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fn extends _e{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+0.4*i)/(1-0.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function qo(t,i,s){if(!t||!s&&t.constructor===i)return t;if(typeof i.BYTES_PER_ELEMENT==="number")return new i(t);return Array.prototype.slice.call(t)}function Xy(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Yy(t){function i(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(i),o}function $h(t,i,s){let o=t.length,a=new t.constructor(o);for(let l=0,h=0;h!==o;++l){let c=s[l]*i;for(let d=0;d!==i;++d)a[h++]=t[c+d]}return a}function Gu(t,i,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let h=l[o];if(h===void 0)return;if(Array.isArray(h))do{if(h=l[o],h!==void 0)i.push(l.time),s.push.apply(s,h);l=t[a++]}while(l!==void 0);else if(h.toArray!==void 0)do{if(h=l[o],h!==void 0)i.push(l.time),h.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(h=l[o],h!==void 0)i.push(l.time),s.push(h);l=t[a++]}while(l!==void 0)}class ps{constructor(t,i,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new i.constructor(s),this.sampleValues=i,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,s=this._cachedIndex,o=i[s],a=i[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let h=s+2;;){if(o===void 0){if(t<a)break i;return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===h)break;if(a=o,o=i[++s],t<o)break e}l=i.length;break t}if(!(t>=a)){let h=i[1];if(t<h)s=2,a=h;for(let c=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===c)break;if(o=a,a=i[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let h=s+l>>>1;if(t<i[h])l=h;else s=h+1}if(o=i[s],a=i[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)i[l]=s[a+l];return i}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class ku extends ps{constructor(t,i,s,o){super(t,i,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,i,s){let o=this.parameterPositions,a=t-2,l=t+1,h=o[a],c=o[l];if(h===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,h=2*i-s;break;case 2402:a=o.length-2,h=i+o[a]-o[a+1];break;default:a=t,h=s}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,c=2*s-i;break;case 2402:l=1,c=s+o[1]-o[0];break;default:l=t-1,c=i}let d=(s-i)*0.5,u=this.valueSize;this._weightPrev=d/(i-h),this._weightNext=d/(c-s),this._offsetPrev=a*u,this._offsetNext=l*u}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,c=t*h,d=c-h,u=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,f=this._weightNext,_=(s-i)/(o-i),E=_*_,S=E*_,y=-m*S+2*m*E-m*_,x=(1+m)*S+(-1.5-2*m)*E+(-0.5+m)*_+1,C=(-1-f)*S+(1.5+f)*E+0.5*_,b=f*S-f*E;for(let D=0;D!==h;++D)a[D]=y*l[u+D]+x*l[d+D]+C*l[c+D]+b*l[p+D];return a}}class Wu extends ps{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,c=t*h,d=c-h,u=(s-i)/(o-i),p=1-u;for(let m=0;m!==h;++m)a[m]=l[d+m]*p+l[c+m]*u;return a}}class Vu extends ps{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class ci{constructor(t,i,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(i,this.TimeBufferType),this.values=qo(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,s;if(i.toJSON!==this.toJSON)s=i.toJSON(t);else{s={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ku(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let i;switch(t){case 2300:i=this.InterpolantFactoryMethodDiscrete;break;case 2301:i=this.InterpolantFactoryMethodLinear;break;case 2302:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]+=t}return this}scale(t){if(t!==1){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]*=t}return this}trim(t,i){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>i)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let h=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*h,l*h)}return this}validate(){let t=!0,i=this.getValueSize();if(i-Math.floor(i)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let h=0;h!==a;h++){let c=s[h];if(typeof c==="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,c),t=!1;break}if(l!==null&&l>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,c,l),t=!1;break}l=c}if(o!==void 0){if(Xy(o))for(let h=0,c=o.length;h!==c;++h){let d=o[h];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,d),t=!1;break}}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let h=1;h<a;++h){let c=!1,d=t[h],u=t[h+1];if(d!==u&&(h!==1||d!==t[0]))if(!o){let p=h*s,m=p-s,f=p+s;for(let _=0;_!==s;++_){let E=i[p+_];if(E!==i[m+_]||E!==i[f+_]){c=!0;break}}}else c=!0;if(c){if(h!==l){t[l]=t[h];let p=h*s,m=l*s;for(let f=0;f!==s;++f)i[m+f]=i[p+f]}++l}}if(a>0){t[l]=t[a];for(let h=a*s,c=l*s,d=0;d!==s;++d)i[c+d]=i[h+d];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=i.slice(0,l*s);else this.times=t,this.values=i;return this}clone(){let t=this.times.slice(),i=this.values.slice(),o=new this.constructor(this.name,t,i);return o.createInterpolant=this.createInterpolant,o}}ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=2301;class ms extends ci{constructor(t,i,s){super(t,i,s)}}ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=2300;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Zl extends ci{}Zl.prototype.ValueTypeName="color";class ki extends ci{}ki.prototype.ValueTypeName="number";class Xu extends ps{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,c=(s-i)/(o-i),d=t*h;for(let u=d+h;d!==u;d+=4)Rn.slerpFlat(a,0,l,d-h,l,d,c);return a}}class Xi extends ci{InterpolantFactoryMethodLinear(t){return new Xu(this.times,this.values,this.getValueSize(),t)}}Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends ci{constructor(t,i,s){super(t,i,s)}}gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=2300;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Wi extends ci{}Wi.prototype.ValueTypeName="vector";class jl{constructor(t="",i=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=i,this.blendMode=o,this.uuid=Xn(),this.duration<0)this.resetDuration()}static parse(t){let i=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,h=s.length;l!==h;++l)i.push(Ky(s[l]).scale(o));let a=new this(t.name,t.duration,i,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let i=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:i,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)i.push(ci.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,i,s,o){let a=i.length,l=[];for(let h=0;h<a;h++){let c=[],d=[];c.push((h+a-1)%a,h,(h+1)%a),d.push(0,1,0);let u=Yy(c);if(c=$h(c,1,u),d=$h(d,1,u),!o&&c[0]===0)c.push(a),d.push(d[0]);l.push(new ki(".morphTargetInfluences["+i[h].name+"]",c,d).scale(1/s))}return new this(t,-1,l)}static findByName(t,i){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===i)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,i,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let h=0,c=t.length;h<c;h++){let d=t[h],u=d.name.match(a);if(u&&u.length>1){let p=u[1],m=o[p];if(!m)o[p]=m=[];m.push(d)}}let l=[];for(let h in o)l.push(this.CreateFromMorphTargetSequence(h,o[h],i,s));return l}static parseAnimation(t,i){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(p,m,f,_,E){if(f.length!==0){let S=[],y=[];if(Gu(f,S,y,_),S.length!==0)E.push(new p(m,S,y))}},o=[],a=t.name||"default",l=t.fps||30,h=t.blendMode,c=t.length||-1,d=t.hierarchy||[];for(let p=0;p<d.length;p++){let m=d[p].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let f={},_;for(_=0;_<m.length;_++)if(m[_].morphTargets)for(let E=0;E<m[_].morphTargets.length;E++)f[m[_].morphTargets[E]]=-1;for(let E in f){let S=[],y=[];for(let x=0;x!==m[_].morphTargets.length;++x){let C=m[_];S.push(C.time),y.push(C.morphTarget===E?1:0)}o.push(new ki(".morphTargetInfluence["+E+"]",S,y))}c=f.length*l}else{let f=".bones["+i[p].name+"]";s(Wi,f+".position",m,"pos",o),s(Xi,f+".quaternion",m,"rot",o),s(Wi,f+".scale",m,"scl",o)}}if(o.length===0)return null;return new this(a,c,o,h)}resetDuration(){let t=this.tracks,i=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];i=Math.max(i,a.times[a.times.length-1])}return this.duration=i,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let i=0;i<this.tracks.length;i++)t=t&&this.tracks[i].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function qy(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return Zl;case"quaternion":return Xi;case"bool":case"boolean":return ms;case"string":return gs}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function Ky(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let i=qy(t.type);if(t.times===void 0){let s=[],o=[];Gu(t.keys,s,o,"value"),t.times=s,t.values=o}if(i.parse!==void 0)return i.parse(t);else return new i(t.name,t.times,t.values,t.interpolation)}var zi={enabled:!1,files:{},add:function(t,i){if(this.enabled===!1)return;this.files[t]=i},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Yu{constructor(t,i,s){let o=this,a=!1,l=0,h=0,c=void 0,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(u){if(h++,a===!1){if(o.onStart!==void 0)o.onStart(u,l,h)}a=!0},this.itemEnd=function(u){if(l++,o.onProgress!==void 0)o.onProgress(u,l,h);if(l===h){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(u){if(o.onError!==void 0)o.onError(u)},this.resolveURL=function(u){if(c)return c(u);return u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return d.push(u,p),this},this.removeHandler=function(u){let p=d.indexOf(u);if(p!==-1)d.splice(p,2);return this},this.getHandler=function(u){for(let p=0,m=d.length;p<m;p+=2){let f=d[p],_=d[p+1];if(f.global)f.lastIndex=0;if(f.test(u))return _}return null}}}var $y=new Yu;class Yi{constructor(t){this.manager=t!==void 0?t:$y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let s=this;return new Promise(function(o,a){s.load(t,o,i,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={};class qu extends Error{constructor(t,i){super(t);this.response=i}}class ma extends Yi{constructor(t){super(t)}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=zi.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(i)i(a);this.manager.itemEnd(t)},0),a;if(Ei[t]!==void 0){Ei[t].push({onLoad:i,onProgress:s,onError:o});return}Ei[t]=[],Ei[t].push({onLoad:i,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),h=this.mimeType,c=this.responseType;fetch(l).then((d)=>{if(d.status===200||d.status===0){if(d.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;let u=Ei[t],p=d.body.getReader(),m=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),f=m?parseInt(m):0,_=f!==0,E=0,S=new ReadableStream({start(y){x();function x(){p.read().then(({done:C,value:b})=>{if(C)y.close();else{E+=b.byteLength;let D=new ProgressEvent("progress",{lengthComputable:_,loaded:E,total:f});for(let M=0,O=u.length;M<O;M++){let A=u[M];if(A.onProgress)A.onProgress(D)}y.enqueue(b),x()}},(C)=>{y.error(C)})}}});return new Response(S)}else throw new qu(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then((d)=>{switch(c){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then((u)=>new DOMParser().parseFromString(u,h));case"json":return d.json();default:if(h===void 0)return d.text();else{let p=/charset="?([^;"\s]*)"?/i.exec(h),m=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(m);return d.arrayBuffer().then((_)=>f.decode(_))}}}).then((d)=>{zi.add(t,d);let u=Ei[t];delete Ei[t];for(let p=0,m=u.length;p<m;p++){let f=u[p];if(f.onLoad)f.onLoad(d)}}).catch((d)=>{let u=Ei[t];if(u===void 0)throw this.manager.itemError(t),d;delete Ei[t];for(let p=0,m=u.length;p<m;p++){let f=u[p];if(f.onError)f.onError(d)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Ku extends Yi{constructor(t){super(t)}load(t,i,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=zi.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l;let h=Fr("img");function c(){if(u(),zi.add(t,this),i)i(this);a.manager.itemEnd(t)}function d(p){if(u(),o)o(p);a.manager.itemError(t),a.manager.itemEnd(t)}function u(){h.removeEventListener("load",c,!1),h.removeEventListener("error",d,!1)}if(h.addEventListener("load",c,!1),h.addEventListener("error",d,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)h.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),h.src=t,h}}class Ql extends Yi{constructor(t){super(t)}load(t,i,s,o){let a=new sn,l=new Ku(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(h){if(a.image=h,a.needsUpdate=!0,i!==void 0)i(a)},s,o),a}}class Kr extends Bt{constructor(t,i=1){super();this.isLight=!0,this.type="Light",this.color=new De(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let i=super.toJSON(t);if(i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0)i.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)i.object.distance=this.distance;if(this.angle!==void 0)i.object.angle=this.angle;if(this.decay!==void 0)i.object.decay=this.decay;if(this.penumbra!==void 0)i.object.penumbra=this.penumbra;if(this.shadow!==void 0)i.object.shadow=this.shadow.toJSON();if(this.target!==void 0)i.object.target=this.target.uuid;return i}}class ec extends Kr{constructor(t,i,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}var Ml=new vt,Jh=new H,Zh=new H;class ga{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let i=this.camera,s=this.matrix;Jh.setFromMatrixPosition(t.matrixWorld),i.position.copy(Jh),Zh.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Zh),i.updateMatrixWorld(),Ml.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class $u extends ga{constructor(){super(new hn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let i=this.camera,s=Ws*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||i.far;if(s!==i.fov||o!==i.aspect||a!==i.far)i.fov=s,i.aspect=o,i.far=a,i.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class tc extends Kr{constructor(t,i,s=0,o=Math.PI/3,a=0,l=2){super(t,i);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new $u}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var jh=new vt,Sr=new H,bl=new H;class Ju extends ga{constructor(){super(new hn(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,i=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();Sr.setFromMatrixPosition(t.matrixWorld),s.position.copy(Sr),bl.copy(s.position),bl.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(bl),s.updateMatrixWorld(),o.makeTranslation(-Sr.x,-Sr.y,-Sr.z),jh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh)}}class ys extends Kr{constructor(t,i,s=0,o=2){super(t,i);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Zu extends ga{constructor(){super(new zr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Js extends Kr{constructor(t,i){super(t,i);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Zu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _s{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let i="";for(let s=0,o=t.length;s<o;s++)i+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(i))}catch(s){return i}}static extractUrlBase(t){let i=t.lastIndexOf("/");if(i===-1)return"./";return t.slice(0,i+1)}static resolveURL(t,i){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(i)&&/^\//.test(t))i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return i+t}}class nc extends Yi{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=zi.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((d)=>{if(i)i(d);a.manager.itemEnd(t)}).catch((d)=>{if(o)o(d)});return}return setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l}let h={};h.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",h.headers=this.requestHeader;let c=fetch(t,h).then(function(d){return d.blob()}).then(function(d){return createImageBitmap(d,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(d){if(zi.add(t,d),i)i(d);return a.manager.itemEnd(t),d}).catch(function(d){if(o)o(d);zi.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});zi.add(t,c),a.manager.itemStart(t)}}var ic="\\[\\]\\.:\\/",Jy=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",Zy="[^"+ic.replace("\\.","")+"]",jy=/((?:WC+[\/:])*)/.source.replace("WC",sc),Qy=/(WCOD+)?/.source.replace("WCOD",Zy),e_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),t_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),n_=new RegExp("^"+jy+Qy+e_+t_+"$"),i_=["material","materials","bones","map"];class ju{constructor(t,i,s){let o=s||Wt.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,o)}getValue(t,i){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,i)}setValue(t,i){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].unbind()}}class Wt{constructor(t,i,s){this.path=i,this.parsedPath=s||Wt.parseTrackName(i),this.node=Wt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,s){if(!(t&&t.isAnimationObjectGroup))return new Wt(t,i,s);else return new Wt.Composite(t,i,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jy,"")}static parseTrackName(t){let i=n_.exec(t);if(i===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(i_.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(i);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let h=a[l];if(h.name===i||h.uuid===i)return h;let c=s(h.children);if(c)return c}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[i++]=s[o]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=i;if(!t)t=Wt.findNode(this.rootNode,i.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let d=i.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===d){d=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let l=t[o];if(l===void 0){let d=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+o+" but it wasn't found.",t);return}let h=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)h=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)h=this.Versioning.MatrixWorldNeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}c=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)c=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))c=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Wt.Composite=ju;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function rc(t,i){if(i===lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(i===Hr||i===ta){let s=t.getIndex();if(s===null){let h=[],c=t.getAttribute("position");if(c!==void 0){for(let d=0;d<c.count;d++)h.push(d);t.setIndex(h),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(i===Hr)for(let h=1;h<=o;h++)a.push(s.getX(0)),a.push(s.getX(h)),a.push(s.getX(h+1));else for(let h=0;h<o;h++)if(h%2===0)a.push(s.getX(h)),a.push(s.getX(h+1)),a.push(s.getX(h+2));else a.push(s.getX(h+2)),a.push(s.getX(h+1)),a.push(s.getX(h));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",i),t}class uc extends Yi{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new od(i)}),this.register(function(i){return new ad(i)}),this.register(function(i){return new gd(i)}),this.register(function(i){return new yd(i)}),this.register(function(i){return new _d(i)}),this.register(function(i){return new cd(i)}),this.register(function(i){return new hd(i)}),this.register(function(i){return new ud(i)}),this.register(function(i){return new dd(i)}),this.register(function(i){return new rd(i)}),this.register(function(i){return new fd(i)}),this.register(function(i){return new ld(i)}),this.register(function(i){return new md(i)}),this.register(function(i){return new pd(i)}),this.register(function(i){return new id(i)}),this.register(function(i){return new xd(i)}),this.register(function(i){return new Md(i)})}load(t,i,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let d=_s.extractUrlBase(t);l=_s.resolveURL(d,this.path)}else l=_s.extractUrlBase(t);this.manager.itemStart(t);let h=function(d){if(o)o(d);else console.error(d);a.manager.itemError(t),a.manager.itemEnd(t)},c=new ma(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(d){try{a.parse(d,l,function(u){i(u),a.manager.itemEnd(t)},h)}catch(u){h(u)}},s,h)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,i,s,o){let a,l={},h={},c=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===bd){try{l[Rt.KHR_BINARY_GLTF]=new vd(t)}catch(p){if(o)o(p);return}a=JSON.parse(l[Rt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let d=new Ad(a,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let p=this.pluginCallbacks[u](d);if(!p.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");h[p.name]=p,l[p.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let p=a.extensionsUsed[u],m=a.extensionsRequired||[];switch(p){case Rt.KHR_MATERIALS_UNLIT:l[p]=new sd;break;case Rt.KHR_DRACO_MESH_COMPRESSION:l[p]=new Ed(a,this.dracoLoader);break;case Rt.KHR_TEXTURE_TRANSFORM:l[p]=new Sd;break;case Rt.KHR_MESH_QUANTIZATION:l[p]=new Td;break;default:if(m.indexOf(p)>=0&&h[p]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}d.setExtensions(l),d.setPlugins(h),d.parse(s,o)}parseAsync(t,i){let s=this;return new Promise(function(o,a){s.parse(t,i,o,a)})}}function r_(){let t={};return{get:function(i){return t[i]},add:function(i,s){t[i]=s},remove:function(i){delete t[i]},removeAll:function(){t={}}}}var Rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class id{constructor(t){this.parser=t,this.name=Rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,i=this.parser.json.nodes||[];for(let s=0,o=i.length;s<o;s++){let a=i[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let i=this.parser,s="light:"+t,o=i.cache.get(s);if(o)return o;let a=i.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],d,u=new De(16777215);if(c.color!==void 0)u.setRGB(c.color[0],c.color[1],c.color[2],fi);let p=c.range!==void 0?c.range:0;switch(c.type){case"directional":d=new Js(u),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new ys(u),d.distance=p;break;case"spot":d=new tc(u),d.distance=p,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,d.angle=c.spot.outerConeAngle,d.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}if(d.position.set(0,0,0),d.decay=2,Ti(d,c),c.intensity!==void 0)d.intensity=c.intensity;return d.name=i.createUniqueName(c.name||"light_"+t),o=Promise.resolve(d),i.cache.add(s,o),o}getDependency(t,i){if(t!=="light")return;return this._loadLight(i)}createNodeAttachment(t){let i=this,s=this.parser,a=s.json.nodes[t],h=(a.extensions&&a.extensions[this.name]||{}).light;if(h===void 0)return null;return this._loadLight(h).then(function(c){return s._getNodeRef(i.cache,h,c)})}}class sd{constructor(){this.name=Rt.KHR_MATERIALS_UNLIT}getMaterialType(){return vn}extendParams(t,i,s){let o=[];t.color=new De(1,1,1),t.opacity=1;let a=i.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],fi),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,In))}return Promise.all(o)}}class rd{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)i.emissiveIntensity=a;return Promise.resolve()}}class od{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)i.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(i,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)i.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(i,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(i,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let h=l.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new Pe(h,h)}}return Promise.all(a)}}class ad{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class ld{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)i.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(i,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)i.iridescenceIOR=l.iridescenceIor;if(i.iridescenceThicknessRange===void 0)i.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)i.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)i.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(i,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class cd{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];i.sheenColor=new De(0,0,0),i.sheenRoughness=0,i.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let h=l.sheenColorFactor;i.sheenColor.setRGB(h[0],h[1],h[2],fi)}if(l.sheenRoughnessFactor!==void 0)i.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(i,"sheenColorMap",l.sheenColorTexture,In));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(i,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class hd{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)i.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(i,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class ud{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(i,"thicknessMap",l.thicknessTexture));i.attenuationDistance=l.attenuationDistance||1/0;let h=l.attenuationColor||[1,1,1];return i.attenuationColor=new De().setRGB(h[0],h[1],h[2],fi),Promise.all(a)}}class dd{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class fd{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(i,"specularIntensityMap",l.specularTexture));let h=l.specularColorFactor||[1,1,1];if(i.specularColor=new De().setRGB(h[0],h[1],h[2],fi),l.specularColorTexture!==void 0)a.push(s.assignTexture(i,"specularColorMap",l.specularColorTexture,In));return Promise.all(a)}}class pd{constructor(t){this.parser=t,this.name=Rt.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(i,"bumpMap",l.bumpTexture));return Promise.all(a)}}class md{constructor(t){this.parser=t,this.name=Rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Fn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)i.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)i.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(i,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class gd{constructor(t){this.parser=t,this.name=Rt.KHR_TEXTURE_BASISU}loadTexture(t){let i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=i.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return i.loadTextureImage(t,a.source,l)}}class yd{constructor(t){this.parser=t,this.name=Rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],h=o.images[l.source],c=s.textureLoader;if(h.uri){let d=s.options.manager.getHandler(h.uri);if(d!==null)c=d}return this.detectSupport().then(function(d){if(d)return s.loadTextureImage(t,l.source,c);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class _d{constructor(t){this.parser=t,this.name=Rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],h=o.images[l.source],c=s.textureLoader;if(h.uri){let d=s.options.manager.getHandler(h.uri);if(d!==null)c=d}return this.detectSupport().then(function(d){if(d)return s.loadTextureImage(t,l.source,c);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class xd{constructor(t){this.name=Rt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let i=this.parser.json,s=i.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(h){let c=o.byteOffset||0,d=o.byteLength||0,{count:u,byteStride:p}=o,m=new Uint8Array(h,c,d);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(u,p,m,o.mode,o.filter).then(function(f){return f.buffer});else return l.ready.then(function(){let f=new ArrayBuffer(u*p);return l.decodeGltfBuffer(new Uint8Array(f),u,p,m,o.mode,o.filter),f})})}else return null}}class Md{constructor(t){this.name=Rt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let i=this.parser.json,s=i.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=i.meshes[s.mesh];for(let d of o.primitives)if(d.mode!==$n.TRIANGLES&&d.mode!==$n.TRIANGLE_STRIP&&d.mode!==$n.TRIANGLE_FAN&&d.mode!==void 0)return null;let l=s.extensions[this.name].attributes,h=[],c={};for(let d in l)h.push(this.parser.getDependency("accessor",l[d]).then((u)=>(c[d]=u,c[d])));if(h.length<1)return null;return h.push(this.parser.createNodeMesh(t)),Promise.all(h).then((d)=>{let u=d.pop(),p=u.isGroup?u.children:[u],m=d[0].count,f=[];for(let _ of p){let E=new vt,S=new H,y=new Rn,x=new H(1,1,1),C=new Ht(_.geometry,_.material,m);for(let b=0;b<m;b++){if(c.TRANSLATION)S.fromBufferAttribute(c.TRANSLATION,b);if(c.ROTATION)y.fromBufferAttribute(c.ROTATION,b);if(c.SCALE)x.fromBufferAttribute(c.SCALE,b);C.setMatrixAt(b,E.compose(S,y,x))}for(let b in c)if(b==="_COLOR_0"){let D=c[b];C.instanceColor=new Xs(D.array,D.itemSize,D.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE")_.geometry.setAttribute(b,c[b]);Bt.prototype.copy.call(C,_),this.parser.assignFinalMaterial(C),f.push(C)}if(u.isGroup)return u.clear(),u.add(...f),u;return f[0]})}}var bd="glTF",$r=12,Qu={JSON:1313821514,BIN:5130562};class vd{constructor(t){this.name=Rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let i=new DataView(t,0,$r),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==bd)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-$r,a=new DataView(t,$r),l=0;while(l<o){let h=a.getUint32(l,!0);l+=4;let c=a.getUint32(l,!0);if(l+=4,c===Qu.JSON){let d=new Uint8Array(t,$r+l,h);this.content=s.decode(d)}else if(c===Qu.BIN){let d=$r+l;this.body=t.slice(d,d+h)}l+=h}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Ed{constructor(t,i){if(!i)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Rt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,h={},c={},d={};for(let u in l){let p=cc[u]||u.toLowerCase();h[p]=l[u]}for(let u in t.attributes){let p=cc[u]||u.toLowerCase();if(l[u]!==void 0){let m=s.accessors[t.attributes[u]],f=Zs[m.componentType];d[p]=f.name,c[p]=m.normalized===!0}}return i.getDependency("bufferView",a).then(function(u){return new Promise(function(p,m){o.decodeDracoFile(u,function(f){for(let _ in f.attributes){let E=f.attributes[_],S=c[_];if(S!==void 0)E.normalized=S}p(f)},h,d,fi,m)})})}}class Sd{constructor(){this.name=Rt.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){if((i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0)return t;if(t=t.clone(),i.texCoord!==void 0)t.channel=i.texCoord;if(i.offset!==void 0)t.offset.fromArray(i.offset);if(i.rotation!==void 0)t.rotation=i.rotation;if(i.scale!==void 0)t.repeat.fromArray(i.scale);return t.needsUpdate=!0,t}}class Td{constructor(){this.name=Rt.KHR_MESH_QUANTIZATION}}class dc extends ps{constructor(t,i,s,o){super(t,i,s,o)}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)i[l]=s[a+l];return i}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,c=h*2,d=h*3,u=o-i,p=(s-i)/u,m=p*p,f=m*p,_=t*d,E=_-d,S=-2*f+3*m,y=f-m,x=1-S,C=y-m+p;for(let b=0;b!==h;b++){let D=l[E+b+h],M=l[E+b+c]*u,O=l[_+b+h],A=l[_+b]*u;a[b]=x*D+C*M+S*O+y*A}return a}}var o_=new Rn;class wd extends dc{interpolate_(t,i,s,o){let a=super.interpolate_(t,i,s,o);return o_.fromArray(a).normalize().toArray(a),a}}var $n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ed={9728:wl,9729:ea,9984:su,9985:ou,9986:ru,9987:Al},td={33071:nu,33648:iu,10497:Ys},oc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},a_={CUBICSPLINE:void 0,LINEAR:Rl,STEP:au},ac={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function l_(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new _e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:eu});return t.DefaultMaterial}function xs(t,i,s){for(let o in s.extensions)if(t[o]===void 0)i.userData.gltfExtensions=i.userData.gltfExtensions||{},i.userData.gltfExtensions[o]=s.extensions[o]}function Ti(t,i){if(i.extras!==void 0)if(typeof i.extras==="object")Object.assign(t.userData,i.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+i.extras)}function c_(t,i,s){let o=!1,a=!1,l=!1;for(let u=0,p=i.length;u<p;u++){let m=i[u];if(m.POSITION!==void 0)o=!0;if(m.NORMAL!==void 0)a=!0;if(m.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let h=[],c=[],d=[];for(let u=0,p=i.length;u<p;u++){let m=i[u];if(o){let f=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;h.push(f)}if(a){let f=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;c.push(f)}if(l){let f=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;d.push(f)}}return Promise.all([Promise.all(h),Promise.all(c),Promise.all(d)]).then(function(u){let p=u[0],m=u[1],f=u[2];if(o)t.morphAttributes.position=p;if(a)t.morphAttributes.normal=m;if(l)t.morphAttributes.color=f;return t.morphTargetsRelative=!0,t})}function h_(t,i){if(t.updateMorphTargets(),i.weights!==void 0)for(let s=0,o=i.weights.length;s<o;s++)t.morphTargetInfluences[s]=i.weights[s];if(i.extras&&Array.isArray(i.extras.targetNames)){let s=i.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function u_(t){let i,s=t.extensions&&t.extensions[Rt.KHR_DRACO_MESH_COMPRESSION];if(s)i="draco:"+s.bufferView+":"+s.indices+":"+lc(s.attributes);else i=t.indices+":"+lc(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)i+=":"+lc(t.targets[o]);return i}function lc(t){let i="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)i+=s[o]+":"+t[s[o]]+";";return i}function hc(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function d_(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var f_=new vt;class Ad{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new r_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let h=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(h)===!0;let c=h.match(/Version\/(\d+)/);o=s&&c?parseInt(c[1],10):-1,a=h.indexOf("Firefox")>-1,l=a?h.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new Ql(this.options.manager);else this.textureLoader=new nc(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ma(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let h={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return xs(a,h,o),Ti(h,o),Promise.all(s._invokeAll(function(c){return c.afterRoot&&c.afterRoot(h)})).then(function(){for(let c of h.scenes)c.updateMatrixWorld();t(h)})}).catch(i)}_markDefs(){let t=this.json.nodes||[],i=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=i.length;o<a;o++){let l=i[o].joints;for(let h=0,c=l.length;h<c;h++)t[l[h]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,i){if(i===void 0)return;if(t.refs[i]===void 0)t.refs[i]=t.uses[i]=0;t.refs[i]++}_getNodeRef(t,i,s){if(t.refs[i]<=1)return s;let o=s.clone(),a=(l,h)=>{let c=this.associations.get(l);if(c!=null)this.associations.set(h,c);for(let[d,u]of l.children.entries())a(u,h.children[d])};return a(s,o),o.name+="_instance_"+t.uses[i]++,o}_invokeOne(t){let i=Object.values(this.plugins);i.push(this);for(let s=0;s<i.length;s++){let o=t(i[s]);if(o)return o}return null}_invokeAll(t){let i=Object.values(this.plugins);i.unshift(this);let s=[];for(let o=0;o<i.length;o++){let a=t(i[o]);if(a)s.push(a)}return s}getDependency(t,i){let s=t+":"+i,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(i);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(i)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(i)});break;case"accessor":o=this.loadAccessor(i);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(i)});break;case"buffer":o=this.loadBuffer(i);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(i)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(i)});break;case"skin":o=this.loadSkin(i);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(i)});break;case"camera":o=this.loadCamera(i);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,i)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let i=this.cache.get(t);if(!i){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,i)}return i}loadBuffer(t){let i=this.json.buffers[t],s=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[Rt.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(_s.resolveURL(i.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){let i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(s){let o=i.byteLength||0,a=i.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let i=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=oc[o.type],h=Zs[o.componentType],c=o.normalized===!0,d=new h(o.count*l);return Promise.resolve(new Kt(d,l,c))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let h=l[0],c=oc[o.type],d=Zs[o.componentType],u=d.BYTES_PER_ELEMENT,p=u*c,m=o.byteOffset||0,f=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,_=o.normalized===!0,E,S;if(f&&f!==p){let y=Math.floor(m/f),x="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+y+":"+o.count,C=i.cache.get(x);if(!C)E=new d(h,y*f,o.count*f/u),C=new kr(E,f/u),i.cache.add(x,C);S=new ls(C,c,m%f/u,_)}else{if(h===null)E=new d(o.count*c);else E=new d(h,m,o.count*c);S=new Kt(E,c,_)}if(o.sparse!==void 0){let y=oc.SCALAR,x=Zs[o.sparse.indices.componentType],C=o.sparse.indices.byteOffset||0,b=o.sparse.values.byteOffset||0,D=new x(l[1],C,o.sparse.count*y),M=new d(l[2],b,o.sparse.count*c);if(h!==null)S=new Kt(S.array.slice(),S.itemSize,S.normalized);S.normalized=!1;for(let O=0,A=D.length;O<A;O++){let X=D[O];if(S.setX(X,M[O*c]),c>=2)S.setY(X,M[O*c+1]);if(c>=3)S.setZ(X,M[O*c+2]);if(c>=4)S.setW(X,M[O*c+3]);if(c>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=_}return S})}loadTexture(t){let i=this.json,s=this.options,a=i.textures[t].source,l=i.images[a],h=this.textureLoader;if(l.uri){let c=s.manager.getHandler(l.uri);if(c!==null)h=c}return this.loadTextureImage(t,a,h)}loadTextureImage(t,i,s){let o=this,a=this.json,l=a.textures[t],h=a.images[i],c=(h.uri||h.bufferView)+":"+l.sampler;if(this.textureCache[c])return this.textureCache[c];let d=this.loadImageSource(i,s).then(function(u){if(u.flipY=!1,u.name=l.name||h.name||"",u.name===""&&typeof h.uri==="string"&&h.uri.startsWith("data:image/")===!1)u.name=h.uri;let m=(a.samplers||{})[l.sampler]||{};return u.magFilter=ed[m.magFilter]||ea,u.minFilter=ed[m.minFilter]||Al,u.wrapS=td[m.wrapS]||Ys,u.wrapT=td[m.wrapT]||Ys,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wl&&u.minFilter!==ea,o.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=d,d}loadImageSource(t,i){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((p)=>p.clone());let l=o.images[t],h=self.URL||self.webkitURL,c=l.uri||"",d=!1;if(l.bufferView!==void 0)c=s.getDependency("bufferView",l.bufferView).then(function(p){d=!0;let m=new Blob([p],{type:l.mimeType});return c=h.createObjectURL(m),c});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(p){return new Promise(function(m,f){let _=m;if(i.isImageBitmapLoader===!0)_=function(E){let S=new sn(E);S.needsUpdate=!0,m(S)};i.load(_s.resolveURL(p,a.path),_,void 0,f)})}).then(function(p){if(d===!0)h.revokeObjectURL(c);return Ti(p,l),p.userData.mimeType=l.mimeType||d_(l.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),p});return this.sourceCache[t]=u,u}assignTexture(t,i,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[Rt.KHR_TEXTURE_TRANSFORM]){let h=s.extensions!==void 0?s.extensions[Rt.KHR_TEXTURE_TRANSFORM]:void 0;if(h){let c=a.associations.get(l);l=a.extensions[Rt.KHR_TEXTURE_TRANSFORM].extendTexture(l,h),a.associations.set(l,c)}}if(o!==void 0)l.colorSpace=o;return t[i]=l,l})}assignFinalMaterial(t){let{geometry:i,material:s}=t,o=i.attributes.tangent===void 0,a=i.attributes.color!==void 0,l=i.attributes.normal===void 0;if(t.isPoints){let h="PointsMaterial:"+s.uuid,c=this.cache.get(h);if(!c)c=new us,Bn.prototype.copy.call(c,s),c.color.copy(s.color),c.map=s.map,c.sizeAttenuation=!1,this.cache.add(h,c);s=c}else if(t.isLine){let h="LineBasicMaterial:"+s.uuid,c=this.cache.get(h);if(!c)c=new aa,Bn.prototype.copy.call(c,s),c.color.copy(s.color),c.map=s.map,this.cache.add(h,c);s=c}if(o||a||l){let h="ClonedMaterial:"+s.uuid+":";if(o)h+="derivative-tangents:";if(a)h+="vertex-colors:";if(l)h+="flat-shading:";let c=this.cache.get(h);if(!c){if(c=s.clone(),a)c.vertexColors=!0;if(l)c.flatShading=!0;if(o){if(c.normalScale)c.normalScale.y*=-1;if(c.clearcoatNormalScale)c.clearcoatNormalScale.y*=-1}this.cache.add(h,c),this.associations.set(c,this.associations.get(s))}s=c}t.material=s}getMaterialType(){return _e}loadMaterial(t){let i=this,s=this.json,o=this.extensions,a=s.materials[t],l,h={},c=a.extensions||{},d=[];if(c[Rt.KHR_MATERIALS_UNLIT]){let p=o[Rt.KHR_MATERIALS_UNLIT];l=p.getMaterialType(),d.push(p.extendParams(h,a,i))}else{let p=a.pbrMetallicRoughness||{};if(h.color=new De(1,1,1),h.opacity=1,Array.isArray(p.baseColorFactor)){let m=p.baseColorFactor;h.color.setRGB(m[0],m[1],m[2],fi),h.opacity=m[3]}if(p.baseColorTexture!==void 0)d.push(i.assignTexture(h,"map",p.baseColorTexture,In));if(h.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,h.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0)d.push(i.assignTexture(h,"metalnessMap",p.metallicRoughnessTexture)),d.push(i.assignTexture(h,"roughnessMap",p.metallicRoughnessTexture));l=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),d.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,h)})))}if(a.doubleSided===!0)h.side=Pn;let u=a.alphaMode||ac.OPAQUE;if(u===ac.BLEND)h.transparent=!0,h.depthWrite=!1;else if(h.transparent=!1,u===ac.MASK)h.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==vn){if(d.push(i.assignTexture(h,"normalMap",a.normalTexture)),h.normalScale=new Pe(1,1),a.normalTexture.scale!==void 0){let p=a.normalTexture.scale;h.normalScale.set(p,p)}}if(a.occlusionTexture!==void 0&&l!==vn){if(d.push(i.assignTexture(h,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)h.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==vn){let p=a.emissiveFactor;h.emissive=new De().setRGB(p[0],p[1],p[2],fi)}if(a.emissiveTexture!==void 0&&l!==vn)d.push(i.assignTexture(h,"emissiveMap",a.emissiveTexture,In));return Promise.all(d).then(function(){let p=new l(h);if(a.name)p.name=a.name;if(Ti(p,a),i.associations.set(p,{materials:t}),a.extensions)xs(o,p,a);return p})}createUniqueName(t){let i=Wt.sanitizeNodeName(t||"");if(i in this.nodeNamesUsed)return i+"_"+ ++this.nodeNamesUsed[i];else return this.nodeNamesUsed[i]=0,i}loadGeometries(t){let i=this,s=this.extensions,o=this.primitiveCache;function a(h){return s[Rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(h,i).then(function(c){return nd(c,h,i)})}let l=[];for(let h=0,c=t.length;h<c;h++){let d=t[h],u=u_(d),p=o[u];if(p)l.push(p.promise);else{let m;if(d.extensions&&d.extensions[Rt.KHR_DRACO_MESH_COMPRESSION])m=a(d);else m=nd(new Yt,d,i);o[u]={primitive:d,promise:m},l.push(m)}}return Promise.all(l)}loadMesh(t){let i=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c].material===void 0?l_(this.cache):this.getDependency("material",l[c].material);h.push(u)}return h.push(i.loadGeometries(l)),Promise.all(h).then(function(c){let d=c.slice(0,c.length-1),u=c[c.length-1],p=[];for(let f=0,_=u.length;f<_;f++){let E=u[f],S=l[f],y,x=d[f];if(S.mode===$n.TRIANGLES||S.mode===$n.TRIANGLE_STRIP||S.mode===$n.TRIANGLE_FAN||S.mode===void 0){if(y=a.isSkinnedMesh===!0?new zl(E,x):new te(E,x),y.isSkinnedMesh===!0)y.normalizeSkinWeights();if(S.mode===$n.TRIANGLE_STRIP)y.geometry=rc(y.geometry,ta);else if(S.mode===$n.TRIANGLE_FAN)y.geometry=rc(y.geometry,Hr)}else if(S.mode===$n.LINES)y=new kl(E,x);else if(S.mode===$n.LINE_STRIP)y=new Vr(E,x);else if(S.mode===$n.LINE_LOOP)y=new Wl(E,x);else if(S.mode===$n.POINTS)y=new ds(E,x);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);if(Object.keys(y.geometry.morphAttributes).length>0)h_(y,a);if(y.name=i.createUniqueName(a.name||"mesh_"+t),Ti(y,a),S.extensions)xs(o,y,S);i.assignFinalMaterial(y),p.push(y)}for(let f=0,_=p.length;f<_;f++)i.associations.set(p[f],{meshes:t,primitives:f});if(p.length===1){if(a.extensions)xs(o,p[0],a);return p[0]}let m=new Ft;if(a.extensions)xs(o,m,a);i.associations.set(m,{meshes:t});for(let f=0,_=p.length;f<_;f++)m.add(p[f]);return m})}loadCamera(t){let i,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")i=new hn(cu.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")i=new zr(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)i.name=this.createUniqueName(s.name);return Ti(i,s),Promise.resolve(i)}loadSkin(t){let i=this.json.skins[t],s=[];for(let o=0,a=i.joints.length;o<a;o++)s.push(this._loadNodeShallow(i.joints[o]));if(i.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",i.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,h=[],c=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];if(p){h.push(p);let m=new vt;if(a!==null)m.fromArray(a.array,d*16);c.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[d])}return new oa(h,c)})}loadAnimation(t){let i=this.json,s=this,o=i.animations[t],a=o.name?o.name:"animation_"+t,l=[],h=[],c=[],d=[],u=[];for(let p=0,m=o.channels.length;p<m;p++){let f=o.channels[p],_=o.samplers[f.sampler],E=f.target,S=E.node,y=o.parameters!==void 0?o.parameters[_.input]:_.input,x=o.parameters!==void 0?o.parameters[_.output]:_.output;if(E.node===void 0)continue;l.push(this.getDependency("node",S)),h.push(this.getDependency("accessor",y)),c.push(this.getDependency("accessor",x)),d.push(_),u.push(E)}return Promise.all([Promise.all(l),Promise.all(h),Promise.all(c),Promise.all(d),Promise.all(u)]).then(function(p){let m=p[0],f=p[1],_=p[2],E=p[3],S=p[4],y=[];for(let x=0,C=m.length;x<C;x++){let b=m[x],D=f[x],M=_[x],O=E[x],A=S[x];if(b===void 0)continue;if(b.updateMatrix)b.updateMatrix();let X=s._createAnimationTracks(b,D,M,O,A);if(X)for(let w=0;w<X.length;w++)y.push(X[w])}return new jl(a,void 0,y)})}createNodeMesh(t){let i=this.json,s=this,o=i.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(h){if(!h.isMesh)return;for(let c=0,d=o.weights.length;c<d;c++)h.morphTargetInfluences[c]=o.weights[c]});return l})}loadNode(t){let i=this.json,s=this,o=i.nodes[t],a=s._loadNodeShallow(t),l=[],h=o.children||[];for(let d=0,u=h.length;d<u;d++)l.push(s.getDependency("node",h[d]));let c=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),c]).then(function(d){let u=d[0],p=d[1],m=d[2];if(m!==null)u.traverse(function(f){if(!f.isSkinnedMesh)return;f.bind(m,f_)});for(let f=0,_=p.length;f<_;f++)u.add(p[f]);return u})}_loadNodeShallow(t){let i=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=i.nodes[t],l=a.name?o.createUniqueName(a.name):"",h=[],c=o._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(t)});if(c)h.push(c);if(a.camera!==void 0)h.push(o.getDependency("camera",a.camera).then(function(d){return o._getNodeRef(o.cameraCache,a.camera,d)}));return o._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(t)}).forEach(function(d){h.push(d)}),this.nodeCache[t]=Promise.all(h).then(function(d){let u;if(a.isBone===!0)u=new ra;else if(d.length>1)u=new Ft;else if(d.length===1)u=d[0];else u=new Bt;if(u!==d[0])for(let p=0,m=d.length;p<m;p++)u.add(d[p]);if(a.name)u.userData.name=a.name,u.name=l;if(Ti(u,a),a.extensions)xs(s,u,a);if(a.matrix!==void 0){let p=new vt;p.fromArray(a.matrix),u.applyMatrix4(p)}else{if(a.translation!==void 0)u.position.fromArray(a.translation);if(a.rotation!==void 0)u.quaternion.fromArray(a.rotation);if(a.scale!==void 0)u.scale.fromArray(a.scale)}if(!o.associations.has(u))o.associations.set(u,{});return o.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let i=this.extensions,s=this.json.scenes[t],o=this,a=new Ft;if(s.name)a.name=o.createUniqueName(s.name);if(Ti(a,s),s.extensions)xs(i,a,s);let l=s.nodes||[],h=[];for(let c=0,d=l.length;c<d;c++)h.push(o.getDependency("node",l[c]));return Promise.all(h).then(function(c){for(let u=0,p=c.length;u<p;u++)a.add(c[u]);let d=(u)=>{let p=new Map;for(let[m,f]of o.associations)if(m instanceof Bn||m instanceof sn)p.set(m,f);return u.traverse((m)=>{let f=o.associations.get(m);if(f!=null)p.set(m,f)}),p};return o.associations=d(a),a})}_createAnimationTracks(t,i,s,o,a){let l=[],h=t.name?t.name:t.uuid,c=[];if(qi[a.path]===qi.weights)t.traverse(function(m){if(m.morphTargetInfluences)c.push(m.name?m.name:m.uuid)});else c.push(h);let d;switch(qi[a.path]){case qi.weights:d=ki;break;case qi.rotation:d=Xi;break;case qi.position:case qi.scale:d=Wi;break;default:switch(s.itemSize){case 1:d=ki;break;case 2:case 3:default:d=Wi;break}break}let u=o.interpolation!==void 0?a_[o.interpolation]:Rl,p=this._getArrayFromAccessor(s);for(let m=0,f=c.length;m<f;m++){let _=new d(c[m]+"."+qi[a.path],i.array,p,u);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(_);l.push(_)}return l}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){let s=hc(i.constructor),o=new Float32Array(i.length);for(let a=0,l=i.length;a<l;a++)o[a]=i[a]*s;i=o}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof Xi?wd:dc)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function p_(t,i,s){let o=i.attributes,a=new Ln;if(o.POSITION!==void 0){let c=s.json.accessors[o.POSITION],{min:d,max:u}=c;if(d!==void 0&&u!==void 0){if(a.set(new H(d[0],d[1],d[2]),new H(u[0],u[1],u[2])),c.normalized){let p=hc(Zs[c.componentType]);a.min.multiplyScalar(p),a.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=i.targets;if(l!==void 0){let c=new H,d=new H;for(let u=0,p=l.length;u<p;u++){let m=l[u];if(m.POSITION!==void 0){let f=s.json.accessors[m.POSITION],{min:_,max:E}=f;if(_!==void 0&&E!==void 0){if(d.setX(Math.max(Math.abs(_[0]),Math.abs(E[0]))),d.setY(Math.max(Math.abs(_[1]),Math.abs(E[1]))),d.setZ(Math.max(Math.abs(_[2]),Math.abs(E[2]))),f.normalized){let S=hc(Zs[f.componentType]);d.multiplyScalar(S)}c.max(d)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}t.boundingBox=a;let h=new qn;a.getCenter(h.center),h.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=h}function nd(t,i,s){let o=i.attributes,a=[];function l(h,c){return s.getDependency("accessor",h).then(function(d){t.setAttribute(c,d)})}for(let h in o){let c=cc[h]||h.toLowerCase();if(c in t.attributes)continue;a.push(l(o[h],c))}if(i.indices!==void 0&&!t.index){let h=s.getDependency("accessor",i.indices).then(function(c){t.setIndex(c)});a.push(h)}if(It.workingColorSpace!==fi&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`);return Ti(t,i),p_(t,i,s),Promise.all(a).then(function(){return i.targets!==void 0?c_(t,i.targets,s):t})}class fc extends Gr{constructor(){super();let t=new ke;t.deleteAttribute("uv");let i=new _e({side:Qo}),s=new _e,o=new ys(16777215,900,28,2);o.position.set(0.418,16.199,0.3),this.add(o);let a=new te(t,i);a.position.set(-0.757,13.219,0.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new te(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-0.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new te(t,s);h.position.set(-5.607,-0.754,-0.758),h.rotation.set(0,0.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let c=new te(t,s);c.position.set(6.167,0.857,7.803),c.rotation.set(0,0.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let d=new te(t,s);d.position.set(-2.017,0.018,6.124),d.rotation.set(0,0.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let u=new te(t,s);u.position.set(2.291,-0.756,-2.621),u.rotation.set(0,-0.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new te(t,s);p.position.set(-2.193,-0.369,-5.547),p.rotation.set(0,0.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let m=new te(t,js(50));m.position.set(-16.116,14.37,8.208),m.scale.set(0.1,2.428,2.739),this.add(m);let f=new te(t,js(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(0.1,2.425,2.751),this.add(f);let _=new te(t,js(17));_.position.set(14.904,12.198,-1.832),_.scale.set(0.15,4.265,6.331),this.add(_);let E=new te(t,js(43));E.position.set(-0.462,8.89,14.52),E.scale.set(4.38,5.441,0.088),this.add(E);let S=new te(t,js(20));S.position.set(3.235,11.486,-12.541),S.scale.set(2.5,2,0.1),this.add(S);let y=new te(t,js(100));y.position.set(0,20,0),y.scale.set(1,0.1,1),this.add(y)}dispose(){let t=new Set;this.traverse((i)=>{if(i.isMesh)t.add(i.geometry),t.add(i.material)});for(let i of t)i.dispose()}}function js(t){let i=new vn;return i.color.setScalar(t),i}var Rd="./cone-nkg3wyn5.glb";var Cd="./tyre-ew7dp6ps.glb";var Pd="./tree-pine-wa3pra95.glb";var Id="./tree-oak-xbv3vqn3.glb";var Ld="./tree-default-1vzz41mn.glb";var Fd="./bush-afs7wg3t.glb";var Dd="./rock-cpebq1wq.glb";var Od="./barrier-red-sagyc5bd.glb";var Nd="./barrier-white-z7a6s81z.glb";var Ud="./fence-d380zts6.glb";var Hd="./light-post-124gww23.glb";var w_=(t)=>new URL(t,import.meta.url).href,ya=["classic","twin","diagonal","retro","split","chevron"],Bd={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6",inter:"#43b02a",intermediate:"#43b02a"},A_=new Set;function Dn(t,i,s,o){let l=[],h=[];t.forEach((p)=>{let m=(p.y0+p.y1)/2,f=Math.max(0.01,(p.y1-p.y0)/2);for(let _=0;_<14;_++){let E=_/14*Math.PI*2,S=Math.cos(E),y=Math.sin(E),x=Math.sign(S)*Math.pow(Math.abs(S),0.72)*p.w,C=m+Math.sign(y)*Math.pow(Math.abs(y),0.8)*f;l.push(p.x,C,x)}});for(let p=0;p<t.length-1;p++)for(let m=0;m<14;m++){let f=(m+1)%14,_=p*14+m,E=p*14+f,S=(p+1)*14+m,y=(p+1)*14+f;h.push(_,S,E,E,S,y)}let c=(p,m)=>{let f=l.length/3;l.push(p.x,(p.y0+p.y1)/2,0);let _=t.indexOf(p)*14;for(let E=0;E<14;E++){let S=(E+1)%14;if(m)h.push(f,_+S,_+E);else h.push(f,_+E,_+S)}};c(t[0],!0),c(t[t.length-1],!1);let d=new Yt;d.setAttribute("position",new At(l,3)),d.setIndex(h),d.computeVertexNormals();let u=new te(d,i);return u.castShadow=!o,s.add(u),u}var zd=["1950s","1960s","1970s","1980s","1990s","2000s","2014","2022","2026"],mi={frontX:1.78,rearX:-1.72,halfW:0.95,tyreRF:0.35,tyreRR:0.36,tyreWF:0.42,tyreWR:0.5,noseTip:2.78,tailX:-2.82,helmetX:0.02,helmetY:0.94,bodyHalf:0.37,style:"active26",halo:!0,airbox:"modern",sidepod:"sculpted",fw:"active",fwW:1.9,rw:"active",rwW:1.02,rwY:0.98,floor:"ground",tyre:"slick",rim:"cover",fin:!0,barge:!1,beam:!0,drs:!0,exhaust:"modern",mirrors:"modern",openFace:!1,windscreen:!1,rollbar:!1,gills:!0,chimneys:!1},R_={"2026":{...mi},"2022":{...mi,style:"ground22",frontX:1.8,rearX:-1.8,halfW:1,tyreRF:0.36,tyreRR:0.37,tyreWF:0.46,tyreWR:0.55,noseTip:2.82,tailX:-2.9,fw:"modern",fwW:2,rw:"curved",rwW:1.08},"2014":{...mi,style:"hybrid14",halo:!1,frontX:1.75,rearX:-1.55,halfW:0.9,tyreRF:0.33,tyreRR:0.33,tyreWF:0.34,tyreWR:0.4,noseTip:2.72,tailX:-2.78,helmetX:0.1,helmetY:0.9,bodyHalf:0.34,sidepod:"undercut",fw:"complex",fwW:1.65,rw:"tall",rwW:0.78,rwY:1.02,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,gills:!0},"2000s":{...mi,style:"groove00",halo:!1,frontX:1.7,rearX:-1.3,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.38,noseTip:2.66,tailX:-2.62,helmetX:0.15,helmetY:0.88,bodyHalf:0.32,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"narrow",rwW:0.8,rwY:1,floor:"diffuser",tyre:"grooved",rim:"open",fin:!0,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1,chimneys:!0},"1990s":{...mi,style:"raised90",halo:!1,frontX:1.65,rearX:-1.25,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.4,noseTip:2.58,tailX:-2.55,helmetX:0.15,helmetY:0.9,bodyHalf:0.33,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"standard",rwW:0.92,rwY:0.96,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1980s":{...mi,style:"turbo80",halo:!1,frontX:1.6,rearX:-1.2,halfW:0.98,tyreRF:0.33,tyreRR:0.37,tyreWF:0.34,tyreWR:0.52,noseTip:2.5,tailX:-2.42,helmetX:0.1,helmetY:0.92,bodyHalf:0.34,airbox:"small",sidepod:"wide",fw:"simple",fwW:1.7,rw:"big",rwW:1.1,rwY:1,floor:"flat",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"turbo",mirrors:"small",gills:!1},"1970s":{...mi,style:"wedge70",halo:!1,frontX:1.55,rearX:-1.15,halfW:0.92,tyreRF:0.33,tyreRR:0.37,tyreWF:0.32,tyreWR:0.48,noseTip:2.42,tailX:-2.1,helmetX:0.05,helmetY:0.95,bodyHalf:0.32,airbox:"tall",sidepod:"rad",fw:"small",fwW:1.55,rw:"high",rwW:1.05,rwY:1.18,floor:"none",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1960s":{...mi,style:"cigar60",halo:!1,frontX:1.45,rearX:-1,halfW:0.75,tyreRF:0.33,tyreRR:0.35,tyreWF:0.24,tyreWR:0.3,noseTip:2.18,tailX:-1.88,helmetX:-0.15,helmetY:0.92,bodyHalf:0.27,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"lip",rwW:0.7,rwY:0.78,floor:"none",tyre:"tread",rim:"steel",fin:!1,beam:!1,drs:!1,exhaust:"trumpet",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!0,gills:!1},"1950s":{...mi,style:"classic50",halo:!1,frontX:1.5,rearX:-1,halfW:0.72,tyreRF:0.34,tyreRR:0.36,tyreWF:0.19,tyreWR:0.22,noseTip:2.28,tailX:-1.98,helmetX:-0.55,helmetY:1.02,bodyHalf:0.3,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"none",rwW:0,rwY:0,floor:"none",tyre:"tread",rim:"spoke",fin:!1,beam:!1,drs:!1,exhaust:"side",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!1,gills:!1}},zn=new ke(1,1,1),mc=new on(0.5,0.5,1,10),pc=new fs(1,20,14),Gd=new rn(1,1),kd=new Map,pi=new Map,Wd=new Map;function En(t,i){let s=kd.get(t);if(!s)s=i(),kd.set(t,s);return s}function gc(t,i,s,o){let a=Wd.get(t);if(!a){let l=document.createElement("canvas");l.width=i,l.height=s,o(l.getContext("2d")),a=new Vi(l),a.anisotropy=4,a.colorSpace=In,Wd.set(t,a)}return a}function C_(t){return gc(`tyre-${t}`,512,128,(i)=>{i.fillStyle="#1d1d22",i.fillRect(0,0,512,128);for(let o=0;o<2600;o++){let a=22+o*37%26;i.fillStyle=`rgb(${a},${a},${a+4})`,i.fillRect(o*53%512,o*29%128,2,2)}let s=(o)=>(1-o)*128;i.fillStyle="rgba(232,228,218,0.85)",i.font="bold 17px sans-serif",i.textAlign="center";for(let o of[0.07,0.93])for(let a=0;a<4;a++)i.fillText(t==="tread"?"• RACING •":"• SLICK • F1 •",64+a*128,s(o)+6);i.strokeStyle="rgba(232,228,218,0.35)",i.lineWidth=2;for(let o of[0.13,0.87])i.beginPath(),i.moveTo(0,s(o)),i.lineTo(512,s(o)),i.stroke();if(t==="grooved"){i.fillStyle="#0c0c0f";for(let o of[0.455,0.485,0.515,0.545])i.fillRect(0,s(o)-2,512,4)}else if(t==="tread"){i.strokeStyle="#0c0c0f",i.lineWidth=5;for(let o=0;o<24;o++){let a=o*21.333333333333332;i.beginPath(),i.moveTo(a,s(0.58)),i.lineTo(a+11,s(0.5)),i.lineTo(a,s(0.42)),i.stroke()}}else i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(0,s(0.57),512,s(0.43)-s(0.57))})}function P_(t,i,s){return gc(`roundel-${t}-${i}-${s}`,256,256,(o)=>{o.clearRect(0,0,256,256),o.beginPath(),o.arc(128,128,122,0,7),o.fillStyle=i,o.fill(),o.lineWidth=10,o.strokeStyle=s,o.stroke(),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.font=`900 ${t.length>2?92:138}px sans-serif`,o.fillText(t,128,134)})}function _a(t,i,s,o=!1,a="",l="2026",h="classic"){let c=R_[l]??mi,d=new Ft,u=new Ft;d.add(u);let p=(W,ae=0.3)=>{let xe=`p-${W}-${ae}-${o}`,B=pi.get(xe);if(!B)B=new Fn({color:new De(W),roughness:ae,metalness:0.16,clearcoat:o?0:1,clearcoatRoughness:0.08,envMapIntensity:o?0.35:1.25,transparent:o,opacity:o?0.3:1,depthWrite:!o}),pi.set(xe,B);return B},m=(W,ae=0.6)=>{let xe=`f-${W}-${ae}-${o}`,B=pi.get(xe);if(!B)B=new _e({color:new De(W),roughness:ae,metalness:0.12,envMapIntensity:o?0.35:1,transparent:o,opacity:o?0.3:1,depthWrite:!o}),pi.set(xe,B);return B},f=p(t),_=p(i,0.36),E=p(s,0.4),S=p(`#${new De(t).multiplyScalar(0.52).getHexString()}`,0.42),y=m("#141419",0.55),x=p("#1b1b22",0.34),C=m("#2c2c34",0.42),b=m("#c8ccd4",0.22),D=m("#0a0d14",0.14),M=(W,ae,xe,B,ne,P,Ee,ue=u,Te=!0)=>{let fe=new te(zn,Ee);return fe.scale.set(W,ae,xe),fe.position.set(B,ne,P),fe.castShadow=Te&&!o,ue.add(fe),fe},O=(W,ae,xe,B,ne,P=1,Ee=1,ue=1)=>{let Te=new te(pc,ne);return Te.scale.set(W*P,W*Ee,W*ue),Te.position.set(ae,xe,B),Te.castShadow=!o,u.add(Te),Te},A=(W,ae,xe,B,ne=u)=>{let P=new H(...W),Ee=new H(...ae),ue=Ee.clone().sub(P),Te=ue.length(),fe=new te(mc,B);return fe.scale.set(xe*2,Te,xe*2),fe.position.copy(P).add(Ee).multiplyScalar(0.5),fe.quaternion.setFromUnitVectors(new H(0,1,0),ue.normalize()),fe.castShadow=!o,ne.add(fe),fe},X=(W,ae,xe=0.1,B=0.028)=>{let ne=ae[0]-W[0],P=ae[2]-W[2],Ee=Math.hypot(ne,P),ue=M(Ee,B,xe,(W[0]+ae[0])/2,(W[1]+ae[1])/2,(W[2]+ae[2])/2,y);return ue.rotation.y=-Math.atan2(P,ne),ue.rotation.z=Math.atan2(ae[1]-W[1],Ee),ue},w=(W,ae,xe,B,ne)=>{let P=En(W,()=>{let ue=new ha;return ae.forEach(([Te,fe],st)=>st===0?ue.moveTo(Te,fe):ue.lineTo(Te,fe)),ue.closePath(),new da(ue,{depth:xe,bevelEnabled:!1})}),Ee=new te(P,B);return Ee.position.z=ne,Ee.castShadow=!o,u.add(Ee),Ee},L=(W,ae,xe,B,ne,P=0,Ee=0)=>{if(!a)return;let ue=`rm-${a}-${i}-${t}-${o}`,Te=pi.get(ue);if(!Te)Te=new _e({map:P_(a,i,t),transparent:!0,roughness:0.4,opacity:o?0.35:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),pi.set(ue,Te);let fe=new te(Gd,Te);fe.scale.set(B,B,1),fe.position.set(W,ae,xe),fe.rotation.set(P,ne,Ee),fe.renderOrder=2,u.add(fe)};if(c.floor!=="none"){let W=c.halfW-0.14,ae=w(`floor-${l}`,[[c.frontX+0.35,-0.5],[c.frontX+0.35,0.5],[0.9,W-0.04],[c.rearX-0.1,W],[c.tailX+0.05,W-0.2],[c.tailX+0.05,-(W-0.2)],[c.rearX-0.1,-W],[0.9,-(W-0.04)]],0.045,y,0);if(ae.rotation.x=Math.PI/2,ae.position.y=0.115,c.floor==="diffuser"||c.floor==="ground"){let xe=M(0.66,0.035,1.15,c.tailX+0.28,0.4,0,y);xe.rotation.z=0.34;let B=c.floor==="ground"?7:5;for(let ne=0;ne<B;ne++){let P=(ne/(B-1)-0.5)*1.05,Ee=M(0.6,0.3,0.022,c.tailX+0.26,0.25,P,y,u,!1);Ee.rotation.z=0.34}for(let ne of[-1,1]){let P=M(0.62,0.34,0.03,c.tailX+0.26,0.27,ne*0.58,y);P.rotation.z=0.34}}if(c.floor==="ground")for(let xe of[-1,1]){let B=M(1.9,0.025,0.17,-0.55,0.16,xe*(c.halfW-0.1),x);B.rotation.x=xe*0.22;for(let P=0;P<3;P++){let Ee=M(0.5,0.13,0.02,0.15-P*0.55,0.13,xe*(c.halfW-0.16),y,u,!1);Ee.rotation.y=xe*0.1}let ne=M(1.9,0.05,0.02,-0.55,0.21,xe*(c.halfW-0.02),_,u,!1);ne.rotation.x=xe*0.22}}let k=c.helmetX;if(c.style==="classic50"){Dn([{x:2.24,w:0.2,y0:0.3,y1:0.66},{x:1.9,w:0.27,y0:0.26,y1:0.74},{x:1.2,w:0.3,y0:0.24,y1:0.78},{x:0.4,w:0.32,y0:0.24,y1:0.8},{x:-0.2,w:0.33,y0:0.24,y1:0.82}],f,u,o),Dn([{x:-0.2,w:0.33,y0:0.24,y1:0.82},{x:-0.95,w:0.3,y0:0.26,y1:0.8},{x:-1.55,w:0.22,y0:0.32,y1:0.7},{x:-1.95,w:0.1,y0:0.4,y1:0.58}],f,u,o);let W=O(0.24,2.26,0.48,0,y,0.28,0.82,0.95);W.castShadow=!1;let ae=new te(En("grille-ring",()=>new Kn(0.23,0.022,8,28)),b);ae.position.set(2.28,0.48,0),ae.rotation.y=Math.PI/2,ae.scale.set(1,0.84,1),u.add(ae),M(0.03,0.34,0.035,2.3,0.48,0,b,u,!1);let xe=M(2.1,0.02,0.16,1.05,0.785,0,_,u,!1);xe.rotation.z=-0.05;for(let B of[-1,1]){for(let ne=0;ne<5;ne++)M(0.16,0.018,0.02,1.55-ne*0.24,0.62,B*0.305,S,u,!1);L(-1.25,0.58,B*0.285,0.42,B>0?0:Math.PI)}O(0.05,-1.35,0.76,0,b,1,0.5,1),Dn([{x:-0.78,w:0.13,y0:0.74,y1:0.98},{x:-1.15,w:0.1,y0:0.7,y1:0.88},{x:-1.5,w:0.05,y0:0.64,y1:0.74}],_,u,o)}else if(c.style==="cigar60"){Dn([{x:2.16,w:0.13,y0:0.34,y1:0.58},{x:1.7,w:0.2,y0:0.28,y1:0.66},{x:0.9,w:0.26,y0:0.24,y1:0.74},{x:0.1,w:0.29,y0:0.24,y1:0.78},{x:-0.55,w:0.28,y0:0.26,y1:0.76}],f,u,o),Dn([{x:-0.55,w:0.27,y0:0.28,y1:0.74},{x:-1.25,w:0.22,y0:0.32,y1:0.68},{x:-1.85,w:0.1,y0:0.4,y1:0.56}],f,u,o);let W=M(1.9,0.02,0.13,1.15,0.71,0,_,u,!1);W.rotation.z=-0.09,O(0.13,2.17,0.45,0,y,0.3,0.62,1.15),M(0.62,0.3,0.42,-0.92,0.66,0,C);for(let ae of[-1,1]){let xe=M(0.58,0.1,0.13,-0.92,0.82,ae*0.16,b);xe.rotation.x=ae*0.35;for(let B=0;B<4;B++)A([-1.12+B*0.14,0.8,ae*0.07],[-1.16+B*0.14,0.95,ae*0.1],0.032,b);L(0.55,0.52,ae*0.285,0.4,ae>0?0:Math.PI)}}else{let W=c.style==="ground22"||c.style==="active26",ae=c.style==="raised90"||c.style==="groove00";if(c.style==="wedge70"||c.style==="turbo80"){Dn([{x:c.noseTip,w:0.34,y0:0.16,y1:0.34},{x:1.9,w:0.36,y0:0.2,y1:0.46},{x:1.25,w:0.34,y0:0.26,y1:0.62},{x:0.8,w:0.32,y0:0.3,y1:0.74}],f,u,o);let B=M(1.7,0.02,0.3,1.62,0.535,0,_,u,!1);B.rotation.z=-0.24,L(2.05,0.44,0,0.34,0,-Math.PI/2-0.24,-Math.PI/2)}else if(c.style==="hybrid14"){Dn([{x:2.7,w:0.07,y0:0.16,y1:0.3},{x:2.3,w:0.1,y0:0.22,y1:0.42},{x:1.8,w:0.15,y0:0.34,y1:0.6},{x:1.25,w:0.2,y0:0.4,y1:0.7},{x:0.8,w:0.27,y0:0.4,y1:0.76}],f,u,o);let B=M(1.85,0.022,0.12,1.62,0.635,0,_,u,!1);B.rotation.z=-0.2,L(1.95,0.545,0,0.26,0,-Math.PI/2-0.2,-Math.PI/2)}else{let B=ae?0.42:0.27;Dn([{x:c.noseTip,w:0.085,y0:B-0.07,y1:B+0.07},{x:2.3,w:0.11,y0:B-0.02,y1:B+0.18},{x:1.8,w:0.14,y0:0.34,y1:0.58},{x:1.25,w:0.19,y0:0.38,y1:0.68},{x:0.78,w:0.27,y0:0.4,y1:0.76}],f,u,o);let ne=M(1.95,0.024,0.13,1.72,ae?0.605:0.585,0,_,u,!1);ne.rotation.z=ae?-0.16:-0.2;let P=M(1.95,0.02,0.035,1.72,ae?0.59:0.57,0.085,S,u,!1);if(P.rotation.z=ne.rotation.z,L(2,ae?0.575:0.535,0,0.27,0,-Math.PI/2+ne.rotation.z,-Math.PI/2),W){for(let ue of[-1,1]){let Te=M(0.42,0.16,0.02,1.05,0.3,ue*0.3,y,u,!1);Te.rotation.y=ue*0.4;let fe=M(0.3,0.12,0.02,0.72,0.28,ue*0.38,y,u,!1);fe.rotation.y=ue*-0.3}A([2.05,0.56,0],[2.05,0.72,0],0.012,C),A([2.05,0.72,0],[2.22,0.72,0],0.01,C);let Ee=M(0.16,0.07,0.02,1.35,0.72,0,x,u,!1);Ee.rotation.z=0.1}}if(Dn([{x:0.95,w:c.bodyHalf-0.07,y0:0.3,y1:0.78},{x:0.45,w:c.bodyHalf-0.01,y0:0.26,y1:0.82},{x:-0.15,w:c.bodyHalf+0.01,y0:0.26,y1:0.84},{x:-0.75,w:c.bodyHalf-0.03,y0:0.3,y1:0.86}],f,u,o),c.sidepod!=="none"){let B=c.sidepod==="wide"?0.56:c.sidepod==="rad"?0.52:0.5,ne=c.sidepod==="wide"?0.3:c.sidepod==="rad"?0.28:0.26;for(let P of[-1,1]){let Ee=Dn([{x:0.72,w:ne-0.06,y0:0.3,y1:0.66},{x:0.25,w:ne,y0:0.24,y1:0.72},{x:-0.45,w:ne-0.01,y0:0.24,y1:0.74},{x:-1.25,w:ne-0.08,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],f,u,o);Ee.position.z=P*B;let ue=M(2.3,0.2,0.02,-0.5,0.36,P*(B+ne-0.015),S,u,!1);ue.rotation.z=0.02;let Te=M(1.85,0.075,0.02,-0.38,0.58,P*(B+ne-0.005),_,u,!1);Te.rotation.z=-0.035;let fe=c.sidepod==="sculpted"?0.36:0.3,st=M(0.1,fe,ne*1.25,0.74,0.5,P*B,y);if(st.rotation.z=-0.08,M(0.05,0.035,ne*1.32,0.76,0.5+fe/2,P*B,_,u,!1),M(0.16,0.02,0.03,0.72,0.5,P*B,x,u,!1),c.sidepod==="rad")for(let Be=0;Be<4;Be++)M(0.02,0.02,ne*1.2,0.8,0.4+Be*0.07,P*B,b,u,!1);let Xe=W||c.style==="hybrid14"?5:3;for(let Be=0;Be<Xe;Be++){let N=M(0.3,0.016,ne*1.05,-0.42-Be*0.19,0.735,P*B,y,u,!1);N.rotation.z=0.18}if(c.chimneys){let Be=M(0.3,0.22,0.05,-0.85,0.8,P*(B+0.12),x,u,!1);Be.rotation.z=0.25;let N=M(0.34,0.025,0.3,-1.35,0.72,P*(B+0.1),E,u,!1);N.rotation.z=0.2}if(L(-0.15,0.5,P*(B+ne+0.02),0.34,P>0?0:Math.PI),c.barge){let Be=M(0.55,0.3,0.025,0.95,0.42,P*0.7,y);Be.rotation.y=P*0.35;let N=M(0.4,0.22,0.02,0.78,0.38,P*0.6,x,u,!1);N.rotation.y=P*0.5}if(W)M(0.4,0.02,0.22,0.55,0.74,P*(B+0.18),x,u,!1).rotation.set(P*0.15,P*-0.25,0.12)}}if(Dn([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:c.tailX+0.32,w:0.1,y0:0.44,y1:0.7}],f,u,o),c.fin)w(`fin-${l}`,[[-0.72,0.92],[-1.5,1.02],[c.tailX+0.4,0.98],[c.tailX+0.4,0.68],[-1.4,0.8],[-0.72,0.8]],0.035,_,-0.0175);if(c.gills)for(let B of[-1,1])for(let ne=0;ne<4;ne++){let P=M(0.26,0.018,0.02,-1.05-ne*0.24,0.8-ne*0.03,B*(0.27-ne*0.028),y,u,!1);P.rotation.z=0.3}if(c.airbox==="tall")Dn([{x:-0.3,w:0.14,y0:0.84,y1:1.32},{x:-0.58,w:0.16,y0:0.82,y1:1.34},{x:-0.85,w:0.12,y0:0.82,y1:1.18}],_,u,o),O(0.15,-0.28,1.16,0,y,0.35,1.05,0.95);else if(c.airbox==="small")Dn([{x:-0.4,w:0.13,y0:0.84,y1:1.02},{x:-0.7,w:0.14,y0:0.82,y1:1},{x:-0.95,w:0.11,y0:0.82,y1:0.94}],x,u,o),O(0.11,-0.38,0.94,0,y,0.35,0.8,1.1);else if(c.airbox==="modern"){Dn([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],x,u,o),O(0.16,-0.3,1,0,y,0.32,0.78,1.05);let B=new te(En("airbox-lip",()=>new Kn(0.155,0.018,8,26)),_);B.position.set(-0.31,1,0),B.rotation.y=Math.PI/2,B.scale.set(1,0.8,1),u.add(B),M(0.2,0.05,0.3,-0.55,1.19,0,_,u,!1);for(let ne of[-1,1])M(0.16,0.07,0.07,-0.48,1.08,ne*0.24,_,u,!1),A([-0.7,1.1,ne*0.1],[-0.78,1.3,ne*0.12],0.008,y)}}let ie=M(1.05,0.1,0.52,k+0.16,c.openFace?Math.min(0.8,c.helmetY-0.14):c.helmetY-0.14,0,y);if(ie.rotation.z=0.03,M(0.34,0.24,0.44,k-0.4,c.helmetY-0.12,0,x),c.windscreen){let W=M(0.03,0.2,0.42,k+0.52,c.helmetY-0.02,0,D,u,!1);W.rotation.z=-0.5}if(c.rollbar)A([k-0.42,c.helmetY-0.18,-0.2],[k-0.5,c.helmetY+0.22,0],0.028,b),A([k-0.42,c.helmetY-0.18,0.2],[k-0.5,c.helmetY+0.22,0],0.028,b);let ce=c.openFace?m("#e8e2d4",0.8):p(t,0.55);O(0.24,k-0.08,c.helmetY-0.3,0,ce,1.25,0.95,1.15);for(let W of[-1,1])O(0.11,k-0.02,c.helmetY-0.2,W*0.24,ce,1,0.85,1),A([k-0.02,c.helmetY-0.22,W*0.24],[k+0.42,c.helmetY-0.14,W*0.15],0.055,ce);if(!c.openFace){let W=M(0.3,0.16,0.34,k+0.08,c.helmetY-0.26,0,_,u,!1);W.rotation.z=0.35}let pe=O(0.185,k,c.helmetY,0,_,1.12,0.95,0.92);pe.castShadow=!o;let ve=new te(En("helmet-band",()=>new Kn(0.185,0.042,8,22,Math.PI)),f);if(ve.position.set(k,c.helmetY,0),ve.scale.set(1.12,0.95,1.7),u.add(ve),c.openFace){O(0.13,k+0.1,c.helmetY-0.04,0,m("#c89878",0.7),0.85,0.9,0.9);let W=M(0.1,0.07,0.26,k+0.15,c.helmetY+0.03,0,D,u,!1);W.rotation.z=-0.1,M(0.3,0.035,0.34,k-0.02,c.helmetY+0.03,0,y,u,!1)}else{let W=M(0.16,0.09,0.27,k+0.15,c.helmetY+0.03,0,D,u,!1);W.rotation.z=-0.18;let ae=M(0.02,0.025,0.24,k+0.2,c.helmetY+0.085,0,m("#dfe8f2",0.25),u,!1);ae.rotation.z=-0.18,M(0.14,0.07,0.2,k+0.14,c.helmetY-0.11,0,_,u,!1)}let oe=c.openFace?0.19:0.145,Re=new te(En(`steer-${oe}`,()=>new Kn(oe,c.openFace?0.016:0.024,8,24)),c.openFace?m("#5a3a22",0.6):y);if(Re.position.set(k+0.5,c.helmetY-0.12,0),Re.rotation.y=Math.PI/2,Re.scale.set(1,0.82,1),u.add(Re),!c.openFace){let W=M(0.05,0.09,0.2,k+0.5,c.helmetY-0.12,0,x,u,!1);W.rotation.z=0.1,M(0.055,0.03,0.1,k+0.52,c.helmetY-0.08,0,_,u,!1)}A([k+0.5,c.helmetY-0.12,0],[k+0.72,c.helmetY-0.24,0],0.028,C);for(let W of[-1,1]){let ae=new te(pc,c.openFace?m("#7a5a3a",0.75):_);ae.scale.set(0.055,0.075,0.055),ae.position.set(W*oe*0.92,0.03,-0.03),Re.add(ae)}if(c.halo){let W=[new H(-0.52,0.86,-0.3),new H(-0.28,1.02,-0.42),new H(0.22,1.06,-0.44),new H(0.62,1,-0.3),new H(0.78,0.92,0),new H(0.62,1,0.3),new H(0.22,1.06,0.44),new H(-0.28,1.02,0.42),new H(-0.52,0.86,0.3)],ae=new te(En("halo",()=>new pa(new ca(W),42,0.04,10)),x);ae.castShadow=!o,u.add(ae);for(let B of[-1,1])w("halo-fairing",[[-0.5,0.9],[-0.26,1.07],[0.24,1.11],[0.6,1.04],[0.58,0.98],[0.22,1.02],[-0.28,0.98],[-0.48,0.86]],0.03,f,B*0.452-0.015);let xe=M(0.3,0.3,0.05,0.86,0.78,0,f);xe.rotation.z=-0.62}for(let W of[-1,1]){let ae=c.openFace?0.42:0.6;if(A([k+0.62,c.helmetY-0.14,W*(c.bodyHalf-0.02)],[k+0.7,c.helmetY-0.04,W*ae],0.014,y),c.mirrors==="round"){let xe=O(0.055,k+0.7,c.helmetY-0.02,W*(ae+0.02),b,0.45,1,1);xe.castShadow=!1}else M(0.05,0.075,0.14,k+0.72,c.helmetY-0.02,W*(ae+0.02),f,u,!1),M(0.015,0.06,0.12,k+0.69,c.helmetY-0.02,W*(ae+0.02),b,u,!1)}if(c.fw!=="none"){let W=c.noseTip-0.18,ae=c.fwW/2,xe=c.fw==="small"||c.fw==="simple"?2:c.fw==="standard"?3:4;for(let B=0;B<xe;B++){let ne=c.fwW-B*0.14,P=M(0.5-B*0.07,0.03,ne,W-B*0.1,0.09+B*0.075,0,B===0?x:B===xe-1?_:E);P.rotation.z=-0.04+B*0.17}for(let B of[-1,1]){let ne=M(0.46,0.025,0.3,W,0.13,B*(ae-0.12),x,u,!1);ne.rotation.x=B*-0.38,w(`fw-ep-${l}`,[[W-0.34,0.05],[W+0.3,0.05],[W+0.3,0.28],[W-0.05,0.37],[W-0.34,0.29]],0.03,E,B*ae-0.015);for(let P=0;P<3;P++){let Ee=M(0.3,0.016,0.02,W-0.02,0.16+P*0.07,B*(ae+0.012),y,u,!1);Ee.rotation.z=0.22}if(xe>=3)M(0.26,0.022,0.32,W-0.12,0.36,B*(ae-0.18),x,u,!1).rotation.set(B*0.12,B*-0.2,0.3),M(0.2,0.02,0.16,W+0.05,0.3,B*(ae-0.05),_,u,!1).rotation.set(B*0.3,0,0.15);A([W,0.13,B*0.1],[c.noseTip-0.05,0.28,B*0.05],0.022,y)}}let le;if(c.rw==="none"||c.rw==="lip"){if(c.rw==="lip"){let W=M(0.22,0.025,c.rwW,c.tailX+0.08,c.rwY,0,f);W.rotation.z=0.3}le=new te(zn,y),le.scale.set(0.001,0.001,0.001),le.visible=!1,u.add(le)}else{let W=c.tailX+0.16;if(c.beam)for(let B=0;B<2;B++){let ne=M(0.28-B*0.05,0.032,c.rwW*0.92,W+0.02-B*0.07,0.56+B*0.11,0,x);ne.rotation.z=0.3+B*0.12}let ae=M(0.42,0.04,c.rwW,W,c.rwY-0.08,0,E);ae.rotation.z=0.34,le=new te(En(`drs-${c.rwW}`,()=>new ke(0.36,0.035,c.rwW)),E),le.position.set(W-0.16,c.rwY+0.04,0),le.rotation.z=0.42,le.castShadow=!o,u.add(le);let xe=new te(zn,_);if(xe.scale.set(0.02,0.055,c.rwW),xe.position.set(-0.18,0.03,0),le.add(xe),!c.drs){let B=new te(zn,y);B.scale.set(0.001,0.001,0.001),B.visible=!1,u.add(B),le=B}if(A([W+0.24,0.66,0],[W,c.rwY-0.08,0],0.045,y),c.drs)M(0.2,0.12,0.14,W-0.06,c.rwY-0.02,0,y,u,!1);for(let B of[-1,1]){w(`rw-ep-${l}`,[[W+0.3,c.rwY-0.46],[W-0.32,c.rwY-0.38],[W-0.32,c.rwY+0.16],[W+0.08,c.rwY+0.14],[W+0.3,c.rwY-0.12]],0.03,f,B*(c.rwW/2+0.005)-0.015);for(let P=0;P<3;P++){let Ee=M(0.38,0.018,0.02,W-0.1,c.rwY-0.28+P*0.09,B*(c.rwW/2+0.028),y,u,!1);Ee.rotation.z=0.25}let ne=M(0.5,0.06,0.015,W-0.02,c.rwY+0.08,B*(c.rwW/2+0.025),_,u,!1);if(ne.rotation.z=0.06,L(W-0.02,c.rwY-0.08,B*(c.rwW/2+0.034),0.28,B>0?0:Math.PI),c.rw==="high")A([c.rearX-0.55,0.55,B*0.18],[W-0.05,c.rwY-0.1,B*0.3],0.03,C)}}if(c.exhaust==="side")for(let W of[-1,1])A([1.5,0.5,W*0.3],[-0.6,0.44,W*0.36],0.045,b),A([-0.6,0.44,W*0.36],[-1.7,0.5,W*0.24],0.05,b);else if(c.exhaust==="trumpet")for(let W of[-1,1])A([-0.7,0.6,W*0.24],[-1.8,0.52,W*0.2],0.04,b);else{let W=new te(En("exhaust",()=>new on(0.055,0.068,0.24,12)),C);if(W.rotation.z=Math.PI/2,W.position.set(c.tailX+0.24,0.62,0),u.add(W),c.exhaust==="modern"||c.exhaust==="turbo")for(let ae of[-1,1]){let xe=new te(En("wastegate",()=>new on(0.026,0.03,0.18,8)),b);xe.rotation.z=Math.PI/2,xe.position.set(c.tailX+0.26,0.56,ae*0.11),u.add(xe)}if(c.exhaust==="rear"){let ae=W.clone();ae.position.z=0.14,W.position.z=-0.14,u.add(ae)}}let Ye=new _e({color:"#550000",emissive:new De("#ff0000"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o});if(c.floor!=="none")M(0.06,0.24,0.13,c.tailX+0.02,0.52,0,Ye,u,!1);else O(0.045,c.tailX+0.06,0.55,0,Ye,0.6,1,1);let Ae=`tyre-mat-${c.tyre}-${o}`,nt=pi.get(Ae);if(!nt)nt=new _e({map:C_(c.tyre),roughness:0.72,metalness:0.02,envMapIntensity:o?0.35:0.7,transparent:o,opacity:o?0.3:1,depthWrite:!o}),pi.set(Ae,nt);let bt=m("#8f96a3",0.3),be=[],Ne=[],ct=[],it=[],Ve=[[c.frontX,-1,!0],[c.frontX,1,!0],[c.rearX,-1,!1],[c.rearX,1,!1]];for(let[W,ae,xe]of Ve){let B=xe?c.tyreRF:c.tyreRR,ne=xe?c.tyreWF:c.tyreWR,P=ne/2,Ee=new Ft;Ee.position.set(W,B,ae*(c.halfW-P));let ue=new Ft;Ee.add(ue);let Te=En(`tyre-${B}-${ne}`,()=>{let ge=[new Pe(B*0.52,-P),new Pe(B*0.86,-P),new Pe(B*0.985,-P*0.82),new Pe(B,-P*0.45),new Pe(B,P*0.45),new Pe(B*0.985,P*0.82),new Pe(B*0.86,P),new Pe(B*0.52,P)];return new Xr(ge,40)}),fe=new te(Te,nt);fe.rotation.x=Math.PI/2,fe.castShadow=!o,ue.add(fe);let st=ae*(P+0.004);if(c.rim==="spoke"){let ge=new te(En(`rimring-${B}`,()=>new Kn(B*0.54,0.028,8,28)),b);ge.position.z=st,ue.add(ge);for(let de=0;de<12;de++){let qe=new te(zn,b);qe.scale.set(0.012,B*1.04,0.012),qe.position.z=st,qe.rotation.z=de/12*Math.PI*2,ue.add(qe)}let Me=new te(pc,b);Me.scale.set(0.07,0.07,0.05),Me.position.z=st,ue.add(Me)}else{let ge=new te(En(`rim-${B}-${ne}`,()=>new on(B*0.54,B*0.54,ne*0.92,28)),c.rim==="cover"?x:bt);if(ge.rotation.x=Math.PI/2,ue.add(ge),c.rim==="cover"){let de=new te(En(`coverring-${B}`,()=>new Kn(B*0.4,0.02,8,32)),_);de.position.z=st,ue.add(de);let qe=new te(zn,_);qe.scale.set(0.07,B*0.95,0.02),qe.position.z=st,ue.add(qe)}else for(let de=0;de<5;de++){let qe=new te(zn,c.rim==="steel"?bt:x);qe.scale.set(0.07,B*1.02,0.035),qe.position.z=st,qe.rotation.z=de/5*Math.PI*2,ue.add(qe)}let Me=new te(En("hubnut",()=>new on(0.062,0.062,0.06,6)),_);Me.rotation.x=Math.PI/2,Me.position.z=ae*(P+0.02),ue.add(Me)}if(c.tyre!=="tread"){let ge=new _e({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Me=new te(En(`ring-${B}`,()=>new Kn(B*0.8,0.018,8,40)),ge);Me.position.z=ae*(P+0.002),ue.add(Me),it.push(ge)}let Xe=new _e({color:"#1a0500",emissive:new De("#ff4400"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Be=new te(En("brakedisc",()=>new on(0.13,0.13,0.05,16)),Xe);if(Be.rotation.x=Math.PI/2,Be.position.z=ae*(P-0.05),Ee.add(Be),ct.push(Xe),c.fw!=="none"){let ge=M(xe?0.36:0.28,xe?0.36:0.3,0.14,W+0.05,B+0.02,ae*(c.halfW-ne-0.06),y);ge.rotation.z=-0.06,M(0.2,0.2,0.03,W+0.22,B+0.04,ae*(c.halfW-ne-0.06),x,u,!1)}if(u.add(Ee),Ne.push(ue),xe)be.push(Ee);let N=B,R=ae*(c.halfW-ne+0.04),Q=ae*(c.bodyHalf-0.06);if(c.openFace)A([W+0.3,N+0.12,Q],[W,N+0.14,R],0.024,C),A([W-0.3,N+0.12,Q],[W,N+0.14,R],0.024,C),A([W+0.32,N-0.14,Q],[W,N-0.12,R],0.024,C),A([W-0.32,N-0.14,Q],[W,N-0.12,R],0.024,C);else X([W+0.34,N+0.15,Q],[W+0.04,N+0.17,R]),X([W-0.34,N+0.15,Q],[W-0.04,N+0.17,R]),X([W+0.36,N-0.15,Q],[W+0.04,N-0.13,R],0.11,0.032),X([W-0.36,N-0.15,Q],[W-0.04,N-0.13,R],0.11,0.032),A([W+(xe?0.18:-0.2),N+0.42,ae*0.24],[W,N+0.18,R],0.02,C),A([W-0.3,N+0.02,Q],[W-0.06,N,R],0.018,C)}if(h!=="classic"){let W=c.style==="classic50"||c.style==="cigar60",ae=c.style==="wedge70"||c.style==="turbo80",xe=c.sidepod==="wide"?0.56:c.sidepod==="rad"?0.52:0.5,B=c.sidepod==="wide"?0.3:c.sidepod==="rad"?0.28:0.26,ne=W?0.3:xe+B-0.005,P=c.style==="cigar60"?1.15:W?1.7:2.25,Ee=c.style==="cigar60"?-0.32:W?0.05:-0.48,ue=W?0.36:0.3,Te=W?0.72:0.7,fe=c.style==="hybrid14"?1.5:W?1.1:ae?1.62:1.68,st=c.style==="classic50"?0.78:c.style==="cigar60"?0.71:ae?0.535:c.style==="hybrid14"?0.64:0.6,Xe=W?-0.06:ae?-0.24:-0.2,Be=W?1.7:ae?1.6:1.55,N=c.style!=="cigar60",R=W?-1.35:-1.38,Q=W?0.72:0.905,ge=W?0.18:0.14,Me=W?0.95:1.3,de=(et,Oe,Ue,ft,mt,wt,Y,Le=0,Se=0,we=0)=>{let Ze=M(et,Oe,Ue,ft,mt,wt,Y,u,!1);return Ze.rotation.set(Le,Se,we),Ze},qe=(et,Oe,Ue,ft,mt,wt=0,Y=0)=>de(et,0.024,Oe,fe+Ue,st+Ue*Xe+wt,ft,mt,0,Y,Xe),We=(et,Oe,Ue,ft,mt,wt=0,Y=0)=>{if(N)de(et,0.024,Oe,R+Ue,Q+Ue*ge+wt,ft,mt,0,Y,ge)},Ke=(et,Oe,Ue,ft,mt)=>{for(let wt of[-1,1])de(et,Oe,0.028,Ue,ft,wt*ne,mt)},xt=(et,Oe,Ue,ft=0)=>{for(let mt of[-1,1])w(`pat-${et}`,Oe,0.028+ft,Ue,mt*ne-0.014-ft/2)},He=Ee-P/2,tt=Ee+P/2;if(h==="twin"){let et=W?0.115:0.07,Oe=W?0.095:0.075;qe(Be,W?0.09:0.07,0,0,f,0.014),We(Me,W?0.09:0.07,0,0,f,0.014);for(let Ue of[-1,1])qe(Be*0.86,Oe,-0.06,Ue*et,_),We(Me,Oe,0,Ue*et,_);Ke(P,0.055,Ee,W?0.64:0.66,_),Ke(P,0.04,Ee,W?0.55:0.575,E)}else if(h==="diagonal"){let et=W?He:-1.325,Oe=W?tt:0.625;xt(`diag-main-${l}`,[[et,Te],[et+0.45,Te],[Oe-0.35,ue],[Oe-0.8,ue]],_),xt(`diag-wing-${l}`,[[Oe-0.55,Te],[Oe-0.36,Te],[Oe,ue+0.1],[Oe-0.19,ue+0.1]],E);let Ue=W?0.42:ae?0.44:0.16;qe(W||ae?0.26:0.22,Ue,0.34,0,_,0.02,0.52),qe(0.2,Ue*1.08,-0.08,0,E,0.02,0.52),We(0.24,W?0.34:0.36,0.05,0,_,0.02,0.52)}else if(h==="retro"){let et=(ue+Te)/2;Ke(P,0.11,Ee,Te-0.055,_),Ke(P,0.07,Ee,et+0.015,E),Ke(P,0.11,Ee,ue+0.085,_);let Oe=W?[0.4,0.44,0.48]:ae?[0.5,0.56,0.62]:[0.2,0.24,0.28];qe(0.16,Oe[0],0.44,0,_,0.012),qe(0.14,Oe[1],0.16,0,E,0.012),qe(0.16,Oe[2],-0.14,0,_,0.012),We(0.18,W?0.36:0.4,0.1,0,E,0.012),We(0.14,W?0.32:0.36,-0.16,0,_,0.012)}else if(h==="split"){Ke(P,W?0.32:0.3,Ee,W?0.46:0.42,E),Ke(P,0.055,Ee,W?0.655:0.6,_);let et=W?0.24:ae?0.3:0.11,Oe=W?0.12:ae?0.15:0.057;qe(Be*0.88,et,-0.04,-Oe,_,0.002),qe(Be*0.88,et,-0.04,Oe,E,0.002);let Ue=W?0.2:0.2;We(Me,Ue,0,-Ue/2,_,0.002),We(Me,Ue,0,Ue/2,E,0.002)}else if(h==="chevron"){let et=(ue+Te)/2,Oe=W?He:-1.3,Ue=W?tt:0.35;xt(`chev-main-${l}`,[[Oe,Te],[Ue,et],[Oe,ue],[Oe,ue+0.14],[Oe+0.75,et],[Oe,Te-0.14]],_),xt(`chev-wing-${l}`,[[Oe,Te-0.08],[Oe+0.95,et],[Oe,ue+0.08],[Oe,ue+0.16],[Oe+0.38,et],[Oe,Te-0.16]],E,0.004);let ft=W?0.66:ae?0.6:0.46,mt=W?0.14:0.09,wt=W?0.15:ae?0.14:0.075;for(let Y of[-1,1])if(de(ft,0.024,mt,fe+0.12,st+0.12*Xe+0.01,Y*wt,_,Y*0.3,Y*0.52,Xe),de(ft*0.8,0.024,mt*0.8,fe-0.34,st-0.34*Xe+0.01,Y*wt*0.9,E,Y*0.3,Y*0.52,Xe),N)de(ft*0.85,0.024,mt,R+0.05,Q+0.05*ge+0.01,Y*wt*0.95,_,Y*0.34,Y*0.52,ge)}}if(!o){let W=gc("blob",128,64,(ne)=>{let P=ne.createRadialGradient(64,32,4,64,32,62);P.addColorStop(0,"rgba(0,0,0,0.5)"),P.addColorStop(0.72,"rgba(0,0,0,0.28)"),P.addColorStop(1,"rgba(0,0,0,0)"),ne.fillStyle=P,ne.save(),ne.translate(64,32),ne.scale(1,0.5),ne.translate(-64,-32),ne.fillRect(0,-32,128,128),ne.restore()}),ae="blob-mat",xe=pi.get("blob-mat");if(!xe)xe=new vn({map:W,transparent:!0,depthWrite:!1}),pi.set("blob-mat",xe);let B=new te(Gd,xe);B.scale.set(c.noseTip-c.tailX+0.5,c.halfW*2+0.45,1),B.rotation.x=-Math.PI/2,B.position.set((c.noseTip+c.tailX)/2,0.012,0),B.renderOrder=1,u.add(B)}return{group:d,proc:u,glbWheels:[],glbSpin:0,colors:{body:t,stripe:i,wing:s,ghost:o},frontWheels:be,extraFront:be,extraSpin:Ne,allWheels:[],steering:Re,drsFlap:le,brakeGlow:ct,rainLight:Ye,compoundRings:it}}function en(t,i=1,s=256){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d");t(a,s);let l=new Vi(o);return l.wrapS=l.wrapT=Ys,l.repeat.set(i,i),l.anisotropy=8,l.colorSpace=In,l}function wi(t,i,s,o=0,a=0.08,l){let h=t.length,c=new Float32Array(h*2*3),d=new Float32Array(h*2*2),u=[],p=0;for(let f=0;f<h;f++){let _=t[f],E=t[(f+1)%h],S=t[(f-1+h)%h],y=E[0]-S[0],x=E[1]-S[1],C=Math.hypot(y,x)||1;y/=C,x/=C;let b=-x,D=y,M=_[0]+b*o,O=_[1]+D*o,A=s+(l?l[f]??0:0);c.set([M+b*i,A,O+D*i],f*6),c.set([M-b*i,A,O-D*i],f*6+3),d.set([p*a,1],f*4),d.set([p*a,0],f*4+2),p+=Math.hypot(E[0]-_[0],E[1]-_[1]);let X=(f+1)%h;u.push(f*2,X*2,f*2+1,f*2+1,X*2,X*2+1)}let m=new Yt;return m.setAttribute("position",new Kt(c,3)),m.setAttribute("uv",new Kt(d,2)),m.setIndex(u),m.computeVertexNormals(),m}function Ki(t,i,s,o,a){let l=document.createElement("canvas");l.width=512,l.height=Math.max(64,Math.min(256,Math.round(512*a/o)));let h=l.getContext("2d");h.fillStyle=i,h.fillRect(0,0,l.width,l.height),h.strokeStyle=s,h.lineWidth=Math.max(4,l.height*0.045),h.strokeRect(h.lineWidth,h.lineWidth,l.width-h.lineWidth*2,l.height-h.lineWidth*2),h.fillStyle=s,h.textAlign="center",h.textBaseline="middle";let c=l.height*0.54;h.font=`bold ${c}px sans-serif`;while(h.measureText(t).width>l.width*0.88&&c>12)c*=0.9,h.font=`bold ${c}px sans-serif`;h.fillText(t,l.width/2,l.height/2+c*0.04);let d=new Vi(l);return d.colorSpace=In,d.anisotropy=8,new te(new rn(o,a),new _e({map:d,roughness:0.55}))}function I_(t,i,s){let o=t.length,a=new Float32Array(o*4*3),l=new Float32Array(o*4*2),h=[],c=0;for(let u=0;u<o;u++){let p=t[u],m=t[(u+1)%o],f=t[(u-1+o)%o],_=m[0]-f[0],E=m[1]-f[1],S=Math.hypot(_,E)||1;_/=S,E/=S;let y=-E,x=_,C=i[u]??0,b=s+Math.min(26,C*1.1);a.set([p[0]+y*s,C-0.04,p[1]+x*s],u*12),a.set([p[0]+y*b,-0.12,p[1]+x*b],u*12+3),a.set([p[0]-y*s,C-0.04,p[1]-x*s],u*12+6),a.set([p[0]-y*b,-0.12,p[1]-x*b],u*12+9);let D=c*0.045;l.set([D,1,D,0,D,1,D,0],u*8),c+=Math.hypot(m[0]-p[0],m[1]-p[1]);let M=(u+1)%o;h.push(u*4,M*4,u*4+1,u*4+1,M*4,M*4+1),h.push(u*4+2,u*4+3,M*4+2,u*4+3,M*4+3,M*4+2)}let d=new Yt;return d.setAttribute("position",new Kt(a,3)),d.setAttribute("uv",new Kt(l,2)),d.setIndex(h),d.computeVertexNormals(),d}function L_(t,i,s,o,a){let l=t.length,h=[],c=[],d=[],u=0,p=(f)=>{let _=(f%l+l)%l,E=t[_],S=t[(_+1)%l],y=t[(_-1+l)%l],x=S[0]-y[0],C=S[1]-y[1],b=Math.hypot(x,C)||1;return x/=b,C/=b,[E[0]-C*s,i[_]??0,E[1]+x*s]};for(let f=0;f<l;f++){let[_,E,S]=p(f);h.push(_,E-0.05,S,_,E+o,S),c.push(u*0.14,0,u*0.14,1);let y=t[f],x=t[(f+1)%l];u+=Math.hypot(x[0]-y[0],x[1]-y[1]);let C=(f+1)%l,b=f<l*0.055||f>l*0.945;if(a&&b)continue;d.push(f*2,C*2,f*2+1,f*2+1,C*2,C*2+1)}let m=new Yt;return m.setAttribute("position",new At(h,3)),m.setAttribute("uv",new At(c,2)),m.setIndex(d),m.computeVertexNormals(),m}var F_=["#2fbf71","#ffd12e","#e10600"];function Vd(t,i,s,o,a,l){let h=t.length,c=new Float32Array(h*2*3),d=new Float32Array(h*2*3),u=[],p=new De;for(let f=0;f<h;f++){let _=t[f],E=t[(f+1)%h],S=t[(f-1+h)%h],y=E[0]-S[0],x=E[1]-S[1],C=Math.hypot(y,x)||1;y/=C,x/=C;let b=-x,D=y,M=i[f]??0,O=_[0]+b*M,A=_[1]+D*M,X=(o[f]??0)+0.1,w=s[f]??0,L=l&&w===0?0:a;c.set([O+b*L,X,A+D*L],f*6),c.set([O-b*L,X,A-D*L],f*6+3),p.set(F_[w]??"#2fbf71"),d.set([p.r,p.g,p.b],f*6),d.set([p.r,p.g,p.b],f*6+3);let k=(f+1)%h;u.push(f*2,k*2,f*2+1,f*2+1,k*2,k*2+1)}let m=new Yt;return m.setAttribute("position",new Kt(c,3)),m.setAttribute("color",new Kt(d,3)),m.setIndex(u),m}var Xd=new Rn,Yd=new Rn,qd=new Rn,D_=new H(0,1,0),O_=new H(0,0,1),N_=new H(1,0,0);function xa(t,i,s,o){Xd.setFromAxisAngle(D_,-i),Yd.setFromAxisAngle(O_,s),qd.setFromAxisAngle(N_,o),t.quaternion.copy(Xd).multiply(Yd).multiply(qd)}var U_={day:{bg:"#9fc3e2",fog:[420,2100],hemi:1.28,sun:2.35,sunColor:"#fff2dd",exposure:1.03},sunset:{bg:"#3a2b3d",fog:[300,1550],hemi:0.58,sun:1.65,sunColor:"#ff9a4d",exposure:1.06},night:{bg:"#070a12",fog:[240,1250],hemi:0.32,sun:0.4,sunColor:"#bcd2ff",exposure:1.1}},jt={id:"generic",grassBase:"#3a5c31",grassSpeck:["#446a39","#33552d","#4d753f","#3a6034","#557f45","#2e4f2a"],grassBlade:["rgba(96,140,74,0.5)","rgba(38,66,34,0.55)"],grassWorn:"rgba(122,110,72,0.10)",ground:{dark:[0.74,0.86,0.7],light:[1.06,1.04,0.9],dry:[1.14,1.02,0.72],hill:[0.58,0.76,0.72],meadow:[1.1,1.08,0.78],rock:[0.82,0.8,0.76],dip:[0.66,0.8,0.66],apron:[0.94,1,0.88]},moundAmp:6.5,hillAmp:1,hillStart:0.8,treeDensity:1,pineShare:0.46,oakShare:0.34,treeH:1,treeOff:[30,130],canopy:["#3c6b38","#2f5c33","#4a7a3c","#5d8438","#35663a","#6b8a3c"],glbTint:["#ffffff","#e8f2e2","#d4e6cc","#cfe0c2","#e2ecc8","#f4ecd8","#e8d8b0"],leafDark:"#2f6636",leafGreen:"#478a3e",bushMul:1,rockMul:1,hedge:!0,hedgeCols:["#2e5c30","#356636","#2a522c","#3d7038"],tuftMul:1,tuftTint:["#ffffff","#d8ecc8","#b8d8a0","#e8e0b8","#c8e8c0","#f0e6c8"],patchCols:["#2c4f2a","#5d7a38","#7a7a48","#3a6034","#8a7a52","#6b8a3c","#97855f"],stripCols:["#2c4f2a","#7a9a52","#5d7a38","#a8a468"],skylineMul:1,skylineR:[0.92,1.3],skylineH:[16,58],skylinePalette:["#ffffff","#d8dee8","#c4cddc","#e6ddce","#bcc8d8","#d0d4da"],skylineMinDist:150,skylineGlow:1,hillTreeMul:1,hillTreeCols:["#2c5231","#355e36","#274a30","#3f6b3a"],nearBuildings:null,water:null,landmark:"none",palms:0,cactus:!1,floodCount:28,floodH:15,floodGlow:1,skyTop:"#4f86bd",skyHorizon:"#d7e5f0",fogDay:"#9fc3e2",hemiGround:"#3d4f36",kerb:"#c8102e",runoffTint:"#ffffff",paintedTint:"#ffffff",skirtTint:"#b9c4ae",hoardPalette:["#ffffff","#e8b4b0","#a9c6e8","#f2d492","#a8d8c8","#d8d5cc","#f0c8a0","#b8c4e0"]},Ma={grassBase:"#c2a878",grassSpeck:["#cdb287","#b39a68","#d8c096","#a98f5e","#e2cca4","#9c8455"],grassBlade:["rgba(150,128,84,0.45)","rgba(120,100,62,0.5)"],grassWorn:"rgba(160,138,96,0.16)",ground:{dark:[0.92,0.88,0.78],light:[1.08,1.04,0.92],dry:[1.14,1.06,0.86],hill:[0.98,0.9,0.74],meadow:[1.06,1,0.84],rock:[0.9,0.84,0.74],dip:[0.88,0.84,0.72],apron:[1.02,0.98,0.88]},canopy:["#6b7a42","#5d6e3a","#7a8448","#66743e"],glbTint:["#e8e0c0","#dcd2ac","#efe6c8","#d4c69c"],leafDark:"#55663a",leafGreen:"#6d7f44",hedge:!1,tuftTint:["#e8dcb4","#dcc898","#f0e4c0","#cdb884"],patchCols:["#b39a68","#cdb287","#a98f5e","#d8c096","#9c8455"],stripCols:["#bfa678","#d3ba8a","#a98f5e","#e0c89c"],skirtTint:"#d8c8a4",runoffTint:"#e8d8b0",paintedTint:"#d8e2d8"},Qs={grassBase:"#46543e",grassSpeck:["#50604a","#3e4c38","#5a6a50","#46543e","#64745a","#384434"],grassBlade:["rgba(110,128,96,0.45)","rgba(52,64,48,0.5)"],grassWorn:"rgba(110,104,88,0.14)",ground:{dark:[0.8,0.86,0.78],light:[1.02,1.02,0.94],dry:[1.08,1.02,0.86],hill:[0.72,0.8,0.78],meadow:[1.04,1.04,0.9],rock:[0.86,0.86,0.84],dip:[0.74,0.82,0.76],apron:[0.96,1,0.92]},skirtTint:"#a8b09c",paintedTint:"#cfd8dc"},Jr={grassBase:"#2f5c2e",grassSpeck:["#3a6e36","#28502a","#47803e","#326233","#528c44","#234826"],grassBlade:["rgba(84,140,70,0.55)","rgba(30,62,32,0.55)"],canopy:["#2e6634","#245c2e","#3a7a3c","#2f6e3a","#478544","#356e34"],leafDark:"#265c30",leafGreen:"#3c7f3a"},H_={generic:{...jt},"generic-dry":{...jt,id:"generic-dry",grassBase:"#5c6636",grassSpeck:["#6b753e","#4e5a30","#7a8448","#5c6636","#8a9252","#46522c"],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],treeDensity:0.75,moundAmp:8,skyTop:"#5a8fc0",skyHorizon:"#e2e2cc",fogDay:"#b4c8d4",hemiGround:"#4c4f34",skirtTint:"#c0c09c"},"generic-lush":{...jt,...Jr,id:"generic-lush",treeDensity:1.25,pineShare:0.3,oakShare:0.45,moundAmp:8,fogDay:"#a8c4c8",skyHorizon:"#dcead8"},harbour:{...jt,...Qs,id:"harbour",moundAmp:3,hillAmp:0.55,hillStart:0.95,treeDensity:0.32,pineShare:0.2,oakShare:0.5,treeH:0.8,treeOff:[24,70],bushMul:0.4,rockMul:0.3,hedge:!1,tuftMul:0.25,skylineMul:1.5,skylineR:[0.6,0.95],skylineH:[22,62],skylineMinDist:80,skylinePalette:["#f2e4cc","#e8d4b4","#f6ecd8","#e0c8a8","#efe0c4","#dcc4a0"],hillTreeMul:0.35,nearBuildings:{stepM:26,h:[17,40],palette:["#f4e8d0","#ecd8b8","#f8f0dc","#e4cba6","#f0dec0","#e8d0ac"]},water:{color:"#1d6f8a",boats:30},palms:26,floodCount:20,floodH:13,skyTop:"#3f83c4",skyHorizon:"#d8ecf2",fogDay:"#a8cadd",hemiGround:"#44503e",hoardPalette:["#ffffff","#f2d492","#a9c6e8","#e8b4b0","#d8d5cc","#f0c8a0"]},"marina-city":{...jt,...Qs,id:"marina-city",moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.45,pineShare:0.1,oakShare:0.55,treeOff:[24,80],bushMul:0.6,rockMul:0.2,hedge:!0,tuftMul:0.4,skylineMul:1.7,skylineR:[0.55,0.95],skylineH:[38,105],skylineMinDist:85,skylinePalette:["#dfe8f2","#c8d6e6","#eef2f6","#b8cadd","#d4e0ee"],skylineGlow:1.9,hillTreeMul:0.15,nearBuildings:{stepM:30,h:[34,86],palette:["#e2eaf2","#ccd9e8","#f0f3f6","#bccfe2","#d8e4f0"]},water:{color:"#175d78",boats:16},palms:34,floodCount:40,floodH:17,floodGlow:1.7,skyTop:"#4a84bc",skyHorizon:"#d4e6ee",fogDay:"#a4c2d4",hemiGround:"#3c4a42",kerb:"#1d7a8c"},"neon-street":{...jt,...Ma,id:"neon-street",moundAmp:3,hillAmp:0.5,hillStart:1,treeDensity:0.22,pineShare:0.15,oakShare:0.4,treeOff:[24,70],bushMul:0.35,rockMul:0.4,tuftMul:0.2,skylineMul:1.6,skylineR:[0.55,0.95],skylineH:[34,95],skylineMinDist:85,skylinePalette:["#e8d8e2","#d4c4dc","#f2e4d4","#c4d2e4","#e6d4c2"],skylineGlow:2.1,hillTreeMul:0.1,nearBuildings:{stepM:30,h:[28,74],palette:["#ecdce4","#d8cce0","#f4e8d8","#ccd8ea","#e8d8c4"]},palms:30,floodCount:40,floodH:17,floodGlow:1.8,skyTop:"#5a8cc0",skyHorizon:"#ecdcc4",fogDay:"#c0c4c8",hemiGround:"#50483a"},street:{...jt,...Qs,id:"street",moundAmp:3.5,hillAmp:0.55,hillStart:0.95,treeDensity:0.4,pineShare:0.25,oakShare:0.45,treeOff:[24,80],bushMul:0.5,rockMul:0.3,tuftMul:0.35,skylineMul:1.45,skylineR:[0.6,1],skylineH:[26,72],skylineMinDist:85,skylineGlow:1.4,hillTreeMul:0.25,nearBuildings:{stepM:28,h:[22,58],palette:["#e8e2d4","#d8d4c8","#f0ead8","#ccd4dc","#e2d8c2"]},floodCount:34,floodH:16,floodGlow:1.3,fogDay:"#aebfcc",hemiGround:"#424c40"},"forest-hills":{...jt,...Jr,id:"forest-hills",moundAmp:11,hillAmp:1.7,hillStart:0.68,treeDensity:1.55,pineShare:0.72,oakShare:0.16,treeH:1.22,treeOff:[26,150],bushMul:1.2,rockMul:1.3,tuftMul:1.1,skylineMul:0.22,skylineR:[1.15,1.5],skylineH:[12,30],skylineMinDist:220,hillTreeMul:1.7,hillTreeCols:["#22482a","#2c5231","#1e4028","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7cae",skyHorizon:"#cfded2",fogDay:"#9cb8b0",hemiGround:"#2e4630",skirtTint:"#9cb294"},airfield:{...jt,id:"airfield",grassBase:"#4a6638",grassSpeck:["#567442","#3f5a32","#62804a","#4a6638","#6e8c52","#38502c"],moundAmp:1.6,hillAmp:0.22,hillStart:1.15,treeDensity:0.42,pineShare:0.3,oakShare:0.45,treeH:0.85,treeOff:[40,150],bushMul:0.6,rockMul:0.3,hedge:!0,tuftMul:0.8,skylineMul:0.3,skylineR:[1.15,1.5],skylineH:[10,26],skylineMinDist:240,hillTreeMul:0.25,landmark:"hangars",floodCount:22,floodH:14,skyTop:"#5589ba",skyHorizon:"#dde6ea",fogDay:"#aec6d4",hemiGround:"#42523a"},ferris:{...jt,id:"ferris",moundAmp:7,hillAmp:0.9,hillStart:0.85,treeDensity:0.95,pineShare:0.35,oakShare:0.4,treeOff:[28,130],skylineMul:0.55,skylineR:[0.95,1.3],skylineH:[14,38],skylineMinDist:170,hillTreeMul:0.9,landmark:"ferris",skyTop:"#4c88c2",skyHorizon:"#dceaee",fogDay:"#a6c4d8"},park:{...jt,...Jr,id:"park",moundAmp:5,hillAmp:0.7,hillStart:0.9,treeDensity:1.35,pineShare:0.18,oakShare:0.62,treeH:1.38,treeOff:[26,140],bushMul:1.1,rockMul:0.5,tuftMul:1.1,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[14,36],skylineMinDist:200,hillTreeMul:1.1,landmark:"banking",skyTop:"#4c86ba",skyHorizon:"#d8e8da",fogDay:"#a2c0b2",hemiGround:"#33492f"},desert:{...jt,...Ma,id:"desert",moundAmp:4.5,hillAmp:0.65,hillStart:0.95,treeDensity:0.14,pineShare:0.1,oakShare:0.3,treeH:0.75,treeOff:[34,140],bushMul:0.35,rockMul:1.6,tuftMul:0.18,skylineMul:0.5,skylineR:[0.95,1.35],skylineH:[14,44],skylineMinDist:190,skylinePalette:["#efe2c8","#e2d2ae","#f6ecd6","#d8c49c"],skylineGlow:1.5,hillTreeMul:0.06,palms:42,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#5d94c6",skyHorizon:"#f0e2c2",fogDay:"#c8c2ac",hemiGround:"#6a5c40",kerb:"#1d8a8c",hoardPalette:["#ffffff","#f2d492","#a8d8c8","#e8b4b0","#d8d5cc","#f0c8a0"]},"desert-marina":{...jt,...Ma,id:"desert-marina",moundAmp:3,hillAmp:0.45,hillStart:1,treeDensity:0.2,pineShare:0.1,oakShare:0.35,treeH:0.8,treeOff:[28,110],bushMul:0.5,rockMul:0.8,tuftMul:0.25,skylineMul:1,skylineR:[0.7,1.1],skylineH:[24,66],skylineMinDist:120,skylinePalette:["#f0e6d2","#dfe6ea","#f6efe0","#ccd8de"],skylineGlow:1.7,hillTreeMul:0.08,nearBuildings:{stepM:42,h:[16,42],palette:["#f2ead8","#e2e8ea","#f8f2e2","#d2dee2"]},water:{color:"#1a6f8c",boats:18},palms:48,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#548fc4",skyHorizon:"#eee4c6",fogDay:"#bcc4b2",hemiGround:"#5f5a42",kerb:"#1d8a8c"},corniche:{...jt,...Ma,...Qs,id:"corniche",grassBase:"#8a8a72",grassSpeck:["#97977e","#7a7a64","#a4a48c","#8a8a72","#b0ae96","#6e6e5a"],moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.25,pineShare:0.1,oakShare:0.4,treeOff:[26,90],bushMul:0.4,rockMul:0.4,hedge:!1,tuftMul:0.2,skylineMul:1.35,skylineR:[0.6,1],skylineH:[30,84],skylineMinDist:90,skylineGlow:1.8,hillTreeMul:0.08,nearBuildings:{stepM:34,h:[24,64],palette:["#f0e8d8","#e0dccc","#f6f0e0","#d4dde2"]},water:{color:"#1a7290",boats:12},palms:40,floodCount:42,floodH:18,floodGlow:1.8,skyTop:"#548fc2",skyHorizon:"#ece0c4",fogDay:"#b8c2ba",hemiGround:"#55584a"},dunes:{...jt,id:"dunes",grassBase:"#7a7f52",grassSpeck:["#8a8f5e","#6b7046","#9a9c6c","#7a7f52","#aab078","#5e633e"],grassBlade:["rgba(150,152,104,0.5)","rgba(96,100,64,0.5)"],grassWorn:"rgba(196,178,132,0.22)",ground:{dark:[0.94,0.96,0.8],light:[1.1,1.08,0.9],dry:[1.16,1.1,0.84],hill:[1.04,1.02,0.84],meadow:[1.1,1.08,0.86],rock:[0.98,0.94,0.82],dip:[0.9,0.94,0.8],apron:[1,1.02,0.9]},moundAmp:5.5,hillAmp:0.4,hillStart:1.05,treeDensity:0.38,pineShare:0.62,oakShare:0.15,treeH:0.8,treeOff:[30,120],canopy:["#4a6638","#3e5c32","#567242","#446038"],bushMul:0.7,rockMul:0.3,hedge:!1,tuftMul:0.7,tuftTint:["#e6e0b8","#d8dcae","#f0eac4","#cdd2a0"],patchCols:["#c9b586","#b7a26e","#d8c69a","#8a8f5e","#a89a6c"],stripCols:["#c9b586","#9a9c6c","#d8c69a","#7a7f52"],skylineMul:0.55,skylineR:[0.85,1.2],skylineH:[14,38],skylineMinDist:140,hillTreeMul:0.3,landmark:"dunes",nearBuildings:{stepM:52,h:[10,24],palette:["#f0e6d2","#e4d8c0","#f6efe0","#dccbb0"]},water:{color:"#2a6f8e",boats:8},floodCount:24,floodH:15,skyTop:"#4f88ba",skyHorizon:"#e2e8e2",fogDay:"#b2c4c2",hemiGround:"#565a42",skirtTint:"#c4c09a",runoffTint:"#e4d4a8"},cactus:{...jt,id:"cactus",grassBase:"#6b6e3e",grassSpeck:["#7a7d48","#5c6034","#8a8c54","#6b6e3e","#989a60","#4e5230"],grassBlade:["rgba(150,150,96,0.45)","rgba(84,86,52,0.5)"],grassWorn:"rgba(170,146,100,0.18)",moundAmp:8,hillAmp:0.85,hillStart:0.85,treeDensity:0.45,pineShare:0.2,oakShare:0.55,treeH:0.85,treeOff:[32,140],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],glbTint:["#e4e4c2","#d8dcb2","#ececc8","#ccd2a2"],bushMul:0.7,rockMul:1.5,hedge:!1,tuftMul:0.45,patchCols:["#8a7a52","#a3916b","#6b6e3e","#97855f","#7a7a48"],skylineMul:0.6,skylineR:[0.95,1.3],skylineH:[16,48],skylineMinDist:180,hillTreeMul:0.4,cactus:!0,skyTop:"#5790c2",skyHorizon:"#ece2c4",fogDay:"#b8c4b4",hemiGround:"#54543a",skirtTint:"#bcbc94",runoffTint:"#e0d0a4",paintedTint:"#d8e0ce"},"warm-city":{...jt,...Qs,id:"warm-city",moundAmp:4,hillAmp:0.6,hillStart:0.95,treeDensity:0.65,pineShare:0.25,oakShare:0.5,treeOff:[26,100],bushMul:0.7,rockMul:0.4,tuftMul:0.5,skylineMul:1.3,skylineR:[0.62,1],skylineH:[24,68],skylineMinDist:95,skylinePalette:["#f2dfc2","#e6cba4","#f6ead2","#dcb98e","#ecd8b8"],skylineGlow:1.35,hillTreeMul:0.3,nearBuildings:{stepM:32,h:[15,40],palette:["#f4e2c4","#eaccA2","#f8eed6","#e0bc8c","#eed6ae"]},palms:18,floodCount:32,floodH:16,floodGlow:1.25,skyTop:"#4f8abe",skyHorizon:"#f0e2c8",fogDay:"#b4c2bc",hemiGround:"#4c4c3c",hoardPalette:["#ffffff","#f2c492","#e8a8a0","#a8d8c8","#f2d492","#d8d5cc"]},tropical:{...jt,...Jr,id:"tropical",moundAmp:9,hillAmp:1.15,hillStart:0.78,treeDensity:1.45,pineShare:0.14,oakShare:0.6,treeH:1.18,treeOff:[26,145],bushMul:1.3,rockMul:0.7,tuftMul:1.15,skylineMul:0.85,skylineR:[0.8,1.2],skylineH:[20,58],skylineMinDist:140,hillTreeMul:1.4,palms:30,skyTop:"#4382bc",skyHorizon:"#d4eadc",fogDay:"#9ec2bc",hemiGround:"#2e4a32"},lakeside:{...jt,id:"lakeside",moundAmp:4.5,hillAmp:0.6,hillStart:0.95,treeDensity:0.95,pineShare:0.28,oakShare:0.5,treeOff:[26,120],bushMul:0.9,rockMul:0.4,skylineMul:1.35,skylineR:[0.62,1],skylineH:[28,80],skylineMinDist:95,skylineGlow:1.45,hillTreeMul:0.45,water:{color:"#226f8c",boats:14},floodCount:30,floodH:16,floodGlow:1.2,skyTop:"#4a86bc",skyHorizon:"#d8eaf0",fogDay:"#a6c2d2",hemiGround:"#3a4c3c"},miami:{...jt,...Qs,id:"miami",moundAmp:2.5,hillAmp:0.35,hillStart:1.05,treeDensity:0.4,pineShare:0.08,oakShare:0.5,treeOff:[26,90],bushMul:0.6,rockMul:0.2,tuftMul:0.4,skylineMul:1.5,skylineR:[0.58,0.98],skylineH:[34,92],skylineMinDist:90,skylinePalette:["#f2e8e2","#e2d8dc","#f8f0e8","#d2dde2","#ecdcd2"],skylineGlow:1.7,hillTreeMul:0.12,nearBuildings:{stepM:38,h:[22,62],palette:["#f4eae2","#e6d8da","#faf2e8","#d6e0e4"]},water:{color:"#1e7a96",boats:18},palms:52,floodCount:36,floodH:17,floodGlow:1.5,skyTop:"#4486c2",skyHorizon:"#e2ecdc",fogDay:"#aec6c6",hemiGround:"#44503e",kerb:"#1d9a9c"},mountain:{...jt,...Jr,id:"mountain",moundAmp:10,hillAmp:1.9,hillStart:0.62,treeDensity:1.2,pineShare:0.6,oakShare:0.25,treeH:1.15,treeOff:[28,145],bushMul:1,rockMul:1.7,tuftMul:1,skylineMul:0.18,skylineR:[1.2,1.55],skylineH:[10,28],skylineMinDist:240,hillTreeMul:1.8,hillTreeCols:["#264a2e","#2c5231","#214228","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7fb2",skyHorizon:"#d2e0e4",fogDay:"#9eb6c0",hemiGround:"#304636"},coastal:{...jt,id:"coastal",moundAmp:5,hillAmp:0.75,hillStart:0.9,treeDensity:0.8,pineShare:0.4,oakShare:0.4,treeOff:[28,125],skylineMul:0.8,skylineR:[0.8,1.2],skylineH:[18,52],skylineMinDist:140,hillTreeMul:0.7,water:{color:"#24708e",boats:10},palms:14,skyTop:"#4c88bc",skyHorizon:"#dcebf0",fogDay:"#a8c4d0"},"dry-hills":{...jt,id:"dry-hills",grassBase:"#5f6a38",grassSpeck:["#6e7a42","#525e30","#7d8a4c","#5f6a38","#8c9860","#46522a"],moundAmp:9,hillAmp:1.25,hillStart:0.75,treeDensity:0.7,pineShare:0.45,oakShare:0.3,treeOff:[30,140],canopy:["#556e36","#48622e","#637c3e","#708648"],bushMul:0.9,rockMul:1.4,hedge:!1,tuftMul:0.7,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[12,34],skylineMinDist:200,hillTreeMul:0.8,skyTop:"#548cba",skyHorizon:"#e6e4c8",fogDay:"#b2c0b2",hemiGround:"#484e34",skirtTint:"#b4ba92"}};function B_(t,i){let s=`${i??""} ${t}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),o=(...l)=>l.some((h)=>s.includes(h)),a;if(o("mc-1929","monaco"))a="harbour";else if(o("sg-2008","marina bay","singapore"))a="marina-city";else if(o("us-2023","las vegas","vegas"))a="neon-street";else if(o("be-1925","spa","francorchamps","de-1927","nurburgring","de-1932","hockenheim","us-1956","watkins"))a="forest-hills";else if(o("gb-1948","silverstone"))a="airfield";else if(o("jp-1962","suzuka"))a="ferris";else if(o("it-1922","monza"))a="park";else if(o("ae-2009","yas marina","abu dhabi"))a="desert-marina";else if(o("sa-2021","jeddah","corniche"))a="corniche";else if(o("bh-2002","bahrain","qa-2004","losail","qatar"))a="desert";else if(o("nl-1948","zandvoort"))a="dunes";else if(o("us-2012","americas","austin"))a="cactus";else if(o("mx-1962","rodriguez","mexico"))a="warm-city";else if(o("br-1940","interlagos","carlos pace","my-1999","sepang","br-1977","jacarepagua","nelson piquet"))a="tropical";else if(o("us-2022","miami"))a="miami";else if(o("au-1953","albert park","ca-1978","villeneuve","montreal","cn-2004","shanghai"))a="lakeside";else if(o("az-2016","baku","es-2026","madring","madrid"))a="street";else if(o("at-1969","red bull ring","it-1914","mugello","pt-2008","algarve","portimao","za-1961","kyalami"))a="mountain";else if(o("pt-1972","estoril","ru-2014","sochi","tr-2005","istanbul"))a="coastal";else if(o("hu-1986","hungaroring","fr-1969","paul ricard","es-1991","catalunya","barcelona"))a="dry-hills";else if(o("it-1953","imola","enzo e dino"))a="park";else if(o("us-1909","indianapolis"))a="airfield";else if(o("ar-1952","galvez"))a="warm-city";else{let l=0;for(let h=0;h<s.length;h++)l=l*31+s.charCodeAt(h)>>>0;a=["generic","generic-dry","generic-lush"][l%3]}return H_[a]}function Mx(t){let{geom:i,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,h=r(null),c=r(t);return c.current=t,n(()=>{let d=h.current;if(!d)return;let u=c.current.quality??"auto",p=u==="low"?1:u==="medium"?1.35:u==="high"?2:1.75,m=new Bl({antialias:u!=="low",powerPreference:"high-performance"});m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),m.shadowMap.enabled=u!=="low",m.shadowMap.type=Qh,m.toneMapping=tu,m.outputColorSpace=In,d.appendChild(m.domElement),m.domElement.style.display="block",m.domElement.style.width="100%",m.domElement.style.height="100%",m.domElement.style.touchAction="none";let f=new Gr,_=new Dr(m);f.environment=_.fromScene(new fc,0.04).texture,f.environmentIntensity=0.5;let E=new hn(54,1.6,0.18,4200),S=new ec(14674175,2764582,1.15);f.add(S);let y=new Js(16773853,2.2);y.castShadow=u!=="low",y.shadow.mapSize.set(u==="medium"?1024:2048,u==="medium"?1024:2048),y.shadow.radius=2.5,y.shadow.bias=-0.0004,y.shadow.normalBias=0.045,y.shadow.camera.left=-105,y.shadow.camera.right=105,y.shadow.camera.top=105,y.shadow.camera.bottom=-105,y.shadow.camera.far=420,f.add(y),f.add(y.target);let x=new Js(13623540,0.3);x.position.set(-140,170,-110),f.add(x);let C=new ys(13624575,0,260,1.4);f.add(C);let b=B_(i.name,i.outlineId),D=1234567;for(let g=0;g<i.name.length;g++)D=(D*31+i.name.charCodeAt(g))%2147483648;let M=()=>(D=(D*1103515245+12345)%2147483648,D/2147483648),O=i.pts,A=O.length,X=(g)=>{let v=O[(g%A+A)%A],T=O[((g+4)%A+A)%A];return Math.atan2(T[1]-v[1],T[0]-v[0])},w=(g,v)=>{let T=(g%A+A)%A,F=O[T],G=X(T);return[F[0]-Math.sin(G)*v,F[1]+Math.cos(G)*v]},L=Math.max(1,...i.elevation??[0]),k=Math.max(0.16,Math.min(0.62,16/L)),ie=O.map((g,v)=>(i.elevation?.[v]??0)*k),ce=(g)=>ie[(g%A+A)%A]??0,pe=(g)=>{let v=(g%1+1)%1*A,T=Math.floor(v)%A,F=(T+1)%A,G=v-Math.floor(v);return(ie[T]??0)*(1-G)+(ie[F]??0)*G},ve=(g)=>{let v=Math.floor((g%1+1)%1*A)%A;return i.grade?.[v]??0},oe=(g,v)=>{let T=ce(g);if(T<=0.05||v<=12.5)return T;let F=12.5+Math.min(26,T*1.1);if(v>=F)return 0;return T*(1-(v-12.5)/(F-12.5))},Re=(g,v)=>{let T=0,F=1/0;for(let G=0;G<A;G+=3){let U=O[G],V=(U[0]-g)**2+(U[1]-v)**2;if(V<F)F=V,T=G}return ie[T]??0},le=25,Ye=new Map;for(let g of O){let v=`${Math.floor(g[0]/le)},${Math.floor(g[1]/le)}`,T=Ye.get(v)??[];T.push(g),Ye.set(v,T)}let Ae=(g,v,T)=>{let F=T,G=Math.ceil(T/le),U=Math.floor(g/le),V=Math.floor(v/le);for(let q=U-G;q<=U+G;q++)for(let J=V-G;J<=V+G;J++)for(let he of Ye.get(`${q},${J}`)??[]){let ye=Math.hypot(he[0]-g,he[1]-v);if(ye<F)F=ye}return F},nt=(g,v,T,F,G,U)=>{let V=X(g),[q,J]=w(g,v),he=Math.cos(V),ye=Math.sin(V),Ce=-Math.sin(V),z=Math.cos(V),K=v>=0?1:-1;for(let ee=-T;ee<=T+0.01;ee+=4)for(let me of[F,(F+G)/2,G]){let Fe=q+he*ee+Ce*K*me,Ge=J+ye*ee+z*K*me;if(Ae(Fe,Ge,U)<U)return!1}return!0},bt=en((g,v)=>{g.fillStyle=b.grassBase,g.fillRect(0,0,v,v);for(let T=0;T<4;T++)g.fillStyle=T%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",g.fillRect(T*v/4,0,v/4,v);for(let T=0;T<22000;T++)g.fillStyle=b.grassSpeck[T%b.grassSpeck.length],g.fillRect(M()*v,M()*v,2,3);g.lineWidth=1;for(let T=0;T<2600;T++){g.strokeStyle=b.grassBlade[T%2];let F=M()*v,G=M()*v;g.beginPath(),g.moveTo(F,G),g.lineTo(F+(M()-0.5)*3,G-3-M()*4),g.stroke()}for(let T=0;T<26;T++)g.fillStyle=b.grassWorn,g.beginPath(),g.ellipse(M()*v,M()*v,12+M()*30,6+M()*14,M()*3,0,7),g.fill();for(let T=0;T<900;T++)g.fillStyle="rgba(112,96,64,0.22)",g.fillRect(M()*v,M()*v,3,2);g.lineWidth=1;for(let T=0;T<700;T++){g.strokeStyle="rgba(168,152,92,0.32)";let F=M()*v,G=M()*v;g.beginPath(),g.moveTo(F,G),g.lineTo(F+(M()-0.5)*4,G-3-M()*3),g.stroke()}for(let T=0;T<130;T++)g.fillStyle=T%3?"rgba(240,238,220,0.75)":"rgba(232,196,84,0.8)",g.fillRect(M()*v,M()*v,2,2)},150,512),be=en((g,v)=>{g.fillStyle="#35353e",g.fillRect(0,0,v,v);for(let F=0;F<34000;F++){let G=38+Math.floor(M()*48);g.fillStyle=`rgb(${G},${G},${G+6})`,g.fillRect(M()*v,M()*v,2,2)}for(let F=0;F<1600;F++){let G=105+Math.floor(M()*55);g.fillStyle=`rgba(${G},${G},${G+4},0.7)`,g.fillRect(M()*v,M()*v,2,1)}for(let F=0;F<46;F++)g.fillStyle=F%2?"rgba(16,16,20,0.10)":"rgba(140,140,150,0.06)",g.fillRect(M()*v*0.4,M()*v,v*(0.35+M()*0.6),2+M()*4);for(let[F,G,U]of[[0.24,0.13,0.22],[0.63,0.13,0.22],[0.44,0.12,0.1]]){let V=g.createLinearGradient(0,v*F,0,v*(F+G));V.addColorStop(0,"rgba(8,8,10,0)"),V.addColorStop(0.5,`rgba(8,8,10,${U})`),V.addColorStop(1,"rgba(8,8,10,0)"),g.fillStyle=V,g.fillRect(0,v*F,v,v*G)}g.fillStyle="rgba(12,12,15,0.5)",g.fillRect(v*0.02,0,3,v),g.fillRect(v*0.55,0,2,v);for(let F=0;F<7;F++){let G=M()*v,U=M()*v,V=26+M()*60,q=14+M()*30;g.fillStyle=`rgba(${20+M()*22},${20+M()*22},${26+M()*22},0.35)`,g.fillRect(G,U,V,q),g.strokeStyle="rgba(10,10,13,0.55)",g.lineWidth=2,g.strokeRect(G,U,V,q)}g.strokeStyle="rgba(14,14,17,0.5)",g.lineWidth=1;for(let F=0;F<13;F++){let G=M()*v,U=M()*v;g.beginPath(),g.moveTo(G,U);for(let V=0;V<7;V++)G+=(M()-0.3)*34,U+=(M()-0.5)*30,g.lineTo(G,U);g.stroke()}for(let F=0;F<9;F++)g.fillStyle="rgba(10,10,14,0.16)",g.beginPath(),g.ellipse(M()*v,v*(0.3+M()*0.4),14+M()*36,5+M()*10,0,0,7),g.fill();for(let F=0;F<900;F++){let G=M()>0.5?M()*v*0.07:v*(0.93+M()*0.07);g.fillStyle="rgba(12,12,15,0.65)",g.fillRect(M()*v,G,3,2)}let T=g.createLinearGradient(0,0,0,v);T.addColorStop(0,"rgba(150,138,110,0.20)"),T.addColorStop(0.09,"rgba(150,138,110,0)"),T.addColorStop(0.91,"rgba(150,138,110,0)"),T.addColorStop(1,"rgba(150,138,110,0.20)"),g.fillStyle=T,g.fillRect(0,0,v,v)},1,512),Ne=en((g,v)=>{g.fillStyle="#2e4a3a",g.fillRect(0,0,v,v);for(let F=0;F<9000;F++){let G=34+Math.floor(M()*30);g.fillStyle=`rgb(${G*0.7},${G+18},${G*0.8})`,g.fillRect(M()*v,M()*v,2,2)}let T=v*0.125;for(let F of[!0,!1]){let G=F?0:v-T;for(let U=0;U<4;U++)g.fillStyle=U%2?"rgba(255,255,240,0.07)":"rgba(0,0,0,0.08)",g.fillRect(U*v/4,G,v/4,T);g.fillStyle="rgba(236,232,222,0.9)",g.fillRect(0,F?1:v-5,v,4),g.fillStyle="rgba(8,14,10,0.55)",g.fillRect(0,F?T-3:v-T,v,3),g.fillStyle="rgba(236,232,222,0.28)";for(let U=0;U<4;U++){let V=U*v/4+v*0.06;if(g.beginPath(),F)g.moveTo(V,T-4),g.lineTo(V+16,5),g.lineTo(V+26,5),g.lineTo(V+10,T-4);else g.moveTo(V,v-T+4),g.lineTo(V+16,v-5),g.lineTo(V+26,v-5),g.lineTo(V+10,v-T+4);g.closePath(),g.fill()}for(let U=0;U<42;U++){g.strokeStyle="rgba(12,14,12,0.30)",g.lineWidth=3;let V=M()*v,q=G+M()*T;g.beginPath(),g.moveTo(V,q),g.quadraticCurveTo(V+22,q+(M()-0.5)*8,V+46,q+(M()-0.5)*12),g.stroke()}}}),ct=en((g,v)=>{for(let T=0;T<4;T++){g.fillStyle=T%2?"#e9e5db":b.kerb,g.fillRect(T*v/4,0,v/4,v),g.fillStyle=`rgba(${T%2?"90,84,70":"70,10,16"},${0.05+M()*0.1})`,g.fillRect(T*v/4,0,v/4,v);for(let F of[!0,!1]){let G=g.createLinearGradient(0,F?0:v,0,F?v*0.09:v*0.91);G.addColorStop(0,"rgba(0,0,0,0.42)"),G.addColorStop(0.35,"rgba(255,255,255,0.16)"),G.addColorStop(1,"rgba(0,0,0,0.18)"),g.fillStyle=G,g.fillRect(T*v/4,F?0:v*0.91,v/4,v*0.09)}g.fillStyle="rgba(20,16,14,0.6)",g.fillRect(T*v/4,0,3,v)}for(let T=0;T<520;T++){let F=M()>0.35?M()>0.5?M()*v*0.08:v*(0.92+M()*0.08):M()*v;g.fillStyle="rgba(15,15,18,0.32)",g.fillRect(M()*v,F,5+M()*16,2)}for(let T=0;T<240;T++){g.fillStyle="rgba(70,66,60,0.5)";let F=M()>0.5?M()*v*0.08:v*(0.92+M()*0.08);g.fillRect(M()*v,F,3,2)}}),it=en((g,v)=>{g.fillStyle="#8a7a5c",g.fillRect(0,0,v,v);for(let T=0;T<11000;T++){g.fillStyle=["#97855f","#7c6c4e","#a3916b","#6d5f45","#b3a37e","#5d5040"][T%6];let F=2+M()*3;g.fillRect(M()*v,M()*v,F,F*0.8)}for(let T of[!0,!1]){let F=T?0:v*0.9;for(let U=0;U<5;U++)g.fillStyle=U%2?"rgba(60,50,36,0.28)":"rgba(210,196,160,0.20)",g.fillRect(0,F+U*v*0.02,v,2);let G=g.createLinearGradient(0,T?0:v,0,T?v*0.1:v*0.9);G.addColorStop(0,"rgba(46,40,30,0.5)"),G.addColorStop(1,"rgba(46,40,30,0)"),g.fillStyle=G,g.fillRect(0,F,v,v*0.1)}for(let T=0;T<260;T++){g.fillStyle="rgba(74,104,58,0.65)";let F=M()>0.5?M()*v*0.1:v*(0.9+M()*0.1);g.fillRect(M()*v,F,3,4)}}),Ve=O.map((g)=>g[0]),W=O.map((g)=>g[1]),ae=(Math.min(...Ve)+Math.max(...Ve))/2,xe=(Math.min(...W)+Math.max(...W))/2,B=Math.max(Math.max(...Ve)-Math.min(...Ve),Math.max(...W)-Math.min(...W)),ne=(g,v,T)=>{let F=Math.cos(g.ang),G=Math.sin(g.ang),U=v-g.cxr,V=T-g.cyr,q=Math.abs(U*F+V*G)-g.hw,J=Math.abs(-U*G+V*F)-g.hd;return Math.hypot(Math.max(q,0),Math.max(J,0))+Math.min(Math.max(q,J),0)},P=(g,v,T)=>{let F=null,G=-1/0;for(let U of T)for(let V=0;V<24;V++){let q=V/24*Math.PI*2,J={cxr:ae+Math.cos(q)*B*U,cyr:xe+Math.sin(q)*B*U,ang:q+Math.PI/2,hw:B*g,hd:B*v},he=1/0;for(let ye of O){let Ce=ne(J,ye[0],ye[1]);if(Ce<he)he=Ce;if(he<20)break}if(he>=20)return J;if(he>G)G=he,F=J}return G>=20?F:null},Ee=b.water?P(0.85,0.42,[0.58,0.68,0.8,0.95,1.12]):null,ue=b.landmark==="hangars"?P(0.62,0.045,[0.72,0.88,1.05]):null,Te=(g,v,T=0)=>Ee!==null&&ne(Ee,g,v)<T,fe=(g,v,T=0)=>ue!==null&&ne(ue,g,v)<T,st=(g,v,T)=>{let F=Math.min(1,Math.max(0,(T-g)/(v-g)));return F*F*(3-2*F)},Xe=(g,v)=>0.5+0.28*Math.sin(g*0.0085+Math.sin(v*0.0062)*2.1)*Math.cos(v*0.0074+Math.sin(g*0.0051)*1.7)+0.22*Math.sin(g*0.021+v*0.017)*Math.cos(v*0.019-g*0.013),Be=(g,v,T)=>{let F=Math.hypot(g-ae,v-xe),G=Math.pow(Math.max(0,Xe(g,v)),1.5)*b.moundAmp*st(65,260,T),U=st(B*b.hillStart,B*(b.hillStart+0.5),F)*(24+Xe(g*0.6+900,v*0.6)*52)*b.hillAmp*st(90,280,T),V=G+U;if(Ee){let q=ne(Ee,g,v);if(q<30)V=Math.min(V,-0.8+st(-18,14,q)*2.2)}if(ue){let q=ne(ue,g,v);if(q<26)V=Math.min(V,-0.25+st(-4,24,q)*2.4)}return V},N=(g,v)=>{let T=1/0;for(let F=0;F<A;F+=3){let G=O[F],U=(G[0]-g)**2+(G[1]-v)**2;if(U<T)T=U}return Math.sqrt(T)},R=u==="low"?72:128,Q=new rn(B*2.6,B*2.6,R,R);Q.rotateX(-Math.PI/2);{let g=Q.attributes.position,v=new Float32Array(g.count*3),T=b.ground,F=new De(...T.dark),G=new De(...T.light),U=new De(...T.dry),V=new De(...T.hill),q=new De(...T.meadow),J=new De(...T.rock),he=new De(...T.dip),ye=new De;for(let Ce=0;Ce<g.count;Ce++){let z=ae+g.getX(Ce),K=xe+g.getZ(Ce),ee=N(z,K),me=Be(z,K,ee);g.setY(Ce,me);let Fe=Xe(z*1.7+400,K*1.7);if(ye.copy(F).lerp(G,Math.min(1,Math.max(0,Fe))),Fe>0.78)ye.lerp(U,(Fe-0.78)*2.2);let Ge=Xe(z*0.32-700,K*0.32+250);if(Ge>0.72)ye.lerp(q,Math.min(0.55,(Ge-0.72)*1.8));if(Ge<0.3&&me<1.5)ye.lerp(he,(0.3-Ge)*1.1);if(me>4)ye.lerp(V,Math.min(0.75,(me-4)/46));if(me>26)ye.lerp(J,Math.min(0.5,(me-26)/60));if(ee<48)ye.lerp(new De(...T.apron),0.55);v.set([ye.r,ye.g,ye.b],Ce*3)}Q.setAttribute("color",new Kt(v,3)),Q.computeVertexNormals()}let ge=new te(Q,new _e({map:bt,bumpMap:bt,bumpScale:0.18,roughness:1,vertexColors:!0}));ge.position.set(ae,-0.08,xe),ge.receiveShadow=!0,f.add(ge);{let g=Math.round((u==="low"?120:300)*b.hillTreeMul),v=new Ht(new qr(1,1,7),new _e({color:"#ffffff",roughness:1}),g),T=new Bt,F=0;for(let G=0;G<g*4&&F<g;G++){let U=M()*Math.PI*2,V=B*(0.84+M()*0.36),q=ae+Math.cos(U)*V,J=xe+Math.sin(U)*V,he=N(q,J);if(he<120||Te(q,J,12)||fe(q,J,12))continue;let ye=(17+M()*19)*b.treeH;T.position.set(q,Be(q,J,he)-0.5+ye/2,J),T.scale.set(6+M()*7,ye,6+M()*7),T.rotation.set(0,M()*Math.PI,0),T.updateMatrix(),v.setMatrixAt(F,T.matrix),v.setColorAt(F,new De(b.hillTreeCols[F%b.hillTreeCols.length])),F++}v.count=F,f.add(v)}let Me=en((g,v)=>{g.fillStyle="#77808e",g.fillRect(0,0,v,v);let T=g.createLinearGradient(0,0,v,0);T.addColorStop(0,"rgba(30,36,48,0.35)"),T.addColorStop(0.5,"rgba(255,255,255,0.10)"),T.addColorStop(1,"rgba(30,36,48,0.28)"),g.fillStyle=T,g.fillRect(0,0,v,v);for(let F=0;F<14;F++)for(let G=0;G<8;G++){let U=M()>0.62;g.fillStyle=U?"#ffd98a":["#2c3646","#39465a","#232c3c"][Math.floor(M()*3)],g.fillRect(10+G*30,10+F*17,19,11)}g.fillStyle="rgba(24,28,38,0.55)",g.fillRect(0,0,v,7)}),de=new _e({map:Me,roughness:0.92,emissive:new De("#ffd98a"),emissiveMap:Me,emissiveIntensity:0.04});{let g=Math.round((u==="low"?70:120)*b.skylineMul),v=new Ht(new ke(1,1,1),de,g),T=new Bt,F=b.skylinePalette,G=0;for(let U=0;U<g*6&&G<g;U++){let V=M()*Math.PI*2,q=B*(b.skylineR[0]+M()*(b.skylineR[1]-b.skylineR[0])),J=ae+Math.cos(V)*q,he=xe+Math.sin(V)*q,ye=N(J,he);if(ye<b.skylineMinDist||Te(J,he,20)||fe(J,he,20))continue;let Ce=b.skylineH[0]+M()*(b.skylineH[1]-b.skylineH[0]);T.position.set(J,Be(J,he,ye)+Ce/2-2,he),T.scale.set(18+M()*26,Ce,18+M()*26),T.rotation.set(0,M()*Math.PI,0),T.updateMatrix(),v.setMatrixAt(G,T.matrix),v.setColorAt(G,new De(F[G%F.length])),G++}v.count=G,f.add(v)}let qe={top:{value:new De("#5f93c4")},horizon:{value:new De("#cfe0ee")}},We=new te(new fs(2600,24,14),new ai({side:Qo,depthWrite:!1,fog:!1,uniforms:qe,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));We.position.set(ae,0,xe),f.add(We);let Ke=en((g,v)=>{g.clearRect(0,0,v,v);for(let T=0;T<16;T++){let F=v*(0.22+M()*0.56),G=v*(0.56+M()*0.1),U=22+M()*40,V=g.createRadialGradient(F,G,2,F,G,U);V.addColorStop(0,"rgba(168,182,198,0.42)"),V.addColorStop(1,"rgba(168,182,198,0)"),g.fillStyle=V,g.beginPath(),g.arc(F,G,U,0,7),g.fill()}for(let T=0;T<30;T++){let F=v*(0.18+M()*0.64),G=v*(0.34+M()*0.26),U=16+M()*44,V=g.createRadialGradient(F,G-U*0.25,2,F,G,U);V.addColorStop(0,"rgba(255,255,255,0.62)"),V.addColorStop(0.7,"rgba(248,250,252,0.28)"),V.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=V,g.beginPath(),g.arc(F,G,U,0,7),g.fill()}}),xt=[new Ks({map:Ke,transparent:!0,opacity:0.6,depthWrite:!1,fog:!1}),new Ks({map:Ke,transparent:!0,opacity:0.42,depthWrite:!1,fog:!1})],He=u==="low"?28:56;for(let g=0;g<He;g++){let v=g%3===0,T=new Wr(xt[v?1:0]),F=M()*Math.PI*2,G=B*(v?0.55+M()*0.5:0.85+M()*0.85);T.position.set(ae+Math.cos(F)*G,(v?170:250)+M()*210,xe+Math.sin(F)*G);let U=v?200+M()*240:380+M()*460;T.scale.set(U,U*(0.24+M()*0.12),1),f.add(T)}let tt=en((g,v)=>{g.clearRect(0,0,v,v);let T=g.createRadialGradient(v/2,v/2,2,v/2,v/2,v/2);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(0.14,"rgba(255,246,220,0.95)"),T.addColorStop(0.3,"rgba(255,230,180,0.38)"),T.addColorStop(1,"rgba(255,220,160,0)"),g.fillStyle=T,g.fillRect(0,0,v,v)}),et=new Ks({map:tt,transparent:!0,opacity:0.95,depthWrite:!1,fog:!1}),Oe=new Wr(et);Oe.position.set(ae+1250,640,xe+700),Oe.scale.set(560,560,1),f.add(Oe);let Ue=bt.clone();Ue.repeat.set(1,1),Ue.needsUpdate=!0;let ft=new te(I_(O,ie,12.5),new _e({map:Ue,color:b.skirtTint,roughness:1,side:Pn}));ft.receiveShadow=!0,f.add(ft);let mt=new te(wi(O,13.6,-0.03,0,0.11,ie),new _e({map:it,bumpMap:it,bumpScale:0.25,roughness:1,color:b.runoffTint}));mt.receiveShadow=!0,f.add(mt);let wt=new te(wi(O,11.1,-0.005,0,0.07,ie),new _e({map:Ne,bumpMap:Ne,bumpScale:0.06,roughness:0.94,color:b.paintedTint}));wt.receiveShadow=!0,f.add(wt);let Y=new te(wi(O,8.55,0.012,0,0.22,ie),new _e({map:ct,bumpMap:ct,bumpScale:0.08,roughness:0.85}));Y.receiveShadow=!0,f.add(Y);let Le=new _e({map:be,bumpMap:be,bumpScale:0.12,roughness:0.96,metalness:0.02}),Se=new te(wi(O,7.5,0.03,0,0.09,ie),Le);Se.receiveShadow=!0,f.add(Se);let we=en((g,v)=>{g.fillStyle="#e8e4da",g.fillRect(0,0,v,v);for(let T=0;T<2600;T++)g.fillStyle=["rgba(120,116,104,0.35)","rgba(70,68,62,0.3)","rgba(255,255,250,0.5)"][T%3],g.fillRect(M()*v,M()*v,3,2);for(let T=0;T<26;T++){g.strokeStyle="rgba(18,18,20,0.4)",g.lineWidth=5+M()*6;let F=M()*v;g.beginPath(),g.moveTo(F,-6),g.lineTo(F+(M()-0.5)*60,v+6),g.stroke()}g.fillStyle="rgba(52,52,58,0.55)",g.fillRect(0,0,v,5),g.fillRect(0,v-5,v,5)}),Ze=new _e({map:we,roughness:0.82});for(let g of[-7.15,7.15]){let v=new te(wi(O,0.18,0.055,g,0.05,ie),Ze);v.receiveShadow=!0,f.add(v)}let je=(g,v)=>en((T,F)=>{T.clearRect(0,0,F,F);for(let G=0;G<v;G++){let U=M()*F,V=M()*F,q=Math.max(0,1-Math.abs(V/F-0.5)*2);T.globalAlpha=q*(0.35+M()*0.6),T.fillStyle=g[G%g.length];let J=2+M()*4;T.fillRect(U,V,J,J*0.75)}T.globalAlpha=1}),Et=je(["#8a7a5c","#97855f","#6d5f45","#5d7a44","#7a6c4e"],9000),$t=je(["#101014","#1c1c22","#2a2a30","#8a7c62"],7000),tn=new _e({map:Et,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1}),Ot=tn.clone();Ot.opacity=0.6;let Jn=new _e({map:$t,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1});for(let g of[-1,1]){let v=new te(wi(O,1.15,0.005,g*13.35,0.11,ie),tn);v.renderOrder=1,v.receiveShadow=!0,f.add(v);let T=new te(wi(O,0.85,0.008,g*11.75,0.09,ie),Ot);T.renderOrder=1,T.receiveShadow=!0,f.add(T);let F=new te(wi(O,0.34,0.052,g*7.92,0.14,ie),Jn);F.renderOrder=1,F.receiveShadow=!0,f.add(F)}let Gn=en((g,v)=>{g.fillStyle="#b9bcc2",g.fillRect(0,0,v,v);for(let F=0;F<3;F++){let G=26+F*78,U=g.createLinearGradient(0,G,0,G+62);U.addColorStop(0,"#d7dade"),U.addColorStop(0.45,"#9fa3ab"),U.addColorStop(1,"#6f737c"),g.fillStyle=U,g.fillRect(0,G,v,62),g.fillStyle="rgba(30,30,36,0.55)",g.fillRect(0,G+60,v,4)}g.fillStyle="#c8102e",g.fillRect(0,0,v,22),g.fillStyle="#e9e5db";for(let F=0;F<4;F++)g.beginPath(),g.moveTo(F*64+18,22),g.lineTo(F*64+34,0),g.lineTo(F*64+48,0),g.lineTo(F*64+32,22),g.closePath(),g.fill();g.fillStyle="rgba(20,20,24,0.35)";for(let F=0;F<8;F++)g.fillRect(F*32+12,34,7,200);for(let F=0;F<3;F++)for(let G=0;G<8;G++)g.fillStyle="rgba(38,40,46,0.8)",g.beginPath(),g.arc(G*32+16,56+F*78,4,0,7),g.fill(),g.fillStyle="rgba(230,233,238,0.75)",g.beginPath(),g.arc(G*32+15,55+F*78,1.6,0,7),g.fill();g.fillStyle="#e8b93c";for(let F=0;F<2;F++)g.fillRect(F*128+58,118,12,12);for(let F=0;F<30;F++)g.fillStyle=F%3?"rgba(30,30,34,0.28)":"rgba(200,60,50,0.3)",g.fillRect(M()*v,40+M()*190,24+M()*70,3);for(let F=0;F<700;F++)g.fillStyle="rgba(60,58,52,0.18)",g.fillRect(M()*v,M()*v,3,3);let T=g.createLinearGradient(0,v*0.72,0,v);T.addColorStop(0,"rgba(52,48,40,0)"),T.addColorStop(1,"rgba(52,48,40,0.45)"),g.fillStyle=T,g.fillRect(0,v*0.72,v,v*0.28)}),Zr=new _e({map:Gn,roughness:0.62,metalness:0.08,side:Pn});for(let g of[-14.3,14.3]){let v=new te(L_(O,ie,g,1.02,g<0),Zr);v.castShadow=!0,v.receiveShadow=!0,f.add(v)}{let g=en((z,K)=>{z.fillStyle="#f4f2ec",z.fillRect(0,0,K,K),z.fillStyle="#23232b",z.beginPath(),z.arc(K*0.14,K*0.5,K*0.3,0,7),z.fill(),z.fillStyle="#f4f2ec",z.beginPath(),z.arc(K*0.14,K*0.5,K*0.19,0,7),z.fill(),z.fillStyle="#23232b",z.fillRect(K*0.3,K*0.3,K*0.58,K*0.17),z.fillRect(K*0.3,K*0.56,K*0.4,K*0.13),z.fillStyle="rgba(35,35,43,0.55)",z.fillRect(0,K*0.88,K,K*0.12);for(let ee=0;ee<500;ee++)z.fillStyle="rgba(80,76,66,0.16)",z.fillRect(M()*K,M()*K,3,2)}),T=Math.max(2,Math.round((u==="low"?30:20)/i.total*A)),F=[],U=Math.max(2,Math.round((u==="low"?18:12)/i.total*A)),V=[],q=(z,K)=>K<0&&(z<A*0.06||z>A*0.94);for(let z=0;z<A;z+=T)for(let K of[-1,1]){if(q(z,K))continue;let[ee,me]=w(z,K*15.15),Fe=X(z),Ge=6.5;if(Ae(ee,me,16)<14.6)continue;if(Ae(ee+Math.cos(Fe)*Ge,me+Math.sin(Fe)*Ge,16)<14.35)continue;if(Ae(ee-Math.cos(Fe)*Ge,me-Math.sin(Fe)*Ge,16)<14.35)continue;F.push({idx:z,side:K,x:ee,y:me})}for(let z=0;z<A;z+=U)for(let K of[-1,1]){if(q(z,K))continue;let[ee,me]=w(z,K*15.62);if(Ae(ee,me,16)<14.9)continue;V.push({idx:z,side:K,x:ee,y:me})}let J=new Bt,he=new Ht(new ke(13,1.2,0.12),new _e({map:g,roughness:0.62}),Math.max(1,F.length)),ye=b.hoardPalette;F.forEach((z,K)=>{let ee=Math.max(oe(z.idx,15.15),ce(z.idx)-0.55);J.position.set(z.x,ee+0.6,z.y),J.rotation.set(0,-X(z.idx),0),J.scale.set(1,1,1),J.updateMatrix(),he.setMatrixAt(K,J.matrix),he.setColorAt(K,new De(ye[(K+(z.side>0?3:0))%ye.length]))}),he.count=F.length,he.castShadow=u!=="low",he.receiveShadow=!0,f.add(he);let Ce=new Ht(new ke(0.13,3.2,0.13),new _e({color:"#4a4e58",roughness:0.5,metalness:0.55}),Math.max(1,V.length));V.forEach((z,K)=>{let ee=Math.max(oe(z.idx,15.62),ce(z.idx)-0.6);J.position.set(z.x,ee+1.5,z.y),J.rotation.set(0,-X(z.idx),0),J.scale.set(1,1,1),J.updateMatrix(),Ce.setMatrixAt(K,J.matrix)}),Ce.count=V.length,Ce.castShadow=u!=="low",f.add(Ce)}let On=new vn({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),$i=new te(Vd(O,i.lineOffset??[],i.lineZone??[],ie,0.2,!1),On);$i.renderOrder=2,f.add($i);let jr=new vn({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Ms=new te(Vd(O,i.lineOffset??[],i.lineZone??[],ie,0.3,!0),jr);Ms.renderOrder=3,f.add(Ms);let Ji=new _e({color:"#3a3a44",roughness:0.6}),Qr=new _e({color:"#e8e4da",roughness:0.8}),Ai=[];for(let g=-70;g<=70;g+=2)Ai.push(w(g,-13.5));let eo=[...Ai,...[...Ai].reverse()],er=new te(wi(eo,3.4,ce(0)+0.02,0,0.06),new _e({map:be,roughness:0.95,color:"#b9b9c2"}));er.receiveShadow=!0,f.add(er);let Ri=O[0],Ci=X(0),zt=new Ft,I=new _e({color:"#2b2e36",roughness:0.65}),Z=en((g,v)=>{g.fillStyle="#141c26",g.fillRect(0,0,v,v);for(let T=0;T<4;T++)for(let F=0;F<10;F++){let G=M()>0.7,U=6+F*25,V=8+T*62;g.fillStyle=G?"#9a7a42":["#22303f","#2a3c4e","#1d2a38","#31465c"][Math.floor(M()*4)],g.fillRect(U,V,19,50);let q=g.createLinearGradient(U,V,U+19,V+50);if(q.addColorStop(0,"rgba(200,222,244,0.34)"),q.addColorStop(0.45,"rgba(200,222,244,0.04)"),q.addColorStop(1,"rgba(200,222,244,0.16)"),g.fillStyle=q,g.fillRect(U,V,19,50),M()>0.55){g.fillStyle="rgba(226,222,210,0.5)";let J=12+M()*26;for(let he=0;he<J;he+=4)g.fillRect(U+1,V+he,17,2)}if(G)g.fillStyle="rgba(40,30,18,0.55)",g.fillRect(U+2,V+34,15,16),g.beginPath(),g.arc(U+6+M()*8,V+30,3.4,0,7),g.fill()}g.fillStyle="rgba(10,12,16,0.85)";for(let T=0;T<=4;T++)g.fillRect(0,T*62+2,v,5)},6),re=88;while(re>44&&!nt(0,-9.9,re,0,0,9))re-=8;let se=84;while(se>40&&!nt(0,-31,se,-8,8,19))se-=8;let j=new te(new ke(se*2,10.5,14),I);j.position.set(0,5.25,-31),j.castShadow=!0,zt.add(j),Z.repeat.set(9,1);let ze=new _e({map:Z,roughness:0.28,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.15,emissiveMap:Z}),Qe=new te(new ke(se*2,4.6,0.25),ze);Qe.position.set(0,7.9,-23.85),zt.add(Qe);let lt=new te(new ke(se*2+4,0.35,16),new _e({color:"#454a55",roughness:0.6,metalness:0.25}));lt.position.set(0,10.75,-31),lt.castShadow=!0,zt.add(lt);let ht=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],_t=se*2/10;for(let g=0;g<10;g++){let v=-se+(g+0.5)*_t,T=new te(new ke(_t-3,4.9,0.3),new _e({color:"#101216",roughness:0.85}));T.position.set(v,2.45,-23.85),zt.add(T);let F=new te(new ke(_t-3,1.15,0.34),new _e({color:ht[g],roughness:0.5}));F.position.set(v,5.45,-23.85),zt.add(F);let G=new te(new ke(0.14,4.9,0.34),new _e({color:"#3c4048",roughness:0.7}));G.position.set(v,2.45,-23.83),zt.add(G);let U=new te(new ke(_t-4.5,0.32,0.1),new _e({color:"#3a2c14",emissive:new De("#ffc46b"),emissiveIntensity:1.15}));U.position.set(v,4.45,-23.66),zt.add(U);let V=new te(new ke(2.6,1.5,0.24),new _e({color:"#23262e",roughness:0.8}));V.position.set(v-_t*0.22,0.78,-23.68),zt.add(V);let q=new te(new ke(0.5,2.1,0.24),new _e({color:"#0c0c0f",roughness:0.95}));q.position.set(v+_t*0.3,1.08,-23.68),zt.add(q);let J=new te(new ke(0.55,6.1,0.55),new _e({color:"#454a55",roughness:0.6,metalness:0.3}));J.position.set(v-_t/2,3.05,-23.7),zt.add(J);let he=new te(new ke(_t-3,0.04,0.28),Qr);he.position.set(v,0.07,-16.4),zt.add(he)}let Mt=Math.min(19,se*0.55);while(Mt>7&&!nt(0,-23.4,Mt,0,0,19))Mt-=3;let ut=Ki("F1 ANALYSIS · PIT LANE","#101014","#f2f0ea",Mt*2,2.1);ut.position.set(0,12.15,-23.4),zt.add(ut);let Lt=new te(new ke(Mt*2,2.1,0.16),new _e({color:"#101014",roughness:0.6}));Lt.position.set(0,12.15,-23.52),zt.add(Lt);for(let g of[-Mt*0.7,Mt*0.7]){let v=new te(new ke(0.24,1.6,0.24),Ji);v.position.set(g,10.9,-23.5),zt.add(v)}let Vt=new te(new ke(se*2+4,0.55,0.3),new _e({color:"#59606c",roughness:0.55,metalness:0.3}));Vt.position.set(0,11.15,-23.15),zt.add(Vt);for(let g=0;g<9;g++){let v=new te(new ke(2.6+M()*2.4,1.1+M()*0.7,2+M()*1.6),new _e({color:["#6a707c","#7c828e","#565c68"][g%3],roughness:0.6,metalness:0.35}));v.position.set(-se*0.85+g/8*se*1.7,11.45,-33+M()*6),v.castShadow=!0,zt.add(v)}let qt=new te(new ke(se*2,0.09,0.09),new _e({color:"#9aa0ac",roughness:0.4,metalness:0.65}));qt.position.set(0,6.35,-23.45),zt.add(qt);let an=se;while(an>30&&!nt(0,-20.4,an,-3.4,3.4,16.4))an-=6;let Nt=en((g,v)=>{g.fillStyle="#8f8c84",g.fillRect(0,0,v,v);for(let T=0;T<9000;T++){let F=118+Math.floor(M()*44);g.fillStyle=`rgb(${F},${F-3},${F-10})`,g.fillRect(M()*v,M()*v,2,2)}g.fillStyle="rgba(52,50,46,0.65)",g.fillRect(0,0,v,3),g.fillRect(0,0,3,v);for(let T=0;T<16;T++)g.fillStyle="rgba(40,38,34,0.16)",g.beginPath(),g.ellipse(M()*v,M()*v,12+M()*30,5+M()*10,M()*3,0,7),g.fill()},10),dt=new te(new ke(an*2,0.07,6.8),new _e({map:Nt,roughness:0.95}));dt.position.set(0,0.035,-20.4),dt.receiveShadow=!0,zt.add(dt);let Cn=re;while(Cn>30&&!nt(0,-13.5,Cn,-3.4,3.4,9.8))Cn-=6;for(let[g,v]of[[-16.75,"#e8e4da"],[-10.35,"#ffd12e"]]){let T=new te(new ke(Cn*2,0.045,0.24),new _e({color:v,roughness:0.8}));T.position.set(0,0.06,g),zt.add(T)}let Dt=Ki("60","#f2f0ea","#16161d",1.5,1.5);if(Dt.position.set(-re*0.82,2.6,-10.6),Dt.rotation.y=-Math.PI/2,zt.add(Dt),nt(0,-47,se,-5,5,20)){let g=new te(new ke(se*2,0.06,11),new _e({map:Nt,color:"#9a978e",roughness:0.97}));g.position.set(0,0.03,-47),g.receiveShadow=!0,zt.add(g);for(let v=0;v<6;v++){let T=-se*0.78+v/5*se*1.56,F=new Ft,G=new te(new ke(11.5,3.3,2.7),new _e({color:ht[v*2%10],roughness:0.45,metalness:0.15}));G.position.y=2.15,G.castShadow=!0,F.add(G);let U=new te(new ke(11.54,0.55,2.74),new _e({color:"#f2f0ea",roughness:0.5}));U.position.y=1.15,F.add(U);let V=new te(new ke(2.4,2.5,2.5),new _e({color:"#22242c",roughness:0.5}));V.position.set(7.1,1.55,0),F.add(V);for(let q of[-4.2,-2.8,5.6,7.6]){let J=new te(new on(0.52,0.52,0.3,14),new _e({color:"#101013",roughness:0.95}));J.rotation.x=Math.PI/2,J.position.set(q,0.52,1.32),F.add(J)}F.position.set(T,0,-48.5),zt.add(F)}}let Sn=new te(new ke(re*2,1.05,0.45),new _e({color:"#cfccc2",roughness:0.85}));Sn.position.set(0,0.52,-9.9),Sn.castShadow=!0,zt.add(Sn);let gi=new te(new ke(re*2,0.16,0.55),new _e({color:"#c8102e",roughness:0.6}));gi.position.set(0,1.12,-9.9),zt.add(gi);for(let g=0;g<=Math.floor(re/4);g++){let v=new te(new ke(0.22,2.5,0.22),Ji);v.position.set(-re+g*8,2.2,-9.9),zt.add(v)}let yn=new te(new ke(re*2,1.7,0.05),new _e({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Pn}));yn.position.set(0,2.5,-9.9),zt.add(yn),zt.position.set(Ri[0],ce(0),Ri[1]),zt.rotation.y=-Ci,f.add(zt);let Jt=new Ft,Ut=new _e({color:"#3a3a44",roughness:0.6}),_n=new _e({color:"#22242c",roughness:0.45,metalness:0.55});for(let g of[-15.4,15.4]){for(let T of[-0.55,0.55]){let F=new te(new ke(0.32,8.6,0.32),_n);F.position.set(T,4.3,g),F.castShadow=!0,Jt.add(F)}for(let T=0;T<5;T++){let F=new te(new ke(1.35,0.14,0.14),_n);F.position.set(0,1+T*1.7,g),F.rotation.z=T%2?0.7:-0.7,Jt.add(F)}let v=new te(new ke(1.8,0.7,1.4),new _e({color:"#8f8c82",roughness:0.9}));v.position.set(0,0.35,g),Jt.add(v)}for(let[g,v]of[[8.35,0],[7.35,0]]){let T=new te(new ke(0.3,0.3,31.6),_n);T.position.set(0,g,v),T.castShadow=!0,Jt.add(T)}for(let g=0;g<=12;g++){let v=new te(new ke(0.13,1.25,0.13),_n);v.position.set(0,7.85,-14.4+g*2.4),v.rotation.x=g%2?0.62:-0.62,Jt.add(v)}let hi=document.createElement("canvas");hi.width=1024,hi.height=96;{let g=hi.getContext("2d");g.fillStyle="#101014",g.fillRect(0,0,1024,96),g.fillStyle="#e10600",g.fillRect(0,72,1024,24),g.fillStyle="#f2f0ea",g.font="bold 52px sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText("F1 ANALYSIS",512,38)}let xn=new Vi(hi);xn.colorSpace=In,xn.anisotropy=8;let Zn=new te(new ke(0.18,1.5,16),new _e({color:"#101014",roughness:0.55}));Zn.position.set(0.32,7.85,0),Jt.add(Zn);let jn=new _e({map:xn,roughness:0.55}),bs=new te(new rn(16,1.5),jn);bs.rotation.y=-Math.PI/2,bs.position.set(0.225,7.85,0),Jt.add(bs);let ba=new te(new rn(16,1.5),jn);ba.rotation.y=Math.PI/2,ba.position.set(0.41500000000000004,7.85,0),Jt.add(ba);let yc=new te(new ke(0.34,0.85,3.4),new _e({color:"#0c0c10",roughness:0.6}));yc.position.set(-0.45,6.55,0),Jt.add(yc);for(let g=0;g<5;g++){let v=new te(new on(0.21,0.21,0.1,18),new _e({color:"#2a0505",emissive:new De("#ff1a1a"),emissiveIntensity:0.12}));v.rotation.z=Math.PI/2,v.position.set(-0.66,6.55,-1.28+g*0.64),Jt.add(v)}{let g=document.createElement("canvas");g.width=128,g.height=512;let v=g.getContext("2d");v.fillStyle="#101014",v.fillRect(0,0,128,512),v.fillStyle="#e10600",v.fillRect(0,0,128,64),v.fillRect(0,448,128,64),v.fillStyle="#f2f0ea",v.font="bold 44px sans-serif",v.textAlign="center",v.save(),v.translate(64,256),v.rotate(-Math.PI/2),v.fillText("F1 ANALYSIS",0,15),v.restore();let T=new Vi(g);T.colorSpace=In,T.anisotropy=8;let F=new _e({map:T,roughness:0.6,side:Pn});for(let he of[-15.4,15.4]){let ye=new te(new rn(1.15,4.6),F);ye.rotation.y=-Math.PI/2,ye.position.set(-0.78,4.35,he),Jt.add(ye)}let G=document.createElement("canvas");G.width=256,G.height=128;let U=G.getContext("2d");for(let he=0;he<6;he++)for(let ye=0;ye<12;ye++)U.fillStyle=(he+ye)%2?"#101014":"#f2f0ea",U.fillRect(ye*22,he*22,22,22);let V=new Vi(G);V.colorSpace=In;let q=new te(new rn(3.2,1.6),new _e({map:V,roughness:0.65,side:Pn}));q.rotation.y=-Math.PI/2,q.position.set(-0.1,9.45,0),Jt.add(q);let J=new te(new ke(0.09,1.9,0.09),_n);J.position.set(-0.1,9.1,-1.65),Jt.add(J)}for(let g=0;g<10;g++)for(let v=0;v<2;v++){let T=new te(new ke(0.75,0.06,1.5),new _e({color:(g+v)%2?"#101014":"#f2f0ea",roughness:0.8}));T.position.set(-0.38+v*0.76,0.06,-6.75+g*1.5),Jt.add(T)}Jt.position.set(Ri[0],ce(0),Ri[1]),Jt.rotation.y=-Ci,f.add(Jt);let Kd=new _e({color:"#f2f0ea",roughness:0.8});for(let g=0;g<20;g++){let v=Math.floor(g/2),T=g%2===0?-3.2:3.2,F=18+v*16,G=Math.round((1-F/i.total)*A)%A,[U,V]=w(G,T),q=new Ft;for(let[J,he,ye,Ce]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let z=new te(new ke(J,0.045,he),Kd);z.position.set(ye,0,Ce),q.add(z)}q.position.set(U,ce(G)+0.065,V),q.rotation.y=-X(G),f.add(q)}let _c=en((g,v)=>{g.fillStyle="#26262f",g.fillRect(0,0,v,v);let T=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600","#27a79c","#e8e4da","#3a3f4a","#ff87bc","#64c4ff"],F=["#d9a878","#b87f52","#8a5a38","#eec39a"],G=v/14;for(let U=0;U<14;U++){let V=U*G;g.fillStyle=U%2?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.16)",g.fillRect(0,V,v,G);for(let q=4;q<v;q+=11){if(q%128>112)continue;if(M()>0.88)continue;let J=q+(M()-0.5)*3;if(g.fillStyle=T[Math.floor(M()*T.length)],g.fillRect(J-3.4,V+G*0.42,6.8,G*0.52),g.fillStyle=F[Math.floor(M()*F.length)],g.beginPath(),g.arc(J,V+G*0.3,3.1,0,7),g.fill(),M()>0.72)g.fillStyle=T[Math.floor(M()*T.length)],g.fillRect(J-3.4,V+G*0.3-3.4,6.8,2.6)}}for(let U=112;U<v;U+=128)g.fillStyle="rgba(16,16,20,0.75)",g.fillRect(U,0,16,v),g.fillStyle="rgba(210,214,220,0.5)",g.fillRect(U+7,0,2,v)},3,512);_c.repeat.set(7,1);let $d=en((g,v)=>{g.fillStyle="#c9ced6",g.fillRect(0,0,v,v);for(let T=0;T<8;T++){let F=g.createLinearGradient(T*v/8,0,(T+1)*v/8,0);F.addColorStop(0,"rgba(70,76,88,0.4)"),F.addColorStop(0.3,"rgba(255,255,255,0.28)"),F.addColorStop(1,"rgba(70,76,88,0.32)"),g.fillStyle=F,g.fillRect(T*v/8,0,v/8,v)}g.fillStyle="rgba(90,96,108,0.5)";for(let T=0;T<4;T++)g.fillRect(0,T*v/4,v,3)},6),tr=[],to=(g,v,T)=>{for(let F of[T,T*0.8,T*0.62])for(let G of[30,35,40,46])for(let U of[0,0.01,-0.01,0.025,-0.025]){let V=Math.floor(g+U*A),q=v*G;if(!nt(V,q,F/2,-6.5,7,19))continue;let J=new Ft,he=new _e({color:"#565a63",roughness:0.9}),ye=new _e({map:_c,roughness:0.95});for(let ot=0;ot<5;ot++){let pt=new te(new ke(F,1.5,2.7),[he,he,ye,he,he,ye]);pt.position.set(0,0.95+ot*1.35,-4.5+ot*2.5),pt.castShadow=!0,J.add(pt)}let Ce=new te(new ke(F,7.8,0.35),he);Ce.position.set(0,3.9,6.6),J.add(Ce);let z=new te(new ke(F,1.4,0.3),new _e({color:"#c8102e",roughness:0.6}));z.position.set(0,0.7,-6.1),J.add(z);let K=Ki("F1 ANALYSIS","#101014","#f2f0ea",Math.min(F*0.62,30),1.15);K.rotation.y=Math.PI,K.position.set(0,0.72,-6.28),J.add(K);for(let ot of[-F/2,F/2]){let pt=new te(new ke(0.35,7.6,13),he);pt.position.set(ot,3.8,0.4),J.add(pt);let yt=new te(new ke(2.6,8.6,3.2),new _e({color:"#6a6e78",roughness:0.85}));yt.position.set(ot*0.94,4.3,4.6),yt.castShadow=!0,J.add(yt);let Ct=new te(new ke(0.7,6.8,0.18),new _e({color:"#22303f",roughness:0.3,metalness:0.3,emissive:new De("#ffd98a"),emissiveIntensity:0.22}));Ct.position.set(ot*0.94,4.4,2.95),J.add(Ct)}let ee=new te(new ke(F+3,0.28,13.5),new _e({map:$d,roughness:0.5,metalness:0.35}));ee.position.set(0,9.4,0.4),ee.rotation.x=0.045,ee.castShadow=!0,J.add(ee);let me=new te(new ke(F+3,0.55,0.25),new _e({color:"#16161d",roughness:0.6}));me.position.set(0,9.15,-6.3),J.add(me);let Fe=Ki("GRANDSTAND","#e10600","#ffffff",Math.min(F*0.5,24),0.95);Fe.rotation.y=Math.PI,Fe.position.set(0,8.35,-6.32),J.add(Fe);for(let ot of[-F/2+2,-F/4,0,F/4,F/2-2]){let pt=new te(new ke(0.38,9.4,0.38),Ut);pt.position.set(ot,4.7,6.2),J.add(pt);let yt=new te(new ke(0.16,0.16,12.4),Ut);yt.position.set(ot,8.55,0.2),yt.rotation.x=-0.1,J.add(yt)}let Ge=["#e10600","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea"];for(let ot=0;ot<6;ot++){let pt=-F/2+3+ot/5*(F-6),yt=new te(new on(0.045,0.045,2.6,6),Ut);yt.position.set(pt,10.7,5.6),J.add(yt);let Ct=new te(new rn(1.7,1),new _e({color:Ge[ot],roughness:0.8,side:Pn}));Ct.position.set(pt+0.87,11.45,5.6),Ct.rotation.y=0.35,J.add(Ct)}let[Ie,$e]=w(V,q);J.position.set(Ie,oe(V,30),$e),J.rotation.y=-X(V)+(q>0?0:Math.PI),xc.add(J),tr.push([Ie,$e,F/2+9]);return}},xc=new Ft;f.add(xc),to(0,1,56),to(Math.floor(A*0.3),1,42),to(Math.floor(A*0.55),-1,42),to(Math.floor(A*0.8),1,42);let no=Z.clone();no.repeat.set(3,1),no.needsUpdate=!0;let Mc=new _e({map:no,roughness:0.28,metalness:0.35,emissive:new De("#ffd98a"),emissiveMap:no,emissiveIntensity:0.15});{let g=new _e({color:"#454a55",roughness:0.6,metalness:0.25}),v=new _e({color:"#6a707c",roughness:0.6,metalness:0.35}),T=new _e({color:"#22242c",roughness:0.55}),F=[[0.13,-1,"RACE CONTROL"],[0.38,1,"MEDIA CENTRE"],[0.63,-1,"HOSPITALITY"],[0.88,1,"PADDOCK CLUB"]];for(let[G,U,V]of F){let q=Math.floor(G*A)%A,J=!1;for(let he of[U,-U]){if(J)break;if(he<0&&(q<A*0.1||q>A*0.9))continue;for(let ye of[36,42,48,55]){let Ce=he*ye,[z,K]=w(q,Ce);if(!nt(q,Ce,12.5,-6,6,20))continue;if(!tr.every(([$e,ot,pt])=>Math.hypot($e-z,ot-K)>pt+14))continue;let ee=new Ft,me=new te(new ke(24,7.5,11),[I,I,g,I,I,Mc]);me.position.y=3.75,me.castShadow=!0,me.receiveShadow=!0,ee.add(me);let Fe=new te(new ke(25,0.35,12),g);Fe.position.y=7.68,Fe.castShadow=!0,ee.add(Fe);for(let $e of[-7,0.5,7.5]){let ot=new te(new ke(3.2,1.1,2.4),v);ot.position.set($e,8.4,1.5-Math.abs($e)*0.12),ot.castShadow=!0,ee.add(ot)}let Ge=new te(new ke(9,0.25,2.4),T);Ge.position.set(0,2.7,-6.6),Ge.castShadow=!0,ee.add(Ge);let Ie=Ki(V,"#101014","#f2f0ea",11,1.15);Ie.rotation.y=Math.PI,Ie.position.set(0,6.45,-5.62),ee.add(Ie),ee.position.set(z,oe(q,ye),K),ee.rotation.y=-X(q)+(Ce>0?0:Math.PI),f.add(ee),J=!0;break}}}}let nr=u==="low"?0.45:u==="medium"?0.75:1,at=new Bt,fn={ferrisWheel:null,ferrisR:0,ferrisHubY:0,cabins:[],boats:null,waterTex:null},io=null,ir=(g,v,T)=>tr.every(([F,G,U])=>Math.hypot(F-g,G-v)>U+T),sr=(g,v)=>v<0&&(g<A*0.1||g>A*0.9),so=(g,v,T,F,G)=>{let U=new H(...g),V=new H(...v),q=V.clone().sub(U),J=new te(mc,F);return J.scale.set(T*2,q.length(),T*2),J.position.copy(U).add(V).multiplyScalar(0.5),J.quaternion.setFromUnitVectors(new H(0,1,0),q.normalize()),J.castShadow=u!=="low",G.add(J),J},ro=(g,v,T)=>{for(let F of g){let G=Math.floor(F*A)%A;for(let U of[1,-1]){if(sr(G,U))continue;for(let V of v){let[q,J]=w(G,U*V);if(Ae(q,J,T+21)<T+20)continue;if(Te(q,J,T)||fe(q,J,T))continue;if(!ir(q,J,T))continue;return{idx:G,x:q,y:J,side:U,offAbs:V}}}}return null},Pi=(g,v,T,F)=>Math.max(oe(g,v),Be(T,F,v))-0.15;if(b.water&&Ee){let g=Ee,v=en((J,he)=>{J.fillStyle="#cfe2e8",J.fillRect(0,0,he,he);for(let ye=0;ye<240;ye++){J.strokeStyle=ye%3?"rgba(255,255,255,0.35)":"rgba(90,140,160,0.4)",J.lineWidth=2;let Ce=M()*he,z=M()*he,K=14+M()*42;J.beginPath(),J.moveTo(Ce,z),J.quadraticCurveTo(Ce+K/2,z-3-M()*4,Ce+K,z),J.stroke()}},1,256);v.repeat.set(Math.max(4,g.hw/16),Math.max(3,g.hd/16)),fn.waterTex=v,io=new _e({map:v,color:b.water.color,roughness:0.16,metalness:0.08,transparent:!0,opacity:0.94,emissive:new De(b.water.color),emissiveIntensity:0.06});let T=new te(new rn(g.hw*2,g.hd*2),io);T.rotation.set(-Math.PI/2,0,0);let F=new Ft;F.add(T),F.position.set(g.cxr,0.1,g.cyr),F.rotation.y=-g.ang,T.receiveShadow=!0,f.add(F);let G=new _e({color:"#9a968c",roughness:0.95}),U=new te(new ke(g.hw*2,1.1,5),G);U.position.set(0,0.35,g.hd-2.5),U.receiveShadow=!0,F.add(U);let V=new te(new ke(g.hw*2,0.24,0.7),new _e({color:"#e8e4da",roughness:0.8}));V.position.set(0,0.95,g.hd-0.4),F.add(V);let q=Math.round(b.water.boats*nr);if(q>0){let J=new Ft,he=new Ht(zn,new _e({color:"#ffffff",roughness:0.55}),q),ye=new Ht(zn,new _e({color:"#f2f0ea",roughness:0.6}),q),Ce=new Ht(mc,new _e({color:"#6a707c",roughness:0.5,metalness:0.4}),q),z=new rn(1,1);z.translate(0.5,0.5,0);let K=new Ht(z,new _e({color:"#f6f2e8",roughness:0.85,side:Pn}),q),ee=["#f2f0ea","#2a5a8c","#c0392f","#e8e4da","#1d4e79","#d8d5cc","#27a79c"],me=Math.cos(g.ang),Fe=Math.sin(g.ang);for(let Ge=0;Ge<q;Ge++){let Ie=Ge<q*0.7,$e=(M()*2-1)*g.hw*0.92,ot=Ie?g.hd-9-M()*16:(M()*2-1)*g.hd*0.72,pt=g.cxr+$e*me-ot*Fe,yt=g.cyr+$e*Fe+ot*me,Ct=6.5+M()*8,Pt=Ie?-g.ang+(M()-0.5)*0.25:M()*Math.PI*2;at.position.set(pt,0.55,yt),at.rotation.set(0,Pt,0),at.scale.set(Ct,1.15,2.4+M()*0.9),at.updateMatrix(),he.setMatrixAt(Ge,at.matrix),he.setColorAt(Ge,new De(ee[Ge%ee.length])),at.position.y=1.45,at.scale.set(Ct*0.42,0.95,1.9),at.updateMatrix(),ye.setMatrixAt(Ge,at.matrix);let Qt=6+M()*5;at.position.y=1+Qt/2,at.scale.set(0.16,Qt,0.16),at.updateMatrix(),Ce.setMatrixAt(Ge,at.matrix),at.position.y=1.2,at.scale.set(Ct*0.34,Qt*0.82,1),at.updateMatrix(),K.setMatrixAt(Ge,at.matrix)}J.add(he,ye,Ce,K),f.add(J),fn.boats=J}}if(b.nearBuildings){let g=b.nearBuildings,v=g.stepM/nr,T=Math.max(2,Math.round(v/i.total*A)),F=[];for(let G=0;G<A;G+=T)for(let U of[-1,1]){if(sr(G,U)||M()>0.82)continue;let V=15+M()*15,q=13+M()*12,J=g.h[0]+M()*(g.h[1]-g.h[0]);for(let he of[27,34,43,54]){let ye=U*he,[Ce,z]=w(G,ye);if(!nt(G,ye,V/2,-q/2,q/2,20))continue;if(Te(Ce,z,Math.max(V,q)/2)||fe(Ce,z,Math.max(V,q)/2))continue;if(!ir(Ce,z,Math.max(V,q)/2))continue;F.push({x:Ce,y:z,base:Pi(G,he,Ce,z),rotY:-X(G)+(M()-0.5)*0.12,w:V,h:J,d:q});break}}if(F.length>0){let G=new Ht(zn,de,F.length),U=new Ht(zn,new _e({color:"#7a766c",roughness:0.9}),F.length);F.forEach((V,q)=>{at.position.set(V.x,V.base+V.h/2,V.y),at.rotation.set(0,V.rotY,0),at.scale.set(V.w,V.h,V.d),at.updateMatrix(),G.setMatrixAt(q,at.matrix),G.setColorAt(q,new De(g.palette[q%g.palette.length])),at.position.y=V.base+V.h+0.5,at.scale.set(V.w*0.82,1,V.d*0.82),at.updateMatrix(),U.setMatrixAt(q,at.matrix)}),G.castShadow=u!=="low",G.receiveShadow=!0,f.add(G,U)}}if(b.landmark==="ferris"){let g=ro([0.2,0.42,0.64,0.84,0.08],[72,88,104,62],34)??ro([0.3,0.55,0.78],[58,70],26);if(g){let v=g.offAbs>=70?25:19,T=v+4.5,F=new Ft,G=new _e({color:"#d8dde4",roughness:0.4,metalness:0.55}),U=new _e({color:"#c8102e",roughness:0.5});for(let ee of[-3.2,3.2])so([-v*0.58,0,ee],[0,T,0],0.42,G,F),so([v*0.58,0,ee],[0,T,0],0.42,G,F),so([-v*0.4,T*0.42,ee],[v*0.4,T*0.42,ee],0.18,G,F);let V=new te(new ke(v*1.5,0.7,11),new _e({color:"#8f8c82",roughness:0.95}));V.position.y=0.35,V.receiveShadow=!0,F.add(V);let q=new te(new ke(5,3,4),U);q.position.set(v*0.62,1.5,5.5),q.castShadow=u!=="low",F.add(q);let J=new Ft;J.position.y=T;let he=new te(new Kn(v,0.34,8,48),G);he.castShadow=u!=="low",J.add(he);let ye=new te(new Kn(v*0.7,0.2,8,40),G);J.add(ye);for(let ee=0;ee<12;ee++){let me=ee/12*Math.PI*2;so([0,0,0],[Math.cos(me)*v,Math.sin(me)*v,0],0.13,G,J)}let Ce=new te(new on(1.5,1.5,7.6,14),U);Ce.rotation.x=Math.PI/2,J.add(Ce),F.add(J);let z=["#c8102e","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea","#ff87bc","#64c4ff"],K=u==="low"?10:16;for(let ee=0;ee<K;ee++){let me=new te(new ke(3.1,2.7,3.1),new _e({color:z[ee%z.length],roughness:0.5,emissive:new De("#ffd98a"),emissiveIntensity:0.12}));me.castShadow=u!=="low",F.add(me),fn.cabins.push({m:me,ph:ee/K*Math.PI*2})}F.position.set(g.x,Pi(g.idx,g.offAbs,g.x,g.y),g.y),F.rotation.y=g.side>0?-X(g.idx):Math.PI-X(g.idx),f.add(F),fn.ferrisWheel=J,fn.ferrisR=v,fn.ferrisHubY=T}}else if(b.landmark==="hangars"){if(ue){let G=ue,U=en((J,he)=>{J.fillStyle="#3c3c44",J.fillRect(0,0,he,he);for(let ye=0;ye<5000;ye++){let Ce=48+Math.floor(M()*36);J.fillStyle=`rgb(${Ce},${Ce},${Ce+5})`,J.fillRect(M()*he,M()*he,2,2)}J.fillStyle="#e8e4da",J.fillRect(0,6,he,5),J.fillRect(0,he-11,he,5);for(let ye=8;ye<he;ye+=42)J.fillRect(ye,he/2-3,24,6);for(let ye=0;ye<6;ye++)J.fillRect(10,18+ye*36,34,14)},1,256);U.repeat.set(Math.max(3,G.hw/60),1);let V=new te(new rn(G.hw*2,G.hd*2),new _e({map:U,roughness:0.95}));V.rotation.set(-Math.PI/2,0,0);let q=new Ft;q.add(V),q.position.set(G.cxr,0.06,G.cyr),q.rotation.y=-G.ang,V.receiveShadow=!0,f.add(q)}let g=new _e({color:"#7c828c",roughness:0.75,metalness:0.25}),v=new _e({color:"#5d646e",roughness:0.65,metalness:0.35}),T=new _e({color:"#3a4048",roughness:0.7,metalness:0.3}),F=0;for(let G of[0.16,0.38,0.6,0.82]){if(F>=3)break;let U=ro([G],[118,145,175,98],30);if(!U)continue;let V=new Ft,q=new te(new ke(36,7,27),g);q.position.y=3.5,q.castShadow=u!=="low",q.receiveShadow=!0,V.add(q);let J=new te(new on(13.5,13.5,36,16),v);J.rotation.z=Math.PI/2,J.scale.set(1,1,0.52),J.position.y=6.4,J.castShadow=u!=="low",V.add(J);let he=new te(new ke(26,6.4,0.4),T);he.position.set(0,3.2,-13.6),V.add(he);for(let ye=-2;ye<=2;ye++){let Ce=new te(new ke(0.35,6.4,0.5),g);Ce.position.set(ye*5.2,3.2,-13.65),V.add(Ce)}if(V.position.set(U.x,Pi(U.idx,U.offAbs,U.x,U.y),U.y),V.rotation.y=-X(U.idx)+(U.side>0?0:Math.PI),f.add(V),F++,F===1){let ye=new Ft,Ce=new te(new ke(4.2,17,4.2),g);Ce.position.y=8.5,Ce.castShadow=u!=="low",ye.add(Ce);let z=new te(new ke(7.5,3.2,7.5),new _e({color:"#22303f",roughness:0.25,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.3}));z.position.y=18.6,ye.add(z);let K=new te(new ke(8.4,0.5,8.4),v);if(K.position.y=20.4,ye.add(K),ye.position.set(U.x+30,Pi(U.idx,U.offAbs,U.x,U.y),U.y+14),Ae(ye.position.x,ye.position.z,42)>=41&&!Te(ye.position.x,ye.position.z,8))f.add(ye)}}}else if(b.landmark==="banking"){let g=ro([0.24,0.5,0.74,0.05],[125,150,175,110],66);if(g){let v=new Ft,T=new _e({color:"#8a877e",roughness:0.95}),F=new _e({color:"#6e6b62",roughness:0.95}),G=u==="low"?16:26,U=58,V=new Ht(zn,T,G),q=new Ht(zn,new _e({color:"#c8102e",roughness:0.7}),G);for(let J=0;J<G;J++){let he=-1.05+J/(G-1)*2.1,ye=Math.sin(he)*58,Ce=(Math.cos(he)-1)*58,z=5.5+Math.cos(he*0.8)*1.6;if(at.position.set(ye,z,Ce),at.rotation.order="YXZ",at.rotation.set(0,-he,0.52),at.scale.set(121.80000000000001/G+0.6,0.85,13.5),at.updateMatrix(),V.setMatrixAt(J,at.matrix),at.position.set(ye-Math.cos(he)*5.4,z+3.1,Ce+Math.sin(he)*5.4),at.scale.set(121.80000000000001/G+0.6,0.7,0.8),at.updateMatrix(),q.setMatrixAt(J,at.matrix),J%4===0){let K=new te(new ke(1.6,z,1.6),F);K.position.set(ye,z/2-0.4,Ce),v.add(K)}}at.rotation.order="XYZ",V.castShadow=u!=="low",V.receiveShadow=!0,v.add(V,q),v.position.set(g.x,Pi(g.idx,g.offAbs,g.x,g.y),g.y),v.rotation.y=-X(g.idx)+(g.side>0?0:Math.PI),f.add(v)}}else if(b.landmark==="dunes"){let g=Math.round(95*nr),v=new Ht(new fs(1,12,8),new _e({color:"#ffffff",roughness:1}),g),T=0;for(let F=0;F<g*9&&T<g;F++){let G=Math.floor(M()*A),U=M()>0.5?1:-1;if(sr(G,U))continue;let V=34+M()*85,[q,J]=w(G,U*V),he=7+M()*11,ye=5+M()*8;if(Ae(q,J,40)<16.5+Math.max(he,ye)*0.8)continue;if(Te(q,J,2)||!ir(q,J,he))continue;let Ce=1.6+M()*3.2;at.position.set(q,Pi(G,V,q,J)-Ce*0.32,J),at.rotation.set(0,M()*Math.PI,0),at.scale.set(he,Ce,ye),at.updateMatrix(),v.setMatrixAt(T,at.matrix),v.setColorAt(T,new De(["#d8c69a","#cdb586","#e2d0a4","#c4ae7c"][T%4])),T++}v.count=T,v.receiveShadow=!0,f.add(v)}if(b.palms>0){let g=Math.round(b.palms*nr),v=en((V,q)=>{V.clearRect(0,0,q,q),V.strokeStyle="#3c7038",V.lineWidth=5,V.beginPath(),V.moveTo(4,q/2),V.lineTo(q-4,q/2),V.stroke(),V.lineWidth=3;for(let J=14;J<q-6;J+=11){let he=34*(1-J/(q*1.5));V.strokeStyle=J%22?"#478544":"#356b34",V.beginPath(),V.moveTo(J,q/2),V.lineTo(J+16,q/2-he),V.stroke(),V.beginPath(),V.moveTo(J,q/2),V.lineTo(J+16,q/2+he),V.stroke()}});v.repeat.set(1,1);let T=new rn(4.4,1.5);T.translate(2.2,0,0);let F=new Ht(new on(0.16,0.3,1,7),new _e({color:"#8a7256",roughness:1}),g),G=new Ht(T,new _e({map:v,alphaTest:0.35,side:Pn,roughness:1}),g*7),U=0;for(let V=0;V<g*12&&U<g;V++){let q=Math.floor(M()*A),J=M()>0.5?1:-1;if(sr(q,J))continue;let he=23+M()*58,[ye,Ce]=w(q,J*he);if(Ae(ye,Ce,21)<20.5||Te(ye,Ce,1)||!ir(ye,Ce,3))continue;let z=6.5+M()*4.5,K=0.06+M()*0.14,ee=M()*Math.PI*2,me=Pi(q,he,ye,Ce);at.position.set(ye,me+z/2,Ce),at.rotation.order="YXZ",at.rotation.set(0,ee,K),at.scale.set(1,z,1),at.updateMatrix(),F.setMatrixAt(U,at.matrix);let Fe=ye-Math.sin(K)*(z/2)*Math.cos(ee)*2*0.5,Ge=Ce+Math.sin(K)*(z/2)*Math.sin(ee)*2*0.5,Ie=me+Math.cos(K)*z;for(let $e=0;$e<7;$e++){at.position.set(Fe,Ie,Ge),at.rotation.set(0,ee+$e/7*Math.PI*2+M()*0.3,-0.38-M()*0.3);let ot=0.85+M()*0.45;at.scale.set(ot,ot,ot),at.updateMatrix(),G.setMatrixAt(U*7+$e,at.matrix)}U++}at.rotation.order="XYZ",F.count=U,G.count=U*7,F.castShadow=u==="high",f.add(F,G)}if(b.cactus){let g=Math.round(70*nr),v=new _e({color:"#ffffff",roughness:0.9}),T=new Ht(new $s(0.42,1,3,8),v,g),F=new Ht(new $s(0.26,1,3,8),v,g*2),G=0;for(let U=0;U<g*12&&G<g;U++){let V=Math.floor(M()*A),q=M()>0.5?1:-1;if(sr(V,q))continue;let J=24+M()*72,[he,ye]=w(V,q*J);if(Ae(he,ye,21)<20.5||Te(he,ye,1)||!ir(he,ye,3))continue;let Ce=2.2+M()*2.6,z=M()*Math.PI*2,K=Pi(V,J,he,ye),ee=new De(["#3e7038","#478544","#356b34","#528c44"][G%4]);at.position.set(he,K+Ce/2,ye),at.rotation.set(0,z,0),at.scale.set(1,Ce/1.84,1),at.updateMatrix(),T.setMatrixAt(G,at.matrix),T.setColorAt(G,ee);for(let me=0;me<2;me++){let Fe=me===0?1:-1,Ge=he+Math.cos(z)*Fe*0.72,Ie=ye-Math.sin(z)*Fe*0.72;at.position.set(Ge,K+Ce*(0.52+me*0.16),Ie),at.scale.set(1,Ce*0.42/1.52,1),at.updateMatrix(),F.setMatrixAt(G*2+me,at.matrix),F.setColorAt(G*2+me,ee)}G++}T.count=G,F.count=G*2,T.castShadow=u==="high",f.add(T,F)}let oo=Math.round((u==="low"?150:400)*b.treeDensity),ao=new Ht(new on(0.2,0.34,2.8,6),new _e({color:"#ffffff",roughness:1}),oo),rr=new Ht(new qr(2.3,7.5,8),new _e({color:"#ffffff",roughness:1}),oo),or=new Ht(new fa(1.85,1),new _e({color:"#ffffff",roughness:1,flatShading:!0}),oo),gt=new Bt,Qn=0,bc=b.canopy;for(let g=0;g<oo;g++){let v=0,T=0,F=0,G=!1;for(let he=0;he<14&&!G;he++){F=Math.floor(M()*A);let ye=(M()>0.5?1:-1)*(b.treeOff[0]+M()*(b.treeOff[1]-b.treeOff[0]));[v,T]=w(F,ye),G=Ae(v,T,21)>=20.5&&!Te(v,T,2)&&!fe(v,T,2)}if(!G)continue;let U=(0.7+M()*1.05)*b.treeH,V=oe(F,40),q=M()>b.pineShare;gt.position.set(v,V+1.4*U,T),gt.scale.set(U,U,U),gt.rotation.set(0,M()*Math.PI,(M()-0.5)*0.05),gt.updateMatrix(),ao.setMatrixAt(Qn,gt.matrix),ao.setColorAt(Qn,new De(["#4a3626","#5a4230","#3e2e20"][Qn%3]));let J=new De(bc[Math.floor(M()*bc.length)]);gt.position.set(v,V+(q?4.6:6)*U,T),gt.scale.set(U*(q?1.25:1),U*(q?0.62:1),U*(q?1.25:1)),gt.rotation.set(0,M()*Math.PI,0),gt.updateMatrix(),rr.setMatrixAt(Qn,gt.matrix),rr.setColorAt(Qn,J),gt.position.set(v+(M()-0.5)*1.2*U,V+(q?6.1:8.6)*U,T+(M()-0.5)*1.2*U),gt.scale.set(U*(q?0.95:0.55),U*(q?0.8:0.9),U*(q?0.95:0.55)),gt.rotation.set(M()*0.6,M()*Math.PI,M()*0.6),gt.updateMatrix(),or.setMatrixAt(Qn,gt.matrix),or.setColorAt(Qn,J.clone().multiplyScalar(1.18)),Qn++}ao.count=Qn,rr.count=Qn,or.count=Qn,rr.castShadow=u==="high",or.castShadow=u==="high";let ar=new Ft;ar.add(ao),ar.add(rr),ar.add(or),f.add(ar);let vc=new _e({color:"#2a2a33",emissive:new De("#dfeaff"),emissiveIntensity:0}),Ec=b.floodCount,Zi=[];for(let g=0;g<Ec;g++){let v=Math.floor(g/Ec*A),T=g%2?1:-1;for(let F of[T,-T]){let G=!1;for(let U of[19.5,23,27]){let[V,q]=w(v,F*U);if(Ae(V,q,18)<17.5)continue;Zi.push({idx:v,x:V,y:q,side:F}),G=!0;break}if(G)break}}let lo=new Ht(new on(0.16,0.22,15,6),Ut,Math.max(1,Zi.length)),va=new Ht(new ke(2.6,1.1,0.35),vc,Math.max(1,Zi.length));Zi.forEach((g,v)=>{gt.position.set(g.x,oe(g.idx,20)+b.floodH/2,g.y),gt.scale.set(1,b.floodH/15,1),gt.rotation.set(0,-X(g.idx),0),gt.updateMatrix(),lo.setMatrixAt(v,gt.matrix),gt.position.y=oe(g.idx,20)+b.floodH-0.4,gt.scale.set(1,1,1),gt.updateMatrix(),va.setMatrixAt(v,gt.matrix)}),lo.count=Zi.length,va.count=Zi.length,f.add(lo),f.add(va);let lr=(g,v,T,F="#16161d",G="#f2f0ea")=>{let U=Math.floor(g*A)%A,V=0,q=0,J=!1,he=v;for(let Ie of[v,-v])if([V,q]=w(U,Ie),Ae(V,q,16)>=15){J=!0,he=Ie;break}if(!J)return;let ye=Math.max(oe(U,Math.abs(he)),ce(U)-0.5),Ce=X(U),z=-Math.cos(Ce)-Math.sin(Ce)*Math.sign(he)*-0.35,K=-Math.sin(Ce)+Math.cos(Ce)*Math.sign(he)*-0.35,ee=Math.atan2(z,K),me=new Ft;for(let Ie of[-1.15,1.15]){let $e=new te(new ke(0.16,3.6,0.16),Ut);$e.position.set(Ie,1.8,-0.14),me.add($e)}let Fe=new te(new ke(3.5,1.85,0.12),new _e({color:"#22242c",roughness:0.6}));Fe.position.set(0,4.35,-0.07),Fe.castShadow=!0,me.add(Fe);let Ge=Ki(T,F,G,3.4,1.75);Ge.position.set(0,4.35,0.01),me.add(Ge),me.position.set(V,ye,q),me.rotation.y=ee,f.add(me)};lr(0.3333333333333333,15.8,"S2"),lr(0.6666666666666666,15.8,"S3"),lr(0.995,15.8,"S1");let Sc=[...i.corners??[]].sort((g,v)=>g.apexKmh-v.apexKmh).slice(0,6).map((g)=>({i:g.index,sign:g.sign}));for(let g of Sc)for(let[v,T]of[[150,"150"],[100,"100"],[50,"50"]]){let F=Math.round(v/i.total*A);lr(((g.i-F)%A+A)%A/A,-g.sign*15.8,T,"#f2f0ea","#16161d")}if(i.drsZone){let g=-9999;i.drsZone.forEach((v,T)=>{let F=i.drsZone?.[(T-1+A)%A];if(v&&!F&&T-g>A*0.1)g=T,lr(T/A,15.8,"DRS","#0d3d24","#2fbf71")})}let Tc=[];{let g=(z,K,ee)=>tr.every(([me,Fe,Ge])=>Math.hypot(me-z,Fe-K)>Ge+ee),v=(z,K)=>K<0&&(z<A*0.1||z>A*0.9);[[0.09,1],[0.21,-1],[0.34,1],[0.47,-1],[0.6,1],[0.73,-1],[0.86,1],[0.96,1]].forEach(([z,K],ee)=>{let me=Math.floor(z*A)%A;for(let Fe of[K,-K]){if(v(me,Fe))continue;let Ge=!1;for(let Ie of[19.5,22.5,26]){let $e=Fe*Ie,[ot,pt]=w(me,$e);if(!nt(me,$e,2.9,-1.4,1.4,16.8))continue;if(!g(ot,pt,3))continue;let yt=new Ft,Ct=new te(new ke(3.1,2.4,2.7),new _e({color:"#7a766c",roughness:0.95}));Ct.position.y=-0.9,yt.add(Ct);let Pt=new te(new ke(2.8,2.35,2.4),new _e({color:"#e6e1d4",roughness:0.85}));Pt.position.y=1.18,Pt.castShadow=!0,yt.add(Pt);let Qt=new te(new ke(2.5,0.85,0.14),new _e({color:"#1d2a38",roughness:0.25,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.18}));Qt.position.set(0,1.62,-1.22),yt.add(Qt);let Gt=new te(new ke(3.3,0.22,2.9),new _e({color:"#e8641c",roughness:0.65}));Gt.position.y=2.48,Gt.castShadow=!0,yt.add(Gt);let pn=Ki(`M${ee+1}`,"#16161d","#f47600",1.1,0.62);pn.rotation.y=Math.PI,pn.position.set(0,0.72,-1.24),yt.add(pn);let kn=new te(new on(0.04,0.04,3.4,6),Ut);kn.position.set(1.7,1.7,-0.9),yt.add(kn);let ni=new te(new rn(1.05,0.65),new _e({color:"#f47600",roughness:0.85,side:Pn}));ni.position.set(2.24,3.05,-0.9),ni.rotation.y=0.4,yt.add(ni),yt.position.set(ot,oe(me,Ie),pt),yt.rotation.y=-X(me)+($e>0?0:Math.PI),f.add(yt),Ge=!0;break}if(Ge)break}});let F=en((z,K)=>{z.fillStyle="#0d1017",z.fillRect(0,0,K,K),z.fillStyle="#e10600",z.fillRect(14,14,74,34),z.fillStyle="#ffffff",z.font="bold 24px sans-serif",z.textAlign="center",z.fillText("LIVE",51,39);let ee=["#e10600","#3671c6","#f47600","#27a79c","#ffd12e","#e8e4da","#64c4ff","#ff87bc"];for(let me=0;me<8;me++)z.fillStyle="rgba(255,255,255,0.09)",z.fillRect(14,64+me*22,118,17),z.fillStyle=ee[me],z.fillRect(14,64+me*22,7,17),z.fillStyle="rgba(255,255,255,0.75)",z.fillRect(30,70+me*22,52-me*4,6);z.strokeStyle="#f2f0ea",z.lineWidth=5,z.beginPath(),z.moveTo(168,196),z.bezierCurveTo(160,120,210,66,238,96),z.bezierCurveTo(262,122,226,150,240,186),z.bezierCurveTo(248,208,196,216,168,196),z.stroke(),z.fillStyle="#e10600",z.beginPath(),z.arc(206,84,7,0,7),z.fill(),z.fillStyle="rgba(255,255,255,0.85)",z.font="bold 19px sans-serif",z.textAlign="left",z.fillText("F1 ANALYSIS",150,36)});for(let[z,K]of[[0.17,1],[0.44,-1],[0.7,1]]){let ee=Math.floor(z*A)%A;for(let me of[K,-K]){if(v(ee,me))continue;let Fe=!1;for(let Ge of[27,31,36]){let Ie=me*Ge,[$e,ot]=w(ee,Ie);if(!nt(ee,Ie,4.8,-0.6,0.6,23))continue;if(!g($e,ot,4))continue;let pt=new Ft;for(let Gt of[-3.4,3.4]){let pn=new te(new ke(0.42,8.6,0.42),Ut);pn.position.set(Gt,2.6,0.5),pn.castShadow=!0,pt.add(pn)}let yt=new _e({map:F,roughness:0.4,emissive:new De("#ffffff"),emissiveMap:F,emissiveIntensity:0.5});Tc.push(yt);let Ct=new _e({color:"#16181f",roughness:0.6}),Pt=new te(new ke(9.4,5.3,0.4),[Ct,Ct,Ct,Ct,Ct,yt]);Pt.position.y=7.4,Pt.castShadow=!0,pt.add(Pt);let Qt=Ki("F1 ANALYSIS","#101014","#f2f0ea",6.4,0.85);Qt.rotation.y=Math.PI,Qt.position.set(0,4.35,-0.24),pt.add(Qt),pt.position.set($e,oe(ee,Ge),ot),pt.rotation.y=-X(ee)+(Ie>0?0:Math.PI),f.add(pt),Fe=!0;break}if(Fe)break}}let U=Math.max(2,Math.round((u==="low"?30:20)/i.total*A)),V=[];for(let z=0;z<A;z+=U)for(let K of[-1,1]){if(!b.hedge||v(z,K)||M()>0.62)continue;let[ee,me]=w(z,K*17.6),Fe=X(z);if(Ae(ee,me,18)<16.4)continue;if(Ae(ee+Math.cos(Fe)*7.5,me+Math.sin(Fe)*7.5,18)<15.9)continue;if(Ae(ee-Math.cos(Fe)*7.5,me-Math.sin(Fe)*7.5,18)<15.9)continue;if(!g(ee,me,-4))continue;V.push({idx:z,x:ee,y:me})}let q=new Ht(new fs(1,10,7),new _e({color:"#ffffff",roughness:1}),Math.max(1,V.length));V.forEach((z,K)=>{gt.position.set(z.x,oe(z.idx,17.6)+0.62,z.y),gt.rotation.set(0,-X(z.idx),0),gt.scale.set(5.4+M()*2.2,0.95+M()*0.4,1.15+M()*0.4),gt.updateMatrix(),q.setMatrixAt(K,gt.matrix),q.setColorAt(K,new De(b.hedgeCols[K%b.hedgeCols.length]))}),q.count=V.length,q.castShadow=u!=="low",q.receiveShadow=!0,f.add(q);let J=Math.round((u==="low"?85:210)*(b.hedge?1:0.7)),he=new Ht(new Yr(1,18),new _e({color:"#ffffff",roughness:1,transparent:!0,opacity:0.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),J),ye=0;for(let z=0;z<J*5&&ye<J;z++){let K=Math.floor(M()*A),ee=19+M()*52,[me,Fe]=w(K,(M()>0.5?1:-1)*ee),Ge=3+M()*6,Ie=2.2+M()*4.5;if(Ae(me,Fe,30)<15.4+Math.max(Ge,Ie))continue;if(Te(me,Fe,Math.max(Ge,Ie))||fe(me,Fe,Math.max(Ge,Ie)))continue;gt.position.set(me,oe(K,ee)+0.05,Fe),gt.rotation.set(-Math.PI/2,0,M()*Math.PI),gt.scale.set(Ge,Ie,1),gt.updateMatrix(),he.setMatrixAt(ye,gt.matrix),he.setColorAt(ye,new De(b.patchCols[ye%b.patchCols.length])),ye++}he.count=ye,he.renderOrder=1,f.add(he);let Ce=en((z,K)=>{z.clearRect(0,0,K,K);for(let ee=0;ee<110;ee++){let me=K*(0.14+M()*0.72),Fe=(M()-0.5)*K*0.34,Ge=K*(0.06+M()*0.4);z.strokeStyle=["#3d6b34","#4d7f3e","#5d8a42","#2f5c30","#6b9448"][ee%5],z.lineWidth=3,z.beginPath(),z.moveTo(me,K),z.quadraticCurveTo(me+Fe*0.3,K*0.6,me+Fe,Ge),z.stroke()}for(let ee=0;ee<16;ee++)z.fillStyle=["#f2ecd8","#e8c854","#e8a8c8"][ee%3],z.beginPath(),z.arc(K*(0.16+M()*0.68),K*(0.18+M()*0.42),3.2,0,7),z.fill()});Ce.repeat.set(1,1);{let z=Math.round((u==="low"?500:950)*b.tuftMul),K=new rn(1.15,0.62);K.translate(0,0.31,0);let ee=new _e({map:Ce,alphaTest:0.42,side:Pn,roughness:1}),me=new Ht(K,ee,z),Fe=new Ht(K,ee,z),Ge=b.tuftTint,Ie=0;for(let $e=0;$e<z*6&&Ie<z;$e++){let ot=Math.floor(M()*A),pt=M()>0.5?1:-1;if(v(ot,pt))continue;let yt=15.6+M()*20,[Ct,Pt]=w(ot,pt*yt);if(Ae(Ct,Pt,17)<15.1)continue;if(Te(Ct,Pt,1)||fe(Ct,Pt,1))continue;if(!g(Ct,Pt,2))continue;let Qt=Math.max(oe(ot,yt),Be(Ct,Pt,yt))-0.04,Gt=0.9+M()*0.8,pn=M()*Math.PI,kn=new De(Ge[Math.floor(M()*Ge.length)]);for(let[ni,Qi]of[[me,0],[Fe,Math.PI/2]])gt.position.set(Ct,Qt,Pt),gt.rotation.set(0,pn+Qi,0),gt.scale.set(Gt,0.7+M()*0.45,Gt),gt.updateMatrix(),ni.setMatrixAt(Ie,gt.matrix),ni.setColorAt(Ie,kn);Ie++}me.count=Ie,Fe.count=Ie,me.receiveShadow=!0,Fe.receiveShadow=!0,f.add(me),f.add(Fe)}{let z=u==="low"?70:130,K=new Ht(new Yr(1,20),new _e({color:"#ffffff",roughness:1,transparent:!0,opacity:0.15,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),z),ee=0;for(let me=0;me<z*7&&ee<z;me++){let Fe=Math.floor(M()*A),Ge=34+M()*72,[Ie,$e]=w(Fe,(M()>0.5?1:-1)*Ge),ot=16+M()*19,pt=3+M()*2.4,yt=Ae(Ie,$e,90);if(yt<16+ot/2)continue;if(Te(Ie,$e,ot/2)||fe(Ie,$e,ot/2))continue;if(!g(Ie,$e,0))continue;let Ct=Math.max(oe(Fe,Ge),Be(Ie,$e,yt))-0.02;gt.position.set(Ie,Ct+0.05,$e),gt.rotation.set(-Math.PI/2,0,M()*Math.PI),gt.scale.set(ot/2,pt/2,1),gt.updateMatrix(),K.setMatrixAt(ee,gt.matrix),K.setColorAt(ee,new De(b.stripCols[ee%b.stripCols.length])),ee++}K.count=ee,K.renderOrder=1,f.add(K)}}let Ea=u==="low"?350:1100,co=new Float32Array(Ea*3);for(let g=0;g<Ea;g++)co[g*3]=(M()-0.5)*100,co[g*3+1]=M()*36,co[g*3+2]=(M()-0.5)*100;let Sa=new Yt;Sa.setAttribute("position",new Kt(co,3));let ho=new ds(Sa,new us({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));ho.visible=!1,f.add(ho);let cr=260,ui=new Float32Array(cr*3),uo=new Float32Array(cr*3),hr=new Float32Array(cr);ui.fill(-999);let Ta=new Yt;Ta.setAttribute("position",new Kt(ui,3));let wa=new us({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),Jd=new ds(Ta,wa);f.add(Jd);let Aa=0,wc=(g,v,T,F,G,U)=>{let V=Aa;Aa=(Aa+1)%cr,ui.set([g,v,T],V*3),uo.set([F,G,U],V*3),hr[V]=0.9},Ra=240,ur=new Ht(new rn(2.4,0.42),new vn({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),Ra);ur.rotation.x=0;let Ca=0,Pa=0;for(let g=0;g<Ra;g++)gt.position.set(0,-10,0),gt.scale.set(1,1,1),gt.rotation.set(-Math.PI/2,0,0),gt.updateMatrix(),ur.setMatrixAt(g,gt.matrix);f.add(ur);let ln=_a(c.current.design.body,c.current.design.stripe,c.current.design.wing,!1,c.current.design.number,c.current.design.era??"2026",c.current.design.pattern??"classic");f.add(ln.group);let Nn=null,Ii=new Ft,Ac=[];for(let g=0;g<8;g++){let v=new te(new $s(0.26,0.85,3,8),new _e({color:g%2?"#23232c":"#c8102e",roughness:0.8}));v.position.set(-3+g*0.9,0.85,g%2?2.2:-2.2),v.castShadow=!0,Ii.add(v),Ac.push(v);let T=new te(new on(0.36,0.36,0.5,14),new _e({color:"#0b0b0d",roughness:0.95}));T.position.set(-3+g*0.9,0.25,g%2?3.1:-3.1),Ii.add(T)}Ii.visible=!1,f.add(Ii);let Ia=new hn(50,3.8,0.3,900),ei=_a("#2e7fd9","#bfe0ff","#1d4e79",!0,c.current.design.number,c.current.design.era??"2026",c.current.design.pattern??"classic");ei.group.visible=!1,f.add(ei.group);let La=new Map,Fa=!1,Rc=[],Zd={leafsDark:{color:b.leafDark,map:null},leafsGreen:{color:b.leafGreen,map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},Cc=(g)=>{let v=g.clone(),T=Zd[v.name];if(T?.color)v.color.set(T.color);if(T&&T.map===null)v.map=null;if(T?.emissive)v.emissive.set(T.emissive),v.emissiveIntensity=0,Rc.push(v);if(v.name==="net")v.alphaTest=0.3,v.side=Pn,v.depthWrite=!0;return v.roughness=Math.max(v.roughness,0.85),v.metalness=0,v},ti=(g,v,T=!1)=>{if(v.length===0)return;g.updateMatrixWorld(!0);let F=new Ln().setFromObject(g),G=F.getCenter(new H),U=F.getSize(new H);g.traverse((V)=>{let q=V;if(!q.isMesh)return;let J=q.geometry.clone();J.applyMatrix4(q.matrixWorld),J.translate(-G.x,-F.min.y,-G.z);let he=new Ht(J,Cc(q.material),v.length),ye=new vt,Ce=new Rn,z=new Yn;if(v.forEach((K,ee)=>{if(z.set(0,K.rotY,K.flat?Math.PI/2:0),Ce.setFromEuler(z),ye.compose(new H(K.x,K.y,K.z),Ce,new H(K.scale[0]/U.x,K.scale[1]/U.y,K.scale[2]/U.z)),he.setMatrixAt(ee,ye),K.tint)he.setColorAt(ee,new De(K.tint))}),he.castShadow=T,he.receiveShadow=!0,he.instanceMatrix.needsUpdate=!0,he.instanceColor)he.instanceColor.needsUpdate=!0;f.add(he)})},z_=(g,v,T,F,G,U,V)=>{let q=new Ln().setFromObject(g),J=q.getCenter(new H),he=q.getSize(new H),ye=g.clone(!0);ye.traverse((z)=>{let K=z;if(!K.isMesh)return;K.castShadow=!0,K.receiveShadow=!0,K.material=Cc(K.material)});let Ce=new Ft;return ye.position.set(-J.x,-q.min.y,-J.z),Ce.add(ye),Ce.scale.set(V[0]/he.x,V[1]/he.y,V[2]/he.z),Ce.position.set(T,F,G),Ce.rotation.y=U,v.add(Ce),Ce},Da=(g,v)=>{if(!tr.every(([V,q,J])=>Math.hypot(V-g,q-v)>J))return!1;let T=g-Ri[0],F=v-Ri[1],G=T*Math.cos(Ci)+F*Math.sin(Ci),U=-T*Math.sin(Ci)+F*Math.cos(Ci);if(Math.abs(G)<92&&U<-17&&U>-42)return!1;return Math.hypot(T,F)>55},Oa=u==="low",jd=new uc,Qd=async(g)=>(await jd.loadAsync(w_(g))).scene;(async()=>{let g=[[Pd,(ee)=>ti(ee,v.pine,u==="high")],[Id,(ee)=>ti(ee,v.oak,u==="high")],[Ld,(ee)=>ti(ee,v.def,u==="high")],[Fd,(ee)=>ti(ee,G)],[Dd,(ee)=>ti(ee,U)],[Ud,(ee)=>ti(ee,V)],[Od,(ee)=>ti(ee,he.red)],[Nd,(ee)=>ti(ee,he.white)],[Rd,(ee)=>ti(ee,ye)],[Cd,(ee)=>ti(ee,Ce)],[Hd,(ee)=>{ti(ee,z),lo.visible=!1}]],v={pine:[],oak:[],def:[]},T=Math.round((Oa?150:385)*b.treeDensity),F=0;for(let ee=0;ee<4400*Math.max(1,b.treeDensity)&&F<T;ee++){let me=Math.floor(M()*A),Fe=M()>0.5?1:-1,[Ge,Ie]=w(me,Fe*(b.treeOff[0]+2+M()*(b.treeOff[1]-b.treeOff[0]))),$e=2+Math.floor(M()*5);for(let ot=0;ot<$e&&F<T;ot++){let pt=Ge+(M()-0.5)*20,yt=Ie+(M()-0.5)*20;if(Ae(pt,yt,21)<20||!Da(pt,yt)||Te(pt,yt,2)||fe(pt,yt,2))continue;let Ct=M(),Pt=Ct<b.pineShare?"pine":Ct<b.pineShare+b.oakShare?"oak":"def",Qt=(Pt==="pine"?8+M()*6:Pt==="oak"?6.5+M()*4.5:7+M()*5)*b.treeH,Gt=(Pt==="pine"?Qt*0.36:Qt*0.52)*(0.85+M()*0.4);v[Pt].push({x:pt,y:oe(me,34),z:yt,rotY:M()*Math.PI*2,scale:[Gt,Qt,Gt*(0.85+M()*0.3)],tint:b.glbTint[Math.floor(M()*b.glbTint.length)]}),F++}}let G=[];for(let ee=0;ee<1500&&G.length<(Oa?75:190)*b.bushMul;ee++){let me=Math.floor(M()*A),[Fe,Ge]=w(me,(M()>0.5?1:-1)*(18+M()*30));if(Ae(Fe,Ge,18)<16.5||!Da(Fe,Ge)||Te(Fe,Ge,1))continue;let Ie=1+M()*1.3;G.push({x:Fe,y:oe(me,22),z:Ge,rotY:M()*Math.PI*2,scale:[Ie*(1.5+M()*0.7),Ie,Ie*(1.5+M()*0.7)],tint:["#ffffff","#dceccf","#c8deb8","#eef0d8"][Math.floor(M()*4)]})}let U=[];for(let ee=0;ee<750&&U.length<60*b.rockMul;ee++){let me=Math.floor(M()*A),[Fe,Ge]=w(me,(M()>0.5?1:-1)*(20+M()*48));if(Ae(Fe,Ge,18)<17||!Da(Fe,Ge)||Te(Fe,Ge,1))continue;let Ie=0.7+M()*1.2;U.push({x:Fe,y:oe(me,26),z:Ge,rotY:M()*Math.PI*2,scale:[Ie*(2.2+M()*1.2),Ie,Ie*(2.6+M()*1.4)],tint:["#ffffff","#d8d2c6","#c2bcb0","#e6e0d2"][Math.floor(M()*4)]})}let V=[],q=Oa?14:9,J=Math.max(2,Math.round(q/i.total*A));for(let ee=0;ee<A;ee+=J)for(let me of[-15.5,15.5]){if(me<0&&(ee<A*0.045||ee>A*0.955))continue;let[Fe,Ge]=w(ee,me),Ie=X(ee),$e=(q+0.4)/2;if(Ae(Fe,Ge,16)<14.6)continue;if(Ae(Fe+Math.cos(Ie)*$e,Ge+Math.sin(Ie)*$e,16)<14.2)continue;if(Ae(Fe-Math.cos(Ie)*$e,Ge-Math.sin(Ie)*$e,16)<14.2)continue;V.push({x:Fe,y:oe(ee,15.5),z:Ge,rotY:-X(ee),scale:[q+0.4,3,0.25]})}let he={red:[],white:[]},ye=[],Ce=[];for(let ee of Sc){let me=-ee.sign,Fe=Math.max(1,Math.round(4.2/i.total*A)),Ge=0;for(let Ie=-9;Ie<=9;Ie++){let $e=ee.i+Ie*Fe,[ot,pt]=w($e,me*12.9);if(Ae(ot,pt,14)>=11.8)he[Ge++%2?"white":"red"].push({x:ot,y:oe($e,12.9),z:pt,rotY:-X($e),scale:[4.3,0.55,0.45]})}for(let Ie=-1;Ie<=1;Ie++){let $e=ee.i+Ie*Math.max(1,Math.round(7/i.total*A)),[ot,pt]=w($e,-me*9.4);if(Ae(ot,pt,12)>=8.6)ye.push({x:ot,y:oe($e,9.4),z:pt,rotY:M()*Math.PI,scale:[0.5,0.58,0.5]})}for(let Ie=0;Ie<5;Ie++){let $e=ee.i+(Ie-2)*Math.max(1,Math.round(3.2/i.total*A)),[ot,pt]=w($e,me*14.1);if(Ae(ot,pt,15)<12.6)continue;for(let yt=0;yt<3;yt++)Ce.push({x:ot,y:oe($e,14.1)+0.21+yt*0.42,z:pt,rotY:M()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(Ie+yt)%3]})}}let z=Zi.map((ee)=>({x:ee.x,y:oe(ee.idx,20),z:ee.y,rotY:-X(ee.idx)+(ee.side>0?Math.PI:0),scale:[2.4,b.floodH,1.3]})),K=await Promise.allSettled(g.map(async([ee,me])=>{let Fe=await Qd(ee);if(!Fa)me(Fe)}));if(!Fa&&K.some((ee)=>ee.status==="fulfilled")){if(v.pine.length+v.oak.length+v.def.length>0)ar.visible=!1;Na=""}})();let ef=(g,v)=>{let T=U_[g];f.background=new De(v&&g==="day"?"#5d6b78":T.bg);let F={day:[b.skyTop,b.skyHorizon],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[G,U]=F[g];if(qe.top.value.set(v&&g==="day"?"#54626e":G),qe.horizon.value.set(v&&g==="day"?"#93a1ab":U),xt.forEach((q,J)=>{q.opacity=(g==="night"?0.1:v?0.85:0.58)*(J===0?1:0.72),q.color.set(g==="sunset"?"#f0b28a":g==="night"?"#5a6a86":v?"#8b98a3":"#ffffff")}),g==="sunset")Oe.position.set(ae-1650,190,xe+620),Oe.scale.set(760,760,1),et.color.set("#ff8a3c"),et.opacity=v?0.12:0.95;else if(g==="night")Oe.position.set(ae+1150,780,xe-900),Oe.scale.set(240,240,1),et.color.set("#cfe0f4"),et.opacity=v?0.08:0.85;else Oe.position.set(ae+1250,640,xe+700),Oe.scale.set(560,560,1),et.color.set("#fff3d0"),et.opacity=v?0.1:0.95;let V={day:["#dfe8ff",b.hemiGround],sunset:["#8a6474","#33281f"],night:["#2c3d63","#0d1016"]};S.color.set(v&&g==="day"?"#aebac4":V[g][0]),S.groundColor.set(V[g][1]);for(let q of Tc)q.emissiveIntensity=g==="night"?1.15:g==="sunset"?0.8:0.5;Le.roughness=v?0.34:0.96,Le.metalness=v?0.32:0.02,Le.color.set(v?"#8d939e":"#ffffff"),f.fog=new sa(g==="day"&&!v?new De(b.fogDay):f.background,T.fog[0],T.fog[1]),S.intensity=T.hemi*(v?0.8:1),y.intensity=T.sun*(v?0.45:1),y.color.set(T.sunColor),m.toneMappingExposure=T.exposure,f.environmentIntensity=g==="day"?v?0.35:0.55:g==="sunset"?0.4:0.22,vc.emissiveIntensity=(g==="night"?2.4:g==="sunset"?1.1:b.floodGlow>1.4?0.35:0)*b.floodGlow;for(let q of Rc)q.emissiveIntensity=g==="night"?1.6:g==="sunset"?0.8:0.05;if(ze.emissiveIntensity=g==="day"?0.15:0.9,Mc.emissiveIntensity=g==="day"?0.15:0.85,de.emissiveIntensity=(g==="night"?0.55:g==="sunset"?0.3:0.04)*b.skylineGlow,x.intensity=g==="day"?v?0.15:0.3:g==="sunset"?0.16:0.07,x.color.set(g==="sunset"?"#e8b48f":"#cfe0f4"),C.intensity=(g==="night"?900:g==="sunset"?350:0)*b.floodGlow,io)io.emissiveIntensity=g==="night"?0.16:g==="sunset"?0.1:0.06},Na="",fo=()=>{let g=d.clientWidth||640,v=d.clientHeight||400;m.setSize(g,v,!1),E.aspect=g/v,E.updateProjectionMatrix()};if(fo(),c.current.photoRef)c.current.photoRef.current.capture=()=>{try{return m.render(f,E),m.domElement.toDataURL("image/png")}catch{return null}};let Pc=new ResizeObserver(fo);Pc.observe(d);let ji=new H(ae,60,xe+80),dr=new H(ae,1,xe),Ua=0,Ic=performance.now(),Lc="",Ha=0,po=0,Ba=0,Fc=(g)=>{Ua=requestAnimationFrame(Fc);let v=Math.min(0.05,Math.max(0,(g-Ic)/1000));Ic=g;let T=c.current,F=T.timeOfDay??"day",G=`${F}-${T.rain}`;if(G!==Na)Na=G,ef(F,T.rain);if(fn.ferrisWheel){fn.ferrisWheel.rotation.z+=v*0.055;let z=fn.ferrisWheel.rotation.z;for(let K of fn.cabins){let ee=z+K.ph;K.m.position.set(Math.cos(ee)*fn.ferrisR,fn.ferrisHubY+Math.sin(ee)*fn.ferrisR-1.9,0)}}if(fn.boats)fn.boats.position.y=Math.sin(g/1400)*0.09;if(fn.waterTex)fn.waterTex.offset.x=g/90000%1,fn.waterTex.offset.y=Math.sin(g/7000)*0.01;if((T.quality??"auto")==="auto"&&v>0){if(Ha+=v,po+=1,Ba+=v,Ba>2&&po>20){let z=po/Ha;if(z<38&&p>1){if(p=Math.max(1,p-0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),fo(),p<=1.25)m.shadowMap.enabled=!1,y.castShadow=!1}else if(z>57&&p<2)p=Math.min(2,p+0.25),m.setPixelRatio(Math.min(p,window.devicePixelRatio||1)),fo();Ha=0,po=0,Ba=0}}{let z=T.racingLineLevel??"full",K=T.racingLine!==!1;if($i.visible=K&&z!=="braking",Ms.visible=K&&z==="braking",On.vertexColors=z!=="minimal",On.color.set(z==="minimal"?"#f2f0ea":"#ffffff"),On.opacity=z==="minimal"?0.38:0.78,z!==Lc)Lc=z,On.needsUpdate=!0}let U=s.current;if(U){let z=Math.hypot(U.vx,U.vy),K=U.arc!==void 0?pe(U.arc):Re(U.x,U.y),ee=Math.atan(Math.max(-0.12,Math.min(0.12,U.grade??ve(U.arc??0))));ln.group.position.set(U.x,K+0.05,U.y),xa(ln.group,U.heading,ee,-(U.steer??0)*Math.min(0.05,z*0.0006));for(let rt of ln.frontWheels)rt.rotation.y=-(U.steer??0)*0.42;for(let rt of ln.extraFront)rt.rotation.y=-(U.steer??0)*0.42;for(let rt of ln.allWheels)rt.rotation.y+=z*v/0.36;ln.glbSpin+=z*v/0.35;for(let rt of ln.extraSpin)rt.rotation.z=-ln.glbSpin;for(let rt of ln.glbWheels){if(rt.front)rt.wrap.rotation.y=-(U.steer??0)*0.42;rt.node.rotation.x=ln.glbSpin}ln.steering.rotation.x=-(U.steer??0)*1.9,ln.drsFlap.rotation.z=U.drsOpen?0.55:0.08;let me=T.brakingRef?.current??!1;for(let rt of ln.brakeGlow)rt.emissiveIntensity+=((me&&z>12?2.6:0)-rt.emissiveIntensity)*Math.min(1,v*9);ln.rainLight.emissiveIntensity=T.rain?Math.sin(g/130)>0?3:0.2:0;let Fe=Bd[U.compound??"medium"]??"#ffd12e",Ge=U.tyreTemp??95;for(let rt of ln.compoundRings)if(rt.color.set(Fe),Ge>114)rt.emissive.set("#ff4400"),rt.emissiveIntensity=Math.min(1.6,(Ge-114)*0.08);else if(Ge<82)rt.emissive.set("#2255aa"),rt.emissiveIntensity=Math.min(0.9,(82-Ge)*0.04);else rt.emissiveIntensity=0;let Ie=Math.cos(U.heading),$e=Math.sin(U.heading);if((T.throttleRef?.current??!1)&&z<14||U.offTrack){wa.color.set(U.offTrack?"#a3916b":"#d8d5cc");for(let rt=0;rt<2;rt++)wc(U.x-Ie*2+(M()-0.5),K+0.4,U.y-$e*2+(M()-0.5),-Ie*3+(M()-0.5)*2,1.6+M(),-$e*3+(M()-0.5)*2)}else if(T.rain&&z>18){wa.color.set("#bcd2e8");for(let rt=0;rt<3;rt++)wc(U.x-Ie*2.4+(M()-0.5)*1.4,K+0.5,U.y-$e*2.4+(M()-0.5)*1.4,-Ie*z*0.22,2.4+M()*2,-$e*z*0.22)}if(Pa-=v,Pa<=0&&z>16&&(Math.abs(U.steer??0)>0.62||me)){Pa=0.05;for(let rt of[-0.85,0.85]){let gn=Ca;Ca=(Ca+1)%Ra,gt.position.set(U.x-Ie*1.95-$e*rt,K+0.075,U.y-$e*1.95+Ie*rt),gt.scale.set(1,1,1),gt.rotation.set(-Math.PI/2,0,U.heading),gt.updateMatrix(),ur.setMatrixAt(gn,gt.matrix)}ur.instanceMatrix.needsUpdate=!0}let pt=U.steer??0,yt=T.cameraMode==="tv",Ct=(yt?15.5:7.4+z*0.016)*(T.cameraDistance??1),Pt=(yt?6.8:2.3+z*0.005)*(T.cameraHeight??1),Qt=yt?0:-pt*Math.min(1.3,z*0.018),Gt=new H(U.x+U.vx*0.06-Ie*Ct-$e*Qt,K+Pt,U.y+U.vy*0.06-$e*Ct+Ie*Qt);for(let rt of[1,0.78,0.58,0.4]){let gn=U.x+(Gt.x-U.x)*rt,Tn=U.y+(Gt.z-U.y)*rt;if(Ae(gn,Tn,20)<=13||rt===0.4){Gt.x=gn,Gt.z=Tn,Gt.y=K+Pt*(0.55+0.45*rt);break}}Gt.y=Math.max(Gt.y,Re(Gt.x,Gt.z)+Pt*0.8);let pn=yt?11:8.5+z*0.11,kn=yt?0:pt*Math.min(4,z*0.05),ni=U.x+Ie*pn-$e*kn,Qi=U.y+$e*pn+Ie*kn,fr=new H(ni,Re(ni,Qi)+0.85,Qi);if(ji.distanceTo(Gt)>18||ji.distanceTo(new H(U.x,K,U.y))<4.2)ji.copy(Gt),dr.copy(fr);ji.lerp(Gt,1-Math.exp(-v*(5.2+z*0.05))),E.position.copy(ji),E.up.set(0,1,0);let za=(U.offTrack?0.04:0.01)*Math.min(1,z/55);if(za>0.004&&!T.photoMode&&!yt)E.position.y+=Math.sin(g/31)*za,E.position.x+=Math.sin(g/47)*za*0.6;dr.lerp(fr,1-Math.exp(-v*7.5)),E.lookAt(dr);let Dc=d.clientWidth/Math.max(1,d.clientHeight),Oc=yt?44:Dc>1.9?52:Dc>1.35?56:64,Nc=T.fovEffect===!1?Oc:Oc+Math.min(8,z*0.09);if(Math.abs(E.fov-Nc)>0.05)E.fov+=(Nc-E.fov)*(1-Math.exp(-v*2.2)),E.updateProjectionMatrix();if((T.cameraMode==="cockpit"||T.cameraMode==="nose"||T.cameraMode==="pod")&&!T.photoMode){let rt=T.cameraMode==="nose"?{fwd:2.2,up:0.78,lat:0,lookUp:0.52,fov:60}:T.cameraMode==="pod"?{fwd:-0.55,up:1.66,lat:0,lookUp:0.72,fov:56}:{fwd:0.2,up:1.42,lat:0.14,lookUp:0.78,fov:62},gn=(U.offTrack?0.03:0.008)*Math.min(1,z/50);E.position.set(U.x+Ie*rt.fwd-$e*pt*rt.lat,K+rt.up+Math.sin(g/29)*gn,U.y+$e*rt.fwd+Ie*pt*rt.lat),E.up.set(0,1,0);let Tn=U.x+Ie*45-$e*pt*5,Li=U.y+$e*45+Ie*pt*5;E.lookAt(Tn,Re(Tn,Li)+rt.lookUp,Li),ji.copy(E.position),dr.set(Tn,Re(Tn,Li)+rt.lookUp,Li);let Uc=T.fovEffect===!1?rt.fov:rt.fov+Math.min(5,z*0.06);if(Math.abs(E.fov-Uc)>0.05)E.fov+=(Uc-E.fov)*(1-Math.exp(-v*2.2)),E.updateProjectionMatrix()}if(T.photoMode&&T.photoRef){let rt=T.photoRef.current.orbit,gn=Math.cos(rt.el)*Math.cos(rt.az)*rt.dist,Tn=Math.cos(rt.el)*Math.sin(rt.az)*rt.dist,Li=Math.sin(rt.el)*rt.dist;if(E.position.set(U.x+gn,K+0.8+Li,U.y+Tn),E.lookAt(U.x,K+0.8,U.y),ji.copy(E.position),dr.set(U.x,K+0.8,U.y),Math.abs(E.fov-55)>0.05)E.fov=55,E.updateProjectionMatrix()}let tf=T.pitTimerRef?.current??0;if(Ii.visible=tf>0,Ii.visible)Ii.position.set(U.x,K,U.y),Ii.rotation.y=-U.heading,Ac.forEach((rt,gn)=>{rt.position.y=0.85+Math.abs(Math.sin(g/130+gn*1.3))*0.16});let yi=T.remoteRef?.current;if(yi&&Date.now()-yi.ts<4000){if(!Nn){let rt=ya[[...yi.color].reduce((gn,Tn,Li)=>gn+Tn.charCodeAt(0)*(Li+3),0)%ya.length];Nn=_a(yi.color,"#f2f0ea","#16161d",!1,"","2026",rt),f.add(Nn.group)}Nn.group.visible=!0,Nn.group.position.set(yi.x,Re(yi.x,yi.y)+0.05,yi.y),xa(Nn.group,yi.h,0,0),Nn.glbSpin+=v*16;for(let rt of Nn.extraSpin)rt.rotation.z=-Nn.glbSpin;for(let rt of Nn.glbWheels)rt.node.rotation.x=Nn.glbSpin}else if(Nn)Nn.group.visible=!1;if(y.position.set(U.x+(F==="sunset"?-140:90),K+(F==="sunset"?42:130),U.y+50),y.target.position.set(U.x,K,U.y),C.position.set(U.x,K+26,U.y),ho.visible=T.rain,T.rain){ho.position.set(U.x,K,U.y);let rt=Sa.attributes.position;for(let gn=0;gn<Ea;gn++){let Tn=rt.getY(gn)-v*48;if(Tn<0)Tn=36;rt.setY(gn,Tn)}rt.needsUpdate=!0}}let V=!1;for(let z=0;z<cr;z++){if((hr[z]??0)<=0)continue;if(hr[z]=(hr[z]??0)-v,V=!0,(hr[z]??0)<=0){ui.set([-999,-999,-999],z*3);continue}ui[z*3]=(ui[z*3]??0)+(uo[z*3]??0)*v,ui[z*3+1]=(ui[z*3+1]??0)+(uo[z*3+1]??0)*v,ui[z*3+2]=(ui[z*3+2]??0)+(uo[z*3+2]??0)*v}if(V)Ta.attributes.position.needsUpdate=!0;let q=T.showAi?[...o.current,...T.safetyCarRef?.current?[T.safetyCarRef.current]:[]]:[],J=new Set;for(let z of q){J.add(z.code);let K=La.get(z.code);if(!K){let Pt=z.safetyCar?"2026":T.design.aiMixedEras?zd[[...z.code].reduce((Gt,pn)=>Gt+pn.charCodeAt(0),0)%zd.length]:T.design.era??"2026",Qt=z.safetyCar?"classic":ya[[...z.code].reduce((Gt,pn,kn)=>Gt+pn.charCodeAt(0)*(kn+3),0)%ya.length];if(K=_a(z.color,z.safetyCar?"#ff7a00":"#f2f0ea","#16161d",!1,z.safetyCar?"":z.code,Pt,Qt),z.safetyCar){let Gt=new te(new ke(0.55,0.16,1.15),new _e({color:"#16161d",roughness:0.6}));Gt.position.set(-0.1,1.18,0),K.group.add(Gt);let pn=K.group;K.scLightMats=["#ff7a00","#ffd12e"].map((kn,ni)=>{let Qi=new _e({color:kn,emissive:new De(kn),emissiveIntensity:2.4,roughness:0.35}),fr=new te(new ke(0.42,0.2,0.42),Qi);return fr.position.set(-0.1,1.34,ni===0?-0.3:0.3),pn.add(fr),Qi})}La.set(z.code,K),f.add(K.group)}if(z.safetyCar&&K.scLightMats){let Pt=Math.sin(g/110)>0;K.scLightMats[0].emissiveIntensity=Pt?3.2:0.25,K.scLightMats[1].emissiveIntensity=Pt?0.25:3.2}let ee=(z.arc%1+1)%1*A,me=Math.floor(ee)%A,Fe=(me+1)%A,Ge=ee-Math.floor(ee),Ie=O[me],$e=O[Fe],ot=Math.atan2($e[1]-Ie[1],$e[0]-Ie[0]),pt=-Math.sin(ot),yt=Math.cos(ot);K.group.visible=!0,K.group.position.set(Ie[0]+($e[0]-Ie[0])*Ge+pt*z.lane,pe(z.arc)+0.05,Ie[1]+($e[1]-Ie[1])*Ge+yt*z.lane),xa(K.group,ot,Math.atan(Math.max(-0.12,Math.min(0.12,ve(z.arc)))),0),K.glbSpin+=v*16;for(let Pt of K.extraSpin)Pt.rotation.z=-K.glbSpin;for(let Pt of K.glbWheels)Pt.node.rotation.x=K.glbSpin;let Ct=Bd[z.compound??"medium"]??"#ffd12e";for(let Pt of K.compoundRings)Pt.color.set(Ct);K.rainLight.emissiveIntensity=T.rain?Math.sin(g/130+me)>0?3:0.2:0}for(let[z,K]of La)if(!J.has(z))K.group.visible=!1;let he=a.current,ye=l.current;if(T.showGhost&&he&&ye!==null&&he.samples.length>1){let z=ye%he.best,K=0,ee=he.samples.length-1;while(K<ee){let Fe=Math.floor((K+ee)/2);if((he.samples[Fe]?.t??0)<z)K=Fe+1;else ee=Fe}let me=he.samples[K];if(me){ei.group.visible=!0,ei.group.position.set(me.x,Re(me.x,me.y)+0.05,me.y),xa(ei.group,me.h,0,0),ei.glbSpin+=v*16;for(let Fe of ei.extraSpin)Fe.rotation.z=-ei.glbSpin;for(let Fe of ei.glbWheels)Fe.node.rotation.x=ei.glbSpin}}else ei.group.visible=!1;m.render(f,E);let Ce=s.current;if(Ce&&T.showMirror&&!T.photoMode&&d.clientWidth>420){let z=Math.cos(Ce.heading),K=Math.sin(Ce.heading),ee=Ce.arc!==void 0?pe(Ce.arc):Re(Ce.x,Ce.y);Ia.position.set(Ce.x+z*0.4,ee+1.45,Ce.y+K*0.4),Ia.lookAt(Ce.x-z*60,ee+0.9,Ce.y-K*60);let{clientWidth:me,clientHeight:Fe}=d,Ge=Math.min(148,Math.floor(me*0.165)),Ie=Math.floor(Ge/3.8),$e=Math.floor((me-Ge)/2),ot=Fe-Ie-8,pt=ln.group.visible;ln.group.visible=!1,m.setScissorTest(!0),m.setScissor($e,ot,Ge,Ie),m.setViewport($e,ot,Ge,Ie),m.render(f,Ia),m.setScissorTest(!1),m.setViewport(0,0,me,Fe),ln.group.visible=pt}};return Ua=requestAnimationFrame(Fc),()=>{if(Fa=!0,c.current.photoRef)c.current.photoRef.current.capture=null;A_.clear(),cancelAnimationFrame(Ua),Pc.disconnect(),m.dispose(),f.traverse((g)=>{if(g instanceof te||g instanceof ds||g instanceof Wr){let v=g;v.geometry?.dispose();let T=v.material;if(Array.isArray(T))T.forEach((F)=>F.dispose());else T?.dispose()}}),d.removeChild(m.domElement)}},[i]),e("div",{ref:h,className:"h-full w-full","aria-label":`3D drive view — ${i.name}`,role:"img"})}export{Mx as Drive3D};
