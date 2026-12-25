import{n,r,e}from"./main-gj101s8p.js";var Du=1,Fu=2;var Ou=0,xa=1,In=2;var Ma=2;var Nu=4;var sr=1000,Uu=1001,Hu=1002,ec=1003,Bu=1004;var zu=1005;var ba=1006,Gu=1007;var tc=1008;var ku=2300,nc=2301;var Wu=0,va=1,ro=2;var Ln="srgb",Mi="srgb-linear";class bs{addEventListener(t,i){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(i)===-1)s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(i);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,Kr=Math.PI/180,tr=180/Math.PI;function Zn(){let t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(wn[t&255]+wn[t>>8&255]+wn[t>>16&255]+wn[t>>24&255]+"-"+wn[i&255]+wn[i>>8&255]+"-"+wn[i>>16&15|64]+wn[i>>24&255]+"-"+wn[s&63|128]+wn[s>>8&255]+"-"+wn[s>>16&255]+wn[s>>24&255]+wn[o&255]+wn[o>>8&255]+wn[o>>16&255]+wn[o>>24&255]).toLowerCase()}function gn(t,i,s){return Math.max(i,Math.min(s,t))}function ic(t,i){return(t%i+i)%i}function qf(t,i,s,o,a){return o+(t-i)*(a-o)/(s-i)}function Kf(t,i,s){if(t!==i)return(s-t)/(i-t);else return 0}function $r(t,i,s){return(1-s)*t+s*i}function $f(t,i,s,o){return $r(t,i,1-Math.exp(-s*o))}function Jf(t,i=1){return i-Math.abs(ic(t,i*2)-i)}function Zf(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*(3-2*t)}function jf(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*t*(t*(t*6-15)+10)}function Qf(t,i){return t+Math.floor(Math.random()*(i-t+1))}function ep(t,i){return t+Math.random()*(i-t)}function tp(t){return t*(0.5-Math.random())}function np(t){if(t!==void 0)_h=t;let i=_h+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}function ip(t){return t*Kr}function sp(t){return t*tr}function rp(t){return(t&t-1)===0&&t!==0}function op(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function ap(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function lp(t,i,s,o,a){let{cos:l,sin:c}=Math,h=l(s/2),u=c(s/2),d=l((i+o)/2),f=c((i+o)/2),p=l((i-o)/2),m=c((i-o)/2),x=l((o-i)/2),E=c((o-i)/2);switch(a){case"XYX":t.set(h*f,u*p,u*m,h*d);break;case"YZY":t.set(u*m,h*f,u*p,h*d);break;case"ZXZ":t.set(u*p,u*m,h*f,h*d);break;case"XZX":t.set(h*f,u*E,u*x,h*d);break;case"YXY":t.set(u*x,h*f,u*E,h*d);break;case"ZYZ":t.set(u*E,u*x,h*f,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ci(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Zt(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var Vu={DEG2RAD:Kr,RAD2DEG:tr,generateUUID:Zn,clamp:gn,euclideanModulo:ic,mapLinear:qf,inverseLerp:Kf,lerp:$r,damp:$f,pingpong:Jf,smoothstep:Zf,smootherstep:jf,randInt:Qf,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:ap,setQuaternionFromProperEuler:lp,normalize:Zt,denormalize:ci};class Re{constructor(t=0,i=0){Re.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,s=this.y,o=t.elements;return this.x=o[0]*i+o[3]*s+o[6],this.y=o[1]*i+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(gn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let s=Math.cos(i),o=Math.sin(i),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pt{constructor(t,i,s,o,a,l,c,h,u){if(Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,c,h,u)}set(t,i,s,o,a,l,c,h,u){let d=this.elements;return d[0]=t,d[1]=o,d[2]=c,d[3]=i,d[4]=a,d[5]=h,d[6]=s,d[7]=l,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],c=s[3],h=s[6],u=s[1],d=s[4],f=s[7],p=s[2],m=s[5],x=s[8],E=o[0],v=o[3],M=o[6],_=o[1],A=o[4],S=o[7],L=o[2],V=o[5],I=o[8];return a[0]=l*E+c*_+h*L,a[3]=l*v+c*A+h*V,a[6]=l*M+c*S+h*I,a[1]=u*E+d*_+f*L,a[4]=u*v+d*A+f*V,a[7]=u*M+d*S+f*I,a[2]=p*E+m*_+x*L,a[5]=p*v+m*A+x*V,a[8]=p*M+m*S+x*I,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return i*l*d-i*c*u-s*a*d+s*c*h+o*a*u-o*l*h}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],f=d*l-c*u,p=c*h-d*a,m=u*a-l*h,x=i*f+s*p+o*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return t[0]=f*E,t[1]=(o*u-d*s)*E,t[2]=(c*s-o*l)*E,t[3]=p*E,t[4]=(d*i-o*h)*E,t[5]=(o*a-c*i)*E,t[6]=m*E,t[7]=(s*h-u*i)*E,t[8]=(l*i-s*a)*E,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,o,a,l,c){let h=Math.cos(a),u=Math.sin(a);return this.set(s*h,s*u,-s*(h*l+u*c)+l+t,-o*u,o*h,-o*(-u*l+h*c)+c+i,0,0,1),this}scale(t,i){return this.premultiply(ml.makeScale(t,i)),this}rotate(t){return this.premultiply(ml.makeRotation(-t)),this}translate(t,i){return this.premultiply(ml.makeTranslation(t,i)),this}makeTranslation(t,i){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,i,0,0,1);return this}makeRotation(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<9;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var ml=new Pt;function Xu(t){for(let i=t.length-1;i>=0;--i)if(t[i]>=65535)return!0;return!1}function eo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function cp(){let t=eo("canvas");return t.style.display="block",t}var xh={};function Yr(t){if(t in xh)return;xh[t]=!0,console.warn(t)}function hp(t,i,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(i,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function up(t){let i=t.elements;i[2]=0.5*i[2]+0.5*i[3],i[6]=0.5*i[6]+0.5*i[7],i[10]=0.5*i[10]+0.5*i[11],i[14]=0.5*i[14]+0.5*i[15]}function dp(t){let i=t.elements;if(i[11]===-1)i[10]=-i[10]-1,i[14]=-i[14];else i[10]=-i[10],i[14]=-i[14]+1}var Ot={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,i,s){if(this.enabled===!1||i===s||!i||!s)return t;if(this.spaces[i].transfer==="srgb")t.r=Li(t.r),t.g=Li(t.g),t.b=Li(t.b);if(this.spaces[i].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[i].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=er(t.r),t.g=er(t.g),t.b=er(t.b);return t},fromWorkingColorSpace:function(t,i){return this.convert(t,this.workingColorSpace,i)},toWorkingColorSpace:function(t,i){return this.convert(t,i,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,i=this.workingColorSpace){return t.fromArray(this.spaces[i].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,i,s){return t.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Li(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function er(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Mh=[0.64,0.33,0.3,0.6,0.15,0.06],bh=[0.2126,0.7152,0.0722],vh=[0.3127,0.329],Eh=new Pt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Sh=new Pt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);Ot.define({["srgb-linear"]:{primaries:Mh,whitePoint:vh,transfer:"linear",toXYZ:Eh,fromXYZ:Sh,luminanceCoefficients:bh,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Mh,whitePoint:vh,transfer:"srgb",toXYZ:Eh,fromXYZ:Sh,luminanceCoefficients:bh,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Fs;class Yu{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{if(Fs===void 0)Fs=eo("canvas");Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);i=Fs}if(i.width>2048||i.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",0.6);else return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=eo("canvas");i.width=t.width,i.height=t.height;let s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Li(a[l]/255)*255;return s.putImageData(o,0,0),i}else if(t.data){let i=t.data.slice(0);for(let s=0;s<i.length;s++)if(i instanceof Uint8Array||i instanceof Uint8ClampedArray)i[s]=Math.floor(Li(i[s]/255)*255);else i[s]=Li(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var fp=0;class sc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)if(o[l].isDataTexture)a.push(gl(o[l].image));else a.push(gl(o[l]))}else a=gl(o);s.url=a}if(!i)t.images[this.uuid]=s;return s}}function gl(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Yu.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var pp=0;class dn extends bs{constructor(t=dn.DEFAULT_IMAGE,i=dn.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,c=1023,h=1009,u=dn.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Zn(),this.name="",this.source=new sc(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!i)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=300;dn.DEFAULT_ANISOTROPY=1;class Vt{constructor(t=0,i=0,s=0,o=1){Vt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,o){return this.x=t,this.y=i,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*i+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*i+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*i+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*i+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);if(i<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/i,this.y=t.y/i,this.z=t.z/i;return this}setAxisAngleFromRotationMatrix(t){let i,s,o,a,l=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],f=h[8],p=h[1],m=h[5],x=h[9],E=h[2],v=h[6],M=h[10];if(Math.abs(d-p)<0.01&&Math.abs(f-E)<0.01&&Math.abs(x-v)<0.01){if(Math.abs(d+p)<0.1&&Math.abs(f+E)<0.1&&Math.abs(x+v)<0.1&&Math.abs(u+m+M-3)<0.1)return this.set(1,0,0,0),this;i=Math.PI;let A=(u+1)/2,S=(m+1)/2,L=(M+1)/2,V=(d+p)/4,I=(f+E)/4,R=(x+v)/4;if(A>S&&A>L)if(A<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(A),o=V/s,a=I/s;else if(S>L)if(S<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(S),s=V/o,a=R/o;else if(L<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(L),s=I/a,o=R/a;return this.set(s,o,a,i),this}let _=Math.sqrt((v-x)*(v-x)+(f-E)*(f-E)+(p-d)*(p-d));if(Math.abs(_)<0.001)_=1;return this.x=(v-x)/_,this.y=(f-E)/_,this.z=(p-d)/_,this.w=Math.acos((u+m+M-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qu extends bs{constructor(t=1,i=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Vt(0,0,t,i),this.scissorTest=!1,this.viewport=new Vt(0,0,t,i);let o={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new dn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=i,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let i=Object.assign({},t.texture.image);if(this.texture.source=new sc(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends qu{constructor(t=1,i=1,s={}){super(t,i,s);this.isWebGLRenderTarget=!0}}class rc extends dn{constructor(t=null,i=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ku extends dn{constructor(t=null,i=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(t=0,i=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=o}static slerpFlat(t,i,s,o,a,l,c){let h=s[o+0],u=s[o+1],d=s[o+2],f=s[o+3],p=a[l+0],m=a[l+1],x=a[l+2],E=a[l+3];if(c===0){t[i+0]=h,t[i+1]=u,t[i+2]=d,t[i+3]=f;return}if(c===1){t[i+0]=p,t[i+1]=m,t[i+2]=x,t[i+3]=E;return}if(f!==E||h!==p||u!==m||d!==x){let v=1-c,M=h*p+u*m+d*x+f*E,_=M>=0?1:-1,A=1-M*M;if(A>Number.EPSILON){let L=Math.sqrt(A),V=Math.atan2(L,M*_);v=Math.sin(v*V)/L,c=Math.sin(c*V)/L}let S=c*_;if(h=h*v+p*S,u=u*v+m*S,d=d*v+x*S,f=f*v+E*S,v===1-c){let L=1/Math.sqrt(h*h+u*u+d*d+f*f);h*=L,u*=L,d*=L,f*=L}}t[i]=h,t[i+1]=u,t[i+2]=d,t[i+3]=f}static multiplyQuaternionsFlat(t,i,s,o,a,l){let c=s[o],h=s[o+1],u=s[o+2],d=s[o+3],f=a[l],p=a[l+1],m=a[l+2],x=a[l+3];return t[i]=c*x+d*f+h*m-u*p,t[i+1]=h*x+d*p+u*f-c*m,t[i+2]=u*x+d*m+c*p-h*f,t[i+3]=d*x-c*f-h*p-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,o){return this._x=t,this._y=i,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:c,sin:h}=Math,u=c(s/2),d=c(o/2),f=c(a/2),p=h(s/2),m=h(o/2),x=h(a/2);switch(l){case"XYZ":this._x=p*d*f+u*m*x,this._y=u*m*f-p*d*x,this._z=u*d*x+p*m*f,this._w=u*d*f-p*m*x;break;case"YXZ":this._x=p*d*f+u*m*x,this._y=u*m*f-p*d*x,this._z=u*d*x-p*m*f,this._w=u*d*f+p*m*x;break;case"ZXY":this._x=p*d*f-u*m*x,this._y=u*m*f+p*d*x,this._z=u*d*x+p*m*f,this._w=u*d*f-p*m*x;break;case"ZYX":this._x=p*d*f-u*m*x,this._y=u*m*f+p*d*x,this._z=u*d*x-p*m*f,this._w=u*d*f+p*m*x;break;case"YZX":this._x=p*d*f+u*m*x,this._y=u*m*f+p*d*x,this._z=u*d*x-p*m*f,this._w=u*d*f-p*m*x;break;case"XZY":this._x=p*d*f-u*m*x,this._y=u*m*f-p*d*x,this._z=u*d*x+p*m*f,this._w=u*d*f+p*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(i===!0)this._onChangeCallback();return this}setFromAxisAngle(t,i){let s=i/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10],p=s+c+f;if(p>0){let m=0.5/Math.sqrt(p+1);this._w=0.25/m,this._x=(d-h)*m,this._y=(a-u)*m,this._z=(l-o)*m}else if(s>c&&s>f){let m=2*Math.sqrt(1+s-c-f);this._w=(d-h)/m,this._x=0.25*m,this._y=(o+l)/m,this._z=(a+u)/m}else if(c>f){let m=2*Math.sqrt(1+c-s-f);this._w=(a-u)/m,this._x=(o+l)/m,this._y=0.25*m,this._z=(h+d)/m}else{let m=2*Math.sqrt(1+f-s-c);this._w=(l-o)/m,this._x=(a+u)/m,this._y=(h+d)/m,this._z=0.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,i){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,i/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:c,_y:h,_z:u,_w:d}=i;return this._x=s*d+l*c+o*u-a*h,this._y=o*d+l*h+a*c-s*u,this._z=a*d+l*u+s*h-o*c,this._w=l*d-s*c-o*h-a*u,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,c=l*t._w+s*t._x+o*t._y+a*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let h=1-c*c;if(h<=Number.EPSILON){let m=1-i;return this._w=m*l+i*this._w,this._x=m*s+i*this._x,this._y=m*o+i*this._y,this._z=m*a+i*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),f=Math.sin((1-i)*d)/u,p=Math.sin(i*d)/u;return this._w=l*f+this._w*p,this._x=s*f+this._x*p,this._y=o*f+this._y*p,this._z=a*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(i),a*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,i=0,s=0){H.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){if(s===void 0)s=this.z;return this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Th.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Th.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[3]*s+a[6]*o,this.y=a[1]*i+a[4]*s+a[7]*o,this.z=a[2]*i+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*i+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*i+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*i+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*i+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let i=this.x,s=this.y,o=this.z,{x:a,y:l,z:c,w:h}=t,u=2*(l*o-c*s),d=2*(c*i-a*o),f=2*(a*s-l*i);return this.x=i+h*u+l*f-c*d,this.y=s+h*d+c*u-a*f,this.z=o+h*f+a*d-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[4]*s+a[8]*o,this.y=a[1]*i+a[5]*s+a[9]*o,this.z=a[2]*i+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let{x:s,y:o,z:a}=t,{x:l,y:c,z:h}=i;return this.x=o*h-a*c,this.y=a*l-s*h,this.z=s*c-o*l,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(gn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return i*i+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){let o=Math.sin(i)*t;return this.x=o*Math.sin(s),this.y=Math.cos(i)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=o,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var yl=new H,Th=new Dn;class Un{constructor(t=new H(1/0,1/0,1/0),i=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(oi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(oi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let s=oi.copy(i).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(i===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,oi);else oi.fromBufferAttribute(a,l);oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Oo.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();Oo.copy(s.boundingBox)}Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;if(t.normal.x>0)i=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else i=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),No.subVectors(this.max,Or),Os.subVectors(t.a,Or),Ns.subVectors(t.b,Or),Us.subVectors(t.c,Or),Vi.subVectors(Ns,Os),Xi.subVectors(Us,Ns),us.subVectors(Os,Us);let i=[0,-Vi.z,Vi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,Vi.z,0,-Vi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-Vi.y,Vi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];if(!_l(i,Os,Ns,Us,No))return!1;if(i=[1,0,0,0,1,0,0,0,1],!_l(i,Os,Ns,Us,No))return!1;return Uo.crossVectors(Vi,Xi),i=[Uo.x,Uo.y,Uo.z],_l(i,Os,Ns,Us,No)}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(oi).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var wi=[new H,new H,new H,new H,new H,new H,new H,new H],oi=new H,Oo=new Un,Os=new H,Ns=new H,Us=new H,Vi=new H,Xi=new H,us=new H,Or=new H,No=new H,Uo=new H,ds=new H;function _l(t,i,s,o,a){for(let l=0,c=t.length-3;l<=c;l+=3){ds.fromArray(t,l);let h=a.x*Math.abs(ds.x)+a.y*Math.abs(ds.y)+a.z*Math.abs(ds.z),u=i.dot(ds),d=s.dot(ds),f=o.dot(ds);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>h)return!1}return!0}var mp=new Un,Nr=new H,xl=new H;class Qn{constructor(t=new H,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let s=this.center;if(i!==void 0)s.copy(i);else mp.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let s=this.center.distanceToSquared(t);if(i.copy(t),s>this.radius*this.radius)i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center);return i}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let i=Nr.lengthSq();if(i>this.radius*this.radius){let s=Math.sqrt(i),o=(s-this.radius)*0.5;this.center.addScaledVector(Nr,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(xl)),this.expandByPoint(Nr.copy(t.center).sub(xl));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Ai=new H,Ml=new H,Ho=new H,Yi=new H,bl=new H,Bo=new H,vl=new H;class oo{constructor(t=new H,i=new H(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let s=i.dot(this.direction);if(s<0)return i.copy(this.origin);return i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=Ai.subVectors(t,this.origin).dot(this.direction);if(i<0)return this.origin.distanceToSquared(t);return Ai.copy(this.origin).addScaledVector(this.direction,i),Ai.distanceToSquared(t)}distanceSqToSegment(t,i,s,o){Ml.copy(t).add(i).multiplyScalar(0.5),Ho.copy(i).sub(t).normalize(),Yi.copy(this.origin).sub(Ml);let a=t.distanceTo(i)*0.5,l=-this.direction.dot(Ho),c=Yi.dot(this.direction),h=-Yi.dot(Ho),u=Yi.lengthSq(),d=Math.abs(1-l*l),f,p,m,x;if(d>0)if(f=l*h-c,p=l*c-h,x=a*d,f>=0)if(p>=-x)if(p<=x){let E=1/d;f*=E,p*=E,m=f*(f+l*p+2*c)+p*(l*f+p+2*h)+u}else p=a,f=Math.max(0,-(l*p+c)),m=-f*f+p*(p+2*h)+u;else p=-a,f=Math.max(0,-(l*p+c)),m=-f*f+p*(p+2*h)+u;else if(p<=-x)f=Math.max(0,-(-l*a+c)),p=f>0?-a:Math.min(Math.max(-a,-h),a),m=-f*f+p*(p+2*h)+u;else if(p<=x)f=0,p=Math.min(Math.max(-a,-h),a),m=p*(p+2*h)+u;else f=Math.max(0,-(l*a+c)),p=f>0?a:Math.min(Math.max(-a,-h),a),m=-f*f+p*(p+2*h)+u;else p=l>0?-a:a,f=Math.max(0,-(l*p+c)),m=-f*f+p*(p+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,f);if(o)o.copy(Ml).addScaledVector(Ho,p);return m}intersectSphere(t,i){Ai.subVectors(t.center,this.origin);let s=Ai.dot(this.direction),o=Ai.dot(Ai)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),c=s-l,h=s+l;if(h<0)return null;if(c<0)return this.at(h,i);return this.at(c,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);if(i===0)return!0;if(t.normal.dot(this.direction)*i<0)return!0;return!1}intersectBox(t,i){let s,o,a,l,c,h,u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;if(u>=0)s=(t.min.x-p.x)*u,o=(t.max.x-p.x)*u;else s=(t.max.x-p.x)*u,o=(t.min.x-p.x)*u;if(d>=0)a=(t.min.y-p.y)*d,l=(t.max.y-p.y)*d;else a=(t.max.y-p.y)*d,l=(t.min.y-p.y)*d;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(f>=0)c=(t.min.z-p.z)*f,h=(t.max.z-p.z)*f;else c=(t.max.z-p.z)*f,h=(t.min.z-p.z)*f;if(s>h||c>o)return null;if(c>s||s!==s)s=c;if(h<o||o!==o)o=h;if(o<0)return null;return this.at(s>=0?s:o,i)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,i,s,o,a){bl.subVectors(i,t),Bo.subVectors(s,t),vl.crossVectors(bl,Bo);let l=this.direction.dot(vl),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;Yi.subVectors(this.origin,t);let h=c*this.direction.dot(Bo.crossVectors(Yi,Bo));if(h<0)return null;let u=c*this.direction.dot(bl.cross(Yi));if(u<0)return null;if(h+u>l)return null;let d=-c*Yi.dot(vl);if(d<0)return null;return this.at(d/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(t,i,s,o,a,l,c,h,u,d,f,p,m,x,E,v){if(wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,c,h,u,d,f,p,m,x,E,v)}set(t,i,s,o,a,l,c,h,u,d,f,p,m,x,E,v){let M=this.elements;return M[0]=t,M[4]=i,M[8]=s,M[12]=o,M[1]=a,M[5]=l,M[9]=c,M[13]=h,M[2]=u,M[6]=d,M[10]=f,M[14]=p,M[3]=m,M[7]=x,M[11]=E,M[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){let i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,s=t.elements,o=1/Hs.setFromMatrixColumn(t,0).length(),a=1/Hs.setFromMatrixColumn(t,1).length(),l=1/Hs.setFromMatrixColumn(t,2).length();return i[0]=s[0]*o,i[1]=s[1]*o,i[2]=s[2]*o,i[3]=0,i[4]=s[4]*a,i[5]=s[5]*a,i[6]=s[6]*a,i[7]=0,i[8]=s[8]*l,i[9]=s[9]*l,i[10]=s[10]*l,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o),d=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let p=l*d,m=l*f,x=c*d,E=c*f;i[0]=h*d,i[4]=-h*f,i[8]=u,i[1]=m+x*u,i[5]=p-E*u,i[9]=-c*h,i[2]=E-p*u,i[6]=x+m*u,i[10]=l*h}else if(t.order==="YXZ"){let p=h*d,m=h*f,x=u*d,E=u*f;i[0]=p+E*c,i[4]=x*c-m,i[8]=l*u,i[1]=l*f,i[5]=l*d,i[9]=-c,i[2]=m*c-x,i[6]=E+p*c,i[10]=l*h}else if(t.order==="ZXY"){let p=h*d,m=h*f,x=u*d,E=u*f;i[0]=p-E*c,i[4]=-l*f,i[8]=x+m*c,i[1]=m+x*c,i[5]=l*d,i[9]=E-p*c,i[2]=-l*u,i[6]=c,i[10]=l*h}else if(t.order==="ZYX"){let p=l*d,m=l*f,x=c*d,E=c*f;i[0]=h*d,i[4]=x*u-m,i[8]=p*u+E,i[1]=h*f,i[5]=E*u+p,i[9]=m*u-x,i[2]=-u,i[6]=c*h,i[10]=l*h}else if(t.order==="YZX"){let p=l*h,m=l*u,x=c*h,E=c*u;i[0]=h*d,i[4]=E-p*f,i[8]=x*f+m,i[1]=f,i[5]=l*d,i[9]=-c*d,i[2]=-u*d,i[6]=m*f+x,i[10]=p-E*f}else if(t.order==="XZY"){let p=l*h,m=l*u,x=c*h,E=c*u;i[0]=h*d,i[4]=-f,i[8]=u*d,i[1]=p*f+E,i[5]=l*d,i[9]=m*f-x,i[2]=x*f-m,i[6]=c*d,i[10]=E*f+p}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,yp)}lookAt(t,i,s){let o=this.elements;if(kn.subVectors(t,i),kn.lengthSq()===0)kn.z=1;if(kn.normalize(),qi.crossVectors(s,kn),qi.lengthSq()===0){if(Math.abs(s.z)===1)kn.x+=0.0001;else kn.z+=0.0001;kn.normalize(),qi.crossVectors(s,kn)}return qi.normalize(),zo.crossVectors(kn,qi),o[0]=qi.x,o[4]=zo.x,o[8]=kn.x,o[1]=qi.y,o[5]=zo.y,o[9]=kn.y,o[2]=qi.z,o[6]=zo.z,o[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],c=s[4],h=s[8],u=s[12],d=s[1],f=s[5],p=s[9],m=s[13],x=s[2],E=s[6],v=s[10],M=s[14],_=s[3],A=s[7],S=s[11],L=s[15],V=o[0],I=o[4],R=o[8],q=o[12],y=o[1],P=o[5],N=o[9],K=o[13],oe=o[2],he=o[6],xe=o[10],ue=o[14],Se=o[3],fe=o[7],Ge=o[11],we=o[15];return a[0]=l*V+c*y+h*oe+u*Se,a[4]=l*I+c*P+h*he+u*fe,a[8]=l*R+c*N+h*xe+u*Ge,a[12]=l*q+c*K+h*ue+u*we,a[1]=d*V+f*y+p*oe+m*Se,a[5]=d*I+f*P+p*he+m*fe,a[9]=d*R+f*N+p*xe+m*Ge,a[13]=d*q+f*K+p*ue+m*we,a[2]=x*V+E*y+v*oe+M*Se,a[6]=x*I+E*P+v*he+M*fe,a[10]=x*R+E*N+v*xe+M*Ge,a[14]=x*q+E*K+v*ue+M*we,a[3]=_*V+A*y+S*oe+L*Se,a[7]=_*I+A*P+S*he+L*fe,a[11]=_*R+A*N+S*xe+L*Ge,a[15]=_*q+A*K+S*ue+L*we,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[4],o=t[8],a=t[12],l=t[1],c=t[5],h=t[9],u=t[13],d=t[2],f=t[6],p=t[10],m=t[14],x=t[3],E=t[7],v=t[11],M=t[15];return x*(+a*h*f-o*u*f-a*c*p+s*u*p+o*c*m-s*h*m)+E*(+i*h*m-i*u*p+a*l*p-o*l*m+o*u*d-a*h*d)+v*(+i*u*f-i*c*m-a*l*f+s*l*m+a*c*d-s*u*d)+M*(-o*c*d-i*h*f+i*c*p+o*l*f-s*l*p+s*h*d)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=i,o[14]=s;return this}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],x=t[12],E=t[13],v=t[14],M=t[15],_=f*v*u-E*p*u+E*h*m-c*v*m-f*h*M+c*p*M,A=x*p*u-d*v*u-x*h*m+l*v*m+d*h*M-l*p*M,S=d*E*u-x*f*u+x*c*m-l*E*m-d*c*M+l*f*M,L=x*f*h-d*E*h-x*c*p+l*E*p+d*c*v-l*f*v,V=i*_+s*A+o*S+a*L;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/V;return t[0]=_*I,t[1]=(E*p*a-f*v*a-E*o*m+s*v*m+f*o*M-s*p*M)*I,t[2]=(c*v*a-E*h*a+E*o*u-s*v*u-c*o*M+s*h*M)*I,t[3]=(f*h*a-c*p*a-f*o*u+s*p*u+c*o*m-s*h*m)*I,t[4]=A*I,t[5]=(d*v*a-x*p*a+x*o*m-i*v*m-d*o*M+i*p*M)*I,t[6]=(x*h*a-l*v*a-x*o*u+i*v*u+l*o*M-i*h*M)*I,t[7]=(l*p*a-d*h*a+d*o*u-i*p*u-l*o*m+i*h*m)*I,t[8]=S*I,t[9]=(x*f*a-d*E*a-x*s*m+i*E*m+d*s*M-i*f*M)*I,t[10]=(l*E*a-x*c*a+x*s*u-i*E*u-l*s*M+i*c*M)*I,t[11]=(d*c*a-l*f*a-d*s*u+i*f*u+l*s*m-i*c*m)*I,t[12]=L*I,t[13]=(d*E*o-x*f*o+x*s*p-i*E*p-d*s*v+i*f*v)*I,t[14]=(x*c*o-l*E*o-x*s*h+i*E*h+l*s*v-i*c*v)*I,t[15]=(l*f*o-d*c*o+d*s*h-i*f*h-l*s*p+i*c*p)*I,this}scale(t){let i=this.elements,{x:s,y:o,z:a}=t;return i[0]*=s,i[4]*=o,i[8]*=a,i[1]*=s,i[5]*=o,i[9]*=a,i[2]*=s,i[6]*=o,i[10]*=a,i[3]*=s,i[7]*=o,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,o))}makeTranslation(t,i,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let s=Math.cos(i),o=Math.sin(i),a=1-s,{x:l,y:c,z:h}=t,u=a*l,d=a*c;return this.set(u*l+s,u*c-o*h,u*h+o*c,0,u*c+o*h,d*c+s,d*h-o*l,0,u*h-o*c,d*h+o*l,a*h*h+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,i,o,1,0,0,0,0,1),this}compose(t,i,s){let o=this.elements,{_x:a,_y:l,_z:c,_w:h}=i,u=a+a,d=l+l,f=c+c,p=a*u,m=a*d,x=a*f,E=l*d,v=l*f,M=c*f,_=h*u,A=h*d,S=h*f,{x:L,y:V,z:I}=s;return o[0]=(1-(E+M))*L,o[1]=(m+S)*L,o[2]=(x-A)*L,o[3]=0,o[4]=(m-S)*V,o[5]=(1-(p+M))*V,o[6]=(v+_)*V,o[7]=0,o[8]=(x+A)*I,o[9]=(v-_)*I,o[10]=(1-(p+E))*I,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,i,s){let o=this.elements,a=Hs.set(o[0],o[1],o[2]).length(),l=Hs.set(o[4],o[5],o[6]).length(),c=Hs.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],ai.copy(this);let u=1/a,d=1/l,f=1/c;return ai.elements[0]*=u,ai.elements[1]*=u,ai.elements[2]*=u,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,i.setFromRotationMatrix(ai),s.x=a,s.y=l,s.z=c,this}makePerspective(t,i,s,o,a,l,c=2000){let h=this.elements,u=2*a/(i-t),d=2*a/(s-o),f=(i+t)/(i-t),p=(s+o)/(s-o),m,x;if(c===2000)m=-(l+a)/(l-a),x=-2*l*a/(l-a);else if(c===2001)m=-l/(l-a),x=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,s,o,a,l,c=2000){let h=this.elements,u=1/(i-t),d=1/(s-o),f=1/(l-a),p=(i+t)*u,m=(s+o)*d,x,E;if(c===2000)x=(l+a)*f,E=-2*f;else if(c===2001)x=a*f,E=-1*f;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-p,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-m,h[2]=0,h[6]=0,h[10]=E,h[14]=-x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<16;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}var Hs=new H,ai=new wt,gp=new H(0,0,0),yp=new H(1,1,1),qi=new H,zo=new H,kn=new H,wh=new wt,Ah=new Dn;class jn{constructor(t=0,i=0,s=0,o=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,o=this._order){return this._x=t,this._y=i,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],f=o[2],p=o[6],m=o[10];switch(i){case"XYZ":if(this._y=Math.asin(gn(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,m),this._z=Math.atan2(-l,a);else this._x=Math.atan2(p,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-gn(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,m),this._z=Math.atan2(h,u);else this._y=Math.atan2(-f,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(gn(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(-f,m),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,a);break;case"ZYX":if(this._y=Math.asin(-gn(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(p,m),this._z=Math.atan2(h,a);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin(gn(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,a);else this._x=0,this._y=Math.atan2(c,m);break;case"XZY":if(this._z=Math.asin(-gn(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(p,u),this._y=Math.atan2(c,a);else this._x=Math.atan2(-d,m),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}if(this._order=i,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,i,s){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class oc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var _p=0,Rh=new H,Bs=new Dn,Ri=new wt,Go=new H,Ur=new H,xp=new H,Mp=new Dn,Ch=new H(1,0,0),Ph=new H(0,1,0),Ih=new H(0,0,1),Lh={type:"added"},bp={type:"removed"},zs={type:"childadded",child:null},El={type:"childremoved",child:null};class Wt extends bs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();let t=new H,i=new jn,s=new Dn,o=new H(1,1,1);function a(){s.setFromEuler(i,!1)}function l(){i.setFromQuaternion(s,void 0,!1)}i._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new wt},normalMatrix:{value:new Pt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Bs.setFromAxisAngle(t,i),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,i){return Bs.setFromAxisAngle(t,i),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,i){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,i,s){if(t.isVector3)Go.copy(t);else Go.set(t,i,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ri.lookAt(Ur,Go,this.up);else Ri.lookAt(Go,Ur,this.up);if(this.quaternion.setFromRotationMatrix(Ri),o)Ri.extractRotation(o.matrixWorld),Bs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Bs.invert())}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),zs.child=t,this.dispatchEvent(zs),zs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let i=this.children.indexOf(t);if(i!==-1)t.parent=null,this.children.splice(i,1),t.dispatchEvent(bp),El.child=t,this.dispatchEvent(El),El.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,i);if(l!==void 0)return l}return}getObjectsByProperty(t,i,s=[]){if(this[t]===i)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverseVisible(t)}traverseAncestors(t){let i=this.parent;if(i!==null)t(i),i.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t==="string",s={};if(i)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let f=h[u];a(t.shapes,f)}else a(t.shapes,h)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(a(t.materials,this.material[h]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];o.animations.push(a(t.animations,h))}}if(i){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),d=l(t.images),f=l(t.shapes),p=l(t.skeletons),m=l(t.animations),x=l(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(d.length>0)s.images=d;if(f.length>0)s.shapes=f;if(p.length>0)s.skeletons=p;if(m.length>0)s.animations=m;if(x.length>0)s.nodes=x}return s.object=o,s;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Wt.DEFAULT_UP=new H(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new H,Ci=new H,Sl=new H,Pi=new H,Gs=new H,ks=new H,Dh=new H,Tl=new H,wl=new H,Al=new H,Rl=new Vt,Cl=new Vt,Pl=new Vt;class Jn{constructor(t=new H,i=new H,s=new H){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,o){o.subVectors(s,i),li.subVectors(t,i),o.cross(li);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,i,s,o,a){li.subVectors(o,i),Ci.subVectors(s,i),Sl.subVectors(t,i);let l=li.dot(li),c=li.dot(Ci),h=li.dot(Sl),u=Ci.dot(Ci),d=Ci.dot(Sl),f=l*u-c*c;if(f===0)return a.set(0,0,0),null;let p=1/f,m=(u*h-c*d)*p,x=(l*d-c*h)*p;return a.set(1-m-x,x,m)}static containsPoint(t,i,s,o){if(this.getBarycoord(t,i,s,o,Pi)===null)return!1;return Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,i,s,o,a,l,c,h){if(this.getBarycoord(t,i,s,o,Pi)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(a,Pi.x),h.addScaledVector(l,Pi.y),h.addScaledVector(c,Pi.z),h}static getInterpolatedAttribute(t,i,s,o,a,l){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(t,i),Cl.fromBufferAttribute(t,s),Pl.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(Rl,a.x),l.addScaledVector(Cl,a.y),l.addScaledVector(Pl,a.z),l}static isFrontFacing(t,i,s,o){return li.subVectors(s,i),Ci.subVectors(t,i),li.cross(Ci).dot(o)<0?!0:!1}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,o){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,i,s,o){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),li.cross(Ci).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Jn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,o,a){return Jn.getInterpolation(t,this.a,this.b,this.c,i,s,o,a)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let s=this.a,o=this.b,a=this.c,l,c;Gs.subVectors(o,s),ks.subVectors(a,s),Tl.subVectors(t,s);let h=Gs.dot(Tl),u=ks.dot(Tl);if(h<=0&&u<=0)return i.copy(s);wl.subVectors(t,o);let d=Gs.dot(wl),f=ks.dot(wl);if(d>=0&&f<=d)return i.copy(o);let p=h*f-d*u;if(p<=0&&h>=0&&d<=0)return l=h/(h-d),i.copy(s).addScaledVector(Gs,l);Al.subVectors(t,a);let m=Gs.dot(Al),x=ks.dot(Al);if(x>=0&&m<=x)return i.copy(a);let E=m*u-h*x;if(E<=0&&u>=0&&x<=0)return c=u/(u-x),i.copy(s).addScaledVector(ks,c);let v=d*x-m*f;if(v<=0&&f-d>=0&&m-x>=0)return Dh.subVectors(a,o),c=(f-d)/(f-d+(m-x)),i.copy(o).addScaledVector(Dh,c);let M=1/(v+E+p);return l=E*M,c=p*M,i.copy(s).addScaledVector(Gs,l).addScaledVector(ks,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Il(t,i,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(i-t)*6*s;if(s<0.5)return i;if(s<0.6666666666666666)return t+(i-t)*6*(0.6666666666666666-s);return t}class De{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.toWorkingColorSpace(this,i),this}setRGB(t,i,s,o=Ot.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ot.toWorkingColorSpace(this,o),this}setHSL(t,i,s,o=Ot.workingColorSpace){if(t=ic(t,1),i=gn(i,0,1),s=gn(s,0,1),i===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+i):s+i-s*i,l=2*s-a;this.r=Il(l,a,t+0.3333333333333333),this.g=Il(l,a,t),this.b=Il(l,a,t-0.3333333333333333)}return Ot.toWorkingColorSpace(this,o),this}setStyle(t,i="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,i);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,i);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,i);else if(l===6)return this.setHex(parseInt(a,16),i);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i="srgb"){let s=$u[t.toLowerCase()];if(s!==void 0)this.setHex(s,i);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Ot.fromWorkingColorSpace(An.copy(this),t),Math.round(gn(An.r*255,0,255))*65536+Math.round(gn(An.g*255,0,255))*256+Math.round(gn(An.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ot.workingColorSpace){Ot.fromWorkingColorSpace(An.copy(this),i);let{r:s,g:o,b:a}=An,l=Math.max(s,o,a),c=Math.min(s,o,a),h,u,d=(c+l)/2;if(c===l)h=0,u=0;else{let f=l-c;switch(u=d<=0.5?f/(l+c):f/(2-l-c),l){case s:h=(o-a)/f+(o<a?6:0);break;case o:h=(a-s)/f+2;break;case a:h=(s-o)/f+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,i=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(An.copy(this),i),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t="srgb"){Ot.fromWorkingColorSpace(An.copy(this),t);let{r:i,g:s,b:o}=An;if(t!=="srgb")return`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,i,s){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+i,Ki.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ki),t.getHSL(ko);let s=$r(Ki.h,ko.h,i),o=$r(Ki.s,ko.s,i),a=$r(Ki.l,ko.l,i);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*i+a[3]*s+a[6]*o,this.g=a[1]*i+a[4]*s+a[7]*o,this.b=a[2]*i+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var An=new De;De.NAMES=$u;var vp=0;class Vn extends bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Zn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let i in t){let s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let o=this[i];if(o===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[i]=s}}toJSON(t){let i=t===void 0||typeof t==="string";if(i)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}if(i){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,s=null;if(i!==null){let o=i.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=i[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mn extends Vn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var un=new H,Wo=new Re;class $t{constructor(t,i,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=i.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Wo.fromBufferAttribute(this,i),Wo.applyMatrix3(t),this.setXY(i,Wo.x,Wo.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyMatrix3(t),this.setXYZ(i,un.x,un.y,un.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyMatrix4(t),this.setXYZ(i,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyNormalMatrix(t),this.setXYZ(i,un.x,un.y,un.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.transformDirection(t),this.setXYZ(i,un.x,un.y,un.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];if(this.normalized)s=ci(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Zt(s,this.array);return this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];if(this.normalized)i=ci(i,this.array);return i}setX(t,i){if(this.normalized)i=Zt(i,this.array);return this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];if(this.normalized)i=ci(i,this.array);return i}setY(t,i){if(this.normalized)i=Zt(i,this.array);return this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];if(this.normalized)i=ci(i,this.array);return i}setZ(t,i){if(this.normalized)i=Zt(i,this.array);return this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];if(this.normalized)i=ci(i,this.array);return i}setW(t,i){if(this.normalized)i=Zt(i,this.array);return this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){if(t*=this.itemSize,this.normalized)i=Zt(i,this.array),s=Zt(s,this.array);return this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,o){if(t*=this.itemSize,this.normalized)i=Zt(i,this.array),s=Zt(s,this.array),o=Zt(o,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t*=this.itemSize,this.normalized)i=Zt(i,this.array),s=Zt(s,this.array),o=Zt(o,this.array),a=Zt(a,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class ac extends $t{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class lc extends $t{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Dt extends $t{constructor(t,i,s){super(new Float32Array(t),i,s)}}var Ep=0,$n=new wt,Ll=new Wt,Ws=new H,Wn=new Un,Hr=new Un,En=new H;class Xt extends bs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Xu(t))?lc:ac)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;if(i!==void 0)i.applyMatrix4(t),i.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new Pt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,i,s){return $n.makeTranslation(t,i,s),this.applyMatrix4($n),this}scale(t,i,s){return $n.makeScale(t,i,s),this.applyMatrix4($n),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Dt(s,3))}else{for(let s=0,o=i.count;s<o;s++){let a=t[s];i.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>i.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");i.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Un;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let a=i[s];if(Wn.setFromBufferAttribute(a),this.morphTargetsRelative)En.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(En);else this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Qn;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let s=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),i)for(let a=0,l=i.length;a<l;a++){let c=i[a];if(Hr.setFromBufferAttribute(c),this.morphTargetsRelative)En.addVectors(Wn.min,Hr.min),Wn.expandByPoint(En),En.addVectors(Wn.max,Hr.max),Wn.expandByPoint(En);else Wn.expandByPoint(Hr.min),Wn.expandByPoint(Hr.max)}Wn.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)En.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(En));if(i)for(let a=0,l=i.length;a<l;a++){let c=i[a],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(En.fromBufferAttribute(c,u),h)Ws.fromBufferAttribute(t,u),En.add(Ws);o=Math.max(o,s.distanceToSquared(En))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=i;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new $t(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let R=0;R<s.count;R++)c[R]=new H,h[R]=new H;let u=new H,d=new H,f=new H,p=new Re,m=new Re,x=new Re,E=new H,v=new H;function M(R,q,y){u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,q),f.fromBufferAttribute(s,y),p.fromBufferAttribute(a,R),m.fromBufferAttribute(a,q),x.fromBufferAttribute(a,y),d.sub(u),f.sub(u),m.sub(p),x.sub(p);let P=1/(m.x*x.y-x.x*m.y);if(!isFinite(P))return;E.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(P),v.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(P),c[R].add(E),c[q].add(E),c[y].add(E),h[R].add(v),h[q].add(v),h[y].add(v)}let _=this.groups;if(_.length===0)_=[{start:0,count:t.count}];for(let R=0,q=_.length;R<q;++R){let y=_[R],{start:P,count:N}=y;for(let K=P,oe=P+N;K<oe;K+=3)M(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let A=new H,S=new H,L=new H,V=new H;function I(R){L.fromBufferAttribute(o,R),V.copy(L);let q=c[R];A.copy(q),A.sub(L.multiplyScalar(L.dot(q))).normalize(),S.crossVectors(V,q);let P=S.dot(h[R])<0?-1:1;l.setXYZW(R,A.x,A.y,A.z,P)}for(let R=0,q=_.length;R<q;++R){let y=_[R],{start:P,count:N}=y;for(let K=P,oe=P+N;K<oe;K+=3)I(t.getX(K+0)),I(t.getX(K+1)),I(t.getX(K+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new $t(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let p=0,m=s.count;p<m;p++)s.setXYZ(p,0,0,0);let o=new H,a=new H,l=new H,c=new H,h=new H,u=new H,d=new H,f=new H;if(t)for(let p=0,m=t.count;p<m;p+=3){let x=t.getX(p+0),E=t.getX(p+1),v=t.getX(p+2);o.fromBufferAttribute(i,x),a.fromBufferAttribute(i,E),l.fromBufferAttribute(i,v),d.subVectors(l,a),f.subVectors(o,a),d.cross(f),c.fromBufferAttribute(s,x),h.fromBufferAttribute(s,E),u.fromBufferAttribute(s,v),c.add(d),h.add(d),u.add(d),s.setXYZ(x,c.x,c.y,c.z),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(v,u.x,u.y,u.z)}else for(let p=0,m=i.count;p<m;p+=3)o.fromBufferAttribute(i,p+0),a.fromBufferAttribute(i,p+1),l.fromBufferAttribute(i,p+2),d.subVectors(l,a),f.subVectors(o,a),d.cross(f),s.setXYZ(p+0,d.x,d.y,d.z),s.setXYZ(p+1,d.x,d.y,d.z),s.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)En.fromBufferAttribute(t,i),En.normalize(),t.setXYZ(i,En.x,En.y,En.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:f}=c,p=new u.constructor(h.length*d),m=0,x=0;for(let E=0,v=h.length;E<v;E++){if(c.isInterleavedBufferAttribute)m=h[E]*c.data.stride+c.offset;else m=h[E]*d;for(let M=0;M<d;M++)p[x++]=u[m++]}return new $t(p,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Xt,s=this.index.array,o=this.attributes;for(let c in o){let h=o[c],u=t(h,s);i.setAttribute(c,u)}let a=this.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++){let p=u[d],m=t(p,s);h.push(m)}i.morphAttributes[c]=h}i.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let i=this.index;if(i!==null)t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let o={},a=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let f=0,p=u.length;f<p;f++){let m=u[f];d.push(m.toJSON(t.data))}if(d.length>0)o[h]=d,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(i));let o=t.attributes;for(let u in o){let d=o[u];this.setAttribute(u,d.clone(i))}let a=t.morphAttributes;for(let u in a){let d=[],f=a[u];for(let p=0,m=f.length;p<m;p++)d.push(f[p].clone(i));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,d=l.length;u<d;u++){let f=l[u];this.addGroup(f.start,f.count,f.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Fh=new wt,fs=new oo,Vo=new Qn,Oh=new H,Xo=new H,Yo=new H,qo=new H,Dl=new H,Ko=new H,Nh=new H,$o=new H;class ie extends Wt{constructor(t=new Xt,i=new Mn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){if(super.copy(t,i),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,i){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;i.fromBufferAttribute(o,t);let c=this.morphTargetInfluences;if(a&&c){Ko.set(0,0,0);for(let h=0,u=a.length;h<u;h++){let d=c[h],f=a[h];if(d===0)continue;if(Dl.fromBufferAttribute(f,t),l)Ko.addScaledVector(Dl,d);else Ko.addScaledVector(Dl.sub(i),d)}i.add(Ko)}return i}raycast(t,i){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(Vo.copy(s.boundingSphere),Vo.applyMatrix4(a),fs.copy(t.ray).recast(t.near),Vo.containsPoint(fs.origin)===!1){if(fs.intersectSphere(Vo,Oh)===null)return;if(fs.origin.distanceToSquared(Oh)>(t.far-t.near)**2)return}if(Fh.copy(a).invert(),fs.copy(t.ray).applyMatrix4(Fh),s.boundingBox!==null){if(fs.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,i,fs)}_computeIntersections(t,i,s){let o,a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,{groups:p,drawRange:m}=a;if(c!==null)if(Array.isArray(l))for(let x=0,E=p.length;x<E;x++){let v=p[x],M=l[v.materialIndex],_=Math.max(v.start,m.start),A=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let S=_,L=A;S<L;S+=3){let V=c.getX(S),I=c.getX(S+1),R=c.getX(S+2);if(o=Jo(this,M,t,s,u,d,f,V,I,R),o)o.faceIndex=Math.floor(S/3),o.face.materialIndex=v.materialIndex,i.push(o)}}else{let x=Math.max(0,m.start),E=Math.min(c.count,m.start+m.count);for(let v=x,M=E;v<M;v+=3){let _=c.getX(v),A=c.getX(v+1),S=c.getX(v+2);if(o=Jo(this,l,t,s,u,d,f,_,A,S),o)o.faceIndex=Math.floor(v/3),i.push(o)}}else if(h!==void 0)if(Array.isArray(l))for(let x=0,E=p.length;x<E;x++){let v=p[x],M=l[v.materialIndex],_=Math.max(v.start,m.start),A=Math.min(h.count,Math.min(v.start+v.count,m.start+m.count));for(let S=_,L=A;S<L;S+=3){let V=S,I=S+1,R=S+2;if(o=Jo(this,M,t,s,u,d,f,V,I,R),o)o.faceIndex=Math.floor(S/3),o.face.materialIndex=v.materialIndex,i.push(o)}}else{let x=Math.max(0,m.start),E=Math.min(h.count,m.start+m.count);for(let v=x,M=E;v<M;v+=3){let _=v,A=v+1,S=v+2;if(o=Jo(this,l,t,s,u,d,f,_,A,S),o)o.faceIndex=Math.floor(v/3),i.push(o)}}}}function Sp(t,i,s,o,a,l,c,h){let u;if(i.side===1)u=o.intersectTriangle(c,l,a,!0,h);else u=o.intersectTriangle(a,l,c,i.side===0,h);if(u===null)return null;$o.copy(h),$o.applyMatrix4(t.matrixWorld);let d=s.ray.origin.distanceTo($o);if(d<s.near||d>s.far)return null;return{distance:d,point:$o.clone(),object:t}}function Jo(t,i,s,o,a,l,c,h,u,d){t.getVertexPosition(h,Xo),t.getVertexPosition(u,Yo),t.getVertexPosition(d,qo);let f=Sp(t,i,s,o,Xo,Yo,qo,Nh);if(f){let p=new H;if(Jn.getBarycoord(Nh,Xo,Yo,qo,p),a)f.uv=Jn.getInterpolatedAttribute(a,h,u,d,p,new Re);if(l)f.uv1=Jn.getInterpolatedAttribute(l,h,u,d,p,new Re);if(c){if(f.normal=Jn.getInterpolatedAttribute(c,h,u,d,p,new H),f.normal.dot(o.direction)>0)f.normal.multiplyScalar(-1)}let m={a:h,b:u,c:d,normal:new H,materialIndex:0};Jn.getNormal(Xo,Yo,qo,m.normal),f.face=m,f.barycoord=p}return f}class Be extends Xt{constructor(t=1,i=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let h=[],u=[],d=[],f=[],p=0,m=0;x("z","y","x",-1,-1,s,i,t,l,a,0),x("z","y","x",1,-1,s,i,-t,l,a,1),x("x","z","y",1,1,t,s,i,o,l,2),x("x","z","y",1,-1,t,s,-i,o,l,3),x("x","y","z",1,-1,t,i,s,o,a,4),x("x","y","z",-1,-1,t,i,-s,o,a,5),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function x(E,v,M,_,A,S,L,V,I,R,q){let y=S/I,P=L/R,N=S/2,K=L/2,oe=V/2,he=I+1,xe=R+1,ue=0,Se=0,fe=new H;for(let Ge=0;Ge<xe;Ge++){let we=Ge*P-K;for(let _t=0;_t<he;_t++){let Mt=_t*y-N;fe[E]=Mt*_,fe[v]=we*A,fe[M]=oe,u.push(fe.x,fe.y,fe.z),fe[E]=0,fe[v]=0,fe[M]=V>0?1:-1,d.push(fe.x,fe.y,fe.z),f.push(_t/I),f.push(1-Ge/R),ue+=1}}for(let Ge=0;Ge<R;Ge++)for(let we=0;we<I;we++){let _t=p+we+he*Ge,Mt=p+we+he*(Ge+1),Me=p+(we+1)+he*(Ge+1),pe=p+(we+1)+he*Ge;h.push(_t,Mt,pe),h.push(Mt,Me,pe),Se+=6}c.addGroup(m,Se,q),m+=Se,p+=ue}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function nr(t){let i={};for(let s in t){i[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),i[s][o]=null;else i[s][o]=a.clone();else if(Array.isArray(a))i[s][o]=a.slice();else i[s][o]=a}}return i}function Pn(t){let i={};for(let s=0;s<t.length;s++){let o=nr(t[s]);for(let a in o)i[a]=o[a]}return i}function Tp(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i}function Ju(t){let i=t.getRenderTarget();if(i===null)return t.outputColorSpace;if(i.isXRRenderTarget===!0)return i.texture.colorSpace;return Ot.workingColorSpace}var wp={clone:nr,merge:Pn},Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends Vn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)i.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)i.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)i.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)i.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)i.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)i.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)i.uniforms[o]={type:"m4",value:l.toArray()};else i.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)i.defines=this.defines;i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)i.extensions=s;return i}}class cc extends Wt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=2000}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var $i=new H,Uh=new Re,Hh=new Re;class yn extends cc{constructor(t=50,i=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=0.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Kr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){$i.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,i){return this.getViewBounds(t,Uh,Hh),i.subVectors(Hh,Uh)}setViewOffset(t,i,s,o,a,l){if(this.aspect=t/i,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(Kr*0.5*this.fov)/this.zoom,s=2*i,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;a+=l.offsetX*o/h,i-=l.offsetY*s/u,o*=l.width/h,s*=l.height/u}let c=this.filmOffset;if(c!==0)a+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null)i.object.view=Object.assign({},this.view);return i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}var Vs=-90,Xs=1;class Zu extends Wt{constructor(t,i,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new yn(Vs,Xs,t,i);o.layers=this.layers,this.add(o);let a=new yn(Vs,Xs,t,i);a.layers=this.layers,this.add(a);let l=new yn(Vs,Xs,t,i);l.layers=this.layers,this.add(l);let c=new yn(Vs,Xs,t,i);c.layers=this.layers,this.add(c);let h=new yn(Vs,Xs,t,i);h.layers=this.layers,this.add(h);let u=new yn(Vs,Xs,t,i);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[s,o,a,l,c,h]=i;for(let u of i)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of i)this.add(u),u.updateMatrixWorld()}update(t,i){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,c,h,u,d]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(i,a),t.setRenderTarget(s,1,o),t.render(i,l),t.setRenderTarget(s,2,o),t.render(i,c),t.setRenderTarget(s,3,o),t.render(i,h),t.setRenderTarget(s,4,o),t.render(i,u),s.texture.generateMipmaps=E,t.setRenderTarget(s,5,o),t.render(i,d),t.setRenderTarget(f,p,m),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}}class hc extends dn{constructor(t,i,s,o,a,l,c,h,u,d){t=t!==void 0?t:[],i=i!==void 0?i:301;super(t,i,s,o,a,l,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ju extends ji{constructor(t=1,i={}){super(t,t,i);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new hc(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:1006}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Be(5,5,5),a=new hi({name:"CubemapFromEquirect",uniforms:nr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=i;let l=new ie(o,a),c=i.minFilter;if(i.minFilter===1008)i.minFilter=1006;return new Zu(1,10,this).update(t,l),i.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,i,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(i,s,o);t.setRenderTarget(a)}}var Fl=new H,Cp=new H,Pp=new Pt;class Ji{constructor(t=new H(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,o){return this.normal.set(t,i,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){let o=Fl.subVectors(s,i).cross(Cp.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){let s=t.delta(Fl),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return i.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return i.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let s=i||Pp.getNormalMatrix(t),o=this.coplanarPoint(Fl).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ps=new Qn,Zo=new H;class Ea{constructor(t=new Ji,i=new Ji,s=new Ji,o=new Ji,a=new Ji,l=new Ji){this.planes=[t,i,s,o,a,l]}set(t,i,s,o,a,l){let c=this.planes;return c[0].copy(t),c[1].copy(i),c[2].copy(s),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){let i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],f=o[6],p=o[7],m=o[8],x=o[9],E=o[10],v=o[11],M=o[12],_=o[13],A=o[14],S=o[15];if(s[0].setComponents(h-a,p-u,v-m,S-M).normalize(),s[1].setComponents(h+a,p+u,v+m,S+M).normalize(),s[2].setComponents(h+l,p+d,v+x,S+_).normalize(),s[3].setComponents(h-l,p-d,v-x,S-_).normalize(),s[4].setComponents(h-c,p-f,v-E,S-A).normalize(),i===2000)s[5].setComponents(h+c,p+f,v+E,S+A).normalize();else if(i===2001)s[5].setComponents(c,f,E,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let i=t.geometry;if(i.boundingSphere===null)i.computeBoundingSphere();ps.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=0.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let i=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(i[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let i=this.planes;for(let s=0;s<6;s++){let o=i[s];if(Zo.x=o.normal.x>0?t.max.x:t.min.x,Zo.y=o.normal.y>0?t.max.y:t.min.y,Zo.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qu(){let t=null,i=!1,s=null,o=null;function a(l,c){s(l,c),o=t.requestAnimationFrame(a)}return{start:function(){if(i===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),i=!0},stop:function(){t.cancelAnimationFrame(o),i=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function Ip(t){let i=new WeakMap;function s(h,u){let{array:d,usage:f}=h,p=d.byteLength,m=t.createBuffer();t.bindBuffer(u,m),t.bufferData(u,d,f),h.onUploadCallback();let x;if(d instanceof Float32Array)x=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=t.SHORT;else if(d instanceof Uint32Array)x=t.UNSIGNED_INT;else if(d instanceof Int32Array)x=t.INT;else if(d instanceof Int8Array)x=t.BYTE;else if(d instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:p}}function o(h,u,d){let{array:f,updateRanges:p}=u;if(t.bindBuffer(d,h),p.length===0)t.bufferSubData(d,0,f);else{p.sort((x,E)=>x.start-E.start);let m=0;for(let x=1;x<p.length;x++){let E=p[m],v=p[x];if(v.start<=E.start+E.count+1)E.count=Math.max(E.count,v.start+v.count-E.start);else++m,p[m]=v}p.length=m+1;for(let x=0,E=p.length;x<E;x++){let v=p[x];t.bufferSubData(d,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;return i.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=i.get(h);if(u)t.deleteBuffer(u.buffer),i.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let f=i.get(h);if(!f||f.version<h.version)i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=i.get(h);if(d===void 0)i.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,h,u),d.version=h.version}}return{get:a,remove:l,update:c}}class fn extends Xt{constructor(t=1,i=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:o};let a=t/2,l=i/2,c=Math.floor(s),h=Math.floor(o),u=c+1,d=h+1,f=t/c,p=i/h,m=[],x=[],E=[],v=[];for(let M=0;M<d;M++){let _=M*p-l;for(let A=0;A<u;A++){let S=A*f-a;x.push(S,-_,0),E.push(0,0,1),v.push(A/c),v.push(1-M/h)}}for(let M=0;M<h;M++)for(let _=0;_<c;_++){let A=_+u*M,S=_+u*(M+1),L=_+1+u*(M+1),V=_+1+u*M;m.push(A,S,V),m.push(S,L,V)}this.setIndex(m),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(E,3)),this.setAttribute("uv",new Dt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t0=`#define PI 3.141592653589793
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,P0=`struct PhysicalMaterial {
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
}`,I0=`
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
#endif`;var L0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Bm=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:Np,alphatest_pars_fragment:Up,aomap_fragment:Hp,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:Gp,begin_vertex:kp,beginnormal_vertex:Wp,bsdfs:Vp,iridescence_fragment:Xp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Jp,color_fragment:Zp,color_pars_fragment:jp,color_pars_vertex:Qp,color_vertex:e0,common:t0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:o0,emissivemap_pars_fragment:a0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:d0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:S0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:y0,fog_pars_fragment:_0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:M0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:v0,lights_pars_begin:E0,lights_toon_fragment:T0,lights_toon_pars_fragment:w0,lights_phong_fragment:A0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:P0,lights_fragment_begin:I0,lights_fragment_maps:L0,lights_fragment_end:D0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:U0,map_fragment:H0,map_pars_fragment:B0,map_particle_fragment:z0,map_particle_pars_fragment:G0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:W0,morphinstance_vertex:V0,morphcolor_vertex:X0,morphnormal_vertex:Y0,morphtarget_pars_vertex:q0,morphtarget_vertex:K0,normal_fragment_begin:$0,normal_fragment_maps:J0,normal_pars_fragment:Z0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:om,premultiplied_alpha_fragment:am,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:ym,skinning_pars_vertex:_m,skinning_vertex:xm,skinnormal_vertex:Mm,specularmap_fragment:bm,specularmap_pars_fragment:vm,tonemapping_fragment:Em,tonemapping_pars_fragment:Sm,transmission_fragment:Tm,transmission_pars_fragment:wm,uv_pars_fragment:Am,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Pm,background_vert:Im,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:Nm,depth_vert:Um,depth_frag:Hm,distanceRGBA_vert:Bm,distanceRGBA_frag:zm,equirect_vert:Gm,equirect_frag:km,linedashed_vert:Wm,linedashed_frag:Vm,meshbasic_vert:Xm,meshbasic_frag:Ym,meshlambert_vert:qm,meshlambert_frag:Km,meshmatcap_vert:$m,meshmatcap_frag:Jm,meshnormal_vert:Zm,meshnormal_frag:jm,meshphong_vert:Qm,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:og,shadow_vert:ag,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Je={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Re(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},xi={basic:{uniforms:Pn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Pn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new De(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Pn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Pn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Pn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new De(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Pn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Pn([Je.points,Je.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Pn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Pn([Je.common,Je.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Pn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Pn([Je.sprite,Je.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:Pn([Je.common,Je.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:Pn([Je.lights,Je.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};xi.physical={uniforms:Pn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var jo={r:0,b:0,g:0},ms=new jn,ug=new wt;function dg(t,i,s,o,a,l,c){let h=new De(0),u=l===!0?0:1,d,f,p=null,m=0,x=null;function E(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture)S=(A.backgroundBlurriness>0?s:i).get(S);return S}function v(A){let S=!1,L=E(A);if(L===null)_(h,u);else if(L&&L.isColor)_(L,1),S=!0;let V=t.xr.getEnvironmentBlendMode();if(V==="additive")o.buffers.color.setClear(0,0,0,1,c);else if(V==="alpha-blend")o.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||S)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function M(A,S){let L=E(S);if(L&&(L.isCubeTexture||L.mapping===306)){if(f===void 0)f=new ie(new Be(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:nr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(V,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f);if(ms.copy(S.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)ms.y*=-1,ms.z*=-1;if(f.material.uniforms.envMap.value=L,f.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(ms)),f.material.toneMapped=Ot.getTransfer(L.colorSpace)!=="srgb",p!==L||m!==L.version||x!==t.toneMapping)f.material.needsUpdate=!0,p=L,m=L.version,x=t.toneMapping;f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)}else if(L&&L.isTexture){if(d===void 0)d=new ie(new fn(2,2),new hi({name:"BackgroundMaterial",uniforms:nr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d);if(d.material.uniforms.t2D.value=L,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.toneMapped=Ot.getTransfer(L.colorSpace)!=="srgb",L.matrixAutoUpdate===!0)L.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(L.matrix),p!==L||m!==L.version||x!==t.toneMapping)d.material.needsUpdate=!0,p=L,m=L.version,x=t.toneMapping;d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)}}function _(A,S){A.getRGB(jo,Ju(t)),o.buffers.color.setClear(jo.r,jo.g,jo.b,S,c)}return{getClearColor:function(){return h},setClearColor:function(A,S=1){h.set(A),u=S,_(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,_(h,u)},render:v,addToRenderList:M}}function fg(t,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=m(null),l=a,c=!1;function h(P,N,K,oe,he){let xe=!1,ue=p(oe,K,N);if(l!==ue)l=ue,d(l.object);if(xe=x(P,oe,K,he),xe)E(P,oe,K,he);if(he!==null)i.update(he,t.ELEMENT_ARRAY_BUFFER);if(xe||c){if(c=!1,L(P,N,K,oe),he!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i.get(he).buffer)}}function u(){return t.createVertexArray()}function d(P){return t.bindVertexArray(P)}function f(P){return t.deleteVertexArray(P)}function p(P,N,K){let oe=K.wireframe===!0,he=o[P.id];if(he===void 0)he={},o[P.id]=he;let xe=he[N.id];if(xe===void 0)xe={},he[N.id]=xe;let ue=xe[oe];if(ue===void 0)ue=m(u()),xe[oe]=ue;return ue}function m(P){let N=[],K=[],oe=[];for(let he=0;he<s;he++)N[he]=0,K[he]=0,oe[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:K,attributeDivisors:oe,object:P,attributes:{},index:null}}function x(P,N,K,oe){let he=l.attributes,xe=N.attributes,ue=0,Se=K.getAttributes();for(let fe in Se)if(Se[fe].location>=0){let we=he[fe],_t=xe[fe];if(_t===void 0){if(fe==="instanceMatrix"&&P.instanceMatrix)_t=P.instanceMatrix;if(fe==="instanceColor"&&P.instanceColor)_t=P.instanceColor}if(we===void 0)return!0;if(we.attribute!==_t)return!0;if(_t&&we.data!==_t.data)return!0;ue++}if(l.attributesNum!==ue)return!0;if(l.index!==oe)return!0;return!1}function E(P,N,K,oe){let he={},xe=N.attributes,ue=0,Se=K.getAttributes();for(let fe in Se)if(Se[fe].location>=0){let we=xe[fe];if(we===void 0){if(fe==="instanceMatrix"&&P.instanceMatrix)we=P.instanceMatrix;if(fe==="instanceColor"&&P.instanceColor)we=P.instanceColor}let _t={};if(_t.attribute=we,we&&we.data)_t.data=we.data;he[fe]=_t,ue++}l.attributes=he,l.attributesNum=ue,l.index=oe}function v(){let P=l.newAttributes;for(let N=0,K=P.length;N<K;N++)P[N]=0}function M(P){_(P,0)}function _(P,N){let K=l.newAttributes,oe=l.enabledAttributes,he=l.attributeDivisors;if(K[P]=1,oe[P]===0)t.enableVertexAttribArray(P),oe[P]=1;if(he[P]!==N)t.vertexAttribDivisor(P,N),he[P]=N}function A(){let P=l.newAttributes,N=l.enabledAttributes;for(let K=0,oe=N.length;K<oe;K++)if(N[K]!==P[K])t.disableVertexAttribArray(K),N[K]=0}function S(P,N,K,oe,he,xe,ue){if(ue===!0)t.vertexAttribIPointer(P,N,K,he,xe);else t.vertexAttribPointer(P,N,K,oe,he,xe)}function L(P,N,K,oe){v();let he=oe.attributes,xe=K.getAttributes(),ue=N.defaultAttributeValues;for(let Se in xe){let fe=xe[Se];if(fe.location>=0){let Ge=he[Se];if(Ge===void 0){if(Se==="instanceMatrix"&&P.instanceMatrix)Ge=P.instanceMatrix;if(Se==="instanceColor"&&P.instanceColor)Ge=P.instanceColor}if(Ge!==void 0){let we=Ge.normalized,_t=Ge.itemSize,Mt=i.get(Ge);if(Mt===void 0)continue;let{buffer:Me,type:pe,bytesPerElement:je}=Mt,it=pe===t.INT||pe===t.UNSIGNED_INT||Ge.gpuType===1013;if(Ge.isInterleavedBufferAttribute){let ze=Ge.data,yt=ze.stride,At=Ge.offset;if(ze.isInstancedInterleavedBuffer){for(let pt=0;pt<fe.locationSize;pt++)_(fe.location+pt,ze.meshPerAttribute);if(P.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0)oe._maxInstanceCount=ze.meshPerAttribute*ze.count}else for(let pt=0;pt<fe.locationSize;pt++)M(fe.location+pt);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let pt=0;pt<fe.locationSize;pt++)S(fe.location+pt,_t/fe.locationSize,pe,we,yt*je,(At+_t/fe.locationSize*pt)*je,it)}else{if(Ge.isInstancedBufferAttribute){for(let ze=0;ze<fe.locationSize;ze++)_(fe.location+ze,Ge.meshPerAttribute);if(P.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0)oe._maxInstanceCount=Ge.meshPerAttribute*Ge.count}else for(let ze=0;ze<fe.locationSize;ze++)M(fe.location+ze);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let ze=0;ze<fe.locationSize;ze++)S(fe.location+ze,_t/fe.locationSize,pe,we,_t*je,_t/fe.locationSize*ze*je,it)}}else if(ue!==void 0){let we=ue[Se];if(we!==void 0)switch(we.length){case 2:t.vertexAttrib2fv(fe.location,we);break;case 3:t.vertexAttrib3fv(fe.location,we);break;case 4:t.vertexAttrib4fv(fe.location,we);break;default:t.vertexAttrib1fv(fe.location,we)}}}}A()}function V(){q();for(let P in o){let N=o[P];for(let K in N){let oe=N[K];for(let he in oe)f(oe[he].object),delete oe[he];delete N[K]}delete o[P]}}function I(P){if(o[P.id]===void 0)return;let N=o[P.id];for(let K in N){let oe=N[K];for(let he in oe)f(oe[he].object),delete oe[he];delete N[K]}delete o[P.id]}function R(P){for(let N in o){let K=o[N];if(K[P.id]===void 0)continue;let oe=K[P.id];for(let he in oe)f(oe[he].object),delete oe[he];delete K[P.id]}}function q(){if(y(),c=!0,l===a)return;l=a,d(l.object)}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:q,resetDefaultState:y,dispose:V,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:M,disableUnusedAttributes:A}}function pg(t,i,s){let o;function a(d){o=d}function l(d,f){t.drawArrays(o,d,f),s.update(f,o,1)}function c(d,f,p){if(p===0)return;t.drawArraysInstanced(o,d,f,p),s.update(f,o,p)}function h(d,f,p){if(p===0)return;i.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,d,0,f,0,p);let x=0;for(let E=0;E<p;E++)x+=f[E];s.update(x,o,1)}function u(d,f,p,m){if(p===0)return;let x=i.get("WEBGL_multi_draw");if(x===null)for(let E=0;E<d.length;E++)c(d[E],f[E],m[E]);else{x.multiDrawArraysInstancedWEBGL(o,d,0,f,0,m,0,p);let E=0;for(let v=0;v<p;v++)E+=f[v]*m[v];s.update(E,o,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mg(t,i,s,o){let a;function l(){if(a!==void 0)return a;if(i.has("EXT_texture_filter_anisotropic")===!0){let R=i.get("EXT_texture_filter_anisotropic");a=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(R){if(R!==1023&&o.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(R){let q=R===1016&&(i.has("EXT_color_buffer_half_float")||i.has("EXT_color_buffer_float"));if(R!==1009&&o.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==1015&&!q)return!1;return!0}function u(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}if(R==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=s.precision!==void 0?s.precision:"highp",f=u(d);if(f!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",f,"instead."),d=f;let p=s.logarithmicDepthBuffer===!0,m=s.reverseDepthBuffer===!0&&i.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),M=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),L=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,I=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:p,reverseDepthBuffer:m,maxTextures:x,maxVertexTextures:E,maxTextureSize:v,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:L,vertexTextures:V,maxSamples:I}}function gg(t){let i=this,s=null,o=0,a=!1,l=!1,c=new Ji,h=new Pt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let x=p.length!==0||m||o!==0||a;return a=m,o=p.length,x},this.beginShadows=function(){l=!0,f(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(p,m){s=f(p,m,0)},this.setState=function(p,m,x){let{clippingPlanes:E,clipIntersection:v,clipShadows:M}=p,_=t.get(p);if(!a||E===null||E.length===0||l&&!M)if(l)f(null);else d();else{let A=l?0:o,S=A*4,L=_.clippingState||null;u.value=L,L=f(E,m,S,x);for(let V=0;V!==S;++V)L[V]=s[V];_.clippingState=L,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function d(){if(u.value!==s)u.value=s,u.needsUpdate=o>0;i.numPlanes=o,i.numIntersection=0}function f(p,m,x,E){let v=p!==null?p.length:0,M=null;if(v!==0){if(M=u.value,E!==!0||M===null){let _=x+v*4,A=m.matrixWorldInverse;if(h.getNormalMatrix(A),M===null||M.length<_)M=new Float32Array(_);for(let S=0,L=x;S!==v;++S,L+=4)c.copy(p[S]).applyMatrix4(A,h),c.normal.toArray(M,L),M[L+3]=c.constant}u.value=M,u.needsUpdate=!0}return i.numPlanes=v,i.numIntersection=0,M}}function yg(t){let i=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function o(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(i.has(c)){let u=i.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new ju(u.height);return d.fromEquirectangularTexture(t,c),i.set(c,d),c.addEventListener("dispose",a),s(d.texture,c.mapping)}else return null}}return c}function a(c){let h=c.target;h.removeEventListener("dispose",a);let u=i.get(h);if(u!==void 0)i.delete(h),u.dispose()}function l(){i=new WeakMap}return{get:o,dispose:l}}class ao extends cc{constructor(t=-1,i=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,c=o+i,h=o-i;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,l=a+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null)i.object.view=Object.assign({},this.view);return i}}var js=4,Bh=[0.125,0.215,0.35,0.446,0.526,0.582],_s=20,Ol=new ao,zh=new De,Nl=null,Ul=0,Hl=0,Bl=!1,ys=(1+Math.sqrt(5))/2,Ys=1/ys,Gh=[new H(-ys,Ys,0),new H(ys,Ys,0),new H(-Ys,0,ys),new H(Ys,0,ys),new H(0,ys,-Ys),new H(0,ys,Ys),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class to{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=0.1,o=100){Nl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),i>0)this._blur(a,0,0,i);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nl,Ul,Hl),this._renderer.xr.enabled=Bl,t.scissorTest=!1,Qo(t,0,0,t.width,t.height)}_fromTexture(t,i){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);Nl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=kh(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=kh(t,i,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_g(a)),this._blurMaterial=xg(a,t,i)}return o}_compileMaterial(t){let i=new ie(this._lodPlanes[0],t);this._renderer.compile(i,Ol)}_sceneToCubeUV(t,i,s,o){let c=new yn(90,1,i,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:f,toneMapping:p}=d;d.getClearColor(zh),d.toneMapping=0,d.autoClear=!1;let m=new Mn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new ie(new Be,m),E=!1,v=t.background;if(v){if(v.isColor)m.color.copy(v),t.background=null,E=!0}else m.color.copy(zh),E=!0;for(let M=0;M<6;M++){let _=M%3;if(_===0)c.up.set(0,h[M],0),c.lookAt(u[M],0,0);else if(_===1)c.up.set(0,0,h[M]),c.lookAt(0,u[M],0);else c.up.set(0,h[M],0),c.lookAt(0,0,u[M]);let A=this._cubeSize;if(Qo(o,_*A,M>2?A:0,A,A),d.setRenderTarget(o),E)d.render(x,c);d.render(t,c)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=v}_textureToCubeUV(t,i){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=Vh();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Wh();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new ie(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let h=this._cubeSize;Qo(i,0,0,3*h,2*h),s.setRenderTarget(i),s.render(l,Ol)}_applyPMREM(t){let i=this._renderer,s=i.autoClear;i.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=Gh[(o-a-1)%Gh.length];this._blur(t,a-1,a,l,c)}i.autoClear=s}_blur(t,i,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,i,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,i,s,o,a,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new ie(this._lodPlanes[o],u),p=u.uniforms,m=this._sizeLods[s]-1,x=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*_s-1),E=a/x,v=isFinite(a)?1+Math.floor(d*E):_s;if(v>_s)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${_s}`);let M=[],_=0;for(let I=0;I<_s;++I){let R=I/E,q=Math.exp(-R*R/2);if(M.push(q),I===0)_+=q;else if(I<v)_+=2*q}for(let I=0;I<M.length;I++)M[I]=M[I]/_;if(p.envMap.value=t.texture,p.samples.value=v,p.weights.value=M,p.latitudinal.value=l==="latitudinal",c)p.poleAxis.value=c;let{_lodMax:A}=this;p.dTheta.value=x,p.mipInt.value=A-s;let S=this._sizeLods[o],L=3*S*(o>A-js?o-A+js:0),V=4*(this._cubeSize-S);Qo(i,L,V,3*S,2*S),h.setRenderTarget(i),h.render(f,Ol)}}function _g(t){let i=[],s=[],o=[],a=t,l=t-js+1+Bh.length;for(let c=0;c<l;c++){let h=Math.pow(2,a);s.push(h);let u=1/h;if(c>t-js)u=Bh[c-t+js-1];else if(c===0)u=0;o.push(u);let d=1/(h-2),f=-d,p=1+d,m=[f,f,p,f,p,p,f,f,p,p,f,p],x=6,E=6,v=3,M=2,_=1,A=new Float32Array(v*E*x),S=new Float32Array(M*E*x),L=new Float32Array(_*E*x);for(let I=0;I<x;I++){let R=I%3*2/3-1,q=I>2?0:-1,y=[R,q,0,R+0.6666666666666666,q,0,R+0.6666666666666666,q+1,0,R,q,0,R+0.6666666666666666,q+1,0,R,q+1,0];A.set(y,v*E*I),S.set(m,M*E*I);let P=[I,I,I,I,I,I];L.set(P,_*E*I)}let V=new Xt;if(V.setAttribute("position",new $t(A,v)),V.setAttribute("uv",new $t(S,M)),V.setAttribute("faceIndex",new $t(L,_)),i.push(V),a>js)a--}return{lodPlanes:i,sizeLods:s,sigmas:o}}function kh(t,i,s){let o=new ji(t,i,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Qo(t,i,s,o,a){t.viewport.set(i,s,o,a),t.scissor.set(i,s,o,a)}function xg(t,i,s){let o=new Float32Array(_s),a=new H(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:uc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wh(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vh(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function Mg(t){let i=new WeakMap,s=null;function o(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,f=u===301||u===302;if(d||f){let p=i.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m){if(s===null)s=new to(t);return p=d?s.fromEquirectangular(h,p):s.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,i.set(h,p),p.texture}else if(p!==void 0)return p.texture;else{let x=h.image;if(d&&x&&x.height>0||f&&x&&a(x)){if(s===null)s=new to(t);return p=d?s.fromEquirectangular(h):s.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,i.set(h,p),h.addEventListener("dispose",l),p.texture}else return null}}}return h}function a(h){let u=0,d=6;for(let f=0;f<d;f++)if(h[f]!==void 0)u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=i.get(u);if(d!==void 0)i.delete(u),d.dispose()}function c(){if(i=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:c}}function bg(t){let i={};function s(o){if(i[o]!==void 0)return i[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return i[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)Yr("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function vg(t,i,s,o){let a={},l=new WeakMap;function c(p){let m=p.target;if(m.index!==null)i.remove(m.index);for(let E in m.attributes)i.remove(m.attributes[E]);for(let E in m.morphAttributes){let v=m.morphAttributes[E];for(let M=0,_=v.length;M<_;M++)i.remove(v[M])}m.removeEventListener("dispose",c),delete a[m.id];let x=l.get(m);if(x)i.remove(x),l.delete(m);if(o.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;s.memory.geometries--}function h(p,m){if(a[m.id]===!0)return m;return m.addEventListener("dispose",c),a[m.id]=!0,s.memory.geometries++,m}function u(p){let m=p.attributes;for(let E in m)i.update(m[E],t.ARRAY_BUFFER);let x=p.morphAttributes;for(let E in x){let v=x[E];for(let M=0,_=v.length;M<_;M++)i.update(v[M],t.ARRAY_BUFFER)}}function d(p){let m=[],x=p.index,E=p.attributes.position,v=0;if(x!==null){let A=x.array;v=x.version;for(let S=0,L=A.length;S<L;S+=3){let V=A[S+0],I=A[S+1],R=A[S+2];m.push(V,I,I,R,R,V)}}else if(E!==void 0){let A=E.array;v=E.version;for(let S=0,L=A.length/3-1;S<L;S+=3){let V=S+0,I=S+1,R=S+2;m.push(V,I,I,R,R,V)}}else return;let M=new((Xu(m))?lc:ac)(m,1);M.version=v;let _=l.get(p);if(_)i.remove(_);l.set(p,M)}function f(p){let m=l.get(p);if(m){let x=p.index;if(x!==null){if(m.version<x.version)d(p)}}else d(p);return l.get(p)}return{get:h,update:u,getWireframeAttribute:f}}function Eg(t,i,s){let o;function a(m){o=m}let l,c;function h(m){l=m.type,c=m.bytesPerElement}function u(m,x){t.drawElements(o,x,l,m*c),s.update(x,o,1)}function d(m,x,E){if(E===0)return;t.drawElementsInstanced(o,x,l,m*c,E),s.update(x,o,E)}function f(m,x,E){if(E===0)return;i.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,x,0,l,m,0,E);let M=0;for(let _=0;_<E;_++)M+=x[_];s.update(M,o,1)}function p(m,x,E,v){if(E===0)return;let M=i.get("WEBGL_multi_draw");if(M===null)for(let _=0;_<m.length;_++)d(m[_]/c,x[_],v[_]);else{M.multiDrawElementsInstancedWEBGL(o,x,0,l,m,0,v,0,E);let _=0;for(let A=0;A<E;A++)_+=x[A]*v[A];s.update(_,o,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function Sg(t){let i={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(l/3);break;case t.LINES:s.lines+=h*(l/2);break;case t.LINE_STRIP:s.lines+=h*(l-1);break;case t.LINE_LOOP:s.lines+=h*l;break;case t.POINTS:s.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:i,render:s,programs:null,autoReset:!0,reset:a,update:o}}function Tg(t,i,s){let o=new WeakMap,a=new Vt;function l(c,h,u){let d=c.morphTargetInfluences,f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=f!==void 0?f.length:0,m=o.get(h);if(m===void 0||m.count!==p){let y=function(){R.dispose(),o.delete(h),h.removeEventListener("dispose",y)};if(m!==void 0)m.texture.dispose();let x=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],_=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],S=0;if(x===!0)S=1;if(E===!0)S=2;if(v===!0)S=3;let L=h.attributes.position.count*S,V=1;if(L>i.maxTextureSize)V=Math.ceil(L/i.maxTextureSize),L=i.maxTextureSize;let I=new Float32Array(L*V*4*p),R=new rc(I,L,V,p);R.type=1015,R.needsUpdate=!0;let q=S*4;for(let P=0;P<p;P++){let N=M[P],K=_[P],oe=A[P],he=L*V*4*P;for(let xe=0;xe<N.count;xe++){let ue=xe*q;if(x===!0)a.fromBufferAttribute(N,xe),I[he+ue+0]=a.x,I[he+ue+1]=a.y,I[he+ue+2]=a.z,I[he+ue+3]=0;if(E===!0)a.fromBufferAttribute(K,xe),I[he+ue+4]=a.x,I[he+ue+5]=a.y,I[he+ue+6]=a.z,I[he+ue+7]=0;if(v===!0)a.fromBufferAttribute(oe,xe),I[he+ue+8]=a.x,I[he+ue+9]=a.y,I[he+ue+10]=a.z,I[he+ue+11]=oe.itemSize===4?a.w:1}}m={count:p,texture:R,size:new Re(L,V)},o.set(h,m),h.addEventListener("dispose",y)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let x=0;for(let v=0;v<d.length;v++)x+=d[v];let E=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(t,"morphTargetBaseInfluence",E),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",m.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}return{update:l}}function wg(t,i,s,o){let a=new WeakMap;function l(u){let d=o.render.frame,f=u.geometry,p=i.get(u,f);if(a.get(p)!==d)i.update(p),a.set(p,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(a.get(u)!==d){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,d)}}if(u.isSkinnedMesh){let m=u.skeleton;if(a.get(m)!==d)m.update(),a.set(m,d)}return p}function c(){a=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),s.remove(d.instanceMatrix),d.instanceColor!==null)s.remove(d.instanceColor)}return{update:l,dispose:c}}class dc extends dn{constructor(t,i,s,o,a,l,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&d===1026)s=1014;if(s===void 0&&d===1027)s=1020;super(null,o,a,l,c,h,d,s,u);this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);if(this.compareFunction!==null)i.compareFunction=this.compareFunction;return i}}var ed=new dn,Xh=new dc(1,1),td=new rc,nd=new Ku,id=new hc,Yh=[],qh=[],Kh=new Float32Array(16),$h=new Float32Array(9),Jh=new Float32Array(4);function rr(t,i,s){let o=t[0];if(o<=0||o>0)return t;let a=i*s,l=Yh[a];if(l===void 0)l=new Float32Array(a),Yh[a]=l;if(i!==0){o.toArray(l,0);for(let c=1,h=0;c!==i;++c)h+=s,t[c].toArray(l,h)}return l}function _n(t,i){if(t.length!==i.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==i[s])return!1;return!0}function xn(t,i){for(let s=0,o=i.length;s<o;s++)t[s]=i[s]}function Sa(t,i){let s=qh[i];if(s===void 0)s=new Int32Array(i),qh[i]=s;for(let o=0;o!==i;++o)s[o]=t.allocateTextureUnit();return s}function Ag(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1f(this.addr,i),s[0]=i}function Rg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2f(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(_n(s,i))return;t.uniform2fv(this.addr,i),xn(s,i)}}function Cg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3f(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else if(i.r!==void 0){if(s[0]!==i.r||s[1]!==i.g||s[2]!==i.b)t.uniform3f(this.addr,i.r,i.g,i.b),s[0]=i.r,s[1]=i.g,s[2]=i.b}else{if(_n(s,i))return;t.uniform3fv(this.addr,i),xn(s,i)}}function Pg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4f(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(_n(s,i))return;t.uniform4fv(this.addr,i),xn(s,i)}}function Ig(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(_n(s,i))return;t.uniformMatrix2fv(this.addr,!1,i),xn(s,i)}else{if(_n(s,o))return;Jh.set(o),t.uniformMatrix2fv(this.addr,!1,Jh),xn(s,o)}}function Lg(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(_n(s,i))return;t.uniformMatrix3fv(this.addr,!1,i),xn(s,i)}else{if(_n(s,o))return;$h.set(o),t.uniformMatrix3fv(this.addr,!1,$h),xn(s,o)}}function Dg(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(_n(s,i))return;t.uniformMatrix4fv(this.addr,!1,i),xn(s,i)}else{if(_n(s,o))return;Kh.set(o),t.uniformMatrix4fv(this.addr,!1,Kh),xn(s,o)}}function Fg(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1i(this.addr,i),s[0]=i}function Og(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2i(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(_n(s,i))return;t.uniform2iv(this.addr,i),xn(s,i)}}function Ng(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3i(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(_n(s,i))return;t.uniform3iv(this.addr,i),xn(s,i)}}function Ug(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4i(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(_n(s,i))return;t.uniform4iv(this.addr,i),xn(s,i)}}function Hg(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1ui(this.addr,i),s[0]=i}function Bg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2ui(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(_n(s,i))return;t.uniform2uiv(this.addr,i),xn(s,i)}}function zg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3ui(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(_n(s,i))return;t.uniform3uiv(this.addr,i),xn(s,i)}}function Gg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4ui(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(_n(s,i))return;t.uniform4uiv(this.addr,i),xn(s,i)}}function kg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)Xh.compareFunction=515,l=Xh;else l=ed;s.setTexture2D(i||l,a)}function Wg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(i||nd,a)}function Vg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(i||id,a)}function Xg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(i||td,a)}function Yg(t){switch(t){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Hg;case 36294:return Bg;case 36295:return zg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Xg}}function qg(t,i){t.uniform1fv(this.addr,i)}function Kg(t,i){let s=rr(i,this.size,2);t.uniform2fv(this.addr,s)}function $g(t,i){let s=rr(i,this.size,3);t.uniform3fv(this.addr,s)}function Jg(t,i){let s=rr(i,this.size,4);t.uniform4fv(this.addr,s)}function Zg(t,i){let s=rr(i,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function jg(t,i){let s=rr(i,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function Qg(t,i){let s=rr(i,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function ey(t,i){t.uniform1iv(this.addr,i)}function ty(t,i){t.uniform2iv(this.addr,i)}function ny(t,i){t.uniform3iv(this.addr,i)}function iy(t,i){t.uniform4iv(this.addr,i)}function sy(t,i){t.uniform1uiv(this.addr,i)}function ry(t,i){t.uniform2uiv(this.addr,i)}function oy(t,i){t.uniform3uiv(this.addr,i)}function ay(t,i){t.uniform4uiv(this.addr,i)}function ly(t,i,s){let o=this.cache,a=i.length,l=Sa(s,a);if(!_n(o,l))t.uniform1iv(this.addr,l),xn(o,l);for(let c=0;c!==a;++c)s.setTexture2D(i[c]||ed,l[c])}function cy(t,i,s){let o=this.cache,a=i.length,l=Sa(s,a);if(!_n(o,l))t.uniform1iv(this.addr,l),xn(o,l);for(let c=0;c!==a;++c)s.setTexture3D(i[c]||nd,l[c])}function hy(t,i,s){let o=this.cache,a=i.length,l=Sa(s,a);if(!_n(o,l))t.uniform1iv(this.addr,l),xn(o,l);for(let c=0;c!==a;++c)s.setTextureCube(i[c]||id,l[c])}function uy(t,i,s){let o=this.cache,a=i.length,l=Sa(s,a);if(!_n(o,l))t.uniform1iv(this.addr,l),xn(o,l);for(let c=0;c!==a;++c)s.setTexture2DArray(i[c]||td,l[c])}function dy(t){switch(t){case 5126:return qg;case 35664:return Kg;case 35665:return $g;case 35666:return Jg;case 35674:return Zg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}class sd{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Yg(i.type)}}class rd{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=dy(i.type)}}class od{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let c=o[a];c.setValue(t,i[c.id],s)}}}var zl=/(\w+)(\])?(\[|\.)?/g;function Zh(t,i){t.seq.push(i),t.map[i.id]=i}function fy(t,i,s){let o=t.name,a=o.length;zl.lastIndex=0;while(!0){let l=zl.exec(o),c=zl.lastIndex,h=l[1],u=l[2]==="]",d=l[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===a){Zh(s,d===void 0?new sd(h,t,i):new rd(h,t,i));break}else{let p=s.map[h];if(p===void 0)p=new od(h),Zh(s,p);s=p}}}class Jr{constructor(t,i){this.seq=[],this.map={};let s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(i,o),l=t.getUniformLocation(i,a.name);fy(a,l,this)}}setValue(t,i,s,o){let a=this.map[i];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,i,s){let o=i[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,i,s,o){for(let a=0,l=i.length;a!==l;++a){let c=i[a],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,o)}}static seqWithValue(t,i){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in i)s.push(l)}return s}}function jh(t,i,s){let o=t.createShader(i);return t.shaderSource(o,s),t.compileShader(o),o}var py=37297,my=0;function gy(t,i){let s=t.split(`
`),o=[],a=Math.max(i-6,0),l=Math.min(i+6,s.length);for(let c=a;c<l;c++){let h=c+1;o.push(`${h===i?">":" "} ${h}: ${s[c]}`)}return o.join(`
`)}var Qh=new Pt;function yy(t){Ot._getMatrix(Qh,Ot.workingColorSpace,t);let i=`mat3( ${Qh.elements.map((s)=>s.toFixed(4))} )`;switch(Ot.getTransfer(t)){case"linear":return[i,"LinearTransferOETF"];case"srgb":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[i,"LinearTransferOETF"]}}function eu(t,i,s){let o=t.getShaderParameter(i,t.COMPILE_STATUS),a=t.getShaderInfoLog(i).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+gy(t.getShaderSource(i),c)}else return a}function _y(t,i){let s=yy(i);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function xy(t,i){let s;switch(i){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var ea=new H;function My(){Ot.getLuminanceCoefficients(ea);let t=ea.x.toFixed(4),i=ea.y.toFixed(4),s=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${i}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function by(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function vy(t){let i=[];for(let s in t){let o=t[s];if(o===!1)continue;i.push("#define "+s+" "+o)}return i.join(`
`)}function Ey(t,i){let s={},o=t.getProgramParameter(i,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(i,a),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;s[c]={type:l.type,location:t.getAttribLocation(i,c),locationSize:h}}return s}function qr(t){return t!==""}function tu(t,i){let s=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function nu(t,i){return t.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(t){return t.replace(Sy,wy)}var Ty=new Map;function wy(t,i){let s=It[i];if(s===void 0){let o=Ty.get(i);if(o!==void 0)s=It[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',i,o);else throw Error("Can not resolve #include <"+i+">")}return Jl(s)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(t){return t.replace(Ay,Ry)}function Ry(t,i,s,o){let a="";for(let l=parseInt(i);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function su(t){let i=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return i}function Cy(t){let i="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)i="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)i="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)i="SHADOWMAP_TYPE_VSM";return i}function Py(t){let i="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:i="ENVMAP_TYPE_CUBE";break;case 306:i="ENVMAP_TYPE_CUBE_UV";break}return i}function Iy(t){let i="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:i="ENVMAP_MODE_REFRACTION";break}return i}function Ly(t){let i="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:i="ENVMAP_BLENDING_MULTIPLY";break;case 1:i="ENVMAP_BLENDING_MIX";break;case 2:i="ENVMAP_BLENDING_ADD";break}return i}function Dy(t){let i=t.envMapCubeUVHeight;if(i===null)return null;let s=Math.log2(i)-2,o=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function Fy(t,i,s,o){let a=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=s,u=Cy(s),d=Py(s),f=Iy(s),p=Ly(s),m=Dy(s),x=by(s),E=vy(l),v=a.createProgram(),M,_,A=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E].filter(qr).join(`
`),M.length>0)M+=`
`;if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E].filter(qr).join(`
`),_.length>0)_+=`
`}else M=[su(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+f:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),_=[su(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.envMap?"#define "+f:"",s.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?It.tonemapping_pars_fragment:"",s.toneMapping!==0?xy("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,_y("linearToOutputTexel",s.outputColorSpace),My(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(qr).join(`
`);if(c=Jl(c),c=tu(c,s),c=nu(c,s),h=Jl(h),h=tu(h,s),h=nu(h,s),c=iu(c),h=iu(h),s.isRawShaderMaterial!==!0)A=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_;let S=A+M+c,L=A+_+h,V=jh(a,a.VERTEX_SHADER,S),I=jh(a,a.FRAGMENT_SHADER,L);if(a.attachShader(v,V),a.attachShader(v,I),s.index0AttributeName!==void 0)a.bindAttribLocation(v,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(v,0,"position");a.linkProgram(v);function R(N){if(t.debug.checkShaderErrors){let K=a.getProgramInfoLog(v).trim(),oe=a.getShaderInfoLog(V).trim(),he=a.getShaderInfoLog(I).trim(),xe=!0,ue=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(xe=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,v,V,I);else{let Se=eu(a,V,"vertex"),fe=eu(a,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+K+`
`+Se+`
`+fe)}else if(K!=="")console.warn("THREE.WebGLProgram: Program Info Log:",K);else if(oe===""||he==="")ue=!1;if(ue)N.diagnostics={runnable:xe,programLog:K,vertexShader:{log:oe,prefix:M},fragmentShader:{log:he,prefix:_}}}a.deleteShader(V),a.deleteShader(I),q=new Jr(a,v),y=Ey(a,v)}let q;this.getUniforms=function(){if(q===void 0)R(this);return q};let y;this.getAttributes=function(){if(y===void 0)R(this);return y};let P=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=a.getProgramParameter(v,py);return P},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=my++,this.cacheKey=i,this.usedTimes=1,this.program=v,this.vertexShader=V,this.fragmentShader=I,this}var Oy=0;class ad{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:i,fragmentShader:s}=t,o=this._getShaderStage(i),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let i=this.materialCache.get(t);for(let s of i)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,s=i.get(t);if(s===void 0)s=new Set,i.set(t,s);return s}_getShaderStage(t){let i=this.shaderCache,s=i.get(t);if(s===void 0)s=new ld(t),i.set(t,s);return s}}class ld{constructor(t){this.id=Oy++,this.code=t,this.usedTimes=0}}function Ny(t,i,s,o,a,l,c){let h=new oc,u=new ad,d=new Set,f=[],{logarithmicDepthBuffer:p,vertexTextures:m,precision:x}=a,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){if(d.add(y),y===0)return"uv";return`uv${y}`}function M(y,P,N,K,oe){let he=K.fog,xe=oe.geometry,ue=y.isMeshStandardMaterial?K.environment:null,Se=(y.isMeshStandardMaterial?s:i).get(y.envMap||ue),fe=!!Se&&Se.mapping===306?Se.image.height:null,Ge=E[y.type];if(y.precision!==null){if(x=a.getMaxPrecision(y.precision),x!==y.precision)console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",x,"instead.")}let we=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,_t=we!==void 0?we.length:0,Mt=0;if(xe.morphAttributes.position!==void 0)Mt=1;if(xe.morphAttributes.normal!==void 0)Mt=2;if(xe.morphAttributes.color!==void 0)Mt=3;let Me,pe,je,it;if(Ge){let Et=xi[Ge];Me=Et.vertexShader,pe=Et.fragmentShader}else Me=y.vertexShader,pe=y.fragmentShader,u.update(y),je=u.getVertexShaderID(y),it=u.getFragmentShaderID(y);let ze=t.getRenderTarget(),yt=t.state.buffers.depth.getReversed(),At=oe.isInstancedMesh===!0,pt=oe.isBatchedMesh===!0,Ee=!!y.map,Ne=!!y.matcap,z=!!Se,Ve=!!y.aoMap,Ae=!!y.lightMap,tt=!!y.bumpMap,Le=!!y.normalMap,bt=!!y.displacementMap,Ke=!!y.emissiveMap,B=!!y.metalnessMap,C=!!y.roughnessMap,T=y.anisotropy>0,O=y.clearcoat>0,J=y.dispersion>0,Y=y.iridescence>0,ne=y.sheen>0,be=y.transmission>0,me=T&&!!y.anisotropyMap,Te=O&&!!y.clearcoatMap,rt=O&&!!y.clearcoatNormalMap,Ce=O&&!!y.clearcoatRoughnessMap,Ue=Y&&!!y.iridescenceMap,Qe=Y&&!!y.iridescenceThicknessMap,ct=ne&&!!y.sheenColorMap,Xe=ne&&!!y.sheenRoughnessMap,mt=!!y.specularMap,ht=!!y.specularColorMap,vt=!!y.specularIntensityMap,X=be&&!!y.transmissionMap,Pe=be&&!!y.thicknessMap,_e=!!y.gradientMap,ve=!!y.alphaMap,$e=y.alphaTest>0,Ye=!!y.alphaHash,et=!!y.extensions,ot=0;if(y.toneMapped){if(ze===null||ze.isXRRenderTarget===!0)ot=t.toneMapping}let Rt={shaderID:Ge,shaderType:y.type,shaderName:y.name,vertexShader:Me,fragmentShader:pe,defines:y.defines,customVertexShaderID:je,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:x,batching:pt,batchingColor:pt&&oe._colorsTexture!==null,instancing:At,instancingColor:At&&oe.instanceColor!==null,instancingMorph:At&&oe.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ze===null?t.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:"srgb-linear",alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:Ne,envMap:z,envMapMode:z&&Se.mapping,envMapCubeUVHeight:fe,aoMap:Ve,lightMap:Ae,bumpMap:tt,normalMap:Le,displacementMap:m&&bt,emissiveMap:Ke,normalMapObjectSpace:Le&&y.normalMapType===1,normalMapTangentSpace:Le&&y.normalMapType===0,metalnessMap:B,roughnessMap:C,anisotropy:T,anisotropyMap:me,clearcoat:O,clearcoatMap:Te,clearcoatNormalMap:rt,clearcoatRoughnessMap:Ce,dispersion:J,iridescence:Y,iridescenceMap:Ue,iridescenceThicknessMap:Qe,sheen:ne,sheenColorMap:ct,sheenRoughnessMap:Xe,specularMap:mt,specularColorMap:ht,specularIntensityMap:vt,transmission:be,transmissionMap:X,thicknessMap:Pe,gradientMap:_e,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:ve,alphaTest:$e,alphaHash:Ye,combine:y.combine,mapUv:Ee&&v(y.map.channel),aoMapUv:Ve&&v(y.aoMap.channel),lightMapUv:Ae&&v(y.lightMap.channel),bumpMapUv:tt&&v(y.bumpMap.channel),normalMapUv:Le&&v(y.normalMap.channel),displacementMapUv:bt&&v(y.displacementMap.channel),emissiveMapUv:Ke&&v(y.emissiveMap.channel),metalnessMapUv:B&&v(y.metalnessMap.channel),roughnessMapUv:C&&v(y.roughnessMap.channel),anisotropyMapUv:me&&v(y.anisotropyMap.channel),clearcoatMapUv:Te&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&v(y.sheenRoughnessMap.channel),specularMapUv:mt&&v(y.specularMap.channel),specularColorMapUv:ht&&v(y.specularColorMap.channel),specularIntensityMapUv:vt&&v(y.specularIntensityMap.channel),transmissionMapUv:X&&v(y.transmissionMap.channel),thicknessMapUv:Pe&&v(y.thicknessMap.channel),alphaMapUv:ve&&v(y.alphaMap.channel),vertexTangents:!!xe.attributes.tangent&&(Le||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,pointsUvs:oe.isPoints===!0&&!!xe.attributes.uv&&(Ee||ve),fog:!!he,useFog:y.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:yt,skinning:oe.isSkinnedMesh===!0,morphTargets:xe.morphAttributes.position!==void 0,morphNormals:xe.morphAttributes.normal!==void 0,morphColors:xe.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Mt,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&Ot.getTransfer(y.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Ke&&y.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(y.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||pt)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Rt.vertexUv1s=d.has(1),Rt.vertexUv2s=d.has(2),Rt.vertexUv3s=d.has(3),d.clear(),Rt}function _(y){let P=[];if(y.shaderID)P.push(y.shaderID);else P.push(y.customVertexShaderID),P.push(y.customFragmentShaderID);if(y.defines!==void 0)for(let N in y.defines)P.push(N),P.push(y.defines[N]);if(y.isRawShaderMaterial===!1)A(P,y),S(P,y),P.push(t.outputColorSpace);return P.push(y.customProgramCacheKey),P.join()}function A(y,P){y.push(P.precision),y.push(P.outputColorSpace),y.push(P.envMapMode),y.push(P.envMapCubeUVHeight),y.push(P.mapUv),y.push(P.alphaMapUv),y.push(P.lightMapUv),y.push(P.aoMapUv),y.push(P.bumpMapUv),y.push(P.normalMapUv),y.push(P.displacementMapUv),y.push(P.emissiveMapUv),y.push(P.metalnessMapUv),y.push(P.roughnessMapUv),y.push(P.anisotropyMapUv),y.push(P.clearcoatMapUv),y.push(P.clearcoatNormalMapUv),y.push(P.clearcoatRoughnessMapUv),y.push(P.iridescenceMapUv),y.push(P.iridescenceThicknessMapUv),y.push(P.sheenColorMapUv),y.push(P.sheenRoughnessMapUv),y.push(P.specularMapUv),y.push(P.specularColorMapUv),y.push(P.specularIntensityMapUv),y.push(P.transmissionMapUv),y.push(P.thicknessMapUv),y.push(P.combine),y.push(P.fogExp2),y.push(P.sizeAttenuation),y.push(P.morphTargetsCount),y.push(P.morphAttributeCount),y.push(P.numDirLights),y.push(P.numPointLights),y.push(P.numSpotLights),y.push(P.numSpotLightMaps),y.push(P.numHemiLights),y.push(P.numRectAreaLights),y.push(P.numDirLightShadows),y.push(P.numPointLightShadows),y.push(P.numSpotLightShadows),y.push(P.numSpotLightShadowsWithMaps),y.push(P.numLightProbes),y.push(P.shadowMapType),y.push(P.toneMapping),y.push(P.numClippingPlanes),y.push(P.numClipIntersection),y.push(P.depthPacking)}function S(y,P){if(h.disableAll(),P.supportsVertexTextures)h.enable(0);if(P.instancing)h.enable(1);if(P.instancingColor)h.enable(2);if(P.instancingMorph)h.enable(3);if(P.matcap)h.enable(4);if(P.envMap)h.enable(5);if(P.normalMapObjectSpace)h.enable(6);if(P.normalMapTangentSpace)h.enable(7);if(P.clearcoat)h.enable(8);if(P.iridescence)h.enable(9);if(P.alphaTest)h.enable(10);if(P.vertexColors)h.enable(11);if(P.vertexAlphas)h.enable(12);if(P.vertexUv1s)h.enable(13);if(P.vertexUv2s)h.enable(14);if(P.vertexUv3s)h.enable(15);if(P.vertexTangents)h.enable(16);if(P.anisotropy)h.enable(17);if(P.alphaHash)h.enable(18);if(P.batching)h.enable(19);if(P.dispersion)h.enable(20);if(P.batchingColor)h.enable(21);if(y.push(h.mask),h.disableAll(),P.fog)h.enable(0);if(P.useFog)h.enable(1);if(P.flatShading)h.enable(2);if(P.logarithmicDepthBuffer)h.enable(3);if(P.reverseDepthBuffer)h.enable(4);if(P.skinning)h.enable(5);if(P.morphTargets)h.enable(6);if(P.morphNormals)h.enable(7);if(P.morphColors)h.enable(8);if(P.premultipliedAlpha)h.enable(9);if(P.shadowMapEnabled)h.enable(10);if(P.doubleSided)h.enable(11);if(P.flipSided)h.enable(12);if(P.useDepthPacking)h.enable(13);if(P.dithering)h.enable(14);if(P.transmission)h.enable(15);if(P.sheen)h.enable(16);if(P.opaque)h.enable(17);if(P.pointsUvs)h.enable(18);if(P.decodeVideoTexture)h.enable(19);if(P.decodeVideoTextureEmissive)h.enable(20);if(P.alphaToCoverage)h.enable(21);y.push(h.mask)}function L(y){let P=E[y.type],N;if(P){let K=xi[P];N=wp.clone(K.uniforms)}else N=y.uniforms;return N}function V(y,P){let N;for(let K=0,oe=f.length;K<oe;K++){let he=f[K];if(he.cacheKey===P){N=he,++N.usedTimes;break}}if(N===void 0)N=new Fy(t,P,y,l),f.push(N);return N}function I(y){if(--y.usedTimes===0){let P=f.indexOf(y);f[P]=f[f.length-1],f.pop(),y.destroy()}}function R(y){u.remove(y)}function q(){u.dispose()}return{getParameters:M,getProgramCacheKey:_,getUniforms:L,acquireProgram:V,releaseProgram:I,releaseShaderCache:R,programs:f,dispose:q}}function Uy(){let t=new WeakMap;function i(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function o(c){t.delete(c)}function a(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:i,get:s,remove:o,update:a,dispose:l}}function Hy(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.material.id!==i.material.id)return t.material.id-i.material.id;else if(t.z!==i.z)return t.z-i.z;else return t.id-i.id}function ru(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.z!==i.z)return i.z-t.z;else return t.id-i.id}function ou(){let t=[],i=0,s=[],o=[],a=[];function l(){i=0,s.length=0,o.length=0,a.length=0}function c(p,m,x,E,v,M){let _=t[i];if(_===void 0)_={id:p.id,object:p,geometry:m,material:x,groupOrder:E,renderOrder:p.renderOrder,z:v,group:M},t[i]=_;else _.id=p.id,_.object=p,_.geometry=m,_.material=x,_.groupOrder=E,_.renderOrder=p.renderOrder,_.z=v,_.group=M;return i++,_}function h(p,m,x,E,v,M){let _=c(p,m,x,E,v,M);if(x.transmission>0)o.push(_);else if(x.transparent===!0)a.push(_);else s.push(_)}function u(p,m,x,E,v,M){let _=c(p,m,x,E,v,M);if(x.transmission>0)o.unshift(_);else if(x.transparent===!0)a.unshift(_);else s.unshift(_)}function d(p,m){if(s.length>1)s.sort(p||Hy);if(o.length>1)o.sort(m||ru);if(a.length>1)a.sort(m||ru)}function f(){for(let p=i,m=t.length;p<m;p++){let x=t[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:h,unshift:u,finish:f,sort:d}}function By(){let t=new WeakMap;function i(o,a){let l=t.get(o),c;if(l===void 0)c=new ou,t.set(o,[c]);else if(a>=l.length)c=new ou,l.push(c);else c=l[a];return c}function s(){t=new WeakMap}return{get:i,dispose:s}}function zy(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={direction:new H,color:new De};break;case"SpotLight":s={position:new H,direction:new H,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new H,color:new De,distance:0,decay:0};break;case"HemisphereLight":s={direction:new H,skyColor:new De,groundColor:new De};break;case"RectAreaLight":s={color:new De,position:new H,halfWidth:new H,halfHeight:new H};break}return t[i.id]=s,s}}}function Gy(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1000};break}return t[i.id]=s,s}}}var ky=0;function Wy(t,i){return(i.castShadow?2:0)-(t.castShadow?2:0)+(i.map?1:0)-(t.map?1:0)}function Vy(t){let i=new zy,s=Gy(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)o.probe.push(new H);let a=new H,l=new wt,c=new wt;function h(d){let f=0,p=0,m=0;for(let y=0;y<9;y++)o.probe[y].set(0,0,0);let x=0,E=0,v=0,M=0,_=0,A=0,S=0,L=0,V=0,I=0,R=0;d.sort(Wy);for(let y=0,P=d.length;y<P;y++){let N=d[y],{color:K,intensity:oe,distance:he}=N,xe=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=K.r*oe,p+=K.g*oe,m+=K.b*oe;else if(N.isLightProbe){for(let ue=0;ue<9;ue++)o.probe[ue].addScaledVector(N.sh.coefficients[ue],oe);R++}else if(N.isDirectionalLight){let ue=i.get(N);if(ue.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Se=N.shadow,fe=s.get(N);fe.shadowIntensity=Se.intensity,fe.shadowBias=Se.bias,fe.shadowNormalBias=Se.normalBias,fe.shadowRadius=Se.radius,fe.shadowMapSize=Se.mapSize,o.directionalShadow[x]=fe,o.directionalShadowMap[x]=xe,o.directionalShadowMatrix[x]=N.shadow.matrix,A++}o.directional[x]=ue,x++}else if(N.isSpotLight){let ue=i.get(N);ue.position.setFromMatrixPosition(N.matrixWorld),ue.color.copy(K).multiplyScalar(oe),ue.distance=he,ue.coneCos=Math.cos(N.angle),ue.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ue.decay=N.decay,o.spot[v]=ue;let Se=N.shadow;if(N.map){if(o.spotLightMap[V]=N.map,V++,Se.updateMatrices(N),N.castShadow)I++}if(o.spotLightMatrix[v]=Se.matrix,N.castShadow){let fe=s.get(N);fe.shadowIntensity=Se.intensity,fe.shadowBias=Se.bias,fe.shadowNormalBias=Se.normalBias,fe.shadowRadius=Se.radius,fe.shadowMapSize=Se.mapSize,o.spotShadow[v]=fe,o.spotShadowMap[v]=xe,L++}v++}else if(N.isRectAreaLight){let ue=i.get(N);ue.color.copy(K).multiplyScalar(oe),ue.halfWidth.set(N.width*0.5,0,0),ue.halfHeight.set(0,N.height*0.5,0),o.rectArea[M]=ue,M++}else if(N.isPointLight){let ue=i.get(N);if(ue.color.copy(N.color).multiplyScalar(N.intensity),ue.distance=N.distance,ue.decay=N.decay,N.castShadow){let Se=N.shadow,fe=s.get(N);fe.shadowIntensity=Se.intensity,fe.shadowBias=Se.bias,fe.shadowNormalBias=Se.normalBias,fe.shadowRadius=Se.radius,fe.shadowMapSize=Se.mapSize,fe.shadowCameraNear=Se.camera.near,fe.shadowCameraFar=Se.camera.far,o.pointShadow[E]=fe,o.pointShadowMap[E]=xe,o.pointShadowMatrix[E]=N.shadow.matrix,S++}o.point[E]=ue,E++}else if(N.isHemisphereLight){let ue=i.get(N);ue.skyColor.copy(N.color).multiplyScalar(oe),ue.groundColor.copy(N.groundColor).multiplyScalar(oe),o.hemi[_]=ue,_++}}if(M>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=Je.LTC_FLOAT_1,o.rectAreaLTC2=Je.LTC_FLOAT_2;else o.rectAreaLTC1=Je.LTC_HALF_1,o.rectAreaLTC2=Je.LTC_HALF_2;o.ambient[0]=f,o.ambient[1]=p,o.ambient[2]=m;let q=o.hash;if(q.directionalLength!==x||q.pointLength!==E||q.spotLength!==v||q.rectAreaLength!==M||q.hemiLength!==_||q.numDirectionalShadows!==A||q.numPointShadows!==S||q.numSpotShadows!==L||q.numSpotMaps!==V||q.numLightProbes!==R)o.directional.length=x,o.spot.length=v,o.rectArea.length=M,o.point.length=E,o.hemi.length=_,o.directionalShadow.length=A,o.directionalShadowMap.length=A,o.pointShadow.length=S,o.pointShadowMap.length=S,o.spotShadow.length=L,o.spotShadowMap.length=L,o.directionalShadowMatrix.length=A,o.pointShadowMatrix.length=S,o.spotLightMatrix.length=L+V-I,o.spotLightMap.length=V,o.numSpotLightShadowsWithMaps=I,o.numLightProbes=R,q.directionalLength=x,q.pointLength=E,q.spotLength=v,q.rectAreaLength=M,q.hemiLength=_,q.numDirectionalShadows=A,q.numPointShadows=S,q.numSpotShadows=L,q.numSpotMaps=V,q.numLightProbes=R,o.version=ky++}function u(d,f){let p=0,m=0,x=0,E=0,v=0,M=f.matrixWorldInverse;for(let _=0,A=d.length;_<A;_++){let S=d[_];if(S.isDirectionalLight){let L=o.directional[p];L.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(a),L.direction.transformDirection(M),p++}else if(S.isSpotLight){let L=o.spot[x];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(M),L.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(a),L.direction.transformDirection(M),x++}else if(S.isRectAreaLight){let L=o.rectArea[E];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(M),c.identity(),l.copy(S.matrixWorld),l.premultiply(M),c.extractRotation(l),L.halfWidth.set(S.width*0.5,0,0),L.halfHeight.set(0,S.height*0.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),E++}else if(S.isPointLight){let L=o.point[m];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(M),m++}else if(S.isHemisphereLight){let L=o.hemi[v];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(M),v++}}}return{setup:h,setupView:u,state:o}}function au(t){let i=new Vy(t),s=[],o=[];function a(f){d.camera=f,s.length=0,o.length=0}function l(f){s.push(f)}function c(f){o.push(f)}function h(){i.setup(s)}function u(f){i.setupView(s,f)}let d={lightsArray:s,shadowsArray:o,camera:null,lights:i,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function Xy(t){let i=new WeakMap;function s(a,l=0){let c=i.get(a),h;if(c===void 0)h=new au(t),i.set(a,[h]);else if(l>=c.length)h=new au(t),c.push(h);else h=c[l];return h}function o(){i=new WeakMap}return{get:s,dispose:o}}class cd extends Vn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hd extends Vn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`;function Ky(t,i,s){let o=new Ea,a=new Re,l=new Re,c=new Vt,h=new cd({depthPacking:3201}),u=new hd,d={},f=s.maxTextureSize,p={[0]:1,[1]:0,[2]:2},m=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Yy,fragmentShader:qy}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let E=new Xt;E.setAttribute("position",new $t(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new ie(E,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(I,R,q){if(M.enabled===!1)return;if(M.autoUpdate===!1&&M.needsUpdate===!1)return;if(I.length===0)return;let y=t.getRenderTarget(),P=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),K=t.state;K.setBlending(0),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let oe=_!==3&&this.type===3,he=_===3&&this.type!==3;for(let xe=0,ue=I.length;xe<ue;xe++){let Se=I[xe],fe=Se.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",Se,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;a.copy(fe.mapSize);let Ge=fe.getFrameExtents();if(a.multiply(Ge),l.copy(fe.mapSize),a.x>f||a.y>f){if(a.x>f)l.x=Math.floor(f/Ge.x),a.x=l.x*Ge.x,fe.mapSize.x=l.x;if(a.y>f)l.y=Math.floor(f/Ge.y),a.y=l.y*Ge.y,fe.mapSize.y=l.y}if(fe.map===null||oe===!0||he===!0){let _t=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(fe.map!==null)fe.map.dispose();fe.map=new ji(a.x,a.y,_t),fe.map.texture.name=Se.name+".shadowMap",fe.camera.updateProjectionMatrix()}t.setRenderTarget(fe.map),t.clear();let we=fe.getViewportCount();for(let _t=0;_t<we;_t++){let Mt=fe.getViewport(_t);c.set(l.x*Mt.x,l.y*Mt.y,l.x*Mt.z,l.y*Mt.w),K.viewport(c),fe.updateMatrices(Se,_t),o=fe.getFrustum(),L(R,q,fe.camera,Se,this.type)}if(fe.isPointLightShadow!==!0&&this.type===3)A(fe,q);fe.needsUpdate=!1}_=this.type,M.needsUpdate=!1,t.setRenderTarget(y,P,N)};function A(I,R){let q=i.update(v);if(m.defines.VSM_SAMPLES!==I.blurSamples)m.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new ji(a.x,a.y);m.uniforms.shadow_pass.value=I.map.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,t.setRenderTarget(I.mapPass),t.clear(),t.renderBufferDirect(R,null,q,m,v,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,t.setRenderTarget(I.map),t.clear(),t.renderBufferDirect(R,null,q,x,v,null)}function S(I,R,q,y){let P=null,N=q.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(N!==void 0)P=N;else if(P=q.isPointLight===!0?u:h,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let K=P.uuid,oe=R.uuid,he=d[K];if(he===void 0)he={},d[K]=he;let xe=he[oe];if(xe===void 0)xe=P.clone(),he[oe]=xe,R.addEventListener("dispose",V);P=xe}if(P.visible=R.visible,P.wireframe=R.wireframe,y===3)P.side=R.shadowSide!==null?R.shadowSide:R.side;else P.side=R.shadowSide!==null?R.shadowSide:p[R.side];if(P.alphaMap=R.alphaMap,P.alphaTest=R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,q.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let K=t.properties.get(P);K.light=q}return P}function L(I,R,q,y,P){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&P===3)&&(!I.frustumCulled||o.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,I.matrixWorld);let oe=i.update(I),he=I.material;if(Array.isArray(he)){let xe=oe.groups;for(let ue=0,Se=xe.length;ue<Se;ue++){let fe=xe[ue],Ge=he[fe.materialIndex];if(Ge&&Ge.visible){let we=S(I,Ge,y,P);I.onBeforeShadow(t,I,R,q,oe,we,fe),t.renderBufferDirect(q,null,oe,we,I,fe),I.onAfterShadow(t,I,R,q,oe,we,fe)}}}else if(he.visible){let xe=S(I,he,y,P);I.onBeforeShadow(t,I,R,q,oe,xe,null),t.renderBufferDirect(q,null,oe,xe,I,null),I.onAfterShadow(t,I,R,q,oe,xe,null)}}}let K=I.children;for(let oe=0,he=K.length;oe<he;oe++)L(K[oe],R,q,y,P)}function V(I){I.target.removeEventListener("dispose",V);for(let q in d){let y=d[q],P=I.target.uuid;if(P in y)y[P].dispose(),delete y[P]}}}var $y={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function Jy(t,i){function s(){let X=!1,Pe=new Vt,_e=null,ve=new Vt(0,0,0,0);return{setMask:function($e){if(_e!==$e&&!X)t.colorMask($e,$e,$e,$e),_e=$e},setLocked:function($e){X=$e},setClear:function($e,Ye,et,ot,Rt){if(Rt===!0)$e*=ot,Ye*=ot,et*=ot;if(Pe.set($e,Ye,et,ot),ve.equals(Pe)===!1)t.clearColor($e,Ye,et,ot),ve.copy(Pe)},reset:function(){X=!1,_e=null,ve.set(-1,0,0,0)}}}function o(){let X=!1,Pe=!1,_e=null,ve=null,$e=null;return{setReversed:function(Ye){if(Pe!==Ye){let et=i.get("EXT_clip_control");if(Pe)et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT);else et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);let ot=$e;$e=null,this.setClear(ot)}Pe=Ye},getReversed:function(){return Pe},setTest:function(Ye){if(Ye)ze(t.DEPTH_TEST);else yt(t.DEPTH_TEST)},setMask:function(Ye){if(_e!==Ye&&!X)t.depthMask(Ye),_e=Ye},setFunc:function(Ye){if(Pe)Ye=$y[Ye];if(ve!==Ye){switch(Ye){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ve=Ye}},setLocked:function(Ye){X=Ye},setClear:function(Ye){if($e!==Ye){if(Pe)Ye=1-Ye;t.clearDepth(Ye),$e=Ye}},reset:function(){X=!1,_e=null,ve=null,$e=null,Pe=!1}}}function a(){let X=!1,Pe=null,_e=null,ve=null,$e=null,Ye=null,et=null,ot=null,Rt=null;return{setTest:function(Et){if(!X)if(Et)ze(t.STENCIL_TEST);else yt(t.STENCIL_TEST)},setMask:function(Et){if(Pe!==Et&&!X)t.stencilMask(Et),Pe=Et},setFunc:function(Et,en,tn){if(_e!==Et||ve!==en||$e!==tn)t.stencilFunc(Et,en,tn),_e=Et,ve=en,$e=tn},setOp:function(Et,en,tn){if(Ye!==Et||et!==en||ot!==tn)t.stencilOp(Et,en,tn),Ye=Et,et=en,ot=tn},setLocked:function(Et){X=Et},setClear:function(Et){if(Rt!==Et)t.clearStencil(Et),Rt=Et},reset:function(){X=!1,Pe=null,_e=null,ve=null,$e=null,Ye=null,et=null,ot=null,Rt=null}}}let l=new s,c=new o,h=new a,u=new WeakMap,d=new WeakMap,f={},p={},m=new WeakMap,x=[],E=null,v=!1,M=null,_=null,A=null,S=null,L=null,V=null,I=null,R=new De(0,0,0),q=0,y=!1,P=null,N=null,K=null,oe=null,he=null,xe=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,Se=0,fe=t.getParameter(t.VERSION);if(fe.indexOf("WebGL")!==-1)Se=parseFloat(/^WebGL (\d)/.exec(fe)[1]),ue=Se>=1;else if(fe.indexOf("OpenGL ES")!==-1)Se=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),ue=Se>=2;let Ge=null,we={},_t=t.getParameter(t.SCISSOR_BOX),Mt=t.getParameter(t.VIEWPORT),Me=new Vt().fromArray(_t),pe=new Vt().fromArray(Mt);function je(X,Pe,_e,ve){let $e=new Uint8Array(4),Ye=t.createTexture();t.bindTexture(X,Ye),t.texParameteri(X,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(X,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let et=0;et<_e;et++)if(X===t.TEXTURE_3D||X===t.TEXTURE_2D_ARRAY)t.texImage3D(Pe,0,t.RGBA,1,1,ve,0,t.RGBA,t.UNSIGNED_BYTE,$e);else t.texImage2D(Pe+et,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,$e);return Ye}let it={};it[t.TEXTURE_2D]=je(t.TEXTURE_2D,t.TEXTURE_2D,1),it[t.TEXTURE_CUBE_MAP]=je(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[t.TEXTURE_2D_ARRAY]=je(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),it[t.TEXTURE_3D]=je(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),ze(t.DEPTH_TEST),c.setFunc(3),tt(!1),Le(1),ze(t.CULL_FACE),Ve(0);function ze(X){if(f[X]!==!0)t.enable(X),f[X]=!0}function yt(X){if(f[X]!==!1)t.disable(X),f[X]=!1}function At(X,Pe){if(p[X]!==Pe){if(t.bindFramebuffer(X,Pe),p[X]=Pe,X===t.DRAW_FRAMEBUFFER)p[t.FRAMEBUFFER]=Pe;if(X===t.FRAMEBUFFER)p[t.DRAW_FRAMEBUFFER]=Pe;return!0}return!1}function pt(X,Pe){let _e=x,ve=!1;if(X){if(_e=m.get(Pe),_e===void 0)_e=[],m.set(Pe,_e);let $e=X.textures;if(_e.length!==$e.length||_e[0]!==t.COLOR_ATTACHMENT0){for(let Ye=0,et=$e.length;Ye<et;Ye++)_e[Ye]=t.COLOR_ATTACHMENT0+Ye;_e.length=$e.length,ve=!0}}else if(_e[0]!==t.BACK)_e[0]=t.BACK,ve=!0;if(ve)t.drawBuffers(_e)}function Ee(X){if(E!==X)return t.useProgram(X),E=X,!0;return!1}let Ne={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};Ne[103]=t.MIN,Ne[104]=t.MAX;let z={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function Ve(X,Pe,_e,ve,$e,Ye,et,ot,Rt,Et){if(X===0){if(v===!0)yt(t.BLEND),v=!1;return}if(v===!1)ze(t.BLEND),v=!0;if(X!==5){if(X!==M||Et!==y){if(_!==100||L!==100)t.blendEquation(t.FUNC_ADD),_=100,L=100;if(Et)switch(X){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}A=null,S=null,V=null,I=null,R.set(0,0,0),q=0,M=X,y=Et}return}if($e=$e||Pe,Ye=Ye||_e,et=et||ve,Pe!==_||$e!==L)t.blendEquationSeparate(Ne[Pe],Ne[$e]),_=Pe,L=$e;if(_e!==A||ve!==S||Ye!==V||et!==I)t.blendFuncSeparate(z[_e],z[ve],z[Ye],z[et]),A=_e,S=ve,V=Ye,I=et;if(ot.equals(R)===!1||Rt!==q)t.blendColor(ot.r,ot.g,ot.b,Rt),R.copy(ot),q=Rt;M=X,y=!1}function Ae(X,Pe){X.side===2?yt(t.CULL_FACE):ze(t.CULL_FACE);let _e=X.side===1;if(Pe)_e=!_e;tt(_e),X.blending===1&&X.transparent===!1?Ve(0):Ve(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),l.setMask(X.colorWrite);let ve=X.stencilWrite;if(h.setTest(ve),ve)h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass);Ke(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ze(t.SAMPLE_ALPHA_TO_COVERAGE):yt(t.SAMPLE_ALPHA_TO_COVERAGE)}function tt(X){if(P!==X){if(X)t.frontFace(t.CW);else t.frontFace(t.CCW);P=X}}function Le(X){if(X!==0){if(ze(t.CULL_FACE),X!==N)if(X===1)t.cullFace(t.BACK);else if(X===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else yt(t.CULL_FACE);N=X}function bt(X){if(X!==K){if(ue)t.lineWidth(X);K=X}}function Ke(X,Pe,_e){if(X){if(ze(t.POLYGON_OFFSET_FILL),oe!==Pe||he!==_e)t.polygonOffset(Pe,_e),oe=Pe,he=_e}else yt(t.POLYGON_OFFSET_FILL)}function B(X){if(X)ze(t.SCISSOR_TEST);else yt(t.SCISSOR_TEST)}function C(X){if(X===void 0)X=t.TEXTURE0+xe-1;if(Ge!==X)t.activeTexture(X),Ge=X}function T(X,Pe,_e){if(_e===void 0)if(Ge===null)_e=t.TEXTURE0+xe-1;else _e=Ge;let ve=we[_e];if(ve===void 0)ve={type:void 0,texture:void 0},we[_e]=ve;if(ve.type!==X||ve.texture!==Pe){if(Ge!==_e)t.activeTexture(_e),Ge=_e;t.bindTexture(X,Pe||it[X]),ve.type=X,ve.texture=Pe}}function O(){let X=we[Ge];if(X!==void 0&&X.type!==void 0)t.bindTexture(X.type,null),X.type=void 0,X.texture=void 0}function J(){try{t.compressedTexImage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Y(){try{t.compressedTexImage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(){try{t.texSubImage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{t.texSubImage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{t.texStorage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ce(){try{t.texStorage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{t.texImage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Qe(){try{t.texImage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(X){if(Me.equals(X)===!1)t.scissor(X.x,X.y,X.z,X.w),Me.copy(X)}function Xe(X){if(pe.equals(X)===!1)t.viewport(X.x,X.y,X.z,X.w),pe.copy(X)}function mt(X,Pe){let _e=d.get(Pe);if(_e===void 0)_e=new WeakMap,d.set(Pe,_e);let ve=_e.get(X);if(ve===void 0)ve=t.getUniformBlockIndex(Pe,X.name),_e.set(X,ve)}function ht(X,Pe){let ve=d.get(Pe).get(X);if(u.get(Pe)!==ve)t.uniformBlockBinding(Pe,ve,X.__bindingPointIndex),u.set(Pe,ve)}function vt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},Ge=null,we={},p={},m=new WeakMap,x=[],E=null,v=!1,M=null,_=null,A=null,S=null,L=null,V=null,I=null,R=new De(0,0,0),q=0,y=!1,P=null,N=null,K=null,oe=null,he=null,Me.set(0,0,t.canvas.width,t.canvas.height),pe.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:ze,disable:yt,bindFramebuffer:At,drawBuffers:pt,useProgram:Ee,setBlending:Ve,setMaterial:Ae,setFlipSided:tt,setCullFace:Le,setLineWidth:bt,setPolygonOffset:Ke,setScissorTest:B,activeTexture:C,bindTexture:T,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:Y,texImage2D:Ue,texImage3D:Qe,updateUBOMapping:mt,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:Ce,texSubImage2D:ne,texSubImage3D:be,compressedTexSubImage2D:me,compressedTexSubImage3D:Te,scissor:ct,viewport:Xe,reset:vt}}function lu(t,i,s,o){let a=Zy(o);switch(s){case 1021:return t*i;case 1024:return t*i;case 1025:return t*i*2;case 1028:return t*i/a.components*a.byteLength;case 1029:return t*i/a.components*a.byteLength;case 1030:return t*i*2/a.components*a.byteLength;case 1031:return t*i*2/a.components*a.byteLength;case 1022:return t*i*3/a.components*a.byteLength;case 1023:return t*i*4/a.components*a.byteLength;case 1033:return t*i*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(i,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(i,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((i+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((i+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((i+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((i+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((i+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((i+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((i+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((i+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((i+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((i+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((i+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((i+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((i+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(i/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(i/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(i/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function Zy(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function jy(t,i,s,o,a,l,c){let h=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Re,f=new WeakMap,p,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function E(C,T){return x?new OffscreenCanvas(C,T):eo("canvas")}function v(C,T,O){let J=1,Y=B(C);if(Y.width>O||Y.height>O)J=O/Math.max(Y.width,Y.height);if(J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ne=Math.floor(J*Y.width),be=Math.floor(J*Y.height);if(p===void 0)p=E(ne,be);let me=T?E(ne,be):p;return me.width=ne,me.height=be,me.getContext("2d").drawImage(C,0,0,ne,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ne+"x"+be+")."),me}else{if("data"in C)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+").");return C}return C}function M(C){return C.generateMipmaps}function _(C){t.generateMipmap(C)}function A(C){if(C.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function S(C,T,O,J,Y=!1){if(C!==null){if(t[C]!==void 0)return t[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ne=T;if(T===t.RED){if(O===t.FLOAT)ne=t.R32F;if(O===t.HALF_FLOAT)ne=t.R16F;if(O===t.UNSIGNED_BYTE)ne=t.R8}if(T===t.RED_INTEGER){if(O===t.UNSIGNED_BYTE)ne=t.R8UI;if(O===t.UNSIGNED_SHORT)ne=t.R16UI;if(O===t.UNSIGNED_INT)ne=t.R32UI;if(O===t.BYTE)ne=t.R8I;if(O===t.SHORT)ne=t.R16I;if(O===t.INT)ne=t.R32I}if(T===t.RG){if(O===t.FLOAT)ne=t.RG32F;if(O===t.HALF_FLOAT)ne=t.RG16F;if(O===t.UNSIGNED_BYTE)ne=t.RG8}if(T===t.RG_INTEGER){if(O===t.UNSIGNED_BYTE)ne=t.RG8UI;if(O===t.UNSIGNED_SHORT)ne=t.RG16UI;if(O===t.UNSIGNED_INT)ne=t.RG32UI;if(O===t.BYTE)ne=t.RG8I;if(O===t.SHORT)ne=t.RG16I;if(O===t.INT)ne=t.RG32I}if(T===t.RGB_INTEGER){if(O===t.UNSIGNED_BYTE)ne=t.RGB8UI;if(O===t.UNSIGNED_SHORT)ne=t.RGB16UI;if(O===t.UNSIGNED_INT)ne=t.RGB32UI;if(O===t.BYTE)ne=t.RGB8I;if(O===t.SHORT)ne=t.RGB16I;if(O===t.INT)ne=t.RGB32I}if(T===t.RGBA_INTEGER){if(O===t.UNSIGNED_BYTE)ne=t.RGBA8UI;if(O===t.UNSIGNED_SHORT)ne=t.RGBA16UI;if(O===t.UNSIGNED_INT)ne=t.RGBA32UI;if(O===t.BYTE)ne=t.RGBA8I;if(O===t.SHORT)ne=t.RGBA16I;if(O===t.INT)ne=t.RGBA32I}if(T===t.RGB){if(O===t.UNSIGNED_INT_5_9_9_9_REV)ne=t.RGB9_E5}if(T===t.RGBA){let be=Y?"linear":Ot.getTransfer(J);if(O===t.FLOAT)ne=t.RGBA32F;if(O===t.HALF_FLOAT)ne=t.RGBA16F;if(O===t.UNSIGNED_BYTE)ne=be==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(O===t.UNSIGNED_SHORT_4_4_4_4)ne=t.RGBA4;if(O===t.UNSIGNED_SHORT_5_5_5_1)ne=t.RGB5_A1}if(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)i.get("EXT_color_buffer_float");return ne}function L(C,T){let O;if(C){if(T===null||T===1014||T===1020)O=t.DEPTH24_STENCIL8;else if(T===1015)O=t.DEPTH32F_STENCIL8;else if(T===1012)O=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===1014||T===1020)O=t.DEPTH_COMPONENT24;else if(T===1015)O=t.DEPTH_COMPONENT32F;else if(T===1012)O=t.DEPTH_COMPONENT16;return O}function V(C,T){if(M(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006)return Math.log2(Math.max(T.width,T.height))+1;else if(C.mipmaps!==void 0&&C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return T.mipmaps.length;else return 1}function I(C){let T=C.target;if(T.removeEventListener("dispose",I),q(T),T.isVideoTexture)f.delete(T)}function R(C){let T=C.target;T.removeEventListener("dispose",R),P(T)}function q(C){let T=o.get(C);if(T.__webglInit===void 0)return;let O=C.source,J=m.get(O);if(J){let Y=J[T.__cacheKey];if(Y.usedTimes--,Y.usedTimes===0)y(C);if(Object.keys(J).length===0)m.delete(O)}o.remove(C)}function y(C){let T=o.get(C);t.deleteTexture(T.__webglTexture);let O=C.source,J=m.get(O);delete J[T.__cacheKey],c.memory.textures--}function P(C){let T=o.get(C);if(C.depthTexture)C.depthTexture.dispose(),o.remove(C.depthTexture);if(C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let Y=0;Y<T.__webglFramebuffer[J].length;Y++)t.deleteFramebuffer(T.__webglFramebuffer[J][Y]);else t.deleteFramebuffer(T.__webglFramebuffer[J]);if(T.__webglDepthbuffer)t.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)t.deleteFramebuffer(T.__webglFramebuffer[J]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)t.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)t.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let J=0;J<T.__webglColorRenderbuffer.length;J++)if(T.__webglColorRenderbuffer[J])t.deleteRenderbuffer(T.__webglColorRenderbuffer[J])}if(T.__webglDepthRenderbuffer)t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let O=C.textures;for(let J=0,Y=O.length;J<Y;J++){let ne=o.get(O[J]);if(ne.__webglTexture)t.deleteTexture(ne.__webglTexture),c.memory.textures--;o.remove(O[J])}o.remove(C)}let N=0;function K(){N=0}function oe(){let C=N;if(C>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures);return N+=1,C}function he(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function xe(C,T){let O=o.get(C);if(C.isVideoTexture)bt(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(O,C,T);return}}s.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+T)}function ue(C,T){let O=o.get(C);if(C.version>0&&O.__version!==C.version){pe(O,C,T);return}s.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+T)}function Se(C,T){let O=o.get(C);if(C.version>0&&O.__version!==C.version){pe(O,C,T);return}s.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+T)}function fe(C,T){let O=o.get(C);if(C.version>0&&O.__version!==C.version){je(O,C,T);return}s.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+T)}let Ge={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},we={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},_t={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function Mt(C,T){if(T.type===1015&&i.has("OES_texture_float_linear")===!1&&(T.magFilter===1006||T.magFilter===1007||T.magFilter===1005||T.magFilter===1008||T.minFilter===1006||T.minFilter===1007||T.minFilter===1005||T.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(C,t.TEXTURE_WRAP_S,Ge[T.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Ge[T.wrapT]),C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texParameteri(C,t.TEXTURE_WRAP_R,Ge[T.wrapR]);if(t.texParameteri(C,t.TEXTURE_MAG_FILTER,we[T.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,we[T.minFilter]),T.compareFunction)t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,_t[T.compareFunction]);if(i.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003)return;if(T.minFilter!==1005&&T.minFilter!==1008)return;if(T.type===1015&&i.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||o.get(T).__currentAnisotropy){let O=i.get("EXT_texture_filter_anisotropic");t.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),o.get(T).__currentAnisotropy=T.anisotropy}}}function Me(C,T){let O=!1;if(C.__webglInit===void 0)C.__webglInit=!0,T.addEventListener("dispose",I);let J=T.source,Y=m.get(J);if(Y===void 0)Y={},m.set(J,Y);let ne=he(T);if(ne!==C.__cacheKey){if(Y[ne]===void 0)Y[ne]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,O=!0;Y[ne].usedTimes++;let be=Y[C.__cacheKey];if(be!==void 0){if(Y[C.__cacheKey].usedTimes--,be.usedTimes===0)y(T)}C.__cacheKey=ne,C.__webglTexture=Y[ne].texture}return O}function pe(C,T,O){let J=t.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)J=t.TEXTURE_2D_ARRAY;if(T.isData3DTexture)J=t.TEXTURE_3D;let Y=Me(C,T),ne=T.source;s.bindTexture(J,C.__webglTexture,t.TEXTURE0+O);let be=o.get(ne);if(ne.version!==be.__version||Y===!0){s.activeTexture(t.TEXTURE0+O);let me=Ot.getPrimaries(Ot.workingColorSpace),Te=T.colorSpace===""?null:Ot.getPrimaries(T.colorSpace),rt=T.colorSpace===""||me===Te?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Ce=v(T.image,!1,a.maxTextureSize);Ce=Ke(T,Ce);let Ue=l.convert(T.format,T.colorSpace),Qe=l.convert(T.type),ct=S(T.internalFormat,Ue,Qe,T.colorSpace,T.isVideoTexture);Mt(J,T);let Xe,mt=T.mipmaps,ht=T.isVideoTexture!==!0,vt=be.__version===void 0||Y===!0,X=ne.dataReady,Pe=V(T,Ce);if(T.isDepthTexture){if(ct=L(T.format===1027,T.type),vt)if(ht)s.texStorage2D(t.TEXTURE_2D,1,ct,Ce.width,Ce.height);else s.texImage2D(t.TEXTURE_2D,0,ct,Ce.width,Ce.height,0,Ue,Qe,null)}else if(T.isDataTexture)if(mt.length>0){if(ht&&vt)s.texStorage2D(t.TEXTURE_2D,Pe,ct,mt[0].width,mt[0].height);for(let _e=0,ve=mt.length;_e<ve;_e++)if(Xe=mt[_e],ht){if(X)s.texSubImage2D(t.TEXTURE_2D,_e,0,0,Xe.width,Xe.height,Ue,Qe,Xe.data)}else s.texImage2D(t.TEXTURE_2D,_e,ct,Xe.width,Xe.height,0,Ue,Qe,Xe.data);T.generateMipmaps=!1}else if(ht){if(vt)s.texStorage2D(t.TEXTURE_2D,Pe,ct,Ce.width,Ce.height);if(X)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Ce.width,Ce.height,Ue,Qe,Ce.data)}else s.texImage2D(t.TEXTURE_2D,0,ct,Ce.width,Ce.height,0,Ue,Qe,Ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(ht&&vt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Pe,ct,mt[0].width,mt[0].height,Ce.depth);for(let _e=0,ve=mt.length;_e<ve;_e++)if(Xe=mt[_e],T.format!==1023)if(Ue!==null)if(ht){if(X)if(T.layerUpdates.size>0){let $e=lu(Xe.width,Xe.height,T.format,T.type);for(let Ye of T.layerUpdates){let et=Xe.data.subarray(Ye*$e/Xe.data.BYTES_PER_ELEMENT,(Ye+1)*$e/Xe.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,Ye,Xe.width,Xe.height,1,Ue,et)}T.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,0,Xe.width,Xe.height,Ce.depth,Ue,Xe.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_e,ct,Xe.width,Xe.height,Ce.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(X)s.texSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,0,Xe.width,Xe.height,Ce.depth,Ue,Qe,Xe.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,_e,ct,Xe.width,Xe.height,Ce.depth,0,Ue,Qe,Xe.data)}else{if(ht&&vt)s.texStorage2D(t.TEXTURE_2D,Pe,ct,mt[0].width,mt[0].height);for(let _e=0,ve=mt.length;_e<ve;_e++)if(Xe=mt[_e],T.format!==1023)if(Ue!==null)if(ht){if(X)s.compressedTexSubImage2D(t.TEXTURE_2D,_e,0,0,Xe.width,Xe.height,Ue,Xe.data)}else s.compressedTexImage2D(t.TEXTURE_2D,_e,ct,Xe.width,Xe.height,0,Xe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(X)s.texSubImage2D(t.TEXTURE_2D,_e,0,0,Xe.width,Xe.height,Ue,Qe,Xe.data)}else s.texImage2D(t.TEXTURE_2D,_e,ct,Xe.width,Xe.height,0,Ue,Qe,Xe.data)}else if(T.isDataArrayTexture)if(ht){if(vt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Pe,ct,Ce.width,Ce.height,Ce.depth);if(X)if(T.layerUpdates.size>0){let _e=lu(Ce.width,Ce.height,T.format,T.type);for(let ve of T.layerUpdates){let $e=Ce.data.subarray(ve*_e/Ce.data.BYTES_PER_ELEMENT,(ve+1)*_e/Ce.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ve,Ce.width,Ce.height,1,Ue,Qe,$e)}T.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,Ue,Qe,Ce.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,ct,Ce.width,Ce.height,Ce.depth,0,Ue,Qe,Ce.data);else if(T.isData3DTexture)if(ht){if(vt)s.texStorage3D(t.TEXTURE_3D,Pe,ct,Ce.width,Ce.height,Ce.depth);if(X)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,Ue,Qe,Ce.data)}else s.texImage3D(t.TEXTURE_3D,0,ct,Ce.width,Ce.height,Ce.depth,0,Ue,Qe,Ce.data);else if(T.isFramebufferTexture){if(vt)if(ht)s.texStorage2D(t.TEXTURE_2D,Pe,ct,Ce.width,Ce.height);else{let _e=Ce.width,ve=Ce.height;for(let $e=0;$e<Pe;$e++)s.texImage2D(t.TEXTURE_2D,$e,ct,_e,ve,0,Ue,Qe,null),_e>>=1,ve>>=1}}else if(mt.length>0){if(ht&&vt){let _e=B(mt[0]);s.texStorage2D(t.TEXTURE_2D,Pe,ct,_e.width,_e.height)}for(let _e=0,ve=mt.length;_e<ve;_e++)if(Xe=mt[_e],ht){if(X)s.texSubImage2D(t.TEXTURE_2D,_e,0,0,Ue,Qe,Xe)}else s.texImage2D(t.TEXTURE_2D,_e,ct,Ue,Qe,Xe);T.generateMipmaps=!1}else if(ht){if(vt){let _e=B(Ce);s.texStorage2D(t.TEXTURE_2D,Pe,ct,_e.width,_e.height)}if(X)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Ue,Qe,Ce)}else s.texImage2D(t.TEXTURE_2D,0,ct,Ue,Qe,Ce);if(M(T))_(J);if(be.__version=ne.version,T.onUpdate)T.onUpdate(T)}C.__version=T.version}function je(C,T,O){if(T.image.length!==6)return;let J=Me(C,T),Y=T.source;s.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+O);let ne=o.get(Y);if(Y.version!==ne.__version||J===!0){s.activeTexture(t.TEXTURE0+O);let be=Ot.getPrimaries(Ot.workingColorSpace),me=T.colorSpace===""?null:Ot.getPrimaries(T.colorSpace),Te=T.colorSpace===""||be===me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let rt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ce=T.image[0]&&T.image[0].isDataTexture,Ue=[];for(let ve=0;ve<6;ve++){if(!rt&&!Ce)Ue[ve]=v(T.image[ve],!0,a.maxCubemapSize);else Ue[ve]=Ce?T.image[ve].image:T.image[ve];Ue[ve]=Ke(T,Ue[ve])}let Qe=Ue[0],ct=l.convert(T.format,T.colorSpace),Xe=l.convert(T.type),mt=S(T.internalFormat,ct,Xe,T.colorSpace),ht=T.isVideoTexture!==!0,vt=ne.__version===void 0||J===!0,X=Y.dataReady,Pe=V(T,Qe);Mt(t.TEXTURE_CUBE_MAP,T);let _e;if(rt){if(ht&&vt)s.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,mt,Qe.width,Qe.height);for(let ve=0;ve<6;ve++){_e=Ue[ve].mipmaps;for(let $e=0;$e<_e.length;$e++){let Ye=_e[$e];if(T.format!==1023)if(ct!==null)if(ht){if(X)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e,0,0,Ye.width,Ye.height,ct,Ye.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e,mt,Ye.width,Ye.height,0,Ye.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(ht){if(X)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e,0,0,Ye.width,Ye.height,ct,Xe,Ye.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e,mt,Ye.width,Ye.height,0,ct,Xe,Ye.data)}}}else{if(_e=T.mipmaps,ht&&vt){if(_e.length>0)Pe++;let ve=B(Ue[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,Pe,mt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ce){if(ht){if(X)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ue[ve].width,Ue[ve].height,ct,Xe,Ue[ve].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,mt,Ue[ve].width,Ue[ve].height,0,ct,Xe,Ue[ve].data);for(let $e=0;$e<_e.length;$e++){let et=_e[$e].image[ve].image;if(ht){if(X)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e+1,0,0,et.width,et.height,ct,Xe,et.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e+1,mt,et.width,et.height,0,ct,Xe,et.data)}}else{if(ht){if(X)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ct,Xe,Ue[ve])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,mt,ct,Xe,Ue[ve]);for(let $e=0;$e<_e.length;$e++){let Ye=_e[$e];if(ht){if(X)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e+1,0,0,ct,Xe,Ye.image[ve])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,$e+1,mt,ct,Xe,Ye.image[ve])}}}if(M(T))_(t.TEXTURE_CUBE_MAP);if(ne.__version=Y.version,T.onUpdate)T.onUpdate(T)}C.__version=T.version}function it(C,T,O,J,Y,ne){let be=l.convert(O.format,O.colorSpace),me=l.convert(O.type),Te=S(O.internalFormat,be,me,O.colorSpace),rt=o.get(T),Ce=o.get(O);if(Ce.__renderTarget=T,!rt.__hasExternalTextures){let Ue=Math.max(1,T.width>>ne),Qe=Math.max(1,T.height>>ne);if(Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY)s.texImage3D(Y,ne,Te,Ue,Qe,T.depth,0,be,me,null);else s.texImage2D(Y,ne,Te,Ue,Qe,0,be,me,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,C),Le(T))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,J,Y,Ce.__webglTexture,0,tt(T));else if(Y===t.TEXTURE_2D||Y>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,J,Y,Ce.__webglTexture,ne);s.bindFramebuffer(t.FRAMEBUFFER,null)}function ze(C,T,O){if(t.bindRenderbuffer(t.RENDERBUFFER,C),T.depthBuffer){let J=T.depthTexture,Y=J&&J.isDepthTexture?J.type:null,ne=L(T.stencilBuffer,Y),be=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=tt(T);if(Le(T))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,me,ne,T.width,T.height);else if(O)t.renderbufferStorageMultisample(t.RENDERBUFFER,me,ne,T.width,T.height);else t.renderbufferStorage(t.RENDERBUFFER,ne,T.width,T.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,be,t.RENDERBUFFER,C)}else{let J=T.textures;for(let Y=0;Y<J.length;Y++){let ne=J[Y],be=l.convert(ne.format,ne.colorSpace),me=l.convert(ne.type),Te=S(ne.internalFormat,be,me,ne.colorSpace),rt=tt(T);if(O&&Le(T)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,rt,Te,T.width,T.height);else if(Le(T))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,rt,Te,T.width,T.height);else t.renderbufferStorage(t.RENDERBUFFER,Te,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function yt(C,T){if(T&&T.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=o.get(T.depthTexture);if(J.__renderTarget=T,!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0;xe(T.depthTexture,0);let Y=J.__webglTexture,ne=tt(T);if(T.depthTexture.format===1026)if(Le(T))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Y,0,ne);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Y,0);else if(T.depthTexture.format===1027)if(Le(T))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Y,0,ne);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Y,0);else throw Error("Unknown depthTexture format")}function At(C){let T=o.get(C),O=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(J){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",Y)};J.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=J}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw Error("target.depthTexture not supported in Cube render targets");yt(T.__webglFramebuffer,C)}else if(O){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(s.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=t.createRenderbuffer(),ze(T.__webglDepthbuffer[J],C,!1);else{let Y=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer[J];t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,Y,t.RENDERBUFFER,ne)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),ze(T.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,Y)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function pt(C,T,O){let J=o.get(C);if(T!==void 0)it(J.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(O!==void 0)At(C)}function Ee(C){let T=C.texture,O=o.get(C),J=o.get(T);C.addEventListener("dispose",R);let Y=C.textures,ne=C.isWebGLCubeRenderTarget===!0,be=Y.length>1;if(!be){if(J.__webglTexture===void 0)J.__webglTexture=t.createTexture();J.__version=T.version,c.memory.textures++}if(ne){O.__webglFramebuffer=[];for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[me]=[];for(let Te=0;Te<T.mipmaps.length;Te++)O.__webglFramebuffer[me][Te]=t.createFramebuffer()}else O.__webglFramebuffer[me]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let me=0;me<T.mipmaps.length;me++)O.__webglFramebuffer[me]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(be)for(let me=0,Te=Y.length;me<Te;me++){let rt=o.get(Y[me]);if(rt.__webglTexture===void 0)rt.__webglTexture=t.createTexture(),c.memory.textures++}if(C.samples>0&&Le(C)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let me=0;me<Y.length;me++){let Te=Y[me];O.__webglColorRenderbuffer[me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[me]);let rt=l.convert(Te.format,Te.colorSpace),Ce=l.convert(Te.type),Ue=S(Te.internalFormat,rt,Ce,Te.colorSpace,C.isXRRenderTarget===!0),Qe=tt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Qe,Ue,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,O.__webglColorRenderbuffer[me])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer)O.__webglDepthRenderbuffer=t.createRenderbuffer(),ze(O.__webglDepthRenderbuffer,C,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ne){s.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),Mt(t.TEXTURE_CUBE_MAP,T);for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)it(O.__webglFramebuffer[me][Te],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te);else it(O.__webglFramebuffer[me],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);if(M(T))_(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(be){for(let me=0,Te=Y.length;me<Te;me++){let rt=Y[me],Ce=o.get(rt);if(s.bindTexture(t.TEXTURE_2D,Ce.__webglTexture),Mt(t.TEXTURE_2D,rt),it(O.__webglFramebuffer,C,rt,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,0),M(rt))_(t.TEXTURE_2D)}s.unbindTexture()}else{let me=t.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)me=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(me,J.__webglTexture),Mt(me,T),T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)it(O.__webglFramebuffer[Te],C,T,t.COLOR_ATTACHMENT0,me,Te);else it(O.__webglFramebuffer,C,T,t.COLOR_ATTACHMENT0,me,0);if(M(T))_(me);s.unbindTexture()}if(C.depthBuffer)At(C)}function Ne(C){let T=C.textures;for(let O=0,J=T.length;O<J;O++){let Y=T[O];if(M(Y)){let ne=A(C),be=o.get(Y).__webglTexture;s.bindTexture(ne,be),_(ne),s.unbindTexture()}}}let z=[],Ve=[];function Ae(C){if(C.samples>0){if(Le(C)===!1){let{textures:T,width:O,height:J}=C,Y=t.COLOR_BUFFER_BIT,ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,be=o.get(C),me=T.length>1;if(me)for(let Te=0;Te<T.length;Te++)s.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(C.resolveDepthBuffer){if(C.depthBuffer)Y|=t.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)Y|=t.STENCIL_BUFFER_BIT}if(me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,be.__webglColorRenderbuffer[Te]);let rt=o.get(T[Te]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,rt,0)}if(t.blitFramebuffer(0,0,O,J,0,0,O,J,Y,t.NEAREST),u===!0){if(z.length=0,Ve.length=0,z.push(t.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.resolveDepthBuffer===!1)z.push(ne),Ve.push(ne),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ve);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,z)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),me)for(let Te=0;Te<T.length;Te++){s.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,be.__webglColorRenderbuffer[Te]);let rt=o.get(T[Te]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,rt,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&u){let T=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function tt(C){return Math.min(a.maxSamples,C.samples)}function Le(C){let T=o.get(C);return C.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function bt(C){let T=c.render.frame;if(f.get(C)!==T)f.set(C,T),C.update()}function Ke(C,T){let{colorSpace:O,format:J,type:Y}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return T;if(O!=="srgb-linear"&&O!=="")if(Ot.getTransfer(O)==="srgb"){if(J!==1023||Y!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",O);return T}function B(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)d.width=C.displayWidth,d.height=C.displayHeight;else d.width=C.width,d.height=C.height;return d}this.allocateTextureUnit=oe,this.resetTextureUnits=K,this.setTexture2D=xe,this.setTexture2DArray=ue,this.setTexture3D=Se,this.setTextureCube=fe,this.rebindTextures=pt,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Le}function Qy(t,i){function s(o,a=""){let l,c=Ot.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(c==="srgb")if(l=i.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=i.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=i.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=i.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=i.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=i.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=i.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class ud extends yn{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Lt extends Wt{constructor(){super();this.isGroup=!0,this.type="Group"}}var e_={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,i,s){let o=null,a=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let E of t.hand.values()){let v=i.getJointPose(E,s),M=this._getHandJoint(u,E);if(v!==null)M.matrix.fromArray(v.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=v.radius;M.visible=v!==null}let d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],p=d.position.distanceTo(f.position),m=0.02,x=0.005;if(u.inputState.pinching&&p>m+x)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&p<=m-x)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(a=i.getPose(t.gripSpace,s),a!==null){if(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity);else h.hasLinearVelocity=!1;if(a.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(o=i.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity);else c.hasLinearVelocity=!1;if(o.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(e_)}}}if(c!==null)c.visible=o!==null;if(h!==null)h.visible=a!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let s=new Lt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`;class dd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){let o=new dn,a=t.properties.get(o);if(a.__webglTexture=i.texture,i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)this.depthNear=i.depthNear,this.depthFar=i.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new hi({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ie(new fn(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fd extends bs{constructor(t,i){super();let s=this,o=null,a=1,l=null,c="local-floor",h=1,u=null,d=null,f=null,p=null,m=null,x=null,E=new dd,v=i.getContextAttributes(),M=null,_=null,A=[],S=[],L=new Re,V=null,I=new yn;I.viewport=new Vt;let R=new yn;R.viewport=new Vt;let q=[I,R],y=new ud,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Me){let pe=A[Me];if(pe===void 0)pe=new pa,A[Me]=pe;return pe.getTargetRaySpace()},this.getControllerGrip=function(Me){let pe=A[Me];if(pe===void 0)pe=new pa,A[Me]=pe;return pe.getGripSpace()},this.getHand=function(Me){let pe=A[Me];if(pe===void 0)pe=new pa,A[Me]=pe;return pe.getHandSpace()};function K(Me){let pe=S.indexOf(Me.inputSource);if(pe===-1)return;let je=A[pe];if(je!==void 0)je.update(Me.inputSource,Me.frame,u||l),je.dispatchEvent({type:Me.type,data:Me.inputSource})}function oe(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",oe),o.removeEventListener("inputsourceschange",he);for(let Me=0;Me<A.length;Me++){let pe=S[Me];if(pe===null)continue;S[Me]=null,A[Me].disconnect(pe)}P=null,N=null,E.reset(),t.setRenderTarget(M),m=null,p=null,f=null,o=null,_=null,Mt.stop(),s.isPresenting=!1,t.setPixelRatio(V),t.setSize(L.width,L.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Me){if(a=Me,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Me){if(c=Me,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(Me){u=Me},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return o},this.setSession=async function(Me){if(o=Me,o!==null){if(M=t.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",oe),o.addEventListener("inputsourceschange",he),v.xrCompatible!==!0)await i.makeXRCompatible();if(V=t.getPixelRatio(),t.getSize(L),o.renderState.layers===void 0){let pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(o,i,pe),o.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new ji(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let pe=null,je=null,it=null;if(v.depth)it=v.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pe=v.stencil?1027:1026,je=v.stencil?1020:1014;let ze={colorFormat:i.RGBA8,depthFormat:it,scaleFactor:a};f=new XRWebGLBinding(o,i),p=f.createProjectionLayer(ze),o.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new ji(p.textureWidth,p.textureHeight,{format:1023,type:1009,depthTexture:new dc(p.textureWidth,p.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await o.requestReferenceSpace(c),Mt.setContext(o),Mt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function he(Me){for(let pe=0;pe<Me.removed.length;pe++){let je=Me.removed[pe],it=S.indexOf(je);if(it>=0)S[it]=null,A[it].disconnect(je)}for(let pe=0;pe<Me.added.length;pe++){let je=Me.added[pe],it=S.indexOf(je);if(it===-1){for(let yt=0;yt<A.length;yt++)if(yt>=S.length){S.push(je),it=yt;break}else if(S[yt]===null){S[yt]=je,it=yt;break}if(it===-1)break}let ze=A[it];if(ze)ze.connect(je)}}let xe=new H,ue=new H;function Se(Me,pe,je){xe.setFromMatrixPosition(pe.matrixWorld),ue.setFromMatrixPosition(je.matrixWorld);let it=xe.distanceTo(ue),ze=pe.projectionMatrix.elements,yt=je.projectionMatrix.elements,At=ze[14]/(ze[10]-1),pt=ze[14]/(ze[10]+1),Ee=(ze[9]+1)/ze[5],Ne=(ze[9]-1)/ze[5],z=(ze[8]-1)/ze[0],Ve=(yt[8]+1)/yt[0],Ae=At*z,tt=At*Ve,Le=it/(-z+Ve),bt=Le*-z;if(pe.matrixWorld.decompose(Me.position,Me.quaternion,Me.scale),Me.translateX(bt),Me.translateZ(Le),Me.matrixWorld.compose(Me.position,Me.quaternion,Me.scale),Me.matrixWorldInverse.copy(Me.matrixWorld).invert(),ze[10]===-1)Me.projectionMatrix.copy(pe.projectionMatrix),Me.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Ke=At+Le,B=pt+Le,C=Ae-bt,T=tt+(it-bt),O=Ee*pt/B*Ke,J=Ne*pt/B*Ke;Me.projectionMatrix.makePerspective(C,T,O,J,Ke,B),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert()}}function fe(Me,pe){if(pe===null)Me.matrixWorld.copy(Me.matrix);else Me.matrixWorld.multiplyMatrices(pe.matrixWorld,Me.matrix);Me.matrixWorldInverse.copy(Me.matrixWorld).invert()}this.updateCamera=function(Me){if(o===null)return;let{near:pe,far:je}=Me;if(E.texture!==null){if(E.depthNear>0)pe=E.depthNear;if(E.depthFar>0)je=E.depthFar}if(y.near=R.near=I.near=pe,y.far=R.far=I.far=je,P!==y.near||N!==y.far)o.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,N=y.far;I.layers.mask=Me.layers.mask|2,R.layers.mask=Me.layers.mask|4,y.layers.mask=I.layers.mask|R.layers.mask;let it=Me.parent,ze=y.cameras;fe(y,it);for(let yt=0;yt<ze.length;yt++)fe(ze[yt],it);if(ze.length===2)Se(y,I,R);else y.projectionMatrix.copy(I.projectionMatrix);Ge(Me,y,it)};function Ge(Me,pe,je){if(je===null)Me.matrix.copy(pe.matrixWorld);else Me.matrix.copy(je.matrixWorld),Me.matrix.invert(),Me.matrix.multiply(pe.matrixWorld);if(Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.updateMatrixWorld(!0),Me.projectionMatrix.copy(pe.projectionMatrix),Me.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Me.isPerspectiveCamera)Me.fov=tr*2*Math.atan(1/Me.projectionMatrix.elements[5]),Me.zoom=1}this.getCamera=function(){return y},this.getFoveation=function(){if(p===null&&m===null)return;return h},this.setFoveation=function(Me){if(h=Me,p!==null)p.fixedFoveation=Me;if(m!==null&&m.fixedFoveation!==void 0)m.fixedFoveation=Me},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(y)};let we=null;function _t(Me,pe){if(d=pe.getViewerPose(u||l),x=pe,d!==null){let je=d.views;if(m!==null)t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_);let it=!1;if(je.length!==y.cameras.length)y.cameras.length=0,it=!0;for(let yt=0;yt<je.length;yt++){let At=je[yt],pt=null;if(m!==null)pt=m.getViewport(At);else{let Ne=f.getViewSubImage(p,At);if(pt=Ne.viewport,yt===0)t.setRenderTargetTextures(_,Ne.colorTexture,p.ignoreDepthValues?void 0:Ne.depthStencilTexture),t.setRenderTarget(_)}let Ee=q[yt];if(Ee===void 0)Ee=new yn,Ee.layers.enable(yt),Ee.viewport=new Vt,q[yt]=Ee;if(Ee.matrix.fromArray(At.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(At.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(pt.x,pt.y,pt.width,pt.height),yt===0)y.matrix.copy(Ee.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale);if(it===!0)y.cameras.push(Ee)}let ze=o.enabledFeatures;if(ze&&ze.includes("depth-sensing")){let yt=f.getDepthInformation(je[0]);if(yt&&yt.isValid&&yt.texture)E.init(t,yt,o.renderState)}}for(let je=0;je<A.length;je++){let it=S[je],ze=A[je];if(it!==null&&ze!==void 0)ze.update(it,pe,u||l)}if(we)we(Me,pe);if(pe.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:pe});x=null}let Mt=new Qu;Mt.setAnimationLoop(_t),this.setAnimationLoop=function(Me){we=Me},this.dispose=function(){}}}var gs=new jn,i_=new wt;function s_(t,i){function s(M,_){if(M.matrixAutoUpdate===!0)M.updateMatrix();_.value.copy(M.matrix)}function o(M,_){if(_.color.getRGB(M.fogColor.value,Ju(t)),_.isFog)M.fogNear.value=_.near,M.fogFar.value=_.far;else if(_.isFogExp2)M.fogDensity.value=_.density}function a(M,_,A,S,L){if(_.isMeshBasicMaterial)l(M,_);else if(_.isMeshLambertMaterial)l(M,_);else if(_.isMeshToonMaterial)l(M,_),p(M,_);else if(_.isMeshPhongMaterial)l(M,_),f(M,_);else if(_.isMeshStandardMaterial){if(l(M,_),m(M,_),_.isMeshPhysicalMaterial)x(M,_,L)}else if(_.isMeshMatcapMaterial)l(M,_),E(M,_);else if(_.isMeshDepthMaterial)l(M,_);else if(_.isMeshDistanceMaterial)l(M,_),v(M,_);else if(_.isMeshNormalMaterial)l(M,_);else if(_.isLineBasicMaterial){if(c(M,_),_.isLineDashedMaterial)h(M,_)}else if(_.isPointsMaterial)u(M,_,A,S);else if(_.isSpriteMaterial)d(M,_);else if(_.isShadowMaterial)M.color.value.copy(_.color),M.opacity.value=_.opacity;else if(_.isShaderMaterial)_.uniformsNeedUpdate=!1}function l(M,_){if(M.opacity.value=_.opacity,_.color)M.diffuse.value.copy(_.color);if(_.emissive)M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity);if(_.map)M.map.value=_.map,s(_.map,M.mapTransform);if(_.alphaMap)M.alphaMap.value=_.alphaMap,s(_.alphaMap,M.alphaMapTransform);if(_.bumpMap){if(M.bumpMap.value=_.bumpMap,s(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===1)M.bumpScale.value*=-1}if(_.normalMap){if(M.normalMap.value=_.normalMap,s(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===1)M.normalScale.value.negate()}if(_.displacementMap)M.displacementMap.value=_.displacementMap,s(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias;if(_.emissiveMap)M.emissiveMap.value=_.emissiveMap,s(_.emissiveMap,M.emissiveMapTransform);if(_.specularMap)M.specularMap.value=_.specularMap,s(_.specularMap,M.specularMapTransform);if(_.alphaTest>0)M.alphaTest.value=_.alphaTest;let A=i.get(_),{envMap:S,envMapRotation:L}=A;if(S){if(M.envMap.value=S,gs.copy(L),gs.x*=-1,gs.y*=-1,gs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)gs.y*=-1,gs.z*=-1;M.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(gs)),M.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio}if(_.lightMap)M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,s(_.lightMap,M.lightMapTransform);if(_.aoMap)M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,s(_.aoMap,M.aoMapTransform)}function c(M,_){if(M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map)M.map.value=_.map,s(_.map,M.mapTransform)}function h(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function u(M,_,A,S){if(M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*A,M.scale.value=S*0.5,_.map)M.map.value=_.map,s(_.map,M.uvTransform);if(_.alphaMap)M.alphaMap.value=_.alphaMap,s(_.alphaMap,M.alphaMapTransform);if(_.alphaTest>0)M.alphaTest.value=_.alphaTest}function d(M,_){if(M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map)M.map.value=_.map,s(_.map,M.mapTransform);if(_.alphaMap)M.alphaMap.value=_.alphaMap,s(_.alphaMap,M.alphaMapTransform);if(_.alphaTest>0)M.alphaTest.value=_.alphaTest}function f(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,0.0001)}function p(M,_){if(_.gradientMap)M.gradientMap.value=_.gradientMap}function m(M,_){if(M.metalness.value=_.metalness,_.metalnessMap)M.metalnessMap.value=_.metalnessMap,s(_.metalnessMap,M.metalnessMapTransform);if(M.roughness.value=_.roughness,_.roughnessMap)M.roughnessMap.value=_.roughnessMap,s(_.roughnessMap,M.roughnessMapTransform);if(_.envMap)M.envMapIntensity.value=_.envMapIntensity}function x(M,_,A){if(M.ior.value=_.ior,_.sheen>0){if(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap)M.sheenColorMap.value=_.sheenColorMap,s(_.sheenColorMap,M.sheenColorMapTransform);if(_.sheenRoughnessMap)M.sheenRoughnessMap.value=_.sheenRoughnessMap,s(_.sheenRoughnessMap,M.sheenRoughnessMapTransform)}if(_.clearcoat>0){if(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap)M.clearcoatMap.value=_.clearcoatMap,s(_.clearcoatMap,M.clearcoatMapTransform);if(_.clearcoatRoughnessMap)M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,s(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform);if(_.clearcoatNormalMap){if(M.clearcoatNormalMap.value=_.clearcoatNormalMap,s(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===1)M.clearcoatNormalScale.value.negate()}}if(_.dispersion>0)M.dispersion.value=_.dispersion;if(_.iridescence>0){if(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap)M.iridescenceMap.value=_.iridescenceMap,s(_.iridescenceMap,M.iridescenceMapTransform);if(_.iridescenceThicknessMap)M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,s(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform)}if(_.transmission>0){if(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=A.texture,M.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap)M.transmissionMap.value=_.transmissionMap,s(_.transmissionMap,M.transmissionMapTransform);if(M.thickness.value=_.thickness,_.thicknessMap)M.thicknessMap.value=_.thicknessMap,s(_.thicknessMap,M.thicknessMapTransform);M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)}if(_.anisotropy>0){if(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap)M.anisotropyMap.value=_.anisotropyMap,s(_.anisotropyMap,M.anisotropyMapTransform)}if(M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap)M.specularColorMap.value=_.specularColorMap,s(_.specularColorMap,M.specularColorMapTransform);if(_.specularIntensityMap)M.specularIntensityMap.value=_.specularIntensityMap,s(_.specularIntensityMap,M.specularIntensityMapTransform)}function E(M,_){if(_.matcap)M.matcap.value=_.matcap}function v(M,_){let A=i.get(_).light;M.referencePosition.value.setFromMatrixPosition(A.matrixWorld),M.nearDistance.value=A.shadow.camera.near,M.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function r_(t,i,s,o){let a={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(A,S){let L=S.program;o.uniformBlockBinding(A,L)}function d(A,S){let L=a[A.id];if(L===void 0)E(A),L=f(A),a[A.id]=L,A.addEventListener("dispose",M);let V=S.program;o.updateUBOMapping(A,V);let I=i.render.frame;if(l[A.id]!==I)m(A),l[A.id]=I}function f(A){let S=p();A.__bindingPointIndex=S;let L=t.createBuffer(),{__size:V,usage:I}=A;return t.bindBuffer(t.UNIFORM_BUFFER,L),t.bufferData(t.UNIFORM_BUFFER,V,I),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,L),L}function p(){for(let A=0;A<h;A++)if(c.indexOf(A)===-1)return c.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let S=a[A.id],{uniforms:L,__cache:V}=A;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let I=0,R=L.length;I<R;I++){let q=Array.isArray(L[I])?L[I]:[L[I]];for(let y=0,P=q.length;y<P;y++){let N=q[y];if(x(N,I,y,V)===!0){let K=N.__offset,oe=Array.isArray(N.value)?N.value:[N.value],he=0;for(let xe=0;xe<oe.length;xe++){let ue=oe[xe],Se=v(ue);if(typeof ue==="number"||typeof ue==="boolean")N.__data[0]=ue,t.bufferSubData(t.UNIFORM_BUFFER,K+he,N.__data);else if(ue.isMatrix3)N.__data[0]=ue.elements[0],N.__data[1]=ue.elements[1],N.__data[2]=ue.elements[2],N.__data[3]=0,N.__data[4]=ue.elements[3],N.__data[5]=ue.elements[4],N.__data[6]=ue.elements[5],N.__data[7]=0,N.__data[8]=ue.elements[6],N.__data[9]=ue.elements[7],N.__data[10]=ue.elements[8],N.__data[11]=0;else ue.toArray(N.__data,he),he+=Se.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,K,N.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(A,S,L,V){let I=A.value,R=S+"_"+L;if(V[R]===void 0){if(typeof I==="number"||typeof I==="boolean")V[R]=I;else V[R]=I.clone();return!0}else{let q=V[R];if(typeof I==="number"||typeof I==="boolean"){if(q!==I)return V[R]=I,!0}else if(q.equals(I)===!1)return q.copy(I),!0}return!1}function E(A){let S=A.uniforms,L=0,V=16;for(let R=0,q=S.length;R<q;R++){let y=Array.isArray(S[R])?S[R]:[S[R]];for(let P=0,N=y.length;P<N;P++){let K=y[P],oe=Array.isArray(K.value)?K.value:[K.value];for(let he=0,xe=oe.length;he<xe;he++){let ue=oe[he],Se=v(ue),fe=L%V,Ge=fe%Se.boundary,we=fe+Ge;if(L+=Ge,we!==0&&V-we<Se.storage)L+=V-we;K.__data=new Float32Array(Se.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=L,L+=Se.storage}}}let I=L%V;if(I>0)L+=V-I;return A.__size=L,A.__cache={},this}function v(A){let S={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")S.boundary=4,S.storage=4;else if(A.isVector2)S.boundary=8,S.storage=8;else if(A.isVector3||A.isColor)S.boundary=16,S.storage=12;else if(A.isVector4)S.boundary=16,S.storage=16;else if(A.isMatrix3)S.boundary=48,S.storage=48;else if(A.isMatrix4)S.boundary=64,S.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return S}function M(A){let S=A.target;S.removeEventListener("dispose",M);let L=c.indexOf(S.__bindingPointIndex);c.splice(L,1),t.deleteBuffer(a[S.id]),delete a[S.id],delete l[S.id]}function _(){for(let A in a)t.deleteBuffer(a[A]);c=[],a={},l={}}return{bind:u,update:d,dispose:_}}class fc{constructor(t={}){let{canvas:i=cp(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=s.getContextAttributes().alpha}else m=l;let x=new Uint32Array(4),E=new Int32Array(4),v=null,M=null,_=[],A=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let S=this,L=!1,V=0,I=0,R=null,q=-1,y=null,P=new Vt,N=new Vt,K=null,oe=new De(0),he=0,{width:xe,height:ue}=i,Se=1,fe=null,Ge=null,we=new Vt(0,0,xe,ue),_t=new Vt(0,0,xe,ue),Mt=!1,Me=new Ea,pe=!1,je=!1,it=new wt,ze=new wt,yt=new H,At=new Vt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ne(){return R===null?Se:1}let z=s;function Ve(D,ee){return i.getContext(D,ee)}try{let D={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in i)i.setAttribute("data-engine","three.js r170");if(i.addEventListener("webglcontextlost",_e,!1),i.addEventListener("webglcontextrestored",ve,!1),i.addEventListener("webglcontextcreationerror",$e,!1),z===null){if(z=Ve("webgl2",D),z===null)if(Ve("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ae,tt,Le,bt,Ke,B,C,T,O,J,Y,ne,be,me,Te,rt,Ce,Ue,Qe,ct,Xe,mt,ht,vt;function X(){if(Ae=new bg(z),Ae.init(),mt=new Qy(z,Ae),tt=new mg(z,Ae,t,mt),Le=new Jy(z,Ae),tt.reverseDepthBuffer&&p)Le.buffers.depth.setReversed(!0);bt=new Sg(z),Ke=new Uy,B=new jy(z,Ae,Le,Ke,tt,mt,bt),C=new yg(S),T=new Mg(S),O=new Ip(z),ht=new fg(z,O),J=new vg(z,O,bt,ht),Y=new wg(z,J,O,bt),Qe=new Tg(z,tt,B),rt=new gg(Ke),ne=new Ny(S,C,T,Ae,tt,ht,rt),be=new s_(S,Ke),me=new By,Te=new Xy(Ae),Ue=new dg(S,C,T,Le,Y,m,h),Ce=new Ky(S,Y,tt),vt=new r_(z,bt,tt,Le),ct=new pg(z,Ae,bt),Xe=new Eg(z,Ae,bt),bt.programs=ne.programs,S.capabilities=tt,S.extensions=Ae,S.properties=Ke,S.renderLists=me,S.shadowMap=Ce,S.state=Le,S.info=bt}X();let Pe=new fd(S,z);this.xr=Pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let D=Ae.get("WEBGL_lose_context");if(D)D.loseContext()},this.forceContextRestore=function(){let D=Ae.get("WEBGL_lose_context");if(D)D.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(D){if(D===void 0)return;Se=D,this.setSize(xe,ue,!1)},this.getSize=function(D){return D.set(xe,ue)},this.setSize=function(D,ee,ae=!0){if(Pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(xe=D,ue=ee,i.width=Math.floor(D*Se),i.height=Math.floor(ee*Se),ae===!0)i.style.width=D+"px",i.style.height=ee+"px";this.setViewport(0,0,D,ee)},this.getDrawingBufferSize=function(D){return D.set(xe*Se,ue*Se).floor()},this.setDrawingBufferSize=function(D,ee,ae){xe=D,ue=ee,Se=ae,i.width=Math.floor(D*ae),i.height=Math.floor(ee*ae),this.setViewport(0,0,D,ee)},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy(we)},this.setViewport=function(D,ee,ae,re){if(D.isVector4)we.set(D.x,D.y,D.z,D.w);else we.set(D,ee,ae,re);Le.viewport(P.copy(we).multiplyScalar(Se).round())},this.getScissor=function(D){return D.copy(_t)},this.setScissor=function(D,ee,ae,re){if(D.isVector4)_t.set(D.x,D.y,D.z,D.w);else _t.set(D,ee,ae,re);Le.scissor(N.copy(_t).multiplyScalar(Se).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(D){Le.setScissorTest(Mt=D)},this.setOpaqueSort=function(D){fe=D},this.setTransparentSort=function(D){Ge=D},this.getClearColor=function(D){return D.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(D=!0,ee=!0,ae=!0){let re=0;if(D){let te=!1;if(R!==null){let He=R.texture.format;te=He===1033||He===1031||He===1029}if(te){let He=R.texture.type,ke=He===1009||He===1014||He===1012||He===1020||He===1017||He===1018,qe=Ue.getClearColor(),ut=Ue.getClearAlpha(),{r:St,g:Ct,b:dt}=qe;if(ke)x[0]=St,x[1]=Ct,x[2]=dt,x[3]=ut,z.clearBufferuiv(z.COLOR,0,x);else E[0]=St,E[1]=Ct,E[2]=dt,E[3]=ut,z.clearBufferiv(z.COLOR,0,E)}else re|=z.COLOR_BUFFER_BIT}if(ee)re|=z.DEPTH_BUFFER_BIT;if(ae)re|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);z.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_e,!1),i.removeEventListener("webglcontextrestored",ve,!1),i.removeEventListener("webglcontextcreationerror",$e,!1),me.dispose(),Te.dispose(),Ke.dispose(),C.dispose(),T.dispose(),Y.dispose(),ht.dispose(),vt.dispose(),ne.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",tn),Pe.removeEventListener("sessionend",rn),Yn.stop()};function _e(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let D=bt.autoReset,ee=Ce.enabled,ae=Ce.autoUpdate,re=Ce.needsUpdate,te=Ce.type;X(),bt.autoReset=D,Ce.enabled=ee,Ce.autoUpdate=ae,Ce.needsUpdate=re,Ce.type=te}function $e(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ye(D){let ee=D.target;ee.removeEventListener("dispose",Ye),et(ee)}function et(D){ot(D),Ke.remove(D)}function ot(D){let ee=Ke.get(D).programs;if(ee!==void 0){if(ee.forEach(function(ae){ne.releaseProgram(ae)}),D.isShaderMaterial)ne.releaseShaderCache(D)}}this.renderBufferDirect=function(D,ee,ae,re,te,He){if(ee===null)ee=pt;let ke=te.isMesh&&te.matrixWorld.determinant()<0,qe=ka(D,ee,ae,re,te);Le.setMaterial(re,ke);let ut=ae.index,St=1;if(re.wireframe===!0){if(ut=J.getWireframeAttribute(ae),ut===void 0)return;St=2}let Ct=ae.drawRange,dt=ae.attributes.position,Nt=Ct.start*St,Ut=(Ct.start+Ct.count)*St;if(He!==null)Nt=Math.max(Nt,He.start*St),Ut=Math.min(Ut,(He.start+He.count)*St);if(ut!==null)Nt=Math.max(Nt,0),Ut=Math.min(Ut,ut.count);else if(dt!==void 0&&dt!==null)Nt=Math.max(Nt,0),Ut=Math.min(Ut,dt.count);let Gt=Ut-Nt;if(Gt<0||Gt===1/0)return;ht.setup(te,re,qe,ae,ut);let Sn,kt=ct;if(ut!==null)Sn=O.get(ut),kt=Xe,kt.setIndex(Sn);if(te.isMesh)if(re.wireframe===!0)Le.setLineWidth(re.wireframeLinewidth*Ne()),kt.setMode(z.LINES);else kt.setMode(z.TRIANGLES);else if(te.isLine){let xt=re.linewidth;if(xt===void 0)xt=1;if(Le.setLineWidth(xt*Ne()),te.isLineSegments)kt.setMode(z.LINES);else if(te.isLineLoop)kt.setMode(z.LINE_LOOP);else kt.setMode(z.LINE_STRIP)}else if(te.isPoints)kt.setMode(z.POINTS);else if(te.isSprite)kt.setMode(z.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)kt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(!Ae.get("WEBGL_multi_draw")){let{_multiDrawStarts:xt,_multiDrawCounts:qn,_multiDrawCount:Ht}=te,Fn=ut?O.get(ut).bytesPerElement:1,pi=Ke.get(re).currentProgram.getUniforms();for(let bn=0;bn<Ht;bn++)pi.setValue(z,"_gl_DrawID",bn),kt.render(xt[bn]/Fn,qn[bn])}else kt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)kt.renderInstances(Nt,Gt,te.count);else if(ae.isInstancedBufferGeometry){let xt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,qn=Math.min(ae.instanceCount,xt);kt.renderInstances(Nt,Gt,qn)}else kt.render(Nt,Gt)};function Rt(D,ee,ae){if(D.transparent===!0&&D.side===2&&D.forceSinglePass===!1)D.side=1,D.needsUpdate=!0,Is(D,ee,ae),D.side=0,D.needsUpdate=!0,Is(D,ee,ae),D.side=2;else Is(D,ee,ae)}this.compile=function(D,ee,ae=null){if(ae===null)ae=D;if(M=Te.get(ae),M.init(ee),A.push(M),ae.traverseVisible(function(te){if(te.isLight&&te.layers.test(ee.layers)){if(M.pushLight(te),te.castShadow)M.pushShadow(te)}}),D!==ae)D.traverseVisible(function(te){if(te.isLight&&te.layers.test(ee.layers)){if(M.pushLight(te),te.castShadow)M.pushShadow(te)}});M.setupLights();let re=new Set;return D.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let He=te.material;if(He)if(Array.isArray(He))for(let ke=0;ke<He.length;ke++){let qe=He[ke];Rt(qe,ae,te),re.add(qe)}else Rt(He,ae,te),re.add(He)}),A.pop(),M=null,re},this.compileAsync=function(D,ee,ae=null){let re=this.compile(D,ee,ae);return new Promise((te)=>{function He(){if(re.forEach(function(ke){if(Ke.get(ke).currentProgram.isReady())re.delete(ke)}),re.size===0){te(D);return}setTimeout(He,10)}if(Ae.get("KHR_parallel_shader_compile")!==null)He();else setTimeout(He,10)})};let Et=null;function en(D){if(Et)Et(D)}function tn(){Yn.stop()}function rn(){Yn.start()}let Yn=new Qu;if(Yn.setAnimationLoop(en),typeof self<"u")Yn.setContext(self);this.setAnimationLoop=function(D){Et=D,Pe.setAnimationLoop(D),D===null?Yn.stop():Yn.start()},Pe.addEventListener("sessionstart",tn),Pe.addEventListener("sessionend",rn),this.render=function(D,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(ee.parent===null&&ee.matrixWorldAutoUpdate===!0)ee.updateMatrixWorld();if(Pe.enabled===!0&&Pe.isPresenting===!0){if(Pe.cameraAutoUpdate===!0)Pe.updateCamera(ee);ee=Pe.getCamera()}if(D.isScene===!0)D.onBeforeRender(S,D,ee,R);if(M=Te.get(D,A.length),M.init(ee),A.push(M),ze.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),Me.setFromProjectionMatrix(ze),je=this.localClippingEnabled,pe=rt.init(this.clippingPlanes,je),v=me.get(D,_.length),v.init(),_.push(v),Pe.enabled===!0&&Pe.isPresenting===!0){let He=S.xr.getDepthSensingMesh();if(He!==null)os(He,ee,-1/0,S.sortObjects)}if(os(D,ee,0,S.sortObjects),v.finish(),S.sortObjects===!0)v.sort(fe,Ge);if(Ee=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Ee)Ue.addToRenderList(v,D);if(this.info.render.frame++,pe===!0)rt.beginShadows();let ae=M.state.shadowsArray;if(Ce.render(ae,D,ee),pe===!0)rt.endShadows();if(this.info.autoReset===!0)this.info.reset();let re=v.opaque,te=v.transmissive;if(M.setupLights(),ee.isArrayCamera){let He=ee.cameras;if(te.length>0)for(let ke=0,qe=He.length;ke<qe;ke++){let ut=He[ke];as(re,te,D,ut)}if(Ee)Ue.render(D);for(let ke=0,qe=He.length;ke<qe;ke++){let ut=He[ke];Cs(v,D,ut,ut.viewport)}}else{if(te.length>0)as(re,te,D,ee);if(Ee)Ue.render(D);Cs(v,D,ee)}if(R!==null)B.updateMultisampleRenderTarget(R),B.updateRenderTargetMipmap(R);if(D.isScene===!0)D.onAfterRender(S,D,ee);if(ht.resetDefaultState(),q=-1,y=null,A.pop(),A.length>0){if(M=A[A.length-1],pe===!0)rt.setGlobalState(S.clippingPlanes,M.state.camera)}else M=null;if(_.pop(),_.length>0)v=_[_.length-1];else v=null};function os(D,ee,ae,re){if(D.visible===!1)return;if(D.layers.test(ee.layers)){if(D.isGroup)ae=D.renderOrder;else if(D.isLOD){if(D.autoUpdate===!0)D.update(ee)}else if(D.isLight){if(M.pushLight(D),D.castShadow)M.pushShadow(D)}else if(D.isSprite){if(!D.frustumCulled||Me.intersectsSprite(D)){if(re)At.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ze);let ke=Y.update(D),qe=D.material;if(qe.visible)v.push(D,ke,qe,ae,At.z,null)}}else if(D.isMesh||D.isLine||D.isPoints){if(!D.frustumCulled||Me.intersectsObject(D)){let ke=Y.update(D),qe=D.material;if(re){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();At.copy(D.boundingSphere.center)}else{if(ke.boundingSphere===null)ke.computeBoundingSphere();At.copy(ke.boundingSphere.center)}At.applyMatrix4(D.matrixWorld).applyMatrix4(ze)}if(Array.isArray(qe)){let ut=ke.groups;for(let St=0,Ct=ut.length;St<Ct;St++){let dt=ut[St],Nt=qe[dt.materialIndex];if(Nt&&Nt.visible)v.push(D,ke,Nt,ae,At.z,dt)}}else if(qe.visible)v.push(D,ke,qe,ae,At.z,null)}}}let He=D.children;for(let ke=0,qe=He.length;ke<qe;ke++)os(He[ke],ee,ae,re)}function Cs(D,ee,ae,re){let{opaque:te,transmissive:He,transparent:ke}=D;if(M.setupLightsView(ae),pe===!0)rt.setGlobalState(S.clippingPlanes,ae);if(re)Le.viewport(P.copy(re));if(te.length>0)fi(te,ee,ae);if(He.length>0)fi(He,ee,ae);if(ke.length>0)fi(ke,ee,ae);Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function as(D,ee,ae,re){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[re.id]===void 0)M.state.transmissionRenderTarget[re.id]=new ji(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace});let He=M.state.transmissionRenderTarget[re.id],ke=re.viewport||P;He.setSize(ke.z,ke.w);let qe=S.getRenderTarget();if(S.setRenderTarget(He),S.getClearColor(oe),he=S.getClearAlpha(),he<1)S.setClearColor(16777215,0.5);if(S.clear(),Ee)Ue.render(ae);let ut=S.toneMapping;S.toneMapping=0;let St=re.viewport;if(re.viewport!==void 0)re.viewport=void 0;if(M.setupLightsView(re),pe===!0)rt.setGlobalState(S.clippingPlanes,re);if(fi(D,ae,re),B.updateMultisampleRenderTarget(He),B.updateRenderTargetMipmap(He),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let dt=0,Nt=ee.length;dt<Nt;dt++){let Ut=ee[dt],{object:Gt,geometry:Sn,material:kt,group:xt}=Ut;if(kt.side===2&&Gt.layers.test(re.layers)){let qn=kt.side;kt.side=1,kt.needsUpdate=!0,Ps(Gt,ae,re,Sn,kt,xt),kt.side=qn,kt.needsUpdate=!0,Ct=!0}}if(Ct===!0)B.updateMultisampleRenderTarget(He),B.updateRenderTargetMipmap(He)}if(S.setRenderTarget(qe),S.setClearColor(oe,he),St!==void 0)re.viewport=St;S.toneMapping=ut}function fi(D,ee,ae){let re=ee.isScene===!0?ee.overrideMaterial:null;for(let te=0,He=D.length;te<He;te++){let ke=D[te],{object:qe,geometry:ut}=ke,St=re===null?ke.material:re,Ct=ke.group;if(qe.layers.test(ae.layers))Ps(qe,ee,ae,ut,St,Ct)}}function Ps(D,ee,ae,re,te,He){if(D.onBeforeRender(S,ee,ae,re,te,He),D.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),te.onBeforeRender(S,ee,ae,re,D,He),te.transparent===!0&&te.side===2&&te.forceSinglePass===!1)te.side=1,te.needsUpdate=!0,S.renderBufferDirect(ae,ee,re,te,D,He),te.side=0,te.needsUpdate=!0,S.renderBufferDirect(ae,ee,re,te,D,He),te.side=2;else S.renderBufferDirect(ae,ee,re,te,D,He);D.onAfterRender(S,ee,ae,re,te,He)}function Is(D,ee,ae){if(ee.isScene!==!0)ee=pt;let re=Ke.get(D),te=M.state.lights,He=M.state.shadowsArray,ke=te.state.version,qe=ne.getParameters(D,te.state,He,ee,ae),ut=ne.getProgramCacheKey(qe),St=re.programs;if(re.environment=D.isMeshStandardMaterial?ee.environment:null,re.fog=ee.fog,re.envMap=(D.isMeshStandardMaterial?T:C).get(D.envMap||re.environment),re.envMapRotation=re.environment!==null&&D.envMap===null?ee.environmentRotation:D.envMapRotation,St===void 0)D.addEventListener("dispose",Ye),St=new Map,re.programs=St;let Ct=St.get(ut);if(Ct!==void 0){if(re.currentProgram===Ct&&re.lightsStateVersion===ke)return fr(D,qe),Ct}else qe.uniforms=ne.getUniforms(D),D.onBeforeCompile(qe,S),Ct=ne.acquireProgram(qe,ut),St.set(ut,Ct),re.uniforms=qe.uniforms;let dt=re.uniforms;if(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)dt.clippingPlanes=rt.uniform;if(fr(D,qe),re.needsLights=Wa(D),re.lightsStateVersion=ke,re.needsLights)dt.ambientLightColor.value=te.state.ambient,dt.lightProbe.value=te.state.probe,dt.directionalLights.value=te.state.directional,dt.directionalLightShadows.value=te.state.directionalShadow,dt.spotLights.value=te.state.spot,dt.spotLightShadows.value=te.state.spotShadow,dt.rectAreaLights.value=te.state.rectArea,dt.ltc_1.value=te.state.rectAreaLTC1,dt.ltc_2.value=te.state.rectAreaLTC2,dt.pointLights.value=te.state.point,dt.pointLightShadows.value=te.state.pointShadow,dt.hemisphereLights.value=te.state.hemi,dt.directionalShadowMap.value=te.state.directionalShadowMap,dt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,dt.spotShadowMap.value=te.state.spotShadowMap,dt.spotLightMatrix.value=te.state.spotLightMatrix,dt.spotLightMap.value=te.state.spotLightMap,dt.pointShadowMap.value=te.state.pointShadowMap,dt.pointShadowMatrix.value=te.state.pointShadowMatrix;return re.currentProgram=Ct,re.uniformsList=null,Ct}function Ls(D){if(D.uniformsList===null){let ee=D.currentProgram.getUniforms();D.uniformsList=Jr.seqWithValue(ee.seq,D.uniforms)}return D.uniformsList}function fr(D,ee){let ae=Ke.get(D);ae.outputColorSpace=ee.outputColorSpace,ae.batching=ee.batching,ae.batchingColor=ee.batchingColor,ae.instancing=ee.instancing,ae.instancingColor=ee.instancingColor,ae.instancingMorph=ee.instancingMorph,ae.skinning=ee.skinning,ae.morphTargets=ee.morphTargets,ae.morphNormals=ee.morphNormals,ae.morphColors=ee.morphColors,ae.morphTargetsCount=ee.morphTargetsCount,ae.numClippingPlanes=ee.numClippingPlanes,ae.numIntersection=ee.numClipIntersection,ae.vertexAlphas=ee.vertexAlphas,ae.vertexTangents=ee.vertexTangents,ae.toneMapping=ee.toneMapping}function ka(D,ee,ae,re,te){if(ee.isScene!==!0)ee=pt;B.resetTextureUnits();let He=ee.fog,ke=re.isMeshStandardMaterial?ee.environment:null,qe=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:"srgb-linear",ut=(re.isMeshStandardMaterial?T:C).get(re.envMap||ke),St=re.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ct=!!ae.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),dt=!!ae.morphAttributes.position,Nt=!!ae.morphAttributes.normal,Ut=!!ae.morphAttributes.color,Gt=0;if(re.toneMapped){if(R===null||R.isXRRenderTarget===!0)Gt=S.toneMapping}let Sn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,kt=Sn!==void 0?Sn.length:0,xt=Ke.get(re),qn=M.state.lights;if(pe===!0){if(je===!0||D!==y){let Yt=D===y&&re.id===q;rt.setState(re,D,Yt)}}let Ht=!1;if(re.version===xt.__version){if(xt.needsLights&&xt.lightsStateVersion!==qn.state.version)Ht=!0;else if(xt.outputColorSpace!==qe)Ht=!0;else if(te.isBatchedMesh&&xt.batching===!1)Ht=!0;else if(!te.isBatchedMesh&&xt.batching===!0)Ht=!0;else if(te.isBatchedMesh&&xt.batchingColor===!0&&te.colorTexture===null)Ht=!0;else if(te.isBatchedMesh&&xt.batchingColor===!1&&te.colorTexture!==null)Ht=!0;else if(te.isInstancedMesh&&xt.instancing===!1)Ht=!0;else if(!te.isInstancedMesh&&xt.instancing===!0)Ht=!0;else if(te.isSkinnedMesh&&xt.skinning===!1)Ht=!0;else if(!te.isSkinnedMesh&&xt.skinning===!0)Ht=!0;else if(te.isInstancedMesh&&xt.instancingColor===!0&&te.instanceColor===null)Ht=!0;else if(te.isInstancedMesh&&xt.instancingColor===!1&&te.instanceColor!==null)Ht=!0;else if(te.isInstancedMesh&&xt.instancingMorph===!0&&te.morphTexture===null)Ht=!0;else if(te.isInstancedMesh&&xt.instancingMorph===!1&&te.morphTexture!==null)Ht=!0;else if(xt.envMap!==ut)Ht=!0;else if(re.fog===!0&&xt.fog!==He)Ht=!0;else if(xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==rt.numPlanes||xt.numIntersection!==rt.numIntersection))Ht=!0;else if(xt.vertexAlphas!==St)Ht=!0;else if(xt.vertexTangents!==Ct)Ht=!0;else if(xt.morphTargets!==dt)Ht=!0;else if(xt.morphNormals!==Nt)Ht=!0;else if(xt.morphColors!==Ut)Ht=!0;else if(xt.toneMapping!==Gt)Ht=!0;else if(xt.morphTargetsCount!==kt)Ht=!0}else Ht=!0,xt.__version=re.version;let Fn=xt.currentProgram;if(Ht===!0)Fn=Is(re,ee,te);let pi=!1,bn=!1,Ei=!1,Jt=Fn.getUniforms(),zn=xt.uniforms;if(Le.useProgram(Fn.program))pi=!0,bn=!0,Ei=!0;if(re.id!==q)q=re.id,bn=!0;if(pi||y!==D){if(Le.buffers.depth.getReversed())it.copy(D.projectionMatrix),up(it),dp(it),Jt.setValue(z,"projectionMatrix",it);else Jt.setValue(z,"projectionMatrix",D.projectionMatrix);Jt.setValue(z,"viewMatrix",D.matrixWorldInverse);let Tn=Jt.map.cameraPosition;if(Tn!==void 0)Tn.setValue(z,yt.setFromMatrixPosition(D.matrixWorld));if(tt.logarithmicDepthBuffer)Jt.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2));if(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)Jt.setValue(z,"isOrthographic",D.isOrthographicCamera===!0);if(y!==D)y=D,bn=!0,Ei=!0}if(te.isSkinnedMesh){Jt.setOptional(z,te,"bindMatrix"),Jt.setOptional(z,te,"bindMatrixInverse");let Yt=te.skeleton;if(Yt){if(Yt.boneTexture===null)Yt.computeBoneTexture();Jt.setValue(z,"boneTexture",Yt.boneTexture,B)}}if(te.isBatchedMesh){if(Jt.setOptional(z,te,"batchingTexture"),Jt.setValue(z,"batchingTexture",te._matricesTexture,B),Jt.setOptional(z,te,"batchingIdTexture"),Jt.setValue(z,"batchingIdTexture",te._indirectTexture,B),Jt.setOptional(z,te,"batchingColorTexture"),te._colorsTexture!==null)Jt.setValue(z,"batchingColorTexture",te._colorsTexture,B)}let Hi=ae.morphAttributes;if(Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)Qe.update(te,ae,Fn);if(bn||xt.receiveShadow!==te.receiveShadow)xt.receiveShadow=te.receiveShadow,Jt.setValue(z,"receiveShadow",te.receiveShadow);if(re.isMeshGouraudMaterial&&re.envMap!==null)zn.envMap.value=ut,zn.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1;if(re.isMeshStandardMaterial&&re.envMap===null&&ee.environment!==null)zn.envMapIntensity.value=ee.environmentIntensity;if(bn){if(Jt.setValue(z,"toneMappingExposure",S.toneMappingExposure),xt.needsLights)pr(zn,Ei);if(He&&re.fog===!0)be.refreshFogUniforms(zn,He);be.refreshMaterialUniforms(zn,re,Se,ue,M.state.transmissionRenderTarget[D.id]),Jr.upload(z,Ls(xt),zn,B)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0)Jr.upload(z,Ls(xt),zn,B),re.uniformsNeedUpdate=!1;if(re.isSpriteMaterial)Jt.setValue(z,"center",te.center);if(Jt.setValue(z,"modelViewMatrix",te.modelViewMatrix),Jt.setValue(z,"normalMatrix",te.normalMatrix),Jt.setValue(z,"modelMatrix",te.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Yt=re.uniformsGroups;for(let Tn=0,On=Yt.length;Tn<On;Tn++){let ls=Yt[Tn];vt.update(ls,Fn),vt.bind(ls,Fn)}}return Fn}function pr(D,ee){D.ambientLightColor.needsUpdate=ee,D.lightProbe.needsUpdate=ee,D.directionalLights.needsUpdate=ee,D.directionalLightShadows.needsUpdate=ee,D.pointLights.needsUpdate=ee,D.pointLightShadows.needsUpdate=ee,D.spotLights.needsUpdate=ee,D.spotLightShadows.needsUpdate=ee,D.rectAreaLights.needsUpdate=ee,D.hemisphereLights.needsUpdate=ee}function Wa(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}if(this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,ee,ae){Ke.get(D.texture).__webglTexture=ee,Ke.get(D.depthTexture).__webglTexture=ae;let re=Ke.get(D);if(re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ae===void 0,!re.__autoAllocateDepthBuffer){if(Ae.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(D,ee){let ae=Ke.get(D);ae.__webglFramebuffer=ee,ae.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(D,ee=0,ae=0){R=D,V=ee,I=ae;let re=!0,te=null,He=!1,ke=!1;if(D){let ut=Ke.get(D);if(ut.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(z.FRAMEBUFFER,null),re=!1;else if(ut.__webglFramebuffer===void 0)B.setupRenderTarget(D);else if(ut.__hasExternalTextures)B.rebindTextures(D,Ke.get(D.texture).__webglTexture,Ke.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let dt=D.depthTexture;if(ut.__boundDepthTexture!==dt){if(dt!==null&&Ke.has(dt)&&(D.width!==dt.image.width||D.height!==dt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(D)}}let St=D.texture;if(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)ke=!0;let Ct=Ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget){if(Array.isArray(Ct[ee]))te=Ct[ee][ae];else te=Ct[ee];He=!0}else if(D.samples>0&&B.useMultisampledRTT(D)===!1)te=Ke.get(D).__webglMultisampledFramebuffer;else if(Array.isArray(Ct))te=Ct[ae];else te=Ct;P.copy(D.viewport),N.copy(D.scissor),K=D.scissorTest}else P.copy(we).multiplyScalar(Se).floor(),N.copy(_t).multiplyScalar(Se).floor(),K=Mt;if(Le.bindFramebuffer(z.FRAMEBUFFER,te)&&re)Le.drawBuffers(D,te);if(Le.viewport(P),Le.scissor(N),Le.setScissorTest(K),He){let ut=Ke.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ut.__webglTexture,ae)}else if(ke){let ut=Ke.get(D.texture),St=ee||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,ut.__webglTexture,ae||0,St)}q=-1},this.readRenderTargetPixels=function(D,ee,ae,re,te,He,ke){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0)qe=qe[ke];if(qe){Le.bindFramebuffer(z.FRAMEBUFFER,qe);try{let ut=D.texture,{format:St,type:Ct}=ut;if(!tt.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(ee>=0&&ee<=D.width-re&&(ae>=0&&ae<=D.height-te))z.readPixels(ee,ae,re,te,mt.convert(St),mt.convert(Ct),He)}finally{let ut=R!==null?Ke.get(R).__webglFramebuffer:null;Le.bindFramebuffer(z.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(D,ee,ae,re,te,He,ke){if(!(D&&D.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0)qe=qe[ke];if(qe){let ut=D.texture,{format:St,type:Ct}=ut;if(!tt.textureFormatReadable(St))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ct))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=D.width-re&&(ae>=0&&ae<=D.height-te)){Le.bindFramebuffer(z.FRAMEBUFFER,qe);let dt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,dt),z.bufferData(z.PIXEL_PACK_BUFFER,He.byteLength,z.STREAM_READ),z.readPixels(ee,ae,re,te,mt.convert(St),mt.convert(Ct),0);let Nt=R!==null?Ke.get(R).__webglFramebuffer:null;Le.bindFramebuffer(z.FRAMEBUFFER,Nt);let Ut=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hp(z,Ut,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,dt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,He),z.deleteBuffer(dt),z.deleteSync(Ut),He}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ee=null,ae=0){if(D.isTexture!==!0)Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,D=arguments[1];let re=Math.pow(2,-ae),te=Math.floor(D.image.width*re),He=Math.floor(D.image.height*re),ke=ee!==null?ee.x:0,qe=ee!==null?ee.y:0;B.setTexture2D(D,0),z.copyTexSubImage2D(z.TEXTURE_2D,ae,0,0,ke,qe,te,He),Le.unbindTexture()},this.copyTextureToTexture=function(D,ee,ae=null,re=null,te=0){if(D.isTexture!==!0)Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,D=arguments[1],ee=arguments[2],te=arguments[3]||0,ae=null;let He,ke,qe,ut,St,Ct,dt,Nt,Ut,Gt=D.isCompressedTexture?D.mipmaps[te]:D.image;if(ae!==null)He=ae.max.x-ae.min.x,ke=ae.max.y-ae.min.y,qe=ae.isBox3?ae.max.z-ae.min.z:1,ut=ae.min.x,St=ae.min.y,Ct=ae.isBox3?ae.min.z:0;else He=Gt.width,ke=Gt.height,qe=Gt.depth||1,ut=0,St=0,Ct=0;if(re!==null)dt=re.x,Nt=re.y,Ut=re.z;else dt=0,Nt=0,Ut=0;let Sn=mt.convert(ee.format),kt=mt.convert(ee.type),xt;if(ee.isData3DTexture)B.setTexture3D(ee,0),xt=z.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)B.setTexture2DArray(ee,0),xt=z.TEXTURE_2D_ARRAY;else B.setTexture2D(ee,0),xt=z.TEXTURE_2D;z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,ee.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,ee.unpackAlignment);let qn=z.getParameter(z.UNPACK_ROW_LENGTH),Ht=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Fn=z.getParameter(z.UNPACK_SKIP_PIXELS),pi=z.getParameter(z.UNPACK_SKIP_ROWS),bn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Gt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ut),z.pixelStorei(z.UNPACK_SKIP_ROWS,St),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ct);let Ei=D.isDataArrayTexture||D.isData3DTexture,Jt=ee.isDataArrayTexture||ee.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let zn=Ke.get(D),Hi=Ke.get(ee),Yt=Ke.get(zn.__renderTarget),Tn=Ke.get(Hi.__renderTarget);Le.bindFramebuffer(z.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Le.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let On=0;On<qe;On++){if(Ei)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ke.get(D).__webglTexture,te,Ct+On);if(D.isDepthTexture){if(Jt)z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ke.get(ee).__webglTexture,te,Ut+On);z.blitFramebuffer(ut,St,He,ke,dt,Nt,He,ke,z.DEPTH_BUFFER_BIT,z.NEAREST)}else if(Jt)z.copyTexSubImage3D(xt,te,dt,Nt,Ut+On,ut,St,He,ke);else z.copyTexSubImage2D(xt,te,dt,Nt,Ut+On,ut,St,He,ke)}Le.bindFramebuffer(z.READ_FRAMEBUFFER,null),Le.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Jt)if(D.isDataTexture||D.isData3DTexture)z.texSubImage3D(xt,te,dt,Nt,Ut,He,ke,qe,Sn,kt,Gt.data);else if(ee.isCompressedArrayTexture)z.compressedTexSubImage3D(xt,te,dt,Nt,Ut,He,ke,qe,Sn,Gt.data);else z.texSubImage3D(xt,te,dt,Nt,Ut,He,ke,qe,Sn,kt,Gt);else if(D.isDataTexture)z.texSubImage2D(z.TEXTURE_2D,te,dt,Nt,He,ke,Sn,kt,Gt.data);else if(D.isCompressedTexture)z.compressedTexSubImage2D(z.TEXTURE_2D,te,dt,Nt,Gt.width,Gt.height,Sn,Gt.data);else z.texSubImage2D(z.TEXTURE_2D,te,dt,Nt,He,ke,Sn,kt,Gt);if(z.pixelStorei(z.UNPACK_ROW_LENGTH,qn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ht),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Fn),z.pixelStorei(z.UNPACK_SKIP_ROWS,pi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,bn),te===0&&ee.generateMipmaps)z.generateMipmap(xt);Le.unbindTexture()},this.copyTextureToTexture3D=function(D,ee,ae=null,re=null,te=0){if(D.isTexture!==!0)Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,re=arguments[1]||null,D=arguments[2],ee=arguments[3],te=arguments[4]||0;return Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ee,ae,re,te)},this.initRenderTarget=function(D){if(Ke.get(D).__webglFramebuffer===void 0)B.setupRenderTarget(D)},this.initTexture=function(D){if(D.isCubeTexture)B.setTextureCube(D,0);else if(D.isData3DTexture)B.setTexture3D(D,0);else if(D.isDataArrayTexture||D.isCompressedArrayTexture)B.setTexture2DArray(D,0);else B.setTexture2D(D,0);Le.unbindTexture()},this.resetState=function(){V=0,I=0,R=null,Le.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorspace=Ot._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ot._getUnpackColorSpace()}}class Ta{constructor(t,i=1,s=1000){this.isFog=!0,this.name="",this.color=new De(t),this.near=i,this.far=s}clone(){return new Ta(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lo extends Wt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){if(super.copy(t,i),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);if(this.fog!==null)i.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)i.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)i.object.backgroundIntensity=this.backgroundIntensity;if(i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)i.object.environmentIntensity=this.environmentIntensity;return i.object.environmentRotation=this.environmentRotation.toArray(),i}}class co{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=i.array[s+o];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Zn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Zn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Cn=new H;class xs{constructor(t,i,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)Cn.fromBufferAttribute(this,i),Cn.applyMatrix4(t),this.setXYZ(i,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Cn.fromBufferAttribute(this,i),Cn.applyNormalMatrix(t),this.setXYZ(i,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Cn.fromBufferAttribute(this,i),Cn.transformDirection(t),this.setXYZ(i,Cn.x,Cn.y,Cn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];if(this.normalized)s=ci(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Zt(s,this.array);return this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){if(this.normalized)i=Zt(i,this.array);return this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){if(this.normalized)i=Zt(i,this.array);return this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){if(this.normalized)i=Zt(i,this.array);return this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){if(this.normalized)i=Zt(i,this.array);return this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];if(this.normalized)i=ci(i,this.array);return i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)i=ci(i,this.array);return i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)i=ci(i,this.array);return i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)i=ci(i,this.array);return i}setXY(t,i,s){if(t=t*this.data.stride+this.offset,this.normalized)i=Zt(i,this.array),s=Zt(s,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,o){if(t=t*this.data.stride+this.offset,this.normalized)i=Zt(i,this.array),s=Zt(s,this.array),o=Zt(o,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)i=Zt(i,this.array),s=Zt(s,this.array),o=Zt(o,this.array),a=Zt(a,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return new $t(new this.array.constructor(i),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new xs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class or extends Vn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var qs,Br=new H,Ks=new H,$s=new H,Js=new Re,zr=new Re,pd=new wt,ta=new H,Gr=new H,na=new H,cu=new Re,Gl=new Re,hu=new Re;class ho extends Wt{constructor(t=new or){super();if(this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Xt;let i=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new co(i,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new xs(s,3,0,!1)),qs.setAttribute("uv",new xs(s,2,3,!1))}this.geometry=qs,this.material=t,this.center=new Re(0.5,0.5)}raycast(t,i){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Ks.setFromMatrixScale(this.matrixWorld),pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Ks.multiplyScalar(-$s.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;ia(ta.set(-0.5,-0.5,0),$s,l,Ks,o,a),ia(Gr.set(0.5,-0.5,0),$s,l,Ks,o,a),ia(na.set(0.5,0.5,0),$s,l,Ks,o,a),cu.set(0,0),Gl.set(1,0),hu.set(1,1);let c=t.ray.intersectTriangle(ta,Gr,na,!1,Br);if(c===null){if(ia(Gr.set(-0.5,0.5,0),$s,l,Ks,o,a),Gl.set(0,1),c=t.ray.intersectTriangle(ta,na,Gr,!1,Br),c===null)return}let h=t.ray.origin.distanceTo(Br);if(h<t.near||h>t.far)return;i.push({distance:h,point:Br.clone(),uv:Jn.getInterpolation(Br,ta,Gr,na,cu,Gl,hu,new Re),face:null,object:this})}copy(t,i){if(super.copy(t,i),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function ia(t,i,s,o,a,l){if(Js.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)zr.x=l*Js.x-a*Js.y,zr.y=a*Js.x+l*Js.y;else zr.copy(Js);t.copy(i),t.x+=zr.x,t.y+=zr.y,t.applyMatrix4(pd)}var uu=new H,du=new Vt,fu=new Vt,o_=new H,pu=new wt,sa=new H,kl=new Qn,mu=new wt,Wl=new oo;class pc extends ie{constructor(t,i){super(t,i);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new wt,this.bindMatrixInverse=new wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new Un;this.boundingBox.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new Qn;this.boundingSphere.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,sa),this.boundingSphere.expandByPoint(sa)}copy(t,i){if(super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,i){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(kl.copy(this.boundingSphere),kl.applyMatrix4(o),t.ray.intersectsSphere(kl)===!1)return;if(mu.copy(o).invert(),Wl.copy(t.ray).applyMatrix4(mu),this.boundingBox!==null){if(Wl.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,i,Wl)}getVertexPosition(t,i){return super.getVertexPosition(t,i),this.applyBoneTransform(t,i),i}bind(t,i){if(this.skeleton=t,i===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld;this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Vt,i=this.geometry.attributes.skinWeight;for(let s=0,o=i.count;s<o;s++){t.fromBufferAttribute(i,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);i.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){let s=this.skeleton,o=this.geometry;du.fromBufferAttribute(o.attributes.skinIndex,t),fu.fromBufferAttribute(o.attributes.skinWeight,t),uu.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let a=0;a<4;a++){let l=fu.getComponent(a);if(l!==0){let c=du.getComponent(a);pu.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),i.addScaledVector(o_.copy(uu).applyMatrix4(pu),l)}}return i.applyMatrix4(this.bindMatrixInverse)}}class wa extends Wt{constructor(){super();this.isBone=!0,this.type="Bone"}}class mc extends dn{constructor(t=null,i=1,s=1,o,a,l,c,h,u=1003,d=1003,f,p){super(null,l,c,h,u,d,o,a,f,p);this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var gu=new wt,a_=new wt;class Aa{constructor(t=[],i=[]){this.uuid=Zn(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let s=new wt;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,i=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let c=t[a]?t[a].matrixWorld:a_;gu.multiplyMatrices(c,i[a]),gu.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new Aa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let s=new mc(i,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=s,this}getBoneByName(t){for(let i=0,s=this.bones.length;i<s;i++){let o=this.bones[i];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,i){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=i[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new wa;this.bones.push(l),this.boneInverses.push(new wt().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,s=this.boneInverses;for(let o=0,a=i.length;o<a;o++){let l=i[o];t.bones.push(l.uuid);let c=s[o];t.boneInverses.push(c.toArray())}return t}}class ir extends $t{constructor(t,i,s,o=1){super(t,i,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Zs=new wt,yu=new wt,ra=[],_u=new Un,l_=new wt,kr=new ie,Wr=new Qn;class Bt extends ie{constructor(t,i,s){super(t,i);this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,l_)}computeBoundingBox(){let t=this.geometry,i=this.count;if(this.boundingBox===null)this.boundingBox=new Un;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Zs),_u.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,i=this.count;if(this.boundingSphere===null)this.boundingSphere=new Qn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Zs),Wr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Wr)}copy(t,i){if(super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let s=i.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let c=0;c<s.length;c++)s[c]=o[l+c]}raycast(t,i){let s=this.matrixWorld,o=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Wr.copy(this.boundingSphere),Wr.applyMatrix4(s),t.ray.intersectsSphere(Wr)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,Zs),yu.multiplyMatrices(s,Zs),kr.matrixWorld=yu,kr.raycast(t,ra);for(let l=0,c=ra.length;l<c;l++){let h=ra[l];h.instanceId=a,h.object=this,i.push(h)}ra.length=0}}setColorAt(t,i){if(this.instanceColor===null)this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3);i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){let s=i.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new mc(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let u=0;u<s.length;u++)l+=s[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=o*t;a[h]=c,a.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class Ra extends Vn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var ma=new H,ga=new H,xu=new wt,Vr=new oo,oa=new Qn,Vl=new H,Mu=new H;class uo extends Wt{constructor(t=new Xt,i=new Ra){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[0];for(let o=1,a=i.count;o<a;o++)ma.fromBufferAttribute(i,o-1),ga.fromBufferAttribute(i,o),s[o]=s[o-1],s[o]+=ma.distanceTo(ga);t.setAttribute("lineDistance",new Dt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(oa.copy(s.boundingSphere),oa.applyMatrix4(o),oa.radius+=a,t.ray.intersectsSphere(oa)===!1)return;xu.copy(o).invert(),Vr.copy(t.ray).applyMatrix4(xu);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,d=s.index,p=s.attributes.position;if(d!==null){let m=Math.max(0,l.start),x=Math.min(d.count,l.start+l.count);for(let E=m,v=x-1;E<v;E+=u){let M=d.getX(E),_=d.getX(E+1),A=aa(this,t,Vr,h,M,_);if(A)i.push(A)}if(this.isLineLoop){let E=d.getX(x-1),v=d.getX(m),M=aa(this,t,Vr,h,E,v);if(M)i.push(M)}}else{let m=Math.max(0,l.start),x=Math.min(p.count,l.start+l.count);for(let E=m,v=x-1;E<v;E+=u){let M=aa(this,t,Vr,h,E,E+1);if(M)i.push(M)}if(this.isLineLoop){let E=aa(this,t,Vr,h,x-1,m);if(E)i.push(E)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function aa(t,i,s,o,a,l){let c=t.geometry.attributes.position;if(ma.fromBufferAttribute(c,a),ga.fromBufferAttribute(c,l),s.distanceSqToSegment(ma,ga,Vl,Mu)>o)return;Vl.applyMatrix4(t.matrixWorld);let u=i.ray.origin.distanceTo(Vl);if(u<i.near||u>i.far)return;return{distance:u,point:Mu.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var bu=new H,vu=new H;class gc extends uo{constructor(t,i){super(t,i);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[];for(let o=0,a=i.count;o<a;o+=2)bu.fromBufferAttribute(i,o),vu.fromBufferAttribute(i,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+bu.distanceTo(vu);t.setAttribute("lineDistance",new Dt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yc extends uo{constructor(t,i){super(t,i);this.isLineLoop=!0,this.type="LineLoop"}}class Di extends Vn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Eu=new wt,Zl=new oo,la=new Qn,ca=new H;class Fi extends Wt{constructor(t=new Xt,i=new Di){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(la.copy(s.boundingSphere),la.applyMatrix4(o),la.radius+=a,t.ray.intersectsSphere(la)===!1)return;Eu.copy(o).invert(),Zl.copy(t.ray).applyMatrix4(Eu);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,f=s.attributes.position;if(u!==null){let p=Math.max(0,l.start),m=Math.min(u.count,l.start+l.count);for(let x=p,E=m;x<E;x++){let v=u.getX(x);ca.fromBufferAttribute(f,v),Su(ca,v,h,o,t,i,this)}}else{let p=Math.max(0,l.start),m=Math.min(f.count,l.start+l.count);for(let x=p,E=m;x<E;x++)ca.fromBufferAttribute(f,x),Su(ca,x,h,o,t,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Su(t,i,s,o,a,l,c){let h=Zl.distanceSqToPoint(t);if(h<s){let u=new H;Zl.closestPointToPoint(t,u),u.applyMatrix4(o);let d=a.ray.origin.distanceTo(u);if(d<a.near||d>a.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:i,face:null,faceIndex:null,barycoord:null,object:c})}}class Oi extends dn{constructor(t,i,s,o,a,l,c,h,u){super(t,i,s,o,a,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){let s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],s,o=this.getPoint(0),a=0;i.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),i.push(a),o=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){let s=this.getLengths(),o=0,a=s.length,l;if(i)l=i;else l=t*s[a-1];let c=0,h=a-1,u;while(c<=h)if(o=Math.floor(c+(h-c)/2),u=s[o]-l,u<0)c=o+1;else if(u>0)h=o-1;else{h=o;break}if(o=h,s[o]===l)return o/(a-1);let d=s[o],p=s[o+1]-d,m=(l-d)/p;return(o+m)/(a-1)}getTangent(t,i){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),c=this.getPoint(a),h=i||(l.isVector2?new Re:new H);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,i){let s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i){let s=new H,o=[],a=[],l=[],c=new H,h=new wt;for(let m=0;m<=t;m++){let x=m/t;o[m]=this.getTangentAt(x,new H)}a[0]=new H,l[0]=new H;let u=Number.MAX_VALUE,d=Math.abs(o[0].x),f=Math.abs(o[0].y),p=Math.abs(o[0].z);if(d<=u)u=d,s.set(1,0,0);if(f<=u)u=f,s.set(0,1,0);if(p<=u)s.set(0,0,1);c.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let m=1;m<=t;m++){if(a[m]=a[m-1].clone(),l[m]=l[m-1].clone(),c.crossVectors(o[m-1],o[m]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(gn(o[m-1].dot(o[m]),-1,1));a[m].applyMatrix4(h.makeRotationAxis(c,x))}l[m].crossVectors(o[m],a[m])}if(i===!0){let m=Math.acos(gn(a[0].dot(a[t]),-1,1));if(m/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0)m=-m;for(let x=1;x<=t;x++)a[x].applyMatrix4(h.makeRotationAxis(o[x],m*x)),l[x].crossVectors(o[x],a[x])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ca extends ui{constructor(t=0,i=0,s=1,o=1,a=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,i=new Re){let s=i,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let c=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=h-this.aX,m=u-this.aY;h=p*d-m*f+this.aX,u=p*f+m*d+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class md extends Ca{constructor(t,i,s,o,a,l){super(t,i,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function _c(){let t=0,i=0,s=0,o=0;function a(l,c,h,u){t=l,i=h,s=-3*l+3*c-2*h-u,o=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,d){a(c,h,d*(h-l),d*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,d,f,p){let m=(c-l)/d-(h-l)/(d+f)+(h-c)/f,x=(h-c)/f-(u-c)/(f+p)+(u-h)/p;m*=f,x*=f,a(c,h,m,x)},calc:function(l){let c=l*l,h=c*l;return t+i*l+s*c+o*h}}}var ha=new H,Xl=new _c,Yl=new _c,ql=new _c;class Pa extends ui{constructor(t=[],i=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=o}getPoint(t,i=new H){let s=i,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a;else if(h===0&&c===a-1)c=a-2,h=1;let u,d;if(this.closed||c>0)u=o[(c-1)%a];else ha.subVectors(o[0],o[1]).add(o[0]),u=ha;let f=o[c%a],p=o[(c+1)%a];if(this.closed||c+2<a)d=o[(c+2)%a];else ha.subVectors(o[a-1],o[a-2]).add(o[a-1]),d=ha;if(this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?0.5:0.25,x=Math.pow(u.distanceToSquared(f),m),E=Math.pow(f.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(d),m);if(E<0.0001)E=1;if(x<0.0001)x=E;if(v<0.0001)v=E;Xl.initNonuniformCatmullRom(u.x,f.x,p.x,d.x,x,E,v),Yl.initNonuniformCatmullRom(u.y,f.y,p.y,d.y,x,E,v),ql.initNonuniformCatmullRom(u.z,f.z,p.z,d.z,x,E,v)}else if(this.curveType==="catmullrom")Xl.initCatmullRom(u.x,f.x,p.x,d.x,this.tension),Yl.initCatmullRom(u.y,f.y,p.y,d.y,this.tension),ql.initCatmullRom(u.z,f.z,p.z,d.z,this.tension);return s.set(Xl.calc(h),Yl.calc(h),ql.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new H().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tu(t,i,s,o,a){let l=(o-i)*0.5,c=(a-s)*0.5,h=t*t,u=t*h;return(2*s-2*o+l+c)*u+(-3*s+3*o-2*l-c)*h+l*t+s}function c_(t,i){let s=1-t;return s*s*i}function h_(t,i){return 2*(1-t)*t*i}function u_(t,i){return t*t*i}function Zr(t,i,s,o){return c_(t,i)+h_(t,s)+u_(t,o)}function d_(t,i){let s=1-t;return s*s*s*i}function f_(t,i){let s=1-t;return 3*s*s*t*i}function p_(t,i){return 3*(1-t)*t*t*i}function m_(t,i){return t*t*t*i}function jr(t,i,s,o,a){return d_(t,i)+f_(t,s)+p_(t,o)+m_(t,a)}class xc extends ui{constructor(t=new Re,i=new Re,s=new Re,o=new Re){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new Re){let s=i,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(jr(t,o.x,a.x,l.x,c.x),jr(t,o.y,a.y,l.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gd extends ui{constructor(t=new H,i=new H,s=new H,o=new H){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new H){let s=i,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(jr(t,o.x,a.x,l.x,c.x),jr(t,o.y,a.y,l.y,c.y),jr(t,o.z,a.z,l.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mc extends ui{constructor(t=new Re,i=new Re){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Re){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Re){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yd extends ui{constructor(t=new H,i=new H){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new H){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new H){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bc extends ui{constructor(t=new Re,i=new Re,s=new Re){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Re){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(Zr(t,o.x,a.x,l.x),Zr(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vc extends ui{constructor(t=new H,i=new H,s=new H){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new H){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(Zr(t,o.x,a.x,l.x),Zr(t,o.y,a.y,l.y),Zr(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ec extends ui{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Re){let s=i,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,h=o[l===0?l:l-1],u=o[l],d=o[l>o.length-2?o.length-1:l+1],f=o[l>o.length-3?o.length-1:l+2];return s.set(Tu(c,h.x,u.x,d.x,f.x),Tu(c,h.y,u.y,d.y,f.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new Re().fromArray(o))}return this}}var ya=Object.freeze({__proto__:null,ArcCurve:md,CatmullRomCurve3:Pa,CubicBezierCurve:xc,CubicBezierCurve3:gd,EllipseCurve:Ca,LineCurve:Mc,LineCurve3:yd,QuadraticBezierCurve:bc,QuadraticBezierCurve3:vc,SplineCurve:Ec});class _d extends ui{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[s](i,t))}return this}getPoint(t,i){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,c=this.curves[a],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,i)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],i=0;for(let s=0,o=this.curves.length;s<o;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));if(this.autoClose)i.push(i[0]);return i}getPoints(t=12){let i=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(s&&s.equals(d))continue;i.push(d),s=d}}if(this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0]))i.push(i[0]);return i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){let o=this.curves[i];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(new ya[o.type]().fromJSON(o))}return this}}class _a extends _d{constructor(t){super();if(this.type="Path",this.currentPoint=new Re,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){let s=new Mc(this.currentPoint.clone(),new Re(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,o){let a=new bc(this.currentPoint.clone(),new Re(t,i),new Re(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,i,s,o,a,l){let c=new xc(this.currentPoint.clone(),new Re(t,i),new Re(s,o),new Re(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){let i=[this.currentPoint.clone()].concat(t),s=new Ec(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,i+h,s,o,a,l),this}absarc(t,i,s,o,a,l){return this.absellipse(t,i,s,s,o,a,l),this}ellipse(t,i,s,o,a,l,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,i+d,s,o,a,l,c,h),this}absellipse(t,i,s,o,a,l,c,h){let u=new Ca(t,i,s,o,a,l,c,h);if(this.curves.length>0){let f=u.getPoint(0);if(!f.equals(this.currentPoint))this.lineTo(f.x,f.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fo extends Xt{constructor(t=[new Re(0,-0.5),new Re(0.5,0),new Re(0,0.5)],i=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:s,phiLength:o},i=Math.floor(i),o=gn(o,0,Math.PI*2);let a=[],l=[],c=[],h=[],u=[],d=1/i,f=new H,p=new Re,m=new H,x=new H,E=new H,v=0,M=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,M=t[_+1].y-t[_].y,m.x=M*1,m.y=-v,m.z=M*0,E.copy(m),m.normalize(),h.push(m.x,m.y,m.z);break;case t.length-1:h.push(E.x,E.y,E.z);break;default:v=t[_+1].x-t[_].x,M=t[_+1].y-t[_].y,m.x=M*1,m.y=-v,m.z=M*0,x.copy(m),m.x+=E.x,m.y+=E.y,m.z+=E.z,m.normalize(),h.push(m.x,m.y,m.z),E.copy(x)}for(let _=0;_<=i;_++){let A=s+_*d*o,S=Math.sin(A),L=Math.cos(A);for(let V=0;V<=t.length-1;V++){f.x=t[V].x*S,f.y=t[V].y,f.z=t[V].x*L,l.push(f.x,f.y,f.z),p.x=_/i,p.y=V/(t.length-1),c.push(p.x,p.y);let I=h[3*V+0]*S,R=h[3*V+1],q=h[3*V+0]*L;u.push(I,R,q)}}for(let _=0;_<i;_++)for(let A=0;A<t.length-1;A++){let S=A+_*t.length,L=S,V=S+t.length,I=S+t.length+1,R=S+1;a.push(L,V,R),a.push(I,R,V)}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2)),this.setAttribute("normal",new Dt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fo(t.points,t.segments,t.phiStart,t.phiLength)}}class ar extends fo{constructor(t=1,i=1,s=4,o=8){let a=new _a;a.absarc(0,-i/2,t,Math.PI*1.5,0),a.absarc(0,i/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:s,radialSegments:o}}static fromJSON(t){return new ar(t.radius,t.length,t.capSegments,t.radialSegments)}}class po extends Xt{constructor(t=1,i=32,s=0,o=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:o},i=Math.max(3,i);let a=[],l=[],c=[],h=[],u=new H,d=new Re;l.push(0,0,0),c.push(0,0,1),h.push(0.5,0.5);for(let f=0,p=3;f<=i;f++,p+=3){let m=s+f/i*o;u.x=t*Math.cos(m),u.y=t*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(l[p]/t+1)/2,d.y=(l[p+1]/t+1)/2,h.push(d.x,d.y)}for(let f=1;f<=i;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pn extends Xt{constructor(t=1,i=1,s=1,o=32,a=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};let u=this;o=Math.floor(o),a=Math.floor(a);let d=[],f=[],p=[],m=[],x=0,E=[],v=s/2,M=0;if(_(),l===!1){if(t>0)A(!0);if(i>0)A(!1)}this.setIndex(d),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(p,3)),this.setAttribute("uv",new Dt(m,2));function _(){let S=new H,L=new H,V=0,I=(i-t)/s;for(let R=0;R<=a;R++){let q=[],y=R/a,P=y*(i-t)+t;for(let N=0;N<=o;N++){let K=N/o,oe=K*h+c,he=Math.sin(oe),xe=Math.cos(oe);L.x=P*he,L.y=-y*s+v,L.z=P*xe,f.push(L.x,L.y,L.z),S.set(he,I,xe).normalize(),p.push(S.x,S.y,S.z),m.push(K,1-y),q.push(x++)}E.push(q)}for(let R=0;R<o;R++)for(let q=0;q<a;q++){let y=E[q][R],P=E[q+1][R],N=E[q+1][R+1],K=E[q][R+1];if(t>0||q!==0)d.push(y,P,K),V+=3;if(i>0||q!==a-1)d.push(P,N,K),V+=3}u.addGroup(M,V,0),M+=V}function A(S){let L=x,V=new Re,I=new H,R=0,q=S===!0?t:i,y=S===!0?1:-1;for(let N=1;N<=o;N++)f.push(0,v*y,0),p.push(0,y,0),m.push(0.5,0.5),x++;let P=x;for(let N=0;N<=o;N++){let oe=N/o*h+c,he=Math.cos(oe),xe=Math.sin(oe);I.x=q*xe,I.y=v*y,I.z=q*he,f.push(I.x,I.y,I.z),p.push(0,y,0),V.x=he*0.5+0.5,V.y=xe*0.5*y+0.5,m.push(V.x,V.y),x++}for(let N=0;N<o;N++){let K=L+N,oe=P+N;if(S===!0)d.push(oe,oe+1,K);else d.push(oe+1,oe,K);R+=3}u.addGroup(M,R,S===!0?1:2),M+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lr extends pn{constructor(t=1,i=1,s=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,i,s,o,a,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new lr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sc extends Xt{constructor(t=[],i=[],s=1,o=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:o};let a=[],l=[];if(c(o),u(s),d(),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(a.slice(),3)),this.setAttribute("uv",new Dt(l,2)),o===0)this.computeVertexNormals();else this.normalizeNormals();function c(_){let A=new H,S=new H,L=new H;for(let V=0;V<i.length;V+=3)m(i[V+0],A),m(i[V+1],S),m(i[V+2],L),h(A,S,L,_)}function h(_,A,S,L){let V=L+1,I=[];for(let R=0;R<=V;R++){I[R]=[];let q=_.clone().lerp(S,R/V),y=A.clone().lerp(S,R/V),P=V-R;for(let N=0;N<=P;N++)if(N===0&&R===V)I[R][N]=q;else I[R][N]=q.clone().lerp(y,N/P)}for(let R=0;R<V;R++)for(let q=0;q<2*(V-R)-1;q++){let y=Math.floor(q/2);if(q%2===0)p(I[R][y+1]),p(I[R+1][y]),p(I[R][y]);else p(I[R][y+1]),p(I[R+1][y+1]),p(I[R+1][y])}}function u(_){let A=new H;for(let S=0;S<a.length;S+=3)A.x=a[S+0],A.y=a[S+1],A.z=a[S+2],A.normalize().multiplyScalar(_),a[S+0]=A.x,a[S+1]=A.y,a[S+2]=A.z}function d(){let _=new H;for(let A=0;A<a.length;A+=3){_.x=a[A+0],_.y=a[A+1],_.z=a[A+2];let S=v(_)/2/Math.PI+0.5,L=M(_)/Math.PI+0.5;l.push(S,1-L)}x(),f()}function f(){for(let _=0;_<l.length;_+=6){let A=l[_+0],S=l[_+2],L=l[_+4],V=Math.max(A,S,L),I=Math.min(A,S,L);if(V>0.9&&I<0.1){if(A<0.2)l[_+0]+=1;if(S<0.2)l[_+2]+=1;if(L<0.2)l[_+4]+=1}}}function p(_){a.push(_.x,_.y,_.z)}function m(_,A){let S=_*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function x(){let _=new H,A=new H,S=new H,L=new H,V=new Re,I=new Re,R=new Re;for(let q=0,y=0;q<a.length;q+=9,y+=6){_.set(a[q+0],a[q+1],a[q+2]),A.set(a[q+3],a[q+4],a[q+5]),S.set(a[q+6],a[q+7],a[q+8]),V.set(l[y+0],l[y+1]),I.set(l[y+2],l[y+3]),R.set(l[y+4],l[y+5]),L.copy(_).add(A).add(S).divideScalar(3);let P=v(L);E(V,y+0,_,P),E(I,y+2,A,P),E(R,y+4,S,P)}}function E(_,A,S,L){if(L<0&&_.x===1)l[A]=_.x-1;if(S.x===0&&S.z===0)l[A]=L/2/Math.PI+0.5}function v(_){return Math.atan2(_.z,-_.x)}function M(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sc(t.vertices,t.indices,t.radius,t.details)}}class Ia extends _a{constructor(t){super(t);this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let i=[];for(let s=0,o=this.holes.length;s<o;s++)i[s]=this.holes[s].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,s=this.holes.length;i<s;i++){let o=this.holes[i];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(new _a().fromJSON(o))}return this}}var g_={triangulate:function(t,i,s=2){let o=i&&i.length,a=o?i[0]*s:t.length,l=xd(t,0,a,s,!0),c=[];if(!l||l.next===l.prev)return c;let h,u,d,f,p,m,x;if(o)l=b_(t,i,l,s);if(t.length>80*s){h=d=t[0],u=f=t[1];for(let E=s;E<a;E+=s){if(p=t[E],m=t[E+1],p<h)h=p;if(m<u)u=m;if(p>d)d=p;if(m>f)f=m}x=Math.max(d-h,f-u),x=x!==0?32767/x:0}return no(l,c,s,h,u,x,0),c}};function xd(t,i,s,o,a){let l,c;if(a===L_(t,i,s,o)>0)for(l=i;l<s;l+=o)c=wu(l,t[l],t[l+1],c);else for(l=s-o;l>=i;l-=o)c=wu(l,t[l],t[l+1],c);if(c&&La(c,c.next))so(c),c=c.next;return c}function Ms(t,i){if(!t)return t;if(!i)i=t;let s=t,o;do if(o=!1,!s.steiner&&(La(s,s.next)||nn(s.prev,s,s.next)===0)){if(so(s),s=i=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==i);return i}function no(t,i,s,o,a,l,c){if(!t)return;if(!c&&l)w_(t,o,a,l);let h=t,u,d;while(t.prev!==t.next){if(u=t.prev,d=t.next,l?__(t,o,a,l):y_(t)){i.push(u.i/s|0),i.push(t.i/s|0),i.push(d.i/s|0),so(t),t=d.next,h=d.next;continue}if(t=d,t===h){if(!c)no(Ms(t),i,s,o,a,l,1);else if(c===1)t=x_(Ms(t),i,s),no(t,i,s,o,a,l,2);else if(c===2)M_(t,i,s,o,a,l);break}}}function y_(t){let i=t.prev,s=t,o=t.next;if(nn(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,m=a>l?a>c?a:c:l>c?l:c,x=h>u?h>d?h:d:u>d?u:d,E=o.next;while(E!==i){if(E.x>=f&&E.x<=m&&E.y>=p&&E.y<=x&&Qs(a,h,l,u,c,d,E.x,E.y)&&nn(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function __(t,i,s,o){let a=t.prev,l=t,c=t.next;if(nn(a,l,c)>=0)return!1;let h=a.x,u=l.x,d=c.x,f=a.y,p=l.y,m=c.y,x=h<u?h<d?h:d:u<d?u:d,E=f<p?f<m?f:m:p<m?p:m,v=h>u?h>d?h:d:u>d?u:d,M=f>p?f>m?f:m:p>m?p:m,_=jl(x,E,i,s,o),A=jl(v,M,i,s,o),{prevZ:S,nextZ:L}=t;while(S&&S.z>=_&&L&&L.z<=A){if(S.x>=x&&S.x<=v&&S.y>=E&&S.y<=M&&S!==a&&S!==c&&Qs(h,f,u,p,d,m,S.x,S.y)&&nn(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,L.x>=x&&L.x<=v&&L.y>=E&&L.y<=M&&L!==a&&L!==c&&Qs(h,f,u,p,d,m,L.x,L.y)&&nn(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(S&&S.z>=_){if(S.x>=x&&S.x<=v&&S.y>=E&&S.y<=M&&S!==a&&S!==c&&Qs(h,f,u,p,d,m,S.x,S.y)&&nn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(L&&L.z<=A){if(L.x>=x&&L.x<=v&&L.y>=E&&L.y<=M&&L!==a&&L!==c&&Qs(h,f,u,p,d,m,L.x,L.y)&&nn(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function x_(t,i,s){let o=t;do{let a=o.prev,l=o.next.next;if(!La(a,l)&&Md(a,o,o.next,l)&&io(a,l)&&io(l,a))i.push(a.i/s|0),i.push(o.i/s|0),i.push(l.i/s|0),so(o),so(o.next),o=t=l;o=o.next}while(o!==t);return Ms(o)}function M_(t,i,s,o,a,l){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&C_(c,h)){let u=bd(c,h);c=Ms(c,c.next),u=Ms(u,u.next),no(c,i,s,o,a,l,0),no(u,i,s,o,a,l,0);return}h=h.next}c=c.next}while(c!==t)}function b_(t,i,s,o){let a=[],l,c,h,u,d;for(l=0,c=i.length;l<c;l++){if(h=i[l]*o,u=l<c-1?i[l+1]*o:t.length,d=xd(t,h,u,o,!1),d===d.next)d.steiner=!0;a.push(R_(d))}a.sort(v_);for(l=0;l<a.length;l++)s=E_(a[l],s);return s}function v_(t,i){return t.x-i.x}function E_(t,i){let s=S_(t,i);if(!s)return i;let o=bd(s,t);return Ms(o,o.next),Ms(s,s.next)}function S_(t,i){let s=i,o=-1/0,a,{x:l,y:c}=t;do{if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let m=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(m<=l&&m>o){if(o=m,a=s.x<s.next.x?s:s.next,m===l)return a}}s=s.next}while(s!==i);if(!a)return null;let h=a,u=a.x,d=a.y,f=1/0,p;s=a;do{if(l>=s.x&&s.x>=u&&l!==s.x&&Qs(c<d?l:o,c,u,d,c<d?o:l,c,s.x,s.y)){if(p=Math.abs(c-s.y)/(l-s.x),io(s,t)&&(p<f||p===f&&(s.x>a.x||s.x===a.x&&T_(a,s))))a=s,f=p}s=s.next}while(s!==h);return a}function T_(t,i){return nn(t.prev,t,i.prev)<0&&nn(i.next,t,t.next)<0}function w_(t,i,s,o){let a=t;do{if(a.z===0)a.z=jl(a.x,a.y,i,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,A_(a)}function A_(t){let i,s,o,a,l,c,h,u,d=1;do{s=t,t=null,l=null,c=0;while(s){c++,o=s,h=0;for(i=0;i<d;i++)if(h++,o=o.nextZ,!o)break;u=d;while(h>0||u>0&&o){if(h!==0&&(u===0||!o||s.z<=o.z))a=s,s=s.nextZ,h--;else a=o,o=o.nextZ,u--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,d*=2}while(c>1);return t}function jl(t,i,s,o,a){return t=(t-s)*a|0,i=(i-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t|i<<1}function R_(t){let i=t,s=t;do{if(i.x<s.x||i.x===s.x&&i.y<s.y)s=i;i=i.next}while(i!==t);return s}function Qs(t,i,s,o,a,l,c,h){return(a-c)*(i-h)>=(t-c)*(l-h)&&(t-c)*(o-h)>=(s-c)*(i-h)&&(s-c)*(l-h)>=(a-c)*(o-h)}function C_(t,i){return t.next.i!==i.i&&t.prev.i!==i.i&&!P_(t,i)&&(io(t,i)&&io(i,t)&&I_(t,i)&&(nn(t.prev,t,i.prev)||nn(t,i.prev,i))||La(t,i)&&nn(t.prev,t,t.next)>0&&nn(i.prev,i,i.next)>0)}function nn(t,i,s){return(i.y-t.y)*(s.x-i.x)-(i.x-t.x)*(s.y-i.y)}function La(t,i){return t.x===i.x&&t.y===i.y}function Md(t,i,s,o){let a=da(nn(t,i,s)),l=da(nn(t,i,o)),c=da(nn(s,o,t)),h=da(nn(s,o,i));if(a!==l&&c!==h)return!0;if(a===0&&ua(t,s,i))return!0;if(l===0&&ua(t,o,i))return!0;if(c===0&&ua(s,t,o))return!0;if(h===0&&ua(s,i,o))return!0;return!1}function ua(t,i,s){return i.x<=Math.max(t.x,s.x)&&i.x>=Math.min(t.x,s.x)&&i.y<=Math.max(t.y,s.y)&&i.y>=Math.min(t.y,s.y)}function da(t){return t>0?1:t<0?-1:0}function P_(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&Md(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1}function io(t,i){return nn(t.prev,t,t.next)<0?nn(t,i,t.next)>=0&&nn(t,t.prev,i)>=0:nn(t,i,t.prev)<0||nn(t,t.next,i)<0}function I_(t,i){let s=t,o=!1,a=(t.x+i.x)/2,l=(t.y+i.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function bd(t,i){let s=new Ql(t.i,t.x,t.y),o=new Ql(i.i,i.x,i.y),a=t.next,l=i.prev;return t.next=i,i.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function wu(t,i,s,o){let a=new Ql(t,i,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function so(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Ql(t,i,s){this.i=t,this.x=i,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function L_(t,i,s,o){let a=0;for(let l=i,c=s-o;l<s;l+=o)a+=(t[c]-t[l])*(t[l+1]+t[c+1]),c=l;return a}class Qr{static area(t){let i=t.length,s=0;for(let o=i-1,a=0;a<i;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return Qr.area(t)<0}static triangulateShape(t,i){let s=[],o=[],a=[];Au(t),Ru(s,t);let l=t.length;i.forEach(Au);for(let h=0;h<i.length;h++)o.push(l),l+=i[h].length,Ru(s,i[h]);let c=g_.triangulate(s,o);for(let h=0;h<c.length;h+=3)a.push(c.slice(h,h+3));return a}}function Au(t){let i=t.length;if(i>2&&t[i-1].equals(t[0]))t.pop()}function Ru(t,i){for(let s=0;s<i.length;s++)t.push(i[s].x),t.push(i[s].y)}class Da extends Xt{constructor(t=new Ia([new Re(0.5,0.5),new Re(-0.5,0.5),new Re(-0.5,-0.5),new Re(0.5,-0.5)]),i={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];l(u)}this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.computeVertexNormals();function l(c){let h=[],u=i.curveSegments!==void 0?i.curveSegments:12,d=i.steps!==void 0?i.steps:1,f=i.depth!==void 0?i.depth:1,p=i.bevelEnabled!==void 0?i.bevelEnabled:!0,m=i.bevelThickness!==void 0?i.bevelThickness:0.2,x=i.bevelSize!==void 0?i.bevelSize:m-0.1,E=i.bevelOffset!==void 0?i.bevelOffset:0,v=i.bevelSegments!==void 0?i.bevelSegments:3,M=i.extrudePath,_=i.UVGenerator!==void 0?i.UVGenerator:D_,A,S=!1,L,V,I,R;if(M)A=M.getSpacedPoints(d),S=!0,p=!1,L=M.computeFrenetFrames(d,!1),V=new H,I=new H,R=new H;if(!p)v=0,m=0,x=0,E=0;let q=c.extractPoints(u),{shape:y,holes:P}=q;if(!Qr.isClockWise(y)){y=y.reverse();for(let Ee=0,Ne=P.length;Ee<Ne;Ee++){let z=P[Ee];if(Qr.isClockWise(z))P[Ee]=z.reverse()}}let K=Qr.triangulateShape(y,P),oe=y;for(let Ee=0,Ne=P.length;Ee<Ne;Ee++){let z=P[Ee];y=y.concat(z)}function he(Ee,Ne,z){if(!Ne)console.error("THREE.ExtrudeGeometry: vec does not exist");return Ee.clone().addScaledVector(Ne,z)}let xe=y.length,ue=K.length;function Se(Ee,Ne,z){let Ve,Ae,tt,Le=Ee.x-Ne.x,bt=Ee.y-Ne.y,Ke=z.x-Ee.x,B=z.y-Ee.y,C=Le*Le+bt*bt,T=Le*B-bt*Ke;if(Math.abs(T)>Number.EPSILON){let O=Math.sqrt(C),J=Math.sqrt(Ke*Ke+B*B),Y=Ne.x-bt/O,ne=Ne.y+Le/O,be=z.x-B/J,me=z.y+Ke/J,Te=((be-Y)*B-(me-ne)*Ke)/(Le*B-bt*Ke);Ve=Y+Le*Te-Ee.x,Ae=ne+bt*Te-Ee.y;let rt=Ve*Ve+Ae*Ae;if(rt<=2)return new Re(Ve,Ae);else tt=Math.sqrt(rt/2)}else{let O=!1;if(Le>Number.EPSILON){if(Ke>Number.EPSILON)O=!0}else if(Le<-Number.EPSILON){if(Ke<-Number.EPSILON)O=!0}else if(Math.sign(bt)===Math.sign(B))O=!0;if(O)Ve=-bt,Ae=Le,tt=Math.sqrt(C);else Ve=Le,Ae=bt,tt=Math.sqrt(C/2)}return new Re(Ve/tt,Ae/tt)}let fe=[];for(let Ee=0,Ne=oe.length,z=Ne-1,Ve=Ee+1;Ee<Ne;Ee++,z++,Ve++){if(z===Ne)z=0;if(Ve===Ne)Ve=0;fe[Ee]=Se(oe[Ee],oe[z],oe[Ve])}let Ge=[],we,_t=fe.concat();for(let Ee=0,Ne=P.length;Ee<Ne;Ee++){let z=P[Ee];we=[];for(let Ve=0,Ae=z.length,tt=Ae-1,Le=Ve+1;Ve<Ae;Ve++,tt++,Le++){if(tt===Ae)tt=0;if(Le===Ae)Le=0;we[Ve]=Se(z[Ve],z[tt],z[Le])}Ge.push(we),_t=_t.concat(we)}for(let Ee=0;Ee<v;Ee++){let Ne=Ee/v,z=m*Math.cos(Ne*Math.PI/2),Ve=x*Math.sin(Ne*Math.PI/2)+E;for(let Ae=0,tt=oe.length;Ae<tt;Ae++){let Le=he(oe[Ae],fe[Ae],Ve);it(Le.x,Le.y,-z)}for(let Ae=0,tt=P.length;Ae<tt;Ae++){let Le=P[Ae];we=Ge[Ae];for(let bt=0,Ke=Le.length;bt<Ke;bt++){let B=he(Le[bt],we[bt],Ve);it(B.x,B.y,-z)}}}let Mt=x+E;for(let Ee=0;Ee<xe;Ee++){let Ne=p?he(y[Ee],_t[Ee],Mt):y[Ee];if(!S)it(Ne.x,Ne.y,0);else I.copy(L.normals[0]).multiplyScalar(Ne.x),V.copy(L.binormals[0]).multiplyScalar(Ne.y),R.copy(A[0]).add(I).add(V),it(R.x,R.y,R.z)}for(let Ee=1;Ee<=d;Ee++)for(let Ne=0;Ne<xe;Ne++){let z=p?he(y[Ne],_t[Ne],Mt):y[Ne];if(!S)it(z.x,z.y,f/d*Ee);else I.copy(L.normals[Ee]).multiplyScalar(z.x),V.copy(L.binormals[Ee]).multiplyScalar(z.y),R.copy(A[Ee]).add(I).add(V),it(R.x,R.y,R.z)}for(let Ee=v-1;Ee>=0;Ee--){let Ne=Ee/v,z=m*Math.cos(Ne*Math.PI/2),Ve=x*Math.sin(Ne*Math.PI/2)+E;for(let Ae=0,tt=oe.length;Ae<tt;Ae++){let Le=he(oe[Ae],fe[Ae],Ve);it(Le.x,Le.y,f+z)}for(let Ae=0,tt=P.length;Ae<tt;Ae++){let Le=P[Ae];we=Ge[Ae];for(let bt=0,Ke=Le.length;bt<Ke;bt++){let B=he(Le[bt],we[bt],Ve);if(!S)it(B.x,B.y,f+z);else it(B.x,B.y+A[d-1].y,A[d-1].x+z)}}}Me(),pe();function Me(){let Ee=o.length/3;if(p){let Ne=0,z=xe*Ne;for(let Ve=0;Ve<ue;Ve++){let Ae=K[Ve];ze(Ae[2]+z,Ae[1]+z,Ae[0]+z)}Ne=d+v*2,z=xe*Ne;for(let Ve=0;Ve<ue;Ve++){let Ae=K[Ve];ze(Ae[0]+z,Ae[1]+z,Ae[2]+z)}}else{for(let Ne=0;Ne<ue;Ne++){let z=K[Ne];ze(z[2],z[1],z[0])}for(let Ne=0;Ne<ue;Ne++){let z=K[Ne];ze(z[0]+xe*d,z[1]+xe*d,z[2]+xe*d)}}s.addGroup(Ee,o.length/3-Ee,0)}function pe(){let Ee=o.length/3,Ne=0;je(oe,Ne),Ne+=oe.length;for(let z=0,Ve=P.length;z<Ve;z++){let Ae=P[z];je(Ae,Ne),Ne+=Ae.length}s.addGroup(Ee,o.length/3-Ee,1)}function je(Ee,Ne){let z=Ee.length;while(--z>=0){let Ve=z,Ae=z-1;if(Ae<0)Ae=Ee.length-1;for(let tt=0,Le=d+v*2;tt<Le;tt++){let bt=xe*tt,Ke=xe*(tt+1),B=Ne+Ve+bt,C=Ne+Ae+bt,T=Ne+Ae+Ke,O=Ne+Ve+Ke;yt(B,C,T,O)}}}function it(Ee,Ne,z){h.push(Ee),h.push(Ne),h.push(z)}function ze(Ee,Ne,z){At(Ee),At(Ne),At(z);let Ve=o.length/3,Ae=_.generateTopUV(s,o,Ve-3,Ve-2,Ve-1);pt(Ae[0]),pt(Ae[1]),pt(Ae[2])}function yt(Ee,Ne,z,Ve){At(Ee),At(Ne),At(Ve),At(Ne),At(z),At(Ve);let Ae=o.length/3,tt=_.generateSideWallUV(s,o,Ae-6,Ae-3,Ae-2,Ae-1);pt(tt[0]),pt(tt[1]),pt(tt[3]),pt(tt[1]),pt(tt[2]),pt(tt[3])}function At(Ee){o.push(h[Ee*3+0]),o.push(h[Ee*3+1]),o.push(h[Ee*3+2])}function pt(Ee){a.push(Ee.x),a.push(Ee.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,s=this.parameters.options;return F_(i,s,t)}static fromJSON(t,i){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let c=i[t.shapes[a]];s.push(c)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new ya[o.type]().fromJSON(o);return new Da(s,t.options)}}var D_={generateTopUV:function(t,i,s,o,a){let l=i[s*3],c=i[s*3+1],h=i[o*3],u=i[o*3+1],d=i[a*3],f=i[a*3+1];return[new Re(l,c),new Re(h,u),new Re(d,f)]},generateSideWallUV:function(t,i,s,o,a,l){let c=i[s*3],h=i[s*3+1],u=i[s*3+2],d=i[o*3],f=i[o*3+1],p=i[o*3+2],m=i[a*3],x=i[a*3+1],E=i[a*3+2],v=i[l*3],M=i[l*3+1],_=i[l*3+2];if(Math.abs(h-f)<Math.abs(c-d))return[new Re(c,1-u),new Re(d,1-p),new Re(m,1-E),new Re(v,1-_)];else return[new Re(h,1-u),new Re(f,1-p),new Re(x,1-E),new Re(M,1-_)]}};function F_(t,i,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},i),i.extrudePath!==void 0)s.options.extrudePath=i.extrudePath.toJSON();return s}class Fa extends Sc{constructor(t=1,i=0){let s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,a,t,i);this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Fa(t.radius,t.detail)}}class ts extends Xt{constructor(t=1,i=32,s=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));let h=Math.min(l+c,Math.PI),u=0,d=[],f=new H,p=new H,m=[],x=[],E=[],v=[];for(let M=0;M<=s;M++){let _=[],A=M/s,S=0;if(M===0&&l===0)S=0.5/i;else if(M===s&&h===Math.PI)S=-0.5/i;for(let L=0;L<=i;L++){let V=L/i;f.x=-t*Math.cos(o+V*a)*Math.sin(l+A*c),f.y=t*Math.cos(l+A*c),f.z=t*Math.sin(o+V*a)*Math.sin(l+A*c),x.push(f.x,f.y,f.z),p.copy(f).normalize(),E.push(p.x,p.y,p.z),v.push(V+S,1-A),_.push(u++)}d.push(_)}for(let M=0;M<s;M++)for(let _=0;_<i;_++){let A=d[M][_+1],S=d[M][_],L=d[M+1][_],V=d[M+1][_+1];if(M!==0||l>0)m.push(A,S,V);if(M!==s-1||h<Math.PI)m.push(S,L,V)}this.setIndex(m),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(E,3)),this.setAttribute("uv",new Dt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ei extends Xt{constructor(t=1,i=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=new H,f=new H,p=new H;for(let m=0;m<=s;m++)for(let x=0;x<=o;x++){let E=x/o*a,v=m/s*Math.PI*2;f.x=(t+i*Math.cos(v))*Math.cos(E),f.y=(t+i*Math.cos(v))*Math.sin(E),f.z=i*Math.sin(v),c.push(f.x,f.y,f.z),d.x=t*Math.cos(E),d.y=t*Math.sin(E),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/o),u.push(m/s)}for(let m=1;m<=s;m++)for(let x=1;x<=o;x++){let E=(o+1)*m+x-1,v=(o+1)*(m-1)+x-1,M=(o+1)*(m-1)+x,_=(o+1)*m+x;l.push(E,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Oa extends Xt{constructor(t=new vc(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),i=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(i,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new H,h=new H,u=new Re,d=new H,f=[],p=[],m=[],x=[];E(),this.setIndex(x),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(p,3)),this.setAttribute("uv",new Dt(m,2));function E(){for(let A=0;A<i;A++)v(A);v(a===!1?i:0),_(),M()}function v(A){d=t.getPointAt(A/i,d);let S=l.normals[A],L=l.binormals[A];for(let V=0;V<=o;V++){let I=V/o*Math.PI*2,R=Math.sin(I),q=-Math.cos(I);h.x=q*S.x+R*L.x,h.y=q*S.y+R*L.y,h.z=q*S.z+R*L.z,h.normalize(),p.push(h.x,h.y,h.z),c.x=d.x+s*h.x,c.y=d.y+s*h.y,c.z=d.z+s*h.z,f.push(c.x,c.y,c.z)}}function M(){for(let A=1;A<=i;A++)for(let S=1;S<=o;S++){let L=(o+1)*(A-1)+(S-1),V=(o+1)*A+(S-1),I=(o+1)*A+S,R=(o+1)*(A-1)+S;x.push(L,V,R),x.push(V,I,R)}}function _(){for(let A=0;A<=i;A++)for(let S=0;S<=o;S++)u.x=A/i,u.y=S/o,m.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Oa(new ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ye extends Vn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hn extends ye{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+0.4*i)/(1-0.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function fa(t,i,s){if(!t||!s&&t.constructor===i)return t;if(typeof i.BYTES_PER_ELEMENT==="number")return new i(t);return Array.prototype.slice.call(t)}function O_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function N_(t){function i(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(i),o}function Cu(t,i,s){let o=t.length,a=new t.constructor(o);for(let l=0,c=0;c!==o;++l){let h=s[l]*i;for(let u=0;u!==i;++u)a[c++]=t[h+u]}return a}function vd(t,i,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let c=l[o];if(c===void 0)return;if(Array.isArray(c))do{if(c=l[o],c!==void 0)i.push(l.time),s.push.apply(s,c);l=t[a++]}while(l!==void 0);else if(c.toArray!==void 0)do{if(c=l[o],c!==void 0)i.push(l.time),c.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(c=l[o],c!==void 0)i.push(l.time),s.push(c);l=t[a++]}while(l!==void 0)}class vs{constructor(t,i,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new i.constructor(s),this.sampleValues=i,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,s=this._cachedIndex,o=i[s],a=i[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let c=s+2;;){if(o===void 0){if(t<a)break i;return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(a=o,o=i[++s],t<o)break e}l=i.length;break t}if(!(t>=a)){let c=i[1];if(t<c)s=2,a=c;for(let h=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(o=a,a=i[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let c=s+l>>>1;if(t<i[c])l=c;else s=c+1}if(o=i[s],a=i[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)i[l]=s[a+l];return i}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Ed extends vs{constructor(t,i,s,o){super(t,i,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,i,s){let o=this.parameterPositions,a=t-2,l=t+1,c=o[a],h=o[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,c=2*i-s;break;case 2402:a=o.length-2,c=i+o[a]-o[a+1];break;default:a=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*s-i;break;case 2402:l=1,h=s+o[1]-o[0];break;default:l=t-1,h=i}let u=(s-i)*0.5,d=this.valueSize;this._weightPrev=u/(i-c),this._weightNext=u/(h-s),this._offsetPrev=a*d,this._offsetNext=l*d}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,x=(s-i)/(o-i),E=x*x,v=E*x,M=-p*v+2*p*E-p*x,_=(1+p)*v+(-1.5-2*p)*E+(-0.5+p)*x+1,A=(-1-m)*v+(1.5+m)*E+0.5*x,S=m*v-m*E;for(let L=0;L!==c;++L)a[L]=M*l[d+L]+_*l[u+L]+A*l[h+L]+S*l[f+L];return a}}class Sd extends vs{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(s-i)/(o-i),f=1-d;for(let p=0;p!==c;++p)a[p]=l[u+p]*f+l[h+p]*d;return a}}class Td extends vs{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class di{constructor(t,i,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fa(i,this.TimeBufferType),this.values=fa(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,s;if(i.toJSON!==this.toJSON)s=i.toJSON(t);else{s={name:t.name,times:fa(t.times,Array),values:fa(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Td(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ed(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let i;switch(t){case 2300:i=this.InterpolantFactoryMethodDiscrete;break;case 2301:i=this.InterpolantFactoryMethodLinear;break;case 2302:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]+=t}return this}scale(t){if(t!==1){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]*=t}return this}trim(t,i){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>i)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let c=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let t=!0,i=this.getValueSize();if(i-Math.floor(i)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==a;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(o!==void 0){if(O_(o))for(let c=0,h=o.length;c!==h;++c){let u=o[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let c=1;c<a;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!o){let f=c*s,p=f-s,m=f+s;for(let x=0;x!==s;++x){let E=i[f+x];if(E!==i[p+x]||E!==i[m+x]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let f=c*s,p=l*s;for(let m=0;m!==s;++m)i[p+m]=i[f+m]}++l}}if(a>0){t[l]=t[a];for(let c=a*s,h=l*s,u=0;u!==s;++u)i[h+u]=i[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=i.slice(0,l*s);else this.times=t,this.values=i;return this}clone(){let t=this.times.slice(),i=this.values.slice(),o=new this.constructor(this.name,t,i);return o.createInterpolant=this.createInterpolant,o}}di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=2301;class Es extends di{constructor(t,i,s){super(t,i,s)}}Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=2300;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;class Tc extends di{}Tc.prototype.ValueTypeName="color";class Qi extends di{}Qi.prototype.ValueTypeName="number";class wd extends vs{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(s-i)/(o-i),u=t*c;for(let d=u+c;u!==d;u+=4)Dn.slerpFlat(a,0,l,u-c,l,u,h);return a}}class ns extends di{InterpolantFactoryMethodLinear(t){return new wd(this.times,this.values,this.getValueSize(),t)}}ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;class Ss extends di{constructor(t,i,s){super(t,i,s)}}Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=2300;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class es extends di{}es.prototype.ValueTypeName="vector";class wc{constructor(t="",i=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=i,this.blendMode=o,this.uuid=Zn(),this.duration<0)this.resetDuration()}static parse(t){let i=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,c=s.length;l!==c;++l)i.push(H_(s[l]).scale(o));let a=new this(t.name,t.duration,i,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let i=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:i,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)i.push(di.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,i,s,o){let a=i.length,l=[];for(let c=0;c<a;c++){let h=[],u=[];h.push((c+a-1)%a,c,(c+1)%a),u.push(0,1,0);let d=N_(h);if(h=Cu(h,1,d),u=Cu(u,1,d),!o&&h[0]===0)h.push(a),u.push(u[0]);l.push(new Qi(".morphTargetInfluences["+i[c].name+"]",h,u).scale(1/s))}return new this(t,-1,l)}static findByName(t,i){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===i)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,i,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.name.match(a);if(d&&d.length>1){let f=d[1],p=o[f];if(!p)o[f]=p=[];p.push(u)}}let l=[];for(let c in o)l.push(this.CreateFromMorphTargetSequence(c,o[c],i,s));return l}static parseAnimation(t,i){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(f,p,m,x,E){if(m.length!==0){let v=[],M=[];if(vd(m,v,M,x),v.length!==0)E.push(new f(p,v,M))}},o=[],a=t.name||"default",l=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let f=0;f<u.length;f++){let p=u[f].keys;if(!p||p.length===0)continue;if(p[0].morphTargets){let m={},x;for(x=0;x<p.length;x++)if(p[x].morphTargets)for(let E=0;E<p[x].morphTargets.length;E++)m[p[x].morphTargets[E]]=-1;for(let E in m){let v=[],M=[];for(let _=0;_!==p[x].morphTargets.length;++_){let A=p[x];v.push(A.time),M.push(A.morphTarget===E?1:0)}o.push(new Qi(".morphTargetInfluence["+E+"]",v,M))}h=m.length*l}else{let m=".bones["+i[f].name+"]";s(es,m+".position",p,"pos",o),s(ns,m+".quaternion",p,"rot",o),s(es,m+".scale",p,"scl",o)}}if(o.length===0)return null;return new this(a,h,o,c)}resetDuration(){let t=this.tracks,i=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];i=Math.max(i,a.times[a.times.length-1])}return this.duration=i,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let i=0;i<this.tracks.length;i++)t=t&&this.tracks[i].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function U_(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return Tc;case"quaternion":return ns;case"bool":case"boolean":return Es;case"string":return Ss}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function H_(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let i=U_(t.type);if(t.times===void 0){let s=[],o=[];vd(t.keys,s,o,"value"),t.times=s,t.values=o}if(i.parse!==void 0)return i.parse(t);else return new i(t.name,t.times,t.values,t.interpolation)}var Zi={enabled:!1,files:{},add:function(t,i){if(this.enabled===!1)return;this.files[t]=i},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Ad{constructor(t,i,s){let o=this,a=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(d){if(c++,a===!1){if(o.onStart!==void 0)o.onStart(d,l,c)}a=!0},this.itemEnd=function(d){if(l++,o.onProgress!==void 0)o.onProgress(d,l,c);if(l===c){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(d){if(o.onError!==void 0)o.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,f){return u.push(d,f),this},this.removeHandler=function(d){let f=u.indexOf(d);if(f!==-1)u.splice(f,2);return this},this.getHandler=function(d){for(let f=0,p=u.length;f<p;f+=2){let m=u[f],x=u[f+1];if(m.global)m.lastIndex=0;if(m.test(d))return x}return null}}}var B_=new Ad;class is{constructor(t){this.manager=t!==void 0?t:B_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let s=this;return new Promise(function(o,a){s.load(t,o,i,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={};class Rd extends Error{constructor(t,i){super(t);this.response=i}}class Na extends is{constructor(t){super(t)}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=Zi.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(i)i(a);this.manager.itemEnd(t)},0),a;if(Ii[t]!==void 0){Ii[t].push({onLoad:i,onProgress:s,onError:o});return}Ii[t]=[],Ii[t].push({onLoad:i,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=Ii[t],f=u.body.getReader(),p=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),m=p?parseInt(p):0,x=m!==0,E=0,v=new ReadableStream({start(M){_();function _(){f.read().then(({done:A,value:S})=>{if(A)M.close();else{E+=S.byteLength;let L=new ProgressEvent("progress",{lengthComputable:x,loaded:E,total:m});for(let V=0,I=d.length;V<I;V++){let R=d[V];if(R.onProgress)R.onProgress(L)}M.enqueue(S),_()}},(A)=>{M.error(A)})}}});return new Response(v)}else throw new Rd(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((d)=>new DOMParser().parseFromString(d,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let f=/charset="?([^;"\s]*)"?/i.exec(c),p=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(p);return u.arrayBuffer().then((x)=>m.decode(x))}}}).then((u)=>{Zi.add(t,u);let d=Ii[t];delete Ii[t];for(let f=0,p=d.length;f<p;f++){let m=d[f];if(m.onLoad)m.onLoad(u)}}).catch((u)=>{let d=Ii[t];if(d===void 0)throw this.manager.itemError(t),u;delete Ii[t];for(let f=0,p=d.length;f<p;f++){let m=d[f];if(m.onError)m.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Cd extends is{constructor(t){super(t)}load(t,i,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=Zi.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l;let c=eo("img");function h(){if(d(),Zi.add(t,this),i)i(this);a.manager.itemEnd(t)}function u(f){if(d(),o)o(f);a.manager.itemError(t),a.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),c.src=t,c}}class Ac extends is{constructor(t){super(t)}load(t,i,s,o){let a=new dn,l=new Cd(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){if(a.image=c,a.needsUpdate=!0,i!==void 0)i(a)},s,o),a}}class mo extends Wt{constructor(t,i=1){super();this.isLight=!0,this.type="Light",this.color=new De(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let i=super.toJSON(t);if(i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0)i.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)i.object.distance=this.distance;if(this.angle!==void 0)i.object.angle=this.angle;if(this.decay!==void 0)i.object.decay=this.decay;if(this.penumbra!==void 0)i.object.penumbra=this.penumbra;if(this.shadow!==void 0)i.object.shadow=this.shadow.toJSON();if(this.target!==void 0)i.object.target=this.target.uuid;return i}}class Rc extends mo{constructor(t,i,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}var Kl=new wt,Pu=new H,Iu=new H;class Ua{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let i=this.camera,s=this.matrix;Pu.setFromMatrixPosition(t.matrixWorld),i.position.copy(Pu),Iu.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Iu),i.updateMatrixWorld(),Kl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(Kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Pd extends Ua{constructor(){super(new yn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let i=this.camera,s=tr*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||i.far;if(s!==i.fov||o!==i.aspect||a!==i.far)i.fov=s,i.aspect=o,i.far=a,i.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Cc extends mo{constructor(t,i,s=0,o=Math.PI/3,a=0,l=2){super(t,i);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new Pd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var Lu=new wt,Xr=new H,$l=new H;class Id extends Ua{constructor(){super(new yn(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,i=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();Xr.setFromMatrixPosition(t.matrixWorld),s.position.copy(Xr),$l.copy(s.position),$l.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt($l),s.updateMatrixWorld(),o.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Lu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu)}}class Ts extends mo{constructor(t,i,s=0,o=2){super(t,i);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new Id}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ld extends Ua{constructor(){super(new ao(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class cr extends mo{constructor(t,i){super(t,i);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Ld}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ws{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let i="";for(let s=0,o=t.length;s<o;s++)i+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(i))}catch(s){return i}}static extractUrlBase(t){let i=t.lastIndexOf("/");if(i===-1)return"./";return t.slice(0,i+1)}static resolveURL(t,i){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(i)&&/^\//.test(t))i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return i+t}}class Pc extends is{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=Zi.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((u)=>{if(i)i(u);a.manager.itemEnd(t)}).catch((u)=>{if(o)o(u)});return}return setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(u){if(Zi.add(t,u),i)i(u);return a.manager.itemEnd(t),u}).catch(function(u){if(o)o(u);Zi.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});Zi.add(t,h),a.manager.itemStart(t)}}var Ic="\\[\\]\\.:\\/",z_=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",G_="[^"+Ic.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",Lc),W_=/(WCOD+)?/.source.replace("WCOD",G_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),X_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Y_=new RegExp("^"+k_+W_+V_+X_+"$"),q_=["material","materials","bones","map"];class Dd{constructor(t,i,s){let o=s||Kt.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,o)}getValue(t,i){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,i)}setValue(t,i){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].unbind()}}class Kt{constructor(t,i,s){this.path=i,this.parsedPath=s||Kt.parseTrackName(i),this.node=Kt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,s){if(!(t&&t.isAnimationObjectGroup))return new Kt(t,i,s);else return new Kt.Composite(t,i,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z_,"")}static parseTrackName(t){let i=Y_.exec(t);if(i===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(q_.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(i);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===i||c.uuid===i)return c;let h=s(c.children);if(h)return h}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[i++]=s[o]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=i;if(!t)t=Kt.findNode(this.rootNode,i.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=i.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[o];if(l===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Kt.Composite=Dd;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L1=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function Dc(t,i){if(i===Wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(i===ro||i===va){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(i===ro)for(let c=1;c<=o;c++)a.push(s.getX(0)),a.push(s.getX(c)),a.push(s.getX(c+1));else for(let c=0;c<o;c++)if(c%2===0)a.push(s.getX(c)),a.push(s.getX(c+1)),a.push(s.getX(c+2));else a.push(s.getX(c+2)),a.push(s.getX(c+1)),a.push(s.getX(c));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",i),t}class Bc extends is{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new Gd(i)}),this.register(function(i){return new kd(i)}),this.register(function(i){return new Zd(i)}),this.register(function(i){return new jd(i)}),this.register(function(i){return new Qd(i)}),this.register(function(i){return new Vd(i)}),this.register(function(i){return new Xd(i)}),this.register(function(i){return new Yd(i)}),this.register(function(i){return new qd(i)}),this.register(function(i){return new zd(i)}),this.register(function(i){return new Kd(i)}),this.register(function(i){return new Wd(i)}),this.register(function(i){return new Jd(i)}),this.register(function(i){return new $d(i)}),this.register(function(i){return new Hd(i)}),this.register(function(i){return new ef(i)}),this.register(function(i){return new tf(i)})}load(t,i,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let u=ws.extractUrlBase(t);l=ws.resolveURL(u,this.path)}else l=ws.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(o)o(u);else console.error(u);a.manager.itemError(t),a.manager.itemEnd(t)},h=new Na(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{a.parse(u,l,function(d){i(d),a.manager.itemEnd(t)},c)}catch(d){c(d)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,i,s,o){let a,l={},c={},h=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===nf){try{l[Ft.KHR_BINARY_GLTF]=new sf(t)}catch(f){if(o)o(f);return}a=JSON.parse(l[Ft.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new cf(a,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let f=this.pluginCallbacks[d](u);if(!f.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[f.name]=f,l[f.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){let f=a.extensionsUsed[d],p=a.extensionsRequired||[];switch(f){case Ft.KHR_MATERIALS_UNLIT:l[f]=new Bd;break;case Ft.KHR_DRACO_MESH_COMPRESSION:l[f]=new rf(a,this.dracoLoader);break;case Ft.KHR_TEXTURE_TRANSFORM:l[f]=new of;break;case Ft.KHR_MESH_QUANTIZATION:l[f]=new af;break;default:if(p.indexOf(f)>=0&&c[f]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}u.setExtensions(l),u.setPlugins(c),u.parse(s,o)}parseAsync(t,i){let s=this;return new Promise(function(o,a){s.parse(t,i,o,a)})}}function $_(){let t={};return{get:function(i){return t[i]},add:function(i,s){t[i]=s},remove:function(i){delete t[i]},removeAll:function(){t={}}}}var Ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Hd{constructor(t){this.parser=t,this.name=Ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,i=this.parser.json.nodes||[];for(let s=0,o=i.length;s<o;s++){let a=i[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let i=this.parser,s="light:"+t,o=i.cache.get(s);if(o)return o;let a=i.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],u,d=new De(16777215);if(h.color!==void 0)d.setRGB(h.color[0],h.color[1],h.color[2],Mi);let f=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new cr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Ts(d),u.distance=f;break;case"spot":u=new Cc(d),u.distance=f,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,Ni(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=i.createUniqueName(h.name||"light_"+t),o=Promise.resolve(u),i.cache.add(s,o),o}getDependency(t,i){if(t!=="light")return;return this._loadLight(i)}createNodeAttachment(t){let i=this,s=this.parser,a=s.json.nodes[t],c=(a.extensions&&a.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(i.cache,c,h)})}}class Bd{constructor(){this.name=Ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(t,i,s){let o=[];t.color=new De(1,1,1),t.opacity=1;let a=i.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],Mi),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,Ln))}return Promise.all(o)}}class zd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)i.emissiveIntensity=a;return Promise.resolve()}}class Gd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)i.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(i,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)i.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(i,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(i,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let c=l.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new Re(c,c)}}return Promise.all(a)}}class kd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class Wd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)i.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(i,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)i.iridescenceIOR=l.iridescenceIor;if(i.iridescenceThicknessRange===void 0)i.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)i.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)i.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(i,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class Vd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];i.sheenColor=new De(0,0,0),i.sheenRoughness=0,i.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let c=l.sheenColorFactor;i.sheenColor.setRGB(c[0],c[1],c[2],Mi)}if(l.sheenRoughnessFactor!==void 0)i.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(i,"sheenColorMap",l.sheenColorTexture,Ln));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(i,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class Xd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)i.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(i,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class Yd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(i,"thicknessMap",l.thicknessTexture));i.attenuationDistance=l.attenuationDistance||1/0;let c=l.attenuationColor||[1,1,1];return i.attenuationColor=new De().setRGB(c[0],c[1],c[2],Mi),Promise.all(a)}}class qd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Kd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(i,"specularIntensityMap",l.specularTexture));let c=l.specularColorFactor||[1,1,1];if(i.specularColor=new De().setRGB(c[0],c[1],c[2],Mi),l.specularColorTexture!==void 0)a.push(s.assignTexture(i,"specularColorMap",l.specularColorTexture,Ln));return Promise.all(a)}}class $d{constructor(t){this.parser=t,this.name=Ft.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(i,"bumpMap",l.bumpTexture));return Promise.all(a)}}class Jd{constructor(t){this.parser=t,this.name=Ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Hn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)i.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)i.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(i,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class Zd{constructor(t){this.parser=t,this.name=Ft.KHR_TEXTURE_BASISU}loadTexture(t){let i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=i.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return i.loadTextureImage(t,a.source,l)}}class jd{constructor(t){this.parser=t,this.name=Ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Qd{constructor(t){this.parser=t,this.name=Ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class ef{constructor(t){this.name=Ft.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let i=this.parser.json,s=i.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(c){let h=o.byteOffset||0,u=o.byteLength||0,{count:d,byteStride:f}=o,p=new Uint8Array(c,h,u);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(d,f,p,o.mode,o.filter).then(function(m){return m.buffer});else return l.ready.then(function(){let m=new ArrayBuffer(d*f);return l.decodeGltfBuffer(new Uint8Array(m),d,f,p,o.mode,o.filter),m})})}else return null}}class tf{constructor(t){this.name=Ft.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let i=this.parser.json,s=i.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=i.meshes[s.mesh];for(let u of o.primitives)if(u.mode!==ti.TRIANGLES&&u.mode!==ti.TRIANGLE_STRIP&&u.mode!==ti.TRIANGLE_FAN&&u.mode!==void 0)return null;let l=s.extensions[this.name].attributes,c=[],h={};for(let u in l)c.push(this.parser.getDependency("accessor",l[u]).then((d)=>(h[u]=d,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let d=u.pop(),f=d.isGroup?d.children:[d],p=u[0].count,m=[];for(let x of f){let E=new wt,v=new H,M=new Dn,_=new H(1,1,1),A=new Bt(x.geometry,x.material,p);for(let S=0;S<p;S++){if(h.TRANSLATION)v.fromBufferAttribute(h.TRANSLATION,S);if(h.ROTATION)M.fromBufferAttribute(h.ROTATION,S);if(h.SCALE)_.fromBufferAttribute(h.SCALE,S);A.setMatrixAt(S,E.compose(v,M,_))}for(let S in h)if(S==="_COLOR_0"){let L=h[S];A.instanceColor=new ir(L.array,L.itemSize,L.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE")x.geometry.setAttribute(S,h[S]);Wt.prototype.copy.call(A,x),this.parser.assignFinalMaterial(A),m.push(A)}if(d.isGroup)return d.clear(),d.add(...m),d;return m[0]})}}var nf="glTF",go=12,Fd={JSON:1313821514,BIN:5130562};class sf{constructor(t){this.name=Ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let i=new DataView(t,0,go),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==nf)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-go,a=new DataView(t,go),l=0;while(l<o){let c=a.getUint32(l,!0);l+=4;let h=a.getUint32(l,!0);if(l+=4,h===Fd.JSON){let u=new Uint8Array(t,go+l,c);this.content=s.decode(u)}else if(h===Fd.BIN){let u=go+l;this.body=t.slice(u,u+c)}l+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class rf{constructor(t,i){if(!i)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ft.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,c={},h={},u={};for(let d in l){let f=Uc[d]||d.toLowerCase();c[f]=l[d]}for(let d in t.attributes){let f=Uc[d]||d.toLowerCase();if(l[d]!==void 0){let p=s.accessors[t.attributes[d]],m=hr[p.componentType];u[f]=m.name,h[f]=p.normalized===!0}}return i.getDependency("bufferView",a).then(function(d){return new Promise(function(f,p){o.decodeDracoFile(d,function(m){for(let x in m.attributes){let E=m.attributes[x],v=h[x];if(v!==void 0)E.normalized=v}f(m)},c,u,Mi,p)})})}}class of{constructor(){this.name=Ft.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){if((i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0)return t;if(t=t.clone(),i.texCoord!==void 0)t.channel=i.texCoord;if(i.offset!==void 0)t.offset.fromArray(i.offset);if(i.rotation!==void 0)t.rotation=i.rotation;if(i.scale!==void 0)t.repeat.fromArray(i.scale);return t.needsUpdate=!0,t}}class af{constructor(){this.name=Ft.KHR_MESH_QUANTIZATION}}class zc extends vs{constructor(t,i,s,o){super(t,i,s,o)}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)i[l]=s[a+l];return i}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,d=o-i,f=(s-i)/d,p=f*f,m=p*f,x=t*u,E=x-u,v=-2*m+3*p,M=m-p,_=1-v,A=M-p+f;for(let S=0;S!==c;S++){let L=l[E+S+c],V=l[E+S+h]*d,I=l[x+S+c],R=l[x+S]*d;a[S]=_*L+A*V+v*I+M*R}return a}}var J_=new Dn;class lf extends zc{interpolate_(t,i,s,o){let a=super.interpolate_(t,i,s,o);return J_.fromArray(a).normalize().toArray(a),a}}var ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Od={9728:ec,9729:ba,9984:Bu,9985:Gu,9986:zu,9987:tc},Nd={33071:Uu,33648:Hu,10497:sr},Fc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Z_={CUBICSPLINE:void 0,LINEAR:nc,STEP:ku},Oc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function j_(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new ye({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ou});return t.DefaultMaterial}function As(t,i,s){for(let o in s.extensions)if(t[o]===void 0)i.userData.gltfExtensions=i.userData.gltfExtensions||{},i.userData.gltfExtensions[o]=s.extensions[o]}function Ni(t,i){if(i.extras!==void 0)if(typeof i.extras==="object")Object.assign(t.userData,i.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+i.extras)}function Q_(t,i,s){let o=!1,a=!1,l=!1;for(let d=0,f=i.length;d<f;d++){let p=i[d];if(p.POSITION!==void 0)o=!0;if(p.NORMAL!==void 0)a=!0;if(p.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let c=[],h=[],u=[];for(let d=0,f=i.length;d<f;d++){let p=i[d];if(o){let m=p.POSITION!==void 0?s.getDependency("accessor",p.POSITION):t.attributes.position;c.push(m)}if(a){let m=p.NORMAL!==void 0?s.getDependency("accessor",p.NORMAL):t.attributes.normal;h.push(m)}if(l){let m=p.COLOR_0!==void 0?s.getDependency("accessor",p.COLOR_0):t.attributes.color;u.push(m)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let f=d[0],p=d[1],m=d[2];if(o)t.morphAttributes.position=f;if(a)t.morphAttributes.normal=p;if(l)t.morphAttributes.color=m;return t.morphTargetsRelative=!0,t})}function e1(t,i){if(t.updateMorphTargets(),i.weights!==void 0)for(let s=0,o=i.weights.length;s<o;s++)t.morphTargetInfluences[s]=i.weights[s];if(i.extras&&Array.isArray(i.extras.targetNames)){let s=i.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function t1(t){let i,s=t.extensions&&t.extensions[Ft.KHR_DRACO_MESH_COMPRESSION];if(s)i="draco:"+s.bufferView+":"+s.indices+":"+Nc(s.attributes);else i=t.indices+":"+Nc(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)i+=":"+Nc(t.targets[o]);return i}function Nc(t){let i="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)i+=s[o]+":"+t[s[o]]+";";return i}function Hc(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function n1(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var i1=new wt;class cf{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new $_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);o=s&&h?parseInt(h[1],10):-1,a=c.indexOf("Firefox")>-1,l=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new Ac(this.options.manager);else this.textureLoader=new Pc(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Na(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let c={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return As(a,c,o),Ni(c,o),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(i)}_markDefs(){let t=this.json.nodes||[],i=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=i.length;o<a;o++){let l=i[o].joints;for(let c=0,h=l.length;c<h;c++)t[l[c]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,i){if(i===void 0)return;if(t.refs[i]===void 0)t.refs[i]=t.uses[i]=0;t.refs[i]++}_getNodeRef(t,i,s){if(t.refs[i]<=1)return s;let o=s.clone(),a=(l,c)=>{let h=this.associations.get(l);if(h!=null)this.associations.set(c,h);for(let[u,d]of l.children.entries())a(d,c.children[u])};return a(s,o),o.name+="_instance_"+t.uses[i]++,o}_invokeOne(t){let i=Object.values(this.plugins);i.push(this);for(let s=0;s<i.length;s++){let o=t(i[s]);if(o)return o}return null}_invokeAll(t){let i=Object.values(this.plugins);i.unshift(this);let s=[];for(let o=0;o<i.length;o++){let a=t(i[o]);if(a)s.push(a)}return s}getDependency(t,i){let s=t+":"+i,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(i);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(i)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(i)});break;case"accessor":o=this.loadAccessor(i);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(i)});break;case"buffer":o=this.loadBuffer(i);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(i)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(i)});break;case"skin":o=this.loadSkin(i);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(i)});break;case"camera":o=this.loadCamera(i);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,i)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let i=this.cache.get(t);if(!i){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,i)}return i}loadBuffer(t){let i=this.json.buffers[t],s=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[Ft.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(ws.resolveURL(i.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){let i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(s){let o=i.byteLength||0,a=i.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let i=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=Fc[o.type],c=hr[o.componentType],h=o.normalized===!0,u=new c(o.count*l);return Promise.resolve(new $t(u,l,h))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let c=l[0],h=Fc[o.type],u=hr[o.componentType],d=u.BYTES_PER_ELEMENT,f=d*h,p=o.byteOffset||0,m=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,x=o.normalized===!0,E,v;if(m&&m!==f){let M=Math.floor(p/m),_="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+M+":"+o.count,A=i.cache.get(_);if(!A)E=new u(c,M*m,o.count*m/d),A=new co(E,m/d),i.cache.add(_,A);v=new xs(A,h,p%m/d,x)}else{if(c===null)E=new u(o.count*h);else E=new u(c,p,o.count*h);v=new $t(E,h,x)}if(o.sparse!==void 0){let M=Fc.SCALAR,_=hr[o.sparse.indices.componentType],A=o.sparse.indices.byteOffset||0,S=o.sparse.values.byteOffset||0,L=new _(l[1],A,o.sparse.count*M),V=new u(l[2],S,o.sparse.count*h);if(c!==null)v=new $t(v.array.slice(),v.itemSize,v.normalized);v.normalized=!1;for(let I=0,R=L.length;I<R;I++){let q=L[I];if(v.setX(q,V[I*h]),h>=2)v.setY(q,V[I*h+1]);if(h>=3)v.setZ(q,V[I*h+2]);if(h>=4)v.setW(q,V[I*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=x}return v})}loadTexture(t){let i=this.json,s=this.options,a=i.textures[t].source,l=i.images[a],c=this.textureLoader;if(l.uri){let h=s.manager.getHandler(l.uri);if(h!==null)c=h}return this.loadTextureImage(t,a,c)}loadTextureImage(t,i,s){let o=this,a=this.json,l=a.textures[t],c=a.images[i],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(i,s).then(function(d){if(d.flipY=!1,d.name=l.name||c.name||"",d.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)d.name=c.uri;let p=(a.samplers||{})[l.sampler]||{};return d.magFilter=Od[p.magFilter]||ba,d.minFilter=Od[p.minFilter]||tc,d.wrapS=Nd[p.wrapS]||sr,d.wrapT=Nd[p.wrapT]||sr,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==ec&&d.minFilter!==ba,o.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,i){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((f)=>f.clone());let l=o.images[t],c=self.URL||self.webkitURL,h=l.uri||"",u=!1;if(l.bufferView!==void 0)h=s.getDependency("bufferView",l.bufferView).then(function(f){u=!0;let p=new Blob([f],{type:l.mimeType});return h=c.createObjectURL(p),h});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(f){return new Promise(function(p,m){let x=p;if(i.isImageBitmapLoader===!0)x=function(E){let v=new dn(E);v.needsUpdate=!0,p(v)};i.load(ws.resolveURL(f,a.path),x,void 0,m)})}).then(function(f){if(u===!0)c.revokeObjectURL(h);return Ni(f,l),f.userData.mimeType=l.mimeType||n1(l.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),f});return this.sourceCache[t]=d,d}assignTexture(t,i,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[Ft.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[Ft.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=a.associations.get(l);l=a.extensions[Ft.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}if(o!==void 0)l.colorSpace=o;return t[i]=l,l})}assignFinalMaterial(t){let{geometry:i,material:s}=t,o=i.attributes.tangent===void 0,a=i.attributes.color!==void 0,l=i.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Di,Vn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Ra,Vn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(o||a||l){let c="ClonedMaterial:"+s.uuid+":";if(o)c+="derivative-tangents:";if(a)c+="vertex-colors:";if(l)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),a)h.vertexColors=!0;if(l)h.flatShading=!0;if(o){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return ye}loadMaterial(t){let i=this,s=this.json,o=this.extensions,a=s.materials[t],l,c={},h=a.extensions||{},u=[];if(h[Ft.KHR_MATERIALS_UNLIT]){let f=o[Ft.KHR_MATERIALS_UNLIT];l=f.getMaterialType(),u.push(f.extendParams(c,a,i))}else{let f=a.pbrMetallicRoughness||{};if(c.color=new De(1,1,1),c.opacity=1,Array.isArray(f.baseColorFactor)){let p=f.baseColorFactor;c.color.setRGB(p[0],p[1],p[2],Mi),c.opacity=p[3]}if(f.baseColorTexture!==void 0)u.push(i.assignTexture(c,"map",f.baseColorTexture,Ln));if(c.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,c.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0)u.push(i.assignTexture(c,"metalnessMap",f.metallicRoughnessTexture)),u.push(i.assignTexture(c,"roughnessMap",f.metallicRoughnessTexture));l=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(t,c)})))}if(a.doubleSided===!0)c.side=In;let d=a.alphaMode||Oc.OPAQUE;if(d===Oc.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,d===Oc.MASK)c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==Mn){if(u.push(i.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new Re(1,1),a.normalTexture.scale!==void 0){let f=a.normalTexture.scale;c.normalScale.set(f,f)}}if(a.occlusionTexture!==void 0&&l!==Mn){if(u.push(i.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)c.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==Mn){let f=a.emissiveFactor;c.emissive=new De().setRGB(f[0],f[1],f[2],Mi)}if(a.emissiveTexture!==void 0&&l!==Mn)u.push(i.assignTexture(c,"emissiveMap",a.emissiveTexture,Ln));return Promise.all(u).then(function(){let f=new l(c);if(a.name)f.name=a.name;if(Ni(f,a),i.associations.set(f,{materials:t}),a.extensions)As(o,f,a);return f})}createUniqueName(t){let i=Kt.sanitizeNodeName(t||"");if(i in this.nodeNamesUsed)return i+"_"+ ++this.nodeNamesUsed[i];else return this.nodeNamesUsed[i]=0,i}loadGeometries(t){let i=this,s=this.extensions,o=this.primitiveCache;function a(c){return s[Ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,i).then(function(h){return Ud(h,c,i)})}let l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],d=t1(u),f=o[d];if(f)l.push(f.promise);else{let p;if(u.extensions&&u.extensions[Ft.KHR_DRACO_MESH_COMPRESSION])p=a(u);else p=Ud(new Xt,u,i);o[d]={primitive:u,promise:p},l.push(p)}}return Promise.all(l)}loadMesh(t){let i=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h].material===void 0?j_(this.cache):this.getDependency("material",l[h].material);c.push(d)}return c.push(i.loadGeometries(l)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],f=[];for(let m=0,x=d.length;m<x;m++){let E=d[m],v=l[m],M,_=u[m];if(v.mode===ti.TRIANGLES||v.mode===ti.TRIANGLE_STRIP||v.mode===ti.TRIANGLE_FAN||v.mode===void 0){if(M=a.isSkinnedMesh===!0?new pc(E,_):new ie(E,_),M.isSkinnedMesh===!0)M.normalizeSkinWeights();if(v.mode===ti.TRIANGLE_STRIP)M.geometry=Dc(M.geometry,va);else if(v.mode===ti.TRIANGLE_FAN)M.geometry=Dc(M.geometry,ro)}else if(v.mode===ti.LINES)M=new gc(E,_);else if(v.mode===ti.LINE_STRIP)M=new uo(E,_);else if(v.mode===ti.LINE_LOOP)M=new yc(E,_);else if(v.mode===ti.POINTS)M=new Fi(E,_);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);if(Object.keys(M.geometry.morphAttributes).length>0)e1(M,a);if(M.name=i.createUniqueName(a.name||"mesh_"+t),Ni(M,a),v.extensions)As(o,M,v);i.assignFinalMaterial(M),f.push(M)}for(let m=0,x=f.length;m<x;m++)i.associations.set(f[m],{meshes:t,primitives:m});if(f.length===1){if(a.extensions)As(o,f[0],a);return f[0]}let p=new Lt;if(a.extensions)As(o,p,a);i.associations.set(p,{meshes:t});for(let m=0,x=f.length;m<x;m++)p.add(f[m]);return p})}loadCamera(t){let i,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")i=new yn(Vu.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")i=new ao(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)i.name=this.createUniqueName(s.name);return Ni(i,s),Promise.resolve(i)}loadSkin(t){let i=this.json.skins[t],s=[];for(let o=0,a=i.joints.length;o<a;o++)s.push(this._loadNodeShallow(i.joints[o]));if(i.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",i.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,c=[],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];if(f){c.push(f);let p=new wt;if(a!==null)p.fromArray(a.array,u*16);h.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[u])}return new Aa(c,h)})}loadAnimation(t){let i=this.json,s=this,o=i.animations[t],a=o.name?o.name:"animation_"+t,l=[],c=[],h=[],u=[],d=[];for(let f=0,p=o.channels.length;f<p;f++){let m=o.channels[f],x=o.samplers[m.sampler],E=m.target,v=E.node,M=o.parameters!==void 0?o.parameters[x.input]:x.input,_=o.parameters!==void 0?o.parameters[x.output]:x.output;if(E.node===void 0)continue;l.push(this.getDependency("node",v)),c.push(this.getDependency("accessor",M)),h.push(this.getDependency("accessor",_)),u.push(x),d.push(E)}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(f){let p=f[0],m=f[1],x=f[2],E=f[3],v=f[4],M=[];for(let _=0,A=p.length;_<A;_++){let S=p[_],L=m[_],V=x[_],I=E[_],R=v[_];if(S===void 0)continue;if(S.updateMatrix)S.updateMatrix();let q=s._createAnimationTracks(S,L,V,I,R);if(q)for(let y=0;y<q.length;y++)M.push(q[y])}return new wc(a,void 0,M)})}createNodeMesh(t){let i=this.json,s=this,o=i.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=o.weights.length;h<u;h++)c.morphTargetInfluences[h]=o.weights[h]});return l})}loadNode(t){let i=this.json,s=this,o=i.nodes[t],a=s._loadNodeShallow(t),l=[],c=o.children||[];for(let u=0,d=c.length;u<d;u++)l.push(s.getDependency("node",c[u]));let h=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),h]).then(function(u){let d=u[0],f=u[1],p=u[2];if(p!==null)d.traverse(function(m){if(!m.isSkinnedMesh)return;m.bind(p,i1)});for(let m=0,x=f.length;m<x;m++)d.add(f[m]);return d})}_loadNodeShallow(t){let i=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=i.nodes[t],l=a.name?o.createUniqueName(a.name):"",c=[],h=o._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(a.camera!==void 0)c.push(o.getDependency("camera",a.camera).then(function(u){return o._getNodeRef(o.cameraCache,a.camera,u)}));return o._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let d;if(a.isBone===!0)d=new wa;else if(u.length>1)d=new Lt;else if(u.length===1)d=u[0];else d=new Wt;if(d!==u[0])for(let f=0,p=u.length;f<p;f++)d.add(u[f]);if(a.name)d.userData.name=a.name,d.name=l;if(Ni(d,a),a.extensions)As(s,d,a);if(a.matrix!==void 0){let f=new wt;f.fromArray(a.matrix),d.applyMatrix4(f)}else{if(a.translation!==void 0)d.position.fromArray(a.translation);if(a.rotation!==void 0)d.quaternion.fromArray(a.rotation);if(a.scale!==void 0)d.scale.fromArray(a.scale)}if(!o.associations.has(d))o.associations.set(d,{});return o.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let i=this.extensions,s=this.json.scenes[t],o=this,a=new Lt;if(s.name)a.name=o.createUniqueName(s.name);if(Ni(a,s),s.extensions)As(i,a,s);let l=s.nodes||[],c=[];for(let h=0,u=l.length;h<u;h++)c.push(o.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let d=0,f=h.length;d<f;d++)a.add(h[d]);let u=(d)=>{let f=new Map;for(let[p,m]of o.associations)if(p instanceof Vn||p instanceof dn)f.set(p,m);return d.traverse((p)=>{let m=o.associations.get(p);if(m!=null)f.set(p,m)}),f};return o.associations=u(a),a})}_createAnimationTracks(t,i,s,o,a){let l=[],c=t.name?t.name:t.uuid,h=[];if(ss[a.path]===ss.weights)t.traverse(function(p){if(p.morphTargetInfluences)h.push(p.name?p.name:p.uuid)});else h.push(c);let u;switch(ss[a.path]){case ss.weights:u=Qi;break;case ss.rotation:u=ns;break;case ss.position:case ss.scale:u=es;break;default:switch(s.itemSize){case 1:u=Qi;break;case 2:case 3:default:u=es;break}break}let d=o.interpolation!==void 0?Z_[o.interpolation]:nc,f=this._getArrayFromAccessor(s);for(let p=0,m=h.length;p<m;p++){let x=new u(h[p]+"."+ss[a.path],i.array,f,d);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);l.push(x)}return l}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){let s=Hc(i.constructor),o=new Float32Array(i.length);for(let a=0,l=i.length;a<l;a++)o[a]=i[a]*s;i=o}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof ns?lf:zc)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function s1(t,i,s){let o=i.attributes,a=new Un;if(o.POSITION!==void 0){let h=s.json.accessors[o.POSITION],{min:u,max:d}=h;if(u!==void 0&&d!==void 0){if(a.set(new H(u[0],u[1],u[2]),new H(d[0],d[1],d[2])),h.normalized){let f=Hc(hr[h.componentType]);a.min.multiplyScalar(f),a.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=i.targets;if(l!==void 0){let h=new H,u=new H;for(let d=0,f=l.length;d<f;d++){let p=l[d];if(p.POSITION!==void 0){let m=s.json.accessors[p.POSITION],{min:x,max:E}=m;if(x!==void 0&&E!==void 0){if(u.setX(Math.max(Math.abs(x[0]),Math.abs(E[0]))),u.setY(Math.max(Math.abs(x[1]),Math.abs(E[1]))),u.setZ(Math.max(Math.abs(x[2]),Math.abs(E[2]))),m.normalized){let v=Hc(hr[m.componentType]);u.multiplyScalar(v)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(h)}t.boundingBox=a;let c=new Qn;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=c}function Ud(t,i,s){let o=i.attributes,a=[];function l(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in o){let h=Uc[c]||c.toLowerCase();if(h in t.attributes)continue;a.push(l(o[c],h))}if(i.indices!==void 0&&!t.index){let c=s.getDependency("accessor",i.indices).then(function(h){t.setIndex(h)});a.push(c)}if(Ot.workingColorSpace!==Mi&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ot.workingColorSpace}" not supported.`);return Ni(t,i),s1(t,i,s),Promise.all(a).then(function(){return i.targets!==void 0?Q_(t,i.targets,s):t})}class Gc extends lo{constructor(){super();let t=new Be;t.deleteAttribute("uv");let i=new ye({side:xa}),s=new ye,o=new Ts(16777215,900,28,2);o.position.set(0.418,16.199,0.3),this.add(o);let a=new ie(t,i);a.position.set(-0.757,13.219,0.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new ie(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-0.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new ie(t,s);c.position.set(-5.607,-0.754,-0.758),c.rotation.set(0,0.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new ie(t,s);h.position.set(6.167,0.857,7.803),h.rotation.set(0,0.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new ie(t,s);u.position.set(-2.017,0.018,6.124),u.rotation.set(0,0.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new ie(t,s);d.position.set(2.291,-0.756,-2.621),d.rotation.set(0,-0.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new ie(t,s);f.position.set(-2.193,-0.369,-5.547),f.rotation.set(0,0.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let p=new ie(t,ur(50));p.position.set(-16.116,14.37,8.208),p.scale.set(0.1,2.428,2.739),this.add(p);let m=new ie(t,ur(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(0.1,2.425,2.751),this.add(m);let x=new ie(t,ur(17));x.position.set(14.904,12.198,-1.832),x.scale.set(0.15,4.265,6.331),this.add(x);let E=new ie(t,ur(43));E.position.set(-0.462,8.89,14.52),E.scale.set(4.38,5.441,0.088),this.add(E);let v=new ie(t,ur(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,0.1),this.add(v);let M=new ie(t,ur(100));M.position.set(0,20,0),M.scale.set(1,0.1,1),this.add(M)}dispose(){let t=new Set;this.traverse((i)=>{if(i.isMesh)t.add(i.geometry),t.add(i.material)});for(let i of t)i.dispose()}}function ur(t){let i=new Mn;return i.color.setScalar(t),i}var hf="./cone-nkg3wyn5.glb";var uf="./tyre-ew7dp6ps.glb";var df="./tree-pine-wa3pra95.glb";var ff="./tree-oak-xbv3vqn3.glb";var pf="./tree-default-1vzz41mn.glb";var mf="./bush-afs7wg3t.glb";var gf="./rock-cpebq1wq.glb";var yf="./barrier-red-sagyc5bd.glb";var _f="./barrier-white-z7a6s81z.glb";var xf="./fence-d380zts6.glb";var Mf="./light-post-124gww23.glb";var g1=(t)=>new URL(t,import.meta.url).href,Ha=["classic","twin","diagonal","retro","split","chevron"],Pf={helmet:"#ffd12e",helmetStripe:"#16161d",suit:"#e10600",gloves:"#f2f0ea",pattern:"stripe"},bf={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6",inter:"#43b02a",intermediate:"#43b02a"},y1=new Set;function Bn(t,i,s,o){let l=[],c=[];t.forEach((f)=>{let p=(f.y0+f.y1)/2,m=Math.max(0.01,(f.y1-f.y0)/2);for(let x=0;x<14;x++){let E=x/14*Math.PI*2,v=Math.cos(E),M=Math.sin(E),_=Math.sign(v)*Math.pow(Math.abs(v),0.72)*f.w,A=p+Math.sign(M)*Math.pow(Math.abs(M),0.8)*m;l.push(f.x,A,_)}});for(let f=0;f<t.length-1;f++)for(let p=0;p<14;p++){let m=(p+1)%14,x=f*14+p,E=f*14+m,v=(f+1)*14+p,M=(f+1)*14+m;c.push(x,v,E,E,v,M)}let h=(f,p)=>{let m=l.length/3;l.push(f.x,(f.y0+f.y1)/2,0);let x=t.indexOf(f)*14;for(let E=0;E<14;E++){let v=(E+1)%14;if(p)c.push(m,x+v,x+E);else c.push(m,x+E,x+v)}};h(t[0],!0),h(t[t.length-1],!1);let u=new Xt;u.setAttribute("position",new Dt(l,3)),u.setIndex(c),u.computeVertexNormals();let d=new ie(u,i);return d.castShadow=!o,s.add(d),d}var vf=["1950s","1960s","1970s","1980s","1990s","2000s","2014","2022","2026"],vi={frontX:1.78,rearX:-1.72,halfW:0.95,tyreRF:0.35,tyreRR:0.36,tyreWF:0.42,tyreWR:0.5,noseTip:2.78,tailX:-2.82,helmetX:0.02,helmetY:0.94,bodyHalf:0.37,style:"active26",halo:!0,airbox:"modern",sidepod:"sculpted",fw:"active",fwW:1.9,rw:"active",rwW:1.02,rwY:0.98,floor:"ground",tyre:"slick",rim:"cover",fin:!0,barge:!1,beam:!0,drs:!0,exhaust:"modern",mirrors:"modern",openFace:!1,windscreen:!1,rollbar:!1,gills:!0,chimneys:!1},_1={"2026":{...vi},"2022":{...vi,style:"ground22",frontX:1.8,rearX:-1.8,halfW:1,tyreRF:0.36,tyreRR:0.37,tyreWF:0.46,tyreWR:0.55,noseTip:2.82,tailX:-2.9,fw:"modern",fwW:2,rw:"curved",rwW:1.08},"2014":{...vi,style:"hybrid14",halo:!1,frontX:1.75,rearX:-1.55,halfW:0.9,tyreRF:0.33,tyreRR:0.33,tyreWF:0.34,tyreWR:0.4,noseTip:2.72,tailX:-2.78,helmetX:0.1,helmetY:0.9,bodyHalf:0.34,sidepod:"undercut",fw:"complex",fwW:1.65,rw:"tall",rwW:0.78,rwY:1.02,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,gills:!0},"2000s":{...vi,style:"groove00",halo:!1,frontX:1.7,rearX:-1.3,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.38,noseTip:2.66,tailX:-2.62,helmetX:0.15,helmetY:0.88,bodyHalf:0.32,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"narrow",rwW:0.8,rwY:1,floor:"diffuser",tyre:"grooved",rim:"open",fin:!0,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1,chimneys:!0},"1990s":{...vi,style:"raised90",halo:!1,frontX:1.65,rearX:-1.25,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.4,noseTip:2.58,tailX:-2.55,helmetX:0.15,helmetY:0.9,bodyHalf:0.33,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"standard",rwW:0.92,rwY:0.96,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1980s":{...vi,style:"turbo80",halo:!1,frontX:1.6,rearX:-1.2,halfW:0.98,tyreRF:0.33,tyreRR:0.37,tyreWF:0.34,tyreWR:0.52,noseTip:2.5,tailX:-2.42,helmetX:0.1,helmetY:0.92,bodyHalf:0.34,airbox:"small",sidepod:"wide",fw:"simple",fwW:1.7,rw:"big",rwW:1.1,rwY:1,floor:"flat",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"turbo",mirrors:"small",gills:!1},"1970s":{...vi,style:"wedge70",halo:!1,frontX:1.55,rearX:-1.15,halfW:0.92,tyreRF:0.33,tyreRR:0.37,tyreWF:0.32,tyreWR:0.48,noseTip:2.42,tailX:-2.1,helmetX:0.05,helmetY:0.95,bodyHalf:0.32,airbox:"tall",sidepod:"rad",fw:"small",fwW:1.55,rw:"high",rwW:1.05,rwY:1.18,floor:"none",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1960s":{...vi,style:"cigar60",halo:!1,frontX:1.45,rearX:-1,halfW:0.75,tyreRF:0.33,tyreRR:0.35,tyreWF:0.24,tyreWR:0.3,noseTip:2.18,tailX:-1.88,helmetX:-0.15,helmetY:0.92,bodyHalf:0.27,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"lip",rwW:0.7,rwY:0.78,floor:"none",tyre:"tread",rim:"steel",fin:!1,beam:!1,drs:!1,exhaust:"trumpet",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!0,gills:!1},"1950s":{...vi,style:"classic50",halo:!1,frontX:1.5,rearX:-1,halfW:0.72,tyreRF:0.34,tyreRR:0.36,tyreWF:0.19,tyreWR:0.22,noseTip:2.28,tailX:-1.98,helmetX:-0.55,helmetY:1.02,bodyHalf:0.3,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"none",rwW:0,rwY:0,floor:"none",tyre:"tread",rim:"spoke",fin:!1,beam:!1,drs:!1,exhaust:"side",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!1,gills:!1}},Xn=new Be(1,1,1),_o=new pn(0.5,0.5,1,10),Rs=new ts(1,20,14),kc=new fn(1,1),Ef=new Map,bi=new Map,Sf=new Map;function Rn(t,i){let s=Ef.get(t);if(!s)s=i(),Ef.set(t,s);return s}function Wc(t,i,s,o){let a=Sf.get(t);if(!a){let l=document.createElement("canvas");l.width=i,l.height=s,o(l.getContext("2d")),a=new Oi(l),a.anisotropy=4,a.colorSpace=Ln,Sf.set(t,a)}return a}function x1(t){return Wc(`tyre-${t}`,512,128,(i)=>{i.fillStyle="#1d1d22",i.fillRect(0,0,512,128);for(let o=0;o<2600;o++){let a=22+o*37%26;i.fillStyle=`rgb(${a},${a},${a+4})`,i.fillRect(o*53%512,o*29%128,2,2)}let s=(o)=>(1-o)*128;i.fillStyle="rgba(232,228,218,0.85)",i.font="bold 17px sans-serif",i.textAlign="center";for(let o of[0.07,0.93])for(let a=0;a<4;a++)i.fillText(t==="tread"?"• RACING •":"• SLICK • F1 •",64+a*128,s(o)+6);i.strokeStyle="rgba(232,228,218,0.35)",i.lineWidth=2;for(let o of[0.13,0.87])i.beginPath(),i.moveTo(0,s(o)),i.lineTo(512,s(o)),i.stroke();if(t==="grooved"){i.fillStyle="#0c0c0f";for(let o of[0.455,0.485,0.515,0.545])i.fillRect(0,s(o)-2,512,4)}else if(t==="tread"){i.strokeStyle="#0c0c0f",i.lineWidth=5;for(let o=0;o<24;o++){let a=o*21.333333333333332;i.beginPath(),i.moveTo(a,s(0.58)),i.lineTo(a+11,s(0.5)),i.lineTo(a,s(0.42)),i.stroke()}}else i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(0,s(0.57),512,s(0.43)-s(0.57))})}function M1(t,i,s){return Wc(`roundel-${t}-${i}-${s}`,256,256,(o)=>{o.clearRect(0,0,256,256),o.beginPath(),o.arc(128,128,122,0,7),o.fillStyle=i,o.fill(),o.lineWidth=10,o.strokeStyle=s,o.stroke(),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.font=`900 ${t.length>2?92:138}px sans-serif`,o.fillText(t,128,134)})}var Tf=["stripe","split","band","plain"];function b1(t,i){let s=[...t].reduce((a,l)=>a+l.charCodeAt(0)*7,0),o=["#ffd12e","#f2f0ea","#3671c6","#e10600","#2fbf71","#f47600","#16161d","#9b5de5"];return{helmet:o[s%o.length],helmetStripe:o[(s+3)%o.length],suit:i,gloves:o[(s+5)%o.length],pattern:Tf[s%Tf.length]}}function Ba(t,i,s,o=!1,a="",l="2026",c="classic",h=Pf){let u=_1[l]??vi,d=new Lt,f=new Lt;d.add(f);let p=(B,C=0.3)=>{let T=`p-${B}-${C}-${o}`,O=bi.get(T);if(!O)O=new Hn({color:new De(B),roughness:C,metalness:0.16,clearcoat:o?0:1,clearcoatRoughness:0.08,envMapIntensity:o?0.35:1.25,transparent:o,opacity:o?0.3:1,depthWrite:!o}),bi.set(T,O);return O},m=(B,C=0.6)=>{let T=`f-${B}-${C}-${o}`,O=bi.get(T);if(!O)O=new ye({color:new De(B),roughness:C,metalness:0.12,envMapIntensity:o?0.35:1,transparent:o,opacity:o?0.3:1,depthWrite:!o}),bi.set(T,O);return O},x=p(t),E=p(i,0.36),v=p(s,0.4),M=p(`#${new De(t).multiplyScalar(0.52).getHexString()}`,0.42),_=m("#141419",0.55),A=p("#1b1b22",0.34),S=m("#2c2c34",0.42),L=m("#c8ccd4",0.22),V=m("#0a0d14",0.14),I=(B,C,T,O,J,Y,ne,be=f,me=!0)=>{let Te=new ie(Xn,ne);return Te.scale.set(B,C,T),Te.position.set(O,J,Y),Te.castShadow=me&&!o,be.add(Te),Te},R=(B,C,T,O,J,Y=1,ne=1,be=1)=>{let me=new ie(Rs,J);return me.scale.set(B*Y,B*ne,B*be),me.position.set(C,T,O),me.castShadow=!o,f.add(me),me},q=(B,C,T,O,J=f)=>{let Y=new H(...B),ne=new H(...C),be=ne.clone().sub(Y),me=be.length(),Te=new ie(_o,O);return Te.scale.set(T*2,me,T*2),Te.position.copy(Y).add(ne).multiplyScalar(0.5),Te.quaternion.setFromUnitVectors(new H(0,1,0),be.normalize()),Te.castShadow=!o,J.add(Te),Te},y=(B,C,T=0.1,O=0.028)=>{let J=C[0]-B[0],Y=C[2]-B[2],ne=Math.hypot(J,Y),be=I(ne,O,T,(B[0]+C[0])/2,(B[1]+C[1])/2,(B[2]+C[2])/2,_);return be.rotation.y=-Math.atan2(Y,J),be.rotation.z=Math.atan2(C[1]-B[1],ne),be},P=(B,C,T,O,J)=>{let Y=Rn(B,()=>{let be=new Ia;return C.forEach(([me,Te],rt)=>rt===0?be.moveTo(me,Te):be.lineTo(me,Te)),be.closePath(),new Da(be,{depth:T,bevelEnabled:!1})}),ne=new ie(Y,O);return ne.position.z=J,ne.castShadow=!o,f.add(ne),ne},N=(B,C,T,O,J,Y=0,ne=0)=>{if(!a)return;let be=`rm-${a}-${i}-${t}-${o}`,me=bi.get(be);if(!me)me=new ye({map:M1(a,i,t),transparent:!0,roughness:0.4,opacity:o?0.35:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),bi.set(be,me);let Te=new ie(kc,me);Te.scale.set(O,O,1),Te.position.set(B,C,T),Te.rotation.set(Y,J,ne),Te.renderOrder=2,f.add(Te)};if(u.floor!=="none"){let B=u.halfW-0.14,C=P(`floor-${l}`,[[u.frontX+0.35,-0.5],[u.frontX+0.35,0.5],[0.9,B-0.04],[u.rearX-0.1,B],[u.tailX+0.05,B-0.2],[u.tailX+0.05,-(B-0.2)],[u.rearX-0.1,-B],[0.9,-(B-0.04)]],0.045,_,0);if(C.rotation.x=Math.PI/2,C.position.y=0.115,u.floor==="diffuser"||u.floor==="ground"){let T=I(0.66,0.035,1.15,u.tailX+0.28,0.4,0,_);T.rotation.z=0.34;let O=u.floor==="ground"?7:5;for(let J=0;J<O;J++){let Y=(J/(O-1)-0.5)*1.05,ne=I(0.6,0.3,0.022,u.tailX+0.26,0.25,Y,_,f,!1);ne.rotation.z=0.34}for(let J of[-1,1]){let Y=I(0.62,0.34,0.03,u.tailX+0.26,0.27,J*0.58,_);Y.rotation.z=0.34}}if(u.floor==="ground")for(let T of[-1,1]){let O=I(1.9,0.025,0.17,-0.55,0.16,T*(u.halfW-0.1),A);O.rotation.x=T*0.22;for(let Y=0;Y<3;Y++){let ne=I(0.5,0.13,0.02,0.15-Y*0.55,0.13,T*(u.halfW-0.16),_,f,!1);ne.rotation.y=T*0.1}let J=I(1.9,0.05,0.02,-0.55,0.21,T*(u.halfW-0.02),E,f,!1);J.rotation.x=T*0.22}}let K=u.helmetX;if(u.style==="classic50"){Bn([{x:2.24,w:0.2,y0:0.3,y1:0.66},{x:1.9,w:0.27,y0:0.26,y1:0.74},{x:1.2,w:0.3,y0:0.24,y1:0.78},{x:0.4,w:0.32,y0:0.24,y1:0.8},{x:-0.2,w:0.33,y0:0.24,y1:0.82}],x,f,o),Bn([{x:-0.2,w:0.33,y0:0.24,y1:0.82},{x:-0.95,w:0.3,y0:0.26,y1:0.8},{x:-1.55,w:0.22,y0:0.32,y1:0.7},{x:-1.95,w:0.1,y0:0.4,y1:0.58}],x,f,o);let B=R(0.24,2.26,0.48,0,_,0.28,0.82,0.95);B.castShadow=!1;let C=new ie(Rn("grille-ring",()=>new ei(0.23,0.022,8,28)),L);C.position.set(2.28,0.48,0),C.rotation.y=Math.PI/2,C.scale.set(1,0.84,1),f.add(C),I(0.03,0.34,0.035,2.3,0.48,0,L,f,!1);let T=I(2.1,0.02,0.16,1.05,0.785,0,E,f,!1);T.rotation.z=-0.05;for(let O of[-1,1]){for(let J=0;J<5;J++)I(0.16,0.018,0.02,1.55-J*0.24,0.62,O*0.305,M,f,!1);N(-1.25,0.58,O*0.285,0.42,O>0?0:Math.PI)}R(0.05,-1.35,0.76,0,L,1,0.5,1),Bn([{x:-0.78,w:0.13,y0:0.74,y1:0.98},{x:-1.15,w:0.1,y0:0.7,y1:0.88},{x:-1.5,w:0.05,y0:0.64,y1:0.74}],E,f,o)}else if(u.style==="cigar60"){Bn([{x:2.16,w:0.13,y0:0.34,y1:0.58},{x:1.7,w:0.2,y0:0.28,y1:0.66},{x:0.9,w:0.26,y0:0.24,y1:0.74},{x:0.1,w:0.29,y0:0.24,y1:0.78},{x:-0.55,w:0.28,y0:0.26,y1:0.76}],x,f,o),Bn([{x:-0.55,w:0.27,y0:0.28,y1:0.74},{x:-1.25,w:0.22,y0:0.32,y1:0.68},{x:-1.85,w:0.1,y0:0.4,y1:0.56}],x,f,o);let B=I(1.9,0.02,0.13,1.15,0.71,0,E,f,!1);B.rotation.z=-0.09,R(0.13,2.17,0.45,0,_,0.3,0.62,1.15),I(0.62,0.3,0.42,-0.92,0.66,0,S);for(let C of[-1,1]){let T=I(0.58,0.1,0.13,-0.92,0.82,C*0.16,L);T.rotation.x=C*0.35;for(let O=0;O<4;O++)q([-1.12+O*0.14,0.8,C*0.07],[-1.16+O*0.14,0.95,C*0.1],0.032,L);N(0.55,0.52,C*0.285,0.4,C>0?0:Math.PI)}}else{let B=u.style==="ground22"||u.style==="active26",C=u.style==="raised90"||u.style==="groove00";if(u.style==="wedge70"||u.style==="turbo80"){Bn([{x:u.noseTip,w:0.34,y0:0.16,y1:0.34},{x:1.9,w:0.36,y0:0.2,y1:0.46},{x:1.25,w:0.34,y0:0.26,y1:0.62},{x:0.8,w:0.32,y0:0.3,y1:0.74}],x,f,o);let O=I(1.7,0.02,0.3,1.62,0.535,0,E,f,!1);O.rotation.z=-0.24,N(2.05,0.44,0,0.34,0,-Math.PI/2-0.24,-Math.PI/2)}else if(u.style==="hybrid14"){Bn([{x:2.7,w:0.07,y0:0.16,y1:0.3},{x:2.3,w:0.1,y0:0.22,y1:0.42},{x:1.8,w:0.15,y0:0.34,y1:0.6},{x:1.25,w:0.2,y0:0.4,y1:0.7},{x:0.8,w:0.27,y0:0.4,y1:0.76}],x,f,o);let O=I(1.85,0.022,0.12,1.62,0.635,0,E,f,!1);O.rotation.z=-0.2,N(1.95,0.545,0,0.26,0,-Math.PI/2-0.2,-Math.PI/2)}else{let O=C?0.42:0.27;Bn([{x:u.noseTip,w:0.085,y0:O-0.07,y1:O+0.07},{x:2.3,w:0.11,y0:O-0.02,y1:O+0.18},{x:1.8,w:0.14,y0:0.34,y1:0.58},{x:1.25,w:0.19,y0:0.38,y1:0.68},{x:0.78,w:0.27,y0:0.4,y1:0.76}],x,f,o);let J=I(1.95,0.024,0.13,1.72,C?0.605:0.585,0,E,f,!1);J.rotation.z=C?-0.16:-0.2;let Y=I(1.95,0.02,0.035,1.72,C?0.59:0.57,0.085,M,f,!1);if(Y.rotation.z=J.rotation.z,N(2,C?0.575:0.535,0,0.27,0,-Math.PI/2+J.rotation.z,-Math.PI/2),B){for(let be of[-1,1]){let me=I(0.42,0.16,0.02,1.05,0.3,be*0.3,_,f,!1);me.rotation.y=be*0.4;let Te=I(0.3,0.12,0.02,0.72,0.28,be*0.38,_,f,!1);Te.rotation.y=be*-0.3}q([2.05,0.56,0],[2.05,0.72,0],0.012,S),q([2.05,0.72,0],[2.22,0.72,0],0.01,S);let ne=I(0.16,0.07,0.02,1.35,0.72,0,A,f,!1);ne.rotation.z=0.1}}if(Bn([{x:0.95,w:u.bodyHalf-0.07,y0:0.3,y1:0.78},{x:0.45,w:u.bodyHalf-0.01,y0:0.26,y1:0.82},{x:-0.15,w:u.bodyHalf+0.01,y0:0.26,y1:0.84},{x:-0.75,w:u.bodyHalf-0.03,y0:0.3,y1:0.86}],x,f,o),u.sidepod!=="none"){let O=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5,J=u.sidepod==="wide"?0.3:u.sidepod==="rad"?0.28:0.26;for(let Y of[-1,1]){let ne=Bn([{x:0.72,w:J-0.06,y0:0.3,y1:0.66},{x:0.25,w:J,y0:0.24,y1:0.72},{x:-0.45,w:J-0.01,y0:0.24,y1:0.74},{x:-1.25,w:J-0.08,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],x,f,o);ne.position.z=Y*O;let be=I(2.3,0.2,0.02,-0.5,0.36,Y*(O+J-0.015),M,f,!1);be.rotation.z=0.02;let me=I(1.85,0.075,0.02,-0.38,0.58,Y*(O+J-0.005),E,f,!1);me.rotation.z=-0.035;let Te=u.sidepod==="sculpted"?0.36:0.3,rt=I(0.1,Te,J*1.25,0.74,0.5,Y*O,_);if(rt.rotation.z=-0.08,I(0.05,0.035,J*1.32,0.76,0.5+Te/2,Y*O,E,f,!1),I(0.16,0.02,0.03,0.72,0.5,Y*O,A,f,!1),u.sidepod==="rad")for(let Ue=0;Ue<4;Ue++)I(0.02,0.02,J*1.2,0.8,0.4+Ue*0.07,Y*O,L,f,!1);let Ce=B||u.style==="hybrid14"?5:3;for(let Ue=0;Ue<Ce;Ue++){let Qe=I(0.3,0.016,J*1.05,-0.42-Ue*0.19,0.735,Y*O,_,f,!1);Qe.rotation.z=0.18}if(u.chimneys){let Ue=I(0.3,0.22,0.05,-0.85,0.8,Y*(O+0.12),A,f,!1);Ue.rotation.z=0.25;let Qe=I(0.34,0.025,0.3,-1.35,0.72,Y*(O+0.1),v,f,!1);Qe.rotation.z=0.2}if(N(-0.15,0.5,Y*(O+J+0.02),0.34,Y>0?0:Math.PI),u.barge){let Ue=I(0.55,0.3,0.025,0.95,0.42,Y*0.7,_);Ue.rotation.y=Y*0.35;let Qe=I(0.4,0.22,0.02,0.78,0.38,Y*0.6,A,f,!1);Qe.rotation.y=Y*0.5}if(B)I(0.4,0.02,0.22,0.55,0.74,Y*(O+0.18),A,f,!1).rotation.set(Y*0.15,Y*-0.25,0.12)}}if(Bn([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:u.tailX+0.32,w:0.1,y0:0.44,y1:0.7}],x,f,o),u.fin)P(`fin-${l}`,[[-0.72,0.92],[-1.5,1.02],[u.tailX+0.4,0.98],[u.tailX+0.4,0.68],[-1.4,0.8],[-0.72,0.8]],0.035,E,-0.0175);if(u.gills)for(let O of[-1,1])for(let J=0;J<4;J++){let Y=I(0.26,0.018,0.02,-1.05-J*0.24,0.8-J*0.03,O*(0.27-J*0.028),_,f,!1);Y.rotation.z=0.3}if(u.airbox==="tall")Bn([{x:-0.3,w:0.14,y0:0.84,y1:1.32},{x:-0.58,w:0.16,y0:0.82,y1:1.34},{x:-0.85,w:0.12,y0:0.82,y1:1.18}],E,f,o),R(0.15,-0.28,1.16,0,_,0.35,1.05,0.95);else if(u.airbox==="small")Bn([{x:-0.4,w:0.13,y0:0.84,y1:1.02},{x:-0.7,w:0.14,y0:0.82,y1:1},{x:-0.95,w:0.11,y0:0.82,y1:0.94}],A,f,o),R(0.11,-0.38,0.94,0,_,0.35,0.8,1.1);else if(u.airbox==="modern"){Bn([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],A,f,o),R(0.16,-0.3,1,0,_,0.32,0.78,1.05);let O=new ie(Rn("airbox-lip",()=>new ei(0.155,0.018,8,26)),E);O.position.set(-0.31,1,0),O.rotation.y=Math.PI/2,O.scale.set(1,0.8,1),f.add(O),I(0.2,0.05,0.3,-0.55,1.19,0,E,f,!1);for(let J of[-1,1])I(0.16,0.07,0.07,-0.48,1.08,J*0.24,E,f,!1),q([-0.7,1.1,J*0.1],[-0.78,1.3,J*0.12],0.008,_)}}let oe=I(1.05,0.1,0.52,K+0.16,u.openFace?Math.min(0.8,u.helmetY-0.14):u.helmetY-0.14,0,_);if(oe.rotation.z=0.03,I(0.34,0.24,0.44,K-0.4,u.helmetY-0.12,0,A),u.windscreen){let B=I(0.03,0.2,0.42,K+0.52,u.helmetY-0.02,0,V,f,!1);B.rotation.z=-0.5}if(u.rollbar)q([K-0.42,u.helmetY-0.18,-0.2],[K-0.5,u.helmetY+0.22,0],0.028,L),q([K-0.42,u.helmetY-0.18,0.2],[K-0.5,u.helmetY+0.22,0],0.028,L);let he=new Lt;f.add(he);let xe=u.openFace?m("#e8e2d4",0.8):p(h.suit,0.62),ue=p(h.helmet,0.22),Se=p(h.helmetStripe,0.3),fe=m(h.gloves,0.75),Ge=(B,C,T,O,J,Y=1,ne=1,be=1)=>{let me=new ie(Rs,J);return me.scale.set(B*Y,B*ne,B*be),me.position.set(C,T,O),me.castShadow=!o,he.add(me),me};Ge(0.24,K-0.08,u.helmetY-0.3,0,xe,1.25,0.95,1.15);let we=[];for(let B of[-1,1]){Ge(0.11,K-0.02,u.helmetY-0.2,B*0.24,xe,1,0.85,1);let C=[K+0.16,u.helmetY-0.3,B*0.27];q([K-0.02,u.helmetY-0.22,B*0.24],C,0.058,xe,he);let T=new ie(_o,xe);if(T.castShadow=!o,f.add(T),we.push({mesh:T,elbow:new H(...C),side:B}),h.pattern!=="plain"&&!u.openFace)q([K-0.02,u.helmetY-0.18,B*0.25],[C[0],C[1]+0.035,C[2]],0.02,Se,he)}if(!u.openFace){let B=I(0.3,0.16,0.34,K+0.08,u.helmetY-0.26,0,Se,he,!1);B.rotation.z=0.35;for(let C of[-1,1]){let T=I(0.34,0.05,0.07,K+0.02,u.helmetY-0.2,C*0.1,_,he,!1);T.rotation.z=0.5}}let _t=Ge(0.185,K,u.helmetY,0,ue,1.12,0.95,0.92);if(_t.castShadow=!o,h.pattern==="stripe"||h.pattern==="band"){let B=new ie(Rn("helmet-band",()=>new ei(0.185,h.pattern==="band"?0.07:0.042,8,22,Math.PI)),Se);B.position.set(K,u.helmetY,0),B.scale.set(1.12,0.95,1.7),he.add(B)}else if(h.pattern==="split"){let B=Ge(0.188,K,u.helmetY+0.004,0.055,Se,1.12,0.95,0.62);B.castShadow=!1}if(u.openFace){Ge(0.13,K+0.1,u.helmetY-0.04,0,m("#c89878",0.7),0.85,0.9,0.9);let B=I(0.1,0.07,0.26,K+0.15,u.helmetY+0.03,0,V,he,!1);B.rotation.z=-0.1,I(0.3,0.035,0.34,K-0.02,u.helmetY+0.03,0,_,he,!1)}else{let B=I(0.16,0.09,0.27,K+0.15,u.helmetY+0.03,0,V,he,!1);B.rotation.z=-0.18;let C=I(0.02,0.025,0.24,K+0.2,u.helmetY+0.085,0,m("#dfe8f2",0.25),he,!1);C.rotation.z=-0.18,I(0.14,0.07,0.2,K+0.14,u.helmetY-0.11,0,ue,he,!1)}let Mt=u.openFace?0.2:0.165,Me=new H(K+0.5,u.helmetY-0.13,0),pe=new Lt;pe.position.copy(Me),pe.rotation.z=-0.1,f.add(pe);let je=new ie(Rn(`steer-${Mt}`,()=>new ei(Mt,u.openFace?0.017:0.026,10,28)),u.openFace?m("#5a3a22",0.6):_);je.rotation.y=Math.PI/2,je.scale.set(1,0.84,1),je.castShadow=!o,pe.add(je);let it=[],ze=null;if(!u.openFace){I(0.035,0.045,Mt*1.72,0,-0.01,0,A,pe,!1),I(0.035,Mt*0.95,0.05,0,-Mt*0.42,0,A,pe,!1),I(0.05,0.13,0.21,0.005,0.01,0,A,pe,!1);let B=document.createElement("canvas");B.width=256,B.height=160;let C=B.getContext("2d"),T=new Oi(B);T.colorSpace=Ln,T.anisotropy=4,ze={canvas:B,ctx:C,tex:T,key:""};let O=new ie(kc,new Mn({map:T,toneMapped:!1}));O.scale.set(0.185,0.115,1),O.position.set(-0.022,0.012,0),O.rotation.y=-Math.PI/2,pe.add(O);for(let Y=0;Y<10;Y++){let ne=Y<5?"#2fbf71":Y<8?"#ffd12e":"#e10600",be=new ye({color:"#1c1c22",emissive:new De(ne),emissiveIntensity:0.06,roughness:0.4}),me=new ie(Rs,be);me.scale.setScalar(0.0115),me.position.set(-0.038,0.082,(Y-4.5)*0.0195),pe.add(me),it.push(be)}["#e10600","#ffd12e","#2fbf71","#3671c6","#f47600","#e8e4da"].forEach((Y,ne)=>{let be=ne%2===0?-1:1,me=new ie(Rs,m(Y,0.45));me.scale.set(0.012,0.012,0.016),me.position.set(-0.024,0.045-Math.floor(ne/2)*0.042,be*0.128),pe.add(me)});for(let Y of[-1,1]){let ne=new ie(_o,S);ne.scale.set(0.034,0.02,0.034),ne.rotation.z=Math.PI/2,ne.position.set(-0.02,-0.062,Y*0.075),pe.add(ne)}}else I(0.03,0.035,Mt*1.8,0,0,0,m("#5a3a22",0.6),pe,!1),I(0.03,Mt*1.5,0.035,0,0,0,m("#5a3a22",0.6),pe,!1);q([K+0.52,u.helmetY-0.14,0],[K+0.74,u.helmetY-0.26,0],0.028,S);for(let B of[-1,1]){let C=new ie(Rs,u.openFace?m("#7a5a3a",0.75):fe);C.scale.set(0.042,0.056,0.044),C.position.set(-0.015,0.035,B*Mt*0.94),C.castShadow=!o,pe.add(C);let T=new ie(Rs,xe);T.scale.set(0.034,0.042,0.036),T.position.set(-0.075,0.02,B*Mt*0.9),pe.add(T)}if(u.halo){let B=[new H(-0.52,0.86,-0.3),new H(-0.28,1.02,-0.42),new H(0.22,1.06,-0.44),new H(0.62,1,-0.3),new H(0.78,0.92,0),new H(0.62,1,0.3),new H(0.22,1.06,0.44),new H(-0.28,1.02,0.42),new H(-0.52,0.86,0.3)],C=new ie(Rn("halo",()=>new Oa(new Pa(B),42,0.04,10)),A);C.castShadow=!o,f.add(C);for(let O of[-1,1])P("halo-fairing",[[-0.5,0.9],[-0.26,1.07],[0.24,1.11],[0.6,1.04],[0.58,0.98],[0.22,1.02],[-0.28,0.98],[-0.48,0.86]],0.03,x,O*0.452-0.015);let T=I(0.3,0.3,0.05,0.86,0.78,0,x);T.rotation.z=-0.62}for(let B of[-1,1]){let C=u.openFace?0.42:0.52;if(q([K+0.62,u.helmetY-0.14,B*(u.bodyHalf-0.02)],[K+0.7,u.helmetY-0.04,B*C],0.014,_),u.mirrors==="round"){let T=R(0.055,K+0.7,u.helmetY-0.02,B*(C+0.02),L,0.45,1,1);T.castShadow=!1}else I(0.055,0.095,0.175,K+0.72,u.helmetY-0.01,B*(C+0.02),x,f,!1),I(0.016,0.078,0.155,K+0.69,u.helmetY-0.01,B*(C+0.02),m("#a9c4d8",0.08),f,!1)}let yt=new Lt;f.add(yt);let At=null;if(u.fw!=="none"){let B=u.noseTip-0.18,C=u.fwW/2,T=u.fw==="small"||u.fw==="simple"?2:u.fw==="standard"?3:4;for(let O=0;O<T;O++){let J=u.fwW-O*0.14,Y=I(0.5-O*0.07,0.03,J,B-O*0.1,0.09+O*0.075,0,O===0?A:O===T-1?E:v,yt);Y.rotation.z=-0.04+O*0.17}for(let O of[-1,1]){let J=I(0.46,0.025,0.3,B,0.13,O*(C-0.12),A,yt,!1);if(J.rotation.x=O*-0.38,O===1)At=J;yt.add(P(`fw-ep-${l}`,[[B-0.34,0.05],[B+0.3,0.05],[B+0.3,0.28],[B-0.05,0.37],[B-0.34,0.29]],0.03,v,O*C-0.015));for(let Y=0;Y<3;Y++){let ne=I(0.3,0.016,0.02,B-0.02,0.16+Y*0.07,O*(C+0.012),_,yt,!1);ne.rotation.z=0.22}if(T>=3)I(0.26,0.022,0.32,B-0.12,0.36,O*(C-0.18),A,yt,!1).rotation.set(O*0.12,O*-0.2,0.3),I(0.2,0.02,0.16,B+0.05,0.3,O*(C-0.05),E,yt,!1).rotation.set(O*0.3,0,0.15);q([B,0.13,O*0.1],[u.noseTip-0.05,0.28,O*0.05],0.022,_)}}let pt;if(u.rw==="none"||u.rw==="lip"){if(u.rw==="lip"){let B=I(0.22,0.025,u.rwW,u.tailX+0.08,u.rwY,0,x);B.rotation.z=0.3}pt=new ie(Xn,_),pt.scale.set(0.001,0.001,0.001),pt.visible=!1,f.add(pt)}else{let B=u.tailX+0.16;if(u.beam)for(let O=0;O<2;O++){let J=I(0.28-O*0.05,0.032,u.rwW*0.92,B+0.02-O*0.07,0.56+O*0.11,0,A);J.rotation.z=0.3+O*0.12}let C=I(0.42,0.04,u.rwW,B,u.rwY-0.08,0,v);C.rotation.z=0.34,pt=new ie(Rn(`drs-${u.rwW}`,()=>new Be(0.36,0.035,u.rwW)),v),pt.position.set(B-0.16,u.rwY+0.04,0),pt.rotation.z=0.42,pt.castShadow=!o,f.add(pt);let T=new ie(Xn,E);if(T.scale.set(0.02,0.055,u.rwW),T.position.set(-0.18,0.03,0),pt.add(T),!u.drs){let O=new ie(Xn,_);O.scale.set(0.001,0.001,0.001),O.visible=!1,f.add(O),pt=O}if(q([B+0.24,0.66,0],[B,u.rwY-0.08,0],0.045,_),u.drs)I(0.2,0.12,0.14,B-0.06,u.rwY-0.02,0,_,f,!1);for(let O of[-1,1]){P(`rw-ep-${l}`,[[B+0.3,u.rwY-0.46],[B-0.32,u.rwY-0.38],[B-0.32,u.rwY+0.16],[B+0.08,u.rwY+0.14],[B+0.3,u.rwY-0.12]],0.03,x,O*(u.rwW/2+0.005)-0.015);for(let Y=0;Y<3;Y++){let ne=I(0.38,0.018,0.02,B-0.1,u.rwY-0.28+Y*0.09,O*(u.rwW/2+0.028),_,f,!1);ne.rotation.z=0.25}let J=I(0.5,0.06,0.015,B-0.02,u.rwY+0.08,O*(u.rwW/2+0.025),E,f,!1);if(J.rotation.z=0.06,N(B-0.02,u.rwY-0.08,O*(u.rwW/2+0.034),0.28,O>0?0:Math.PI),u.rw==="high")q([u.rearX-0.55,0.55,O*0.18],[B-0.05,u.rwY-0.1,O*0.3],0.03,S)}}if(u.exhaust==="side")for(let B of[-1,1])q([1.5,0.5,B*0.3],[-0.6,0.44,B*0.36],0.045,L),q([-0.6,0.44,B*0.36],[-1.7,0.5,B*0.24],0.05,L);else if(u.exhaust==="trumpet")for(let B of[-1,1])q([-0.7,0.6,B*0.24],[-1.8,0.52,B*0.2],0.04,L);else{let B=new ie(Rn("exhaust",()=>new pn(0.055,0.068,0.24,12)),S);if(B.rotation.z=Math.PI/2,B.position.set(u.tailX+0.24,0.62,0),f.add(B),u.exhaust==="modern"||u.exhaust==="turbo")for(let C of[-1,1]){let T=new ie(Rn("wastegate",()=>new pn(0.026,0.03,0.18,8)),L);T.rotation.z=Math.PI/2,T.position.set(u.tailX+0.26,0.56,C*0.11),f.add(T)}if(u.exhaust==="rear"){let C=B.clone();C.position.z=0.14,B.position.z=-0.14,f.add(C)}}let Ee=new ye({color:"#550000",emissive:new De("#ff0000"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o});if(u.floor!=="none")I(0.06,0.24,0.13,u.tailX+0.02,0.52,0,Ee,f,!1);else R(0.045,u.tailX+0.06,0.55,0,Ee,0.6,1,1);let Ne=`tyre-mat-${u.tyre}-${o}`,z=bi.get(Ne);if(!z)z=new ye({map:x1(u.tyre),roughness:0.72,metalness:0.02,envMapIntensity:o?0.35:0.7,transparent:o,opacity:o?0.3:1,depthWrite:!o}),bi.set(Ne,z);let Ve=m("#8f96a3",0.3),Ae=[],tt=[],Le=[],bt=[],Ke=[[u.frontX,-1,!0],[u.frontX,1,!0],[u.rearX,-1,!1],[u.rearX,1,!1]];for(let[B,C,T]of Ke){let O=T?u.tyreRF:u.tyreRR,J=T?u.tyreWF:u.tyreWR,Y=J/2,ne=new Lt;ne.position.set(B,O,C*(u.halfW-Y));let be=new Lt;ne.add(be);let me=Rn(`tyre-${O}-${J}`,()=>{let mt=[new Re(O*0.52,-Y),new Re(O*0.86,-Y),new Re(O*0.985,-Y*0.82),new Re(O,-Y*0.45),new Re(O,Y*0.45),new Re(O*0.985,Y*0.82),new Re(O*0.86,Y),new Re(O*0.52,Y)];return new fo(mt,40)}),Te=new ie(me,z);Te.rotation.x=Math.PI/2,Te.castShadow=!o,be.add(Te);let rt=C*(Y+0.004);if(u.rim==="spoke"){let mt=new ie(Rn(`rimring-${O}`,()=>new ei(O*0.54,0.028,8,28)),L);mt.position.z=rt,be.add(mt);for(let vt=0;vt<12;vt++){let X=new ie(Xn,L);X.scale.set(0.012,O*1.04,0.012),X.position.z=rt,X.rotation.z=vt/12*Math.PI*2,be.add(X)}let ht=new ie(Rs,L);ht.scale.set(0.07,0.07,0.05),ht.position.z=rt,be.add(ht)}else{let mt=new ie(Rn(`rim-${O}-${J}`,()=>new pn(O*0.54,O*0.54,J*0.92,28)),u.rim==="cover"?A:Ve);if(mt.rotation.x=Math.PI/2,be.add(mt),u.rim==="cover"){let vt=new ie(Rn(`coverring-${O}`,()=>new ei(O*0.4,0.02,8,32)),E);vt.position.z=rt,be.add(vt);let X=new ie(Xn,E);X.scale.set(0.07,O*0.95,0.02),X.position.z=rt,be.add(X)}else for(let vt=0;vt<5;vt++){let X=new ie(Xn,u.rim==="steel"?Ve:A);X.scale.set(0.07,O*1.02,0.035),X.position.z=rt,X.rotation.z=vt/5*Math.PI*2,be.add(X)}let ht=new ie(Rn("hubnut",()=>new pn(0.062,0.062,0.06,6)),E);ht.rotation.x=Math.PI/2,ht.position.z=C*(Y+0.02),be.add(ht)}if(u.tyre!=="tread"){let mt=new ye({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),ht=new ie(Rn(`ring-${O}`,()=>new ei(O*0.8,0.018,8,40)),mt);ht.position.z=C*(Y+0.002),be.add(ht),bt.push(mt)}let Ce=new ye({color:"#1a0500",emissive:new De("#ff4400"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Ue=new ie(Rn("brakedisc",()=>new pn(0.13,0.13,0.05,16)),Ce);if(Ue.rotation.x=Math.PI/2,Ue.position.z=C*(Y-0.05),ne.add(Ue),Le.push(Ce),u.fw!=="none"){let mt=I(T?0.36:0.28,T?0.36:0.3,0.14,B+0.05,O+0.02,C*(u.halfW-J-0.06),_);mt.rotation.z=-0.06,I(0.2,0.2,0.03,B+0.22,O+0.04,C*(u.halfW-J-0.06),A,f,!1)}if(f.add(ne),tt.push(be),T)Ae.push(ne);let Qe=O,ct=C*(u.halfW-J+0.04),Xe=C*(u.bodyHalf-0.06);if(u.openFace)q([B+0.3,Qe+0.12,Xe],[B,Qe+0.14,ct],0.024,S),q([B-0.3,Qe+0.12,Xe],[B,Qe+0.14,ct],0.024,S),q([B+0.32,Qe-0.14,Xe],[B,Qe-0.12,ct],0.024,S),q([B-0.32,Qe-0.14,Xe],[B,Qe-0.12,ct],0.024,S);else y([B+0.34,Qe+0.15,Xe],[B+0.04,Qe+0.17,ct]),y([B-0.34,Qe+0.15,Xe],[B-0.04,Qe+0.17,ct]),y([B+0.36,Qe-0.15,Xe],[B+0.04,Qe-0.13,ct],0.11,0.032),y([B-0.36,Qe-0.15,Xe],[B-0.04,Qe-0.13,ct],0.11,0.032),q([B+(T?0.18:-0.2),Qe+0.42,C*0.24],[B,Qe+0.18,ct],0.02,S),q([B-0.3,Qe+0.02,Xe],[B-0.06,Qe,ct],0.018,S)}if(c!=="classic"){let B=u.style==="classic50"||u.style==="cigar60",C=u.style==="wedge70"||u.style==="turbo80",T=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5,O=u.sidepod==="wide"?0.3:u.sidepod==="rad"?0.28:0.26,J=B?0.3:T+O-0.005,Y=u.style==="cigar60"?1.15:B?1.7:2.25,ne=u.style==="cigar60"?-0.32:B?0.05:-0.48,be=B?0.36:0.3,me=B?0.72:0.7,Te=u.style==="hybrid14"?1.5:B?1.1:C?1.62:1.68,rt=u.style==="classic50"?0.78:u.style==="cigar60"?0.71:C?0.535:u.style==="hybrid14"?0.64:0.6,Ce=B?-0.06:C?-0.24:-0.2,Ue=B?1.7:C?1.6:1.55,Qe=u.style!=="cigar60",ct=B?-1.35:-1.38,Xe=B?0.72:0.905,mt=B?0.18:0.14,ht=B?0.95:1.3,vt=(et,ot,Rt,Et,en,tn,rn,Yn=0,os=0,Cs=0)=>{let as=I(et,ot,Rt,Et,en,tn,rn,f,!1);return as.rotation.set(Yn,os,Cs),as},X=(et,ot,Rt,Et,en,tn=0,rn=0)=>vt(et,0.024,ot,Te+Rt,rt+Rt*Ce+tn,Et,en,0,rn,Ce),Pe=(et,ot,Rt,Et,en,tn=0,rn=0)=>{if(Qe)vt(et,0.024,ot,ct+Rt,Xe+Rt*mt+tn,Et,en,0,rn,mt)},_e=(et,ot,Rt,Et,en)=>{for(let tn of[-1,1])vt(et,ot,0.028,Rt,Et,tn*J,en)},ve=(et,ot,Rt,Et=0)=>{for(let en of[-1,1])P(`pat-${et}`,ot,0.028+Et,Rt,en*J-0.014-Et/2)},$e=ne-Y/2,Ye=ne+Y/2;if(c==="twin"){let et=B?0.115:0.07,ot=B?0.095:0.075;X(Ue,B?0.09:0.07,0,0,x,0.014),Pe(ht,B?0.09:0.07,0,0,x,0.014);for(let Rt of[-1,1])X(Ue*0.86,ot,-0.06,Rt*et,E),Pe(ht,ot,0,Rt*et,E);_e(Y,0.055,ne,B?0.64:0.66,E),_e(Y,0.04,ne,B?0.55:0.575,v)}else if(c==="diagonal"){let et=B?$e:-1.325,ot=B?Ye:0.625;ve(`diag-main-${l}`,[[et,me],[et+0.45,me],[ot-0.35,be],[ot-0.8,be]],E),ve(`diag-wing-${l}`,[[ot-0.55,me],[ot-0.36,me],[ot,be+0.1],[ot-0.19,be+0.1]],v);let Rt=B?0.42:C?0.44:0.16;X(B||C?0.26:0.22,Rt,0.34,0,E,0.02,0.52),X(0.2,Rt*1.08,-0.08,0,v,0.02,0.52),Pe(0.24,B?0.34:0.36,0.05,0,E,0.02,0.52)}else if(c==="retro"){let et=(be+me)/2;_e(Y,0.11,ne,me-0.055,E),_e(Y,0.07,ne,et+0.015,v),_e(Y,0.11,ne,be+0.085,E);let ot=B?[0.4,0.44,0.48]:C?[0.5,0.56,0.62]:[0.2,0.24,0.28];X(0.16,ot[0],0.44,0,E,0.012),X(0.14,ot[1],0.16,0,v,0.012),X(0.16,ot[2],-0.14,0,E,0.012),Pe(0.18,B?0.36:0.4,0.1,0,v,0.012),Pe(0.14,B?0.32:0.36,-0.16,0,E,0.012)}else if(c==="split"){_e(Y,B?0.32:0.3,ne,B?0.46:0.42,v),_e(Y,0.055,ne,B?0.655:0.6,E);let et=B?0.24:C?0.3:0.11,ot=B?0.12:C?0.15:0.057;X(Ue*0.88,et,-0.04,-ot,E,0.002),X(Ue*0.88,et,-0.04,ot,v,0.002);let Rt=B?0.2:0.2;Pe(ht,Rt,0,-Rt/2,E,0.002),Pe(ht,Rt,0,Rt/2,v,0.002)}else if(c==="chevron"){let et=(be+me)/2,ot=B?$e:-1.3,Rt=B?Ye:0.35;ve(`chev-main-${l}`,[[ot,me],[Rt,et],[ot,be],[ot,be+0.14],[ot+0.75,et],[ot,me-0.14]],E),ve(`chev-wing-${l}`,[[ot,me-0.08],[ot+0.95,et],[ot,be+0.08],[ot,be+0.16],[ot+0.38,et],[ot,me-0.16]],v,0.004);let Et=B?0.66:C?0.6:0.46,en=B?0.14:0.09,tn=B?0.15:C?0.14:0.075;for(let rn of[-1,1])if(vt(Et,0.024,en,Te+0.12,rt+0.12*Ce+0.01,rn*tn,E,rn*0.3,rn*0.52,Ce),vt(Et*0.8,0.024,en*0.8,Te-0.34,rt-0.34*Ce+0.01,rn*tn*0.9,v,rn*0.3,rn*0.52,Ce),Qe)vt(Et*0.85,0.024,en,ct+0.05,Xe+0.05*mt+0.01,rn*tn*0.95,E,rn*0.34,rn*0.52,mt)}}if(!o){let B=Wc("blob",128,64,(J)=>{let Y=J.createRadialGradient(64,32,4,64,32,62);Y.addColorStop(0,"rgba(0,0,0,0.5)"),Y.addColorStop(0.72,"rgba(0,0,0,0.28)"),Y.addColorStop(1,"rgba(0,0,0,0)"),J.fillStyle=Y,J.save(),J.translate(64,32),J.scale(1,0.5),J.translate(-64,-32),J.fillRect(0,-32,128,128),J.restore()}),C="blob-mat",T=bi.get("blob-mat");if(!T)T=new Mn({map:B,transparent:!0,depthWrite:!1}),bi.set("blob-mat",T);let O=new ie(kc,T);O.scale.set(u.noseTip-u.tailX+0.5,u.halfW*2+0.45,1),O.rotation.x=-Math.PI/2,O.position.set((u.noseTip+u.tailX)/2,0.012,0),O.renderOrder=1,f.add(O)}return{group:d,proc:f,glbWheels:[],glbSpin:0,colors:{body:t,stripe:i,wing:s,ghost:o},frontWheels:Ae,extraFront:Ae,extraSpin:tt,allWheels:[],steering:pe,forearms:we,wheelR:Mt,wheelCentre:Me,driverBody:he,shiftLights:it,dash:ze,frontWing:yt,fwFlap:At,drsFlap:pt,brakeGlow:Le,rainLight:Ee,compoundRings:bt}}function cn(t,i=1,s=256){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d");t(a,s);let l=new Oi(o);return l.wrapS=l.wrapT=sr,l.repeat.set(i,i),l.anisotropy=8,l.colorSpace=Ln,l}function Ui(t,i,s,o=0,a=0.08,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),d=[],f=0;for(let m=0;m<c;m++){let x=t[m],E=t[(m+1)%c],v=t[(m-1+c)%c],M=E[0]-v[0],_=E[1]-v[1],A=Math.hypot(M,_)||1;M/=A,_/=A;let S=-_,L=M,V=x[0]+S*o,I=x[1]+L*o,R=s+(l?l[m]??0:0);h.set([V+S*i,R,I+L*i],m*6),h.set([V-S*i,R,I-L*i],m*6+3),u.set([f*a,1],m*4),u.set([f*a,0],m*4+2),f+=Math.hypot(E[0]-x[0],E[1]-x[1]);let q=(m+1)%c;d.push(m*2,q*2,m*2+1,m*2+1,q*2,q*2+1)}let p=new Xt;return p.setAttribute("position",new $t(h,3)),p.setAttribute("uv",new $t(u,2)),p.setIndex(d),p.computeVertexNormals(),p}function rs(t,i,s,o,a){let l=document.createElement("canvas");l.width=512,l.height=Math.max(64,Math.min(256,Math.round(512*a/o)));let c=l.getContext("2d");c.fillStyle=i,c.fillRect(0,0,l.width,l.height),c.strokeStyle=s,c.lineWidth=Math.max(4,l.height*0.045),c.strokeRect(c.lineWidth,c.lineWidth,l.width-c.lineWidth*2,l.height-c.lineWidth*2),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=l.height*0.54;c.font=`bold ${h}px sans-serif`;while(c.measureText(t).width>l.width*0.88&&h>12)h*=0.9,c.font=`bold ${h}px sans-serif`;c.fillText(t,l.width/2,l.height/2+h*0.04);let u=new Oi(l);return u.colorSpace=Ln,u.anisotropy=8,new ie(new fn(o,a),new ye({map:u,roughness:0.55}))}function v1(t,i,s){let o=t.length,a=new Float32Array(o*4*3),l=new Float32Array(o*4*2),c=[],h=0;for(let d=0;d<o;d++){let f=t[d],p=t[(d+1)%o],m=t[(d-1+o)%o],x=p[0]-m[0],E=p[1]-m[1],v=Math.hypot(x,E)||1;x/=v,E/=v;let M=-E,_=x,A=i[d]??0,S=s+Math.min(26,A*1.1);a.set([f[0]+M*s,A-0.04,f[1]+_*s],d*12),a.set([f[0]+M*S,-0.12,f[1]+_*S],d*12+3),a.set([f[0]-M*s,A-0.04,f[1]-_*s],d*12+6),a.set([f[0]-M*S,-0.12,f[1]-_*S],d*12+9);let L=h*0.045;l.set([L,1,L,0,L,1,L,0],d*8),h+=Math.hypot(p[0]-f[0],p[1]-f[1]);let V=(d+1)%o;c.push(d*4,V*4,d*4+1,d*4+1,V*4,V*4+1),c.push(d*4+2,d*4+3,V*4+2,d*4+3,V*4+3,V*4+2)}let u=new Xt;return u.setAttribute("position",new $t(a,3)),u.setAttribute("uv",new $t(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function E1(t,i,s,o,a){let l=t.length,c=[],h=[],u=[],d=0,f=(m)=>{let x=(m%l+l)%l,E=t[x],v=t[(x+1)%l],M=t[(x-1+l)%l],_=v[0]-M[0],A=v[1]-M[1],S=Math.hypot(_,A)||1;return _/=S,A/=S,[E[0]-A*s,i[x]??0,E[1]+_*s]};for(let m=0;m<l;m++){let[x,E,v]=f(m);c.push(x,E-0.05,v,x,E+o,v),h.push(d*0.14,0,d*0.14,1);let M=t[m],_=t[(m+1)%l];d+=Math.hypot(_[0]-M[0],_[1]-M[1]);let A=(m+1)%l,S=m<l*0.055||m>l*0.945;if(a&&S)continue;u.push(m*2,A*2,m*2+1,m*2+1,A*2,A*2+1)}let p=new Xt;return p.setAttribute("position",new Dt(c,3)),p.setAttribute("uv",new Dt(h,2)),p.setIndex(u),p.computeVertexNormals(),p}var S1=["#2fbf71","#ffd12e","#e10600"];function wf(t,i,s,o,a,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),d=[],f=new De;for(let m=0;m<c;m++){let x=t[m],E=t[(m+1)%c],v=t[(m-1+c)%c],M=E[0]-v[0],_=E[1]-v[1],A=Math.hypot(M,_)||1;M/=A,_/=A;let S=-_,L=M,V=i[m]??0,I=x[0]+S*V,R=x[1]+L*V,q=(o[m]??0)+0.1,y=s[m]??0,P=l&&y===0?0:a;h.set([I+S*P,q,R+L*P],m*6),h.set([I-S*P,q,R-L*P],m*6+3),f.set(S1[y]??"#2fbf71"),u.set([f.r,f.g,f.b],m*6),u.set([f.r,f.g,f.b],m*6+3);let N=(m+1)%c;d.push(m*2,N*2,m*2+1,m*2+1,N*2,N*2+1)}let p=new Xt;return p.setAttribute("position",new $t(h,3)),p.setAttribute("color",new $t(u,3)),p.setIndex(d),p}var Af=new Dn,Rf=new Dn,Cf=new Dn,T1=new H(0,1,0),w1=new H(0,0,1),A1=new H(1,0,0);function za(t,i,s,o){Af.setFromAxisAngle(T1,-i),Rf.setFromAxisAngle(w1,s),Cf.setFromAxisAngle(A1,o),t.quaternion.copy(Af).multiply(Rf).multiply(Cf)}var R1={day:{bg:"#9fc3e2",fog:[420,2100],hemi:1.28,sun:2.35,sunColor:"#fff2dd",exposure:1.03},sunset:{bg:"#3a2b3d",fog:[300,1550],hemi:0.58,sun:1.65,sunColor:"#ff9a4d",exposure:1.06},night:{bg:"#070a12",fog:[240,1250],hemi:0.32,sun:0.4,sunColor:"#bcd2ff",exposure:1.1}},sn={id:"generic",grassBase:"#3a5c31",grassSpeck:["#446a39","#33552d","#4d753f","#3a6034","#557f45","#2e4f2a"],grassBlade:["rgba(96,140,74,0.5)","rgba(38,66,34,0.55)"],grassWorn:"rgba(122,110,72,0.10)",ground:{dark:[0.74,0.86,0.7],light:[1.06,1.04,0.9],dry:[1.14,1.02,0.72],hill:[0.58,0.76,0.72],meadow:[1.1,1.08,0.78],rock:[0.82,0.8,0.76],dip:[0.66,0.8,0.66],apron:[0.94,1,0.88]},moundAmp:6.5,hillAmp:1,hillStart:0.8,treeDensity:1,pineShare:0.46,oakShare:0.34,treeH:1,treeOff:[30,130],canopy:["#3c6b38","#2f5c33","#4a7a3c","#5d8438","#35663a","#6b8a3c"],glbTint:["#ffffff","#e8f2e2","#d4e6cc","#cfe0c2","#e2ecc8","#f4ecd8","#e8d8b0"],leafDark:"#2f6636",leafGreen:"#478a3e",bushMul:1,rockMul:1,hedge:!0,hedgeCols:["#2e5c30","#356636","#2a522c","#3d7038"],tuftMul:1,tuftTint:["#ffffff","#d8ecc8","#b8d8a0","#e8e0b8","#c8e8c0","#f0e6c8"],patchCols:["#2c4f2a","#5d7a38","#7a7a48","#3a6034","#8a7a52","#6b8a3c","#97855f"],stripCols:["#2c4f2a","#7a9a52","#5d7a38","#a8a468"],skylineMul:1,skylineR:[0.92,1.3],skylineH:[16,58],skylinePalette:["#ffffff","#d8dee8","#c4cddc","#e6ddce","#bcc8d8","#d0d4da"],skylineMinDist:150,skylineGlow:1,hillTreeMul:1,hillTreeCols:["#2c5231","#355e36","#274a30","#3f6b3a"],nearBuildings:null,water:null,landmark:"none",palms:0,cactus:!1,floodCount:28,floodH:15,floodGlow:1,skyTop:"#4f86bd",skyHorizon:"#d7e5f0",fogDay:"#9fc3e2",hemiGround:"#3d4f36",kerb:"#c8102e",runoffTint:"#ffffff",paintedTint:"#ffffff",skirtTint:"#b9c4ae",hoardPalette:["#ffffff","#e8b4b0","#a9c6e8","#f2d492","#a8d8c8","#d8d5cc","#f0c8a0","#b8c4e0"]},Ga={grassBase:"#c2a878",grassSpeck:["#cdb287","#b39a68","#d8c096","#a98f5e","#e2cca4","#9c8455"],grassBlade:["rgba(150,128,84,0.45)","rgba(120,100,62,0.5)"],grassWorn:"rgba(160,138,96,0.16)",ground:{dark:[0.92,0.88,0.78],light:[1.08,1.04,0.92],dry:[1.14,1.06,0.86],hill:[0.98,0.9,0.74],meadow:[1.06,1,0.84],rock:[0.9,0.84,0.74],dip:[0.88,0.84,0.72],apron:[1.02,0.98,0.88]},canopy:["#6b7a42","#5d6e3a","#7a8448","#66743e"],glbTint:["#e8e0c0","#dcd2ac","#efe6c8","#d4c69c"],leafDark:"#55663a",leafGreen:"#6d7f44",hedge:!1,tuftTint:["#e8dcb4","#dcc898","#f0e4c0","#cdb884"],patchCols:["#b39a68","#cdb287","#a98f5e","#d8c096","#9c8455"],stripCols:["#bfa678","#d3ba8a","#a98f5e","#e0c89c"],skirtTint:"#d8c8a4",runoffTint:"#e8d8b0",paintedTint:"#d8e2d8"},dr={grassBase:"#46543e",grassSpeck:["#50604a","#3e4c38","#5a6a50","#46543e","#64745a","#384434"],grassBlade:["rgba(110,128,96,0.45)","rgba(52,64,48,0.5)"],grassWorn:"rgba(110,104,88,0.14)",ground:{dark:[0.8,0.86,0.78],light:[1.02,1.02,0.94],dry:[1.08,1.02,0.86],hill:[0.72,0.8,0.78],meadow:[1.04,1.04,0.9],rock:[0.86,0.86,0.84],dip:[0.74,0.82,0.76],apron:[0.96,1,0.92]},skirtTint:"#a8b09c",paintedTint:"#cfd8dc"},yo={grassBase:"#2f5c2e",grassSpeck:["#3a6e36","#28502a","#47803e","#326233","#528c44","#234826"],grassBlade:["rgba(84,140,70,0.55)","rgba(30,62,32,0.55)"],canopy:["#2e6634","#245c2e","#3a7a3c","#2f6e3a","#478544","#356e34"],leafDark:"#265c30",leafGreen:"#3c7f3a"},C1={generic:{...sn},"generic-dry":{...sn,id:"generic-dry",grassBase:"#5c6636",grassSpeck:["#6b753e","#4e5a30","#7a8448","#5c6636","#8a9252","#46522c"],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],treeDensity:0.75,moundAmp:8,skyTop:"#5a8fc0",skyHorizon:"#e2e2cc",fogDay:"#b4c8d4",hemiGround:"#4c4f34",skirtTint:"#c0c09c"},"generic-lush":{...sn,...yo,id:"generic-lush",treeDensity:1.25,pineShare:0.3,oakShare:0.45,moundAmp:8,fogDay:"#a8c4c8",skyHorizon:"#dcead8"},harbour:{...sn,...dr,id:"harbour",moundAmp:3,hillAmp:0.55,hillStart:0.95,treeDensity:0.32,pineShare:0.2,oakShare:0.5,treeH:0.8,treeOff:[24,70],bushMul:0.4,rockMul:0.3,hedge:!1,tuftMul:0.25,skylineMul:1.5,skylineR:[0.6,0.95],skylineH:[22,62],skylineMinDist:80,skylinePalette:["#f2e4cc","#e8d4b4","#f6ecd8","#e0c8a8","#efe0c4","#dcc4a0"],hillTreeMul:0.35,nearBuildings:{stepM:26,h:[17,40],palette:["#f4e8d0","#ecd8b8","#f8f0dc","#e4cba6","#f0dec0","#e8d0ac"]},water:{color:"#1d6f8a",boats:30},palms:26,floodCount:20,floodH:13,skyTop:"#3f83c4",skyHorizon:"#d8ecf2",fogDay:"#a8cadd",hemiGround:"#44503e",hoardPalette:["#ffffff","#f2d492","#a9c6e8","#e8b4b0","#d8d5cc","#f0c8a0"]},"marina-city":{...sn,...dr,id:"marina-city",moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.45,pineShare:0.1,oakShare:0.55,treeOff:[24,80],bushMul:0.6,rockMul:0.2,hedge:!0,tuftMul:0.4,skylineMul:1.7,skylineR:[0.55,0.95],skylineH:[38,105],skylineMinDist:85,skylinePalette:["#dfe8f2","#c8d6e6","#eef2f6","#b8cadd","#d4e0ee"],skylineGlow:1.9,hillTreeMul:0.15,nearBuildings:{stepM:30,h:[34,86],palette:["#e2eaf2","#ccd9e8","#f0f3f6","#bccfe2","#d8e4f0"]},water:{color:"#175d78",boats:16},palms:34,floodCount:40,floodH:17,floodGlow:1.7,skyTop:"#4a84bc",skyHorizon:"#d4e6ee",fogDay:"#a4c2d4",hemiGround:"#3c4a42",kerb:"#1d7a8c"},"neon-street":{...sn,...Ga,id:"neon-street",moundAmp:3,hillAmp:0.5,hillStart:1,treeDensity:0.22,pineShare:0.15,oakShare:0.4,treeOff:[24,70],bushMul:0.35,rockMul:0.4,tuftMul:0.2,skylineMul:1.6,skylineR:[0.55,0.95],skylineH:[34,95],skylineMinDist:85,skylinePalette:["#e8d8e2","#d4c4dc","#f2e4d4","#c4d2e4","#e6d4c2"],skylineGlow:2.1,hillTreeMul:0.1,nearBuildings:{stepM:30,h:[28,74],palette:["#ecdce4","#d8cce0","#f4e8d8","#ccd8ea","#e8d8c4"]},palms:30,floodCount:40,floodH:17,floodGlow:1.8,skyTop:"#5a8cc0",skyHorizon:"#ecdcc4",fogDay:"#c0c4c8",hemiGround:"#50483a"},street:{...sn,...dr,id:"street",moundAmp:3.5,hillAmp:0.55,hillStart:0.95,treeDensity:0.4,pineShare:0.25,oakShare:0.45,treeOff:[24,80],bushMul:0.5,rockMul:0.3,tuftMul:0.35,skylineMul:1.45,skylineR:[0.6,1],skylineH:[26,72],skylineMinDist:85,skylineGlow:1.4,hillTreeMul:0.25,nearBuildings:{stepM:28,h:[22,58],palette:["#e8e2d4","#d8d4c8","#f0ead8","#ccd4dc","#e2d8c2"]},floodCount:34,floodH:16,floodGlow:1.3,fogDay:"#aebfcc",hemiGround:"#424c40"},"forest-hills":{...sn,...yo,id:"forest-hills",moundAmp:11,hillAmp:1.7,hillStart:0.68,treeDensity:1.55,pineShare:0.72,oakShare:0.16,treeH:1.22,treeOff:[26,150],bushMul:1.2,rockMul:1.3,tuftMul:1.1,skylineMul:0.22,skylineR:[1.15,1.5],skylineH:[12,30],skylineMinDist:220,hillTreeMul:1.7,hillTreeCols:["#22482a","#2c5231","#1e4028","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7cae",skyHorizon:"#cfded2",fogDay:"#9cb8b0",hemiGround:"#2e4630",skirtTint:"#9cb294"},airfield:{...sn,id:"airfield",grassBase:"#4a6638",grassSpeck:["#567442","#3f5a32","#62804a","#4a6638","#6e8c52","#38502c"],moundAmp:1.6,hillAmp:0.22,hillStart:1.15,treeDensity:0.42,pineShare:0.3,oakShare:0.45,treeH:0.85,treeOff:[40,150],bushMul:0.6,rockMul:0.3,hedge:!0,tuftMul:0.8,skylineMul:0.3,skylineR:[1.15,1.5],skylineH:[10,26],skylineMinDist:240,hillTreeMul:0.25,landmark:"hangars",floodCount:22,floodH:14,skyTop:"#5589ba",skyHorizon:"#dde6ea",fogDay:"#aec6d4",hemiGround:"#42523a"},ferris:{...sn,id:"ferris",moundAmp:7,hillAmp:0.9,hillStart:0.85,treeDensity:0.95,pineShare:0.35,oakShare:0.4,treeOff:[28,130],skylineMul:0.55,skylineR:[0.95,1.3],skylineH:[14,38],skylineMinDist:170,hillTreeMul:0.9,landmark:"ferris",skyTop:"#4c88c2",skyHorizon:"#dceaee",fogDay:"#a6c4d8"},park:{...sn,...yo,id:"park",moundAmp:5,hillAmp:0.7,hillStart:0.9,treeDensity:1.35,pineShare:0.18,oakShare:0.62,treeH:1.38,treeOff:[26,140],bushMul:1.1,rockMul:0.5,tuftMul:1.1,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[14,36],skylineMinDist:200,hillTreeMul:1.1,landmark:"banking",skyTop:"#4c86ba",skyHorizon:"#d8e8da",fogDay:"#a2c0b2",hemiGround:"#33492f"},desert:{...sn,...Ga,id:"desert",moundAmp:4.5,hillAmp:0.65,hillStart:0.95,treeDensity:0.14,pineShare:0.1,oakShare:0.3,treeH:0.75,treeOff:[34,140],bushMul:0.35,rockMul:1.6,tuftMul:0.18,skylineMul:0.5,skylineR:[0.95,1.35],skylineH:[14,44],skylineMinDist:190,skylinePalette:["#efe2c8","#e2d2ae","#f6ecd6","#d8c49c"],skylineGlow:1.5,hillTreeMul:0.06,palms:42,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#5d94c6",skyHorizon:"#f0e2c2",fogDay:"#c8c2ac",hemiGround:"#6a5c40",kerb:"#1d8a8c",hoardPalette:["#ffffff","#f2d492","#a8d8c8","#e8b4b0","#d8d5cc","#f0c8a0"]},"desert-marina":{...sn,...Ga,id:"desert-marina",moundAmp:3,hillAmp:0.45,hillStart:1,treeDensity:0.2,pineShare:0.1,oakShare:0.35,treeH:0.8,treeOff:[28,110],bushMul:0.5,rockMul:0.8,tuftMul:0.25,skylineMul:1,skylineR:[0.7,1.1],skylineH:[24,66],skylineMinDist:120,skylinePalette:["#f0e6d2","#dfe6ea","#f6efe0","#ccd8de"],skylineGlow:1.7,hillTreeMul:0.08,nearBuildings:{stepM:42,h:[16,42],palette:["#f2ead8","#e2e8ea","#f8f2e2","#d2dee2"]},water:{color:"#1a6f8c",boats:18},palms:48,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#548fc4",skyHorizon:"#eee4c6",fogDay:"#bcc4b2",hemiGround:"#5f5a42",kerb:"#1d8a8c"},corniche:{...sn,...Ga,...dr,id:"corniche",grassBase:"#8a8a72",grassSpeck:["#97977e","#7a7a64","#a4a48c","#8a8a72","#b0ae96","#6e6e5a"],moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.25,pineShare:0.1,oakShare:0.4,treeOff:[26,90],bushMul:0.4,rockMul:0.4,hedge:!1,tuftMul:0.2,skylineMul:1.35,skylineR:[0.6,1],skylineH:[30,84],skylineMinDist:90,skylineGlow:1.8,hillTreeMul:0.08,nearBuildings:{stepM:34,h:[24,64],palette:["#f0e8d8","#e0dccc","#f6f0e0","#d4dde2"]},water:{color:"#1a7290",boats:12},palms:40,floodCount:42,floodH:18,floodGlow:1.8,skyTop:"#548fc2",skyHorizon:"#ece0c4",fogDay:"#b8c2ba",hemiGround:"#55584a"},dunes:{...sn,id:"dunes",grassBase:"#7a7f52",grassSpeck:["#8a8f5e","#6b7046","#9a9c6c","#7a7f52","#aab078","#5e633e"],grassBlade:["rgba(150,152,104,0.5)","rgba(96,100,64,0.5)"],grassWorn:"rgba(196,178,132,0.22)",ground:{dark:[0.94,0.96,0.8],light:[1.1,1.08,0.9],dry:[1.16,1.1,0.84],hill:[1.04,1.02,0.84],meadow:[1.1,1.08,0.86],rock:[0.98,0.94,0.82],dip:[0.9,0.94,0.8],apron:[1,1.02,0.9]},moundAmp:5.5,hillAmp:0.4,hillStart:1.05,treeDensity:0.38,pineShare:0.62,oakShare:0.15,treeH:0.8,treeOff:[30,120],canopy:["#4a6638","#3e5c32","#567242","#446038"],bushMul:0.7,rockMul:0.3,hedge:!1,tuftMul:0.7,tuftTint:["#e6e0b8","#d8dcae","#f0eac4","#cdd2a0"],patchCols:["#c9b586","#b7a26e","#d8c69a","#8a8f5e","#a89a6c"],stripCols:["#c9b586","#9a9c6c","#d8c69a","#7a7f52"],skylineMul:0.55,skylineR:[0.85,1.2],skylineH:[14,38],skylineMinDist:140,hillTreeMul:0.3,landmark:"dunes",nearBuildings:{stepM:52,h:[10,24],palette:["#f0e6d2","#e4d8c0","#f6efe0","#dccbb0"]},water:{color:"#2a6f8e",boats:8},floodCount:24,floodH:15,skyTop:"#4f88ba",skyHorizon:"#e2e8e2",fogDay:"#b2c4c2",hemiGround:"#565a42",skirtTint:"#c4c09a",runoffTint:"#e4d4a8"},cactus:{...sn,id:"cactus",grassBase:"#6b6e3e",grassSpeck:["#7a7d48","#5c6034","#8a8c54","#6b6e3e","#989a60","#4e5230"],grassBlade:["rgba(150,150,96,0.45)","rgba(84,86,52,0.5)"],grassWorn:"rgba(170,146,100,0.18)",moundAmp:8,hillAmp:0.85,hillStart:0.85,treeDensity:0.45,pineShare:0.2,oakShare:0.55,treeH:0.85,treeOff:[32,140],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],glbTint:["#e4e4c2","#d8dcb2","#ececc8","#ccd2a2"],bushMul:0.7,rockMul:1.5,hedge:!1,tuftMul:0.45,patchCols:["#8a7a52","#a3916b","#6b6e3e","#97855f","#7a7a48"],skylineMul:0.6,skylineR:[0.95,1.3],skylineH:[16,48],skylineMinDist:180,hillTreeMul:0.4,cactus:!0,skyTop:"#5790c2",skyHorizon:"#ece2c4",fogDay:"#b8c4b4",hemiGround:"#54543a",skirtTint:"#bcbc94",runoffTint:"#e0d0a4",paintedTint:"#d8e0ce"},"warm-city":{...sn,...dr,id:"warm-city",moundAmp:4,hillAmp:0.6,hillStart:0.95,treeDensity:0.65,pineShare:0.25,oakShare:0.5,treeOff:[26,100],bushMul:0.7,rockMul:0.4,tuftMul:0.5,skylineMul:1.3,skylineR:[0.62,1],skylineH:[24,68],skylineMinDist:95,skylinePalette:["#f2dfc2","#e6cba4","#f6ead2","#dcb98e","#ecd8b8"],skylineGlow:1.35,hillTreeMul:0.3,nearBuildings:{stepM:32,h:[15,40],palette:["#f4e2c4","#eaccA2","#f8eed6","#e0bc8c","#eed6ae"]},palms:18,floodCount:32,floodH:16,floodGlow:1.25,skyTop:"#4f8abe",skyHorizon:"#f0e2c8",fogDay:"#b4c2bc",hemiGround:"#4c4c3c",hoardPalette:["#ffffff","#f2c492","#e8a8a0","#a8d8c8","#f2d492","#d8d5cc"]},tropical:{...sn,...yo,id:"tropical",moundAmp:9,hillAmp:1.15,hillStart:0.78,treeDensity:1.45,pineShare:0.14,oakShare:0.6,treeH:1.18,treeOff:[26,145],bushMul:1.3,rockMul:0.7,tuftMul:1.15,skylineMul:0.85,skylineR:[0.8,1.2],skylineH:[20,58],skylineMinDist:140,hillTreeMul:1.4,palms:30,skyTop:"#4382bc",skyHorizon:"#d4eadc",fogDay:"#9ec2bc",hemiGround:"#2e4a32"},lakeside:{...sn,id:"lakeside",moundAmp:4.5,hillAmp:0.6,hillStart:0.95,treeDensity:0.95,pineShare:0.28,oakShare:0.5,treeOff:[26,120],bushMul:0.9,rockMul:0.4,skylineMul:1.35,skylineR:[0.62,1],skylineH:[28,80],skylineMinDist:95,skylineGlow:1.45,hillTreeMul:0.45,water:{color:"#226f8c",boats:14},floodCount:30,floodH:16,floodGlow:1.2,skyTop:"#4a86bc",skyHorizon:"#d8eaf0",fogDay:"#a6c2d2",hemiGround:"#3a4c3c"},miami:{...sn,...dr,id:"miami",moundAmp:2.5,hillAmp:0.35,hillStart:1.05,treeDensity:0.4,pineShare:0.08,oakShare:0.5,treeOff:[26,90],bushMul:0.6,rockMul:0.2,tuftMul:0.4,skylineMul:1.5,skylineR:[0.58,0.98],skylineH:[34,92],skylineMinDist:90,skylinePalette:["#f2e8e2","#e2d8dc","#f8f0e8","#d2dde2","#ecdcd2"],skylineGlow:1.7,hillTreeMul:0.12,nearBuildings:{stepM:38,h:[22,62],palette:["#f4eae2","#e6d8da","#faf2e8","#d6e0e4"]},water:{color:"#1e7a96",boats:18},palms:52,floodCount:36,floodH:17,floodGlow:1.5,skyTop:"#4486c2",skyHorizon:"#e2ecdc",fogDay:"#aec6c6",hemiGround:"#44503e",kerb:"#1d9a9c"},mountain:{...sn,...yo,id:"mountain",moundAmp:10,hillAmp:1.9,hillStart:0.62,treeDensity:1.2,pineShare:0.6,oakShare:0.25,treeH:1.15,treeOff:[28,145],bushMul:1,rockMul:1.7,tuftMul:1,skylineMul:0.18,skylineR:[1.2,1.55],skylineH:[10,28],skylineMinDist:240,hillTreeMul:1.8,hillTreeCols:["#264a2e","#2c5231","#214228","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7fb2",skyHorizon:"#d2e0e4",fogDay:"#9eb6c0",hemiGround:"#304636"},coastal:{...sn,id:"coastal",moundAmp:5,hillAmp:0.75,hillStart:0.9,treeDensity:0.8,pineShare:0.4,oakShare:0.4,treeOff:[28,125],skylineMul:0.8,skylineR:[0.8,1.2],skylineH:[18,52],skylineMinDist:140,hillTreeMul:0.7,water:{color:"#24708e",boats:10},palms:14,skyTop:"#4c88bc",skyHorizon:"#dcebf0",fogDay:"#a8c4d0"},"dry-hills":{...sn,id:"dry-hills",grassBase:"#5f6a38",grassSpeck:["#6e7a42","#525e30","#7d8a4c","#5f6a38","#8c9860","#46522a"],moundAmp:9,hillAmp:1.25,hillStart:0.75,treeDensity:0.7,pineShare:0.45,oakShare:0.3,treeOff:[30,140],canopy:["#556e36","#48622e","#637c3e","#708648"],bushMul:0.9,rockMul:1.4,hedge:!1,tuftMul:0.7,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[12,34],skylineMinDist:200,hillTreeMul:0.8,skyTop:"#548cba",skyHorizon:"#e6e4c8",fogDay:"#b2c0b2",hemiGround:"#484e34",skirtTint:"#b4ba92"}};function P1(t,i){let s=`${i??""} ${t}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),o=(...l)=>l.some((c)=>s.includes(c)),a;if(o("mc-1929","monaco"))a="harbour";else if(o("sg-2008","marina bay","singapore"))a="marina-city";else if(o("us-2023","las vegas","vegas"))a="neon-street";else if(o("be-1925","spa","francorchamps","de-1927","nurburgring","de-1932","hockenheim","us-1956","watkins"))a="forest-hills";else if(o("gb-1948","silverstone"))a="airfield";else if(o("jp-1962","suzuka"))a="ferris";else if(o("it-1922","monza"))a="park";else if(o("ae-2009","yas marina","abu dhabi"))a="desert-marina";else if(o("sa-2021","jeddah","corniche"))a="corniche";else if(o("bh-2002","bahrain","qa-2004","losail","qatar"))a="desert";else if(o("nl-1948","zandvoort"))a="dunes";else if(o("us-2012","americas","austin"))a="cactus";else if(o("mx-1962","rodriguez","mexico"))a="warm-city";else if(o("br-1940","interlagos","carlos pace","my-1999","sepang","br-1977","jacarepagua","nelson piquet"))a="tropical";else if(o("us-2022","miami"))a="miami";else if(o("au-1953","albert park","ca-1978","villeneuve","montreal","cn-2004","shanghai"))a="lakeside";else if(o("az-2016","baku","es-2026","madring","madrid"))a="street";else if(o("at-1969","red bull ring","it-1914","mugello","pt-2008","algarve","portimao","za-1961","kyalami"))a="mountain";else if(o("pt-1972","estoril","ru-2014","sochi","tr-2005","istanbul"))a="coastal";else if(o("hu-1986","hungaroring","fr-1969","paul ricard","es-1991","catalunya","barcelona"))a="dry-hills";else if(o("it-1953","imola","enzo e dino"))a="park";else if(o("us-1909","indianapolis"))a="airfield";else if(o("ar-1952","galvez"))a="warm-city";else{let l=0;for(let c=0;c<s.length;c++)l=l*31+s.charCodeAt(c)>>>0;a=["generic","generic-dry","generic-lush"][l%3]}return C1[a]}function ux(t){let{geom:i,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,c=r(null),h=r(t);return h.current=t,n(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",f=window.matchMedia?.("(pointer: coarse)").matches===!0&&Math.min(window.screen.width,window.screen.height)<=820,p=d==="auto"&&f?"medium":d,m=p==="low"?1:p==="medium"?1.25:p==="high"?2:1.6,x=f?1.5:1.85,E=new fc({antialias:p!=="low",powerPreference:"high-performance"});E.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),E.shadowMap.enabled=p!=="low",E.shadowMap.type=p==="medium"?Du:Fu,E.toneMappingExposure=f?1.12:1,E.toneMapping=Nu,E.outputColorSpace=Ln,u.appendChild(E.domElement),E.domElement.style.display="block",E.domElement.style.width="100%",E.domElement.style.height="100%",E.domElement.style.touchAction="none";let v=new lo,M=new to(E);v.environment=M.fromScene(new Gc,0.04).texture,v.environmentIntensity=0.5;let _=new yn(54,1.6,0.18,4200),A=new Rc(14674175,2764582,1.15);v.add(A);let S=new cr(16773853,2.2);S.castShadow=p!=="low",S.shadow.mapSize.set(p==="medium"?1024:2048,p==="medium"?1024:2048),S.shadow.radius=2.5,S.shadow.bias=-0.0004,S.shadow.normalBias=0.045;let L=p==="medium"?78:105;S.shadow.camera.left=-L,S.shadow.camera.right=L,S.shadow.camera.top=L,S.shadow.camera.bottom=-L,S.shadow.camera.far=420,v.add(S),v.add(S.target);let V=new cr(13623540,0.3);V.position.set(-140,170,-110),v.add(V);let I=new Ts(13624575,0,260,1.4);v.add(I);let R=P1(i.name,i.outlineId),q=1234567;for(let g=0;g<i.name.length;g++)q=(q*31+i.name.charCodeAt(g))%2147483648;let y=()=>(q=(q*1103515245+12345)%2147483648,q/2147483648),P=i.pts,N=P.length,K=(g)=>{let b=P[(g%N+N)%N],w=P[((g+4)%N+N)%N];return Math.atan2(w[1]-b[1],w[0]-b[0])},oe=(g,b)=>{let w=(g%N+N)%N,F=P[w],k=K(w);return[F[0]-Math.sin(k)*b,F[1]+Math.cos(k)*b]},he=Math.max(1,...i.elevation??[0]),xe=Math.max(0.16,Math.min(0.62,16/he)),ue=P.map((g,b)=>(i.elevation?.[b]??0)*xe),Se=(g)=>ue[(g%N+N)%N]??0,fe=(g)=>{let b=(g%1+1)%1*N,w=Math.floor(b)%N,F=(w+1)%N,k=b-Math.floor(b);return(ue[w]??0)*(1-k)+(ue[F]??0)*k},Ge=(g)=>{let b=Math.floor((g%1+1)%1*N)%N;return i.grade?.[b]??0},we=(g,b)=>{let w=Se(g);if(w<=0.05||b<=12.5)return w;let F=12.5+Math.min(26,w*1.1);if(b>=F)return 0;return w*(1-(b-12.5)/(F-12.5))},_t=(g,b)=>{let w=0,F=1/0;for(let k=0;k<N;k+=3){let U=P[k],W=(U[0]-g)**2+(U[1]-b)**2;if(W<F)F=W,w=k}return ue[w]??0},Mt=25,Me=new Map;for(let g of P){let b=`${Math.floor(g[0]/Mt)},${Math.floor(g[1]/Mt)}`,w=Me.get(b)??[];w.push(g),Me.set(b,w)}let pe=(g,b,w)=>{let F=w,k=Math.ceil(w/Mt),U=Math.floor(g/Mt),W=Math.floor(b/Mt);for(let Z=U-k;Z<=U+k;Z++)for(let Q=W-k;Q<=W+k;Q++)for(let de of Me.get(`${Z},${Q}`)??[]){let ge=Math.hypot(de[0]-g,de[1]-b);if(ge<F)F=ge}return F},je=(g,b,w,F,k,U)=>{let W=K(g),[Z,Q]=oe(g,b),de=Math.cos(W),ge=Math.sin(W),Ie=-Math.sin(W),j=Math.cos(W),ce=b>=0?1:-1;for(let se=-w;se<=w+0.01;se+=4)for(let G of[F,(F+k)/2,k]){let le=Z+de*se+Ie*ce*G,Fe=Q+ge*se+j*ce*G;if(pe(le,Fe,U)<U)return!1}return!0},it=cn((g,b)=>{g.fillStyle=R.grassBase,g.fillRect(0,0,b,b);for(let w=0;w<4;w++)g.fillStyle=w%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",g.fillRect(w*b/4,0,b/4,b);for(let w=0;w<22000;w++)g.fillStyle=R.grassSpeck[w%R.grassSpeck.length],g.fillRect(y()*b,y()*b,2,3);g.lineWidth=1;for(let w=0;w<2600;w++){g.strokeStyle=R.grassBlade[w%2];let F=y()*b,k=y()*b;g.beginPath(),g.moveTo(F,k),g.lineTo(F+(y()-0.5)*3,k-3-y()*4),g.stroke()}for(let w=0;w<26;w++)g.fillStyle=R.grassWorn,g.beginPath(),g.ellipse(y()*b,y()*b,12+y()*30,6+y()*14,y()*3,0,7),g.fill();for(let w=0;w<900;w++)g.fillStyle="rgba(112,96,64,0.22)",g.fillRect(y()*b,y()*b,3,2);g.lineWidth=1;for(let w=0;w<700;w++){g.strokeStyle="rgba(168,152,92,0.32)";let F=y()*b,k=y()*b;g.beginPath(),g.moveTo(F,k),g.lineTo(F+(y()-0.5)*4,k-3-y()*3),g.stroke()}for(let w=0;w<130;w++)g.fillStyle=w%3?"rgba(240,238,220,0.75)":"rgba(232,196,84,0.8)",g.fillRect(y()*b,y()*b,2,2)},150,512),ze=cn((g,b)=>{g.fillStyle="#35353e",g.fillRect(0,0,b,b);for(let F=0;F<34000;F++){let k=38+Math.floor(y()*48);g.fillStyle=`rgb(${k},${k},${k+6})`,g.fillRect(y()*b,y()*b,2,2)}for(let F=0;F<1600;F++){let k=105+Math.floor(y()*55);g.fillStyle=`rgba(${k},${k},${k+4},0.7)`,g.fillRect(y()*b,y()*b,2,1)}for(let F=0;F<46;F++)g.fillStyle=F%2?"rgba(16,16,20,0.10)":"rgba(140,140,150,0.06)",g.fillRect(y()*b*0.4,y()*b,b*(0.35+y()*0.6),2+y()*4);for(let[F,k,U]of[[0.24,0.13,0.22],[0.63,0.13,0.22],[0.44,0.12,0.1]]){let W=g.createLinearGradient(0,b*F,0,b*(F+k));W.addColorStop(0,"rgba(8,8,10,0)"),W.addColorStop(0.5,`rgba(8,8,10,${U})`),W.addColorStop(1,"rgba(8,8,10,0)"),g.fillStyle=W,g.fillRect(0,b*F,b,b*k)}g.fillStyle="rgba(12,12,15,0.5)",g.fillRect(b*0.02,0,3,b),g.fillRect(b*0.55,0,2,b);for(let F=0;F<7;F++){let k=y()*b,U=y()*b,W=26+y()*60,Z=14+y()*30;g.fillStyle=`rgba(${20+y()*22},${20+y()*22},${26+y()*22},0.35)`,g.fillRect(k,U,W,Z),g.strokeStyle="rgba(10,10,13,0.55)",g.lineWidth=2,g.strokeRect(k,U,W,Z)}g.strokeStyle="rgba(14,14,17,0.5)",g.lineWidth=1;for(let F=0;F<13;F++){let k=y()*b,U=y()*b;g.beginPath(),g.moveTo(k,U);for(let W=0;W<7;W++)k+=(y()-0.3)*34,U+=(y()-0.5)*30,g.lineTo(k,U);g.stroke()}for(let F=0;F<9;F++)g.fillStyle="rgba(10,10,14,0.16)",g.beginPath(),g.ellipse(y()*b,b*(0.3+y()*0.4),14+y()*36,5+y()*10,0,0,7),g.fill();for(let F=0;F<900;F++){let k=y()>0.5?y()*b*0.07:b*(0.93+y()*0.07);g.fillStyle="rgba(12,12,15,0.65)",g.fillRect(y()*b,k,3,2)}let w=g.createLinearGradient(0,0,0,b);w.addColorStop(0,"rgba(150,138,110,0.20)"),w.addColorStop(0.09,"rgba(150,138,110,0)"),w.addColorStop(0.91,"rgba(150,138,110,0)"),w.addColorStop(1,"rgba(150,138,110,0.20)"),g.fillStyle=w,g.fillRect(0,0,b,b)},1,512),yt=cn((g,b)=>{g.fillStyle="#2e4a3a",g.fillRect(0,0,b,b);for(let F=0;F<9000;F++){let k=34+Math.floor(y()*30);g.fillStyle=`rgb(${k*0.7},${k+18},${k*0.8})`,g.fillRect(y()*b,y()*b,2,2)}let w=b*0.125;for(let F of[!0,!1]){let k=F?0:b-w;for(let U=0;U<4;U++)g.fillStyle=U%2?"rgba(255,255,240,0.07)":"rgba(0,0,0,0.08)",g.fillRect(U*b/4,k,b/4,w);g.fillStyle="rgba(236,232,222,0.9)",g.fillRect(0,F?1:b-5,b,4),g.fillStyle="rgba(8,14,10,0.55)",g.fillRect(0,F?w-3:b-w,b,3),g.fillStyle="rgba(236,232,222,0.28)";for(let U=0;U<4;U++){let W=U*b/4+b*0.06;if(g.beginPath(),F)g.moveTo(W,w-4),g.lineTo(W+16,5),g.lineTo(W+26,5),g.lineTo(W+10,w-4);else g.moveTo(W,b-w+4),g.lineTo(W+16,b-5),g.lineTo(W+26,b-5),g.lineTo(W+10,b-w+4);g.closePath(),g.fill()}for(let U=0;U<42;U++){g.strokeStyle="rgba(12,14,12,0.30)",g.lineWidth=3;let W=y()*b,Z=k+y()*w;g.beginPath(),g.moveTo(W,Z),g.quadraticCurveTo(W+22,Z+(y()-0.5)*8,W+46,Z+(y()-0.5)*12),g.stroke()}}}),At=cn((g,b)=>{for(let w=0;w<4;w++){g.fillStyle=w%2?"#e9e5db":R.kerb,g.fillRect(w*b/4,0,b/4,b),g.fillStyle=`rgba(${w%2?"90,84,70":"70,10,16"},${0.05+y()*0.1})`,g.fillRect(w*b/4,0,b/4,b);for(let F of[!0,!1]){let k=g.createLinearGradient(0,F?0:b,0,F?b*0.09:b*0.91);k.addColorStop(0,"rgba(0,0,0,0.42)"),k.addColorStop(0.35,"rgba(255,255,255,0.16)"),k.addColorStop(1,"rgba(0,0,0,0.18)"),g.fillStyle=k,g.fillRect(w*b/4,F?0:b*0.91,b/4,b*0.09)}g.fillStyle="rgba(20,16,14,0.6)",g.fillRect(w*b/4,0,3,b)}for(let w=0;w<520;w++){let F=y()>0.35?y()>0.5?y()*b*0.08:b*(0.92+y()*0.08):y()*b;g.fillStyle="rgba(15,15,18,0.32)",g.fillRect(y()*b,F,5+y()*16,2)}for(let w=0;w<240;w++){g.fillStyle="rgba(70,66,60,0.5)";let F=y()>0.5?y()*b*0.08:b*(0.92+y()*0.08);g.fillRect(y()*b,F,3,2)}}),pt=cn((g,b)=>{g.fillStyle="#8a7a5c",g.fillRect(0,0,b,b);for(let w=0;w<11000;w++){g.fillStyle=["#97855f","#7c6c4e","#a3916b","#6d5f45","#b3a37e","#5d5040"][w%6];let F=2+y()*3;g.fillRect(y()*b,y()*b,F,F*0.8)}for(let w of[!0,!1]){let F=w?0:b*0.9;for(let U=0;U<5;U++)g.fillStyle=U%2?"rgba(60,50,36,0.28)":"rgba(210,196,160,0.20)",g.fillRect(0,F+U*b*0.02,b,2);let k=g.createLinearGradient(0,w?0:b,0,w?b*0.1:b*0.9);k.addColorStop(0,"rgba(46,40,30,0.5)"),k.addColorStop(1,"rgba(46,40,30,0)"),g.fillStyle=k,g.fillRect(0,F,b,b*0.1)}for(let w=0;w<260;w++){g.fillStyle="rgba(74,104,58,0.65)";let F=y()>0.5?y()*b*0.1:b*(0.9+y()*0.1);g.fillRect(y()*b,F,3,4)}}),Ee=P.map((g)=>g[0]),Ne=P.map((g)=>g[1]),z=(Math.min(...Ee)+Math.max(...Ee))/2,Ve=(Math.min(...Ne)+Math.max(...Ne))/2,Ae=Math.max(Math.max(...Ee)-Math.min(...Ee),Math.max(...Ne)-Math.min(...Ne)),tt=(g,b,w)=>{let F=Math.cos(g.ang),k=Math.sin(g.ang),U=b-g.cxr,W=w-g.cyr,Z=Math.abs(U*F+W*k)-g.hw,Q=Math.abs(-U*k+W*F)-g.hd;return Math.hypot(Math.max(Z,0),Math.max(Q,0))+Math.min(Math.max(Z,Q),0)},Le=(g,b,w)=>{let F=null,k=-1/0;for(let U of w)for(let W=0;W<24;W++){let Z=W/24*Math.PI*2,Q={cxr:z+Math.cos(Z)*Ae*U,cyr:Ve+Math.sin(Z)*Ae*U,ang:Z+Math.PI/2,hw:Ae*g,hd:Ae*b},de=1/0;for(let ge of P){let Ie=tt(Q,ge[0],ge[1]);if(Ie<de)de=Ie;if(de<20)break}if(de>=20)return Q;if(de>k)k=de,F=Q}return k>=20?F:null},bt=R.water?Le(0.85,0.42,[0.58,0.68,0.8,0.95,1.12]):null,Ke=R.landmark==="hangars"?Le(0.62,0.045,[0.72,0.88,1.05]):null,B=(g,b,w=0)=>bt!==null&&tt(bt,g,b)<w,C=(g,b,w=0)=>Ke!==null&&tt(Ke,g,b)<w,T=(g,b,w)=>{let F=Math.min(1,Math.max(0,(w-g)/(b-g)));return F*F*(3-2*F)},O=(g,b)=>0.5+0.28*Math.sin(g*0.0085+Math.sin(b*0.0062)*2.1)*Math.cos(b*0.0074+Math.sin(g*0.0051)*1.7)+0.22*Math.sin(g*0.021+b*0.017)*Math.cos(b*0.019-g*0.013),J=(g,b,w)=>{let F=Math.hypot(g-z,b-Ve),k=Math.pow(Math.max(0,O(g,b)),1.5)*R.moundAmp*T(65,260,w),U=T(Ae*R.hillStart,Ae*(R.hillStart+0.5),F)*(24+O(g*0.6+900,b*0.6)*52)*R.hillAmp*T(90,280,w),W=k+U;if(bt){let Z=tt(bt,g,b);if(Z<30)W=Math.min(W,-0.8+T(-18,14,Z)*2.2)}if(Ke){let Z=tt(Ke,g,b);if(Z<26)W=Math.min(W,-0.25+T(-4,24,Z)*2.4)}return W},Y=(g,b)=>{let w=1/0;for(let F=0;F<N;F+=3){let k=P[F],U=(k[0]-g)**2+(k[1]-b)**2;if(U<w)w=U}return Math.sqrt(w)},ne=p==="low"?72:p==="medium"?96:128,be=new fn(Ae*2.6,Ae*2.6,ne,ne);be.rotateX(-Math.PI/2);{let g=be.attributes.position,b=new Float32Array(g.count*3),w=R.ground,F=new De(...w.dark),k=new De(...w.light),U=new De(...w.dry),W=new De(...w.hill),Z=new De(...w.meadow),Q=new De(...w.rock),de=new De(...w.dip),ge=new De;for(let Ie=0;Ie<g.count;Ie++){let j=z+g.getX(Ie),ce=Ve+g.getZ(Ie),se=Y(j,ce),G=J(j,ce,se);g.setY(Ie,G);let le=O(j*1.7+400,ce*1.7);if(ge.copy(F).lerp(k,Math.min(1,Math.max(0,le))),le>0.78)ge.lerp(U,(le-0.78)*2.2);let Fe=O(j*0.32-700,ce*0.32+250);if(Fe>0.72)ge.lerp(Z,Math.min(0.55,(Fe-0.72)*1.8));if(Fe<0.3&&G<1.5)ge.lerp(de,(0.3-Fe)*1.1);if(G>4)ge.lerp(W,Math.min(0.75,(G-4)/46));if(G>26)ge.lerp(Q,Math.min(0.5,(G-26)/60));if(se<48)ge.lerp(new De(...w.apron),0.55);b.set([ge.r,ge.g,ge.b],Ie*3)}be.setAttribute("color",new $t(b,3)),be.computeVertexNormals()}let me=new ie(be,new ye({map:it,bumpMap:it,bumpScale:0.18,roughness:1,vertexColors:!0}));me.position.set(z,-0.08,Ve),me.receiveShadow=!0,v.add(me);{let g=Math.round((p==="low"?120:300)*R.hillTreeMul),b=new Bt(new lr(1,1,7),new ye({color:"#ffffff",roughness:1}),g),w=new Wt,F=0;for(let k=0;k<g*4&&F<g;k++){let U=y()*Math.PI*2,W=Ae*(0.84+y()*0.36),Z=z+Math.cos(U)*W,Q=Ve+Math.sin(U)*W,de=Y(Z,Q);if(de<120||B(Z,Q,12)||C(Z,Q,12))continue;let ge=(17+y()*19)*R.treeH;w.position.set(Z,J(Z,Q,de)-0.5+ge/2,Q),w.scale.set(6+y()*7,ge,6+y()*7),w.rotation.set(0,y()*Math.PI,0),w.updateMatrix(),b.setMatrixAt(F,w.matrix),b.setColorAt(F,new De(R.hillTreeCols[F%R.hillTreeCols.length])),F++}b.count=F,v.add(b)}let Te=cn((g,b)=>{g.fillStyle="#77808e",g.fillRect(0,0,b,b);let w=g.createLinearGradient(0,0,b,0);w.addColorStop(0,"rgba(30,36,48,0.35)"),w.addColorStop(0.5,"rgba(255,255,255,0.10)"),w.addColorStop(1,"rgba(30,36,48,0.28)"),g.fillStyle=w,g.fillRect(0,0,b,b);for(let F=0;F<14;F++)for(let k=0;k<8;k++){let U=y()>0.62;g.fillStyle=U?"#ffd98a":["#2c3646","#39465a","#232c3c"][Math.floor(y()*3)],g.fillRect(10+k*30,10+F*17,19,11)}g.fillStyle="rgba(24,28,38,0.55)",g.fillRect(0,0,b,7)}),rt=new ye({map:Te,roughness:0.92,emissive:new De("#ffd98a"),emissiveMap:Te,emissiveIntensity:0.04});{let g=Math.round((p==="low"?70:120)*R.skylineMul),b=new Bt(new Be(1,1,1),rt,g),w=new Wt,F=R.skylinePalette,k=0;for(let U=0;U<g*6&&k<g;U++){let W=y()*Math.PI*2,Z=Ae*(R.skylineR[0]+y()*(R.skylineR[1]-R.skylineR[0])),Q=z+Math.cos(W)*Z,de=Ve+Math.sin(W)*Z,ge=Y(Q,de);if(ge<R.skylineMinDist||B(Q,de,20)||C(Q,de,20))continue;let Ie=R.skylineH[0]+y()*(R.skylineH[1]-R.skylineH[0]);w.position.set(Q,J(Q,de,ge)+Ie/2-2,de),w.scale.set(18+y()*26,Ie,18+y()*26),w.rotation.set(0,y()*Math.PI,0),w.updateMatrix(),b.setMatrixAt(k,w.matrix),b.setColorAt(k,new De(F[k%F.length])),k++}b.count=k,v.add(b)}let Ce={top:{value:new De("#5f93c4")},horizon:{value:new De("#cfe0ee")}},Ue=new ie(new ts(2600,24,14),new hi({side:xa,depthWrite:!1,fog:!1,uniforms:Ce,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));Ue.position.set(z,0,Ve),v.add(Ue);let Qe=cn((g,b)=>{g.clearRect(0,0,b,b);for(let w=0;w<16;w++){let F=b*(0.22+y()*0.56),k=b*(0.56+y()*0.1),U=22+y()*40,W=g.createRadialGradient(F,k,2,F,k,U);W.addColorStop(0,"rgba(168,182,198,0.42)"),W.addColorStop(1,"rgba(168,182,198,0)"),g.fillStyle=W,g.beginPath(),g.arc(F,k,U,0,7),g.fill()}for(let w=0;w<30;w++){let F=b*(0.18+y()*0.64),k=b*(0.34+y()*0.26),U=16+y()*44,W=g.createRadialGradient(F,k-U*0.25,2,F,k,U);W.addColorStop(0,"rgba(255,255,255,0.62)"),W.addColorStop(0.7,"rgba(248,250,252,0.28)"),W.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=W,g.beginPath(),g.arc(F,k,U,0,7),g.fill()}}),ct=[new or({map:Qe,transparent:!0,opacity:0.6,depthWrite:!1,fog:!1}),new or({map:Qe,transparent:!0,opacity:0.42,depthWrite:!1,fog:!1})],Xe=p==="low"?28:p==="medium"?36:56;for(let g=0;g<Xe;g++){let b=g%3===0,w=new ho(ct[b?1:0]),F=y()*Math.PI*2,k=Ae*(b?0.55+y()*0.5:0.85+y()*0.85);w.position.set(z+Math.cos(F)*k,(b?170:250)+y()*210,Ve+Math.sin(F)*k);let U=b?200+y()*240:380+y()*460;w.scale.set(U,U*(0.24+y()*0.12),1),v.add(w)}let mt=cn((g,b)=>{g.clearRect(0,0,b,b);let w=g.createRadialGradient(b/2,b/2,2,b/2,b/2,b/2);w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(0.14,"rgba(255,246,220,0.95)"),w.addColorStop(0.3,"rgba(255,230,180,0.38)"),w.addColorStop(1,"rgba(255,220,160,0)"),g.fillStyle=w,g.fillRect(0,0,b,b)}),ht=new or({map:mt,transparent:!0,opacity:0.95,depthWrite:!1,fog:!1}),vt=new ho(ht);vt.position.set(z+1250,640,Ve+700),vt.scale.set(560,560,1),v.add(vt);let X=it.clone();X.repeat.set(1,1),X.needsUpdate=!0;let Pe=new ie(v1(P,ue,12.5),new ye({map:X,color:R.skirtTint,roughness:1,side:In}));Pe.receiveShadow=!0,v.add(Pe);let _e=new ie(Ui(P,13.6,-0.03,0,0.11,ue),new ye({map:pt,bumpMap:pt,bumpScale:0.25,roughness:1,color:R.runoffTint}));_e.receiveShadow=!0,v.add(_e);let ve=new ie(Ui(P,11.1,-0.005,0,0.07,ue),new ye({map:yt,bumpMap:yt,bumpScale:0.06,roughness:0.94,color:R.paintedTint}));ve.receiveShadow=!0,v.add(ve);let $e=new ie(Ui(P,8.55,0.012,0,0.22,ue),new ye({map:At,bumpMap:At,bumpScale:0.08,roughness:0.85}));$e.receiveShadow=!0,v.add($e);let Ye=new ye({map:ze,bumpMap:ze,bumpScale:0.12,roughness:0.96,metalness:0.02}),et=new ie(Ui(P,7.5,0.03,0,0.09,ue),Ye);et.receiveShadow=!0,v.add(et);let ot=cn((g,b)=>{g.fillStyle="#e8e4da",g.fillRect(0,0,b,b);for(let w=0;w<2600;w++)g.fillStyle=["rgba(120,116,104,0.35)","rgba(70,68,62,0.3)","rgba(255,255,250,0.5)"][w%3],g.fillRect(y()*b,y()*b,3,2);for(let w=0;w<26;w++){g.strokeStyle="rgba(18,18,20,0.4)",g.lineWidth=5+y()*6;let F=y()*b;g.beginPath(),g.moveTo(F,-6),g.lineTo(F+(y()-0.5)*60,b+6),g.stroke()}g.fillStyle="rgba(52,52,58,0.55)",g.fillRect(0,0,b,5),g.fillRect(0,b-5,b,5)}),Rt=new ye({map:ot,roughness:0.82});for(let g of[-7.15,7.15]){let b=new ie(Ui(P,0.18,0.055,g,0.05,ue),Rt);b.receiveShadow=!0,v.add(b)}let Et=(g,b)=>cn((w,F)=>{w.clearRect(0,0,F,F);for(let k=0;k<b;k++){let U=y()*F,W=y()*F,Z=Math.max(0,1-Math.abs(W/F-0.5)*2);w.globalAlpha=Z*(0.35+y()*0.6),w.fillStyle=g[k%g.length];let Q=2+y()*4;w.fillRect(U,W,Q,Q*0.75)}w.globalAlpha=1}),en=Et(["#8a7a5c","#97855f","#6d5f45","#5d7a44","#7a6c4e"],9000),tn=Et(["#101014","#1c1c22","#2a2a30","#8a7c62"],7000),rn=new ye({map:en,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1}),Yn=rn.clone();Yn.opacity=0.6;let os=new ye({map:tn,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1});for(let g of[-1,1]){let b=new ie(Ui(P,1.15,0.005,g*13.35,0.11,ue),rn);b.renderOrder=1,b.receiveShadow=!0,v.add(b);let w=new ie(Ui(P,0.85,0.008,g*11.75,0.09,ue),Yn);w.renderOrder=1,w.receiveShadow=!0,v.add(w);let F=new ie(Ui(P,0.34,0.052,g*7.92,0.14,ue),os);F.renderOrder=1,F.receiveShadow=!0,v.add(F)}let Cs=cn((g,b)=>{g.fillStyle="#b9bcc2",g.fillRect(0,0,b,b);for(let F=0;F<3;F++){let k=26+F*78,U=g.createLinearGradient(0,k,0,k+62);U.addColorStop(0,"#d7dade"),U.addColorStop(0.45,"#9fa3ab"),U.addColorStop(1,"#6f737c"),g.fillStyle=U,g.fillRect(0,k,b,62),g.fillStyle="rgba(30,30,36,0.55)",g.fillRect(0,k+60,b,4)}g.fillStyle="#c8102e",g.fillRect(0,0,b,22),g.fillStyle="#e9e5db";for(let F=0;F<4;F++)g.beginPath(),g.moveTo(F*64+18,22),g.lineTo(F*64+34,0),g.lineTo(F*64+48,0),g.lineTo(F*64+32,22),g.closePath(),g.fill();g.fillStyle="rgba(20,20,24,0.35)";for(let F=0;F<8;F++)g.fillRect(F*32+12,34,7,200);for(let F=0;F<3;F++)for(let k=0;k<8;k++)g.fillStyle="rgba(38,40,46,0.8)",g.beginPath(),g.arc(k*32+16,56+F*78,4,0,7),g.fill(),g.fillStyle="rgba(230,233,238,0.75)",g.beginPath(),g.arc(k*32+15,55+F*78,1.6,0,7),g.fill();g.fillStyle="#e8b93c";for(let F=0;F<2;F++)g.fillRect(F*128+58,118,12,12);for(let F=0;F<30;F++)g.fillStyle=F%3?"rgba(30,30,34,0.28)":"rgba(200,60,50,0.3)",g.fillRect(y()*b,40+y()*190,24+y()*70,3);for(let F=0;F<700;F++)g.fillStyle="rgba(60,58,52,0.18)",g.fillRect(y()*b,y()*b,3,3);let w=g.createLinearGradient(0,b*0.72,0,b);w.addColorStop(0,"rgba(52,48,40,0)"),w.addColorStop(1,"rgba(52,48,40,0.45)"),g.fillStyle=w,g.fillRect(0,b*0.72,b,b*0.28)}),as=new ye({map:Cs,roughness:0.62,metalness:0.08,side:In});for(let g of[-14.3,14.3]){let b=new ie(E1(P,ue,g,1.02,g<0),as);b.castShadow=!0,b.receiveShadow=!0,v.add(b)}{let g=cn((j,ce)=>{j.fillStyle="#f4f2ec",j.fillRect(0,0,ce,ce),j.fillStyle="#23232b",j.beginPath(),j.arc(ce*0.14,ce*0.5,ce*0.3,0,7),j.fill(),j.fillStyle="#f4f2ec",j.beginPath(),j.arc(ce*0.14,ce*0.5,ce*0.19,0,7),j.fill(),j.fillStyle="#23232b",j.fillRect(ce*0.3,ce*0.3,ce*0.58,ce*0.17),j.fillRect(ce*0.3,ce*0.56,ce*0.4,ce*0.13),j.fillStyle="rgba(35,35,43,0.55)",j.fillRect(0,ce*0.88,ce,ce*0.12);for(let se=0;se<500;se++)j.fillStyle="rgba(80,76,66,0.16)",j.fillRect(y()*ce,y()*ce,3,2)}),w=Math.max(2,Math.round((p==="low"?30:20)/i.total*N)),F=[],U=Math.max(2,Math.round((p==="low"?18:12)/i.total*N)),W=[],Z=(j,ce)=>ce<0&&(j<N*0.06||j>N*0.94);for(let j=0;j<N;j+=w)for(let ce of[-1,1]){if(Z(j,ce))continue;let[se,G]=oe(j,ce*15.15),le=K(j),Fe=6.5;if(pe(se,G,16)<14.6)continue;if(pe(se+Math.cos(le)*Fe,G+Math.sin(le)*Fe,16)<14.35)continue;if(pe(se-Math.cos(le)*Fe,G-Math.sin(le)*Fe,16)<14.35)continue;F.push({idx:j,side:ce,x:se,y:G})}for(let j=0;j<N;j+=U)for(let ce of[-1,1]){if(Z(j,ce))continue;let[se,G]=oe(j,ce*15.62);if(pe(se,G,16)<14.9)continue;W.push({idx:j,side:ce,x:se,y:G})}let Q=new Wt,de=new Bt(new Be(13,1.2,0.12),new ye({map:g,roughness:0.62}),Math.max(1,F.length)),ge=R.hoardPalette;F.forEach((j,ce)=>{let se=Math.max(we(j.idx,15.15),Se(j.idx)-0.55);Q.position.set(j.x,se+0.6,j.y),Q.rotation.set(0,-K(j.idx),0),Q.scale.set(1,1,1),Q.updateMatrix(),de.setMatrixAt(ce,Q.matrix),de.setColorAt(ce,new De(ge[(ce+(j.side>0?3:0))%ge.length]))}),de.count=F.length,de.castShadow=p!=="low",de.receiveShadow=!0,v.add(de);let Ie=new Bt(new Be(0.13,3.2,0.13),new ye({color:"#4a4e58",roughness:0.5,metalness:0.55}),Math.max(1,W.length));W.forEach((j,ce)=>{let se=Math.max(we(j.idx,15.62),Se(j.idx)-0.6);Q.position.set(j.x,se+1.5,j.y),Q.rotation.set(0,-K(j.idx),0),Q.scale.set(1,1,1),Q.updateMatrix(),Ie.setMatrixAt(ce,Q.matrix)}),Ie.count=W.length,Ie.castShadow=p!=="low",v.add(Ie)}let fi=new Mn({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Ps=new ie(wf(P,i.lineOffset??[],i.lineZone??[],ue,0.2,!1),fi);Ps.renderOrder=2,v.add(Ps);let Is=new Mn({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Ls=new ie(wf(P,i.lineOffset??[],i.lineZone??[],ue,0.3,!0),Is);Ls.renderOrder=3,v.add(Ls);let fr=new ye({color:"#3a3a44",roughness:0.6}),ka=new ye({color:"#e8e4da",roughness:0.8}),pr=[];for(let g=-70;g<=70;g+=2)pr.push(oe(g,-13.5));let Wa=[...pr,...[...pr].reverse()],D=new ie(Ui(Wa,3.4,Se(0)+0.02,0,0.06),new ye({map:ze,roughness:0.95,color:"#b9b9c2"}));D.receiveShadow=!0,v.add(D);let ee=P[0],ae=K(0),re=new Lt,te=new ye({color:"#2b2e36",roughness:0.65}),He=cn((g,b)=>{g.fillStyle="#141c26",g.fillRect(0,0,b,b);for(let w=0;w<4;w++)for(let F=0;F<10;F++){let k=y()>0.7,U=6+F*25,W=8+w*62;g.fillStyle=k?"#9a7a42":["#22303f","#2a3c4e","#1d2a38","#31465c"][Math.floor(y()*4)],g.fillRect(U,W,19,50);let Z=g.createLinearGradient(U,W,U+19,W+50);if(Z.addColorStop(0,"rgba(200,222,244,0.34)"),Z.addColorStop(0.45,"rgba(200,222,244,0.04)"),Z.addColorStop(1,"rgba(200,222,244,0.16)"),g.fillStyle=Z,g.fillRect(U,W,19,50),y()>0.55){g.fillStyle="rgba(226,222,210,0.5)";let Q=12+y()*26;for(let de=0;de<Q;de+=4)g.fillRect(U+1,W+de,17,2)}if(k)g.fillStyle="rgba(40,30,18,0.55)",g.fillRect(U+2,W+34,15,16),g.beginPath(),g.arc(U+6+y()*8,W+30,3.4,0,7),g.fill()}g.fillStyle="rgba(10,12,16,0.85)";for(let w=0;w<=4;w++)g.fillRect(0,w*62+2,b,5)},6),ke=88;while(ke>44&&!je(0,-9.9,ke,0,0,9))ke-=8;let qe=84;while(qe>40&&!je(0,-31,qe,-8,8,19))qe-=8;let ut=new ie(new Be(qe*2,10.5,14),te);ut.position.set(0,5.25,-31),ut.castShadow=!0,re.add(ut),He.repeat.set(9,1);let St=new ye({map:He,roughness:0.28,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.15,emissiveMap:He}),Ct=new ie(new Be(qe*2,4.6,0.25),St);Ct.position.set(0,7.9,-23.85),re.add(Ct);let dt=new ie(new Be(qe*2+4,0.35,16),new ye({color:"#454a55",roughness:0.6,metalness:0.25}));dt.position.set(0,10.75,-31),dt.castShadow=!0,re.add(dt);let Nt=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],Ut=qe*2/10;for(let g=0;g<10;g++){let b=-qe+(g+0.5)*Ut,w=new ie(new Be(Ut-3,4.9,0.3),new ye({color:"#101216",roughness:0.85}));w.position.set(b,2.45,-23.85),re.add(w);let F=new ie(new Be(Ut-3,1.15,0.34),new ye({color:Nt[g],roughness:0.5}));F.position.set(b,5.45,-23.85),re.add(F);let k=new ie(new Be(0.14,4.9,0.34),new ye({color:"#3c4048",roughness:0.7}));k.position.set(b,2.45,-23.83),re.add(k);let U=new ie(new Be(Ut-4.5,0.32,0.1),new ye({color:"#3a2c14",emissive:new De("#ffc46b"),emissiveIntensity:1.15}));U.position.set(b,4.45,-23.66),re.add(U);let W=new ie(new Be(2.6,1.5,0.24),new ye({color:"#23262e",roughness:0.8}));W.position.set(b-Ut*0.22,0.78,-23.68),re.add(W);let Z=new ie(new Be(0.5,2.1,0.24),new ye({color:"#0c0c0f",roughness:0.95}));Z.position.set(b+Ut*0.3,1.08,-23.68),re.add(Z);let Q=new ie(new Be(0.55,6.1,0.55),new ye({color:"#454a55",roughness:0.6,metalness:0.3}));Q.position.set(b-Ut/2,3.05,-23.7),re.add(Q);let de=new ie(new Be(Ut-3,0.04,0.28),ka);de.position.set(b,0.07,-16.4),re.add(de)}let Gt=Math.min(19,qe*0.55);while(Gt>7&&!je(0,-23.4,Gt,0,0,19))Gt-=3;let Sn=rs("F1 ANALYSIS · PIT LANE","#101014","#f2f0ea",Gt*2,2.1);Sn.position.set(0,12.15,-23.4),re.add(Sn);let kt=new ie(new Be(Gt*2,2.1,0.16),new ye({color:"#101014",roughness:0.6}));kt.position.set(0,12.15,-23.52),re.add(kt);for(let g of[-Gt*0.7,Gt*0.7]){let b=new ie(new Be(0.24,1.6,0.24),fr);b.position.set(g,10.9,-23.5),re.add(b)}let xt=new ie(new Be(qe*2+4,0.55,0.3),new ye({color:"#59606c",roughness:0.55,metalness:0.3}));xt.position.set(0,11.15,-23.15),re.add(xt);for(let g=0;g<9;g++){let b=new ie(new Be(2.6+y()*2.4,1.1+y()*0.7,2+y()*1.6),new ye({color:["#6a707c","#7c828e","#565c68"][g%3],roughness:0.6,metalness:0.35}));b.position.set(-qe*0.85+g/8*qe*1.7,11.45,-33+y()*6),b.castShadow=!0,re.add(b)}let qn=new ie(new Be(qe*2,0.09,0.09),new ye({color:"#9aa0ac",roughness:0.4,metalness:0.65}));qn.position.set(0,6.35,-23.45),re.add(qn);let Ht=qe;while(Ht>30&&!je(0,-20.4,Ht,-3.4,3.4,16.4))Ht-=6;let Fn=cn((g,b)=>{g.fillStyle="#8f8c84",g.fillRect(0,0,b,b);for(let w=0;w<9000;w++){let F=118+Math.floor(y()*44);g.fillStyle=`rgb(${F},${F-3},${F-10})`,g.fillRect(y()*b,y()*b,2,2)}g.fillStyle="rgba(52,50,46,0.65)",g.fillRect(0,0,b,3),g.fillRect(0,0,3,b);for(let w=0;w<16;w++)g.fillStyle="rgba(40,38,34,0.16)",g.beginPath(),g.ellipse(y()*b,y()*b,12+y()*30,5+y()*10,y()*3,0,7),g.fill()},10),pi=new ie(new Be(Ht*2,0.07,6.8),new ye({map:Fn,roughness:0.95}));pi.position.set(0,0.035,-20.4),pi.receiveShadow=!0,re.add(pi);let bn=ke;while(bn>30&&!je(0,-13.5,bn,-3.4,3.4,9.8))bn-=6;for(let[g,b]of[[-16.75,"#e8e4da"],[-10.35,"#ffd12e"]]){let w=new ie(new Be(bn*2,0.045,0.24),new ye({color:b,roughness:0.8}));w.position.set(0,0.06,g),re.add(w)}let Ei=rs("60","#f2f0ea","#16161d",1.5,1.5);if(Ei.position.set(-ke*0.82,2.6,-10.6),Ei.rotation.y=-Math.PI/2,re.add(Ei),je(0,-47,qe,-5,5,20)){let g=new ie(new Be(qe*2,0.06,11),new ye({map:Fn,color:"#9a978e",roughness:0.97}));g.position.set(0,0.03,-47),g.receiveShadow=!0,re.add(g);for(let b=0;b<6;b++){let w=-qe*0.78+b/5*qe*1.56,F=new Lt,k=new ie(new Be(11.5,3.3,2.7),new ye({color:Nt[b*2%10],roughness:0.45,metalness:0.15}));k.position.y=2.15,k.castShadow=!0,F.add(k);let U=new ie(new Be(11.54,0.55,2.74),new ye({color:"#f2f0ea",roughness:0.5}));U.position.y=1.15,F.add(U);let W=new ie(new Be(2.4,2.5,2.5),new ye({color:"#22242c",roughness:0.5}));W.position.set(7.1,1.55,0),F.add(W);for(let Z of[-4.2,-2.8,5.6,7.6]){let Q=new ie(new pn(0.52,0.52,0.3,14),new ye({color:"#101013",roughness:0.95}));Q.rotation.x=Math.PI/2,Q.position.set(Z,0.52,1.32),F.add(Q)}F.position.set(w,0,-48.5),re.add(F)}}let Jt=new ie(new Be(ke*2,1.05,0.45),new ye({color:"#cfccc2",roughness:0.85}));Jt.position.set(0,0.52,-9.9),Jt.castShadow=!0,re.add(Jt);let zn=new ie(new Be(ke*2,0.16,0.55),new ye({color:"#c8102e",roughness:0.6}));zn.position.set(0,1.12,-9.9),re.add(zn);for(let g=0;g<=Math.floor(ke/4);g++){let b=new ie(new Be(0.22,2.5,0.22),fr);b.position.set(-ke+g*8,2.2,-9.9),re.add(b)}let Hi=new ie(new Be(ke*2,1.7,0.05),new ye({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:In}));Hi.position.set(0,2.5,-9.9),re.add(Hi),re.position.set(ee[0],Se(0),ee[1]),re.rotation.y=-ae,v.add(re);let Yt=new Lt,Tn=new ye({color:"#3a3a44",roughness:0.6}),On=new ye({color:"#22242c",roughness:0.45,metalness:0.55});for(let g of[-15.4,15.4]){for(let w of[-0.55,0.55]){let F=new ie(new Be(0.32,8.6,0.32),On);F.position.set(w,4.3,g),F.castShadow=!0,Yt.add(F)}for(let w=0;w<5;w++){let F=new ie(new Be(1.35,0.14,0.14),On);F.position.set(0,1+w*1.7,g),F.rotation.z=w%2?0.7:-0.7,Yt.add(F)}let b=new ie(new Be(1.8,0.7,1.4),new ye({color:"#8f8c82",roughness:0.9}));b.position.set(0,0.35,g),Yt.add(b)}for(let[g,b]of[[8.35,0],[7.35,0]]){let w=new ie(new Be(0.3,0.3,31.6),On);w.position.set(0,g,b),w.castShadow=!0,Yt.add(w)}for(let g=0;g<=12;g++){let b=new ie(new Be(0.13,1.25,0.13),On);b.position.set(0,7.85,-14.4+g*2.4),b.rotation.x=g%2?0.62:-0.62,Yt.add(b)}let ls=document.createElement("canvas");ls.width=1024,ls.height=96;{let g=ls.getContext("2d");g.fillStyle="#101014",g.fillRect(0,0,1024,96),g.fillStyle="#e10600",g.fillRect(0,72,1024,24),g.fillStyle="#f2f0ea",g.font="bold 52px sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText("F1 ANALYSIS",512,38)}let Va=new Oi(ls);Va.colorSpace=Ln,Va.anisotropy=8;let Vc=new ie(new Be(0.18,1.5,16),new ye({color:"#101014",roughness:0.55}));Vc.position.set(0.32,7.85,0),Yt.add(Vc);let Xc=new ye({map:Va,roughness:0.55}),Xa=new ie(new fn(16,1.5),Xc);Xa.rotation.y=-Math.PI/2,Xa.position.set(0.225,7.85,0),Yt.add(Xa);let Ya=new ie(new fn(16,1.5),Xc);Ya.rotation.y=Math.PI/2,Ya.position.set(0.41500000000000004,7.85,0),Yt.add(Ya);let Yc=new ie(new Be(0.34,0.85,3.4),new ye({color:"#0c0c10",roughness:0.6}));Yc.position.set(-0.45,6.55,0),Yt.add(Yc);for(let g=0;g<5;g++){let b=new ie(new pn(0.21,0.21,0.1,18),new ye({color:"#2a0505",emissive:new De("#ff1a1a"),emissiveIntensity:0.12}));b.rotation.z=Math.PI/2,b.position.set(-0.66,6.55,-1.28+g*0.64),Yt.add(b)}{let g=document.createElement("canvas");g.width=128,g.height=512;let b=g.getContext("2d");b.fillStyle="#101014",b.fillRect(0,0,128,512),b.fillStyle="#e10600",b.fillRect(0,0,128,64),b.fillRect(0,448,128,64),b.fillStyle="#f2f0ea",b.font="bold 44px sans-serif",b.textAlign="center",b.save(),b.translate(64,256),b.rotate(-Math.PI/2),b.fillText("F1 ANALYSIS",0,15),b.restore();let w=new Oi(g);w.colorSpace=Ln,w.anisotropy=8;let F=new ye({map:w,roughness:0.6,side:In});for(let de of[-15.4,15.4]){let ge=new ie(new fn(1.15,4.6),F);ge.rotation.y=-Math.PI/2,ge.position.set(-0.78,4.35,de),Yt.add(ge)}let k=document.createElement("canvas");k.width=256,k.height=128;let U=k.getContext("2d");for(let de=0;de<6;de++)for(let ge=0;ge<12;ge++)U.fillStyle=(de+ge)%2?"#101014":"#f2f0ea",U.fillRect(ge*22,de*22,22,22);let W=new Oi(k);W.colorSpace=Ln;let Z=new ie(new fn(3.2,1.6),new ye({map:W,roughness:0.65,side:In}));Z.rotation.y=-Math.PI/2,Z.position.set(-0.1,9.45,0),Yt.add(Z);let Q=new ie(new Be(0.09,1.9,0.09),On);Q.position.set(-0.1,9.1,-1.65),Yt.add(Q)}for(let g=0;g<10;g++)for(let b=0;b<2;b++){let w=new ie(new Be(0.75,0.06,1.5),new ye({color:(g+b)%2?"#101014":"#f2f0ea",roughness:0.8}));w.position.set(-0.38+b*0.76,0.06,-6.75+g*1.5),Yt.add(w)}Yt.position.set(ee[0],Se(0),ee[1]),Yt.rotation.y=-ae,v.add(Yt);let If=new ye({color:"#f2f0ea",roughness:0.8});for(let g=0;g<20;g++){let b=Math.floor(g/2),w=g%2===0?-3.2:3.2,F=18+b*16,k=Math.round((1-F/i.total)*N)%N,[U,W]=oe(k,w),Z=new Lt;for(let[Q,de,ge,Ie]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let j=new ie(new Be(Q,0.045,de),If);j.position.set(ge,0,Ie),Z.add(j)}Z.position.set(U,Se(k)+0.065,W),Z.rotation.y=-K(k),v.add(Z)}let qc=cn((g,b)=>{g.fillStyle="#26262f",g.fillRect(0,0,b,b);let w=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600","#27a79c","#e8e4da","#3a3f4a","#ff87bc","#64c4ff"],F=["#d9a878","#b87f52","#8a5a38","#eec39a"],k=b/14;for(let U=0;U<14;U++){let W=U*k;g.fillStyle=U%2?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.16)",g.fillRect(0,W,b,k);for(let Z=4;Z<b;Z+=11){if(Z%128>112)continue;if(y()>0.88)continue;let Q=Z+(y()-0.5)*3;if(g.fillStyle=w[Math.floor(y()*w.length)],g.fillRect(Q-3.4,W+k*0.42,6.8,k*0.52),g.fillStyle=F[Math.floor(y()*F.length)],g.beginPath(),g.arc(Q,W+k*0.3,3.1,0,7),g.fill(),y()>0.72)g.fillStyle=w[Math.floor(y()*w.length)],g.fillRect(Q-3.4,W+k*0.3-3.4,6.8,2.6)}}for(let U=112;U<b;U+=128)g.fillStyle="rgba(16,16,20,0.75)",g.fillRect(U,0,16,b),g.fillStyle="rgba(210,214,220,0.5)",g.fillRect(U+7,0,2,b)},3,512);qc.repeat.set(7,1);let Lf=cn((g,b)=>{g.fillStyle="#c9ced6",g.fillRect(0,0,b,b);for(let w=0;w<8;w++){let F=g.createLinearGradient(w*b/8,0,(w+1)*b/8,0);F.addColorStop(0,"rgba(70,76,88,0.4)"),F.addColorStop(0.3,"rgba(255,255,255,0.28)"),F.addColorStop(1,"rgba(70,76,88,0.32)"),g.fillStyle=F,g.fillRect(w*b/8,0,b/8,b)}g.fillStyle="rgba(90,96,108,0.5)";for(let w=0;w<4;w++)g.fillRect(0,w*b/4,b,3)},6),mr=[],xo=(g,b,w)=>{for(let F of[w,w*0.8,w*0.62])for(let k of[30,35,40,46])for(let U of[0,0.01,-0.01,0.025,-0.025]){let W=Math.floor(g+U*N),Z=b*k;if(!je(W,Z,F/2,-6.5,7,19))continue;let Q=new Lt,de=new ye({color:"#565a63",roughness:0.9}),ge=new ye({map:qc,roughness:0.95});for(let st=0;st<5;st++){let ft=new ie(new Be(F,1.5,2.7),[de,de,ge,de,de,ge]);ft.position.set(0,0.95+st*1.35,-4.5+st*2.5),ft.castShadow=!0,Q.add(ft)}let Ie=new ie(new Be(F,7.8,0.35),de);Ie.position.set(0,3.9,6.6),Q.add(Ie);let j=new ie(new Be(F,1.4,0.3),new ye({color:"#c8102e",roughness:0.6}));j.position.set(0,0.7,-6.1),Q.add(j);let ce=rs("F1 ANALYSIS","#101014","#f2f0ea",Math.min(F*0.62,30),1.15);ce.rotation.y=Math.PI,ce.position.set(0,0.72,-6.28),Q.add(ce);for(let st of[-F/2,F/2]){let ft=new ie(new Be(0.35,7.6,13),de);ft.position.set(st,3.8,0.4),Q.add(ft);let Ze=new ie(new Be(2.6,8.6,3.2),new ye({color:"#6a6e78",roughness:0.85}));Ze.position.set(st*0.94,4.3,4.6),Ze.castShadow=!0,Q.add(Ze);let gt=new ie(new Be(0.7,6.8,0.18),new ye({color:"#22303f",roughness:0.3,metalness:0.3,emissive:new De("#ffd98a"),emissiveIntensity:0.22}));gt.position.set(st*0.94,4.4,2.95),Q.add(gt)}let se=new ie(new Be(F+3,0.28,13.5),new ye({map:Lf,roughness:0.5,metalness:0.35}));se.position.set(0,9.4,0.4),se.rotation.x=0.045,se.castShadow=!0,Q.add(se);let G=new ie(new Be(F+3,0.55,0.25),new ye({color:"#16161d",roughness:0.6}));G.position.set(0,9.15,-6.3),Q.add(G);let le=rs("GRANDSTAND","#e10600","#ffffff",Math.min(F*0.5,24),0.95);le.rotation.y=Math.PI,le.position.set(0,8.35,-6.32),Q.add(le);for(let st of[-F/2+2,-F/4,0,F/4,F/2-2]){let ft=new ie(new Be(0.38,9.4,0.38),Tn);ft.position.set(st,4.7,6.2),Q.add(ft);let Ze=new ie(new Be(0.16,0.16,12.4),Tn);Ze.position.set(st,8.55,0.2),Ze.rotation.x=-0.1,Q.add(Ze)}let Fe=["#e10600","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea"];for(let st=0;st<6;st++){let ft=-F/2+3+st/5*(F-6),Ze=new ie(new pn(0.045,0.045,2.6,6),Tn);Ze.position.set(ft,10.7,5.6),Q.add(Ze);let gt=new ie(new fn(1.7,1),new ye({color:Fe[st],roughness:0.8,side:In}));gt.position.set(ft+0.87,11.45,5.6),gt.rotation.y=0.35,Q.add(gt)}let[Oe,nt]=oe(W,Z);Q.position.set(Oe,we(W,30),nt),Q.rotation.y=-K(W)+(Z>0?0:Math.PI),Kc.add(Q),mr.push([Oe,nt,F/2+9]);return}},Kc=new Lt;v.add(Kc),xo(0,1,56),xo(Math.floor(N*0.3),1,42),xo(Math.floor(N*0.55),-1,42),xo(Math.floor(N*0.8),1,42);let Mo=He.clone();Mo.repeat.set(3,1),Mo.needsUpdate=!0;let $c=new ye({map:Mo,roughness:0.28,metalness:0.35,emissive:new De("#ffd98a"),emissiveMap:Mo,emissiveIntensity:0.15});{let g=new ye({color:"#454a55",roughness:0.6,metalness:0.25}),b=new ye({color:"#6a707c",roughness:0.6,metalness:0.35}),w=new ye({color:"#22242c",roughness:0.55}),F=[[0.13,-1,"RACE CONTROL"],[0.38,1,"MEDIA CENTRE"],[0.63,-1,"HOSPITALITY"],[0.88,1,"PADDOCK CLUB"]];for(let[k,U,W]of F){let Z=Math.floor(k*N)%N,Q=!1;for(let de of[U,-U]){if(Q)break;if(de<0&&(Z<N*0.1||Z>N*0.9))continue;for(let ge of[36,42,48,55]){let Ie=de*ge,[j,ce]=oe(Z,Ie);if(!je(Z,Ie,12.5,-6,6,20))continue;if(!mr.every(([nt,st,ft])=>Math.hypot(nt-j,st-ce)>ft+14))continue;let se=new Lt,G=new ie(new Be(24,7.5,11),[te,te,g,te,te,$c]);G.position.y=3.75,G.castShadow=!0,G.receiveShadow=!0,se.add(G);let le=new ie(new Be(25,0.35,12),g);le.position.y=7.68,le.castShadow=!0,se.add(le);for(let nt of[-7,0.5,7.5]){let st=new ie(new Be(3.2,1.1,2.4),b);st.position.set(nt,8.4,1.5-Math.abs(nt)*0.12),st.castShadow=!0,se.add(st)}let Fe=new ie(new Be(9,0.25,2.4),w);Fe.position.set(0,2.7,-6.6),Fe.castShadow=!0,se.add(Fe);let Oe=rs(W,"#101014","#f2f0ea",11,1.15);Oe.rotation.y=Math.PI,Oe.position.set(0,6.45,-5.62),se.add(Oe),se.position.set(j,we(Z,ge),ce),se.rotation.y=-K(Z)+(Ie>0?0:Math.PI),v.add(se),Q=!0;break}}}}let gr=p==="low"?0.45:p==="medium"?0.75:1,at=new Wt,vn={ferrisWheel:null,ferrisR:0,ferrisHubY:0,cabins:[],boats:null,waterTex:null},bo=null,yr=(g,b,w)=>mr.every(([F,k,U])=>Math.hypot(F-g,k-b)>U+w),_r=(g,b)=>b<0&&(g<N*0.1||g>N*0.9),vo=(g,b,w,F,k)=>{let U=new H(...g),W=new H(...b),Z=W.clone().sub(U),Q=new ie(_o,F);return Q.scale.set(w*2,Z.length(),w*2),Q.position.copy(U).add(W).multiplyScalar(0.5),Q.quaternion.setFromUnitVectors(new H(0,1,0),Z.normalize()),Q.castShadow=p!=="low",k.add(Q),Q},Eo=(g,b,w)=>{for(let F of g){let k=Math.floor(F*N)%N;for(let U of[1,-1]){if(_r(k,U))continue;for(let W of b){let[Z,Q]=oe(k,U*W);if(pe(Z,Q,w+21)<w+20)continue;if(B(Z,Q,w)||C(Z,Q,w))continue;if(!yr(Z,Q,w))continue;return{idx:k,x:Z,y:Q,side:U,offAbs:W}}}}return null},Bi=(g,b,w,F)=>Math.max(we(g,b),J(w,F,b))-0.15;if(R.water&&bt){let g=bt,b=cn((Q,de)=>{Q.fillStyle="#cfe2e8",Q.fillRect(0,0,de,de);for(let ge=0;ge<240;ge++){Q.strokeStyle=ge%3?"rgba(255,255,255,0.35)":"rgba(90,140,160,0.4)",Q.lineWidth=2;let Ie=y()*de,j=y()*de,ce=14+y()*42;Q.beginPath(),Q.moveTo(Ie,j),Q.quadraticCurveTo(Ie+ce/2,j-3-y()*4,Ie+ce,j),Q.stroke()}},1,256);b.repeat.set(Math.max(4,g.hw/16),Math.max(3,g.hd/16)),vn.waterTex=b,bo=new ye({map:b,color:R.water.color,roughness:0.16,metalness:0.08,transparent:!0,opacity:0.94,emissive:new De(R.water.color),emissiveIntensity:0.06});let w=new ie(new fn(g.hw*2,g.hd*2),bo);w.rotation.set(-Math.PI/2,0,0);let F=new Lt;F.add(w),F.position.set(g.cxr,0.1,g.cyr),F.rotation.y=-g.ang,w.receiveShadow=!0,v.add(F);let k=new ye({color:"#9a968c",roughness:0.95}),U=new ie(new Be(g.hw*2,1.1,5),k);U.position.set(0,0.35,g.hd-2.5),U.receiveShadow=!0,F.add(U);let W=new ie(new Be(g.hw*2,0.24,0.7),new ye({color:"#e8e4da",roughness:0.8}));W.position.set(0,0.95,g.hd-0.4),F.add(W);let Z=Math.round(R.water.boats*gr);if(Z>0){let Q=new Lt,de=new Bt(Xn,new ye({color:"#ffffff",roughness:0.55}),Z),ge=new Bt(Xn,new ye({color:"#f2f0ea",roughness:0.6}),Z),Ie=new Bt(_o,new ye({color:"#6a707c",roughness:0.5,metalness:0.4}),Z),j=new fn(1,1);j.translate(0.5,0.5,0);let ce=new Bt(j,new ye({color:"#f6f2e8",roughness:0.85,side:In}),Z),se=["#f2f0ea","#2a5a8c","#c0392f","#e8e4da","#1d4e79","#d8d5cc","#27a79c"],G=Math.cos(g.ang),le=Math.sin(g.ang);for(let Fe=0;Fe<Z;Fe++){let Oe=Fe<Z*0.7,nt=(y()*2-1)*g.hw*0.92,st=Oe?g.hd-9-y()*16:(y()*2-1)*g.hd*0.72,ft=g.cxr+nt*G-st*le,Ze=g.cyr+nt*le+st*G,gt=6.5+y()*8,jt=Oe?-g.ang+(y()-0.5)*0.25:y()*Math.PI*2;at.position.set(ft,0.55,Ze),at.rotation.set(0,jt,0),at.scale.set(gt,1.15,2.4+y()*0.9),at.updateMatrix(),de.setMatrixAt(Fe,at.matrix),de.setColorAt(Fe,new De(se[Fe%se.length])),at.position.y=1.45,at.scale.set(gt*0.42,0.95,1.9),at.updateMatrix(),ge.setMatrixAt(Fe,at.matrix);let Qt=6+y()*5;at.position.y=1+Qt/2,at.scale.set(0.16,Qt,0.16),at.updateMatrix(),Ie.setMatrixAt(Fe,at.matrix),at.position.y=1.2,at.scale.set(gt*0.34,Qt*0.82,1),at.updateMatrix(),ce.setMatrixAt(Fe,at.matrix)}Q.add(de,ge,Ie,ce),v.add(Q),vn.boats=Q}}if(R.nearBuildings){let g=R.nearBuildings,b=g.stepM/gr,w=Math.max(2,Math.round(b/i.total*N)),F=[];for(let k=0;k<N;k+=w)for(let U of[-1,1]){if(_r(k,U)||y()>0.82)continue;let W=15+y()*15,Z=13+y()*12,Q=g.h[0]+y()*(g.h[1]-g.h[0]);for(let de of[27,34,43,54]){let ge=U*de,[Ie,j]=oe(k,ge);if(!je(k,ge,W/2,-Z/2,Z/2,20))continue;if(B(Ie,j,Math.max(W,Z)/2)||C(Ie,j,Math.max(W,Z)/2))continue;if(!yr(Ie,j,Math.max(W,Z)/2))continue;F.push({x:Ie,y:j,base:Bi(k,de,Ie,j),rotY:-K(k)+(y()-0.5)*0.12,w:W,h:Q,d:Z});break}}if(F.length>0){let k=new Bt(Xn,rt,F.length),U=new Bt(Xn,new ye({color:"#7a766c",roughness:0.9}),F.length);F.forEach((W,Z)=>{at.position.set(W.x,W.base+W.h/2,W.y),at.rotation.set(0,W.rotY,0),at.scale.set(W.w,W.h,W.d),at.updateMatrix(),k.setMatrixAt(Z,at.matrix),k.setColorAt(Z,new De(g.palette[Z%g.palette.length])),at.position.y=W.base+W.h+0.5,at.scale.set(W.w*0.82,1,W.d*0.82),at.updateMatrix(),U.setMatrixAt(Z,at.matrix)}),k.castShadow=p!=="low",k.receiveShadow=!0,v.add(k,U)}}if(R.landmark==="ferris"){let g=Eo([0.2,0.42,0.64,0.84,0.08],[72,88,104,62],34)??Eo([0.3,0.55,0.78],[58,70],26);if(g){let b=g.offAbs>=70?25:19,w=b+4.5,F=new Lt,k=new ye({color:"#d8dde4",roughness:0.4,metalness:0.55}),U=new ye({color:"#c8102e",roughness:0.5});for(let se of[-3.2,3.2])vo([-b*0.58,0,se],[0,w,0],0.42,k,F),vo([b*0.58,0,se],[0,w,0],0.42,k,F),vo([-b*0.4,w*0.42,se],[b*0.4,w*0.42,se],0.18,k,F);let W=new ie(new Be(b*1.5,0.7,11),new ye({color:"#8f8c82",roughness:0.95}));W.position.y=0.35,W.receiveShadow=!0,F.add(W);let Z=new ie(new Be(5,3,4),U);Z.position.set(b*0.62,1.5,5.5),Z.castShadow=p!=="low",F.add(Z);let Q=new Lt;Q.position.y=w;let de=new ie(new ei(b,0.34,8,48),k);de.castShadow=p!=="low",Q.add(de);let ge=new ie(new ei(b*0.7,0.2,8,40),k);Q.add(ge);for(let se=0;se<12;se++){let G=se/12*Math.PI*2;vo([0,0,0],[Math.cos(G)*b,Math.sin(G)*b,0],0.13,k,Q)}let Ie=new ie(new pn(1.5,1.5,7.6,14),U);Ie.rotation.x=Math.PI/2,Q.add(Ie),F.add(Q);let j=["#c8102e","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea","#ff87bc","#64c4ff"],ce=p==="low"?10:16;for(let se=0;se<ce;se++){let G=new ie(new Be(3.1,2.7,3.1),new ye({color:j[se%j.length],roughness:0.5,emissive:new De("#ffd98a"),emissiveIntensity:0.12}));G.castShadow=p!=="low",F.add(G),vn.cabins.push({m:G,ph:se/ce*Math.PI*2})}F.position.set(g.x,Bi(g.idx,g.offAbs,g.x,g.y),g.y),F.rotation.y=g.side>0?-K(g.idx):Math.PI-K(g.idx),v.add(F),vn.ferrisWheel=Q,vn.ferrisR=b,vn.ferrisHubY=w}}else if(R.landmark==="hangars"){if(Ke){let k=Ke,U=cn((Q,de)=>{Q.fillStyle="#3c3c44",Q.fillRect(0,0,de,de);for(let ge=0;ge<5000;ge++){let Ie=48+Math.floor(y()*36);Q.fillStyle=`rgb(${Ie},${Ie},${Ie+5})`,Q.fillRect(y()*de,y()*de,2,2)}Q.fillStyle="#e8e4da",Q.fillRect(0,6,de,5),Q.fillRect(0,de-11,de,5);for(let ge=8;ge<de;ge+=42)Q.fillRect(ge,de/2-3,24,6);for(let ge=0;ge<6;ge++)Q.fillRect(10,18+ge*36,34,14)},1,256);U.repeat.set(Math.max(3,k.hw/60),1);let W=new ie(new fn(k.hw*2,k.hd*2),new ye({map:U,roughness:0.95}));W.rotation.set(-Math.PI/2,0,0);let Z=new Lt;Z.add(W),Z.position.set(k.cxr,0.06,k.cyr),Z.rotation.y=-k.ang,W.receiveShadow=!0,v.add(Z)}let g=new ye({color:"#7c828c",roughness:0.75,metalness:0.25}),b=new ye({color:"#5d646e",roughness:0.65,metalness:0.35}),w=new ye({color:"#3a4048",roughness:0.7,metalness:0.3}),F=0;for(let k of[0.16,0.38,0.6,0.82]){if(F>=3)break;let U=Eo([k],[118,145,175,98],30);if(!U)continue;let W=new Lt,Z=new ie(new Be(36,7,27),g);Z.position.y=3.5,Z.castShadow=p!=="low",Z.receiveShadow=!0,W.add(Z);let Q=new ie(new pn(13.5,13.5,36,16),b);Q.rotation.z=Math.PI/2,Q.scale.set(1,1,0.52),Q.position.y=6.4,Q.castShadow=p!=="low",W.add(Q);let de=new ie(new Be(26,6.4,0.4),w);de.position.set(0,3.2,-13.6),W.add(de);for(let ge=-2;ge<=2;ge++){let Ie=new ie(new Be(0.35,6.4,0.5),g);Ie.position.set(ge*5.2,3.2,-13.65),W.add(Ie)}if(W.position.set(U.x,Bi(U.idx,U.offAbs,U.x,U.y),U.y),W.rotation.y=-K(U.idx)+(U.side>0?0:Math.PI),v.add(W),F++,F===1){let ge=new Lt,Ie=new ie(new Be(4.2,17,4.2),g);Ie.position.y=8.5,Ie.castShadow=p!=="low",ge.add(Ie);let j=new ie(new Be(7.5,3.2,7.5),new ye({color:"#22303f",roughness:0.25,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.3}));j.position.y=18.6,ge.add(j);let ce=new ie(new Be(8.4,0.5,8.4),b);if(ce.position.y=20.4,ge.add(ce),ge.position.set(U.x+30,Bi(U.idx,U.offAbs,U.x,U.y),U.y+14),pe(ge.position.x,ge.position.z,42)>=41&&!B(ge.position.x,ge.position.z,8))v.add(ge)}}}else if(R.landmark==="banking"){let g=Eo([0.24,0.5,0.74,0.05],[125,150,175,110],66);if(g){let b=new Lt,w=new ye({color:"#8a877e",roughness:0.95}),F=new ye({color:"#6e6b62",roughness:0.95}),k=p==="low"?16:26,U=58,W=new Bt(Xn,w,k),Z=new Bt(Xn,new ye({color:"#c8102e",roughness:0.7}),k);for(let Q=0;Q<k;Q++){let de=-1.05+Q/(k-1)*2.1,ge=Math.sin(de)*58,Ie=(Math.cos(de)-1)*58,j=5.5+Math.cos(de*0.8)*1.6;if(at.position.set(ge,j,Ie),at.rotation.order="YXZ",at.rotation.set(0,-de,0.52),at.scale.set(121.80000000000001/k+0.6,0.85,13.5),at.updateMatrix(),W.setMatrixAt(Q,at.matrix),at.position.set(ge-Math.cos(de)*5.4,j+3.1,Ie+Math.sin(de)*5.4),at.scale.set(121.80000000000001/k+0.6,0.7,0.8),at.updateMatrix(),Z.setMatrixAt(Q,at.matrix),Q%4===0){let ce=new ie(new Be(1.6,j,1.6),F);ce.position.set(ge,j/2-0.4,Ie),b.add(ce)}}at.rotation.order="XYZ",W.castShadow=p!=="low",W.receiveShadow=!0,b.add(W,Z),b.position.set(g.x,Bi(g.idx,g.offAbs,g.x,g.y),g.y),b.rotation.y=-K(g.idx)+(g.side>0?0:Math.PI),v.add(b)}}else if(R.landmark==="dunes"){let g=Math.round(95*gr),b=new Bt(new ts(1,12,8),new ye({color:"#ffffff",roughness:1}),g),w=0;for(let F=0;F<g*9&&w<g;F++){let k=Math.floor(y()*N),U=y()>0.5?1:-1;if(_r(k,U))continue;let W=34+y()*85,[Z,Q]=oe(k,U*W),de=7+y()*11,ge=5+y()*8;if(pe(Z,Q,40)<16.5+Math.max(de,ge)*0.8)continue;if(B(Z,Q,2)||!yr(Z,Q,de))continue;let Ie=1.6+y()*3.2;at.position.set(Z,Bi(k,W,Z,Q)-Ie*0.32,Q),at.rotation.set(0,y()*Math.PI,0),at.scale.set(de,Ie,ge),at.updateMatrix(),b.setMatrixAt(w,at.matrix),b.setColorAt(w,new De(["#d8c69a","#cdb586","#e2d0a4","#c4ae7c"][w%4])),w++}b.count=w,b.receiveShadow=!0,v.add(b)}if(R.palms>0){let g=Math.round(R.palms*gr),b=cn((W,Z)=>{W.clearRect(0,0,Z,Z),W.strokeStyle="#3c7038",W.lineWidth=5,W.beginPath(),W.moveTo(4,Z/2),W.lineTo(Z-4,Z/2),W.stroke(),W.lineWidth=3;for(let Q=14;Q<Z-6;Q+=11){let de=34*(1-Q/(Z*1.5));W.strokeStyle=Q%22?"#478544":"#356b34",W.beginPath(),W.moveTo(Q,Z/2),W.lineTo(Q+16,Z/2-de),W.stroke(),W.beginPath(),W.moveTo(Q,Z/2),W.lineTo(Q+16,Z/2+de),W.stroke()}});b.repeat.set(1,1);let w=new fn(4.4,1.5);w.translate(2.2,0,0);let F=new Bt(new pn(0.16,0.3,1,7),new ye({color:"#8a7256",roughness:1}),g),k=new Bt(w,new ye({map:b,alphaTest:0.35,side:In,roughness:1}),g*7),U=0;for(let W=0;W<g*12&&U<g;W++){let Z=Math.floor(y()*N),Q=y()>0.5?1:-1;if(_r(Z,Q))continue;let de=23+y()*58,[ge,Ie]=oe(Z,Q*de);if(pe(ge,Ie,21)<20.5||B(ge,Ie,1)||!yr(ge,Ie,3))continue;let j=6.5+y()*4.5,ce=0.06+y()*0.14,se=y()*Math.PI*2,G=Bi(Z,de,ge,Ie);at.position.set(ge,G+j/2,Ie),at.rotation.order="YXZ",at.rotation.set(0,se,ce),at.scale.set(1,j,1),at.updateMatrix(),F.setMatrixAt(U,at.matrix);let le=ge-Math.sin(ce)*(j/2)*Math.cos(se)*2*0.5,Fe=Ie+Math.sin(ce)*(j/2)*Math.sin(se)*2*0.5,Oe=G+Math.cos(ce)*j;for(let nt=0;nt<7;nt++){at.position.set(le,Oe,Fe),at.rotation.set(0,se+nt/7*Math.PI*2+y()*0.3,-0.38-y()*0.3);let st=0.85+y()*0.45;at.scale.set(st,st,st),at.updateMatrix(),k.setMatrixAt(U*7+nt,at.matrix)}U++}at.rotation.order="XYZ",F.count=U,k.count=U*7,F.castShadow=p==="high",v.add(F,k)}if(R.cactus){let g=Math.round(70*gr),b=new ye({color:"#ffffff",roughness:0.9}),w=new Bt(new ar(0.42,1,3,8),b,g),F=new Bt(new ar(0.26,1,3,8),b,g*2),k=0;for(let U=0;U<g*12&&k<g;U++){let W=Math.floor(y()*N),Z=y()>0.5?1:-1;if(_r(W,Z))continue;let Q=24+y()*72,[de,ge]=oe(W,Z*Q);if(pe(de,ge,21)<20.5||B(de,ge,1)||!yr(de,ge,3))continue;let Ie=2.2+y()*2.6,j=y()*Math.PI*2,ce=Bi(W,Q,de,ge),se=new De(["#3e7038","#478544","#356b34","#528c44"][k%4]);at.position.set(de,ce+Ie/2,ge),at.rotation.set(0,j,0),at.scale.set(1,Ie/1.84,1),at.updateMatrix(),w.setMatrixAt(k,at.matrix),w.setColorAt(k,se);for(let G=0;G<2;G++){let le=G===0?1:-1,Fe=de+Math.cos(j)*le*0.72,Oe=ge-Math.sin(j)*le*0.72;at.position.set(Fe,ce+Ie*(0.52+G*0.16),Oe),at.scale.set(1,Ie*0.42/1.52,1),at.updateMatrix(),F.setMatrixAt(k*2+G,at.matrix),F.setColorAt(k*2+G,se)}k++}w.count=k,F.count=k*2,w.castShadow=p==="high",v.add(w,F)}let So=Math.round((p==="low"?150:p==="medium"?240:400)*R.treeDensity),To=new Bt(new pn(0.2,0.34,2.8,6),new ye({color:"#ffffff",roughness:1}),So),xr=new Bt(new lr(2.3,7.5,8),new ye({color:"#ffffff",roughness:1}),So),Mr=new Bt(new Fa(1.85,1),new ye({color:"#ffffff",roughness:1,flatShading:!0}),So),lt=new Wt,ni=0,Jc=R.canopy;for(let g=0;g<So;g++){let b=0,w=0,F=0,k=!1;for(let de=0;de<14&&!k;de++){F=Math.floor(y()*N);let ge=(y()>0.5?1:-1)*(R.treeOff[0]+y()*(R.treeOff[1]-R.treeOff[0]));[b,w]=oe(F,ge),k=pe(b,w,21)>=20.5&&!B(b,w,2)&&!C(b,w,2)}if(!k)continue;let U=(0.7+y()*1.05)*R.treeH,W=we(F,40),Z=y()>R.pineShare;lt.position.set(b,W+1.4*U,w),lt.scale.set(U,U,U),lt.rotation.set(0,y()*Math.PI,(y()-0.5)*0.05),lt.updateMatrix(),To.setMatrixAt(ni,lt.matrix),To.setColorAt(ni,new De(["#4a3626","#5a4230","#3e2e20"][ni%3]));let Q=new De(Jc[Math.floor(y()*Jc.length)]);lt.position.set(b,W+(Z?4.6:6)*U,w),lt.scale.set(U*(Z?1.25:1),U*(Z?0.62:1),U*(Z?1.25:1)),lt.rotation.set(0,y()*Math.PI,0),lt.updateMatrix(),xr.setMatrixAt(ni,lt.matrix),xr.setColorAt(ni,Q),lt.position.set(b+(y()-0.5)*1.2*U,W+(Z?6.1:8.6)*U,w+(y()-0.5)*1.2*U),lt.scale.set(U*(Z?0.95:0.55),U*(Z?0.8:0.9),U*(Z?0.95:0.55)),lt.rotation.set(y()*0.6,y()*Math.PI,y()*0.6),lt.updateMatrix(),Mr.setMatrixAt(ni,lt.matrix),Mr.setColorAt(ni,Q.clone().multiplyScalar(1.18)),ni++}To.count=ni,xr.count=ni,Mr.count=ni,xr.castShadow=p==="high",Mr.castShadow=p==="high";let br=new Lt;br.add(To),br.add(xr),br.add(Mr),v.add(br);let Zc=new ye({color:"#2a2a33",emissive:new De("#dfeaff"),emissiveIntensity:0}),jc=R.floodCount,Kn=[];for(let g=0;g<jc;g++){let b=Math.floor(g/jc*N),w=g%2?1:-1;for(let F of[w,-w]){let k=!1;for(let U of[19.5,23,27]){let[W,Z]=oe(b,F*U);if(pe(W,Z,18)<17.5)continue;Kn.push({idx:b,x:W,y:Z,side:F}),k=!0;break}if(k)break}}let wo=new Bt(new pn(0.16,0.22,15,6),Tn,Math.max(1,Kn.length)),qa=new Bt(new Be(2.6,1.1,0.35),Zc,Math.max(1,Kn.length));Kn.forEach((g,b)=>{lt.position.set(g.x,we(g.idx,20)+R.floodH/2,g.y),lt.scale.set(1,R.floodH/15,1),lt.rotation.set(0,-K(g.idx),0),lt.updateMatrix(),wo.setMatrixAt(b,lt.matrix),lt.position.y=we(g.idx,20)+R.floodH-0.4,lt.scale.set(1,1,1),lt.updateMatrix(),qa.setMatrixAt(b,lt.matrix)}),wo.count=Kn.length,qa.count=Kn.length,v.add(wo),v.add(qa);let Qc=new Mn({color:"#bcd8ff",transparent:!0,opacity:0,blending:Ma,depthWrite:!1}),Ao=new Bt(new ts(2.6,12,8),Qc,Math.max(1,Kn.length)),eh=new Mn({color:"#9fc4ee",transparent:!0,opacity:0,blending:Ma,depthWrite:!1,side:In}),Ro=new Bt(new lr(11,1,14,1,!0),eh,Math.max(1,Kn.length));Kn.forEach((g,b)=>{let w=we(g.idx,20);lt.position.set(g.x,w+R.floodH-0.4,g.y),lt.scale.set(1.5,0.62,1.5),lt.rotation.set(0,0,0),lt.updateMatrix(),Ao.setMatrixAt(b,lt.matrix),lt.position.set(g.x,w+R.floodH/2,g.y),lt.scale.set(1,R.floodH,1),lt.updateMatrix(),Ro.setMatrixAt(b,lt.matrix)}),Ao.count=Kn.length,Ro.count=Kn.length,Ao.renderOrder=5,Ro.renderOrder=4,v.add(Ao),v.add(Ro);let vr=(g,b,w,F="#16161d",k="#f2f0ea")=>{let U=Math.floor(g*N)%N,W=0,Z=0,Q=!1,de=b;for(let Oe of[b,-b])if([W,Z]=oe(U,Oe),pe(W,Z,16)>=15){Q=!0,de=Oe;break}if(!Q)return;let ge=Math.max(we(U,Math.abs(de)),Se(U)-0.5),Ie=K(U),j=-Math.cos(Ie)-Math.sin(Ie)*Math.sign(de)*-0.35,ce=-Math.sin(Ie)+Math.cos(Ie)*Math.sign(de)*-0.35,se=Math.atan2(j,ce),G=new Lt;for(let Oe of[-1.15,1.15]){let nt=new ie(new Be(0.16,3.6,0.16),Tn);nt.position.set(Oe,1.8,-0.14),G.add(nt)}let le=new ie(new Be(3.5,1.85,0.12),new ye({color:"#22242c",roughness:0.6}));le.position.set(0,4.35,-0.07),le.castShadow=!0,G.add(le);let Fe=rs(w,F,k,3.4,1.75);Fe.position.set(0,4.35,0.01),G.add(Fe),G.position.set(W,ge,Z),G.rotation.y=se,v.add(G)};vr(0.3333333333333333,15.8,"S2"),vr(0.6666666666666666,15.8,"S3"),vr(0.995,15.8,"S1");let th=[...i.corners??[]].sort((g,b)=>g.apexKmh-b.apexKmh).slice(0,6).map((g)=>({i:g.index,sign:g.sign}));for(let g of th)for(let[b,w]of[[150,"150"],[100,"100"],[50,"50"]]){let F=Math.round(b/i.total*N);vr(((g.i-F)%N+N)%N/N,-g.sign*15.8,w,"#f2f0ea","#16161d")}if(i.drsZone){let g=-9999;i.drsZone.forEach((b,w)=>{let F=i.drsZone?.[(w-1+N)%N];if(b&&!F&&w-g>N*0.1)g=w,vr(w/N,15.8,"DRS","#0d3d24","#2fbf71")})}let nh=[];{let g=(j,ce,se)=>mr.every(([G,le,Fe])=>Math.hypot(G-j,le-ce)>Fe+se),b=(j,ce)=>ce<0&&(j<N*0.1||j>N*0.9);[[0.09,1],[0.21,-1],[0.34,1],[0.47,-1],[0.6,1],[0.73,-1],[0.86,1],[0.96,1]].forEach(([j,ce],se)=>{let G=Math.floor(j*N)%N;for(let le of[ce,-ce]){if(b(G,le))continue;let Fe=!1;for(let Oe of[19.5,22.5,26]){let nt=le*Oe,[st,ft]=oe(G,nt);if(!je(G,nt,2.9,-1.4,1.4,16.8))continue;if(!g(st,ft,3))continue;let Ze=new Lt,gt=new ie(new Be(3.1,2.4,2.7),new ye({color:"#7a766c",roughness:0.95}));gt.position.y=-0.9,Ze.add(gt);let jt=new ie(new Be(2.8,2.35,2.4),new ye({color:"#e6e1d4",roughness:0.85}));jt.position.y=1.18,jt.castShadow=!0,Ze.add(jt);let Qt=new ie(new Be(2.5,0.85,0.14),new ye({color:"#1d2a38",roughness:0.25,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.18}));Qt.position.set(0,1.62,-1.22),Ze.add(Qt);let on=new ie(new Be(3.3,0.22,2.9),new ye({color:"#e8641c",roughness:0.65}));on.position.y=2.48,on.castShadow=!0,Ze.add(on);let qt=rs(`M${se+1}`,"#16161d","#f47600",1.1,0.62);qt.rotation.y=Math.PI,qt.position.set(0,0.72,-1.24),Ze.add(qt);let Nn=new ie(new pn(0.04,0.04,3.4,6),Tn);Nn.position.set(1.7,1.7,-0.9),Ze.add(Nn);let mn=new ie(new fn(1.05,0.65),new ye({color:"#f47600",roughness:0.85,side:In}));mn.position.set(2.24,3.05,-0.9),mn.rotation.y=0.4,Ze.add(mn),Ze.position.set(st,we(G,Oe),ft),Ze.rotation.y=-K(G)+(nt>0?0:Math.PI),v.add(Ze),Fe=!0;break}if(Fe)break}});let F=cn((j,ce)=>{j.fillStyle="#0d1017",j.fillRect(0,0,ce,ce),j.fillStyle="#e10600",j.fillRect(14,14,74,34),j.fillStyle="#ffffff",j.font="bold 24px sans-serif",j.textAlign="center",j.fillText("LIVE",51,39);let se=["#e10600","#3671c6","#f47600","#27a79c","#ffd12e","#e8e4da","#64c4ff","#ff87bc"];for(let G=0;G<8;G++)j.fillStyle="rgba(255,255,255,0.09)",j.fillRect(14,64+G*22,118,17),j.fillStyle=se[G],j.fillRect(14,64+G*22,7,17),j.fillStyle="rgba(255,255,255,0.75)",j.fillRect(30,70+G*22,52-G*4,6);j.strokeStyle="#f2f0ea",j.lineWidth=5,j.beginPath(),j.moveTo(168,196),j.bezierCurveTo(160,120,210,66,238,96),j.bezierCurveTo(262,122,226,150,240,186),j.bezierCurveTo(248,208,196,216,168,196),j.stroke(),j.fillStyle="#e10600",j.beginPath(),j.arc(206,84,7,0,7),j.fill(),j.fillStyle="rgba(255,255,255,0.85)",j.font="bold 19px sans-serif",j.textAlign="left",j.fillText("F1 ANALYSIS",150,36)});for(let[j,ce]of[[0.17,1],[0.44,-1],[0.7,1]]){let se=Math.floor(j*N)%N;for(let G of[ce,-ce]){if(b(se,G))continue;let le=!1;for(let Fe of[27,31,36]){let Oe=G*Fe,[nt,st]=oe(se,Oe);if(!je(se,Oe,4.8,-0.6,0.6,23))continue;if(!g(nt,st,4))continue;let ft=new Lt;for(let on of[-3.4,3.4]){let qt=new ie(new Be(0.42,8.6,0.42),Tn);qt.position.set(on,2.6,0.5),qt.castShadow=!0,ft.add(qt)}let Ze=new ye({map:F,roughness:0.4,emissive:new De("#ffffff"),emissiveMap:F,emissiveIntensity:0.5});nh.push(Ze);let gt=new ye({color:"#16181f",roughness:0.6}),jt=new ie(new Be(9.4,5.3,0.4),[gt,gt,gt,gt,gt,Ze]);jt.position.y=7.4,jt.castShadow=!0,ft.add(jt);let Qt=rs("F1 ANALYSIS","#101014","#f2f0ea",6.4,0.85);Qt.rotation.y=Math.PI,Qt.position.set(0,4.35,-0.24),ft.add(Qt),ft.position.set(nt,we(se,Fe),st),ft.rotation.y=-K(se)+(Oe>0?0:Math.PI),v.add(ft),le=!0;break}if(le)break}}let U=Math.max(2,Math.round((p==="low"?30:20)/i.total*N)),W=[];for(let j=0;j<N;j+=U)for(let ce of[-1,1]){if(!R.hedge||b(j,ce)||y()>0.62)continue;let[se,G]=oe(j,ce*17.6),le=K(j);if(pe(se,G,18)<16.4)continue;if(pe(se+Math.cos(le)*7.5,G+Math.sin(le)*7.5,18)<15.9)continue;if(pe(se-Math.cos(le)*7.5,G-Math.sin(le)*7.5,18)<15.9)continue;if(!g(se,G,-4))continue;W.push({idx:j,x:se,y:G})}let Z=new Bt(new ts(1,10,7),new ye({color:"#ffffff",roughness:1}),Math.max(1,W.length));W.forEach((j,ce)=>{lt.position.set(j.x,we(j.idx,17.6)+0.62,j.y),lt.rotation.set(0,-K(j.idx),0),lt.scale.set(5.4+y()*2.2,0.95+y()*0.4,1.15+y()*0.4),lt.updateMatrix(),Z.setMatrixAt(ce,lt.matrix),Z.setColorAt(ce,new De(R.hedgeCols[ce%R.hedgeCols.length]))}),Z.count=W.length,Z.castShadow=p!=="low",Z.receiveShadow=!0,v.add(Z);let Q=Math.round((p==="low"?85:210)*(R.hedge?1:0.7)),de=new Bt(new po(1,18),new ye({color:"#ffffff",roughness:1,transparent:!0,opacity:0.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),Q),ge=0;for(let j=0;j<Q*5&&ge<Q;j++){let ce=Math.floor(y()*N),se=19+y()*52,[G,le]=oe(ce,(y()>0.5?1:-1)*se),Fe=3+y()*6,Oe=2.2+y()*4.5;if(pe(G,le,30)<15.4+Math.max(Fe,Oe))continue;if(B(G,le,Math.max(Fe,Oe))||C(G,le,Math.max(Fe,Oe)))continue;lt.position.set(G,we(ce,se)+0.05,le),lt.rotation.set(-Math.PI/2,0,y()*Math.PI),lt.scale.set(Fe,Oe,1),lt.updateMatrix(),de.setMatrixAt(ge,lt.matrix),de.setColorAt(ge,new De(R.patchCols[ge%R.patchCols.length])),ge++}de.count=ge,de.renderOrder=1,v.add(de);let Ie=cn((j,ce)=>{j.clearRect(0,0,ce,ce);for(let se=0;se<110;se++){let G=ce*(0.14+y()*0.72),le=(y()-0.5)*ce*0.34,Fe=ce*(0.06+y()*0.4);j.strokeStyle=["#3d6b34","#4d7f3e","#5d8a42","#2f5c30","#6b9448"][se%5],j.lineWidth=3,j.beginPath(),j.moveTo(G,ce),j.quadraticCurveTo(G+le*0.3,ce*0.6,G+le,Fe),j.stroke()}for(let se=0;se<16;se++)j.fillStyle=["#f2ecd8","#e8c854","#e8a8c8"][se%3],j.beginPath(),j.arc(ce*(0.16+y()*0.68),ce*(0.18+y()*0.42),3.2,0,7),j.fill()});Ie.repeat.set(1,1);{let j=Math.round((p==="low"?500:p==="medium"?550:950)*R.tuftMul),ce=new fn(1.15,0.62);ce.translate(0,0.31,0);let se=new ye({map:Ie,alphaTest:0.42,side:In,roughness:1}),G=new Bt(ce,se,j),le=new Bt(ce,se,j),Fe=R.tuftTint,Oe=0;for(let nt=0;nt<j*6&&Oe<j;nt++){let st=Math.floor(y()*N),ft=y()>0.5?1:-1;if(b(st,ft))continue;let Ze=15.6+y()*20,[gt,jt]=oe(st,ft*Ze);if(pe(gt,jt,17)<15.1)continue;if(B(gt,jt,1)||C(gt,jt,1))continue;if(!g(gt,jt,2))continue;let Qt=Math.max(we(st,Ze),J(gt,jt,Ze))-0.04,on=0.9+y()*0.8,qt=y()*Math.PI,Nn=new De(Fe[Math.floor(y()*Fe.length)]);for(let[mn,hn]of[[G,0],[le,Math.PI/2]])lt.position.set(gt,Qt,jt),lt.rotation.set(0,qt+hn,0),lt.scale.set(on,0.7+y()*0.45,on),lt.updateMatrix(),mn.setMatrixAt(Oe,lt.matrix),mn.setColorAt(Oe,Nn);Oe++}G.count=Oe,le.count=Oe,G.receiveShadow=!0,le.receiveShadow=!0,v.add(G),v.add(le)}{let j=p==="low"?70:130,ce=new Bt(new po(1,20),new ye({color:"#ffffff",roughness:1,transparent:!0,opacity:0.15,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),j),se=0;for(let G=0;G<j*7&&se<j;G++){let le=Math.floor(y()*N),Fe=34+y()*72,[Oe,nt]=oe(le,(y()>0.5?1:-1)*Fe),st=16+y()*19,ft=3+y()*2.4,Ze=pe(Oe,nt,90);if(Ze<16+st/2)continue;if(B(Oe,nt,st/2)||C(Oe,nt,st/2))continue;if(!g(Oe,nt,0))continue;let gt=Math.max(we(le,Fe),J(Oe,nt,Ze))-0.02;lt.position.set(Oe,gt+0.05,nt),lt.rotation.set(-Math.PI/2,0,y()*Math.PI),lt.scale.set(st/2,ft/2,1),lt.updateMatrix(),ce.setMatrixAt(se,lt.matrix),ce.setColorAt(se,new De(R.stripCols[se%R.stripCols.length])),se++}ce.count=se,ce.renderOrder=1,v.add(ce)}}let Ka=p==="low"?350:p==="medium"?650:1100,Co=new Float32Array(Ka*3);for(let g=0;g<Ka;g++)Co[g*3]=(y()-0.5)*100,Co[g*3+1]=y()*36,Co[g*3+2]=(y()-0.5)*100;let $a=new Xt;$a.setAttribute("position",new $t(Co,3));let Po=new Fi($a,new Di({color:"#bcd2e8",size:0.32,transparent:!0,opacity:0.5}));Po.visible=!1,v.add(Po);let Er=260,mi=new Float32Array(Er*3),Io=new Float32Array(Er*3),Sr=new Float32Array(Er);mi.fill(-999);let Ja=new Xt;Ja.setAttribute("position",new $t(mi,3));let Za=new Di({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),Df=new Fi(Ja,Za);v.add(Df);let Tr=160,gi=new Float32Array(Tr*3),Ds=new Float32Array(Tr*3),wr=new Float32Array(Tr);gi.fill(-999);let ja=new Xt;ja.setAttribute("position",new $t(gi,3));let Ff=new Fi(ja,new Di({color:"#ffb347",size:0.16,transparent:!0,opacity:0.95,depthWrite:!1,blending:Ma}));v.add(Ff);let Qa=0,Of=(g,b,w,F,k,U)=>{let W=Qa;Qa=(Qa+1)%Tr,gi.set([g,b,w],W*3),Ds.set([F,k,U],W*3),wr[W]=0.45+Math.random()*0.3},Ar=420,yi=new Float32Array(Ar*3),_i=new Float32Array(Ar*3),Rr=new Float32Array(Ar);yi.fill(-999);let el=new Xt;el.setAttribute("position",new $t(yi,3));let Nf=new Di({color:"#d7e6f2",size:2.7,transparent:!0,opacity:0.26,depthWrite:!1}),ih=new Fi(el,Nf);ih.renderOrder=3,v.add(ih);let tl=0,sh=(g,b,w,F,k,U)=>{let W=tl;tl=(tl+1)%Ar,yi.set([g,b,w],W*3),_i.set([F,k,U],W*3),Rr[W]=0.8+Math.random()*0.7},nl=0,rh=(g,b,w,F,k,U)=>{let W=nl;nl=(nl+1)%Er,mi.set([g,b,w],W*3),Io.set([F,k,U],W*3),Sr[W]=0.9},il=240,Cr=new Bt(new fn(2.4,0.42),new Mn({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),il);Cr.rotation.x=0;let sl=0,rl=0;for(let g=0;g<il;g++)lt.position.set(0,-10,0),lt.scale.set(1,1,1),lt.rotation.set(-Math.PI/2,0,0),lt.updateMatrix(),Cr.setMatrixAt(g,lt.matrix);v.add(Cr);let zt=Ba(h.current.design.body,h.current.design.stripe,h.current.design.wing,!1,h.current.design.number,h.current.design.era??"2026",h.current.design.pattern??"classic",h.current.design.driver??Pf);v.add(zt.group);let Gn=null,zi=new Lt,oh=[];for(let g=0;g<8;g++){let b=new ie(new ar(0.26,0.85,3,8),new ye({color:g%2?"#23232c":"#c8102e",roughness:0.8}));b.position.set(-3+g*0.9,0.85,g%2?2.2:-2.2),b.castShadow=!0,zi.add(b),oh.push(b);let w=new ie(new pn(0.36,0.36,0.5,14),new ye({color:"#0b0b0d",roughness:0.95}));w.position.set(-3+g*0.9,0.25,g%2?3.1:-3.1),zi.add(w)}zi.visible=!1,v.add(zi);let ol=new yn(50,3.8,0.3,900),ii=Ba("#2e7fd9","#bfe0ff","#1d4e79",!0,h.current.design.number,h.current.design.era??"2026",h.current.design.pattern??"classic");ii.group.visible=!1,v.add(ii.group);let al=new Map,ll=!1,ah=[],Uf={leafsDark:{color:R.leafDark,map:null},leafsGreen:{color:R.leafGreen,map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},lh=(g)=>{let b=g.clone(),w=Uf[b.name];if(w?.color)b.color.set(w.color);if(w&&w.map===null)b.map=null;if(w?.emissive)b.emissive.set(w.emissive),b.emissiveIntensity=0,ah.push(b);if(b.name==="net")b.alphaTest=0.3,b.side=In,b.depthWrite=!0;return b.roughness=Math.max(b.roughness,0.85),b.metalness=0,b},si=(g,b,w=!1)=>{if(b.length===0)return;g.updateMatrixWorld(!0);let F=new Un().setFromObject(g),k=F.getCenter(new H),U=F.getSize(new H);g.traverse((W)=>{let Z=W;if(!Z.isMesh)return;let Q=Z.geometry.clone();Q.applyMatrix4(Z.matrixWorld),Q.translate(-k.x,-F.min.y,-k.z);let de=new Bt(Q,lh(Z.material),b.length),ge=new wt,Ie=new Dn,j=new jn;if(b.forEach((ce,se)=>{if(j.set(0,ce.rotY,ce.flat?Math.PI/2:0),Ie.setFromEuler(j),ge.compose(new H(ce.x,ce.y,ce.z),Ie,new H(ce.scale[0]/U.x,ce.scale[1]/U.y,ce.scale[2]/U.z)),de.setMatrixAt(se,ge),ce.tint)de.setColorAt(se,new De(ce.tint))}),de.castShadow=w,de.receiveShadow=!0,de.instanceMatrix.needsUpdate=!0,de.instanceColor)de.instanceColor.needsUpdate=!0;v.add(de)})},I1=(g,b,w,F,k,U,W)=>{let Z=new Un().setFromObject(g),Q=Z.getCenter(new H),de=Z.getSize(new H),ge=g.clone(!0);ge.traverse((j)=>{let ce=j;if(!ce.isMesh)return;ce.castShadow=!0,ce.receiveShadow=!0,ce.material=lh(ce.material)});let Ie=new Lt;return ge.position.set(-Q.x,-Z.min.y,-Q.z),Ie.add(ge),Ie.scale.set(W[0]/de.x,W[1]/de.y,W[2]/de.z),Ie.position.set(w,F,k),Ie.rotation.y=U,b.add(Ie),Ie},cl=(g,b)=>{if(!mr.every(([W,Z,Q])=>Math.hypot(W-g,Z-b)>Q))return!1;let w=g-ee[0],F=b-ee[1],k=w*Math.cos(ae)+F*Math.sin(ae),U=-w*Math.sin(ae)+F*Math.cos(ae);if(Math.abs(k)<92&&U<-17&&U>-42)return!1;return Math.hypot(w,F)>55},hl=p==="low",Hf=new Bc,Bf=async(g)=>(await Hf.loadAsync(g1(g))).scene;(async()=>{let g=[[df,(se)=>si(se,b.pine,p==="high")],[ff,(se)=>si(se,b.oak,p==="high")],[pf,(se)=>si(se,b.def,p==="high")],[mf,(se)=>si(se,k)],[gf,(se)=>si(se,U)],[xf,(se)=>si(se,W)],[yf,(se)=>si(se,de.red)],[_f,(se)=>si(se,de.white)],[hf,(se)=>si(se,ge)],[uf,(se)=>si(se,Ie)],[Mf,(se)=>{si(se,j),wo.visible=!1}]],b={pine:[],oak:[],def:[]},w=Math.round((hl?150:385)*R.treeDensity),F=0;for(let se=0;se<4400*Math.max(1,R.treeDensity)&&F<w;se++){let G=Math.floor(y()*N),le=y()>0.5?1:-1,[Fe,Oe]=oe(G,le*(R.treeOff[0]+2+y()*(R.treeOff[1]-R.treeOff[0]))),nt=2+Math.floor(y()*5);for(let st=0;st<nt&&F<w;st++){let ft=Fe+(y()-0.5)*20,Ze=Oe+(y()-0.5)*20;if(pe(ft,Ze,21)<20||!cl(ft,Ze)||B(ft,Ze,2)||C(ft,Ze,2))continue;let gt=y(),jt=gt<R.pineShare?"pine":gt<R.pineShare+R.oakShare?"oak":"def",Qt=(jt==="pine"?8+y()*6:jt==="oak"?6.5+y()*4.5:7+y()*5)*R.treeH,on=(jt==="pine"?Qt*0.36:Qt*0.52)*(0.85+y()*0.4);b[jt].push({x:ft,y:we(G,34),z:Ze,rotY:y()*Math.PI*2,scale:[on,Qt,on*(0.85+y()*0.3)],tint:R.glbTint[Math.floor(y()*R.glbTint.length)]}),F++}}let k=[];for(let se=0;se<1500&&k.length<(hl?75:190)*R.bushMul;se++){let G=Math.floor(y()*N),[le,Fe]=oe(G,(y()>0.5?1:-1)*(18+y()*30));if(pe(le,Fe,18)<16.5||!cl(le,Fe)||B(le,Fe,1))continue;let Oe=1+y()*1.3;k.push({x:le,y:we(G,22),z:Fe,rotY:y()*Math.PI*2,scale:[Oe*(1.5+y()*0.7),Oe,Oe*(1.5+y()*0.7)],tint:["#ffffff","#dceccf","#c8deb8","#eef0d8"][Math.floor(y()*4)]})}let U=[];for(let se=0;se<750&&U.length<60*R.rockMul;se++){let G=Math.floor(y()*N),[le,Fe]=oe(G,(y()>0.5?1:-1)*(20+y()*48));if(pe(le,Fe,18)<17||!cl(le,Fe)||B(le,Fe,1))continue;let Oe=0.7+y()*1.2;U.push({x:le,y:we(G,26),z:Fe,rotY:y()*Math.PI*2,scale:[Oe*(2.2+y()*1.2),Oe,Oe*(2.6+y()*1.4)],tint:["#ffffff","#d8d2c6","#c2bcb0","#e6e0d2"][Math.floor(y()*4)]})}let W=[],Z=hl?14:9,Q=Math.max(2,Math.round(Z/i.total*N));for(let se=0;se<N;se+=Q)for(let G of[-15.5,15.5]){if(G<0&&(se<N*0.045||se>N*0.955))continue;let[le,Fe]=oe(se,G),Oe=K(se),nt=(Z+0.4)/2;if(pe(le,Fe,16)<14.6)continue;if(pe(le+Math.cos(Oe)*nt,Fe+Math.sin(Oe)*nt,16)<14.2)continue;if(pe(le-Math.cos(Oe)*nt,Fe-Math.sin(Oe)*nt,16)<14.2)continue;W.push({x:le,y:we(se,15.5),z:Fe,rotY:-K(se),scale:[Z+0.4,3,0.25]})}let de={red:[],white:[]},ge=[],Ie=[];for(let se of th){let G=-se.sign,le=Math.max(1,Math.round(4.2/i.total*N)),Fe=0;for(let Oe=-9;Oe<=9;Oe++){let nt=se.i+Oe*le,[st,ft]=oe(nt,G*12.9);if(pe(st,ft,14)>=11.8)de[Fe++%2?"white":"red"].push({x:st,y:we(nt,12.9),z:ft,rotY:-K(nt),scale:[4.3,0.55,0.45]})}for(let Oe=-1;Oe<=1;Oe++){let nt=se.i+Oe*Math.max(1,Math.round(7/i.total*N)),[st,ft]=oe(nt,-G*9.4);if(pe(st,ft,12)>=8.6)ge.push({x:st,y:we(nt,9.4),z:ft,rotY:y()*Math.PI,scale:[0.5,0.58,0.5]})}for(let Oe=0;Oe<5;Oe++){let nt=se.i+(Oe-2)*Math.max(1,Math.round(3.2/i.total*N)),[st,ft]=oe(nt,G*14.1);if(pe(st,ft,15)<12.6)continue;for(let Ze=0;Ze<3;Ze++)Ie.push({x:st,y:we(nt,14.1)+0.21+Ze*0.42,z:ft,rotY:y()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(Oe+Ze)%3]})}}let j=Kn.map((se)=>({x:se.x,y:we(se.idx,20),z:se.y,rotY:-K(se.idx)+(se.side>0?Math.PI:0),scale:[2.4,R.floodH,1.3]})),ce=await Promise.allSettled(g.map(async([se,G])=>{let le=await Bf(se);if(!ll)G(le)}));if(!ll&&ce.some((se)=>se.status==="fulfilled")){if(b.pine.length+b.oak.length+b.def.length>0)br.visible=!1;ul=""}})();let zf=(g,b)=>{let w=R1[g];v.background=new De(b&&g==="day"?"#5d6b78":w.bg);let F={day:[R.skyTop,R.skyHorizon],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[k,U]=F[g];if(Ce.top.value.set(b&&g==="day"?"#54626e":k),Ce.horizon.value.set(b&&g==="day"?"#93a1ab":U),ct.forEach((Z,Q)=>{Z.opacity=(g==="night"?0.1:b?0.85:0.58)*(Q===0?1:0.72),Z.color.set(g==="sunset"?"#f0b28a":g==="night"?"#5a6a86":b?"#8b98a3":"#ffffff")}),g==="sunset")vt.position.set(z-1650,190,Ve+620),vt.scale.set(760,760,1),ht.color.set("#ff8a3c"),ht.opacity=b?0.12:0.95;else if(g==="night")vt.position.set(z+1150,780,Ve-900),vt.scale.set(240,240,1),ht.color.set("#cfe0f4"),ht.opacity=b?0.08:0.85;else vt.position.set(z+1250,640,Ve+700),vt.scale.set(560,560,1),ht.color.set("#fff3d0"),ht.opacity=b?0.1:0.95;let W={day:["#dfe8ff",R.hemiGround],sunset:["#8a6474","#33281f"],night:["#2c3d63","#0d1016"]};A.color.set(b&&g==="day"?"#aebac4":W[g][0]),A.groundColor.set(W[g][1]);for(let Z of nh)Z.emissiveIntensity=g==="night"?1.15:g==="sunset"?0.8:0.5;Ye.roughness=b?g==="night"?0.16:0.34:g==="night"?0.55:0.96,Ye.metalness=b?0.42:g==="night"?0.18:0.02,Ye.color.set(b?"#8d939e":"#ffffff"),v.fog=new Ta(g==="day"&&!b?new De(R.fogDay):v.background,b?w.fog[0]*0.45:w.fog[0],b?w.fog[1]*0.52:w.fog[1]),A.intensity=w.hemi*(b?0.8:1),S.intensity=w.sun*(b?0.45:1),S.color.set(w.sunColor),E.toneMappingExposure=w.exposure,v.environmentIntensity=g==="day"?b?0.35:0.55:g==="sunset"?0.45:b?0.62:0.5,Zc.emissiveIntensity=(g==="night"?2.4:g==="sunset"?1.1:R.floodGlow>1.4?0.35:0)*R.floodGlow;for(let Z of ah)Z.emissiveIntensity=g==="night"?1.6:g==="sunset"?0.8:0.05;if(St.emissiveIntensity=g==="day"?0.15:0.9,$c.emissiveIntensity=g==="day"?0.15:0.85,rt.emissiveIntensity=(g==="night"?0.55:g==="sunset"?0.3:0.04)*R.skylineGlow,V.intensity=g==="day"?b?0.15:0.3:g==="sunset"?0.16:0.07,V.color.set(g==="sunset"?"#e8b48f":"#cfe0f4"),I.intensity=(g==="night"?850:g==="sunset"?380:0)*R.floodGlow,Qc.opacity=(g==="night"?0.22:g==="sunset"?0.12:0)*Math.min(1.4,R.floodGlow),eh.opacity=(g==="night"?0.03:g==="sunset"?0.016:0)*Math.min(1.4,R.floodGlow),bo)bo.emissiveIntensity=g==="night"?0.16:g==="sunset"?0.1:0.06},ul="",Lo=()=>{let g=u.clientWidth||640,b=u.clientHeight||400;E.setSize(g,b,!1),_.aspect=g/b,_.updateProjectionMatrix()};if(Lo(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return E.render(v,_),E.domElement.toDataURL("image/png")}catch{return null}};let ch=new ResizeObserver(Lo);ch.observe(u);let cs=new H(z,60,Ve+80),Pr=new H(z,1,Ve),dl=0,hh=performance.now(),uh="",fl=0,Do=0,pl=0,Ir=0,Gf=new H,kf=new H,Wf=new H,Vf=new Set,dh=(g)=>{dl=requestAnimationFrame(dh);let b=Math.min(0.05,Math.max(0,(g-hh)/1000));hh=g;let w=h.current,F=w.timeOfDay??"day",k=`${F}-${w.rain}`;if(k!==ul)ul=k,zf(F,w.rain);if(vn.ferrisWheel){vn.ferrisWheel.rotation.z+=b*0.055;let G=vn.ferrisWheel.rotation.z;for(let le of vn.cabins){let Fe=G+le.ph;le.m.position.set(Math.cos(Fe)*vn.ferrisR,vn.ferrisHubY+Math.sin(Fe)*vn.ferrisR-1.9,0)}}if(vn.boats)vn.boats.position.y=Math.sin(g/1400)*0.09;if(vn.waterTex)vn.waterTex.offset.x=g/90000%1,vn.waterTex.offset.y=Math.sin(g/7000)*0.01;if((w.quality??"auto")==="auto"&&b>0){if(fl+=b,Do+=1,pl+=b,pl>1&&Do>12){let G=Do/fl;if(G<50&&m>0.85){if(Ir=0,m=Math.max(0.85,m-0.15),E.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),Lo(),m<=1&&E.shadowMap.enabled)E.shadowMap.enabled=!1,S.castShadow=!1,v.traverse((le)=>{let Fe=le.material;if(Array.isArray(Fe))Fe.forEach((Oe)=>{Oe.needsUpdate=!0});else if(Fe)Fe.needsUpdate=!0})}else if(G>58&&m<x){if(Ir+=1,Ir>=2)Ir=0,m=Math.min(x,m+0.1),E.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),Lo()}else Ir=0;fl=0,Do=0,pl=0}}{let G=w.racingLineLevel??"full",le=w.racingLine!==!1;if(Ps.visible=le&&G!=="braking",Ls.visible=le&&G==="braking",fi.vertexColors=G!=="minimal",fi.color.set(G==="minimal"?"#f2f0ea":"#ffffff"),fi.opacity=G==="minimal"?0.38:0.78,G!==uh)uh=G,fi.needsUpdate=!0}let U=s.current;if(U){let G=Math.hypot(U.vx,U.vy),le=U.arc!==void 0?fe(U.arc):_t(U.x,U.y),Fe=Math.atan(Math.max(-0.12,Math.min(0.12,U.grade??Ge(U.arc??0))));zt.group.position.set(U.x,le+0.05,U.y),za(zt.group,U.heading,Fe,-(U.steer??0)*Math.min(0.05,G*0.0006));for(let We of zt.frontWheels)We.rotation.y=-(U.steer??0)*0.42;for(let We of zt.extraFront)We.rotation.y=-(U.steer??0)*0.42;for(let We of zt.allWheels)We.rotation.y+=G*b/0.36;zt.glbSpin+=G*b/0.35;for(let We of zt.extraSpin)We.rotation.z=-zt.glbSpin;for(let We of zt.glbWheels){if(We.front)We.wrap.rotation.y=-(U.steer??0)*0.42;We.node.rotation.x=zt.glbSpin}let Oe=-(U.steer??0)*1.85;zt.steering.rotation.x=Oe;for(let We of zt.forearms){let an=We.side*zt.wheelR*0.94,ri=new H(zt.wheelCentre.x-0.06,zt.wheelCentre.y+0.035*Math.cos(Oe)-an*Math.sin(Oe),0.035*Math.sin(Oe)+an*Math.cos(Oe)),Gi=ri.clone().sub(We.elbow),Ti=Math.max(0.05,Gi.length());We.mesh.scale.set(0.072,Ti,0.072),We.mesh.position.copy(We.elbow).add(ri).multiplyScalar(0.5),We.mesh.quaternion.setFromUnitVectors(new H(0,1,0),Gi.normalize())}zt.driverBody.visible=w.cameraMode!=="cockpit"||Boolean(w.photoMode);{let We=w.dashRef?.current,Tt=Math.round(G*3.6),an=We?.gear??"N",ri=We?.rpm??0,Gi=We?.redline??13600,Ti=Math.max(0,Math.min(1,ri/Math.max(1,Gi)));if(zt.shiftLights.forEach((ki,ln)=>{let Wi=Ti>0.52+ln*0.048;ki.emissiveIntensity+=((Wi?2.6:0.06)-ki.emissiveIntensity)*Math.min(1,b*18)}),zt.dash){let ki=`${an}|${Tt}|${Math.round(Ti*20)}|${We?.drs?1:0}`;if(ki!==zt.dash.key){zt.dash.key=ki;let ln=zt.dash.ctx;ln.fillStyle="#0a0c12",ln.fillRect(0,0,256,160);for(let Wi=0;Wi<10;Wi++)ln.fillStyle=Ti>0.52+Wi*0.048?Wi<5?"#2fbf71":Wi<8?"#ffd12e":"#e10600":"#23232c",ln.fillRect(14+Wi*23.4,10,19,13);if(ln.textAlign="center",ln.fillStyle="#f2f0ea",ln.font="900 84px sans-serif",ln.fillText(an,82,118),ln.font="800 44px sans-serif",ln.fillText(String(Tt),182,96),ln.font="700 19px sans-serif",ln.fillStyle="#9b978c",ln.fillText("km/h",182,122),We?.drs)ln.fillStyle="#2fbf71",ln.font="900 24px sans-serif",ln.fillText("DRS",182,150);zt.dash.tex.needsUpdate=!0}}}{let We=Math.max(0,Math.min(100,U.damage??0)),Tt=We/100;if(zt.frontWing.rotation.x=Tt*0.16,zt.frontWing.position.y=-Tt*0.07,zt.fwFlap)zt.fwFlap.rotation.x=-0.38+(We>25?Math.sin(g/47)*0.14*Tt+Tt*0.5:0)}zt.drsFlap.rotation.z=U.drsOpen?0.55:0.08;let nt=w.brakingRef?.current??!1;for(let We of zt.brakeGlow)We.emissiveIntensity+=((nt&&G>12?2.6:0)-We.emissiveIntensity)*Math.min(1,b*9);zt.rainLight.emissiveIntensity=w.rain?Math.sin(g/130)>0?3:0.2:0;let st=bf[U.compound??"medium"]??"#ffd12e",ft=U.tyreTemp??95;for(let We of zt.compoundRings)if(We.color.set(st),ft>114)We.emissive.set("#ff4400"),We.emissiveIntensity=Math.min(1.6,(ft-114)*0.08);else if(ft<82)We.emissive.set("#2255aa"),We.emissiveIntensity=Math.min(0.9,(82-ft)*0.04);else We.emissiveIntensity=0;let Ze=Math.cos(U.heading),gt=Math.sin(U.heading);if((w.throttleRef?.current??!1)&&G<14||U.offTrack){Za.color.set(U.offTrack?"#a3916b":"#d8d5cc");for(let We=0;We<2;We++)rh(U.x-Ze*2+(y()-0.5),le+0.4,U.y-gt*2+(y()-0.5),-Ze*3+(y()-0.5)*2,1.6+y(),-gt*3+(y()-0.5)*2)}if((U.damage??0)>32&&G>6){Za.color.set("#5a5a60");let We=(U.damage??0)>65?3:2;for(let Tt=0;Tt<We;Tt++)rh(U.x+Ze*2.2+(y()-0.5)*0.5,le+0.45,U.y+gt*2.2+(y()-0.5)*0.5,-Ze*G*0.16+(y()-0.5),1.8+y()*1.4,-gt*G*0.16+(y()-0.5))}if((U.damage??0)>48&&G>16)for(let We=0;We<3;We++){let Tt=y()>0.35?1:-1;Of(U.x+Ze*2.55-gt*Tt*0.92,le+0.1,U.y+gt*2.55+Ze*Tt*0.92,-Ze*(6+y()*9)+(y()-0.5)*3,1+y()*2.6,-gt*(6+y()*9)+(y()-0.5)*3)}if(w.rain&&G>14){let We=G>45?7:G>28?5:3;for(let Tt=0;Tt<We;Tt++){let an=Tt%2===0?-0.85:0.85;sh(U.x-Ze*2.1-gt*an+(y()-0.5)*0.4,le+0.35+y()*0.3,U.y-gt*2.1+Ze*an+(y()-0.5)*0.4,-Ze*G*(0.3+y()*0.22)+(y()-0.5)*2.4,3.2+y()*G*0.075,-gt*G*(0.3+y()*0.22)+(y()-0.5)*2.4)}}if(rl-=b,rl<=0&&G>16&&(Math.abs(U.steer??0)>0.62||nt)){rl=0.05;for(let We of[-0.85,0.85]){let Tt=sl;sl=(sl+1)%il,lt.position.set(U.x-Ze*1.95-gt*We,le+0.075,U.y-gt*1.95+Ze*We),lt.scale.set(1,1,1),lt.rotation.set(-Math.PI/2,0,U.heading),lt.updateMatrix(),Cr.setMatrixAt(Tt,lt.matrix)}Cr.instanceMatrix.needsUpdate=!0}let Qt=U.steer??0,on=w.cameraMode==="tv",qt=(on?15.5:7.4+G*0.016)*(w.cameraDistance??1),Nn=(on?6.8:2.3+G*0.005)*(w.cameraHeight??1),mn=on?0:-Qt*Math.min(1.3,G*0.018),hn=Gf.set(U.x+U.vx*0.06-Ze*qt-gt*mn,le+Nn,U.y+U.vy*0.06-gt*qt+Ze*mn);for(let We of[1,0.78,0.58,0.4]){let Tt=U.x+(hn.x-U.x)*We,an=U.y+(hn.z-U.y)*We;if(pe(Tt,an,20)<=13||We===0.4){hn.x=Tt,hn.z=an,hn.y=le+Nn*(0.55+0.45*We);break}}hn.y=Math.max(hn.y,_t(hn.x,hn.z)+Nn*0.8);let hs=on?11:8.5+G*0.11,Fo=on?0:Qt*Math.min(4,G*0.05),Lr=U.x+Ze*hs-gt*Fo,Dr=U.y+gt*hs+Ze*Fo,fh=kf.set(Lr,_t(Lr,Dr)+0.85,Dr);if(cs.distanceTo(hn)>18||cs.distanceTo(Wf.set(U.x,le,U.y))<4.2)cs.copy(hn),Pr.copy(fh);cs.lerp(hn,1-Math.exp(-b*(5.2+G*0.05))),_.position.copy(cs),_.up.set(0,1,0);let ph=w.cameraShake??1,Xf=w.brakingRef?.current??!1,Fr=ph*(0.006*Math.min(1,G/60)+(U.offTrack?0.05*Math.min(1,G/40):0)+(Xf&&G>25?0.014:0));if(Fr>0.0015&&!w.photoMode&&!on&&w.cameraMode!=="cockpit")_.position.y+=(Math.sin(g/31)+Math.sin(g/17.3)*0.55)*Fr*0.66,_.position.x+=Math.sin(g/47)*Fr*0.5,_.position.z+=Math.sin(g/53)*Fr*0.4;Pr.lerp(fh,1-Math.exp(-b*7.5)),_.lookAt(Pr);let mh=u.clientWidth/Math.max(1,u.clientHeight),gh=on?44:mh>1.9?52:mh>1.35?56:64,yh=w.fovEffect===!1?gh:gh+Math.min(8,G*0.09);if(Math.abs(_.fov-yh)>0.05)_.fov+=(yh-_.fov)*(1-Math.exp(-b*2.2)),_.updateProjectionMatrix();if((w.cameraMode==="cockpit"||w.cameraMode==="nose"||w.cameraMode==="pod")&&!w.photoMode){let We=u.clientWidth/Math.max(1,u.clientHeight),Tt=w.cameraMode==="nose"?{fwd:2.2,up:0.78,lat:0,lookUp:0.52,lookDist:45,fov:60}:w.cameraMode==="pod"?{fwd:-0.55,up:1.66,lat:0,lookUp:0.72,lookDist:45,fov:56}:{fwd:-0.32,up:1.34,lat:0.055,lookUp:We>1.9?-3.4:We>1.35?-2.9:-2.2,lookDist:16,fov:We>1.9?57:We>1.35?60:68},an=Fr*(w.cameraMode==="cockpit"?1.5:1);_.position.set(U.x+Ze*Tt.fwd-gt*Qt*Tt.lat,le+Tt.up+(Math.sin(g/29)+Math.sin(g/16.7)*0.5)*an*0.7,U.y+gt*Tt.fwd+Ze*Qt*Tt.lat);let ri=w.cameraMode==="cockpit"?Qt*Math.min(0.045,G*0.0007)*ph:0;_.up.set(-gt*ri,1,Ze*ri).normalize();let Gi=U.x+Ze*Tt.lookDist-gt*Qt*4.2,Ti=U.y+gt*Tt.lookDist+Ze*Qt*4.2,ki=w.cameraMode==="cockpit"?le+Tt.up+Tt.lookUp:_t(Gi,Ti)+Tt.lookUp;_.lookAt(Gi,ki,Ti),cs.copy(_.position),Pr.set(Gi,ki,Ti);let ln=w.fovEffect===!1?Tt.fov:Tt.fov+Math.min(5,G*0.06);if(Math.abs(_.fov-ln)>0.05)_.fov+=(ln-_.fov)*(1-Math.exp(-b*2.2)),_.updateProjectionMatrix()}if(w.photoMode&&w.photoRef){let We=w.photoRef.current.orbit,Tt=Math.cos(We.el)*Math.cos(We.az)*We.dist,an=Math.cos(We.el)*Math.sin(We.az)*We.dist,ri=Math.sin(We.el)*We.dist;if(_.position.set(U.x+Tt,le+0.8+ri,U.y+an),_.lookAt(U.x,le+0.8,U.y),cs.copy(_.position),Pr.set(U.x,le+0.8,U.y),Math.abs(_.fov-55)>0.05)_.fov=55,_.updateProjectionMatrix()}let Yf=w.pitTimerRef?.current??0;if(zi.visible=Yf>0,zi.visible)zi.position.set(U.x,le,U.y),zi.rotation.y=-U.heading,oh.forEach((We,Tt)=>{We.position.y=0.85+Math.abs(Math.sin(g/130+Tt*1.3))*0.16});let Si=w.remoteRef?.current;if(Si&&Date.now()-Si.ts<4000){if(!Gn){let We=Ha[[...Si.color].reduce((Tt,an,ri)=>Tt+an.charCodeAt(0)*(ri+3),0)%Ha.length];Gn=Ba(Si.color,"#f2f0ea","#16161d",!1,"","2026",We),v.add(Gn.group)}Gn.group.visible=!0,Gn.group.position.set(Si.x,_t(Si.x,Si.y)+0.05,Si.y),za(Gn.group,Si.h,0,0),Gn.glbSpin+=b*16;for(let We of Gn.extraSpin)We.rotation.z=-Gn.glbSpin;for(let We of Gn.glbWheels)We.node.rotation.x=Gn.glbSpin}else if(Gn)Gn.group.visible=!1;if(S.position.set(U.x+(F==="sunset"?-140:90),le+(F==="sunset"?42:130),U.y+50),S.target.position.set(U.x,le,U.y),I.position.set(U.x,le+26,U.y),Po.visible=w.rain,w.rain){Po.position.set(U.x,le,U.y);let We=$a.attributes.position;for(let Tt=0;Tt<Ka;Tt++){let an=We.getY(Tt)-b*48;if(an<0)an=36;We.setY(Tt,an)}We.needsUpdate=!0}}let W=!1;for(let G=0;G<Er;G++){if((Sr[G]??0)<=0)continue;if(Sr[G]=(Sr[G]??0)-b,W=!0,(Sr[G]??0)<=0){mi.set([-999,-999,-999],G*3);continue}mi[G*3]=(mi[G*3]??0)+(Io[G*3]??0)*b,mi[G*3+1]=(mi[G*3+1]??0)+(Io[G*3+1]??0)*b,mi[G*3+2]=(mi[G*3+2]??0)+(Io[G*3+2]??0)*b}if(W)Ja.attributes.position.needsUpdate=!0;let Z=!1;for(let G=0;G<Tr;G++){if((wr[G]??0)<=0)continue;if(Z=!0,wr[G]=(wr[G]??0)-b,(wr[G]??0)<=0){gi.set([-999,-999,-999],G*3);continue}Ds[G*3+1]=(Ds[G*3+1]??0)-13*b,gi[G*3]=(gi[G*3]??0)+(Ds[G*3]??0)*b,gi[G*3+1]=Math.max(0.03,(gi[G*3+1]??0)+(Ds[G*3+1]??0)*b),gi[G*3+2]=(gi[G*3+2]??0)+(Ds[G*3+2]??0)*b}if(Z)ja.attributes.position.needsUpdate=!0;let Q=!1;for(let G=0;G<Ar;G++){if((Rr[G]??0)<=0)continue;if(Q=!0,Rr[G]=(Rr[G]??0)-b,(Rr[G]??0)<=0){yi.set([-999,-999,-999],G*3);continue}_i[G*3+1]=(_i[G*3+1]??0)-5.5*b,_i[G*3]=(_i[G*3]??0)*(1-b*0.9),_i[G*3+2]=(_i[G*3+2]??0)*(1-b*0.9),yi[G*3]=(yi[G*3]??0)+(_i[G*3]??0)*b,yi[G*3+1]=Math.max(0.15,(yi[G*3+1]??0)+(_i[G*3+1]??0)*b),yi[G*3+2]=(yi[G*3+2]??0)+(_i[G*3+2]??0)*b}if(Q)el.attributes.position.needsUpdate=!0;let de=w.safetyCarRef?.current,ge=w.showAi?de?[...o.current,de]:o.current:[],Ie=Vf;Ie.clear();for(let G of ge){Ie.add(G.code);let le=al.get(G.code);if(!le){let qt=G.safetyCar?"2026":w.design.aiMixedEras?vf[[...G.code].reduce((mn,hn)=>mn+hn.charCodeAt(0),0)%vf.length]:w.design.era??"2026",Nn=G.safetyCar?"classic":Ha[[...G.code].reduce((mn,hn,hs)=>mn+hn.charCodeAt(0)*(hs+3),0)%Ha.length];if(le=Ba(G.color,G.safetyCar?"#ff7a00":"#f2f0ea","#16161d",!1,G.safetyCar?"":G.code,qt,Nn,b1(G.code,G.color)),G.safetyCar){let mn=new ie(new Be(0.55,0.16,1.15),new ye({color:"#16161d",roughness:0.6}));mn.position.set(-0.1,1.18,0),le.group.add(mn);let hn=le.group;le.scLightMats=["#ff7a00","#ffd12e"].map((hs,Fo)=>{let Lr=new ye({color:hs,emissive:new De(hs),emissiveIntensity:2.4,roughness:0.35}),Dr=new ie(new Be(0.42,0.2,0.42),Lr);return Dr.position.set(-0.1,1.34,Fo===0?-0.3:0.3),hn.add(Dr),Lr})}al.set(G.code,le),v.add(le.group)}if(G.safetyCar&&le.scLightMats){let qt=Math.sin(g/110)>0;le.scLightMats[0].emissiveIntensity=qt?3.2:0.25,le.scLightMats[1].emissiveIntensity=qt?0.25:3.2}let Fe=(G.arc%1+1)%1*N,Oe=Math.floor(Fe)%N,nt=(Oe+1)%N,st=Fe-Math.floor(Fe),ft=P[Oe],Ze=P[nt],gt=Math.atan2(Ze[1]-ft[1],Ze[0]-ft[0]),jt=-Math.sin(gt),Qt=Math.cos(gt);le.group.visible=!0,le.group.position.set(ft[0]+(Ze[0]-ft[0])*st+jt*G.lane,fe(G.arc)+0.05,ft[1]+(Ze[1]-ft[1])*st+Qt*G.lane),za(le.group,gt,Math.atan(Math.max(-0.12,Math.min(0.12,Ge(G.arc)))),0),le.glbSpin+=b*16;for(let qt of le.extraSpin)qt.rotation.z=-le.glbSpin;for(let qt of le.glbWheels)qt.node.rotation.x=le.glbSpin;if(le.drsFlap.rotation.z+=((G.drsOpen?0.55:0.08)-le.drsFlap.rotation.z)*Math.min(1,b*8),w.rain&&U&&Math.hypot(le.group.position.x-U.x,le.group.position.z-U.y)<95){let qt=gt;for(let Nn=0;Nn<3;Nn++){let mn=Nn%2===0?-0.85:0.85;sh(le.group.position.x-Math.cos(qt)*2.1+Math.sin(qt)*mn,le.group.position.y+0.4,le.group.position.z-Math.sin(qt)*2.1-Math.cos(qt)*mn,-Math.cos(qt)*13+(y()-0.5)*2.4,3.6+y()*3.4,-Math.sin(qt)*13+(y()-0.5)*2.4)}}let on=bf[G.compound??"medium"]??"#ffd12e";for(let qt of le.compoundRings)qt.color.set(on);le.rainLight.emissiveIntensity=w.rain?Math.sin(g/130+Oe)>0?3:0.2:0}for(let[G,le]of al)if(!Ie.has(G))le.group.visible=!1;let j=a.current,ce=l.current;if(w.showGhost&&j&&ce!==null&&j.samples.length>1){let G=ce%j.best,le=0,Fe=j.samples.length-1;while(le<Fe){let nt=Math.floor((le+Fe)/2);if((j.samples[nt]?.t??0)<G)le=nt+1;else Fe=nt}let Oe=j.samples[le];if(Oe){ii.group.visible=!0,ii.group.position.set(Oe.x,_t(Oe.x,Oe.y)+0.05,Oe.y),za(ii.group,Oe.h,0,0),ii.glbSpin+=b*16;for(let nt of ii.extraSpin)nt.rotation.z=-ii.glbSpin;for(let nt of ii.glbWheels)nt.node.rotation.x=ii.glbSpin}}else ii.group.visible=!1;E.render(v,_);let se=s.current;if(se&&w.showMirror&&!w.photoMode&&u.clientWidth>420){let G=Math.cos(se.heading),le=Math.sin(se.heading),Fe=se.arc!==void 0?fe(se.arc):_t(se.x,se.y);ol.position.set(se.x+G*0.4,Fe+1.45,se.y+le*0.4),ol.lookAt(se.x-G*60,Fe+0.9,se.y-le*60);let{clientWidth:Oe,clientHeight:nt}=u,st=Math.min(148,Math.floor(Oe*0.165)),ft=Math.floor(st/3.8),Ze=Math.floor((Oe-st)/2),gt=nt-ft-8,jt=zt.group.visible;zt.group.visible=!1,E.setScissorTest(!0),E.setScissor(Ze,gt,st,ft),E.setViewport(Ze,gt,st,ft),E.render(v,ol),E.setScissorTest(!1),E.setViewport(0,0,Oe,nt),zt.group.visible=jt}};return dl=requestAnimationFrame(dh),()=>{if(ll=!0,h.current.photoRef)h.current.photoRef.current.capture=null;y1.clear(),cancelAnimationFrame(dl),ch.disconnect(),E.dispose(),v.traverse((g)=>{if(g instanceof ie||g instanceof Fi||g instanceof ho){let b=g;b.geometry?.dispose();let w=b.material;if(Array.isArray(w))w.forEach((F)=>F.dispose());else w?.dispose()}}),u.removeChild(E.domElement)}},[i]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${i.name}`,role:"img"})}export{ux as Drive3D};
