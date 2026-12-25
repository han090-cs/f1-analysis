import{n,r,e}from"./main-0g6zes8k.js";var ru=1,ou=2;var au=0,Qo=1,Cn=2;var lu=4;var Ws=1000,cu=1001,hu=1002,Pl=1003,uu=1004;var du=1005;var ea=1006,fu=1007;var Il=1008;var pu=2300,Ll=2301;var mu=0,ta=1,zr=2;var Pn="srgb",di="srgb-linear";class rs{addEventListener(t,i){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(i)===-1)s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(i);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vc=1234567,Cr=Math.PI/180,zs=180/Math.PI;function Xn(){let t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(_n[t&255]+_n[t>>8&255]+_n[t>>16&255]+_n[t>>24&255]+"-"+_n[i&255]+_n[i>>8&255]+"-"+_n[i>>16&15|64]+_n[i>>24&255]+"-"+_n[s&63|128]+_n[s>>8&255]+"-"+_n[s>>16&255]+_n[s>>24&255]+_n[o&255]+_n[o>>8&255]+_n[o>>16&255]+_n[o>>24&255]).toLowerCase()}function an(t,i,s){return Math.max(i,Math.min(s,t))}function Fl(t,i){return(t%i+i)%i}function pf(t,i,s,o,a){return o+(t-i)*(a-o)/(s-i)}function mf(t,i,s){if(t!==i)return(s-t)/(i-t);else return 0}function Pr(t,i,s){return(1-s)*t+s*i}function gf(t,i,s,o){return Pr(t,i,1-Math.exp(-s*o))}function yf(t,i=1){return i-Math.abs(Fl(t,i*2)-i)}function _f(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*(3-2*t)}function xf(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*t*(t*(t*6-15)+10)}function Mf(t,i){return t+Math.floor(Math.random()*(i-t+1))}function bf(t,i){return t+Math.random()*(i-t)}function vf(t){return t*(0.5-Math.random())}function Ef(t){if(t!==void 0)Vc=t;let i=Vc+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}function Sf(t){return t*Cr}function Tf(t){return t*zs}function wf(t){return(t&t-1)===0&&t!==0}function Af(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Rf(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Cf(t,i,s,o,a){let{cos:l,sin:h}=Math,c=l(s/2),d=h(s/2),u=l((i+o)/2),p=h((i+o)/2),f=l((i-o)/2),m=h((i-o)/2),x=l((o-i)/2),E=h((o-i)/2);switch(a){case"XYX":t.set(c*p,d*f,d*m,c*u);break;case"YZY":t.set(d*m,c*p,d*f,c*u);break;case"ZXZ":t.set(d*f,d*m,c*p,c*u);break;case"XZX":t.set(c*p,d*E,d*x,c*u);break;case"YXY":t.set(d*x,c*p,d*E,c*u);break;case"ZYZ":t.set(d*E,d*x,c*p,c*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ii(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Yt(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var gu={DEG2RAD:Cr,RAD2DEG:zs,generateUUID:Xn,clamp:an,euclideanModulo:Fl,mapLinear:pf,inverseLerp:mf,lerp:Pr,damp:gf,pingpong:yf,smoothstep:_f,smootherstep:xf,randInt:Mf,randFloat:bf,randFloatSpread:vf,seededRandom:Ef,degToRad:Sf,radToDeg:Tf,isPowerOfTwo:wf,ceilPowerOfTwo:Af,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Cf,normalize:Yt,denormalize:ii};class Ce{constructor(t=0,i=0){Ce.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,s=this.y,o=t.elements;return this.x=o[0]*i+o[3]*s+o[6],this.y=o[1]*i+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(an(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let s=Math.cos(i),o=Math.sin(i),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wt{constructor(t,i,s,o,a,l,h,c,d){if(wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,h,c,d)}set(t,i,s,o,a,l,h,c,d){let u=this.elements;return u[0]=t,u[1]=o,u[2]=h,u[3]=i,u[4]=a,u[5]=c,u[6]=s,u[7]=l,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],h=s[3],c=s[6],d=s[1],u=s[4],p=s[7],f=s[2],m=s[5],x=s[8],E=o[0],b=o[3],M=o[6],_=o[1],R=o[4],S=o[7],D=o[2],U=o[5],O=o[8];return a[0]=l*E+h*_+c*D,a[3]=l*b+h*R+c*U,a[6]=l*M+h*S+c*O,a[1]=d*E+u*_+p*D,a[4]=d*b+u*R+p*U,a[7]=d*M+u*S+p*O,a[2]=f*E+m*_+x*D,a[5]=f*b+m*R+x*U,a[8]=f*M+m*S+x*O,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],h=t[5],c=t[6],d=t[7],u=t[8];return i*l*u-i*h*d-s*a*u+s*h*c+o*a*d-o*l*c}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],h=t[5],c=t[6],d=t[7],u=t[8],p=u*l-h*d,f=h*c-u*a,m=d*a-l*c,x=i*p+s*f+o*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return t[0]=p*E,t[1]=(o*d-u*s)*E,t[2]=(h*s-o*l)*E,t[3]=f*E,t[4]=(u*i-o*c)*E,t[5]=(o*a-h*i)*E,t[6]=m*E,t[7]=(s*c-d*i)*E,t[8]=(l*i-s*a)*E,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,o,a,l,h){let c=Math.cos(a),d=Math.sin(a);return this.set(s*c,s*d,-s*(c*l+d*h)+l+t,-o*d,o*c,-o*(-d*l+c*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(Xa.makeScale(t,i)),this}rotate(t){return this.premultiply(Xa.makeRotation(-t)),this}translate(t,i){return this.premultiply(Xa.makeTranslation(t,i)),this}makeTranslation(t,i){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,i,0,0,1);return this}makeRotation(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<9;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Xa=new wt;function yu(t){for(let i=t.length-1;i>=0;--i)if(t[i]>=65535)return!0;return!1}function Or(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Pf(){let t=Or("canvas");return t.style.display="block",t}var Xc={};function Ar(t){if(t in Xc)return;Xc[t]=!0,console.warn(t)}function If(t,i,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(i,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function Lf(t){let i=t.elements;i[2]=0.5*i[2]+0.5*i[3],i[6]=0.5*i[6]+0.5*i[7],i[10]=0.5*i[10]+0.5*i[11],i[14]=0.5*i[14]+0.5*i[15]}function Ff(t){let i=t.elements;if(i[11]===-1)i[10]=-i[10]-1,i[14]=-i[14];else i[10]=-i[10],i[14]=-i[14]+1}var Pt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,i,s){if(this.enabled===!1||i===s||!i||!s)return t;if(this.spaces[i].transfer==="srgb")t.r=Ei(t.r),t.g=Ei(t.g),t.b=Ei(t.b);if(this.spaces[i].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[i].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=Bs(t.r),t.g=Bs(t.g),t.b=Bs(t.b);return t},fromWorkingColorSpace:function(t,i){return this.convert(t,this.workingColorSpace,i)},toWorkingColorSpace:function(t,i){return this.convert(t,i,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,i=this.workingColorSpace){return t.fromArray(this.spaces[i].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,i,s){return t.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Ei(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Bs(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Yc=[0.64,0.33,0.3,0.6,0.15,0.06],qc=[0.2126,0.7152,0.0722],Kc=[0.3127,0.329],$c=new wt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Jc=new wt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);Pt.define({["srgb-linear"]:{primaries:Yc,whitePoint:Kc,transfer:"linear",toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:qc,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Yc,whitePoint:Kc,transfer:"srgb",toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:qc,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var xs;class _u{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{if(xs===void 0)xs=Or("canvas");xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);i=xs}if(i.width>2048||i.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",0.6);else return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=Or("canvas");i.width=t.width,i.height=t.height;let s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Ei(a[l]/255)*255;return s.putImageData(o,0,0),i}else if(t.data){let i=t.data.slice(0);for(let s=0;s<i.length;s++)if(i instanceof Uint8Array||i instanceof Uint8ClampedArray)i[s]=Math.floor(Ei(i[s]/255)*255);else i[s]=Ei(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Df=0;class Dl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,h=o.length;l<h;l++)if(o[l].isDataTexture)a.push(Ya(o[l].image));else a.push(Ya(o[l]))}else a=Ya(o);s.url=a}if(!i)t.images[this.uuid]=s;return s}}function Ya(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return _u.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Of=0;class tn extends rs{constructor(t=tn.DEFAULT_IMAGE,i=tn.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,h=1023,c=1009,d=tn.DEFAULT_ANISOTROPY,u=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Xn(),this.name="",this.source=new Dl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!i)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=300;tn.DEFAULT_ANISOTROPY=1;class Gt{constructor(t=0,i=0,s=0,o=1){Gt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,o){return this.x=t,this.y=i,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*i+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*i+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*i+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*i+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);if(i<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/i,this.y=t.y/i,this.z=t.z/i;return this}setAxisAngleFromRotationMatrix(t){let i,s,o,a,l=0.01,h=0.1,c=t.elements,d=c[0],u=c[4],p=c[8],f=c[1],m=c[5],x=c[9],E=c[2],b=c[6],M=c[10];if(Math.abs(u-f)<0.01&&Math.abs(p-E)<0.01&&Math.abs(x-b)<0.01){if(Math.abs(u+f)<0.1&&Math.abs(p+E)<0.1&&Math.abs(x+b)<0.1&&Math.abs(d+m+M-3)<0.1)return this.set(1,0,0,0),this;i=Math.PI;let R=(d+1)/2,S=(m+1)/2,D=(M+1)/2,U=(u+f)/4,O=(p+E)/4,w=(x+b)/4;if(R>S&&R>D)if(R<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(R),o=U/s,a=O/s;else if(S>D)if(S<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(S),s=U/o,a=w/o;else if(D<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(D),s=O/a,o=w/a;return this.set(s,o,a,i),this}let _=Math.sqrt((b-x)*(b-x)+(p-E)*(p-E)+(f-u)*(f-u));if(Math.abs(_)<0.001)_=1;return this.x=(b-x)/_,this.y=(p-E)/_,this.z=(f-u)/_,this.w=Math.acos((d+m+M-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xu extends rs{constructor(t=1,i=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Gt(0,0,t,i),this.scissorTest=!1,this.viewport=new Gt(0,0,t,i);let o={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new tn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let h=0;h<l;h++)this.textures[h]=a.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=i,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let i=Object.assign({},t.texture.image);if(this.texture.source=new Dl(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends xu{constructor(t=1,i=1,s={}){super(t,i,s);this.isWebGLRenderTarget=!0}}class Ol extends tn{constructor(t=null,i=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mu extends tn{constructor(t=null,i=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tn{constructor(t=0,i=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=o}static slerpFlat(t,i,s,o,a,l,h){let c=s[o+0],d=s[o+1],u=s[o+2],p=s[o+3],f=a[l+0],m=a[l+1],x=a[l+2],E=a[l+3];if(h===0){t[i+0]=c,t[i+1]=d,t[i+2]=u,t[i+3]=p;return}if(h===1){t[i+0]=f,t[i+1]=m,t[i+2]=x,t[i+3]=E;return}if(p!==E||c!==f||d!==m||u!==x){let b=1-h,M=c*f+d*m+u*x+p*E,_=M>=0?1:-1,R=1-M*M;if(R>Number.EPSILON){let D=Math.sqrt(R),U=Math.atan2(D,M*_);b=Math.sin(b*U)/D,h=Math.sin(h*U)/D}let S=h*_;if(c=c*b+f*S,d=d*b+m*S,u=u*b+x*S,p=p*b+E*S,b===1-h){let D=1/Math.sqrt(c*c+d*d+u*u+p*p);c*=D,d*=D,u*=D,p*=D}}t[i]=c,t[i+1]=d,t[i+2]=u,t[i+3]=p}static multiplyQuaternionsFlat(t,i,s,o,a,l){let h=s[o],c=s[o+1],d=s[o+2],u=s[o+3],p=a[l],f=a[l+1],m=a[l+2],x=a[l+3];return t[i]=h*x+u*p+c*m-d*f,t[i+1]=c*x+u*f+d*p-h*m,t[i+2]=d*x+u*m+h*f-c*p,t[i+3]=u*x-h*p-c*f-d*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,o){return this._x=t,this._y=i,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:h,sin:c}=Math,d=h(s/2),u=h(o/2),p=h(a/2),f=c(s/2),m=c(o/2),x=c(a/2);switch(l){case"XYZ":this._x=f*u*p+d*m*x,this._y=d*m*p-f*u*x,this._z=d*u*x+f*m*p,this._w=d*u*p-f*m*x;break;case"YXZ":this._x=f*u*p+d*m*x,this._y=d*m*p-f*u*x,this._z=d*u*x-f*m*p,this._w=d*u*p+f*m*x;break;case"ZXY":this._x=f*u*p-d*m*x,this._y=d*m*p+f*u*x,this._z=d*u*x+f*m*p,this._w=d*u*p-f*m*x;break;case"ZYX":this._x=f*u*p-d*m*x,this._y=d*m*p+f*u*x,this._z=d*u*x-f*m*p,this._w=d*u*p+f*m*x;break;case"YZX":this._x=f*u*p+d*m*x,this._y=d*m*p+f*u*x,this._z=d*u*x-f*m*p,this._w=d*u*p-f*m*x;break;case"XZY":this._x=f*u*p-d*m*x,this._y=d*m*p-f*u*x,this._z=d*u*x+f*m*p,this._w=d*u*p+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(i===!0)this._onChangeCallback();return this}setFromAxisAngle(t,i){let s=i/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],d=i[2],u=i[6],p=i[10],f=s+h+p;if(f>0){let m=0.5/Math.sqrt(f+1);this._w=0.25/m,this._x=(u-c)*m,this._y=(a-d)*m,this._z=(l-o)*m}else if(s>h&&s>p){let m=2*Math.sqrt(1+s-h-p);this._w=(u-c)/m,this._x=0.25*m,this._y=(o+l)/m,this._z=(a+d)/m}else if(h>p){let m=2*Math.sqrt(1+h-s-p);this._w=(a-d)/m,this._x=(o+l)/m,this._y=0.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+p-s-h);this._w=(l-o)/m,this._x=(a+d)/m,this._y=(c+u)/m,this._z=0.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,i){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,i/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:h,_y:c,_z:d,_w:u}=i;return this._x=s*u+l*h+o*d-a*c,this._y=o*u+l*c+a*h-s*d,this._z=a*u+l*d+s*c-o*h,this._w=l*u-s*h-o*c-a*d,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,h=l*t._w+s*t._x+o*t._y+a*t._z;if(h<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h;else this.copy(t);if(h>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let c=1-h*h;if(c<=Number.EPSILON){let m=1-i;return this._w=m*l+i*this._w,this._x=m*s+i*this._x,this._y=m*o+i*this._y,this._z=m*a+i*this._z,this.normalize(),this}let d=Math.sqrt(c),u=Math.atan2(d,h),p=Math.sin((1-i)*u)/d,f=Math.sin(i*u)/d;return this._w=l*p+this._w*f,this._x=s*p+this._x*f,this._y=o*p+this._y*f,this._z=a*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(i),a*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,i=0,s=0){B.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){if(s===void 0)s=this.z;return this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Zc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[3]*s+a[6]*o,this.y=a[1]*i+a[4]*s+a[7]*o,this.z=a[2]*i+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*i+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*i+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*i+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*i+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let i=this.x,s=this.y,o=this.z,{x:a,y:l,z:h,w:c}=t,d=2*(l*o-h*s),u=2*(h*i-a*o),p=2*(a*s-l*i);return this.x=i+c*d+l*p-h*u,this.y=s+c*u+h*d-a*p,this.z=o+c*p+a*u-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[4]*s+a[8]*o,this.y=a[1]*i+a[5]*s+a[9]*o,this.z=a[2]*i+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let{x:s,y:o,z:a}=t,{x:l,y:h,z:c}=i;return this.x=o*c-a*h,this.y=a*l-s*c,this.z=s*h-o*l,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(an(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return i*i+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){let o=Math.sin(i)*t;return this.x=o*Math.sin(s),this.y=Math.cos(i)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=o,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var qa=new B,Zc=new Tn;class In{constructor(t=new B(1/0,1/0,1/0),i=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ei.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ei.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let s=ei.copy(i).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(i===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,h=a.count;l<h;l++){if(t.isMesh===!0)t.getVertexPosition(l,ei);else ei.fromBufferAttribute(a,l);ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();mo.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();mo.copy(s.boundingBox)}mo.applyMatrix4(t.matrixWorld),this.union(mo)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;if(t.normal.x>0)i=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else i=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),go.subVectors(this.max,gr),Ms.subVectors(t.a,gr),bs.subVectors(t.b,gr),vs.subVectors(t.c,gr),Pi.subVectors(bs,Ms),Ii.subVectors(vs,bs),$i.subVectors(Ms,vs);let i=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];if(!Ka(i,Ms,bs,vs,go))return!1;if(i=[1,0,0,0,1,0,0,0,1],!Ka(i,Ms,bs,vs,go))return!1;return yo.crossVectors(Pi,Ii),i=[yo.x,yo.y,yo.z],Ka(i,Ms,bs,vs,go)}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(ei).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var yi=[new B,new B,new B,new B,new B,new B,new B,new B],ei=new B,mo=new In,Ms=new B,bs=new B,vs=new B,Pi=new B,Ii=new B,$i=new B,gr=new B,go=new B,yo=new B,Ji=new B;function Ka(t,i,s,o,a){for(let l=0,h=t.length-3;l<=h;l+=3){Ji.fromArray(t,l);let c=a.x*Math.abs(Ji.x)+a.y*Math.abs(Ji.y)+a.z*Math.abs(Ji.z),d=i.dot(Ji),u=s.dot(Ji),p=o.dot(Ji);if(Math.max(-Math.max(d,u,p),Math.min(d,u,p))>c)return!1}return!0}var Nf=new In,yr=new B,$a=new B;class qn{constructor(t=new B,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let s=this.center;if(i!==void 0)s.copy(i);else Nf.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let s=this.center.distanceToSquared(t);if(i.copy(t),s>this.radius*this.radius)i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center);return i}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let i=yr.lengthSq();if(i>this.radius*this.radius){let s=Math.sqrt(i),o=(s-this.radius)*0.5;this.center.addScaledVector(yr,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else $a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add($a)),this.expandByPoint(yr.copy(t.center).sub($a));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var _i=new B,Ja=new B,_o=new B,Li=new B,Za=new B,xo=new B,ja=new B;class Gr{constructor(t=new B,i=new B(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let s=i.dot(this.direction);if(s<0)return i.copy(this.origin);return i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=_i.subVectors(t,this.origin).dot(this.direction);if(i<0)return this.origin.distanceToSquared(t);return _i.copy(this.origin).addScaledVector(this.direction,i),_i.distanceToSquared(t)}distanceSqToSegment(t,i,s,o){Ja.copy(t).add(i).multiplyScalar(0.5),_o.copy(i).sub(t).normalize(),Li.copy(this.origin).sub(Ja);let a=t.distanceTo(i)*0.5,l=-this.direction.dot(_o),h=Li.dot(this.direction),c=-Li.dot(_o),d=Li.lengthSq(),u=Math.abs(1-l*l),p,f,m,x;if(u>0)if(p=l*c-h,f=l*h-c,x=a*u,p>=0)if(f>=-x)if(f<=x){let E=1/u;p*=E,f*=E,m=p*(p+l*f+2*h)+f*(l*p+f+2*c)+d}else f=a,p=Math.max(0,-(l*f+h)),m=-p*p+f*(f+2*c)+d;else f=-a,p=Math.max(0,-(l*f+h)),m=-p*p+f*(f+2*c)+d;else if(f<=-x)p=Math.max(0,-(-l*a+h)),f=p>0?-a:Math.min(Math.max(-a,-c),a),m=-p*p+f*(f+2*c)+d;else if(f<=x)p=0,f=Math.min(Math.max(-a,-c),a),m=f*(f+2*c)+d;else p=Math.max(0,-(l*a+h)),f=p>0?a:Math.min(Math.max(-a,-c),a),m=-p*p+f*(f+2*c)+d;else f=l>0?-a:a,p=Math.max(0,-(l*f+h)),m=-p*p+f*(f+2*c)+d;if(s)s.copy(this.origin).addScaledVector(this.direction,p);if(o)o.copy(Ja).addScaledVector(_o,f);return m}intersectSphere(t,i){_i.subVectors(t.center,this.origin);let s=_i.dot(this.direction),o=_i.dot(_i)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),h=s-l,c=s+l;if(c<0)return null;if(h<0)return this.at(c,i);return this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);if(i===0)return!0;if(t.normal.dot(this.direction)*i<0)return!0;return!1}intersectBox(t,i){let s,o,a,l,h,c,d=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;if(d>=0)s=(t.min.x-f.x)*d,o=(t.max.x-f.x)*d;else s=(t.max.x-f.x)*d,o=(t.min.x-f.x)*d;if(u>=0)a=(t.min.y-f.y)*u,l=(t.max.y-f.y)*u;else a=(t.max.y-f.y)*u,l=(t.min.y-f.y)*u;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(p>=0)h=(t.min.z-f.z)*p,c=(t.max.z-f.z)*p;else h=(t.max.z-f.z)*p,c=(t.min.z-f.z)*p;if(s>c||h>o)return null;if(h>s||s!==s)s=h;if(c<o||o!==o)o=c;if(o<0)return null;return this.at(s>=0?s:o,i)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,i,s,o,a){Za.subVectors(i,t),xo.subVectors(s,t),ja.crossVectors(Za,xo);let l=this.direction.dot(ja),h;if(l>0){if(o)return null;h=1}else if(l<0)h=-1,l=-l;else return null;Li.subVectors(this.origin,t);let c=h*this.direction.dot(xo.crossVectors(Li,xo));if(c<0)return null;let d=h*this.direction.dot(Za.cross(Li));if(d<0)return null;if(c+d>l)return null;let u=-h*Li.dot(ja);if(u<0)return null;return this.at(u/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(t,i,s,o,a,l,h,c,d,u,p,f,m,x,E,b){if(bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,h,c,d,u,p,f,m,x,E,b)}set(t,i,s,o,a,l,h,c,d,u,p,f,m,x,E,b){let M=this.elements;return M[0]=t,M[4]=i,M[8]=s,M[12]=o,M[1]=a,M[5]=l,M[9]=h,M[13]=c,M[2]=d,M[6]=u,M[10]=p,M[14]=f,M[3]=m,M[7]=x,M[11]=E,M[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){let i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,s=t.elements,o=1/Es.setFromMatrixColumn(t,0).length(),a=1/Es.setFromMatrixColumn(t,1).length(),l=1/Es.setFromMatrixColumn(t,2).length();return i[0]=s[0]*o,i[1]=s[1]*o,i[2]=s[2]*o,i[3]=0,i[4]=s[4]*a,i[5]=s[5]*a,i[6]=s[6]*a,i[7]=0,i[8]=s[8]*l,i[9]=s[9]*l,i[10]=s[10]*l,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),h=Math.sin(s),c=Math.cos(o),d=Math.sin(o),u=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let f=l*u,m=l*p,x=h*u,E=h*p;i[0]=c*u,i[4]=-c*p,i[8]=d,i[1]=m+x*d,i[5]=f-E*d,i[9]=-h*c,i[2]=E-f*d,i[6]=x+m*d,i[10]=l*c}else if(t.order==="YXZ"){let f=c*u,m=c*p,x=d*u,E=d*p;i[0]=f+E*h,i[4]=x*h-m,i[8]=l*d,i[1]=l*p,i[5]=l*u,i[9]=-h,i[2]=m*h-x,i[6]=E+f*h,i[10]=l*c}else if(t.order==="ZXY"){let f=c*u,m=c*p,x=d*u,E=d*p;i[0]=f-E*h,i[4]=-l*p,i[8]=x+m*h,i[1]=m+x*h,i[5]=l*u,i[9]=E-f*h,i[2]=-l*d,i[6]=h,i[10]=l*c}else if(t.order==="ZYX"){let f=l*u,m=l*p,x=h*u,E=h*p;i[0]=c*u,i[4]=x*d-m,i[8]=f*d+E,i[1]=c*p,i[5]=E*d+f,i[9]=m*d-x,i[2]=-d,i[6]=h*c,i[10]=l*c}else if(t.order==="YZX"){let f=l*c,m=l*d,x=h*c,E=h*d;i[0]=c*u,i[4]=E-f*p,i[8]=x*p+m,i[1]=p,i[5]=l*u,i[9]=-h*u,i[2]=-d*u,i[6]=m*p+x,i[10]=f-E*p}else if(t.order==="XZY"){let f=l*c,m=l*d,x=h*c,E=h*d;i[0]=c*u,i[4]=-p,i[8]=d*u,i[1]=f*p+E,i[5]=l*u,i[9]=m*p-x,i[2]=x*p-m,i[6]=h*u,i[10]=E*p+f}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uf,t,Hf)}lookAt(t,i,s){let o=this.elements;if(Un.subVectors(t,i),Un.lengthSq()===0)Un.z=1;if(Un.normalize(),Fi.crossVectors(s,Un),Fi.lengthSq()===0){if(Math.abs(s.z)===1)Un.x+=0.0001;else Un.z+=0.0001;Un.normalize(),Fi.crossVectors(s,Un)}return Fi.normalize(),Mo.crossVectors(Un,Fi),o[0]=Fi.x,o[4]=Mo.x,o[8]=Un.x,o[1]=Fi.y,o[5]=Mo.y,o[9]=Un.y,o[2]=Fi.z,o[6]=Mo.z,o[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],h=s[4],c=s[8],d=s[12],u=s[1],p=s[5],f=s[9],m=s[13],x=s[2],E=s[6],b=s[10],M=s[14],_=s[3],R=s[7],S=s[11],D=s[15],U=o[0],O=o[4],w=o[8],Z=o[12],y=o[1],C=o[5],F=o[9],ne=o[13],se=o[2],ge=o[6],Ee=o[10],ce=o[14],Ae=o[3],le=o[7],Ke=o[11],Re=o[15];return a[0]=l*U+h*y+c*se+d*Ae,a[4]=l*O+h*C+c*ge+d*le,a[8]=l*w+h*F+c*Ee+d*Ke,a[12]=l*Z+h*ne+c*ce+d*Re,a[1]=u*U+p*y+f*se+m*Ae,a[5]=u*O+p*C+f*ge+m*le,a[9]=u*w+p*F+f*Ee+m*Ke,a[13]=u*Z+p*ne+f*ce+m*Re,a[2]=x*U+E*y+b*se+M*Ae,a[6]=x*O+E*C+b*ge+M*le,a[10]=x*w+E*F+b*Ee+M*Ke,a[14]=x*Z+E*ne+b*ce+M*Re,a[3]=_*U+R*y+S*se+D*Ae,a[7]=_*O+R*C+S*ge+D*le,a[11]=_*w+R*F+S*Ee+D*Ke,a[15]=_*Z+R*ne+S*ce+D*Re,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[4],o=t[8],a=t[12],l=t[1],h=t[5],c=t[9],d=t[13],u=t[2],p=t[6],f=t[10],m=t[14],x=t[3],E=t[7],b=t[11],M=t[15];return x*(+a*c*p-o*d*p-a*h*f+s*d*f+o*h*m-s*c*m)+E*(+i*c*m-i*d*f+a*l*f-o*l*m+o*d*u-a*c*u)+b*(+i*d*p-i*h*m-a*l*p+s*l*m+a*h*u-s*d*u)+M*(-o*h*u-i*c*p+i*h*f+o*l*p-s*l*f+s*c*u)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=i,o[14]=s;return this}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],h=t[5],c=t[6],d=t[7],u=t[8],p=t[9],f=t[10],m=t[11],x=t[12],E=t[13],b=t[14],M=t[15],_=p*b*d-E*f*d+E*c*m-h*b*m-p*c*M+h*f*M,R=x*f*d-u*b*d-x*c*m+l*b*m+u*c*M-l*f*M,S=u*E*d-x*p*d+x*h*m-l*E*m-u*h*M+l*p*M,D=x*p*c-u*E*c-x*h*f+l*E*f+u*h*b-l*p*b,U=i*_+s*R+o*S+a*D;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=_*O,t[1]=(E*f*a-p*b*a-E*o*m+s*b*m+p*o*M-s*f*M)*O,t[2]=(h*b*a-E*c*a+E*o*d-s*b*d-h*o*M+s*c*M)*O,t[3]=(p*c*a-h*f*a-p*o*d+s*f*d+h*o*m-s*c*m)*O,t[4]=R*O,t[5]=(u*b*a-x*f*a+x*o*m-i*b*m-u*o*M+i*f*M)*O,t[6]=(x*c*a-l*b*a-x*o*d+i*b*d+l*o*M-i*c*M)*O,t[7]=(l*f*a-u*c*a+u*o*d-i*f*d-l*o*m+i*c*m)*O,t[8]=S*O,t[9]=(x*p*a-u*E*a-x*s*m+i*E*m+u*s*M-i*p*M)*O,t[10]=(l*E*a-x*h*a+x*s*d-i*E*d-l*s*M+i*h*M)*O,t[11]=(u*h*a-l*p*a-u*s*d+i*p*d+l*s*m-i*h*m)*O,t[12]=D*O,t[13]=(u*E*o-x*p*o+x*s*f-i*E*f-u*s*b+i*p*b)*O,t[14]=(x*h*o-l*E*o-x*s*c+i*E*c+l*s*b-i*h*b)*O,t[15]=(l*p*o-u*h*o+u*s*c-i*p*c-l*s*f+i*h*f)*O,this}scale(t){let i=this.elements,{x:s,y:o,z:a}=t;return i[0]*=s,i[4]*=o,i[8]*=a,i[1]*=s,i[5]*=o,i[9]*=a,i[2]*=s,i[6]*=o,i[10]*=a,i[3]*=s,i[7]*=o,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,o))}makeTranslation(t,i,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let s=Math.cos(i),o=Math.sin(i),a=1-s,{x:l,y:h,z:c}=t,d=a*l,u=a*h;return this.set(d*l+s,d*h-o*c,d*c+o*h,0,d*h+o*c,u*h+s,u*c-o*l,0,d*c-o*h,u*c+o*l,a*c*c+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,i,o,1,0,0,0,0,1),this}compose(t,i,s){let o=this.elements,{_x:a,_y:l,_z:h,_w:c}=i,d=a+a,u=l+l,p=h+h,f=a*d,m=a*u,x=a*p,E=l*u,b=l*p,M=h*p,_=c*d,R=c*u,S=c*p,{x:D,y:U,z:O}=s;return o[0]=(1-(E+M))*D,o[1]=(m+S)*D,o[2]=(x-R)*D,o[3]=0,o[4]=(m-S)*U,o[5]=(1-(f+M))*U,o[6]=(b+_)*U,o[7]=0,o[8]=(x+R)*O,o[9]=(b-_)*O,o[10]=(1-(f+E))*O,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,i,s){let o=this.elements,a=Es.set(o[0],o[1],o[2]).length(),l=Es.set(o[4],o[5],o[6]).length(),h=Es.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],ti.copy(this);let d=1/a,u=1/l,p=1/h;return ti.elements[0]*=d,ti.elements[1]*=d,ti.elements[2]*=d,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=p,ti.elements[9]*=p,ti.elements[10]*=p,i.setFromRotationMatrix(ti),s.x=a,s.y=l,s.z=h,this}makePerspective(t,i,s,o,a,l,h=2000){let c=this.elements,d=2*a/(i-t),u=2*a/(s-o),p=(i+t)/(i-t),f=(s+o)/(s-o),m,x;if(h===2000)m=-(l+a)/(l-a),x=-2*l*a/(l-a);else if(h===2001)m=-l/(l-a),x=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,s,o,a,l,h=2000){let c=this.elements,d=1/(i-t),u=1/(s-o),p=1/(l-a),f=(i+t)*d,m=(s+o)*u,x,E;if(h===2000)x=(l+a)*p,E=-2*p;else if(h===2001)x=a*p,E=-1*p;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=E,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<16;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}var Es=new B,ti=new bt,Uf=new B(0,0,0),Hf=new B(1,1,1),Fi=new B,Mo=new B,Un=new B,jc=new bt,Qc=new Tn;class Yn{constructor(t=0,i=0,s=0,o=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,o=this._order){return this._x=t,this._y=i,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],h=o[8],c=o[1],d=o[5],u=o[9],p=o[2],f=o[6],m=o[10];switch(i){case"XYZ":if(this._y=Math.asin(an(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-u,m),this._z=Math.atan2(-l,a);else this._x=Math.atan2(f,d),this._z=0;break;case"YXZ":if(this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(h,m),this._z=Math.atan2(c,d);else this._y=Math.atan2(-p,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(an(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-p,m),this._z=Math.atan2(-l,d);else this._y=0,this._z=Math.atan2(c,a);break;case"ZYX":if(this._y=Math.asin(-an(p,-1,1)),Math.abs(p)<0.9999999)this._x=Math.atan2(f,m),this._z=Math.atan2(c,a);else this._x=0,this._z=Math.atan2(-l,d);break;case"YZX":if(this._z=Math.asin(an(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-u,d),this._y=Math.atan2(-p,a);else this._x=0,this._y=Math.atan2(h,m);break;case"XZY":if(this._z=Math.asin(-an(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(f,d),this._y=Math.atan2(h,a);else this._x=Math.atan2(-u,m),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}if(this._order=i,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,i,s){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Bf=0,eh=new B,Ss=new Tn,xi=new bt,bo=new B,_r=new B,zf=new B,Gf=new Tn,th=new B(1,0,0),nh=new B(0,1,0),ih=new B(0,0,1),sh={type:"added"},kf={type:"removed"},Ts={type:"childadded",child:null},Qa={type:"childremoved",child:null};class Bt extends rs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();let t=new B,i=new Yn,s=new Tn,o=new B(1,1,1);function a(){s.setFromEuler(i,!1)}function l(){i.setFromQuaternion(s,void 0,!1)}i._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new bt},normalMatrix:{value:new wt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ss.setFromAxisAngle(t,i),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,i){return Ss.setFromAxisAngle(t,i),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,i){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,i,s){if(t.isVector3)bo.copy(t);else bo.set(t,i,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)xi.lookAt(_r,bo,this.up);else xi.lookAt(bo,_r,this.up);if(this.quaternion.setFromRotationMatrix(xi),o)xi.extractRotation(o.matrixWorld),Ss.setFromRotationMatrix(xi),this.quaternion.premultiply(Ss.invert())}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let i=this.children.indexOf(t);if(i!==-1)t.parent=null,this.children.splice(i,1),t.dispatchEvent(kf),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld);return t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,i);if(l!==void 0)return l}return}getObjectsByProperty(t,i,s=[]){if(this[t]===i)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverseVisible(t)}traverseAncestors(t){let i=this.parent;if(i!==null)t(i),i.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t==="string",s={};if(i)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((h)=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(h,c){if(h[c.uuid]===void 0)h[c.uuid]=c.toJSON(t);return c.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let c=h.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){let p=c[d];a(t.shapes,p)}else a(t.shapes,c)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let c=0,d=this.material.length;c<d;c++)h.push(a(t.materials,this.material[c]));o.material=h}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){let c=this.animations[h];o.animations.push(a(t.animations,c))}}if(i){let h=l(t.geometries),c=l(t.materials),d=l(t.textures),u=l(t.images),p=l(t.shapes),f=l(t.skeletons),m=l(t.animations),x=l(t.nodes);if(h.length>0)s.geometries=h;if(c.length>0)s.materials=c;if(d.length>0)s.textures=d;if(u.length>0)s.images=u;if(p.length>0)s.shapes=p;if(f.length>0)s.skeletons=f;if(m.length>0)s.animations=m;if(x.length>0)s.nodes=x}return s.object=o,s;function l(h){let c=[];for(let d in h){let u=h[d];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Bt.DEFAULT_UP=new B(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new B,Mi=new B,el=new B,bi=new B,ws=new B,As=new B,rh=new B,tl=new B,nl=new B,il=new B,sl=new Gt,rl=new Gt,ol=new Gt;class Vn{constructor(t=new B,i=new B,s=new B){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,o){o.subVectors(s,i),ni.subVectors(t,i),o.cross(ni);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,i,s,o,a){ni.subVectors(o,i),Mi.subVectors(s,i),el.subVectors(t,i);let l=ni.dot(ni),h=ni.dot(Mi),c=ni.dot(el),d=Mi.dot(Mi),u=Mi.dot(el),p=l*d-h*h;if(p===0)return a.set(0,0,0),null;let f=1/p,m=(d*c-h*u)*f,x=(l*u-h*c)*f;return a.set(1-m-x,x,m)}static containsPoint(t,i,s,o){if(this.getBarycoord(t,i,s,o,bi)===null)return!1;return bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,i,s,o,a,l,h,c){if(this.getBarycoord(t,i,s,o,bi)===null){if(c.x=0,c.y=0,"z"in c)c.z=0;if("w"in c)c.w=0;return null}return c.setScalar(0),c.addScaledVector(a,bi.x),c.addScaledVector(l,bi.y),c.addScaledVector(h,bi.z),c}static getInterpolatedAttribute(t,i,s,o,a,l){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(t,i),rl.fromBufferAttribute(t,s),ol.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(sl,a.x),l.addScaledVector(rl,a.y),l.addScaledVector(ol,a.z),l}static isFrontFacing(t,i,s,o){return ni.subVectors(s,i),Mi.subVectors(t,i),ni.cross(Mi).dot(o)<0?!0:!1}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,o){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,i,s,o){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ni.cross(Mi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Vn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,o,a){return Vn.getInterpolation(t,this.a,this.b,this.c,i,s,o,a)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let s=this.a,o=this.b,a=this.c,l,h;ws.subVectors(o,s),As.subVectors(a,s),tl.subVectors(t,s);let c=ws.dot(tl),d=As.dot(tl);if(c<=0&&d<=0)return i.copy(s);nl.subVectors(t,o);let u=ws.dot(nl),p=As.dot(nl);if(u>=0&&p<=u)return i.copy(o);let f=c*p-u*d;if(f<=0&&c>=0&&u<=0)return l=c/(c-u),i.copy(s).addScaledVector(ws,l);il.subVectors(t,a);let m=ws.dot(il),x=As.dot(il);if(x>=0&&m<=x)return i.copy(a);let E=m*d-c*x;if(E<=0&&d>=0&&x<=0)return h=d/(d-x),i.copy(s).addScaledVector(As,h);let b=u*x-m*p;if(b<=0&&p-u>=0&&m-x>=0)return rh.subVectors(a,o),h=(p-u)/(p-u+(m-x)),i.copy(o).addScaledVector(rh,h);let M=1/(b+E+f);return l=E*M,h=f*M,i.copy(s).addScaledVector(ws,l).addScaledVector(As,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},vo={h:0,s:0,l:0};function al(t,i,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(i-t)*6*s;if(s<0.5)return i;if(s<0.6666666666666666)return t+(i-t)*6*(0.6666666666666666-s);return t}class De{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pt.toWorkingColorSpace(this,i),this}setRGB(t,i,s,o=Pt.workingColorSpace){return this.r=t,this.g=i,this.b=s,Pt.toWorkingColorSpace(this,o),this}setHSL(t,i,s,o=Pt.workingColorSpace){if(t=Fl(t,1),i=an(i,0,1),s=an(s,0,1),i===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+i):s+i-s*i,l=2*s-a;this.r=al(l,a,t+0.3333333333333333),this.g=al(l,a,t),this.b=al(l,a,t-0.3333333333333333)}return Pt.toWorkingColorSpace(this,o),this}setStyle(t,i="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],h=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,i);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,i);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,i);else if(l===6)return this.setHex(parseInt(a,16),i);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i="srgb"){let s=bu[t.toLowerCase()];if(s!==void 0)this.setHex(s,i);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Pt.fromWorkingColorSpace(xn.copy(this),t),Math.round(an(xn.r*255,0,255))*65536+Math.round(an(xn.g*255,0,255))*256+Math.round(an(xn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Pt.workingColorSpace){Pt.fromWorkingColorSpace(xn.copy(this),i);let{r:s,g:o,b:a}=xn,l=Math.max(s,o,a),h=Math.min(s,o,a),c,d,u=(h+l)/2;if(h===l)c=0,d=0;else{let p=l-h;switch(d=u<=0.5?p/(l+h):p/(2-l-h),l){case s:c=(o-a)/p+(o<a?6:0);break;case o:c=(a-s)/p+2;break;case a:c=(s-o)/p+4;break}c/=6}return t.h=c,t.s=d,t.l=u,t}getRGB(t,i=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(xn.copy(this),i),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t="srgb"){Pt.fromWorkingColorSpace(xn.copy(this),t);let{r:i,g:s,b:o}=xn;if(t!=="srgb")return`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,i,s){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+i,Di.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Di),t.getHSL(vo);let s=Pr(Di.h,vo.h,i),o=Pr(Di.s,vo.s,i),a=Pr(Di.l,vo.l,i);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*i+a[3]*s+a[6]*o,this.g=a[1]*i+a[4]*s+a[7]*o,this.b=a[2]*i+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var xn=new De;De.NAMES=bu;var Wf=0;class Bn extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Xn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let i in t){let s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let o=this[i];if(o===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[i]=s}}toJSON(t){let i=t===void 0||typeof t==="string";if(i)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}if(i){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,s=null;if(i!==null){let o=i.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=i[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mn extends Bn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var en=new B,Eo=new Ce;class Kt{constructor(t,i,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=i.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Eo.fromBufferAttribute(this,i),Eo.applyMatrix3(t),this.setXY(i,Eo.x,Eo.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)en.fromBufferAttribute(this,i),en.applyMatrix3(t),this.setXYZ(i,en.x,en.y,en.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)en.fromBufferAttribute(this,i),en.applyMatrix4(t),this.setXYZ(i,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)en.fromBufferAttribute(this,i),en.applyNormalMatrix(t),this.setXYZ(i,en.x,en.y,en.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)en.fromBufferAttribute(this,i),en.transformDirection(t),this.setXYZ(i,en.x,en.y,en.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];if(this.normalized)s=ii(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Yt(s,this.array);return this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];if(this.normalized)i=ii(i,this.array);return i}setX(t,i){if(this.normalized)i=Yt(i,this.array);return this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];if(this.normalized)i=ii(i,this.array);return i}setY(t,i){if(this.normalized)i=Yt(i,this.array);return this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];if(this.normalized)i=ii(i,this.array);return i}setZ(t,i){if(this.normalized)i=Yt(i,this.array);return this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];if(this.normalized)i=ii(i,this.array);return i}setW(t,i){if(this.normalized)i=Yt(i,this.array);return this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){if(t*=this.itemSize,this.normalized)i=Yt(i,this.array),s=Yt(s,this.array);return this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,o){if(t*=this.itemSize,this.normalized)i=Yt(i,this.array),s=Yt(s,this.array),o=Yt(o,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t*=this.itemSize,this.normalized)i=Yt(i,this.array),s=Yt(s,this.array),o=Yt(o,this.array),a=Yt(a,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Ul extends Kt{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Hl extends Kt{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Rt extends Kt{constructor(t,i,s){super(new Float32Array(t),i,s)}}var Vf=0,Wn=new bt,ll=new Bt,Rs=new B,Hn=new In,xr=new In,fn=new B;class qt extends rs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((yu(t))?Hl:Ul)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;if(i!==void 0)i.applyMatrix4(t),i.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new wt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,i,s){return Wn.makeTranslation(t,i,s),this.applyMatrix4(Wn),this}scale(t,i,s){return Wn.makeScale(t,i,s),this.applyMatrix4(Wn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Rt(s,3))}else{for(let s=0,o=i.count;s<o;s++){let a=t[s];i.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>i.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");i.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new In;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let a=i[s];if(Hn.setFromBufferAttribute(a),this.morphTargetsRelative)fn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(fn);else this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new qn;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let s=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),i)for(let a=0,l=i.length;a<l;a++){let h=i[a];if(xr.setFromBufferAttribute(h),this.morphTargetsRelative)fn.addVectors(Hn.min,xr.min),Hn.expandByPoint(fn),fn.addVectors(Hn.max,xr.max),Hn.expandByPoint(fn);else Hn.expandByPoint(xr.min),Hn.expandByPoint(xr.max)}Hn.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)fn.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(fn));if(i)for(let a=0,l=i.length;a<l;a++){let h=i[a],c=this.morphTargetsRelative;for(let d=0,u=h.count;d<u;d++){if(fn.fromBufferAttribute(h,d),c)Rs.fromBufferAttribute(t,d),fn.add(Rs);o=Math.max(o,s.distanceToSquared(fn))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=i;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Kt(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),h=[],c=[];for(let w=0;w<s.count;w++)h[w]=new B,c[w]=new B;let d=new B,u=new B,p=new B,f=new Ce,m=new Ce,x=new Ce,E=new B,b=new B;function M(w,Z,y){d.fromBufferAttribute(s,w),u.fromBufferAttribute(s,Z),p.fromBufferAttribute(s,y),f.fromBufferAttribute(a,w),m.fromBufferAttribute(a,Z),x.fromBufferAttribute(a,y),u.sub(d),p.sub(d),m.sub(f),x.sub(f);let C=1/(m.x*x.y-x.x*m.y);if(!isFinite(C))return;E.copy(u).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(C),b.copy(p).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(C),h[w].add(E),h[Z].add(E),h[y].add(E),c[w].add(b),c[Z].add(b),c[y].add(b)}let _=this.groups;if(_.length===0)_=[{start:0,count:t.count}];for(let w=0,Z=_.length;w<Z;++w){let y=_[w],{start:C,count:F}=y;for(let ne=C,se=C+F;ne<se;ne+=3)M(t.getX(ne+0),t.getX(ne+1),t.getX(ne+2))}let R=new B,S=new B,D=new B,U=new B;function O(w){D.fromBufferAttribute(o,w),U.copy(D);let Z=h[w];R.copy(Z),R.sub(D.multiplyScalar(D.dot(Z))).normalize(),S.crossVectors(U,Z);let C=S.dot(c[w])<0?-1:1;l.setXYZW(w,R.x,R.y,R.z,C)}for(let w=0,Z=_.length;w<Z;++w){let y=_[w],{start:C,count:F}=y;for(let ne=C,se=C+F;ne<se;ne+=3)O(t.getX(ne+0)),O(t.getX(ne+1)),O(t.getX(ne+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Kt(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let f=0,m=s.count;f<m;f++)s.setXYZ(f,0,0,0);let o=new B,a=new B,l=new B,h=new B,c=new B,d=new B,u=new B,p=new B;if(t)for(let f=0,m=t.count;f<m;f+=3){let x=t.getX(f+0),E=t.getX(f+1),b=t.getX(f+2);o.fromBufferAttribute(i,x),a.fromBufferAttribute(i,E),l.fromBufferAttribute(i,b),u.subVectors(l,a),p.subVectors(o,a),u.cross(p),h.fromBufferAttribute(s,x),c.fromBufferAttribute(s,E),d.fromBufferAttribute(s,b),h.add(u),c.add(u),d.add(u),s.setXYZ(x,h.x,h.y,h.z),s.setXYZ(E,c.x,c.y,c.z),s.setXYZ(b,d.x,d.y,d.z)}else for(let f=0,m=i.count;f<m;f+=3)o.fromBufferAttribute(i,f+0),a.fromBufferAttribute(i,f+1),l.fromBufferAttribute(i,f+2),u.subVectors(l,a),p.subVectors(o,a),u.cross(p),s.setXYZ(f+0,u.x,u.y,u.z),s.setXYZ(f+1,u.x,u.y,u.z),s.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)fn.fromBufferAttribute(t,i),fn.normalize(),t.setXYZ(i,fn.x,fn.y,fn.z)}toNonIndexed(){function t(h,c){let{array:d,itemSize:u,normalized:p}=h,f=new d.constructor(c.length*u),m=0,x=0;for(let E=0,b=c.length;E<b;E++){if(h.isInterleavedBufferAttribute)m=c[E]*h.data.stride+h.offset;else m=c[E]*u;for(let M=0;M<u;M++)f[x++]=d[m++]}return new Kt(f,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new qt,s=this.index.array,o=this.attributes;for(let h in o){let c=o[h],d=t(c,s);i.setAttribute(h,d)}let a=this.morphAttributes;for(let h in a){let c=[],d=a[h];for(let u=0,p=d.length;u<p;u++){let f=d[u],m=t(f,s);c.push(m)}i.morphAttributes[h]=c}i.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,c=l.length;h<c;h++){let d=l[h];i.addGroup(d.start,d.count,d.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let c=this.parameters;for(let d in c)if(c[d]!==void 0)t[d]=c[d];return t}t.data={attributes:{}};let i=this.index;if(i!==null)t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)};let s=this.attributes;for(let c in s){let d=s[c];t.data.attributes[c]=d.toJSON(t.data)}let o={},a=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],u=[];for(let p=0,f=d.length;p<f;p++){let m=d[p];u.push(m.toJSON(t.data))}if(u.length>0)o[c]=u,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let h=this.boundingSphere;if(h!==null)t.data.boundingSphere={center:h.center.toArray(),radius:h.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(i));let o=t.attributes;for(let d in o){let u=o[d];this.setAttribute(d,u.clone(i))}let a=t.morphAttributes;for(let d in a){let u=[],p=a[d];for(let f=0,m=p.length;f<m;f++)u.push(p[f].clone(i));this.morphAttributes[d]=u}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let d=0,u=l.length;d<u;d++){let p=l[d];this.addGroup(p.start,p.count,p.materialIndex)}let h=t.boundingBox;if(h!==null)this.boundingBox=h.clone();let c=t.boundingSphere;if(c!==null)this.boundingSphere=c.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var oh=new bt,Zi=new Gr,So=new qn,ah=new B,To=new B,wo=new B,Ao=new B,cl=new B,Ro=new B,lh=new B,Co=new B;class ie extends Bt{constructor(t=new qt,i=new Mn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){if(super.copy(t,i),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let h=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,i){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;i.fromBufferAttribute(o,t);let h=this.morphTargetInfluences;if(a&&h){Ro.set(0,0,0);for(let c=0,d=a.length;c<d;c++){let u=h[c],p=a[c];if(u===0)continue;if(cl.fromBufferAttribute(p,t),l)Ro.addScaledVector(cl,u);else Ro.addScaledVector(cl.sub(i),u)}i.add(Ro)}return i}raycast(t,i){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(So.copy(s.boundingSphere),So.applyMatrix4(a),Zi.copy(t.ray).recast(t.near),So.containsPoint(Zi.origin)===!1){if(Zi.intersectSphere(So,ah)===null)return;if(Zi.origin.distanceToSquared(ah)>(t.far-t.near)**2)return}if(oh.copy(a).invert(),Zi.copy(t.ray).applyMatrix4(oh),s.boundingBox!==null){if(Zi.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,i,Zi)}_computeIntersections(t,i,s){let o,a=this.geometry,l=this.material,h=a.index,c=a.attributes.position,d=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,{groups:f,drawRange:m}=a;if(h!==null)if(Array.isArray(l))for(let x=0,E=f.length;x<E;x++){let b=f[x],M=l[b.materialIndex],_=Math.max(b.start,m.start),R=Math.min(h.count,Math.min(b.start+b.count,m.start+m.count));for(let S=_,D=R;S<D;S+=3){let U=h.getX(S),O=h.getX(S+1),w=h.getX(S+2);if(o=Po(this,M,t,s,d,u,p,U,O,w),o)o.faceIndex=Math.floor(S/3),o.face.materialIndex=b.materialIndex,i.push(o)}}else{let x=Math.max(0,m.start),E=Math.min(h.count,m.start+m.count);for(let b=x,M=E;b<M;b+=3){let _=h.getX(b),R=h.getX(b+1),S=h.getX(b+2);if(o=Po(this,l,t,s,d,u,p,_,R,S),o)o.faceIndex=Math.floor(b/3),i.push(o)}}else if(c!==void 0)if(Array.isArray(l))for(let x=0,E=f.length;x<E;x++){let b=f[x],M=l[b.materialIndex],_=Math.max(b.start,m.start),R=Math.min(c.count,Math.min(b.start+b.count,m.start+m.count));for(let S=_,D=R;S<D;S+=3){let U=S,O=S+1,w=S+2;if(o=Po(this,M,t,s,d,u,p,U,O,w),o)o.faceIndex=Math.floor(S/3),o.face.materialIndex=b.materialIndex,i.push(o)}}else{let x=Math.max(0,m.start),E=Math.min(c.count,m.start+m.count);for(let b=x,M=E;b<M;b+=3){let _=b,R=b+1,S=b+2;if(o=Po(this,l,t,s,d,u,p,_,R,S),o)o.faceIndex=Math.floor(b/3),i.push(o)}}}}function Xf(t,i,s,o,a,l,h,c){let d;if(i.side===1)d=o.intersectTriangle(h,l,a,!0,c);else d=o.intersectTriangle(a,l,h,i.side===0,c);if(d===null)return null;Co.copy(c),Co.applyMatrix4(t.matrixWorld);let u=s.ray.origin.distanceTo(Co);if(u<s.near||u>s.far)return null;return{distance:u,point:Co.clone(),object:t}}function Po(t,i,s,o,a,l,h,c,d,u){t.getVertexPosition(c,To),t.getVertexPosition(d,wo),t.getVertexPosition(u,Ao);let p=Xf(t,i,s,o,To,wo,Ao,lh);if(p){let f=new B;if(Vn.getBarycoord(lh,To,wo,Ao,f),a)p.uv=Vn.getInterpolatedAttribute(a,c,d,u,f,new Ce);if(l)p.uv1=Vn.getInterpolatedAttribute(l,c,d,u,f,new Ce);if(h){if(p.normal=Vn.getInterpolatedAttribute(h,c,d,u,f,new B),p.normal.dot(o.direction)>0)p.normal.multiplyScalar(-1)}let m={a:c,b:d,c:u,normal:new B,materialIndex:0};Vn.getNormal(To,wo,Ao,m.normal),p.face=m,p.barycoord=f}return p}class ke extends qt{constructor(t=1,i=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let h=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let c=[],d=[],u=[],p=[],f=0,m=0;x("z","y","x",-1,-1,s,i,t,l,a,0),x("z","y","x",1,-1,s,i,-t,l,a,1),x("x","z","y",1,1,t,s,i,o,l,2),x("x","z","y",1,-1,t,s,-i,o,l,3),x("x","y","z",1,-1,t,i,s,o,a,4),x("x","y","z",-1,-1,t,i,-s,o,a,5),this.setIndex(c),this.setAttribute("position",new Rt(d,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(p,2));function x(E,b,M,_,R,S,D,U,O,w,Z){let y=S/O,C=D/w,F=S/2,ne=D/2,se=U/2,ge=O+1,Ee=w+1,ce=0,Ae=0,le=new B;for(let Ke=0;Ke<Ee;Ke++){let Re=Ke*C-ne;for(let lt=0;lt<ge;lt++){let xt=lt*y-F;le[E]=xt*_,le[b]=Re*R,le[M]=se,d.push(le.x,le.y,le.z),le[E]=0,le[b]=0,le[M]=U>0?1:-1,u.push(le.x,le.y,le.z),p.push(lt/O),p.push(1-Ke/w),ce+=1}}for(let Ke=0;Ke<w;Ke++)for(let Re=0;Re<O;Re++){let lt=f+Re+ge*Ke,xt=f+Re+ge*(Ke+1),ve=f+(Re+1)+ge*(Ke+1),be=f+(Re+1)+ge*Ke;c.push(lt,xt,be),c.push(xt,ve,be),Ae+=6}h.addGroup(m,Ae,Z),m+=Ae,f+=ce}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gs(t){let i={};for(let s in t){i[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),i[s][o]=null;else i[s][o]=a.clone();else if(Array.isArray(a))i[s][o]=a.slice();else i[s][o]=a}}return i}function Sn(t){let i={};for(let s=0;s<t.length;s++){let o=Gs(t[s]);for(let a in o)i[a]=o[a]}return i}function Yf(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i}function vu(t){let i=t.getRenderTarget();if(i===null)return t.outputColorSpace;if(i.isXRRenderTarget===!0)return i.texture.colorSpace;return Pt.workingColorSpace}var qf={clone:Gs,merge:Sn},Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Bn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Yf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)i.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)i.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)i.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)i.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)i.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)i.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)i.uniforms[o]={type:"m4",value:l.toArray()};else i.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)i.defines=this.defines;i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)i.extensions=s;return i}}class Bl extends Bt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=2000}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Oi=new B,ch=new Ce,hh=new Ce;class ln extends Bl{constructor(t=50,i=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=0.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Cr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Oi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,i){return this.getViewBounds(t,ch,hh),i.subVectors(hh,ch)}setViewOffset(t,i,s,o,a,l){if(this.aspect=t/i,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(Cr*0.5*this.fov)/this.zoom,s=2*i,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:c,fullHeight:d}=l;a+=l.offsetX*o/c,i-=l.offsetY*s/d,o*=l.width/c,s*=l.height/d}let h=this.filmOffset;if(h!==0)a+=t*h/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null)i.object.view=Object.assign({},this.view);return i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}var Cs=-90,Ps=1;class Eu extends Bt{constructor(t,i,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new ln(Cs,Ps,t,i);o.layers=this.layers,this.add(o);let a=new ln(Cs,Ps,t,i);a.layers=this.layers,this.add(a);let l=new ln(Cs,Ps,t,i);l.layers=this.layers,this.add(l);let h=new ln(Cs,Ps,t,i);h.layers=this.layers,this.add(h);let c=new ln(Cs,Ps,t,i);c.layers=this.layers,this.add(c);let d=new ln(Cs,Ps,t,i);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[s,o,a,l,h,c]=i;for(let d of i)this.remove(d);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of i)this.add(d),d.updateMatrixWorld()}update(t,i){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,h,c,d,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(i,a),t.setRenderTarget(s,1,o),t.render(i,l),t.setRenderTarget(s,2,o),t.render(i,h),t.setRenderTarget(s,3,o),t.render(i,c),t.setRenderTarget(s,4,o),t.render(i,d),s.texture.generateMipmaps=E,t.setRenderTarget(s,5,o),t.render(i,u),t.setRenderTarget(p,f,m),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}}class zl extends tn{constructor(t,i,s,o,a,l,h,c,d,u){t=t!==void 0?t:[],i=i!==void 0?i:301;super(t,i,s,o,a,l,h,c,d,u);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Su extends Hi{constructor(t=1,i={}){super(t,t,i);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new zl(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:1006}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ke(5,5,5),a=new si({name:"CubemapFromEquirect",uniforms:Gs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=i;let l=new ie(o,a),h=i.minFilter;if(i.minFilter===1008)i.minFilter=1006;return new Eu(1,10,this).update(t,l),i.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,i,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(i,s,o);t.setRenderTarget(a)}}var hl=new B,Jf=new B,Zf=new wt;class Ni{constructor(t=new B(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,o){return this.normal.set(t,i,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){let o=hl.subVectors(s,i).cross(Jf.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){let s=t.delta(hl),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return i.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return i.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let s=i||Zf.getNormalMatrix(t),o=this.coplanarPoint(hl).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ji=new qn,Io=new B;class na{constructor(t=new Ni,i=new Ni,s=new Ni,o=new Ni,a=new Ni,l=new Ni){this.planes=[t,i,s,o,a,l]}set(t,i,s,o,a,l){let h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(o),h[4].copy(a),h[5].copy(l),this}copy(t){let i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],h=o[2],c=o[3],d=o[4],u=o[5],p=o[6],f=o[7],m=o[8],x=o[9],E=o[10],b=o[11],M=o[12],_=o[13],R=o[14],S=o[15];if(s[0].setComponents(c-a,f-d,b-m,S-M).normalize(),s[1].setComponents(c+a,f+d,b+m,S+M).normalize(),s[2].setComponents(c+l,f+u,b+x,S+_).normalize(),s[3].setComponents(c-l,f-u,b-x,S-_).normalize(),s[4].setComponents(c-h,f-p,b-E,S-R).normalize(),i===2000)s[5].setComponents(c+h,f+p,b+E,S+R).normalize();else if(i===2001)s[5].setComponents(h,p,E,R).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let i=t.geometry;if(i.boundingSphere===null)i.computeBoundingSphere();ji.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=0.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let i=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(i[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let i=this.planes;for(let s=0;s<6;s++){let o=i[s];if(Io.x=o.normal.x>0?t.max.x:t.min.x,Io.y=o.normal.y>0?t.max.y:t.min.y,Io.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Tu(){let t=null,i=!1,s=null,o=null;function a(l,h){s(l,h),o=t.requestAnimationFrame(a)}return{start:function(){if(i===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),i=!0},stop:function(){t.cancelAnimationFrame(o),i=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function jf(t){let i=new WeakMap;function s(c,d){let{array:u,usage:p}=c,f=u.byteLength,m=t.createBuffer();t.bindBuffer(d,m),t.bufferData(d,u,p),c.onUploadCallback();let x;if(u instanceof Float32Array)x=t.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=t.SHORT;else if(u instanceof Uint32Array)x=t.UNSIGNED_INT;else if(u instanceof Int32Array)x=t.INT;else if(u instanceof Int8Array)x=t.BYTE;else if(u instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function o(c,d,u){let{array:p,updateRanges:f}=d;if(t.bindBuffer(u,c),f.length===0)t.bufferSubData(u,0,p);else{f.sort((x,E)=>x.start-E.start);let m=0;for(let x=1;x<f.length;x++){let E=f[m],b=f[x];if(b.start<=E.start+E.count+1)E.count=Math.max(E.count,b.start+b.count-E.start);else++m,f[m]=b}f.length=m+1;for(let x=0,E=f.length;x<E;x++){let b=f[x];t.bufferSubData(u,b.start*p.BYTES_PER_ELEMENT,p,b.start,b.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(c){if(c.isInterleavedBufferAttribute)c=c.data;return i.get(c)}function l(c){if(c.isInterleavedBufferAttribute)c=c.data;let d=i.get(c);if(d)t.deleteBuffer(d.buffer),i.delete(c)}function h(c,d){if(c.isInterleavedBufferAttribute)c=c.data;if(c.isGLBufferAttribute){let p=i.get(c);if(!p||p.version<c.version)i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=i.get(c);if(u===void 0)i.set(c,s(c,d));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(u.buffer,c,d),u.version=c.version}}return{get:a,remove:l,update:h}}class nn extends qt{constructor(t=1,i=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:o};let a=t/2,l=i/2,h=Math.floor(s),c=Math.floor(o),d=h+1,u=c+1,p=t/h,f=i/c,m=[],x=[],E=[],b=[];for(let M=0;M<u;M++){let _=M*f-l;for(let R=0;R<d;R++){let S=R*p-a;x.push(S,-_,0),E.push(0,0,1),b.push(R/h),b.push(1-M/c)}}for(let M=0;M<c;M++)for(let _=0;_<h;_++){let R=_+d*M,S=_+d*(M+1),D=_+1+d*(M+1),U=_+1+d*M;m.push(R,S,U),m.push(S,D,U)}this.setIndex(m),this.setAttribute("position",new Rt(x,3)),this.setAttribute("normal",new Rt(E,3)),this.setAttribute("uv",new Rt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,jp=`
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
#endif`;var Qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,o0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,E0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,w0=`uniform float size;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,P0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:Qf,alphahash_pars_fragment:ep,alphamap_fragment:tp,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:yp,color_fragment:_p,color_pars_fragment:xp,color_pars_vertex:Mp,color_vertex:bp,common:vp,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Tp,displacementmap_vertex:wp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Rp,colorspace_fragment:Cp,colorspace_pars_fragment:Pp,envmap_fragment:Ip,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Fp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Xp,envmap_vertex:Op,fog_vertex:Np,fog_pars_vertex:Up,fog_fragment:Hp,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Gp,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Vp,lights_toon_fragment:Yp,lights_toon_pars_fragment:qp,lights_phong_fragment:Kp,lights_phong_pars_fragment:$p,lights_physical_fragment:Jp,lights_physical_pars_fragment:Zp,lights_fragment_begin:jp,lights_fragment_maps:Qp,lights_fragment_end:em,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:om,map_particle_fragment:am,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:um,morphcolor_vertex:dm,morphnormal_vertex:fm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:ym,normal_pars_fragment:_m,normal_pars_vertex:xm,normal_vertex:Mm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Tm,opaque_fragment:wm,packing:Am,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Pm,dithering_pars_fragment:Im,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Om,shadowmap_vertex:Nm,shadowmask_pars_fragment:Um,skinbase_vertex:Hm,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:Gm,specularmap_fragment:km,specularmap_pars_fragment:Wm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Xm,transmission_fragment:Ym,transmission_pars_fragment:qm,uv_pars_fragment:Km,uv_pars_vertex:$m,uv_vertex:Jm,worldpos_vertex:Zm,background_vert:jm,background_frag:Qm,backgroundCube_vert:e0,backgroundCube_frag:t0,cube_vert:n0,cube_frag:i0,depth_vert:s0,depth_frag:r0,distanceRGBA_vert:o0,distanceRGBA_frag:a0,equirect_vert:l0,equirect_frag:c0,linedashed_vert:h0,linedashed_frag:u0,meshbasic_vert:d0,meshbasic_frag:f0,meshlambert_vert:p0,meshlambert_frag:m0,meshmatcap_vert:g0,meshmatcap_frag:y0,meshnormal_vert:_0,meshnormal_frag:x0,meshphong_vert:M0,meshphong_frag:b0,meshphysical_vert:v0,meshphysical_frag:E0,meshtoon_vert:S0,meshtoon_frag:T0,points_vert:w0,points_frag:A0,shadow_vert:R0,shadow_frag:C0,sprite_vert:P0,sprite_frag:I0},tt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ce(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},ui={basic:{uniforms:Sn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Sn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new De(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Sn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Sn([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Sn([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new De(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Sn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Sn([tt.points,tt.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Sn([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Sn([tt.common,tt.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Sn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Sn([tt.sprite,tt.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:Sn([tt.common,tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:Sn([tt.lights,tt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};ui.physical={uniforms:Sn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Lo={r:0,b:0,g:0},Qi=new Yn,L0=new bt;function F0(t,i,s,o,a,l,h){let c=new De(0),d=l===!0?0:1,u,p,f=null,m=0,x=null;function E(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture)S=(R.backgroundBlurriness>0?s:i).get(S);return S}function b(R){let S=!1,D=E(R);if(D===null)_(c,d);else if(D&&D.isColor)_(D,1),S=!0;let U=t.xr.getEnvironmentBlendMode();if(U==="additive")o.buffers.color.setClear(0,0,0,1,h);else if(U==="alpha-blend")o.buffers.color.setClear(0,0,0,0,h);if(t.autoClear||S)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function M(R,S){let D=E(S);if(D&&(D.isCubeTexture||D.mapping===306)){if(p===void 0)p=new ie(new ke(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Gs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,O,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p);if(Qi.copy(S.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1)Qi.y*=-1,Qi.z*=-1;if(p.material.uniforms.envMap.value=D,p.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Qi)),p.material.toneMapped=Pt.getTransfer(D.colorSpace)!=="srgb",f!==D||m!==D.version||x!==t.toneMapping)p.material.needsUpdate=!0,f=D,m=D.version,x=t.toneMapping;p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null)}else if(D&&D.isTexture){if(u===void 0)u=new ie(new nn(2,2),new si({name:"BackgroundMaterial",uniforms:Gs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u);if(u.material.uniforms.t2D.value=D,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.toneMapped=Pt.getTransfer(D.colorSpace)!=="srgb",D.matrixAutoUpdate===!0)D.updateMatrix();if(u.material.uniforms.uvTransform.value.copy(D.matrix),f!==D||m!==D.version||x!==t.toneMapping)u.material.needsUpdate=!0,f=D,m=D.version,x=t.toneMapping;u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)}}function _(R,S){R.getRGB(Lo,vu(t)),o.buffers.color.setClear(Lo.r,Lo.g,Lo.b,S,h)}return{getClearColor:function(){return c},setClearColor:function(R,S=1){c.set(R),d=S,_(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,_(c,d)},render:b,addToRenderList:M}}function D0(t,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=m(null),l=a,h=!1;function c(C,F,ne,se,ge){let Ee=!1,ce=f(se,ne,F);if(l!==ce)l=ce,u(l.object);if(Ee=x(C,se,ne,ge),Ee)E(C,se,ne,ge);if(ge!==null)i.update(ge,t.ELEMENT_ARRAY_BUFFER);if(Ee||h){if(h=!1,D(C,F,ne,se),ge!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i.get(ge).buffer)}}function d(){return t.createVertexArray()}function u(C){return t.bindVertexArray(C)}function p(C){return t.deleteVertexArray(C)}function f(C,F,ne){let se=ne.wireframe===!0,ge=o[C.id];if(ge===void 0)ge={},o[C.id]=ge;let Ee=ge[F.id];if(Ee===void 0)Ee={},ge[F.id]=Ee;let ce=Ee[se];if(ce===void 0)ce=m(d()),Ee[se]=ce;return ce}function m(C){let F=[],ne=[],se=[];for(let ge=0;ge<s;ge++)F[ge]=0,ne[ge]=0,se[ge]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ne,attributeDivisors:se,object:C,attributes:{},index:null}}function x(C,F,ne,se){let ge=l.attributes,Ee=F.attributes,ce=0,Ae=ne.getAttributes();for(let le in Ae)if(Ae[le].location>=0){let Re=ge[le],lt=Ee[le];if(lt===void 0){if(le==="instanceMatrix"&&C.instanceMatrix)lt=C.instanceMatrix;if(le==="instanceColor"&&C.instanceColor)lt=C.instanceColor}if(Re===void 0)return!0;if(Re.attribute!==lt)return!0;if(lt&&Re.data!==lt.data)return!0;ce++}if(l.attributesNum!==ce)return!0;if(l.index!==se)return!0;return!1}function E(C,F,ne,se){let ge={},Ee=F.attributes,ce=0,Ae=ne.getAttributes();for(let le in Ae)if(Ae[le].location>=0){let Re=Ee[le];if(Re===void 0){if(le==="instanceMatrix"&&C.instanceMatrix)Re=C.instanceMatrix;if(le==="instanceColor"&&C.instanceColor)Re=C.instanceColor}let lt={};if(lt.attribute=Re,Re&&Re.data)lt.data=Re.data;ge[le]=lt,ce++}l.attributes=ge,l.attributesNum=ce,l.index=se}function b(){let C=l.newAttributes;for(let F=0,ne=C.length;F<ne;F++)C[F]=0}function M(C){_(C,0)}function _(C,F){let ne=l.newAttributes,se=l.enabledAttributes,ge=l.attributeDivisors;if(ne[C]=1,se[C]===0)t.enableVertexAttribArray(C),se[C]=1;if(ge[C]!==F)t.vertexAttribDivisor(C,F),ge[C]=F}function R(){let C=l.newAttributes,F=l.enabledAttributes;for(let ne=0,se=F.length;ne<se;ne++)if(F[ne]!==C[ne])t.disableVertexAttribArray(ne),F[ne]=0}function S(C,F,ne,se,ge,Ee,ce){if(ce===!0)t.vertexAttribIPointer(C,F,ne,ge,Ee);else t.vertexAttribPointer(C,F,ne,se,ge,Ee)}function D(C,F,ne,se){b();let ge=se.attributes,Ee=ne.getAttributes(),ce=F.defaultAttributeValues;for(let Ae in Ee){let le=Ee[Ae];if(le.location>=0){let Ke=ge[Ae];if(Ke===void 0){if(Ae==="instanceMatrix"&&C.instanceMatrix)Ke=C.instanceMatrix;if(Ae==="instanceColor"&&C.instanceColor)Ke=C.instanceColor}if(Ke!==void 0){let Re=Ke.normalized,lt=Ke.itemSize,xt=i.get(Ke);if(xt===void 0)continue;let{buffer:ve,type:be,bytesPerElement:it}=xt,st=be===t.INT||be===t.UNSIGNED_INT||Ke.gpuType===1013;if(Ke.isInterleavedBufferAttribute){let Xe=Ke.data,k=Xe.stride,de=Ke.offset;if(Xe.isInstancedInterleavedBuffer){for(let Te=0;Te<le.locationSize;Te++)_(le.location+Te,Xe.meshPerAttribute);if(C.isInstancedMesh!==!0&&se._maxInstanceCount===void 0)se._maxInstanceCount=Xe.meshPerAttribute*Xe.count}else for(let Te=0;Te<le.locationSize;Te++)M(le.location+Te);t.bindBuffer(t.ARRAY_BUFFER,ve);for(let Te=0;Te<le.locationSize;Te++)S(le.location+Te,lt/le.locationSize,be,Re,k*it,(de+lt/le.locationSize*Te)*it,st)}else{if(Ke.isInstancedBufferAttribute){for(let Xe=0;Xe<le.locationSize;Xe++)_(le.location+Xe,Ke.meshPerAttribute);if(C.isInstancedMesh!==!0&&se._maxInstanceCount===void 0)se._maxInstanceCount=Ke.meshPerAttribute*Ke.count}else for(let Xe=0;Xe<le.locationSize;Xe++)M(le.location+Xe);t.bindBuffer(t.ARRAY_BUFFER,ve);for(let Xe=0;Xe<le.locationSize;Xe++)S(le.location+Xe,lt/le.locationSize,be,Re,lt*it,lt/le.locationSize*Xe*it,st)}}else if(ce!==void 0){let Re=ce[Ae];if(Re!==void 0)switch(Re.length){case 2:t.vertexAttrib2fv(le.location,Re);break;case 3:t.vertexAttrib3fv(le.location,Re);break;case 4:t.vertexAttrib4fv(le.location,Re);break;default:t.vertexAttrib1fv(le.location,Re)}}}}R()}function U(){Z();for(let C in o){let F=o[C];for(let ne in F){let se=F[ne];for(let ge in se)p(se[ge].object),delete se[ge];delete F[ne]}delete o[C]}}function O(C){if(o[C.id]===void 0)return;let F=o[C.id];for(let ne in F){let se=F[ne];for(let ge in se)p(se[ge].object),delete se[ge];delete F[ne]}delete o[C.id]}function w(C){for(let F in o){let ne=o[F];if(ne[C.id]===void 0)continue;let se=ne[C.id];for(let ge in se)p(se[ge].object),delete se[ge];delete ne[C.id]}}function Z(){if(y(),h=!0,l===a)return;l=a,u(l.object)}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:Z,resetDefaultState:y,dispose:U,releaseStatesOfGeometry:O,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:M,disableUnusedAttributes:R}}function O0(t,i,s){let o;function a(u){o=u}function l(u,p){t.drawArrays(o,u,p),s.update(p,o,1)}function h(u,p,f){if(f===0)return;t.drawArraysInstanced(o,u,p,f),s.update(p,o,f)}function c(u,p,f){if(f===0)return;i.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,u,0,p,0,f);let x=0;for(let E=0;E<f;E++)x+=p[E];s.update(x,o,1)}function d(u,p,f,m){if(f===0)return;let x=i.get("WEBGL_multi_draw");if(x===null)for(let E=0;E<u.length;E++)h(u[E],p[E],m[E]);else{x.multiDrawArraysInstancedWEBGL(o,u,0,p,0,m,0,f);let E=0;for(let b=0;b<f;b++)E+=p[b]*m[b];s.update(E,o,1)}}this.setMode=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function N0(t,i,s,o){let a;function l(){if(a!==void 0)return a;if(i.has("EXT_texture_filter_anisotropic")===!0){let w=i.get("EXT_texture_filter_anisotropic");a=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function h(w){if(w!==1023&&o.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function c(w){let Z=w===1016&&(i.has("EXT_color_buffer_half_float")||i.has("EXT_color_buffer_float"));if(w!==1009&&o.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==1015&&!Z)return!1;return!0}function d(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}if(w==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let u=s.precision!==void 0?s.precision:"highp",p=d(u);if(p!==u)console.warn("THREE.WebGLRenderer:",u,"not supported, using",p,"instead."),u=p;let f=s.logarithmicDepthBuffer===!0,m=s.reverseDepthBuffer===!0&&i.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),M=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),R=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),D=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),U=E>0,O=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:h,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:m,maxTextures:x,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:R,maxVaryings:S,maxFragmentUniforms:D,vertexTextures:U,maxSamples:O}}function U0(t){let i=this,s=null,o=0,a=!1,l=!1,h=new Ni,c=new wt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let x=f.length!==0||m||o!==0||a;return a=m,o=f.length,x},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(f,m){s=p(f,m,0)},this.setState=function(f,m,x){let{clippingPlanes:E,clipIntersection:b,clipShadows:M}=f,_=t.get(f);if(!a||E===null||E.length===0||l&&!M)if(l)p(null);else u();else{let R=l?0:o,S=R*4,D=_.clippingState||null;d.value=D,D=p(E,m,S,x);for(let U=0;U!==S;++U)D[U]=s[U];_.clippingState=D,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function u(){if(d.value!==s)d.value=s,d.needsUpdate=o>0;i.numPlanes=o,i.numIntersection=0}function p(f,m,x,E){let b=f!==null?f.length:0,M=null;if(b!==0){if(M=d.value,E!==!0||M===null){let _=x+b*4,R=m.matrixWorldInverse;if(c.getNormalMatrix(R),M===null||M.length<_)M=new Float32Array(_);for(let S=0,D=x;S!==b;++S,D+=4)h.copy(f[S]).applyMatrix4(R,c),h.normal.toArray(M,D),M[D+3]=h.constant}d.value=M,d.needsUpdate=!0}return i.numPlanes=b,i.numIntersection=0,M}}function H0(t){let i=new WeakMap;function s(h,c){if(c===303)h.mapping=301;else if(c===304)h.mapping=302;return h}function o(h){if(h&&h.isTexture){let c=h.mapping;if(c===303||c===304)if(i.has(h)){let d=i.get(h).texture;return s(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let u=new Su(d.height);return u.fromEquirectangularTexture(t,h),i.set(h,u),h.addEventListener("dispose",a),s(u.texture,h.mapping)}else return null}}return h}function a(h){let c=h.target;c.removeEventListener("dispose",a);let d=i.get(c);if(d!==void 0)i.delete(c),d.dispose()}function l(){i=new WeakMap}return{get:o,dispose:l}}class kr extends Bl{constructor(t=-1,i=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,h=o+i,c=o-i;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,h-=u*this.view.offsetY,c=h-u*this.view.height}this.projectionMatrix.makeOrthographic(a,l,h,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null)i.object.view=Object.assign({},this.view);return i}}var Us=4,uh=[0.125,0.215,0.35,0.446,0.526,0.582],ns=20,ul=new kr,dh=new De,dl=null,fl=0,pl=0,ml=!1,ts=(1+Math.sqrt(5))/2,Is=1/ts,fh=[new B(-ts,Is,0),new B(ts,Is,0),new B(-Is,0,ts),new B(Is,0,ts),new B(0,ts,-Is),new B(0,ts,Is),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Nr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=0.1,o=100){dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),i>0)this._blur(a,0,0,i);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,fl,pl),this._renderer.xr.enabled=ml,t.scissorTest=!1,Fo(t,0,0,t.width,t.height)}_fromTexture(t,i){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=ph(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=ph(t,i,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B0(a)),this._blurMaterial=z0(a,t,i)}return o}_compileMaterial(t){let i=new ie(this._lodPlanes[0],t);this._renderer.compile(i,ul)}_sceneToCubeUV(t,i,s,o){let h=new ln(90,1,i,s),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,{autoClear:p,toneMapping:f}=u;u.getClearColor(dh),u.toneMapping=0,u.autoClear=!1;let m=new Mn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new ie(new ke,m),E=!1,b=t.background;if(b){if(b.isColor)m.color.copy(b),t.background=null,E=!0}else m.color.copy(dh),E=!0;for(let M=0;M<6;M++){let _=M%3;if(_===0)h.up.set(0,c[M],0),h.lookAt(d[M],0,0);else if(_===1)h.up.set(0,0,c[M]),h.lookAt(0,d[M],0);else h.up.set(0,c[M],0),h.lookAt(0,0,d[M]);let R=this._cubeSize;if(Fo(o,_*R,M>2?R:0,R,R),u.setRenderTarget(o),E)u.render(x,h);u.render(t,h)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=b}_textureToCubeUV(t,i){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=gh();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=mh();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new ie(this._lodPlanes[0],a),h=a.uniforms;h.envMap.value=t;let c=this._cubeSize;Fo(i,0,0,3*c,2*c),s.setRenderTarget(i),s.render(l,ul)}_applyPMREM(t){let i=this._renderer,s=i.autoClear;i.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),h=fh[(o-a-1)%fh.length];this._blur(t,a-1,a,l,h)}i.autoClear=s}_blur(t,i,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,i,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,i,s,o,a,l,h){let c=this._renderer,d=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new ie(this._lodPlanes[o],d),f=d.uniforms,m=this._sizeLods[s]-1,x=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*ns-1),E=a/x,b=isFinite(a)?1+Math.floor(u*E):ns;if(b>ns)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${ns}`);let M=[],_=0;for(let O=0;O<ns;++O){let w=O/E,Z=Math.exp(-w*w/2);if(M.push(Z),O===0)_+=Z;else if(O<b)_+=2*Z}for(let O=0;O<M.length;O++)M[O]=M[O]/_;if(f.envMap.value=t.texture,f.samples.value=b,f.weights.value=M,f.latitudinal.value=l==="latitudinal",h)f.poleAxis.value=h;let{_lodMax:R}=this;f.dTheta.value=x,f.mipInt.value=R-s;let S=this._sizeLods[o],D=3*S*(o>R-Us?o-R+Us:0),U=4*(this._cubeSize-S);Fo(i,D,U,3*S,2*S),c.setRenderTarget(i),c.render(p,ul)}}function B0(t){let i=[],s=[],o=[],a=t,l=t-Us+1+uh.length;for(let h=0;h<l;h++){let c=Math.pow(2,a);s.push(c);let d=1/c;if(h>t-Us)d=uh[h-t+Us-1];else if(h===0)d=0;o.push(d);let u=1/(c-2),p=-u,f=1+u,m=[p,p,f,p,f,f,p,p,f,f,p,f],x=6,E=6,b=3,M=2,_=1,R=new Float32Array(b*E*x),S=new Float32Array(M*E*x),D=new Float32Array(_*E*x);for(let O=0;O<x;O++){let w=O%3*2/3-1,Z=O>2?0:-1,y=[w,Z,0,w+0.6666666666666666,Z,0,w+0.6666666666666666,Z+1,0,w,Z,0,w+0.6666666666666666,Z+1,0,w,Z+1,0];R.set(y,b*E*O),S.set(m,M*E*O);let C=[O,O,O,O,O,O];D.set(C,_*E*O)}let U=new qt;if(U.setAttribute("position",new Kt(R,b)),U.setAttribute("uv",new Kt(S,M)),U.setAttribute("faceIndex",new Kt(D,_)),i.push(U),a>Us)a--}return{lodPlanes:i,sizeLods:s,sigmas:o}}function ph(t,i,s){let o=new Hi(t,i,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function Fo(t,i,s,o,a){t.viewport.set(i,s,o,a),t.scissor.set(i,s,o,a)}function z0(t,i,s){let o=new Float32Array(ns),a=new B(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function mh(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function gh(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function G0(t){let i=new WeakMap,s=null;function o(c){if(c&&c.isTexture){let d=c.mapping,u=d===303||d===304,p=d===301||d===302;if(u||p){let f=i.get(c),m=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m){if(s===null)s=new Nr(t);return f=u?s.fromEquirectangular(c,f):s.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,i.set(c,f),f.texture}else if(f!==void 0)return f.texture;else{let x=c.image;if(u&&x&&x.height>0||p&&x&&a(x)){if(s===null)s=new Nr(t);return f=u?s.fromEquirectangular(c):s.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,i.set(c,f),c.addEventListener("dispose",l),f.texture}else return null}}}return c}function a(c){let d=0,u=6;for(let p=0;p<u;p++)if(c[p]!==void 0)d++;return d===u}function l(c){let d=c.target;d.removeEventListener("dispose",l);let u=i.get(d);if(u!==void 0)i.delete(d),u.dispose()}function h(){if(i=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:h}}function k0(t){let i={};function s(o){if(i[o]!==void 0)return i[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return i[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)Ar("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function W0(t,i,s,o){let a={},l=new WeakMap;function h(f){let m=f.target;if(m.index!==null)i.remove(m.index);for(let E in m.attributes)i.remove(m.attributes[E]);for(let E in m.morphAttributes){let b=m.morphAttributes[E];for(let M=0,_=b.length;M<_;M++)i.remove(b[M])}m.removeEventListener("dispose",h),delete a[m.id];let x=l.get(m);if(x)i.remove(x),l.delete(m);if(o.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;s.memory.geometries--}function c(f,m){if(a[m.id]===!0)return m;return m.addEventListener("dispose",h),a[m.id]=!0,s.memory.geometries++,m}function d(f){let m=f.attributes;for(let E in m)i.update(m[E],t.ARRAY_BUFFER);let x=f.morphAttributes;for(let E in x){let b=x[E];for(let M=0,_=b.length;M<_;M++)i.update(b[M],t.ARRAY_BUFFER)}}function u(f){let m=[],x=f.index,E=f.attributes.position,b=0;if(x!==null){let R=x.array;b=x.version;for(let S=0,D=R.length;S<D;S+=3){let U=R[S+0],O=R[S+1],w=R[S+2];m.push(U,O,O,w,w,U)}}else if(E!==void 0){let R=E.array;b=E.version;for(let S=0,D=R.length/3-1;S<D;S+=3){let U=S+0,O=S+1,w=S+2;m.push(U,O,O,w,w,U)}}else return;let M=new((yu(m))?Hl:Ul)(m,1);M.version=b;let _=l.get(f);if(_)i.remove(_);l.set(f,M)}function p(f){let m=l.get(f);if(m){let x=f.index;if(x!==null){if(m.version<x.version)u(f)}}else u(f);return l.get(f)}return{get:c,update:d,getWireframeAttribute:p}}function V0(t,i,s){let o;function a(m){o=m}let l,h;function c(m){l=m.type,h=m.bytesPerElement}function d(m,x){t.drawElements(o,x,l,m*h),s.update(x,o,1)}function u(m,x,E){if(E===0)return;t.drawElementsInstanced(o,x,l,m*h,E),s.update(x,o,E)}function p(m,x,E){if(E===0)return;i.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,x,0,l,m,0,E);let M=0;for(let _=0;_<E;_++)M+=x[_];s.update(M,o,1)}function f(m,x,E,b){if(E===0)return;let M=i.get("WEBGL_multi_draw");if(M===null)for(let _=0;_<m.length;_++)u(m[_]/h,x[_],b[_]);else{M.multiDrawElementsInstancedWEBGL(o,x,0,l,m,0,b,0,E);let _=0;for(let R=0;R<E;R++)_+=x[R]*b[R];s.update(_,o,1)}}this.setMode=a,this.setIndex=c,this.render=d,this.renderInstances=u,this.renderMultiDraw=p,this.renderMultiDrawInstances=f}function X0(t){let i={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,h,c){switch(s.calls++,h){case t.TRIANGLES:s.triangles+=c*(l/3);break;case t.LINES:s.lines+=c*(l/2);break;case t.LINE_STRIP:s.lines+=c*(l-1);break;case t.LINE_LOOP:s.lines+=c*l;break;case t.POINTS:s.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:i,render:s,programs:null,autoReset:!0,reset:a,update:o}}function Y0(t,i,s){let o=new WeakMap,a=new Gt;function l(h,c,d){let u=h.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=p!==void 0?p.length:0,m=o.get(c);if(m===void 0||m.count!==f){let y=function(){w.dispose(),o.delete(c),c.removeEventListener("dispose",y)};if(m!==void 0)m.texture.dispose();let x=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],_=c.morphAttributes.normal||[],R=c.morphAttributes.color||[],S=0;if(x===!0)S=1;if(E===!0)S=2;if(b===!0)S=3;let D=c.attributes.position.count*S,U=1;if(D>i.maxTextureSize)U=Math.ceil(D/i.maxTextureSize),D=i.maxTextureSize;let O=new Float32Array(D*U*4*f),w=new Ol(O,D,U,f);w.type=1015,w.needsUpdate=!0;let Z=S*4;for(let C=0;C<f;C++){let F=M[C],ne=_[C],se=R[C],ge=D*U*4*C;for(let Ee=0;Ee<F.count;Ee++){let ce=Ee*Z;if(x===!0)a.fromBufferAttribute(F,Ee),O[ge+ce+0]=a.x,O[ge+ce+1]=a.y,O[ge+ce+2]=a.z,O[ge+ce+3]=0;if(E===!0)a.fromBufferAttribute(ne,Ee),O[ge+ce+4]=a.x,O[ge+ce+5]=a.y,O[ge+ce+6]=a.z,O[ge+ce+7]=0;if(b===!0)a.fromBufferAttribute(se,Ee),O[ge+ce+8]=a.x,O[ge+ce+9]=a.y,O[ge+ce+10]=a.z,O[ge+ce+11]=se.itemSize===4?a.w:1}}m={count:f,texture:w,size:new Ce(D,U)},o.set(c,m),c.addEventListener("dispose",y)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)d.getUniforms().setValue(t,"morphTexture",h.morphTexture,s);else{let x=0;for(let b=0;b<u.length;b++)x+=u[b];let E=c.morphTargetsRelative?1:1-x;d.getUniforms().setValue(t,"morphTargetBaseInfluence",E),d.getUniforms().setValue(t,"morphTargetInfluences",u)}d.getUniforms().setValue(t,"morphTargetsTexture",m.texture,s),d.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}return{update:l}}function q0(t,i,s,o){let a=new WeakMap;function l(d){let u=o.render.frame,p=d.geometry,f=i.get(d,p);if(a.get(f)!==u)i.update(f),a.set(f,u);if(d.isInstancedMesh){if(d.hasEventListener("dispose",c)===!1)d.addEventListener("dispose",c);if(a.get(d)!==u){if(s.update(d.instanceMatrix,t.ARRAY_BUFFER),d.instanceColor!==null)s.update(d.instanceColor,t.ARRAY_BUFFER);a.set(d,u)}}if(d.isSkinnedMesh){let m=d.skeleton;if(a.get(m)!==u)m.update(),a.set(m,u)}return f}function h(){a=new WeakMap}function c(d){let u=d.target;if(u.removeEventListener("dispose",c),s.remove(u.instanceMatrix),u.instanceColor!==null)s.remove(u.instanceColor)}return{update:l,dispose:h}}class kl extends tn{constructor(t,i,s,o,a,l,h,c,d,u=1026){if(u!==1026&&u!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&u===1026)s=1014;if(s===void 0&&u===1027)s=1020;super(null,o,a,l,h,c,u,s,d);this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);if(this.compareFunction!==null)i.compareFunction=this.compareFunction;return i}}var wu=new tn,yh=new kl(1,1),Au=new Ol,Ru=new Mu,Cu=new zl,_h=[],xh=[],Mh=new Float32Array(16),bh=new Float32Array(9),vh=new Float32Array(4);function Vs(t,i,s){let o=t[0];if(o<=0||o>0)return t;let a=i*s,l=_h[a];if(l===void 0)l=new Float32Array(a),_h[a]=l;if(i!==0){o.toArray(l,0);for(let h=1,c=0;h!==i;++h)c+=s,t[h].toArray(l,c)}return l}function cn(t,i){if(t.length!==i.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==i[s])return!1;return!0}function hn(t,i){for(let s=0,o=i.length;s<o;s++)t[s]=i[s]}function ia(t,i){let s=xh[i];if(s===void 0)s=new Int32Array(i),xh[i]=s;for(let o=0;o!==i;++o)s[o]=t.allocateTextureUnit();return s}function K0(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1f(this.addr,i),s[0]=i}function $0(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2f(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(cn(s,i))return;t.uniform2fv(this.addr,i),hn(s,i)}}function J0(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3f(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else if(i.r!==void 0){if(s[0]!==i.r||s[1]!==i.g||s[2]!==i.b)t.uniform3f(this.addr,i.r,i.g,i.b),s[0]=i.r,s[1]=i.g,s[2]=i.b}else{if(cn(s,i))return;t.uniform3fv(this.addr,i),hn(s,i)}}function Z0(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4f(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(cn(s,i))return;t.uniform4fv(this.addr,i),hn(s,i)}}function j0(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(cn(s,i))return;t.uniformMatrix2fv(this.addr,!1,i),hn(s,i)}else{if(cn(s,o))return;vh.set(o),t.uniformMatrix2fv(this.addr,!1,vh),hn(s,o)}}function Q0(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(cn(s,i))return;t.uniformMatrix3fv(this.addr,!1,i),hn(s,i)}else{if(cn(s,o))return;bh.set(o),t.uniformMatrix3fv(this.addr,!1,bh),hn(s,o)}}function eg(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(cn(s,i))return;t.uniformMatrix4fv(this.addr,!1,i),hn(s,i)}else{if(cn(s,o))return;Mh.set(o),t.uniformMatrix4fv(this.addr,!1,Mh),hn(s,o)}}function tg(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1i(this.addr,i),s[0]=i}function ng(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2i(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(cn(s,i))return;t.uniform2iv(this.addr,i),hn(s,i)}}function ig(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3i(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(cn(s,i))return;t.uniform3iv(this.addr,i),hn(s,i)}}function sg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4i(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(cn(s,i))return;t.uniform4iv(this.addr,i),hn(s,i)}}function rg(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1ui(this.addr,i),s[0]=i}function og(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2ui(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(cn(s,i))return;t.uniform2uiv(this.addr,i),hn(s,i)}}function ag(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3ui(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(cn(s,i))return;t.uniform3uiv(this.addr,i),hn(s,i)}}function lg(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4ui(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(cn(s,i))return;t.uniform4uiv(this.addr,i),hn(s,i)}}function cg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)yh.compareFunction=515,l=yh;else l=wu;s.setTexture2D(i||l,a)}function hg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(i||Ru,a)}function ug(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(i||Cu,a)}function dg(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(i||Au,a)}function fg(t){switch(t){case 5126:return K0;case 35664:return $0;case 35665:return J0;case 35666:return Z0;case 35674:return j0;case 35675:return Q0;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return og;case 36295:return ag;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}function pg(t,i){t.uniform1fv(this.addr,i)}function mg(t,i){let s=Vs(i,this.size,2);t.uniform2fv(this.addr,s)}function gg(t,i){let s=Vs(i,this.size,3);t.uniform3fv(this.addr,s)}function yg(t,i){let s=Vs(i,this.size,4);t.uniform4fv(this.addr,s)}function _g(t,i){let s=Vs(i,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function xg(t,i){let s=Vs(i,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function Mg(t,i){let s=Vs(i,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function bg(t,i){t.uniform1iv(this.addr,i)}function vg(t,i){t.uniform2iv(this.addr,i)}function Eg(t,i){t.uniform3iv(this.addr,i)}function Sg(t,i){t.uniform4iv(this.addr,i)}function Tg(t,i){t.uniform1uiv(this.addr,i)}function wg(t,i){t.uniform2uiv(this.addr,i)}function Ag(t,i){t.uniform3uiv(this.addr,i)}function Rg(t,i){t.uniform4uiv(this.addr,i)}function Cg(t,i,s){let o=this.cache,a=i.length,l=ia(s,a);if(!cn(o,l))t.uniform1iv(this.addr,l),hn(o,l);for(let h=0;h!==a;++h)s.setTexture2D(i[h]||wu,l[h])}function Pg(t,i,s){let o=this.cache,a=i.length,l=ia(s,a);if(!cn(o,l))t.uniform1iv(this.addr,l),hn(o,l);for(let h=0;h!==a;++h)s.setTexture3D(i[h]||Ru,l[h])}function Ig(t,i,s){let o=this.cache,a=i.length,l=ia(s,a);if(!cn(o,l))t.uniform1iv(this.addr,l),hn(o,l);for(let h=0;h!==a;++h)s.setTextureCube(i[h]||Cu,l[h])}function Lg(t,i,s){let o=this.cache,a=i.length,l=ia(s,a);if(!cn(o,l))t.uniform1iv(this.addr,l),hn(o,l);for(let h=0;h!==a;++h)s.setTexture2DArray(i[h]||Au,l[h])}function Fg(t){switch(t){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return yg;case 35674:return _g;case 35675:return xg;case 35676:return Mg;case 5124:case 35670:return bg;case 35667:case 35671:return vg;case 35668:case 35672:return Eg;case 35669:case 35673:return Sg;case 5125:return Tg;case 36294:return wg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}class Pu{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=fg(i.type)}}class Iu{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Fg(i.type)}}class Lu{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let h=o[a];h.setValue(t,i[h.id],s)}}}var gl=/(\w+)(\])?(\[|\.)?/g;function Eh(t,i){t.seq.push(i),t.map[i.id]=i}function Dg(t,i,s){let o=t.name,a=o.length;gl.lastIndex=0;while(!0){let l=gl.exec(o),h=gl.lastIndex,c=l[1],d=l[2]==="]",u=l[3];if(d)c=c|0;if(u===void 0||u==="["&&h+2===a){Eh(s,u===void 0?new Pu(c,t,i):new Iu(c,t,i));break}else{let f=s.map[c];if(f===void 0)f=new Lu(c),Eh(s,f);s=f}}}class Ir{constructor(t,i){this.seq=[],this.map={};let s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(i,o),l=t.getUniformLocation(i,a.name);Dg(a,l,this)}}setValue(t,i,s,o){let a=this.map[i];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,i,s){let o=i[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,i,s,o){for(let a=0,l=i.length;a!==l;++a){let h=i[a],c=s[h.id];if(c.needsUpdate!==!1)h.setValue(t,c.value,o)}}static seqWithValue(t,i){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in i)s.push(l)}return s}}function Sh(t,i,s){let o=t.createShader(i);return t.shaderSource(o,s),t.compileShader(o),o}var Og=37297,Ng=0;function Ug(t,i){let s=t.split(`
`),o=[],a=Math.max(i-6,0),l=Math.min(i+6,s.length);for(let h=a;h<l;h++){let c=h+1;o.push(`${c===i?">":" "} ${c}: ${s[h]}`)}return o.join(`
`)}var Th=new wt;function Hg(t){Pt._getMatrix(Th,Pt.workingColorSpace,t);let i=`mat3( ${Th.elements.map((s)=>s.toFixed(4))} )`;switch(Pt.getTransfer(t)){case"linear":return[i,"LinearTransferOETF"];case"srgb":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[i,"LinearTransferOETF"]}}function wh(t,i,s){let o=t.getShaderParameter(i,t.COMPILE_STATUS),a=t.getShaderInfoLog(i).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let h=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+Ug(t.getShaderSource(i),h)}else return a}function Bg(t,i){let s=Hg(i);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function zg(t,i){let s;switch(i){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var Do=new B;function Gg(){Pt.getLuminanceCoefficients(Do);let t=Do.x.toFixed(4),i=Do.y.toFixed(4),s=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${i}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function kg(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Wg(t){let i=[];for(let s in t){let o=t[s];if(o===!1)continue;i.push("#define "+s+" "+o)}return i.join(`
`)}function Vg(t,i){let s={},o=t.getProgramParameter(i,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(i,a),h=l.name,c=1;if(l.type===t.FLOAT_MAT2)c=2;if(l.type===t.FLOAT_MAT3)c=3;if(l.type===t.FLOAT_MAT4)c=4;s[h]={type:l.type,location:t.getAttribLocation(i,h),locationSize:c}}return s}function Rr(t){return t!==""}function Ah(t,i){let s=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function Rh(t,i){return t.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}var Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(t){return t.replace(Xg,qg)}var Yg=new Map;function qg(t,i){let s=At[i];if(s===void 0){let o=Yg.get(i);if(o!==void 0)s=At[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',i,o);else throw Error("Can not resolve #include <"+i+">")}return wl(s)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(t){return t.replace(Kg,$g)}function $g(t,i,s,o){let a="";for(let l=parseInt(i);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Ph(t){let i=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return i}function Jg(t){let i="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)i="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)i="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)i="SHADOWMAP_TYPE_VSM";return i}function Zg(t){let i="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:i="ENVMAP_TYPE_CUBE";break;case 306:i="ENVMAP_TYPE_CUBE_UV";break}return i}function jg(t){let i="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:i="ENVMAP_MODE_REFRACTION";break}return i}function Qg(t){let i="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:i="ENVMAP_BLENDING_MULTIPLY";break;case 1:i="ENVMAP_BLENDING_MIX";break;case 2:i="ENVMAP_BLENDING_ADD";break}return i}function ey(t){let i=t.envMapCubeUVHeight;if(i===null)return null;let s=Math.log2(i)-2,o=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function ty(t,i,s,o){let a=t.getContext(),{defines:l,vertexShader:h,fragmentShader:c}=s,d=Jg(s),u=Zg(s),p=jg(s),f=Qg(s),m=ey(s),x=kg(s),E=Wg(l),b=a.createProgram(),M,_,R=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E].filter(Rr).join(`
`),M.length>0)M+=`
`;if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E].filter(Rr).join(`
`),_.length>0)_+=`
`}else M=[Ph(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+p:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+d:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),_=[Ph(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,E,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+u:"",s.envMap?"#define "+p:"",s.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+d:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?At.tonemapping_pars_fragment:"",s.toneMapping!==0?zg("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,Bg("linearToOutputTexel",s.outputColorSpace),Gg(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(Rr).join(`
`);if(h=wl(h),h=Ah(h,s),h=Rh(h,s),c=wl(c),c=Ah(c,s),c=Rh(c,s),h=Ch(h),c=Ch(c),s.isRawShaderMaterial!==!0)R=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_;let S=R+M+h,D=R+_+c,U=Sh(a,a.VERTEX_SHADER,S),O=Sh(a,a.FRAGMENT_SHADER,D);if(a.attachShader(b,U),a.attachShader(b,O),s.index0AttributeName!==void 0)a.bindAttribLocation(b,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(b,0,"position");a.linkProgram(b);function w(F){if(t.debug.checkShaderErrors){let ne=a.getProgramInfoLog(b).trim(),se=a.getShaderInfoLog(U).trim(),ge=a.getShaderInfoLog(O).trim(),Ee=!0,ce=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(Ee=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,b,U,O);else{let Ae=wh(a,U,"vertex"),le=wh(a,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ne+`
`+Ae+`
`+le)}else if(ne!=="")console.warn("THREE.WebGLProgram: Program Info Log:",ne);else if(se===""||ge==="")ce=!1;if(ce)F.diagnostics={runnable:Ee,programLog:ne,vertexShader:{log:se,prefix:M},fragmentShader:{log:ge,prefix:_}}}a.deleteShader(U),a.deleteShader(O),Z=new Ir(a,b),y=Vg(a,b)}let Z;this.getUniforms=function(){if(Z===void 0)w(this);return Z};let y;this.getAttributes=function(){if(y===void 0)w(this);return y};let C=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=a.getProgramParameter(b,Og);return C},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=Ng++,this.cacheKey=i,this.usedTimes=1,this.program=b,this.vertexShader=U,this.fragmentShader=O,this}var ny=0;class Fu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:i,fragmentShader:s}=t,o=this._getShaderStage(i),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let i=this.materialCache.get(t);for(let s of i)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,s=i.get(t);if(s===void 0)s=new Set,i.set(t,s);return s}_getShaderStage(t){let i=this.shaderCache,s=i.get(t);if(s===void 0)s=new Du(t),i.set(t,s);return s}}class Du{constructor(t){this.id=ny++,this.code=t,this.usedTimes=0}}function iy(t,i,s,o,a,l,h){let c=new Nl,d=new Fu,u=new Set,p=[],{logarithmicDepthBuffer:f,vertexTextures:m,precision:x}=a,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){if(u.add(y),y===0)return"uv";return`uv${y}`}function M(y,C,F,ne,se){let ge=ne.fog,Ee=se.geometry,ce=y.isMeshStandardMaterial?ne.environment:null,Ae=(y.isMeshStandardMaterial?s:i).get(y.envMap||ce),le=!!Ae&&Ae.mapping===306?Ae.image.height:null,Ke=E[y.type];if(y.precision!==null){if(x=a.getMaxPrecision(y.precision),x!==y.precision)console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",x,"instead.")}let Re=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,lt=Re!==void 0?Re.length:0,xt=0;if(Ee.morphAttributes.position!==void 0)xt=1;if(Ee.morphAttributes.normal!==void 0)xt=2;if(Ee.morphAttributes.color!==void 0)xt=3;let ve,be,it,st;if(Ke){let Ot=ui[Ke];ve=Ot.vertexShader,be=Ot.fragmentShader}else ve=y.vertexShader,be=y.fragmentShader,d.update(y),it=d.getVertexShaderID(y),st=d.getFragmentShaderID(y);let Xe=t.getRenderTarget(),k=t.state.buffers.depth.getReversed(),de=se.isInstancedMesh===!0,Te=se.isBatchedMesh===!0,z=!!y.map,re=!!y.matcap,P=!!Ae,xe=!!y.aoMap,oe=!!y.lightMap,Pe=!!y.bumpMap,ye=!!y.normalMap,rt=!!y.displacementMap,We=!!y.emissiveMap,Le=!!y.metalnessMap,N=!!y.roughnessMap,A=y.anisotropy>0,ee=y.clearcoat>0,pe=y.dispersion>0,Me=y.iridescence>0,ue=y.sheen>0,Ye=y.transmission>0,Ge=A&&!!y.anisotropyMap,Je=ee&&!!y.clearcoatMap,_t=ee&&!!y.clearcoatNormalMap,Ne=ee&&!!y.clearcoatRoughnessMap,nt=Me&&!!y.iridescenceMap,ot=Me&&!!y.iridescenceThicknessMap,ze=ue&&!!y.sheenColorMap,Ue=ue&&!!y.sheenRoughnessMap,pt=!!y.specularMap,dt=!!y.specularColorMap,vt=!!y.specularIntensityMap,Y=Ye&&!!y.transmissionMap,Oe=Ye&&!!y.thicknessMap,Se=!!y.gradientMap,we=!!y.alphaMap,Qe=y.alphaTest>0,et=!!y.alphaHash,St=!!y.extensions,Jt=0;if(y.toneMapped){if(Xe===null||Xe.isXRRenderTarget===!0)Jt=t.toneMapping}let rn={shaderID:Ke,shaderType:y.type,shaderName:y.name,vertexShader:ve,fragmentShader:be,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:st,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:x,batching:Te,batchingColor:Te&&se._colorsTexture!==null,instancing:de,instancingColor:de&&se.instanceColor!==null,instancingMorph:de&&se.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Xe===null?t.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:"srgb-linear",alphaToCoverage:!!y.alphaToCoverage,map:z,matcap:re,envMap:P,envMapMode:P&&Ae.mapping,envMapCubeUVHeight:le,aoMap:xe,lightMap:oe,bumpMap:Pe,normalMap:ye,displacementMap:m&&rt,emissiveMap:We,normalMapObjectSpace:ye&&y.normalMapType===1,normalMapTangentSpace:ye&&y.normalMapType===0,metalnessMap:Le,roughnessMap:N,anisotropy:A,anisotropyMap:Ge,clearcoat:ee,clearcoatMap:Je,clearcoatNormalMap:_t,clearcoatRoughnessMap:Ne,dispersion:pe,iridescence:Me,iridescenceMap:nt,iridescenceThicknessMap:ot,sheen:ue,sheenColorMap:ze,sheenRoughnessMap:Ue,specularMap:pt,specularColorMap:dt,specularIntensityMap:vt,transmission:Ye,transmissionMap:Y,thicknessMap:Oe,gradientMap:Se,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:Qe,alphaHash:et,combine:y.combine,mapUv:z&&b(y.map.channel),aoMapUv:xe&&b(y.aoMap.channel),lightMapUv:oe&&b(y.lightMap.channel),bumpMapUv:Pe&&b(y.bumpMap.channel),normalMapUv:ye&&b(y.normalMap.channel),displacementMapUv:rt&&b(y.displacementMap.channel),emissiveMapUv:We&&b(y.emissiveMap.channel),metalnessMapUv:Le&&b(y.metalnessMap.channel),roughnessMapUv:N&&b(y.roughnessMap.channel),anisotropyMapUv:Ge&&b(y.anisotropyMap.channel),clearcoatMapUv:Je&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:_t&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&b(y.sheenRoughnessMap.channel),specularMapUv:pt&&b(y.specularMap.channel),specularColorMapUv:dt&&b(y.specularColorMap.channel),specularIntensityMapUv:vt&&b(y.specularIntensityMap.channel),transmissionMapUv:Y&&b(y.transmissionMap.channel),thicknessMapUv:Oe&&b(y.thicknessMap.channel),alphaMapUv:we&&b(y.alphaMap.channel),vertexTangents:!!Ee.attributes.tangent&&(ye||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!Ee.attributes.uv&&(z||we),fog:!!ge,useFog:y.fog===!0,fogExp2:!!ge&&ge.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:k,skinning:se.isSkinnedMesh===!0,morphTargets:Ee.morphAttributes.position!==void 0,morphNormals:Ee.morphAttributes.normal!==void 0,morphColors:Ee.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:xt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:Jt,decodeVideoTexture:z&&y.map.isVideoTexture===!0&&Pt.getTransfer(y.map.colorSpace)==="srgb",decodeVideoTextureEmissive:We&&y.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(y.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:St&&y.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&y.extensions.multiDraw===!0||Te)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return rn.vertexUv1s=u.has(1),rn.vertexUv2s=u.has(2),rn.vertexUv3s=u.has(3),u.clear(),rn}function _(y){let C=[];if(y.shaderID)C.push(y.shaderID);else C.push(y.customVertexShaderID),C.push(y.customFragmentShaderID);if(y.defines!==void 0)for(let F in y.defines)C.push(F),C.push(y.defines[F]);if(y.isRawShaderMaterial===!1)R(C,y),S(C,y),C.push(t.outputColorSpace);return C.push(y.customProgramCacheKey),C.join()}function R(y,C){y.push(C.precision),y.push(C.outputColorSpace),y.push(C.envMapMode),y.push(C.envMapCubeUVHeight),y.push(C.mapUv),y.push(C.alphaMapUv),y.push(C.lightMapUv),y.push(C.aoMapUv),y.push(C.bumpMapUv),y.push(C.normalMapUv),y.push(C.displacementMapUv),y.push(C.emissiveMapUv),y.push(C.metalnessMapUv),y.push(C.roughnessMapUv),y.push(C.anisotropyMapUv),y.push(C.clearcoatMapUv),y.push(C.clearcoatNormalMapUv),y.push(C.clearcoatRoughnessMapUv),y.push(C.iridescenceMapUv),y.push(C.iridescenceThicknessMapUv),y.push(C.sheenColorMapUv),y.push(C.sheenRoughnessMapUv),y.push(C.specularMapUv),y.push(C.specularColorMapUv),y.push(C.specularIntensityMapUv),y.push(C.transmissionMapUv),y.push(C.thicknessMapUv),y.push(C.combine),y.push(C.fogExp2),y.push(C.sizeAttenuation),y.push(C.morphTargetsCount),y.push(C.morphAttributeCount),y.push(C.numDirLights),y.push(C.numPointLights),y.push(C.numSpotLights),y.push(C.numSpotLightMaps),y.push(C.numHemiLights),y.push(C.numRectAreaLights),y.push(C.numDirLightShadows),y.push(C.numPointLightShadows),y.push(C.numSpotLightShadows),y.push(C.numSpotLightShadowsWithMaps),y.push(C.numLightProbes),y.push(C.shadowMapType),y.push(C.toneMapping),y.push(C.numClippingPlanes),y.push(C.numClipIntersection),y.push(C.depthPacking)}function S(y,C){if(c.disableAll(),C.supportsVertexTextures)c.enable(0);if(C.instancing)c.enable(1);if(C.instancingColor)c.enable(2);if(C.instancingMorph)c.enable(3);if(C.matcap)c.enable(4);if(C.envMap)c.enable(5);if(C.normalMapObjectSpace)c.enable(6);if(C.normalMapTangentSpace)c.enable(7);if(C.clearcoat)c.enable(8);if(C.iridescence)c.enable(9);if(C.alphaTest)c.enable(10);if(C.vertexColors)c.enable(11);if(C.vertexAlphas)c.enable(12);if(C.vertexUv1s)c.enable(13);if(C.vertexUv2s)c.enable(14);if(C.vertexUv3s)c.enable(15);if(C.vertexTangents)c.enable(16);if(C.anisotropy)c.enable(17);if(C.alphaHash)c.enable(18);if(C.batching)c.enable(19);if(C.dispersion)c.enable(20);if(C.batchingColor)c.enable(21);if(y.push(c.mask),c.disableAll(),C.fog)c.enable(0);if(C.useFog)c.enable(1);if(C.flatShading)c.enable(2);if(C.logarithmicDepthBuffer)c.enable(3);if(C.reverseDepthBuffer)c.enable(4);if(C.skinning)c.enable(5);if(C.morphTargets)c.enable(6);if(C.morphNormals)c.enable(7);if(C.morphColors)c.enable(8);if(C.premultipliedAlpha)c.enable(9);if(C.shadowMapEnabled)c.enable(10);if(C.doubleSided)c.enable(11);if(C.flipSided)c.enable(12);if(C.useDepthPacking)c.enable(13);if(C.dithering)c.enable(14);if(C.transmission)c.enable(15);if(C.sheen)c.enable(16);if(C.opaque)c.enable(17);if(C.pointsUvs)c.enable(18);if(C.decodeVideoTexture)c.enable(19);if(C.decodeVideoTextureEmissive)c.enable(20);if(C.alphaToCoverage)c.enable(21);y.push(c.mask)}function D(y){let C=E[y.type],F;if(C){let ne=ui[C];F=qf.clone(ne.uniforms)}else F=y.uniforms;return F}function U(y,C){let F;for(let ne=0,se=p.length;ne<se;ne++){let ge=p[ne];if(ge.cacheKey===C){F=ge,++F.usedTimes;break}}if(F===void 0)F=new ty(t,C,y,l),p.push(F);return F}function O(y){if(--y.usedTimes===0){let C=p.indexOf(y);p[C]=p[p.length-1],p.pop(),y.destroy()}}function w(y){d.remove(y)}function Z(){d.dispose()}return{getParameters:M,getProgramCacheKey:_,getUniforms:D,acquireProgram:U,releaseProgram:O,releaseShaderCache:w,programs:p,dispose:Z}}function sy(){let t=new WeakMap;function i(h){return t.has(h)}function s(h){let c=t.get(h);if(c===void 0)c={},t.set(h,c);return c}function o(h){t.delete(h)}function a(h,c,d){t.get(h)[c]=d}function l(){t=new WeakMap}return{has:i,get:s,remove:o,update:a,dispose:l}}function ry(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.material.id!==i.material.id)return t.material.id-i.material.id;else if(t.z!==i.z)return t.z-i.z;else return t.id-i.id}function Ih(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.z!==i.z)return i.z-t.z;else return t.id-i.id}function Lh(){let t=[],i=0,s=[],o=[],a=[];function l(){i=0,s.length=0,o.length=0,a.length=0}function h(f,m,x,E,b,M){let _=t[i];if(_===void 0)_={id:f.id,object:f,geometry:m,material:x,groupOrder:E,renderOrder:f.renderOrder,z:b,group:M},t[i]=_;else _.id=f.id,_.object=f,_.geometry=m,_.material=x,_.groupOrder=E,_.renderOrder=f.renderOrder,_.z=b,_.group=M;return i++,_}function c(f,m,x,E,b,M){let _=h(f,m,x,E,b,M);if(x.transmission>0)o.push(_);else if(x.transparent===!0)a.push(_);else s.push(_)}function d(f,m,x,E,b,M){let _=h(f,m,x,E,b,M);if(x.transmission>0)o.unshift(_);else if(x.transparent===!0)a.unshift(_);else s.unshift(_)}function u(f,m){if(s.length>1)s.sort(f||ry);if(o.length>1)o.sort(m||Ih);if(a.length>1)a.sort(m||Ih)}function p(){for(let f=i,m=t.length;f<m;f++){let x=t[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:c,unshift:d,finish:p,sort:u}}function oy(){let t=new WeakMap;function i(o,a){let l=t.get(o),h;if(l===void 0)h=new Lh,t.set(o,[h]);else if(a>=l.length)h=new Lh,l.push(h);else h=l[a];return h}function s(){t=new WeakMap}return{get:i,dispose:s}}function ay(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={direction:new B,color:new De};break;case"SpotLight":s={position:new B,direction:new B,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new B,color:new De,distance:0,decay:0};break;case"HemisphereLight":s={direction:new B,skyColor:new De,groundColor:new De};break;case"RectAreaLight":s={color:new De,position:new B,halfWidth:new B,halfHeight:new B};break}return t[i.id]=s,s}}}function ly(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1000};break}return t[i.id]=s,s}}}var cy=0;function hy(t,i){return(i.castShadow?2:0)-(t.castShadow?2:0)+(i.map?1:0)-(t.map?1:0)}function uy(t){let i=new ay,s=ly(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)o.probe.push(new B);let a=new B,l=new bt,h=new bt;function c(u){let p=0,f=0,m=0;for(let y=0;y<9;y++)o.probe[y].set(0,0,0);let x=0,E=0,b=0,M=0,_=0,R=0,S=0,D=0,U=0,O=0,w=0;u.sort(hy);for(let y=0,C=u.length;y<C;y++){let F=u[y],{color:ne,intensity:se,distance:ge}=F,Ee=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=ne.r*se,f+=ne.g*se,m+=ne.b*se;else if(F.isLightProbe){for(let ce=0;ce<9;ce++)o.probe[ce].addScaledVector(F.sh.coefficients[ce],se);w++}else if(F.isDirectionalLight){let ce=i.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Ae=F.shadow,le=s.get(F);le.shadowIntensity=Ae.intensity,le.shadowBias=Ae.bias,le.shadowNormalBias=Ae.normalBias,le.shadowRadius=Ae.radius,le.shadowMapSize=Ae.mapSize,o.directionalShadow[x]=le,o.directionalShadowMap[x]=Ee,o.directionalShadowMatrix[x]=F.shadow.matrix,R++}o.directional[x]=ce,x++}else if(F.isSpotLight){let ce=i.get(F);ce.position.setFromMatrixPosition(F.matrixWorld),ce.color.copy(ne).multiplyScalar(se),ce.distance=ge,ce.coneCos=Math.cos(F.angle),ce.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ce.decay=F.decay,o.spot[b]=ce;let Ae=F.shadow;if(F.map){if(o.spotLightMap[U]=F.map,U++,Ae.updateMatrices(F),F.castShadow)O++}if(o.spotLightMatrix[b]=Ae.matrix,F.castShadow){let le=s.get(F);le.shadowIntensity=Ae.intensity,le.shadowBias=Ae.bias,le.shadowNormalBias=Ae.normalBias,le.shadowRadius=Ae.radius,le.shadowMapSize=Ae.mapSize,o.spotShadow[b]=le,o.spotShadowMap[b]=Ee,D++}b++}else if(F.isRectAreaLight){let ce=i.get(F);ce.color.copy(ne).multiplyScalar(se),ce.halfWidth.set(F.width*0.5,0,0),ce.halfHeight.set(0,F.height*0.5,0),o.rectArea[M]=ce,M++}else if(F.isPointLight){let ce=i.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),ce.distance=F.distance,ce.decay=F.decay,F.castShadow){let Ae=F.shadow,le=s.get(F);le.shadowIntensity=Ae.intensity,le.shadowBias=Ae.bias,le.shadowNormalBias=Ae.normalBias,le.shadowRadius=Ae.radius,le.shadowMapSize=Ae.mapSize,le.shadowCameraNear=Ae.camera.near,le.shadowCameraFar=Ae.camera.far,o.pointShadow[E]=le,o.pointShadowMap[E]=Ee,o.pointShadowMatrix[E]=F.shadow.matrix,S++}o.point[E]=ce,E++}else if(F.isHemisphereLight){let ce=i.get(F);ce.skyColor.copy(F.color).multiplyScalar(se),ce.groundColor.copy(F.groundColor).multiplyScalar(se),o.hemi[_]=ce,_++}}if(M>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=tt.LTC_FLOAT_1,o.rectAreaLTC2=tt.LTC_FLOAT_2;else o.rectAreaLTC1=tt.LTC_HALF_1,o.rectAreaLTC2=tt.LTC_HALF_2;o.ambient[0]=p,o.ambient[1]=f,o.ambient[2]=m;let Z=o.hash;if(Z.directionalLength!==x||Z.pointLength!==E||Z.spotLength!==b||Z.rectAreaLength!==M||Z.hemiLength!==_||Z.numDirectionalShadows!==R||Z.numPointShadows!==S||Z.numSpotShadows!==D||Z.numSpotMaps!==U||Z.numLightProbes!==w)o.directional.length=x,o.spot.length=b,o.rectArea.length=M,o.point.length=E,o.hemi.length=_,o.directionalShadow.length=R,o.directionalShadowMap.length=R,o.pointShadow.length=S,o.pointShadowMap.length=S,o.spotShadow.length=D,o.spotShadowMap.length=D,o.directionalShadowMatrix.length=R,o.pointShadowMatrix.length=S,o.spotLightMatrix.length=D+U-O,o.spotLightMap.length=U,o.numSpotLightShadowsWithMaps=O,o.numLightProbes=w,Z.directionalLength=x,Z.pointLength=E,Z.spotLength=b,Z.rectAreaLength=M,Z.hemiLength=_,Z.numDirectionalShadows=R,Z.numPointShadows=S,Z.numSpotShadows=D,Z.numSpotMaps=U,Z.numLightProbes=w,o.version=cy++}function d(u,p){let f=0,m=0,x=0,E=0,b=0,M=p.matrixWorldInverse;for(let _=0,R=u.length;_<R;_++){let S=u[_];if(S.isDirectionalLight){let D=o.directional[f];D.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(M),f++}else if(S.isSpotLight){let D=o.spot[x];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(M),x++}else if(S.isRectAreaLight){let D=o.rectArea[E];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(M),h.identity(),l.copy(S.matrixWorld),l.premultiply(M),h.extractRotation(l),D.halfWidth.set(S.width*0.5,0,0),D.halfHeight.set(0,S.height*0.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(S.isPointLight){let D=o.point[m];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(M),m++}else if(S.isHemisphereLight){let D=o.hemi[b];D.direction.setFromMatrixPosition(S.matrixWorld),D.direction.transformDirection(M),b++}}}return{setup:c,setupView:d,state:o}}function Fh(t){let i=new uy(t),s=[],o=[];function a(p){u.camera=p,s.length=0,o.length=0}function l(p){s.push(p)}function h(p){o.push(p)}function c(){i.setup(s)}function d(p){i.setupView(s,p)}let u={lightsArray:s,shadowsArray:o,camera:null,lights:i,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:c,setupLightsView:d,pushLight:l,pushShadow:h}}function dy(t){let i=new WeakMap;function s(a,l=0){let h=i.get(a),c;if(h===void 0)c=new Fh(t),i.set(a,[c]);else if(l>=h.length)c=new Fh(t),h.push(c);else c=h[l];return c}function o(){i=new WeakMap}return{get:s,dispose:o}}class Ou extends Bn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nu extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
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
}`;function my(t,i,s){let o=new na,a=new Ce,l=new Ce,h=new Gt,c=new Ou({depthPacking:3201}),d=new Nu,u={},p=s.maxTextureSize,f={[0]:1,[1]:0,[2]:2},m=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:fy,fragmentShader:py}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let E=new qt;E.setAttribute("position",new Kt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let b=new ie(E,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(O,w,Z){if(M.enabled===!1)return;if(M.autoUpdate===!1&&M.needsUpdate===!1)return;if(O.length===0)return;let y=t.getRenderTarget(),C=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),ne=t.state;ne.setBlending(0),ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let se=_!==3&&this.type===3,ge=_===3&&this.type!==3;for(let Ee=0,ce=O.length;Ee<ce;Ee++){let Ae=O[Ee],le=Ae.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",Ae,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;a.copy(le.mapSize);let Ke=le.getFrameExtents();if(a.multiply(Ke),l.copy(le.mapSize),a.x>p||a.y>p){if(a.x>p)l.x=Math.floor(p/Ke.x),a.x=l.x*Ke.x,le.mapSize.x=l.x;if(a.y>p)l.y=Math.floor(p/Ke.y),a.y=l.y*Ke.y,le.mapSize.y=l.y}if(le.map===null||se===!0||ge===!0){let lt=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(le.map!==null)le.map.dispose();le.map=new Hi(a.x,a.y,lt),le.map.texture.name=Ae.name+".shadowMap",le.camera.updateProjectionMatrix()}t.setRenderTarget(le.map),t.clear();let Re=le.getViewportCount();for(let lt=0;lt<Re;lt++){let xt=le.getViewport(lt);h.set(l.x*xt.x,l.y*xt.y,l.x*xt.z,l.y*xt.w),ne.viewport(h),le.updateMatrices(Ae,lt),o=le.getFrustum(),D(w,Z,le.camera,Ae,this.type)}if(le.isPointLightShadow!==!0&&this.type===3)R(le,Z);le.needsUpdate=!1}_=this.type,M.needsUpdate=!1,t.setRenderTarget(y,C,F)};function R(O,w){let Z=i.update(b);if(m.defines.VSM_SAMPLES!==O.blurSamples)m.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0;if(O.mapPass===null)O.mapPass=new Hi(a.x,a.y);m.uniforms.shadow_pass.value=O.map.texture,m.uniforms.resolution.value=O.mapSize,m.uniforms.radius.value=O.radius,t.setRenderTarget(O.mapPass),t.clear(),t.renderBufferDirect(w,null,Z,m,b,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,t.setRenderTarget(O.map),t.clear(),t.renderBufferDirect(w,null,Z,x,b,null)}function S(O,w,Z,y){let C=null,F=Z.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(F!==void 0)C=F;else if(C=Z.isPointLight===!0?d:c,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let ne=C.uuid,se=w.uuid,ge=u[ne];if(ge===void 0)ge={},u[ne]=ge;let Ee=ge[se];if(Ee===void 0)Ee=C.clone(),ge[se]=Ee,w.addEventListener("dispose",U);C=Ee}if(C.visible=w.visible,C.wireframe=w.wireframe,y===3)C.side=w.shadowSide!==null?w.shadowSide:w.side;else C.side=w.shadowSide!==null?w.shadowSide:f[w.side];if(C.alphaMap=w.alphaMap,C.alphaTest=w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,Z.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let ne=t.properties.get(C);ne.light=Z}return C}function D(O,w,Z,y,C){if(O.visible===!1)return;if(O.layers.test(w.layers)&&(O.isMesh||O.isLine||O.isPoints)){if((O.castShadow||O.receiveShadow&&C===3)&&(!O.frustumCulled||o.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,O.matrixWorld);let se=i.update(O),ge=O.material;if(Array.isArray(ge)){let Ee=se.groups;for(let ce=0,Ae=Ee.length;ce<Ae;ce++){let le=Ee[ce],Ke=ge[le.materialIndex];if(Ke&&Ke.visible){let Re=S(O,Ke,y,C);O.onBeforeShadow(t,O,w,Z,se,Re,le),t.renderBufferDirect(Z,null,se,Re,O,le),O.onAfterShadow(t,O,w,Z,se,Re,le)}}}else if(ge.visible){let Ee=S(O,ge,y,C);O.onBeforeShadow(t,O,w,Z,se,Ee,null),t.renderBufferDirect(Z,null,se,Ee,O,null),O.onAfterShadow(t,O,w,Z,se,Ee,null)}}}let ne=O.children;for(let se=0,ge=ne.length;se<ge;se++)D(ne[se],w,Z,y,C)}function U(O){O.target.removeEventListener("dispose",U);for(let Z in u){let y=u[Z],C=O.target.uuid;if(C in y)y[C].dispose(),delete y[C]}}}var gy={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function yy(t,i){function s(){let Y=!1,Oe=new Gt,Se=null,we=new Gt(0,0,0,0);return{setMask:function(Qe){if(Se!==Qe&&!Y)t.colorMask(Qe,Qe,Qe,Qe),Se=Qe},setLocked:function(Qe){Y=Qe},setClear:function(Qe,et,St,Jt,rn){if(rn===!0)Qe*=Jt,et*=Jt,St*=Jt;if(Oe.set(Qe,et,St,Jt),we.equals(Oe)===!1)t.clearColor(Qe,et,St,Jt),we.copy(Oe)},reset:function(){Y=!1,Se=null,we.set(-1,0,0,0)}}}function o(){let Y=!1,Oe=!1,Se=null,we=null,Qe=null;return{setReversed:function(et){if(Oe!==et){let St=i.get("EXT_clip_control");if(Oe)St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT);else St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT);let Jt=Qe;Qe=null,this.setClear(Jt)}Oe=et},getReversed:function(){return Oe},setTest:function(et){if(et)Xe(t.DEPTH_TEST);else k(t.DEPTH_TEST)},setMask:function(et){if(Se!==et&&!Y)t.depthMask(et),Se=et},setFunc:function(et){if(Oe)et=gy[et];if(we!==et){switch(et){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}we=et}},setLocked:function(et){Y=et},setClear:function(et){if(Qe!==et){if(Oe)et=1-et;t.clearDepth(et),Qe=et}},reset:function(){Y=!1,Se=null,we=null,Qe=null,Oe=!1}}}function a(){let Y=!1,Oe=null,Se=null,we=null,Qe=null,et=null,St=null,Jt=null,rn=null;return{setTest:function(Ot){if(!Y)if(Ot)Xe(t.STENCIL_TEST);else k(t.STENCIL_TEST)},setMask:function(Ot){if(Oe!==Ot&&!Y)t.stencilMask(Ot),Oe=Ot},setFunc:function(Ot,Jn,Gn){if(Se!==Ot||we!==Jn||Qe!==Gn)t.stencilFunc(Ot,Jn,Gn),Se=Ot,we=Jn,Qe=Gn},setOp:function(Ot,Jn,Gn){if(et!==Ot||St!==Jn||Jt!==Gn)t.stencilOp(Ot,Jn,Gn),et=Ot,St=Jn,Jt=Gn},setLocked:function(Ot){Y=Ot},setClear:function(Ot){if(rn!==Ot)t.clearStencil(Ot),rn=Ot},reset:function(){Y=!1,Oe=null,Se=null,we=null,Qe=null,et=null,St=null,Jt=null,rn=null}}}let l=new s,h=new o,c=new a,d=new WeakMap,u=new WeakMap,p={},f={},m=new WeakMap,x=[],E=null,b=!1,M=null,_=null,R=null,S=null,D=null,U=null,O=null,w=new De(0,0,0),Z=0,y=!1,C=null,F=null,ne=null,se=null,ge=null,Ee=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ce=!1,Ae=0,le=t.getParameter(t.VERSION);if(le.indexOf("WebGL")!==-1)Ae=parseFloat(/^WebGL (\d)/.exec(le)[1]),ce=Ae>=1;else if(le.indexOf("OpenGL ES")!==-1)Ae=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),ce=Ae>=2;let Ke=null,Re={},lt=t.getParameter(t.SCISSOR_BOX),xt=t.getParameter(t.VIEWPORT),ve=new Gt().fromArray(lt),be=new Gt().fromArray(xt);function it(Y,Oe,Se,we){let Qe=new Uint8Array(4),et=t.createTexture();t.bindTexture(Y,et),t.texParameteri(Y,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(Y,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let St=0;St<Se;St++)if(Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY)t.texImage3D(Oe,0,t.RGBA,1,1,we,0,t.RGBA,t.UNSIGNED_BYTE,Qe);else t.texImage2D(Oe+St,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Qe);return et}let st={};st[t.TEXTURE_2D]=it(t.TEXTURE_2D,t.TEXTURE_2D,1),st[t.TEXTURE_CUBE_MAP]=it(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[t.TEXTURE_2D_ARRAY]=it(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),st[t.TEXTURE_3D]=it(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),h.setClear(1),c.setClear(0),Xe(t.DEPTH_TEST),h.setFunc(3),Pe(!1),ye(1),Xe(t.CULL_FACE),xe(0);function Xe(Y){if(p[Y]!==!0)t.enable(Y),p[Y]=!0}function k(Y){if(p[Y]!==!1)t.disable(Y),p[Y]=!1}function de(Y,Oe){if(f[Y]!==Oe){if(t.bindFramebuffer(Y,Oe),f[Y]=Oe,Y===t.DRAW_FRAMEBUFFER)f[t.FRAMEBUFFER]=Oe;if(Y===t.FRAMEBUFFER)f[t.DRAW_FRAMEBUFFER]=Oe;return!0}return!1}function Te(Y,Oe){let Se=x,we=!1;if(Y){if(Se=m.get(Oe),Se===void 0)Se=[],m.set(Oe,Se);let Qe=Y.textures;if(Se.length!==Qe.length||Se[0]!==t.COLOR_ATTACHMENT0){for(let et=0,St=Qe.length;et<St;et++)Se[et]=t.COLOR_ATTACHMENT0+et;Se.length=Qe.length,we=!0}}else if(Se[0]!==t.BACK)Se[0]=t.BACK,we=!0;if(we)t.drawBuffers(Se)}function z(Y){if(E!==Y)return t.useProgram(Y),E=Y,!0;return!1}let re={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};re[103]=t.MIN,re[104]=t.MAX;let P={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function xe(Y,Oe,Se,we,Qe,et,St,Jt,rn,Ot){if(Y===0){if(b===!0)k(t.BLEND),b=!1;return}if(b===!1)Xe(t.BLEND),b=!0;if(Y!==5){if(Y!==M||Ot!==y){if(_!==100||D!==100)t.blendEquation(t.FUNC_ADD),_=100,D=100;if(Ot)switch(Y){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}R=null,S=null,U=null,O=null,w.set(0,0,0),Z=0,M=Y,y=Ot}return}if(Qe=Qe||Oe,et=et||Se,St=St||we,Oe!==_||Qe!==D)t.blendEquationSeparate(re[Oe],re[Qe]),_=Oe,D=Qe;if(Se!==R||we!==S||et!==U||St!==O)t.blendFuncSeparate(P[Se],P[we],P[et],P[St]),R=Se,S=we,U=et,O=St;if(Jt.equals(w)===!1||rn!==Z)t.blendColor(Jt.r,Jt.g,Jt.b,rn),w.copy(Jt),Z=rn;M=Y,y=!1}function oe(Y,Oe){Y.side===2?k(t.CULL_FACE):Xe(t.CULL_FACE);let Se=Y.side===1;if(Oe)Se=!Se;Pe(Se),Y.blending===1&&Y.transparent===!1?xe(0):xe(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),l.setMask(Y.colorWrite);let we=Y.stencilWrite;if(c.setTest(we),we)c.setMask(Y.stencilWriteMask),c.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),c.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass);We(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Xe(t.SAMPLE_ALPHA_TO_COVERAGE):k(t.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(Y){if(C!==Y){if(Y)t.frontFace(t.CW);else t.frontFace(t.CCW);C=Y}}function ye(Y){if(Y!==0){if(Xe(t.CULL_FACE),Y!==F)if(Y===1)t.cullFace(t.BACK);else if(Y===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else k(t.CULL_FACE);F=Y}function rt(Y){if(Y!==ne){if(ce)t.lineWidth(Y);ne=Y}}function We(Y,Oe,Se){if(Y){if(Xe(t.POLYGON_OFFSET_FILL),se!==Oe||ge!==Se)t.polygonOffset(Oe,Se),se=Oe,ge=Se}else k(t.POLYGON_OFFSET_FILL)}function Le(Y){if(Y)Xe(t.SCISSOR_TEST);else k(t.SCISSOR_TEST)}function N(Y){if(Y===void 0)Y=t.TEXTURE0+Ee-1;if(Ke!==Y)t.activeTexture(Y),Ke=Y}function A(Y,Oe,Se){if(Se===void 0)if(Ke===null)Se=t.TEXTURE0+Ee-1;else Se=Ke;let we=Re[Se];if(we===void 0)we={type:void 0,texture:void 0},Re[Se]=we;if(we.type!==Y||we.texture!==Oe){if(Ke!==Se)t.activeTexture(Se),Ke=Se;t.bindTexture(Y,Oe||st[Y]),we.type=Y,we.texture=Oe}}function ee(){let Y=Re[Ke];if(Y!==void 0&&Y.type!==void 0)t.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0}function pe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{t.compressedTexImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{t.texSubImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(){try{t.texSubImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ge(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Je(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{t.texStorage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ne(){try{t.texStorage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(){try{t.texImage2D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ot(){try{t.texImage3D.apply(t,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ze(Y){if(ve.equals(Y)===!1)t.scissor(Y.x,Y.y,Y.z,Y.w),ve.copy(Y)}function Ue(Y){if(be.equals(Y)===!1)t.viewport(Y.x,Y.y,Y.z,Y.w),be.copy(Y)}function pt(Y,Oe){let Se=u.get(Oe);if(Se===void 0)Se=new WeakMap,u.set(Oe,Se);let we=Se.get(Y);if(we===void 0)we=t.getUniformBlockIndex(Oe,Y.name),Se.set(Y,we)}function dt(Y,Oe){let we=u.get(Oe).get(Y);if(d.get(Oe)!==we)t.uniformBlockBinding(Oe,we,Y.__bindingPointIndex),d.set(Oe,we)}function vt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),h.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},Ke=null,Re={},f={},m=new WeakMap,x=[],E=null,b=!1,M=null,_=null,R=null,S=null,D=null,U=null,O=null,w=new De(0,0,0),Z=0,y=!1,C=null,F=null,ne=null,se=null,ge=null,ve.set(0,0,t.canvas.width,t.canvas.height),be.set(0,0,t.canvas.width,t.canvas.height),l.reset(),h.reset(),c.reset()}return{buffers:{color:l,depth:h,stencil:c},enable:Xe,disable:k,bindFramebuffer:de,drawBuffers:Te,useProgram:z,setBlending:xe,setMaterial:oe,setFlipSided:Pe,setCullFace:ye,setLineWidth:rt,setPolygonOffset:We,setScissorTest:Le,activeTexture:N,bindTexture:A,unbindTexture:ee,compressedTexImage2D:pe,compressedTexImage3D:Me,texImage2D:nt,texImage3D:ot,updateUBOMapping:pt,uniformBlockBinding:dt,texStorage2D:_t,texStorage3D:Ne,texSubImage2D:ue,texSubImage3D:Ye,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Je,scissor:ze,viewport:Ue,reset:vt}}function Dh(t,i,s,o){let a=_y(o);switch(s){case 1021:return t*i;case 1024:return t*i;case 1025:return t*i*2;case 1028:return t*i/a.components*a.byteLength;case 1029:return t*i/a.components*a.byteLength;case 1030:return t*i*2/a.components*a.byteLength;case 1031:return t*i*2/a.components*a.byteLength;case 1022:return t*i*3/a.components*a.byteLength;case 1023:return t*i*4/a.components*a.byteLength;case 1033:return t*i*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(i,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(i,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((i+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((i+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((i+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((i+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((i+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((i+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((i+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((i+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((i+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((i+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((i+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((i+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((i+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(i/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(i/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(i/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function _y(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function xy(t,i,s,o,a,l,h){let c=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ce,p=new WeakMap,f,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(N){}function E(N,A){return x?new OffscreenCanvas(N,A):Or("canvas")}function b(N,A,ee){let pe=1,Me=Le(N);if(Me.width>ee||Me.height>ee)pe=ee/Math.max(Me.width,Me.height);if(pe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ue=Math.floor(pe*Me.width),Ye=Math.floor(pe*Me.height);if(f===void 0)f=E(ue,Ye);let Ge=A?E(ue,Ye):f;return Ge.width=ue,Ge.height=Ye,Ge.getContext("2d").drawImage(N,0,0,ue,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+ue+"x"+Ye+")."),Ge}else{if("data"in N)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+").");return N}return N}function M(N){return N.generateMipmaps}function _(N){t.generateMipmap(N)}function R(N){if(N.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(N.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function S(N,A,ee,pe,Me=!1){if(N!==null){if(t[N]!==void 0)return t[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ue=A;if(A===t.RED){if(ee===t.FLOAT)ue=t.R32F;if(ee===t.HALF_FLOAT)ue=t.R16F;if(ee===t.UNSIGNED_BYTE)ue=t.R8}if(A===t.RED_INTEGER){if(ee===t.UNSIGNED_BYTE)ue=t.R8UI;if(ee===t.UNSIGNED_SHORT)ue=t.R16UI;if(ee===t.UNSIGNED_INT)ue=t.R32UI;if(ee===t.BYTE)ue=t.R8I;if(ee===t.SHORT)ue=t.R16I;if(ee===t.INT)ue=t.R32I}if(A===t.RG){if(ee===t.FLOAT)ue=t.RG32F;if(ee===t.HALF_FLOAT)ue=t.RG16F;if(ee===t.UNSIGNED_BYTE)ue=t.RG8}if(A===t.RG_INTEGER){if(ee===t.UNSIGNED_BYTE)ue=t.RG8UI;if(ee===t.UNSIGNED_SHORT)ue=t.RG16UI;if(ee===t.UNSIGNED_INT)ue=t.RG32UI;if(ee===t.BYTE)ue=t.RG8I;if(ee===t.SHORT)ue=t.RG16I;if(ee===t.INT)ue=t.RG32I}if(A===t.RGB_INTEGER){if(ee===t.UNSIGNED_BYTE)ue=t.RGB8UI;if(ee===t.UNSIGNED_SHORT)ue=t.RGB16UI;if(ee===t.UNSIGNED_INT)ue=t.RGB32UI;if(ee===t.BYTE)ue=t.RGB8I;if(ee===t.SHORT)ue=t.RGB16I;if(ee===t.INT)ue=t.RGB32I}if(A===t.RGBA_INTEGER){if(ee===t.UNSIGNED_BYTE)ue=t.RGBA8UI;if(ee===t.UNSIGNED_SHORT)ue=t.RGBA16UI;if(ee===t.UNSIGNED_INT)ue=t.RGBA32UI;if(ee===t.BYTE)ue=t.RGBA8I;if(ee===t.SHORT)ue=t.RGBA16I;if(ee===t.INT)ue=t.RGBA32I}if(A===t.RGB){if(ee===t.UNSIGNED_INT_5_9_9_9_REV)ue=t.RGB9_E5}if(A===t.RGBA){let Ye=Me?"linear":Pt.getTransfer(pe);if(ee===t.FLOAT)ue=t.RGBA32F;if(ee===t.HALF_FLOAT)ue=t.RGBA16F;if(ee===t.UNSIGNED_BYTE)ue=Ye==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(ee===t.UNSIGNED_SHORT_4_4_4_4)ue=t.RGBA4;if(ee===t.UNSIGNED_SHORT_5_5_5_1)ue=t.RGB5_A1}if(ue===t.R16F||ue===t.R32F||ue===t.RG16F||ue===t.RG32F||ue===t.RGBA16F||ue===t.RGBA32F)i.get("EXT_color_buffer_float");return ue}function D(N,A){let ee;if(N){if(A===null||A===1014||A===1020)ee=t.DEPTH24_STENCIL8;else if(A===1015)ee=t.DEPTH32F_STENCIL8;else if(A===1012)ee=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(A===null||A===1014||A===1020)ee=t.DEPTH_COMPONENT24;else if(A===1015)ee=t.DEPTH_COMPONENT32F;else if(A===1012)ee=t.DEPTH_COMPONENT16;return ee}function U(N,A){if(M(N)===!0||N.isFramebufferTexture&&N.minFilter!==1003&&N.minFilter!==1006)return Math.log2(Math.max(A.width,A.height))+1;else if(N.mipmaps!==void 0&&N.mipmaps.length>0)return N.mipmaps.length;else if(N.isCompressedTexture&&Array.isArray(N.image))return A.mipmaps.length;else return 1}function O(N){let A=N.target;if(A.removeEventListener("dispose",O),Z(A),A.isVideoTexture)p.delete(A)}function w(N){let A=N.target;A.removeEventListener("dispose",w),C(A)}function Z(N){let A=o.get(N);if(A.__webglInit===void 0)return;let ee=N.source,pe=m.get(ee);if(pe){let Me=pe[A.__cacheKey];if(Me.usedTimes--,Me.usedTimes===0)y(N);if(Object.keys(pe).length===0)m.delete(ee)}o.remove(N)}function y(N){let A=o.get(N);t.deleteTexture(A.__webglTexture);let ee=N.source,pe=m.get(ee);delete pe[A.__cacheKey],h.memory.textures--}function C(N){let A=o.get(N);if(N.depthTexture)N.depthTexture.dispose(),o.remove(N.depthTexture);if(N.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let Me=0;Me<A.__webglFramebuffer[pe].length;Me++)t.deleteFramebuffer(A.__webglFramebuffer[pe][Me]);else t.deleteFramebuffer(A.__webglFramebuffer[pe]);if(A.__webglDepthbuffer)t.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)t.deleteFramebuffer(A.__webglFramebuffer[pe]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer)t.deleteRenderbuffer(A.__webglDepthbuffer);if(A.__webglMultisampledFramebuffer)t.deleteFramebuffer(A.__webglMultisampledFramebuffer);if(A.__webglColorRenderbuffer){for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)if(A.__webglColorRenderbuffer[pe])t.deleteRenderbuffer(A.__webglColorRenderbuffer[pe])}if(A.__webglDepthRenderbuffer)t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ee=N.textures;for(let pe=0,Me=ee.length;pe<Me;pe++){let ue=o.get(ee[pe]);if(ue.__webglTexture)t.deleteTexture(ue.__webglTexture),h.memory.textures--;o.remove(ee[pe])}o.remove(N)}let F=0;function ne(){F=0}function se(){let N=F;if(N>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures);return F+=1,N}function ge(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function Ee(N,A){let ee=o.get(N);if(N.isVideoTexture)rt(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){let pe=N.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{be(ee,N,A);return}}s.bindTexture(t.TEXTURE_2D,ee.__webglTexture,t.TEXTURE0+A)}function ce(N,A){let ee=o.get(N);if(N.version>0&&ee.__version!==N.version){be(ee,N,A);return}s.bindTexture(t.TEXTURE_2D_ARRAY,ee.__webglTexture,t.TEXTURE0+A)}function Ae(N,A){let ee=o.get(N);if(N.version>0&&ee.__version!==N.version){be(ee,N,A);return}s.bindTexture(t.TEXTURE_3D,ee.__webglTexture,t.TEXTURE0+A)}function le(N,A){let ee=o.get(N);if(N.version>0&&ee.__version!==N.version){it(ee,N,A);return}s.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture,t.TEXTURE0+A)}let Ke={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},Re={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},lt={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function xt(N,A){if(A.type===1015&&i.has("OES_texture_float_linear")===!1&&(A.magFilter===1006||A.magFilter===1007||A.magFilter===1005||A.magFilter===1008||A.minFilter===1006||A.minFilter===1007||A.minFilter===1005||A.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(N,t.TEXTURE_WRAP_S,Ke[A.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,Ke[A.wrapT]),N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texParameteri(N,t.TEXTURE_WRAP_R,Ke[A.wrapR]);if(t.texParameteri(N,t.TEXTURE_MAG_FILTER,Re[A.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,Re[A.minFilter]),A.compareFunction)t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,lt[A.compareFunction]);if(i.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===1003)return;if(A.minFilter!==1005&&A.minFilter!==1008)return;if(A.type===1015&&i.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||o.get(A).__currentAnisotropy){let ee=i.get("EXT_texture_filter_anisotropic");t.texParameterf(N,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),o.get(A).__currentAnisotropy=A.anisotropy}}}function ve(N,A){let ee=!1;if(N.__webglInit===void 0)N.__webglInit=!0,A.addEventListener("dispose",O);let pe=A.source,Me=m.get(pe);if(Me===void 0)Me={},m.set(pe,Me);let ue=ge(A);if(ue!==N.__cacheKey){if(Me[ue]===void 0)Me[ue]={texture:t.createTexture(),usedTimes:0},h.memory.textures++,ee=!0;Me[ue].usedTimes++;let Ye=Me[N.__cacheKey];if(Ye!==void 0){if(Me[N.__cacheKey].usedTimes--,Ye.usedTimes===0)y(A)}N.__cacheKey=ue,N.__webglTexture=Me[ue].texture}return ee}function be(N,A,ee){let pe=t.TEXTURE_2D;if(A.isDataArrayTexture||A.isCompressedArrayTexture)pe=t.TEXTURE_2D_ARRAY;if(A.isData3DTexture)pe=t.TEXTURE_3D;let Me=ve(N,A),ue=A.source;s.bindTexture(pe,N.__webglTexture,t.TEXTURE0+ee);let Ye=o.get(ue);if(ue.version!==Ye.__version||Me===!0){s.activeTexture(t.TEXTURE0+ee);let Ge=Pt.getPrimaries(Pt.workingColorSpace),Je=A.colorSpace===""?null:Pt.getPrimaries(A.colorSpace),_t=A.colorSpace===""||Ge===Je?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Ne=b(A.image,!1,a.maxTextureSize);Ne=We(A,Ne);let nt=l.convert(A.format,A.colorSpace),ot=l.convert(A.type),ze=S(A.internalFormat,nt,ot,A.colorSpace,A.isVideoTexture);xt(pe,A);let Ue,pt=A.mipmaps,dt=A.isVideoTexture!==!0,vt=Ye.__version===void 0||Me===!0,Y=ue.dataReady,Oe=U(A,Ne);if(A.isDepthTexture){if(ze=D(A.format===1027,A.type),vt)if(dt)s.texStorage2D(t.TEXTURE_2D,1,ze,Ne.width,Ne.height);else s.texImage2D(t.TEXTURE_2D,0,ze,Ne.width,Ne.height,0,nt,ot,null)}else if(A.isDataTexture)if(pt.length>0){if(dt&&vt)s.texStorage2D(t.TEXTURE_2D,Oe,ze,pt[0].width,pt[0].height);for(let Se=0,we=pt.length;Se<we;Se++)if(Ue=pt[Se],dt){if(Y)s.texSubImage2D(t.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,nt,ot,Ue.data)}else s.texImage2D(t.TEXTURE_2D,Se,ze,Ue.width,Ue.height,0,nt,ot,Ue.data);A.generateMipmaps=!1}else if(dt){if(vt)s.texStorage2D(t.TEXTURE_2D,Oe,ze,Ne.width,Ne.height);if(Y)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Ne.width,Ne.height,nt,ot,Ne.data)}else s.texImage2D(t.TEXTURE_2D,0,ze,Ne.width,Ne.height,0,nt,ot,Ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){if(dt&&vt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,ze,pt[0].width,pt[0].height,Ne.depth);for(let Se=0,we=pt.length;Se<we;Se++)if(Ue=pt[Se],A.format!==1023)if(nt!==null)if(dt){if(Y)if(A.layerUpdates.size>0){let Qe=Dh(Ue.width,Ue.height,A.format,A.type);for(let et of A.layerUpdates){let St=Ue.data.subarray(et*Qe/Ue.data.BYTES_PER_ELEMENT,(et+1)*Qe/Ue.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Se,0,0,et,Ue.width,Ue.height,1,nt,St)}A.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Se,0,0,0,Ue.width,Ue.height,Ne.depth,nt,Ue.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Se,ze,Ue.width,Ue.height,Ne.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(dt){if(Y)s.texSubImage3D(t.TEXTURE_2D_ARRAY,Se,0,0,0,Ue.width,Ue.height,Ne.depth,nt,ot,Ue.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,Se,ze,Ue.width,Ue.height,Ne.depth,0,nt,ot,Ue.data)}else{if(dt&&vt)s.texStorage2D(t.TEXTURE_2D,Oe,ze,pt[0].width,pt[0].height);for(let Se=0,we=pt.length;Se<we;Se++)if(Ue=pt[Se],A.format!==1023)if(nt!==null)if(dt){if(Y)s.compressedTexSubImage2D(t.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,nt,Ue.data)}else s.compressedTexImage2D(t.TEXTURE_2D,Se,ze,Ue.width,Ue.height,0,Ue.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(dt){if(Y)s.texSubImage2D(t.TEXTURE_2D,Se,0,0,Ue.width,Ue.height,nt,ot,Ue.data)}else s.texImage2D(t.TEXTURE_2D,Se,ze,Ue.width,Ue.height,0,nt,ot,Ue.data)}else if(A.isDataArrayTexture)if(dt){if(vt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,ze,Ne.width,Ne.height,Ne.depth);if(Y)if(A.layerUpdates.size>0){let Se=Dh(Ne.width,Ne.height,A.format,A.type);for(let we of A.layerUpdates){let Qe=Ne.data.subarray(we*Se/Ne.data.BYTES_PER_ELEMENT,(we+1)*Se/Ne.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,we,Ne.width,Ne.height,1,nt,ot,Qe)}A.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,nt,ot,Ne.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,ze,Ne.width,Ne.height,Ne.depth,0,nt,ot,Ne.data);else if(A.isData3DTexture)if(dt){if(vt)s.texStorage3D(t.TEXTURE_3D,Oe,ze,Ne.width,Ne.height,Ne.depth);if(Y)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,nt,ot,Ne.data)}else s.texImage3D(t.TEXTURE_3D,0,ze,Ne.width,Ne.height,Ne.depth,0,nt,ot,Ne.data);else if(A.isFramebufferTexture){if(vt)if(dt)s.texStorage2D(t.TEXTURE_2D,Oe,ze,Ne.width,Ne.height);else{let Se=Ne.width,we=Ne.height;for(let Qe=0;Qe<Oe;Qe++)s.texImage2D(t.TEXTURE_2D,Qe,ze,Se,we,0,nt,ot,null),Se>>=1,we>>=1}}else if(pt.length>0){if(dt&&vt){let Se=Le(pt[0]);s.texStorage2D(t.TEXTURE_2D,Oe,ze,Se.width,Se.height)}for(let Se=0,we=pt.length;Se<we;Se++)if(Ue=pt[Se],dt){if(Y)s.texSubImage2D(t.TEXTURE_2D,Se,0,0,nt,ot,Ue)}else s.texImage2D(t.TEXTURE_2D,Se,ze,nt,ot,Ue);A.generateMipmaps=!1}else if(dt){if(vt){let Se=Le(Ne);s.texStorage2D(t.TEXTURE_2D,Oe,ze,Se.width,Se.height)}if(Y)s.texSubImage2D(t.TEXTURE_2D,0,0,0,nt,ot,Ne)}else s.texImage2D(t.TEXTURE_2D,0,ze,nt,ot,Ne);if(M(A))_(pe);if(Ye.__version=ue.version,A.onUpdate)A.onUpdate(A)}N.__version=A.version}function it(N,A,ee){if(A.image.length!==6)return;let pe=ve(N,A),Me=A.source;s.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+ee);let ue=o.get(Me);if(Me.version!==ue.__version||pe===!0){s.activeTexture(t.TEXTURE0+ee);let Ye=Pt.getPrimaries(Pt.workingColorSpace),Ge=A.colorSpace===""?null:Pt.getPrimaries(A.colorSpace),Je=A.colorSpace===""||Ye===Ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let _t=A.isCompressedTexture||A.image[0].isCompressedTexture,Ne=A.image[0]&&A.image[0].isDataTexture,nt=[];for(let we=0;we<6;we++){if(!_t&&!Ne)nt[we]=b(A.image[we],!0,a.maxCubemapSize);else nt[we]=Ne?A.image[we].image:A.image[we];nt[we]=We(A,nt[we])}let ot=nt[0],ze=l.convert(A.format,A.colorSpace),Ue=l.convert(A.type),pt=S(A.internalFormat,ze,Ue,A.colorSpace),dt=A.isVideoTexture!==!0,vt=ue.__version===void 0||pe===!0,Y=Me.dataReady,Oe=U(A,ot);xt(t.TEXTURE_CUBE_MAP,A);let Se;if(_t){if(dt&&vt)s.texStorage2D(t.TEXTURE_CUBE_MAP,Oe,pt,ot.width,ot.height);for(let we=0;we<6;we++){Se=nt[we].mipmaps;for(let Qe=0;Qe<Se.length;Qe++){let et=Se[Qe];if(A.format!==1023)if(ze!==null)if(dt){if(Y)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,0,0,et.width,et.height,ze,et.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,pt,et.width,et.height,0,et.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(dt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,0,0,et.width,et.height,ze,Ue,et.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe,pt,et.width,et.height,0,ze,Ue,et.data)}}}else{if(Se=A.mipmaps,dt&&vt){if(Se.length>0)Oe++;let we=Le(nt[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,Oe,pt,we.width,we.height)}for(let we=0;we<6;we++)if(Ne){if(dt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,nt[we].width,nt[we].height,ze,Ue,nt[we].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pt,nt[we].width,nt[we].height,0,ze,Ue,nt[we].data);for(let Qe=0;Qe<Se.length;Qe++){let St=Se[Qe].image[we].image;if(dt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,0,0,St.width,St.height,ze,Ue,St.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,pt,St.width,St.height,0,ze,Ue,St.data)}}else{if(dt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ze,Ue,nt[we])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pt,ze,Ue,nt[we]);for(let Qe=0;Qe<Se.length;Qe++){let et=Se[Qe];if(dt){if(Y)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,0,0,ze,Ue,et.image[we])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Qe+1,pt,ze,Ue,et.image[we])}}}if(M(A))_(t.TEXTURE_CUBE_MAP);if(ue.__version=Me.version,A.onUpdate)A.onUpdate(A)}N.__version=A.version}function st(N,A,ee,pe,Me,ue){let Ye=l.convert(ee.format,ee.colorSpace),Ge=l.convert(ee.type),Je=S(ee.internalFormat,Ye,Ge,ee.colorSpace),_t=o.get(A),Ne=o.get(ee);if(Ne.__renderTarget=A,!_t.__hasExternalTextures){let nt=Math.max(1,A.width>>ue),ot=Math.max(1,A.height>>ue);if(Me===t.TEXTURE_3D||Me===t.TEXTURE_2D_ARRAY)s.texImage3D(Me,ue,Je,nt,ot,A.depth,0,Ye,Ge,null);else s.texImage2D(Me,ue,Je,nt,ot,0,Ye,Ge,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,N),ye(A))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,Me,Ne.__webglTexture,0,Pe(A));else if(Me===t.TEXTURE_2D||Me>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,pe,Me,Ne.__webglTexture,ue);s.bindFramebuffer(t.FRAMEBUFFER,null)}function Xe(N,A,ee){if(t.bindRenderbuffer(t.RENDERBUFFER,N),A.depthBuffer){let pe=A.depthTexture,Me=pe&&pe.isDepthTexture?pe.type:null,ue=D(A.stencilBuffer,Me),Ye=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ge=Pe(A);if(ye(A))c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ge,ue,A.width,A.height);else if(ee)t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,ue,A.width,A.height);else t.renderbufferStorage(t.RENDERBUFFER,ue,A.width,A.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Ye,t.RENDERBUFFER,N)}else{let pe=A.textures;for(let Me=0;Me<pe.length;Me++){let ue=pe[Me],Ye=l.convert(ue.format,ue.colorSpace),Ge=l.convert(ue.type),Je=S(ue.internalFormat,Ye,Ge,ue.colorSpace),_t=Pe(A);if(ee&&ye(A)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t,Je,A.width,A.height);else if(ye(A))c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t,Je,A.width,A.height);else t.renderbufferStorage(t.RENDERBUFFER,Je,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function k(N,A){if(A&&A.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=o.get(A.depthTexture);if(pe.__renderTarget=A,!pe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0;Ee(A.depthTexture,0);let Me=pe.__webglTexture,ue=Pe(A);if(A.depthTexture.format===1026)if(ye(A))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Me,0,ue);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Me,0);else if(A.depthTexture.format===1027)if(ye(A))c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Me,0,ue);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Me,0);else throw Error("Unknown depthTexture format")}function de(N){let A=o.get(N),ee=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let pe=N.depthTexture;if(A.__depthDisposeCallback)A.__depthDisposeCallback();if(pe){let Me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",Me)};pe.addEventListener("dispose",Me),A.__depthDisposeCallback=Me}A.__boundDepthTexture=pe}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(ee)throw Error("target.depthTexture not supported in Cube render targets");k(A.__webglFramebuffer,N)}else if(ee){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(s.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=t.createRenderbuffer(),Xe(A.__webglDepthbuffer[pe],N,!1);else{let Me=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer[pe];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,Me,t.RENDERBUFFER,ue)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),Xe(A.__webglDepthbuffer,N,!1);else{let pe=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Me),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,Me)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function Te(N,A,ee){let pe=o.get(N);if(A!==void 0)st(pe.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(ee!==void 0)de(N)}function z(N){let A=N.texture,ee=o.get(N),pe=o.get(A);N.addEventListener("dispose",w);let Me=N.textures,ue=N.isWebGLCubeRenderTarget===!0,Ye=Me.length>1;if(!Ye){if(pe.__webglTexture===void 0)pe.__webglTexture=t.createTexture();pe.__version=A.version,h.memory.textures++}if(ue){ee.__webglFramebuffer=[];for(let Ge=0;Ge<6;Ge++)if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer[Ge]=[];for(let Je=0;Je<A.mipmaps.length;Je++)ee.__webglFramebuffer[Ge][Je]=t.createFramebuffer()}else ee.__webglFramebuffer[Ge]=t.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ge=0;Ge<A.mipmaps.length;Ge++)ee.__webglFramebuffer[Ge]=t.createFramebuffer()}else ee.__webglFramebuffer=t.createFramebuffer();if(Ye)for(let Ge=0,Je=Me.length;Ge<Je;Ge++){let _t=o.get(Me[Ge]);if(_t.__webglTexture===void 0)_t.__webglTexture=t.createTexture(),h.memory.textures++}if(N.samples>0&&ye(N)===!1){ee.__webglMultisampledFramebuffer=t.createFramebuffer(),ee.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ge=0;Ge<Me.length;Ge++){let Je=Me[Ge];ee.__webglColorRenderbuffer[Ge]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ee.__webglColorRenderbuffer[Ge]);let _t=l.convert(Je.format,Je.colorSpace),Ne=l.convert(Je.type),nt=S(Je.internalFormat,_t,Ne,Je.colorSpace,N.isXRRenderTarget===!0),ot=Pe(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,ot,nt,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ge,t.RENDERBUFFER,ee.__webglColorRenderbuffer[Ge])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer)ee.__webglDepthRenderbuffer=t.createRenderbuffer(),Xe(ee.__webglDepthRenderbuffer,N,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){s.bindTexture(t.TEXTURE_CUBE_MAP,pe.__webglTexture),xt(t.TEXTURE_CUBE_MAP,A);for(let Ge=0;Ge<6;Ge++)if(A.mipmaps&&A.mipmaps.length>0)for(let Je=0;Je<A.mipmaps.length;Je++)st(ee.__webglFramebuffer[Ge][Je],N,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Je);else st(ee.__webglFramebuffer[Ge],N,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0);if(M(A))_(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(Ye){for(let Ge=0,Je=Me.length;Ge<Je;Ge++){let _t=Me[Ge],Ne=o.get(_t);if(s.bindTexture(t.TEXTURE_2D,Ne.__webglTexture),xt(t.TEXTURE_2D,_t),st(ee.__webglFramebuffer,N,_t,t.COLOR_ATTACHMENT0+Ge,t.TEXTURE_2D,0),M(_t))_(t.TEXTURE_2D)}s.unbindTexture()}else{let Ge=t.TEXTURE_2D;if(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)Ge=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(Ge,pe.__webglTexture),xt(Ge,A),A.mipmaps&&A.mipmaps.length>0)for(let Je=0;Je<A.mipmaps.length;Je++)st(ee.__webglFramebuffer[Je],N,A,t.COLOR_ATTACHMENT0,Ge,Je);else st(ee.__webglFramebuffer,N,A,t.COLOR_ATTACHMENT0,Ge,0);if(M(A))_(Ge);s.unbindTexture()}if(N.depthBuffer)de(N)}function re(N){let A=N.textures;for(let ee=0,pe=A.length;ee<pe;ee++){let Me=A[ee];if(M(Me)){let ue=R(N),Ye=o.get(Me).__webglTexture;s.bindTexture(ue,Ye),_(ue),s.unbindTexture()}}}let P=[],xe=[];function oe(N){if(N.samples>0){if(ye(N)===!1){let{textures:A,width:ee,height:pe}=N,Me=t.COLOR_BUFFER_BIT,ue=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ye=o.get(N),Ge=A.length>1;if(Ge)for(let Je=0;Je<A.length;Je++)s.bindFramebuffer(t.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Je,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,Ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Je,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Je=0;Je<A.length;Je++){if(N.resolveDepthBuffer){if(N.depthBuffer)Me|=t.DEPTH_BUFFER_BIT;if(N.stencilBuffer&&N.resolveStencilBuffer)Me|=t.STENCIL_BUFFER_BIT}if(Ge){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ye.__webglColorRenderbuffer[Je]);let _t=o.get(A[Je]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,_t,0)}if(t.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,Me,t.NEAREST),d===!0){if(P.length=0,xe.length=0,P.push(t.COLOR_ATTACHMENT0+Je),N.depthBuffer&&N.resolveDepthBuffer===!1)P.push(ue),xe.push(ue),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,xe);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,P)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Ge)for(let Je=0;Je<A.length;Je++){s.bindFramebuffer(t.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Je,t.RENDERBUFFER,Ye.__webglColorRenderbuffer[Je]);let _t=o.get(A[Je]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,Ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Je,t.TEXTURE_2D,_t,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){let A=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function Pe(N){return Math.min(a.maxSamples,N.samples)}function ye(N){let A=o.get(N);return N.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function rt(N){let A=h.render.frame;if(p.get(N)!==A)p.set(N,A),N.update()}function We(N,A){let{colorSpace:ee,format:pe,type:Me}=N;if(N.isCompressedTexture===!0||N.isVideoTexture===!0)return A;if(ee!=="srgb-linear"&&ee!=="")if(Pt.getTransfer(ee)==="srgb"){if(pe!==1023||Me!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",ee);return A}function Le(N){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement)u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height;else if(typeof VideoFrame<"u"&&N instanceof VideoFrame)u.width=N.displayWidth,u.height=N.displayHeight;else u.width=N.width,u.height=N.height;return u}this.allocateTextureUnit=se,this.resetTextureUnits=ne,this.setTexture2D=Ee,this.setTexture2DArray=ce,this.setTexture3D=Ae,this.setTextureCube=le,this.rebindTextures=Te,this.setupRenderTarget=z,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=st,this.useMultisampledRTT=ye}function My(t,i){function s(o,a=""){let l,h=Pt.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(h==="srgb")if(l=i.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=i.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=i.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=i.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return h==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=i.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return h==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=i.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return h==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=i.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class Uu extends ln{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Dt extends Bt{constructor(){super();this.isGroup=!0,this.type="Group"}}var by={type:"move"};class Ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,i,s){let o=null,a=null,l=null,h=this._targetRay,c=this._grip,d=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(let E of t.hand.values()){let b=i.getJointPose(E,s),M=this._getHandJoint(d,E);if(b!==null)M.matrix.fromArray(b.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=b.radius;M.visible=b!==null}let u=d.joints["index-finger-tip"],p=d.joints["thumb-tip"],f=u.position.distanceTo(p.position),m=0.02,x=0.005;if(d.inputState.pinching&&f>m+x)d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!d.inputState.pinching&&f<=m-x)d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(c!==null&&t.gripSpace){if(a=i.getPose(t.gripSpace,s),a!==null){if(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity);else c.hasLinearVelocity=!1;if(a.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity);else c.hasAngularVelocity=!1}}if(h!==null){if(o=i.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity);else h.hasLinearVelocity=!1;if(o.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity);else h.hasAngularVelocity=!1;this.dispatchEvent(by)}}}if(h!==null)h.visible=o!==null;if(c!==null)c.visible=a!==null;if(d!==null)d.visible=l!==null;return this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let s=new Dt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`;class Hu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){let o=new tn,a=t.properties.get(o);if(a.__webglTexture=i.texture,i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)this.depthNear=i.depthNear,this.depthFar=i.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new si({vertexShader:vy,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ie(new nn(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bu extends rs{constructor(t,i){super();let s=this,o=null,a=1,l=null,h="local-floor",c=1,d=null,u=null,p=null,f=null,m=null,x=null,E=new Hu,b=i.getContextAttributes(),M=null,_=null,R=[],S=[],D=new Ce,U=null,O=new ln;O.viewport=new Gt;let w=new ln;w.viewport=new Gt;let Z=[O,w],y=new Uu,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ve){let be=R[ve];if(be===void 0)be=new Ko,R[ve]=be;return be.getTargetRaySpace()},this.getControllerGrip=function(ve){let be=R[ve];if(be===void 0)be=new Ko,R[ve]=be;return be.getGripSpace()},this.getHand=function(ve){let be=R[ve];if(be===void 0)be=new Ko,R[ve]=be;return be.getHandSpace()};function ne(ve){let be=S.indexOf(ve.inputSource);if(be===-1)return;let it=R[be];if(it!==void 0)it.update(ve.inputSource,ve.frame,d||l),it.dispatchEvent({type:ve.type,data:ve.inputSource})}function se(){o.removeEventListener("select",ne),o.removeEventListener("selectstart",ne),o.removeEventListener("selectend",ne),o.removeEventListener("squeeze",ne),o.removeEventListener("squeezestart",ne),o.removeEventListener("squeezeend",ne),o.removeEventListener("end",se),o.removeEventListener("inputsourceschange",ge);for(let ve=0;ve<R.length;ve++){let be=S[ve];if(be===null)continue;S[ve]=null,R[ve].disconnect(be)}C=null,F=null,E.reset(),t.setRenderTarget(M),m=null,f=null,p=null,o=null,_=null,xt.stop(),s.isPresenting=!1,t.setPixelRatio(U),t.setSize(D.width,D.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ve){if(a=ve,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ve){if(h=ve,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(ve){d=ve},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return o},this.setSession=async function(ve){if(o=ve,o!==null){if(M=t.getRenderTarget(),o.addEventListener("select",ne),o.addEventListener("selectstart",ne),o.addEventListener("selectend",ne),o.addEventListener("squeeze",ne),o.addEventListener("squeezestart",ne),o.addEventListener("squeezeend",ne),o.addEventListener("end",se),o.addEventListener("inputsourceschange",ge),b.xrCompatible!==!0)await i.makeXRCompatible();if(U=t.getPixelRatio(),t.getSize(D),o.renderState.layers===void 0){let be={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(o,i,be),o.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Hi(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil})}else{let be=null,it=null,st=null;if(b.depth)st=b.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,be=b.stencil?1027:1026,it=b.stencil?1020:1014;let Xe={colorFormat:i.RGBA8,depthFormat:st,scaleFactor:a};p=new XRWebGLBinding(o,i),f=p.createProjectionLayer(Xe),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Hi(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new kl(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),d=null,l=await o.requestReferenceSpace(h),xt.setContext(o),xt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ge(ve){for(let be=0;be<ve.removed.length;be++){let it=ve.removed[be],st=S.indexOf(it);if(st>=0)S[st]=null,R[st].disconnect(it)}for(let be=0;be<ve.added.length;be++){let it=ve.added[be],st=S.indexOf(it);if(st===-1){for(let k=0;k<R.length;k++)if(k>=S.length){S.push(it),st=k;break}else if(S[k]===null){S[k]=it,st=k;break}if(st===-1)break}let Xe=R[st];if(Xe)Xe.connect(it)}}let Ee=new B,ce=new B;function Ae(ve,be,it){Ee.setFromMatrixPosition(be.matrixWorld),ce.setFromMatrixPosition(it.matrixWorld);let st=Ee.distanceTo(ce),Xe=be.projectionMatrix.elements,k=it.projectionMatrix.elements,de=Xe[14]/(Xe[10]-1),Te=Xe[14]/(Xe[10]+1),z=(Xe[9]+1)/Xe[5],re=(Xe[9]-1)/Xe[5],P=(Xe[8]-1)/Xe[0],xe=(k[8]+1)/k[0],oe=de*P,Pe=de*xe,ye=st/(-P+xe),rt=ye*-P;if(be.matrixWorld.decompose(ve.position,ve.quaternion,ve.scale),ve.translateX(rt),ve.translateZ(ye),ve.matrixWorld.compose(ve.position,ve.quaternion,ve.scale),ve.matrixWorldInverse.copy(ve.matrixWorld).invert(),Xe[10]===-1)ve.projectionMatrix.copy(be.projectionMatrix),ve.projectionMatrixInverse.copy(be.projectionMatrixInverse);else{let We=de+ye,Le=Te+ye,N=oe-rt,A=Pe+(st-rt),ee=z*Te/Le*We,pe=re*Te/Le*We;ve.projectionMatrix.makePerspective(N,A,ee,pe,We,Le),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert()}}function le(ve,be){if(be===null)ve.matrixWorld.copy(ve.matrix);else ve.matrixWorld.multiplyMatrices(be.matrixWorld,ve.matrix);ve.matrixWorldInverse.copy(ve.matrixWorld).invert()}this.updateCamera=function(ve){if(o===null)return;let{near:be,far:it}=ve;if(E.texture!==null){if(E.depthNear>0)be=E.depthNear;if(E.depthFar>0)it=E.depthFar}if(y.near=w.near=O.near=be,y.far=w.far=O.far=it,C!==y.near||F!==y.far)o.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,F=y.far;O.layers.mask=ve.layers.mask|2,w.layers.mask=ve.layers.mask|4,y.layers.mask=O.layers.mask|w.layers.mask;let st=ve.parent,Xe=y.cameras;le(y,st);for(let k=0;k<Xe.length;k++)le(Xe[k],st);if(Xe.length===2)Ae(y,O,w);else y.projectionMatrix.copy(O.projectionMatrix);Ke(ve,y,st)};function Ke(ve,be,it){if(it===null)ve.matrix.copy(be.matrixWorld);else ve.matrix.copy(it.matrixWorld),ve.matrix.invert(),ve.matrix.multiply(be.matrixWorld);if(ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.updateMatrixWorld(!0),ve.projectionMatrix.copy(be.projectionMatrix),ve.projectionMatrixInverse.copy(be.projectionMatrixInverse),ve.isPerspectiveCamera)ve.fov=zs*2*Math.atan(1/ve.projectionMatrix.elements[5]),ve.zoom=1}this.getCamera=function(){return y},this.getFoveation=function(){if(f===null&&m===null)return;return c},this.setFoveation=function(ve){if(c=ve,f!==null)f.fixedFoveation=ve;if(m!==null&&m.fixedFoveation!==void 0)m.fixedFoveation=ve},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(y)};let Re=null;function lt(ve,be){if(u=be.getViewerPose(d||l),x=be,u!==null){let it=u.views;if(m!==null)t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_);let st=!1;if(it.length!==y.cameras.length)y.cameras.length=0,st=!0;for(let k=0;k<it.length;k++){let de=it[k],Te=null;if(m!==null)Te=m.getViewport(de);else{let re=p.getViewSubImage(f,de);if(Te=re.viewport,k===0)t.setRenderTargetTextures(_,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(_)}let z=Z[k];if(z===void 0)z=new ln,z.layers.enable(k),z.viewport=new Gt,Z[k]=z;if(z.matrix.fromArray(de.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(de.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Te.x,Te.y,Te.width,Te.height),k===0)y.matrix.copy(z.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale);if(st===!0)y.cameras.push(z)}let Xe=o.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")){let k=p.getDepthInformation(it[0]);if(k&&k.isValid&&k.texture)E.init(t,k,o.renderState)}}for(let it=0;it<R.length;it++){let st=S[it],Xe=R[it];if(st!==null&&Xe!==void 0)Xe.update(st,be,d||l)}if(Re)Re(ve,be);if(be.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:be});x=null}let xt=new Tu;xt.setAnimationLoop(lt),this.setAnimationLoop=function(ve){Re=ve},this.dispose=function(){}}}var es=new Yn,Sy=new bt;function Ty(t,i){function s(M,_){if(M.matrixAutoUpdate===!0)M.updateMatrix();_.value.copy(M.matrix)}function o(M,_){if(_.color.getRGB(M.fogColor.value,vu(t)),_.isFog)M.fogNear.value=_.near,M.fogFar.value=_.far;else if(_.isFogExp2)M.fogDensity.value=_.density}function a(M,_,R,S,D){if(_.isMeshBasicMaterial)l(M,_);else if(_.isMeshLambertMaterial)l(M,_);else if(_.isMeshToonMaterial)l(M,_),f(M,_);else if(_.isMeshPhongMaterial)l(M,_),p(M,_);else if(_.isMeshStandardMaterial){if(l(M,_),m(M,_),_.isMeshPhysicalMaterial)x(M,_,D)}else if(_.isMeshMatcapMaterial)l(M,_),E(M,_);else if(_.isMeshDepthMaterial)l(M,_);else if(_.isMeshDistanceMaterial)l(M,_),b(M,_);else if(_.isMeshNormalMaterial)l(M,_);else if(_.isLineBasicMaterial){if(h(M,_),_.isLineDashedMaterial)c(M,_)}else if(_.isPointsMaterial)d(M,_,R,S);else if(_.isSpriteMaterial)u(M,_);else if(_.isShadowMaterial)M.color.value.copy(_.color),M.opacity.value=_.opacity;else if(_.isShaderMaterial)_.uniformsNeedUpdate=!1}function l(M,_){if(M.opacity.value=_.opacity,_.color)M.diffuse.value.copy(_.color);if(_.emissive)M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity);if(_.map)M.map.value=_.map,s(_.map,M.mapTransform);if(_.alphaMap)M.alphaMap.value=_.alphaMap,s(_.alphaMap,M.alphaMapTransform);if(_.bumpMap){if(M.bumpMap.value=_.bumpMap,s(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===1)M.bumpScale.value*=-1}if(_.normalMap){if(M.normalMap.value=_.normalMap,s(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===1)M.normalScale.value.negate()}if(_.displacementMap)M.displacementMap.value=_.displacementMap,s(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias;if(_.emissiveMap)M.emissiveMap.value=_.emissiveMap,s(_.emissiveMap,M.emissiveMapTransform);if(_.specularMap)M.specularMap.value=_.specularMap,s(_.specularMap,M.specularMapTransform);if(_.alphaTest>0)M.alphaTest.value=_.alphaTest;let R=i.get(_),{envMap:S,envMapRotation:D}=R;if(S){if(M.envMap.value=S,es.copy(D),es.x*=-1,es.y*=-1,es.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)es.y*=-1,es.z*=-1;M.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(es)),M.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio}if(_.lightMap)M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,s(_.lightMap,M.lightMapTransform);if(_.aoMap)M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,s(_.aoMap,M.aoMapTransform)}function h(M,_){if(M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map)M.map.value=_.map,s(_.map,M.mapTransform)}function c(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function d(M,_,R,S){if(M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*R,M.scale.value=S*0.5,_.map)M.map.value=_.map,s(_.map,M.uvTransform);if(_.alphaMap)M.alphaMap.value=_.alphaMap,s(_.alphaMap,M.alphaMapTransform);if(_.alphaTest>0)M.alphaTest.value=_.alphaTest}function u(M,_){if(M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map)M.map.value=_.map,s(_.map,M.mapTransform);if(_.alphaMap)M.alphaMap.value=_.alphaMap,s(_.alphaMap,M.alphaMapTransform);if(_.alphaTest>0)M.alphaTest.value=_.alphaTest}function p(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,0.0001)}function f(M,_){if(_.gradientMap)M.gradientMap.value=_.gradientMap}function m(M,_){if(M.metalness.value=_.metalness,_.metalnessMap)M.metalnessMap.value=_.metalnessMap,s(_.metalnessMap,M.metalnessMapTransform);if(M.roughness.value=_.roughness,_.roughnessMap)M.roughnessMap.value=_.roughnessMap,s(_.roughnessMap,M.roughnessMapTransform);if(_.envMap)M.envMapIntensity.value=_.envMapIntensity}function x(M,_,R){if(M.ior.value=_.ior,_.sheen>0){if(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap)M.sheenColorMap.value=_.sheenColorMap,s(_.sheenColorMap,M.sheenColorMapTransform);if(_.sheenRoughnessMap)M.sheenRoughnessMap.value=_.sheenRoughnessMap,s(_.sheenRoughnessMap,M.sheenRoughnessMapTransform)}if(_.clearcoat>0){if(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap)M.clearcoatMap.value=_.clearcoatMap,s(_.clearcoatMap,M.clearcoatMapTransform);if(_.clearcoatRoughnessMap)M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,s(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform);if(_.clearcoatNormalMap){if(M.clearcoatNormalMap.value=_.clearcoatNormalMap,s(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===1)M.clearcoatNormalScale.value.negate()}}if(_.dispersion>0)M.dispersion.value=_.dispersion;if(_.iridescence>0){if(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap)M.iridescenceMap.value=_.iridescenceMap,s(_.iridescenceMap,M.iridescenceMapTransform);if(_.iridescenceThicknessMap)M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,s(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform)}if(_.transmission>0){if(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=R.texture,M.transmissionSamplerSize.value.set(R.width,R.height),_.transmissionMap)M.transmissionMap.value=_.transmissionMap,s(_.transmissionMap,M.transmissionMapTransform);if(M.thickness.value=_.thickness,_.thicknessMap)M.thicknessMap.value=_.thicknessMap,s(_.thicknessMap,M.thicknessMapTransform);M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)}if(_.anisotropy>0){if(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap)M.anisotropyMap.value=_.anisotropyMap,s(_.anisotropyMap,M.anisotropyMapTransform)}if(M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap)M.specularColorMap.value=_.specularColorMap,s(_.specularColorMap,M.specularColorMapTransform);if(_.specularIntensityMap)M.specularIntensityMap.value=_.specularIntensityMap,s(_.specularIntensityMap,M.specularIntensityMapTransform)}function E(M,_){if(_.matcap)M.matcap.value=_.matcap}function b(M,_){let R=i.get(_).light;M.referencePosition.value.setFromMatrixPosition(R.matrixWorld),M.nearDistance.value=R.shadow.camera.near,M.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function wy(t,i,s,o){let a={},l={},h=[],c=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function d(R,S){let D=S.program;o.uniformBlockBinding(R,D)}function u(R,S){let D=a[R.id];if(D===void 0)E(R),D=p(R),a[R.id]=D,R.addEventListener("dispose",M);let U=S.program;o.updateUBOMapping(R,U);let O=i.render.frame;if(l[R.id]!==O)m(R),l[R.id]=O}function p(R){let S=f();R.__bindingPointIndex=S;let D=t.createBuffer(),{__size:U,usage:O}=R;return t.bindBuffer(t.UNIFORM_BUFFER,D),t.bufferData(t.UNIFORM_BUFFER,U,O),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,D),D}function f(){for(let R=0;R<c;R++)if(h.indexOf(R)===-1)return h.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(R){let S=a[R.id],{uniforms:D,__cache:U}=R;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let O=0,w=D.length;O<w;O++){let Z=Array.isArray(D[O])?D[O]:[D[O]];for(let y=0,C=Z.length;y<C;y++){let F=Z[y];if(x(F,O,y,U)===!0){let ne=F.__offset,se=Array.isArray(F.value)?F.value:[F.value],ge=0;for(let Ee=0;Ee<se.length;Ee++){let ce=se[Ee],Ae=b(ce);if(typeof ce==="number"||typeof ce==="boolean")F.__data[0]=ce,t.bufferSubData(t.UNIFORM_BUFFER,ne+ge,F.__data);else if(ce.isMatrix3)F.__data[0]=ce.elements[0],F.__data[1]=ce.elements[1],F.__data[2]=ce.elements[2],F.__data[3]=0,F.__data[4]=ce.elements[3],F.__data[5]=ce.elements[4],F.__data[6]=ce.elements[5],F.__data[7]=0,F.__data[8]=ce.elements[6],F.__data[9]=ce.elements[7],F.__data[10]=ce.elements[8],F.__data[11]=0;else ce.toArray(F.__data,ge),ge+=Ae.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,ne,F.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(R,S,D,U){let O=R.value,w=S+"_"+D;if(U[w]===void 0){if(typeof O==="number"||typeof O==="boolean")U[w]=O;else U[w]=O.clone();return!0}else{let Z=U[w];if(typeof O==="number"||typeof O==="boolean"){if(Z!==O)return U[w]=O,!0}else if(Z.equals(O)===!1)return Z.copy(O),!0}return!1}function E(R){let S=R.uniforms,D=0,U=16;for(let w=0,Z=S.length;w<Z;w++){let y=Array.isArray(S[w])?S[w]:[S[w]];for(let C=0,F=y.length;C<F;C++){let ne=y[C],se=Array.isArray(ne.value)?ne.value:[ne.value];for(let ge=0,Ee=se.length;ge<Ee;ge++){let ce=se[ge],Ae=b(ce),le=D%U,Ke=le%Ae.boundary,Re=le+Ke;if(D+=Ke,Re!==0&&U-Re<Ae.storage)D+=U-Re;ne.__data=new Float32Array(Ae.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=D,D+=Ae.storage}}}let O=D%U;if(O>0)D+=U-O;return R.__size=D,R.__cache={},this}function b(R){let S={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")S.boundary=4,S.storage=4;else if(R.isVector2)S.boundary=8,S.storage=8;else if(R.isVector3||R.isColor)S.boundary=16,S.storage=12;else if(R.isVector4)S.boundary=16,S.storage=16;else if(R.isMatrix3)S.boundary=48,S.storage=48;else if(R.isMatrix4)S.boundary=64,S.storage=64;else if(R.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R);return S}function M(R){let S=R.target;S.removeEventListener("dispose",M);let D=h.indexOf(S.__bindingPointIndex);h.splice(D,1),t.deleteBuffer(a[S.id]),delete a[S.id],delete l[S.id]}function _(){for(let R in a)t.deleteBuffer(a[R]);h=[],a={},l={}}return{bind:d,update:u,dispose:_}}class Wl{constructor(t={}){let{canvas:i=Pf(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=s.getContextAttributes().alpha}else m=l;let x=new Uint32Array(4),E=new Int32Array(4),b=null,M=null,_=[],R=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let S=this,D=!1,U=0,O=0,w=null,Z=-1,y=null,C=new Gt,F=new Gt,ne=null,se=new De(0),ge=0,{width:Ee,height:ce}=i,Ae=1,le=null,Ke=null,Re=new Gt(0,0,Ee,ce),lt=new Gt(0,0,Ee,ce),xt=!1,ve=new na,be=!1,it=!1,st=new bt,Xe=new bt,k=new B,de=new Gt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function re(){return w===null?Ae:1}let P=s;function xe(I,j){return i.getContext(I,j)}try{let I={alpha:!0,depth:o,stencil:a,antialias:h,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in i)i.setAttribute("data-engine","three.js r170");if(i.addEventListener("webglcontextlost",Se,!1),i.addEventListener("webglcontextrestored",we,!1),i.addEventListener("webglcontextcreationerror",Qe,!1),P===null){if(P=xe("webgl2",I),P===null)if(xe("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let oe,Pe,ye,rt,We,Le,N,A,ee,pe,Me,ue,Ye,Ge,Je,_t,Ne,nt,ot,ze,Ue,pt,dt,vt;function Y(){if(oe=new k0(P),oe.init(),pt=new My(P,oe),Pe=new N0(P,oe,t,pt),ye=new yy(P,oe),Pe.reverseDepthBuffer&&f)ye.buffers.depth.setReversed(!0);rt=new X0(P),We=new sy,Le=new xy(P,oe,ye,We,Pe,pt,rt),N=new H0(S),A=new G0(S),ee=new jf(P),dt=new D0(P,ee),pe=new W0(P,ee,rt,dt),Me=new q0(P,pe,ee,rt),ot=new Y0(P,Pe,Le),_t=new U0(We),ue=new iy(S,N,A,oe,Pe,dt,_t),Ye=new Ty(S,We),Ge=new oy,Je=new dy(oe),nt=new F0(S,N,A,ye,Me,m,c),Ne=new my(S,Me,Pe),vt=new wy(P,rt,Pe,ye),ze=new O0(P,oe,rt),Ue=new V0(P,oe,rt),rt.programs=ue.programs,S.capabilities=Pe,S.extensions=oe,S.properties=We,S.renderLists=Ge,S.shadowMap=Ne,S.state=ye,S.info=rt}Y();let Oe=new Bu(S,P);this.xr=Oe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=oe.get("WEBGL_lose_context");if(I)I.loseContext()},this.forceContextRestore=function(){let I=oe.get("WEBGL_lose_context");if(I)I.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(I){if(I===void 0)return;Ae=I,this.setSize(Ee,ce,!1)},this.getSize=function(I){return I.set(Ee,ce)},this.setSize=function(I,j,ae=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ee=I,ce=j,i.width=Math.floor(I*Ae),i.height=Math.floor(j*Ae),ae===!0)i.style.width=I+"px",i.style.height=j+"px";this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(Ee*Ae,ce*Ae).floor()},this.setDrawingBufferSize=function(I,j,ae){Ee=I,ce=j,Ae=ae,i.width=Math.floor(I*ae),i.height=Math.floor(j*ae),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(Re)},this.setViewport=function(I,j,ae,te){if(I.isVector4)Re.set(I.x,I.y,I.z,I.w);else Re.set(I,j,ae,te);ye.viewport(C.copy(Re).multiplyScalar(Ae).round())},this.getScissor=function(I){return I.copy(lt)},this.setScissor=function(I,j,ae,te){if(I.isVector4)lt.set(I.x,I.y,I.z,I.w);else lt.set(I,j,ae,te);ye.scissor(F.copy(lt).multiplyScalar(Ae).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(I){ye.setScissorTest(xt=I)},this.setOpaqueSort=function(I){le=I},this.setTransparentSort=function(I){Ke=I},this.getClearColor=function(I){return I.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(I=!0,j=!0,ae=!0){let te=0;if(I){let Q=!1;if(w!==null){let He=w.texture.format;Q=He===1033||He===1031||He===1029}if(Q){let He=w.texture.type,qe=He===1009||He===1014||He===1012||He===1020||He===1017||He===1018,je=nt.getClearColor(),ht=nt.getClearAlpha(),{r:Mt,g:Et,b:ut}=je;if(qe)x[0]=Mt,x[1]=Et,x[2]=ut,x[3]=ht,P.clearBufferuiv(P.COLOR,0,x);else E[0]=Mt,E[1]=Et,E[2]=ut,E[3]=ht,P.clearBufferiv(P.COLOR,0,E)}else te|=P.COLOR_BUFFER_BIT}if(j)te|=P.DEPTH_BUFFER_BIT;if(ae)te|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);P.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Se,!1),i.removeEventListener("webglcontextrestored",we,!1),i.removeEventListener("webglcontextcreationerror",Qe,!1),Ge.dispose(),Je.dispose(),We.dispose(),N.dispose(),A.dispose(),Me.dispose(),dt.dispose(),vt.dispose(),ue.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Gn),Oe.removeEventListener("sessionend",Zs),ai.stop()};function Se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let I=rt.autoReset,j=Ne.enabled,ae=Ne.autoUpdate,te=Ne.needsUpdate,Q=Ne.type;Y(),rt.autoReset=I,Ne.enabled=j,Ne.autoUpdate=ae,Ne.needsUpdate=te,Ne.type=Q}function Qe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function et(I){let j=I.target;j.removeEventListener("dispose",et),St(j)}function St(I){Jt(I),We.remove(I)}function Jt(I){let j=We.get(I).programs;if(j!==void 0){if(j.forEach(function(ae){ue.releaseProgram(ae)}),I.isShaderMaterial)ue.releaseShaderCache(I)}}this.renderBufferDirect=function(I,j,ae,te,Q,He){if(j===null)j=Te;let qe=Q.isMesh&&Q.matrixWorld.determinant()<0,je=ba(I,j,ae,te,Q);ye.setMaterial(te,qe);let ht=ae.index,Mt=1;if(te.wireframe===!0){if(ht=pe.getWireframeAttribute(ae),ht===void 0)return;Mt=2}let Et=ae.drawRange,ut=ae.attributes.position,It=Et.start*Mt,Lt=(Et.start+Et.count)*Mt;if(He!==null)It=Math.max(It,He.start*Mt),Lt=Math.min(Lt,(He.start+He.count)*Mt);if(ht!==null)It=Math.max(It,0),Lt=Math.min(Lt,ht.count);else if(ut!==void 0&&ut!==null)It=Math.max(It,0),Lt=Math.min(Lt,ut.count);let Nt=Lt-It;if(Nt<0||Nt===1/0)return;dt.setup(Q,te,je,ae,ht);let pn,Ut=ze;if(ht!==null)pn=ee.get(ht),Ut=Ue,Ut.setIndex(pn);if(Q.isMesh)if(te.wireframe===!0)ye.setLineWidth(te.wireframeLinewidth*re()),Ut.setMode(P.LINES);else Ut.setMode(P.TRIANGLES);else if(Q.isLine){let ft=te.linewidth;if(ft===void 0)ft=1;if(ye.setLineWidth(ft*re()),Q.isLineSegments)Ut.setMode(P.LINES);else if(Q.isLineLoop)Ut.setMode(P.LINE_LOOP);else Ut.setMode(P.LINE_STRIP)}else if(Q.isPoints)Ut.setMode(P.POINTS);else if(Q.isSprite)Ut.setMode(P.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Ut.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(!oe.get("WEBGL_multi_draw")){let{_multiDrawStarts:ft,_multiDrawCounts:kn,_multiDrawCount:Ft}=Q,wn=ht?ee.get(ht).bytesPerElement:1,ci=We.get(te).currentProgram.getUniforms();for(let un=0;un<Ft;un++)ci.setValue(P,"_gl_DrawID",un),Ut.render(ft[un]/wn,kn[un])}else Ut.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)Ut.renderInstances(It,Nt,Q.count);else if(ae.isInstancedBufferGeometry){let ft=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,kn=Math.min(ae.instanceCount,ft);Ut.renderInstances(It,Nt,kn)}else Ut.render(It,Nt)};function rn(I,j,ae){if(I.transparent===!0&&I.side===2&&I.forceSinglePass===!1)I.side=1,I.needsUpdate=!0,gs(I,j,ae),I.side=0,I.needsUpdate=!0,gs(I,j,ae),I.side=2;else gs(I,j,ae)}this.compile=function(I,j,ae=null){if(ae===null)ae=I;if(M=Je.get(ae),M.init(j),R.push(M),ae.traverseVisible(function(Q){if(Q.isLight&&Q.layers.test(j.layers)){if(M.pushLight(Q),Q.castShadow)M.pushShadow(Q)}}),I!==ae)I.traverseVisible(function(Q){if(Q.isLight&&Q.layers.test(j.layers)){if(M.pushLight(Q),Q.castShadow)M.pushShadow(Q)}});M.setupLights();let te=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let He=Q.material;if(He)if(Array.isArray(He))for(let qe=0;qe<He.length;qe++){let je=He[qe];rn(je,ae,Q),te.add(je)}else rn(He,ae,Q),te.add(He)}),R.pop(),M=null,te},this.compileAsync=function(I,j,ae=null){let te=this.compile(I,j,ae);return new Promise((Q)=>{function He(){if(te.forEach(function(qe){if(We.get(qe).currentProgram.isReady())te.delete(qe)}),te.size===0){Q(I);return}setTimeout(He,10)}if(oe.get("KHR_parallel_shader_compile")!==null)He();else setTimeout(He,10)})};let Ot=null;function Jn(I){if(Ot)Ot(I)}function Gn(){ai.stop()}function Zs(){ai.start()}let ai=new Tu;if(ai.setAnimationLoop(Jn),typeof self<"u")ai.setContext(self);this.setAnimationLoop=function(I){Ot=I,Oe.setAnimationLoop(I),I===null?ai.stop():ai.start()},Oe.addEventListener("sessionstart",Gn),Oe.addEventListener("sessionend",Zs),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(Oe.enabled===!0&&Oe.isPresenting===!0){if(Oe.cameraAutoUpdate===!0)Oe.updateCamera(j);j=Oe.getCamera()}if(I.isScene===!0)I.onBeforeRender(S,I,j,w);if(M=Je.get(I,R.length),M.init(j),R.push(M),Xe.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ve.setFromProjectionMatrix(Xe),it=this.localClippingEnabled,be=_t.init(this.clippingPlanes,it),b=Ge.get(I,_.length),b.init(),_.push(b),Oe.enabled===!0&&Oe.isPresenting===!0){let He=S.xr.getDepthSensingMesh();if(He!==null)js(He,j,-1/0,S.sortObjects)}if(js(I,j,0,S.sortObjects),b.finish(),S.sortObjects===!0)b.sort(le,Ke);if(z=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,z)nt.addToRenderList(b,I);if(this.info.render.frame++,be===!0)_t.beginShadows();let ae=M.state.shadowsArray;if(Ne.render(ae,I,j),be===!0)_t.endShadows();if(this.info.autoReset===!0)this.info.reset();let te=b.opaque,Q=b.transmissive;if(M.setupLights(),j.isArrayCamera){let He=j.cameras;if(Q.length>0)for(let qe=0,je=He.length;qe<je;qe++){let ht=He[qe];eo(te,Q,I,ht)}if(z)nt.render(I);for(let qe=0,je=He.length;qe<je;qe++){let ht=He[qe];Qr(b,I,ht,ht.viewport)}}else{if(Q.length>0)eo(te,Q,I,j);if(z)nt.render(I);Qr(b,I,j)}if(w!==null)Le.updateMultisampleRenderTarget(w),Le.updateRenderTargetMipmap(w);if(I.isScene===!0)I.onAfterRender(S,I,j);if(dt.resetDefaultState(),Z=-1,y=null,R.pop(),R.length>0){if(M=R[R.length-1],be===!0)_t.setGlobalState(S.clippingPlanes,M.state.camera)}else M=null;if(_.pop(),_.length>0)b=_[_.length-1];else b=null};function js(I,j,ae,te){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD){if(I.autoUpdate===!0)I.update(j)}else if(I.isLight){if(M.pushLight(I),I.castShadow)M.pushShadow(I)}else if(I.isSprite){if(!I.frustumCulled||ve.intersectsSprite(I)){if(te)de.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Xe);let qe=Me.update(I),je=I.material;if(je.visible)b.push(I,qe,je,ae,de.z,null)}}else if(I.isMesh||I.isLine||I.isPoints){if(!I.frustumCulled||ve.intersectsObject(I)){let qe=Me.update(I),je=I.material;if(te){if(I.boundingSphere!==void 0){if(I.boundingSphere===null)I.computeBoundingSphere();de.copy(I.boundingSphere.center)}else{if(qe.boundingSphere===null)qe.computeBoundingSphere();de.copy(qe.boundingSphere.center)}de.applyMatrix4(I.matrixWorld).applyMatrix4(Xe)}if(Array.isArray(je)){let ht=qe.groups;for(let Mt=0,Et=ht.length;Mt<Et;Mt++){let ut=ht[Mt],It=je[ut.materialIndex];if(It&&It.visible)b.push(I,qe,It,ae,de.z,ut)}}else if(je.visible)b.push(I,qe,je,ae,de.z,null)}}}let He=I.children;for(let qe=0,je=He.length;qe<je;qe++)js(He[qe],j,ae,te)}function Qr(I,j,ae,te){let{opaque:Q,transmissive:He,transparent:qe}=I;if(M.setupLightsView(ae),be===!0)_t.setGlobalState(S.clippingPlanes,ae);if(te)ye.viewport(C.copy(te));if(Q.length>0)li(Q,j,ae);if(He.length>0)li(He,j,ae);if(qe.length>0)li(qe,j,ae);ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function eo(I,j,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[te.id]===void 0)M.state.transmissionRenderTarget[te.id]=new Hi(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace});let He=M.state.transmissionRenderTarget[te.id],qe=te.viewport||C;He.setSize(qe.z,qe.w);let je=S.getRenderTarget();if(S.setRenderTarget(He),S.getClearColor(se),ge=S.getClearAlpha(),ge<1)S.setClearColor(16777215,0.5);if(S.clear(),z)nt.render(ae);let ht=S.toneMapping;S.toneMapping=0;let Mt=te.viewport;if(te.viewport!==void 0)te.viewport=void 0;if(M.setupLightsView(te),be===!0)_t.setGlobalState(S.clippingPlanes,te);if(li(I,ae,te),Le.updateMultisampleRenderTarget(He),Le.updateRenderTargetMipmap(He),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ut=0,It=j.length;ut<It;ut++){let Lt=j[ut],{object:Nt,geometry:pn,material:Ut,group:ft}=Lt;if(Ut.side===2&&Nt.layers.test(te.layers)){let kn=Ut.side;Ut.side=1,Ut.needsUpdate=!0,ms(Nt,ae,te,pn,Ut,ft),Ut.side=kn,Ut.needsUpdate=!0,Et=!0}}if(Et===!0)Le.updateMultisampleRenderTarget(He),Le.updateRenderTargetMipmap(He)}if(S.setRenderTarget(je),S.setClearColor(se,ge),Mt!==void 0)te.viewport=Mt;S.toneMapping=ht}function li(I,j,ae){let te=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,He=I.length;Q<He;Q++){let qe=I[Q],{object:je,geometry:ht}=qe,Mt=te===null?qe.material:te,Et=qe.group;if(je.layers.test(ae.layers))ms(je,j,ae,ht,Mt,Et)}}function ms(I,j,ae,te,Q,He){if(I.onBeforeRender(S,j,ae,te,Q,He),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(S,j,ae,te,I,He),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1)Q.side=1,Q.needsUpdate=!0,S.renderBufferDirect(ae,j,te,Q,I,He),Q.side=0,Q.needsUpdate=!0,S.renderBufferDirect(ae,j,te,Q,I,He),Q.side=2;else S.renderBufferDirect(ae,j,te,Q,I,He);I.onAfterRender(S,j,ae,te,Q,He)}function gs(I,j,ae){if(j.isScene!==!0)j=Te;let te=We.get(I),Q=M.state.lights,He=M.state.shadowsArray,qe=Q.state.version,je=ue.getParameters(I,Q.state,He,j,ae),ht=ue.getProgramCacheKey(je),Mt=te.programs;if(te.environment=I.isMeshStandardMaterial?j.environment:null,te.fog=j.fog,te.envMap=(I.isMeshStandardMaterial?A:N).get(I.envMap||te.environment),te.envMapRotation=te.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,Mt===void 0)I.addEventListener("dispose",et),Mt=new Map,te.programs=Mt;let Et=Mt.get(ht);if(Et!==void 0){if(te.currentProgram===Et&&te.lightsStateVersion===qe)return Qs(I,je),Et}else je.uniforms=ue.getUniforms(I),I.onBeforeCompile(je,S),Et=ue.acquireProgram(je,ht),Mt.set(ht,Et),te.uniforms=je.uniforms;let ut=te.uniforms;if(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)ut.clippingPlanes=_t.uniform;if(Qs(I,je),te.needsLights=va(I),te.lightsStateVersion=qe,te.needsLights)ut.ambientLightColor.value=Q.state.ambient,ut.lightProbe.value=Q.state.probe,ut.directionalLights.value=Q.state.directional,ut.directionalLightShadows.value=Q.state.directionalShadow,ut.spotLights.value=Q.state.spot,ut.spotLightShadows.value=Q.state.spotShadow,ut.rectAreaLights.value=Q.state.rectArea,ut.ltc_1.value=Q.state.rectAreaLTC1,ut.ltc_2.value=Q.state.rectAreaLTC2,ut.pointLights.value=Q.state.point,ut.pointLightShadows.value=Q.state.pointShadow,ut.hemisphereLights.value=Q.state.hemi,ut.directionalShadowMap.value=Q.state.directionalShadowMap,ut.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ut.spotShadowMap.value=Q.state.spotShadowMap,ut.spotLightMatrix.value=Q.state.spotLightMatrix,ut.spotLightMap.value=Q.state.spotLightMap,ut.pointShadowMap.value=Q.state.pointShadowMap,ut.pointShadowMatrix.value=Q.state.pointShadowMatrix;return te.currentProgram=Et,te.uniformsList=null,Et}function ys(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Ir.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Qs(I,j){let ae=We.get(I);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.batchingColor=j.batchingColor,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.instancingMorph=j.instancingMorph,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function ba(I,j,ae,te,Q){if(j.isScene!==!0)j=Te;Le.resetTextureUnits();let He=j.fog,qe=te.isMeshStandardMaterial?j.environment:null,je=w===null?S.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:"srgb-linear",ht=(te.isMeshStandardMaterial?A:N).get(te.envMap||qe),Mt=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Et=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ut=!!ae.morphAttributes.position,It=!!ae.morphAttributes.normal,Lt=!!ae.morphAttributes.color,Nt=0;if(te.toneMapped){if(w===null||w.isXRRenderTarget===!0)Nt=S.toneMapping}let pn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ut=pn!==void 0?pn.length:0,ft=We.get(te),kn=M.state.lights;if(be===!0){if(it===!0||I!==y){let kt=I===y&&te.id===Z;_t.setState(te,I,kt)}}let Ft=!1;if(te.version===ft.__version){if(ft.needsLights&&ft.lightsStateVersion!==kn.state.version)Ft=!0;else if(ft.outputColorSpace!==je)Ft=!0;else if(Q.isBatchedMesh&&ft.batching===!1)Ft=!0;else if(!Q.isBatchedMesh&&ft.batching===!0)Ft=!0;else if(Q.isBatchedMesh&&ft.batchingColor===!0&&Q.colorTexture===null)Ft=!0;else if(Q.isBatchedMesh&&ft.batchingColor===!1&&Q.colorTexture!==null)Ft=!0;else if(Q.isInstancedMesh&&ft.instancing===!1)Ft=!0;else if(!Q.isInstancedMesh&&ft.instancing===!0)Ft=!0;else if(Q.isSkinnedMesh&&ft.skinning===!1)Ft=!0;else if(!Q.isSkinnedMesh&&ft.skinning===!0)Ft=!0;else if(Q.isInstancedMesh&&ft.instancingColor===!0&&Q.instanceColor===null)Ft=!0;else if(Q.isInstancedMesh&&ft.instancingColor===!1&&Q.instanceColor!==null)Ft=!0;else if(Q.isInstancedMesh&&ft.instancingMorph===!0&&Q.morphTexture===null)Ft=!0;else if(Q.isInstancedMesh&&ft.instancingMorph===!1&&Q.morphTexture!==null)Ft=!0;else if(ft.envMap!==ht)Ft=!0;else if(te.fog===!0&&ft.fog!==He)Ft=!0;else if(ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==_t.numPlanes||ft.numIntersection!==_t.numIntersection))Ft=!0;else if(ft.vertexAlphas!==Mt)Ft=!0;else if(ft.vertexTangents!==Et)Ft=!0;else if(ft.morphTargets!==ut)Ft=!0;else if(ft.morphNormals!==It)Ft=!0;else if(ft.morphColors!==Lt)Ft=!0;else if(ft.toneMapping!==Nt)Ft=!0;else if(ft.morphTargetsCount!==Ut)Ft=!0}else Ft=!0,ft.__version=te.version;let wn=ft.currentProgram;if(Ft===!0)wn=gs(te,j,Q);let ci=!1,un=!1,mi=!1,Vt=wn.getUniforms(),Dn=ft.uniforms;if(ye.useProgram(wn.program))ci=!0,un=!0,mi=!0;if(te.id!==Z)Z=te.id,un=!0;if(ci||y!==I){if(ye.buffers.depth.getReversed())st.copy(I.projectionMatrix),Lf(st),Ff(st),Vt.setValue(P,"projectionMatrix",st);else Vt.setValue(P,"projectionMatrix",I.projectionMatrix);Vt.setValue(P,"viewMatrix",I.matrixWorldInverse);let gn=Vt.map.cameraPosition;if(gn!==void 0)gn.setValue(P,k.setFromMatrixPosition(I.matrixWorld));if(Pe.logarithmicDepthBuffer)Vt.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2));if(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)Vt.setValue(P,"isOrthographic",I.isOrthographicCamera===!0);if(y!==I)y=I,un=!0,mi=!0}if(Q.isSkinnedMesh){Vt.setOptional(P,Q,"bindMatrix"),Vt.setOptional(P,Q,"bindMatrixInverse");let kt=Q.skeleton;if(kt){if(kt.boneTexture===null)kt.computeBoneTexture();Vt.setValue(P,"boneTexture",kt.boneTexture,Le)}}if(Q.isBatchedMesh){if(Vt.setOptional(P,Q,"batchingTexture"),Vt.setValue(P,"batchingTexture",Q._matricesTexture,Le),Vt.setOptional(P,Q,"batchingIdTexture"),Vt.setValue(P,"batchingIdTexture",Q._indirectTexture,Le),Vt.setOptional(P,Q,"batchingColorTexture"),Q._colorsTexture!==null)Vt.setValue(P,"batchingColorTexture",Q._colorsTexture,Le)}let wi=ae.morphAttributes;if(wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)ot.update(Q,ae,wn);if(un||ft.receiveShadow!==Q.receiveShadow)ft.receiveShadow=Q.receiveShadow,Vt.setValue(P,"receiveShadow",Q.receiveShadow);if(te.isMeshGouraudMaterial&&te.envMap!==null)Dn.envMap.value=ht,Dn.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1;if(te.isMeshStandardMaterial&&te.envMap===null&&j.environment!==null)Dn.envMapIntensity.value=j.environmentIntensity;if(un){if(Vt.setValue(P,"toneMappingExposure",S.toneMappingExposure),ft.needsLights)er(Dn,mi);if(He&&te.fog===!0)Ye.refreshFogUniforms(Dn,He);Ye.refreshMaterialUniforms(Dn,te,Ae,ce,M.state.transmissionRenderTarget[I.id]),Ir.upload(P,ys(ft),Dn,Le)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0)Ir.upload(P,ys(ft),Dn,Le),te.uniformsNeedUpdate=!1;if(te.isSpriteMaterial)Vt.setValue(P,"center",Q.center);if(Vt.setValue(P,"modelViewMatrix",Q.modelViewMatrix),Vt.setValue(P,"normalMatrix",Q.normalMatrix),Vt.setValue(P,"modelMatrix",Q.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let kt=te.uniformsGroups;for(let gn=0,An=kt.length;gn<An;gn++){let Yi=kt[gn];vt.update(Yi,wn),vt.bind(Yi,wn)}}return wn}function er(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function va(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}if(this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,j,ae){We.get(I.texture).__webglTexture=j,We.get(I.depthTexture).__webglTexture=ae;let te=We.get(I);if(te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ae===void 0,!te.__autoAllocateDepthBuffer){if(oe.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(I,j){let ae=We.get(I);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ae=0){w=I,U=j,O=ae;let te=!0,Q=null,He=!1,qe=!1;if(I){let ht=We.get(I);if(ht.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(P.FRAMEBUFFER,null),te=!1;else if(ht.__webglFramebuffer===void 0)Le.setupRenderTarget(I);else if(ht.__hasExternalTextures)Le.rebindTextures(I,We.get(I.texture).__webglTexture,We.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ut=I.depthTexture;if(ht.__boundDepthTexture!==ut){if(ut!==null&&We.has(ut)&&(I.width!==ut.image.width||I.height!==ut.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(I)}}let Mt=I.texture;if(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)qe=!0;let Et=We.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget){if(Array.isArray(Et[j]))Q=Et[j][ae];else Q=Et[j];He=!0}else if(I.samples>0&&Le.useMultisampledRTT(I)===!1)Q=We.get(I).__webglMultisampledFramebuffer;else if(Array.isArray(Et))Q=Et[ae];else Q=Et;C.copy(I.viewport),F.copy(I.scissor),ne=I.scissorTest}else C.copy(Re).multiplyScalar(Ae).floor(),F.copy(lt).multiplyScalar(Ae).floor(),ne=xt;if(ye.bindFramebuffer(P.FRAMEBUFFER,Q)&&te)ye.drawBuffers(I,Q);if(ye.viewport(C),ye.scissor(F),ye.setScissorTest(ne),He){let ht=We.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht.__webglTexture,ae)}else if(qe){let ht=We.get(I.texture),Mt=j||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ht.__webglTexture,ae||0,Mt)}Z=-1},this.readRenderTargetPixels=function(I,j,ae,te,Q,He,qe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=We.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0)je=je[qe];if(je){ye.bindFramebuffer(P.FRAMEBUFFER,je);try{let ht=I.texture,{format:Mt,type:Et}=ht;if(!Pe.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=I.width-te&&(ae>=0&&ae<=I.height-Q))P.readPixels(j,ae,te,Q,pt.convert(Mt),pt.convert(Et),He)}finally{let ht=w!==null?We.get(w).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(I,j,ae,te,Q,He,qe){if(!(I&&I.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=We.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0)je=je[qe];if(je){let ht=I.texture,{format:Mt,type:Et}=ht;if(!Pe.textureFormatReadable(Mt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Et))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=I.width-te&&(ae>=0&&ae<=I.height-Q)){ye.bindFramebuffer(P.FRAMEBUFFER,je);let ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.bufferData(P.PIXEL_PACK_BUFFER,He.byteLength,P.STREAM_READ),P.readPixels(j,ae,te,Q,pt.convert(Mt),pt.convert(Et),0);let It=w!==null?We.get(w).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,It);let Lt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await If(P,Lt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,He),P.deleteBuffer(ut),P.deleteSync(Lt),He}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,j=null,ae=0){if(I.isTexture!==!0)Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1];let te=Math.pow(2,-ae),Q=Math.floor(I.image.width*te),He=Math.floor(I.image.height*te),qe=j!==null?j.x:0,je=j!==null?j.y:0;Le.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,ae,0,0,qe,je,Q,He),ye.unbindTexture()},this.copyTextureToTexture=function(I,j,ae=null,te=null,Q=0){if(I.isTexture!==!0)Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,I=arguments[1],j=arguments[2],Q=arguments[3]||0,ae=null;let He,qe,je,ht,Mt,Et,ut,It,Lt,Nt=I.isCompressedTexture?I.mipmaps[Q]:I.image;if(ae!==null)He=ae.max.x-ae.min.x,qe=ae.max.y-ae.min.y,je=ae.isBox3?ae.max.z-ae.min.z:1,ht=ae.min.x,Mt=ae.min.y,Et=ae.isBox3?ae.min.z:0;else He=Nt.width,qe=Nt.height,je=Nt.depth||1,ht=0,Mt=0,Et=0;if(te!==null)ut=te.x,It=te.y,Lt=te.z;else ut=0,It=0,Lt=0;let pn=pt.convert(j.format),Ut=pt.convert(j.type),ft;if(j.isData3DTexture)Le.setTexture3D(j,0),ft=P.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)Le.setTexture2DArray(j,0),ft=P.TEXTURE_2D_ARRAY;else Le.setTexture2D(j,0),ft=P.TEXTURE_2D;P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,j.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,j.unpackAlignment);let kn=P.getParameter(P.UNPACK_ROW_LENGTH),Ft=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wn=P.getParameter(P.UNPACK_SKIP_PIXELS),ci=P.getParameter(P.UNPACK_SKIP_ROWS),un=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Nt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Nt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,Mt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Et);let mi=I.isDataArrayTexture||I.isData3DTexture,Vt=j.isDataArrayTexture||j.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Dn=We.get(I),wi=We.get(j),kt=We.get(Dn.__renderTarget),gn=We.get(wi.__renderTarget);ye.bindFramebuffer(P.READ_FRAMEBUFFER,kt.__webglFramebuffer),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let An=0;An<je;An++){if(mi)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.get(I).__webglTexture,Q,Et+An);if(I.isDepthTexture){if(Vt)P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.get(j).__webglTexture,Q,Lt+An);P.blitFramebuffer(ht,Mt,He,qe,ut,It,He,qe,P.DEPTH_BUFFER_BIT,P.NEAREST)}else if(Vt)P.copyTexSubImage3D(ft,Q,ut,It,Lt+An,ht,Mt,He,qe);else P.copyTexSubImage2D(ft,Q,ut,It,Lt+An,ht,Mt,He,qe)}ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Vt)if(I.isDataTexture||I.isData3DTexture)P.texSubImage3D(ft,Q,ut,It,Lt,He,qe,je,pn,Ut,Nt.data);else if(j.isCompressedArrayTexture)P.compressedTexSubImage3D(ft,Q,ut,It,Lt,He,qe,je,pn,Nt.data);else P.texSubImage3D(ft,Q,ut,It,Lt,He,qe,je,pn,Ut,Nt);else if(I.isDataTexture)P.texSubImage2D(P.TEXTURE_2D,Q,ut,It,He,qe,pn,Ut,Nt.data);else if(I.isCompressedTexture)P.compressedTexSubImage2D(P.TEXTURE_2D,Q,ut,It,Nt.width,Nt.height,pn,Nt.data);else P.texSubImage2D(P.TEXTURE_2D,Q,ut,It,He,qe,pn,Ut,Nt);if(P.pixelStorei(P.UNPACK_ROW_LENGTH,kn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ft),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ci),P.pixelStorei(P.UNPACK_SKIP_IMAGES,un),Q===0&&j.generateMipmaps)P.generateMipmap(ft);ye.unbindTexture()},this.copyTextureToTexture3D=function(I,j,ae=null,te=null,Q=0){if(I.isTexture!==!0)Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,te=arguments[1]||null,I=arguments[2],j=arguments[3],Q=arguments[4]||0;return Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,j,ae,te,Q)},this.initRenderTarget=function(I){if(We.get(I).__webglFramebuffer===void 0)Le.setupRenderTarget(I)},this.initTexture=function(I){if(I.isCubeTexture)Le.setTextureCube(I,0);else if(I.isData3DTexture)Le.setTexture3D(I,0);else if(I.isDataArrayTexture||I.isCompressedArrayTexture)Le.setTexture2DArray(I,0);else Le.setTexture2D(I,0);ye.unbindTexture()},this.resetState=function(){U=0,O=0,w=null,ye.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(t),i.unpackColorSpace=Pt._getUnpackColorSpace()}}class sa{constructor(t,i=1,s=1000){this.isFog=!0,this.name="",this.color=new De(t),this.near=i,this.far=s}clone(){return new sa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Wr extends Bt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){if(super.copy(t,i),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);if(this.fog!==null)i.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)i.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)i.object.backgroundIntensity=this.backgroundIntensity;if(i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)i.object.environmentIntensity=this.environmentIntensity;return i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Vr{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=i.array[s+o];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Xn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Xn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var En=new B;class is{constructor(t,i,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyMatrix4(t),this.setXYZ(i,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.applyNormalMatrix(t),this.setXYZ(i,En.x,En.y,En.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)En.fromBufferAttribute(this,i),En.transformDirection(t),this.setXYZ(i,En.x,En.y,En.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];if(this.normalized)s=ii(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Yt(s,this.array);return this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){if(this.normalized)i=Yt(i,this.array);return this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){if(this.normalized)i=Yt(i,this.array);return this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){if(this.normalized)i=Yt(i,this.array);return this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){if(this.normalized)i=Yt(i,this.array);return this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];if(this.normalized)i=ii(i,this.array);return i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)i=ii(i,this.array);return i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)i=ii(i,this.array);return i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)i=ii(i,this.array);return i}setXY(t,i,s){if(t=t*this.data.stride+this.offset,this.normalized)i=Yt(i,this.array),s=Yt(s,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,o){if(t=t*this.data.stride+this.offset,this.normalized)i=Yt(i,this.array),s=Yt(s,this.array),o=Yt(o,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)i=Yt(i,this.array),s=Yt(s,this.array),o=Yt(o,this.array),a=Yt(a,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return new Kt(new this.array.constructor(i),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new is(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Xs extends Bn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Ls,Mr=new B,Fs=new B,Ds=new B,Os=new Ce,br=new Ce,zu=new bt,Oo=new B,vr=new B,No=new B,Oh=new Ce,yl=new Ce,Nh=new Ce;class Xr extends Bt{constructor(t=new Xs){super();if(this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new qt;let i=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new Vr(i,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new is(s,3,0,!1)),Ls.setAttribute("uv",new is(s,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new Ce(0.5,0.5)}raycast(t,i){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Fs.setFromMatrixScale(this.matrixWorld),zu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Fs.multiplyScalar(-Ds.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;Uo(Oo.set(-0.5,-0.5,0),Ds,l,Fs,o,a),Uo(vr.set(0.5,-0.5,0),Ds,l,Fs,o,a),Uo(No.set(0.5,0.5,0),Ds,l,Fs,o,a),Oh.set(0,0),yl.set(1,0),Nh.set(1,1);let h=t.ray.intersectTriangle(Oo,vr,No,!1,Mr);if(h===null){if(Uo(vr.set(-0.5,0.5,0),Ds,l,Fs,o,a),yl.set(0,1),h=t.ray.intersectTriangle(Oo,No,vr,!1,Mr),h===null)return}let c=t.ray.origin.distanceTo(Mr);if(c<t.near||c>t.far)return;i.push({distance:c,point:Mr.clone(),uv:Vn.getInterpolation(Mr,Oo,vr,No,Oh,yl,Nh,new Ce),face:null,object:this})}copy(t,i){if(super.copy(t,i),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function Uo(t,i,s,o,a,l){if(Os.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)br.x=l*Os.x-a*Os.y,br.y=a*Os.x+l*Os.y;else br.copy(Os);t.copy(i),t.x+=br.x,t.y+=br.y,t.applyMatrix4(zu)}var Uh=new B,Hh=new Gt,Bh=new Gt,Ay=new B,zh=new bt,Ho=new B,_l=new qn,Gh=new bt,xl=new Gr;class Vl extends ie{constructor(t,i){super(t,i);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new In;this.boundingBox.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new qn;this.boundingSphere.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,Ho),this.boundingSphere.expandByPoint(Ho)}copy(t,i){if(super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,i){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(_l.copy(this.boundingSphere),_l.applyMatrix4(o),t.ray.intersectsSphere(_l)===!1)return;if(Gh.copy(o).invert(),xl.copy(t.ray).applyMatrix4(Gh),this.boundingBox!==null){if(xl.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,i,xl)}getVertexPosition(t,i){return super.getVertexPosition(t,i),this.applyBoneTransform(t,i),i}bind(t,i){if(this.skeleton=t,i===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld;this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Gt,i=this.geometry.attributes.skinWeight;for(let s=0,o=i.count;s<o;s++){t.fromBufferAttribute(i,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);i.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){let s=this.skeleton,o=this.geometry;Hh.fromBufferAttribute(o.attributes.skinIndex,t),Bh.fromBufferAttribute(o.attributes.skinWeight,t),Uh.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let a=0;a<4;a++){let l=Bh.getComponent(a);if(l!==0){let h=Hh.getComponent(a);zh.multiplyMatrices(s.bones[h].matrixWorld,s.boneInverses[h]),i.addScaledVector(Ay.copy(Uh).applyMatrix4(zh),l)}}return i.applyMatrix4(this.bindMatrixInverse)}}class ra extends Bt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Xl extends tn{constructor(t=null,i=1,s=1,o,a,l,h,c,d=1003,u=1003,p,f){super(null,l,h,c,d,u,o,a,p,f);this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var kh=new bt,Ry=new bt;class oa{constructor(t=[],i=[]){this.uuid=Xn(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let s=new bt;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,i=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let h=t[a]?t[a].matrixWorld:Ry;kh.multiplyMatrices(h,i[a]),kh.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new oa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let s=new Xl(i,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=s,this}getBoneByName(t){for(let i=0,s=this.bones.length;i<s;i++){let o=this.bones[i];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,i){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=i[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new ra;this.bones.push(l),this.boneInverses.push(new bt().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,s=this.boneInverses;for(let o=0,a=i.length;o<a;o++){let l=i[o];t.bones.push(l.uuid);let h=s[o];t.boneInverses.push(h.toArray())}return t}}class ks extends Kt{constructor(t,i,s,o=1){super(t,i,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Ns=new bt,Wh=new bt,Bo=[],Vh=new In,Cy=new bt,Er=new ie,Sr=new qn;class Ht extends ie{constructor(t,i,s){super(t,i);this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,Cy)}computeBoundingBox(){let t=this.geometry,i=this.count;if(this.boundingBox===null)this.boundingBox=new In;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Ns),Vh.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Vh)}computeBoundingSphere(){let t=this.geometry,i=this.count;if(this.boundingSphere===null)this.boundingSphere=new qn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,Ns),Sr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Sr)}copy(t,i){if(super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let s=i.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let h=0;h<s.length;h++)s[h]=o[l+h]}raycast(t,i){let s=this.matrixWorld,o=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Sr.copy(this.boundingSphere),Sr.applyMatrix4(s),t.ray.intersectsSphere(Sr)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,Ns),Wh.multiplyMatrices(s,Ns),Er.matrixWorld=Wh,Er.raycast(t,Bo);for(let l=0,h=Bo.length;l<h;l++){let c=Bo[l];c.instanceId=a,c.object=this,i.push(c)}Bo.length=0}}setColorAt(t,i){if(this.instanceColor===null)this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3);i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){let s=i.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new Xl(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let d=0;d<s.length;d++)l+=s[d];let h=this.geometry.morphTargetsRelative?1:1-l,c=o*t;a[c]=h,a.set(s,c+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class aa extends Bn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var $o=new B,Jo=new B,Xh=new bt,Tr=new Gr,zo=new qn,Ml=new B,Yh=new B;class Yr extends Bt{constructor(t=new qt,i=new aa){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[0];for(let o=1,a=i.count;o<a;o++)$o.fromBufferAttribute(i,o-1),Jo.fromBufferAttribute(i,o),s[o]=s[o-1],s[o]+=$o.distanceTo(Jo);t.setAttribute("lineDistance",new Rt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(zo.copy(s.boundingSphere),zo.applyMatrix4(o),zo.radius+=a,t.ray.intersectsSphere(zo)===!1)return;Xh.copy(o).invert(),Tr.copy(t.ray).applyMatrix4(Xh);let h=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=h*h,d=this.isLineSegments?2:1,u=s.index,f=s.attributes.position;if(u!==null){let m=Math.max(0,l.start),x=Math.min(u.count,l.start+l.count);for(let E=m,b=x-1;E<b;E+=d){let M=u.getX(E),_=u.getX(E+1),R=Go(this,t,Tr,c,M,_);if(R)i.push(R)}if(this.isLineLoop){let E=u.getX(x-1),b=u.getX(m),M=Go(this,t,Tr,c,E,b);if(M)i.push(M)}}else{let m=Math.max(0,l.start),x=Math.min(f.count,l.start+l.count);for(let E=m,b=x-1;E<b;E+=d){let M=Go(this,t,Tr,c,E,E+1);if(M)i.push(M)}if(this.isLineLoop){let E=Go(this,t,Tr,c,x-1,m);if(E)i.push(E)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let h=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}}function Go(t,i,s,o,a,l){let h=t.geometry.attributes.position;if($o.fromBufferAttribute(h,a),Jo.fromBufferAttribute(h,l),s.distanceSqToSegment($o,Jo,Ml,Yh)>o)return;Ml.applyMatrix4(t.matrixWorld);let d=i.ray.origin.distanceTo(Ml);if(d<i.near||d>i.far)return;return{distance:d,point:Yh.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var qh=new B,Kh=new B;class Yl extends Yr{constructor(t,i){super(t,i);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[];for(let o=0,a=i.count;o<a;o+=2)qh.fromBufferAttribute(i,o),Kh.fromBufferAttribute(i,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+qh.distanceTo(Kh);t.setAttribute("lineDistance",new Rt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ql extends Yr{constructor(t,i){super(t,i);this.isLineLoop=!0,this.type="LineLoop"}}class os extends Bn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var $h=new bt,Al=new Gr,ko=new qn,Wo=new B;class as extends Bt{constructor(t=new qt,i=new os){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(ko.copy(s.boundingSphere),ko.applyMatrix4(o),ko.radius+=a,t.ray.intersectsSphere(ko)===!1)return;$h.copy(o).invert(),Al.copy(t.ray).applyMatrix4($h);let h=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=h*h,d=s.index,p=s.attributes.position;if(d!==null){let f=Math.max(0,l.start),m=Math.min(d.count,l.start+l.count);for(let x=f,E=m;x<E;x++){let b=d.getX(x);Wo.fromBufferAttribute(p,b),Jh(Wo,b,c,o,t,i,this)}}else{let f=Math.max(0,l.start),m=Math.min(p.count,l.start+l.count);for(let x=f,E=m;x<E;x++)Wo.fromBufferAttribute(p,x),Jh(Wo,x,c,o,t,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let h=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}}function Jh(t,i,s,o,a,l,h){let c=Al.distanceSqToPoint(t);if(c<s){let d=new B;Al.closestPointToPoint(t,d),d.applyMatrix4(o);let u=a.ray.origin.distanceTo(d);if(u<a.near||u>a.far)return;l.push({distance:u,distanceToRay:Math.sqrt(c),point:d,index:i,face:null,faceIndex:null,barycoord:null,object:h})}}class Gi extends tn{constructor(t,i,s,o,a,l,h,c,d){super(t,i,s,o,a,l,h,c,d);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){let s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],s,o=this.getPoint(0),a=0;i.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),i.push(a),o=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){let s=this.getLengths(),o=0,a=s.length,l;if(i)l=i;else l=t*s[a-1];let h=0,c=a-1,d;while(h<=c)if(o=Math.floor(h+(c-h)/2),d=s[o]-l,d<0)h=o+1;else if(d>0)c=o-1;else{c=o;break}if(o=c,s[o]===l)return o/(a-1);let u=s[o],f=s[o+1]-u,m=(l-u)/f;return(o+m)/(a-1)}getTangent(t,i){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),h=this.getPoint(a),c=i||(l.isVector2?new Ce:new B);return c.copy(h).sub(l).normalize(),c}getTangentAt(t,i){let s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i){let s=new B,o=[],a=[],l=[],h=new B,c=new bt;for(let m=0;m<=t;m++){let x=m/t;o[m]=this.getTangentAt(x,new B)}a[0]=new B,l[0]=new B;let d=Number.MAX_VALUE,u=Math.abs(o[0].x),p=Math.abs(o[0].y),f=Math.abs(o[0].z);if(u<=d)d=u,s.set(1,0,0);if(p<=d)d=p,s.set(0,1,0);if(f<=d)s.set(0,0,1);h.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],h),l[0].crossVectors(o[0],a[0]);for(let m=1;m<=t;m++){if(a[m]=a[m-1].clone(),l[m]=l[m-1].clone(),h.crossVectors(o[m-1],o[m]),h.length()>Number.EPSILON){h.normalize();let x=Math.acos(an(o[m-1].dot(o[m]),-1,1));a[m].applyMatrix4(c.makeRotationAxis(h,x))}l[m].crossVectors(o[m],a[m])}if(i===!0){let m=Math.acos(an(a[0].dot(a[t]),-1,1));if(m/=t,o[0].dot(h.crossVectors(a[0],a[t]))>0)m=-m;for(let x=1;x<=t;x++)a[x].applyMatrix4(c.makeRotationAxis(o[x],m*x)),l[x].crossVectors(o[x],a[x])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class la extends ri{constructor(t=0,i=0,s=1,o=1,a=0,l=Math.PI*2,h=!1,c=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=h,this.aRotation=c}getPoint(t,i=new Ce){let s=i,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let h=this.aStartAngle+t*a,c=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=c-this.aX,m=d-this.aY;c=f*u-m*p+this.aX,d=f*p+m*u+this.aY}return s.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gu extends la{constructor(t,i,s,o,a,l){super(t,i,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Kl(){let t=0,i=0,s=0,o=0;function a(l,h,c,d){t=l,i=c,s=-3*l+3*h-2*c-d,o=2*l-2*h+c+d}return{initCatmullRom:function(l,h,c,d,u){a(h,c,u*(c-l),u*(d-h))},initNonuniformCatmullRom:function(l,h,c,d,u,p,f){let m=(h-l)/u-(c-l)/(u+p)+(c-h)/p,x=(c-h)/p-(d-h)/(p+f)+(d-c)/f;m*=p,x*=p,a(h,c,m,x)},calc:function(l){let h=l*l,c=h*l;return t+i*l+s*h+o*c}}}var Vo=new B,bl=new Kl,vl=new Kl,El=new Kl;class ca extends ri{constructor(t=[],i=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=o}getPoint(t,i=new B){let s=i,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,h=Math.floor(l),c=l-h;if(this.closed)h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a;else if(c===0&&h===a-1)h=a-2,c=1;let d,u;if(this.closed||h>0)d=o[(h-1)%a];else Vo.subVectors(o[0],o[1]).add(o[0]),d=Vo;let p=o[h%a],f=o[(h+1)%a];if(this.closed||h+2<a)u=o[(h+2)%a];else Vo.subVectors(o[a-1],o[a-2]).add(o[a-1]),u=Vo;if(this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?0.5:0.25,x=Math.pow(d.distanceToSquared(p),m),E=Math.pow(p.distanceToSquared(f),m),b=Math.pow(f.distanceToSquared(u),m);if(E<0.0001)E=1;if(x<0.0001)x=E;if(b<0.0001)b=E;bl.initNonuniformCatmullRom(d.x,p.x,f.x,u.x,x,E,b),vl.initNonuniformCatmullRom(d.y,p.y,f.y,u.y,x,E,b),El.initNonuniformCatmullRom(d.z,p.z,f.z,u.z,x,E,b)}else if(this.curveType==="catmullrom")bl.initCatmullRom(d.x,p.x,f.x,u.x,this.tension),vl.initCatmullRom(d.y,p.y,f.y,u.y,this.tension),El.initCatmullRom(d.z,p.z,f.z,u.z,this.tension);return s.set(bl.calc(c),vl.calc(c),El.calc(c)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new B().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zh(t,i,s,o,a){let l=(o-i)*0.5,h=(a-s)*0.5,c=t*t,d=t*c;return(2*s-2*o+l+h)*d+(-3*s+3*o-2*l-h)*c+l*t+s}function Py(t,i){let s=1-t;return s*s*i}function Iy(t,i){return 2*(1-t)*t*i}function Ly(t,i){return t*t*i}function Lr(t,i,s,o){return Py(t,i)+Iy(t,s)+Ly(t,o)}function Fy(t,i){let s=1-t;return s*s*s*i}function Dy(t,i){let s=1-t;return 3*s*s*t*i}function Oy(t,i){return 3*(1-t)*t*t*i}function Ny(t,i){return t*t*t*i}function Fr(t,i,s,o,a){return Fy(t,i)+Dy(t,s)+Oy(t,o)+Ny(t,a)}class $l extends ri{constructor(t=new Ce,i=new Ce,s=new Ce,o=new Ce){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new Ce){let s=i,o=this.v0,a=this.v1,l=this.v2,h=this.v3;return s.set(Fr(t,o.x,a.x,l.x,h.x),Fr(t,o.y,a.y,l.y,h.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ku extends ri{constructor(t=new B,i=new B,s=new B,o=new B){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new B){let s=i,o=this.v0,a=this.v1,l=this.v2,h=this.v3;return s.set(Fr(t,o.x,a.x,l.x,h.x),Fr(t,o.y,a.y,l.y,h.y),Fr(t,o.z,a.z,l.z,h.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jl extends ri{constructor(t=new Ce,i=new Ce){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Ce){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Ce){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wu extends ri{constructor(t=new B,i=new B){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new B){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new B){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends ri{constructor(t=new Ce,i=new Ce,s=new Ce){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Ce){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(Lr(t,o.x,a.x,l.x),Lr(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jl extends ri{constructor(t=new B,i=new B,s=new B){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new B){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(Lr(t,o.x,a.x,l.x),Lr(t,o.y,a.y,l.y),Lr(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ql extends ri{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Ce){let s=i,o=this.points,a=(o.length-1)*t,l=Math.floor(a),h=a-l,c=o[l===0?l:l-1],d=o[l],u=o[l>o.length-2?o.length-1:l+1],p=o[l>o.length-3?o.length-1:l+2];return s.set(Zh(h,c.x,d.x,u.x,p.x),Zh(h,c.y,d.y,u.y,p.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new Ce().fromArray(o))}return this}}var Zo=Object.freeze({__proto__:null,ArcCurve:Gu,CatmullRomCurve3:ca,CubicBezierCurve:$l,CubicBezierCurve3:ku,EllipseCurve:la,LineCurve:Jl,LineCurve3:Wu,QuadraticBezierCurve:Zl,QuadraticBezierCurve3:jl,SplineCurve:Ql});class Vu extends ri{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[s](i,t))}return this}getPoint(t,i){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,h=this.curves[a],c=h.getLength(),d=c===0?0:1-l/c;return h.getPointAt(d,i)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],i=0;for(let s=0,o=this.curves.length;s<o;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));if(this.autoClose)i.push(i[0]);return i}getPoints(t=12){let i=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,c=l.getPoints(h);for(let d=0;d<c.length;d++){let u=c[d];if(s&&s.equals(u))continue;i.push(u),s=u}}if(this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0]))i.push(i[0]);return i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){let o=this.curves[i];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(new Zo[o.type]().fromJSON(o))}return this}}class jo extends Vu{constructor(t){super();if(this.type="Path",this.currentPoint=new Ce,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){let s=new Jl(this.currentPoint.clone(),new Ce(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,o){let a=new Zl(this.currentPoint.clone(),new Ce(t,i),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,i,s,o,a,l){let h=new $l(this.currentPoint.clone(),new Ce(t,i),new Ce(s,o),new Ce(a,l));return this.curves.push(h),this.currentPoint.set(a,l),this}splineThru(t){let i=[this.currentPoint.clone()].concat(t),s=new Ql(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+h,i+c,s,o,a,l),this}absarc(t,i,s,o,a,l){return this.absellipse(t,i,s,s,o,a,l),this}ellipse(t,i,s,o,a,l,h,c){let d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+d,i+u,s,o,a,l,h,c),this}absellipse(t,i,s,o,a,l,h,c){let d=new la(t,i,s,o,a,l,h,c);if(this.curves.length>0){let p=d.getPoint(0);if(!p.equals(this.currentPoint))this.lineTo(p.x,p.y)}this.curves.push(d);let u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class qr extends qt{constructor(t=[new Ce(0,-0.5),new Ce(0.5,0),new Ce(0,0.5)],i=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:s,phiLength:o},i=Math.floor(i),o=an(o,0,Math.PI*2);let a=[],l=[],h=[],c=[],d=[],u=1/i,p=new B,f=new Ce,m=new B,x=new B,E=new B,b=0,M=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:b=t[_+1].x-t[_].x,M=t[_+1].y-t[_].y,m.x=M*1,m.y=-b,m.z=M*0,E.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(E.x,E.y,E.z);break;default:b=t[_+1].x-t[_].x,M=t[_+1].y-t[_].y,m.x=M*1,m.y=-b,m.z=M*0,x.copy(m),m.x+=E.x,m.y+=E.y,m.z+=E.z,m.normalize(),c.push(m.x,m.y,m.z),E.copy(x)}for(let _=0;_<=i;_++){let R=s+_*u*o,S=Math.sin(R),D=Math.cos(R);for(let U=0;U<=t.length-1;U++){p.x=t[U].x*S,p.y=t[U].y,p.z=t[U].x*D,l.push(p.x,p.y,p.z),f.x=_/i,f.y=U/(t.length-1),h.push(f.x,f.y);let O=c[3*U+0]*S,w=c[3*U+1],Z=c[3*U+0]*D;d.push(O,w,Z)}}for(let _=0;_<i;_++)for(let R=0;R<t.length-1;R++){let S=R+_*t.length,D=S,U=S+t.length,O=S+t.length+1,w=S+1;a.push(D,U,w),a.push(O,w,U)}this.setIndex(a),this.setAttribute("position",new Rt(l,3)),this.setAttribute("uv",new Rt(h,2)),this.setAttribute("normal",new Rt(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.points,t.segments,t.phiStart,t.phiLength)}}class Ys extends qr{constructor(t=1,i=1,s=4,o=8){let a=new jo;a.absarc(0,-i/2,t,Math.PI*1.5,0),a.absarc(0,i/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:s,radialSegments:o}}static fromJSON(t){return new Ys(t.radius,t.length,t.capSegments,t.radialSegments)}}class Kr extends qt{constructor(t=1,i=32,s=0,o=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:o},i=Math.max(3,i);let a=[],l=[],h=[],c=[],d=new B,u=new Ce;l.push(0,0,0),h.push(0,0,1),c.push(0.5,0.5);for(let p=0,f=3;p<=i;p++,f+=3){let m=s+p/i*o;d.x=t*Math.cos(m),d.y=t*Math.sin(m),l.push(d.x,d.y,d.z),h.push(0,0,1),u.x=(l[f]/t+1)/2,u.y=(l[f+1]/t+1)/2,c.push(u.x,u.y)}for(let p=1;p<=i;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sn extends qt{constructor(t=1,i=1,s=1,o=32,a=1,l=!1,h=0,c=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:h,thetaLength:c};let d=this;o=Math.floor(o),a=Math.floor(a);let u=[],p=[],f=[],m=[],x=0,E=[],b=s/2,M=0;if(_(),l===!1){if(t>0)R(!0);if(i>0)R(!1)}this.setIndex(u),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(m,2));function _(){let S=new B,D=new B,U=0,O=(i-t)/s;for(let w=0;w<=a;w++){let Z=[],y=w/a,C=y*(i-t)+t;for(let F=0;F<=o;F++){let ne=F/o,se=ne*c+h,ge=Math.sin(se),Ee=Math.cos(se);D.x=C*ge,D.y=-y*s+b,D.z=C*Ee,p.push(D.x,D.y,D.z),S.set(ge,O,Ee).normalize(),f.push(S.x,S.y,S.z),m.push(ne,1-y),Z.push(x++)}E.push(Z)}for(let w=0;w<o;w++)for(let Z=0;Z<a;Z++){let y=E[Z][w],C=E[Z+1][w],F=E[Z+1][w+1],ne=E[Z][w+1];if(t>0||Z!==0)u.push(y,C,ne),U+=3;if(i>0||Z!==a-1)u.push(C,F,ne),U+=3}d.addGroup(M,U,0),M+=U}function R(S){let D=x,U=new Ce,O=new B,w=0,Z=S===!0?t:i,y=S===!0?1:-1;for(let F=1;F<=o;F++)p.push(0,b*y,0),f.push(0,y,0),m.push(0.5,0.5),x++;let C=x;for(let F=0;F<=o;F++){let se=F/o*c+h,ge=Math.cos(se),Ee=Math.sin(se);O.x=Z*Ee,O.y=b*y,O.z=Z*ge,p.push(O.x,O.y,O.z),f.push(0,y,0),U.x=ge*0.5+0.5,U.y=Ee*0.5*y+0.5,m.push(U.x,U.y),x++}for(let F=0;F<o;F++){let ne=D+F,se=C+F;if(S===!0)u.push(se,se+1,ne);else u.push(se+1,se,ne);w+=3}d.addGroup(M,w,S===!0?1:2),M+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $r extends sn{constructor(t=1,i=1,s=32,o=1,a=!1,l=0,h=Math.PI*2){super(0,t,i,s,o,a,l,h);this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:h}}static fromJSON(t){return new $r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ec extends qt{constructor(t=[],i=[],s=1,o=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:o};let a=[],l=[];if(h(o),d(s),u(),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(a.slice(),3)),this.setAttribute("uv",new Rt(l,2)),o===0)this.computeVertexNormals();else this.normalizeNormals();function h(_){let R=new B,S=new B,D=new B;for(let U=0;U<i.length;U+=3)m(i[U+0],R),m(i[U+1],S),m(i[U+2],D),c(R,S,D,_)}function c(_,R,S,D){let U=D+1,O=[];for(let w=0;w<=U;w++){O[w]=[];let Z=_.clone().lerp(S,w/U),y=R.clone().lerp(S,w/U),C=U-w;for(let F=0;F<=C;F++)if(F===0&&w===U)O[w][F]=Z;else O[w][F]=Z.clone().lerp(y,F/C)}for(let w=0;w<U;w++)for(let Z=0;Z<2*(U-w)-1;Z++){let y=Math.floor(Z/2);if(Z%2===0)f(O[w][y+1]),f(O[w+1][y]),f(O[w][y]);else f(O[w][y+1]),f(O[w+1][y+1]),f(O[w+1][y])}}function d(_){let R=new B;for(let S=0;S<a.length;S+=3)R.x=a[S+0],R.y=a[S+1],R.z=a[S+2],R.normalize().multiplyScalar(_),a[S+0]=R.x,a[S+1]=R.y,a[S+2]=R.z}function u(){let _=new B;for(let R=0;R<a.length;R+=3){_.x=a[R+0],_.y=a[R+1],_.z=a[R+2];let S=b(_)/2/Math.PI+0.5,D=M(_)/Math.PI+0.5;l.push(S,1-D)}x(),p()}function p(){for(let _=0;_<l.length;_+=6){let R=l[_+0],S=l[_+2],D=l[_+4],U=Math.max(R,S,D),O=Math.min(R,S,D);if(U>0.9&&O<0.1){if(R<0.2)l[_+0]+=1;if(S<0.2)l[_+2]+=1;if(D<0.2)l[_+4]+=1}}}function f(_){a.push(_.x,_.y,_.z)}function m(_,R){let S=_*3;R.x=t[S+0],R.y=t[S+1],R.z=t[S+2]}function x(){let _=new B,R=new B,S=new B,D=new B,U=new Ce,O=new Ce,w=new Ce;for(let Z=0,y=0;Z<a.length;Z+=9,y+=6){_.set(a[Z+0],a[Z+1],a[Z+2]),R.set(a[Z+3],a[Z+4],a[Z+5]),S.set(a[Z+6],a[Z+7],a[Z+8]),U.set(l[y+0],l[y+1]),O.set(l[y+2],l[y+3]),w.set(l[y+4],l[y+5]),D.copy(_).add(R).add(S).divideScalar(3);let C=b(D);E(U,y+0,_,C),E(O,y+2,R,C),E(w,y+4,S,C)}}function E(_,R,S,D){if(D<0&&_.x===1)l[R]=_.x-1;if(S.x===0&&S.z===0)l[R]=D/2/Math.PI+0.5}function b(_){return Math.atan2(_.z,-_.x)}function M(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.vertices,t.indices,t.radius,t.details)}}class ha extends jo{constructor(t){super(t);this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let i=[];for(let s=0,o=this.holes.length;s<o;s++)i[s]=this.holes[s].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,s=this.holes.length;i<s;i++){let o=this.holes[i];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(new jo().fromJSON(o))}return this}}var Uy={triangulate:function(t,i,s=2){let o=i&&i.length,a=o?i[0]*s:t.length,l=Xu(t,0,a,s,!0),h=[];if(!l||l.next===l.prev)return h;let c,d,u,p,f,m,x;if(o)l=ky(t,i,l,s);if(t.length>80*s){c=u=t[0],d=p=t[1];for(let E=s;E<a;E+=s){if(f=t[E],m=t[E+1],f<c)c=f;if(m<d)d=m;if(f>u)u=f;if(m>p)p=m}x=Math.max(u-c,p-d),x=x!==0?32767/x:0}return Ur(l,h,s,c,d,x,0),h}};function Xu(t,i,s,o,a){let l,h;if(a===Qy(t,i,s,o)>0)for(l=i;l<s;l+=o)h=jh(l,t[l],t[l+1],h);else for(l=s-o;l>=i;l-=o)h=jh(l,t[l],t[l+1],h);if(h&&ua(h,h.next))Br(h),h=h.next;return h}function ss(t,i){if(!t)return t;if(!i)i=t;let s=t,o;do if(o=!1,!s.steiner&&(ua(s,s.next)||Zt(s.prev,s,s.next)===0)){if(Br(s),s=i=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==i);return i}function Ur(t,i,s,o,a,l,h){if(!t)return;if(!h&&l)qy(t,o,a,l);let c=t,d,u;while(t.prev!==t.next){if(d=t.prev,u=t.next,l?By(t,o,a,l):Hy(t)){i.push(d.i/s|0),i.push(t.i/s|0),i.push(u.i/s|0),Br(t),t=u.next,c=u.next;continue}if(t=u,t===c){if(!h)Ur(ss(t),i,s,o,a,l,1);else if(h===1)t=zy(ss(t),i,s),Ur(t,i,s,o,a,l,2);else if(h===2)Gy(t,i,s,o,a,l);break}}}function Hy(t){let i=t.prev,s=t,o=t.next;if(Zt(i,s,o)>=0)return!1;let a=i.x,l=s.x,h=o.x,c=i.y,d=s.y,u=o.y,p=a<l?a<h?a:h:l<h?l:h,f=c<d?c<u?c:u:d<u?d:u,m=a>l?a>h?a:h:l>h?l:h,x=c>d?c>u?c:u:d>u?d:u,E=o.next;while(E!==i){if(E.x>=p&&E.x<=m&&E.y>=f&&E.y<=x&&Hs(a,c,l,d,h,u,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function By(t,i,s,o){let a=t.prev,l=t,h=t.next;if(Zt(a,l,h)>=0)return!1;let c=a.x,d=l.x,u=h.x,p=a.y,f=l.y,m=h.y,x=c<d?c<u?c:u:d<u?d:u,E=p<f?p<m?p:m:f<m?f:m,b=c>d?c>u?c:u:d>u?d:u,M=p>f?p>m?p:m:f>m?f:m,_=Rl(x,E,i,s,o),R=Rl(b,M,i,s,o),{prevZ:S,nextZ:D}=t;while(S&&S.z>=_&&D&&D.z<=R){if(S.x>=x&&S.x<=b&&S.y>=E&&S.y<=M&&S!==a&&S!==h&&Hs(c,p,d,f,u,m,S.x,S.y)&&Zt(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,D.x>=x&&D.x<=b&&D.y>=E&&D.y<=M&&D!==a&&D!==h&&Hs(c,p,d,f,u,m,D.x,D.y)&&Zt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}while(S&&S.z>=_){if(S.x>=x&&S.x<=b&&S.y>=E&&S.y<=M&&S!==a&&S!==h&&Hs(c,p,d,f,u,m,S.x,S.y)&&Zt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(D&&D.z<=R){if(D.x>=x&&D.x<=b&&D.y>=E&&D.y<=M&&D!==a&&D!==h&&Hs(c,p,d,f,u,m,D.x,D.y)&&Zt(D.prev,D,D.next)>=0)return!1;D=D.nextZ}return!0}function zy(t,i,s){let o=t;do{let a=o.prev,l=o.next.next;if(!ua(a,l)&&Yu(a,o,o.next,l)&&Hr(a,l)&&Hr(l,a))i.push(a.i/s|0),i.push(o.i/s|0),i.push(l.i/s|0),Br(o),Br(o.next),o=t=l;o=o.next}while(o!==t);return ss(o)}function Gy(t,i,s,o,a,l){let h=t;do{let c=h.next.next;while(c!==h.prev){if(h.i!==c.i&&Jy(h,c)){let d=qu(h,c);h=ss(h,h.next),d=ss(d,d.next),Ur(h,i,s,o,a,l,0),Ur(d,i,s,o,a,l,0);return}c=c.next}h=h.next}while(h!==t)}function ky(t,i,s,o){let a=[],l,h,c,d,u;for(l=0,h=i.length;l<h;l++){if(c=i[l]*o,d=l<h-1?i[l+1]*o:t.length,u=Xu(t,c,d,o,!1),u===u.next)u.steiner=!0;a.push($y(u))}a.sort(Wy);for(l=0;l<a.length;l++)s=Vy(a[l],s);return s}function Wy(t,i){return t.x-i.x}function Vy(t,i){let s=Xy(t,i);if(!s)return i;let o=qu(s,t);return ss(o,o.next),ss(s,s.next)}function Xy(t,i){let s=i,o=-1/0,a,{x:l,y:h}=t;do{if(h<=s.y&&h>=s.next.y&&s.next.y!==s.y){let m=s.x+(h-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(m<=l&&m>o){if(o=m,a=s.x<s.next.x?s:s.next,m===l)return a}}s=s.next}while(s!==i);if(!a)return null;let c=a,d=a.x,u=a.y,p=1/0,f;s=a;do{if(l>=s.x&&s.x>=d&&l!==s.x&&Hs(h<u?l:o,h,d,u,h<u?o:l,h,s.x,s.y)){if(f=Math.abs(h-s.y)/(l-s.x),Hr(s,t)&&(f<p||f===p&&(s.x>a.x||s.x===a.x&&Yy(a,s))))a=s,p=f}s=s.next}while(s!==c);return a}function Yy(t,i){return Zt(t.prev,t,i.prev)<0&&Zt(i.next,t,t.next)<0}function qy(t,i,s,o){let a=t;do{if(a.z===0)a.z=Rl(a.x,a.y,i,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,Ky(a)}function Ky(t){let i,s,o,a,l,h,c,d,u=1;do{s=t,t=null,l=null,h=0;while(s){h++,o=s,c=0;for(i=0;i<u;i++)if(c++,o=o.nextZ,!o)break;d=u;while(c>0||d>0&&o){if(c!==0&&(d===0||!o||s.z<=o.z))a=s,s=s.nextZ,c--;else a=o,o=o.nextZ,d--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,u*=2}while(h>1);return t}function Rl(t,i,s,o,a){return t=(t-s)*a|0,i=(i-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t|i<<1}function $y(t){let i=t,s=t;do{if(i.x<s.x||i.x===s.x&&i.y<s.y)s=i;i=i.next}while(i!==t);return s}function Hs(t,i,s,o,a,l,h,c){return(a-h)*(i-c)>=(t-h)*(l-c)&&(t-h)*(o-c)>=(s-h)*(i-c)&&(s-h)*(l-c)>=(a-h)*(o-c)}function Jy(t,i){return t.next.i!==i.i&&t.prev.i!==i.i&&!Zy(t,i)&&(Hr(t,i)&&Hr(i,t)&&jy(t,i)&&(Zt(t.prev,t,i.prev)||Zt(t,i.prev,i))||ua(t,i)&&Zt(t.prev,t,t.next)>0&&Zt(i.prev,i,i.next)>0)}function Zt(t,i,s){return(i.y-t.y)*(s.x-i.x)-(i.x-t.x)*(s.y-i.y)}function ua(t,i){return t.x===i.x&&t.y===i.y}function Yu(t,i,s,o){let a=Yo(Zt(t,i,s)),l=Yo(Zt(t,i,o)),h=Yo(Zt(s,o,t)),c=Yo(Zt(s,o,i));if(a!==l&&h!==c)return!0;if(a===0&&Xo(t,s,i))return!0;if(l===0&&Xo(t,o,i))return!0;if(h===0&&Xo(s,t,o))return!0;if(c===0&&Xo(s,i,o))return!0;return!1}function Xo(t,i,s){return i.x<=Math.max(t.x,s.x)&&i.x>=Math.min(t.x,s.x)&&i.y<=Math.max(t.y,s.y)&&i.y>=Math.min(t.y,s.y)}function Yo(t){return t>0?1:t<0?-1:0}function Zy(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&Yu(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1}function Hr(t,i){return Zt(t.prev,t,t.next)<0?Zt(t,i,t.next)>=0&&Zt(t,t.prev,i)>=0:Zt(t,i,t.prev)<0||Zt(t,t.next,i)<0}function jy(t,i){let s=t,o=!1,a=(t.x+i.x)/2,l=(t.y+i.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function qu(t,i){let s=new Cl(t.i,t.x,t.y),o=new Cl(i.i,i.x,i.y),a=t.next,l=i.prev;return t.next=i,i.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function jh(t,i,s,o){let a=new Cl(t,i,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function Br(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Cl(t,i,s){this.i=t,this.x=i,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qy(t,i,s,o){let a=0;for(let l=i,h=s-o;l<s;l+=o)a+=(t[h]-t[l])*(t[l+1]+t[h+1]),h=l;return a}class Dr{static area(t){let i=t.length,s=0;for(let o=i-1,a=0;a<i;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return Dr.area(t)<0}static triangulateShape(t,i){let s=[],o=[],a=[];Qh(t),eu(s,t);let l=t.length;i.forEach(Qh);for(let c=0;c<i.length;c++)o.push(l),l+=i[c].length,eu(s,i[c]);let h=Uy.triangulate(s,o);for(let c=0;c<h.length;c+=3)a.push(h.slice(c,c+3));return a}}function Qh(t){let i=t.length;if(i>2&&t[i-1].equals(t[0]))t.pop()}function eu(t,i){for(let s=0;s<i.length;s++)t.push(i[s].x),t.push(i[s].y)}class da extends qt{constructor(t=new ha([new Ce(0.5,0.5),new Ce(-0.5,0.5),new Ce(-0.5,-0.5),new Ce(0.5,-0.5)]),i={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let h=0,c=t.length;h<c;h++){let d=t[h];l(d)}this.setAttribute("position",new Rt(o,3)),this.setAttribute("uv",new Rt(a,2)),this.computeVertexNormals();function l(h){let c=[],d=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,p=i.depth!==void 0?i.depth:1,f=i.bevelEnabled!==void 0?i.bevelEnabled:!0,m=i.bevelThickness!==void 0?i.bevelThickness:0.2,x=i.bevelSize!==void 0?i.bevelSize:m-0.1,E=i.bevelOffset!==void 0?i.bevelOffset:0,b=i.bevelSegments!==void 0?i.bevelSegments:3,M=i.extrudePath,_=i.UVGenerator!==void 0?i.UVGenerator:e_,R,S=!1,D,U,O,w;if(M)R=M.getSpacedPoints(u),S=!0,f=!1,D=M.computeFrenetFrames(u,!1),U=new B,O=new B,w=new B;if(!f)b=0,m=0,x=0,E=0;let Z=h.extractPoints(d),{shape:y,holes:C}=Z;if(!Dr.isClockWise(y)){y=y.reverse();for(let z=0,re=C.length;z<re;z++){let P=C[z];if(Dr.isClockWise(P))C[z]=P.reverse()}}let ne=Dr.triangulateShape(y,C),se=y;for(let z=0,re=C.length;z<re;z++){let P=C[z];y=y.concat(P)}function ge(z,re,P){if(!re)console.error("THREE.ExtrudeGeometry: vec does not exist");return z.clone().addScaledVector(re,P)}let Ee=y.length,ce=ne.length;function Ae(z,re,P){let xe,oe,Pe,ye=z.x-re.x,rt=z.y-re.y,We=P.x-z.x,Le=P.y-z.y,N=ye*ye+rt*rt,A=ye*Le-rt*We;if(Math.abs(A)>Number.EPSILON){let ee=Math.sqrt(N),pe=Math.sqrt(We*We+Le*Le),Me=re.x-rt/ee,ue=re.y+ye/ee,Ye=P.x-Le/pe,Ge=P.y+We/pe,Je=((Ye-Me)*Le-(Ge-ue)*We)/(ye*Le-rt*We);xe=Me+ye*Je-z.x,oe=ue+rt*Je-z.y;let _t=xe*xe+oe*oe;if(_t<=2)return new Ce(xe,oe);else Pe=Math.sqrt(_t/2)}else{let ee=!1;if(ye>Number.EPSILON){if(We>Number.EPSILON)ee=!0}else if(ye<-Number.EPSILON){if(We<-Number.EPSILON)ee=!0}else if(Math.sign(rt)===Math.sign(Le))ee=!0;if(ee)xe=-rt,oe=ye,Pe=Math.sqrt(N);else xe=ye,oe=rt,Pe=Math.sqrt(N/2)}return new Ce(xe/Pe,oe/Pe)}let le=[];for(let z=0,re=se.length,P=re-1,xe=z+1;z<re;z++,P++,xe++){if(P===re)P=0;if(xe===re)xe=0;le[z]=Ae(se[z],se[P],se[xe])}let Ke=[],Re,lt=le.concat();for(let z=0,re=C.length;z<re;z++){let P=C[z];Re=[];for(let xe=0,oe=P.length,Pe=oe-1,ye=xe+1;xe<oe;xe++,Pe++,ye++){if(Pe===oe)Pe=0;if(ye===oe)ye=0;Re[xe]=Ae(P[xe],P[Pe],P[ye])}Ke.push(Re),lt=lt.concat(Re)}for(let z=0;z<b;z++){let re=z/b,P=m*Math.cos(re*Math.PI/2),xe=x*Math.sin(re*Math.PI/2)+E;for(let oe=0,Pe=se.length;oe<Pe;oe++){let ye=ge(se[oe],le[oe],xe);st(ye.x,ye.y,-P)}for(let oe=0,Pe=C.length;oe<Pe;oe++){let ye=C[oe];Re=Ke[oe];for(let rt=0,We=ye.length;rt<We;rt++){let Le=ge(ye[rt],Re[rt],xe);st(Le.x,Le.y,-P)}}}let xt=x+E;for(let z=0;z<Ee;z++){let re=f?ge(y[z],lt[z],xt):y[z];if(!S)st(re.x,re.y,0);else O.copy(D.normals[0]).multiplyScalar(re.x),U.copy(D.binormals[0]).multiplyScalar(re.y),w.copy(R[0]).add(O).add(U),st(w.x,w.y,w.z)}for(let z=1;z<=u;z++)for(let re=0;re<Ee;re++){let P=f?ge(y[re],lt[re],xt):y[re];if(!S)st(P.x,P.y,p/u*z);else O.copy(D.normals[z]).multiplyScalar(P.x),U.copy(D.binormals[z]).multiplyScalar(P.y),w.copy(R[z]).add(O).add(U),st(w.x,w.y,w.z)}for(let z=b-1;z>=0;z--){let re=z/b,P=m*Math.cos(re*Math.PI/2),xe=x*Math.sin(re*Math.PI/2)+E;for(let oe=0,Pe=se.length;oe<Pe;oe++){let ye=ge(se[oe],le[oe],xe);st(ye.x,ye.y,p+P)}for(let oe=0,Pe=C.length;oe<Pe;oe++){let ye=C[oe];Re=Ke[oe];for(let rt=0,We=ye.length;rt<We;rt++){let Le=ge(ye[rt],Re[rt],xe);if(!S)st(Le.x,Le.y,p+P);else st(Le.x,Le.y+R[u-1].y,R[u-1].x+P)}}}ve(),be();function ve(){let z=o.length/3;if(f){let re=0,P=Ee*re;for(let xe=0;xe<ce;xe++){let oe=ne[xe];Xe(oe[2]+P,oe[1]+P,oe[0]+P)}re=u+b*2,P=Ee*re;for(let xe=0;xe<ce;xe++){let oe=ne[xe];Xe(oe[0]+P,oe[1]+P,oe[2]+P)}}else{for(let re=0;re<ce;re++){let P=ne[re];Xe(P[2],P[1],P[0])}for(let re=0;re<ce;re++){let P=ne[re];Xe(P[0]+Ee*u,P[1]+Ee*u,P[2]+Ee*u)}}s.addGroup(z,o.length/3-z,0)}function be(){let z=o.length/3,re=0;it(se,re),re+=se.length;for(let P=0,xe=C.length;P<xe;P++){let oe=C[P];it(oe,re),re+=oe.length}s.addGroup(z,o.length/3-z,1)}function it(z,re){let P=z.length;while(--P>=0){let xe=P,oe=P-1;if(oe<0)oe=z.length-1;for(let Pe=0,ye=u+b*2;Pe<ye;Pe++){let rt=Ee*Pe,We=Ee*(Pe+1),Le=re+xe+rt,N=re+oe+rt,A=re+oe+We,ee=re+xe+We;k(Le,N,A,ee)}}}function st(z,re,P){c.push(z),c.push(re),c.push(P)}function Xe(z,re,P){de(z),de(re),de(P);let xe=o.length/3,oe=_.generateTopUV(s,o,xe-3,xe-2,xe-1);Te(oe[0]),Te(oe[1]),Te(oe[2])}function k(z,re,P,xe){de(z),de(re),de(xe),de(re),de(P),de(xe);let oe=o.length/3,Pe=_.generateSideWallUV(s,o,oe-6,oe-3,oe-2,oe-1);Te(Pe[0]),Te(Pe[1]),Te(Pe[3]),Te(Pe[1]),Te(Pe[2]),Te(Pe[3])}function de(z){o.push(c[z*3+0]),o.push(c[z*3+1]),o.push(c[z*3+2])}function Te(z){a.push(z.x),a.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,s=this.parameters.options;return t_(i,s,t)}static fromJSON(t,i){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let h=i[t.shapes[a]];s.push(h)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new Zo[o.type]().fromJSON(o);return new da(s,t.options)}}var e_={generateTopUV:function(t,i,s,o,a){let l=i[s*3],h=i[s*3+1],c=i[o*3],d=i[o*3+1],u=i[a*3],p=i[a*3+1];return[new Ce(l,h),new Ce(c,d),new Ce(u,p)]},generateSideWallUV:function(t,i,s,o,a,l){let h=i[s*3],c=i[s*3+1],d=i[s*3+2],u=i[o*3],p=i[o*3+1],f=i[o*3+2],m=i[a*3],x=i[a*3+1],E=i[a*3+2],b=i[l*3],M=i[l*3+1],_=i[l*3+2];if(Math.abs(c-p)<Math.abs(h-u))return[new Ce(h,1-d),new Ce(u,1-f),new Ce(m,1-E),new Ce(b,1-_)];else return[new Ce(c,1-d),new Ce(p,1-f),new Ce(x,1-E),new Ce(M,1-_)]}};function t_(t,i,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},i),i.extrudePath!==void 0)s.options.extrudePath=i.extrudePath.toJSON();return s}class fa extends ec{constructor(t=1,i=0){let s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,a,t,i);this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new fa(t.radius,t.detail)}}class ls extends qt{constructor(t=1,i=32,s=16,o=0,a=Math.PI*2,l=0,h=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));let c=Math.min(l+h,Math.PI),d=0,u=[],p=new B,f=new B,m=[],x=[],E=[],b=[];for(let M=0;M<=s;M++){let _=[],R=M/s,S=0;if(M===0&&l===0)S=0.5/i;else if(M===s&&c===Math.PI)S=-0.5/i;for(let D=0;D<=i;D++){let U=D/i;p.x=-t*Math.cos(o+U*a)*Math.sin(l+R*h),p.y=t*Math.cos(l+R*h),p.z=t*Math.sin(o+U*a)*Math.sin(l+R*h),x.push(p.x,p.y,p.z),f.copy(p).normalize(),E.push(f.x,f.y,f.z),b.push(U+S,1-R),_.push(d++)}u.push(_)}for(let M=0;M<s;M++)for(let _=0;_<i;_++){let R=u[M][_+1],S=u[M][_],D=u[M+1][_],U=u[M+1][_+1];if(M!==0||l>0)m.push(R,S,U);if(M!==s-1||c<Math.PI)m.push(S,D,U)}this.setIndex(m),this.setAttribute("position",new Rt(x,3)),this.setAttribute("normal",new Rt(E,3)),this.setAttribute("uv",new Rt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kn extends qt{constructor(t=1,i=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=new B,p=new B,f=new B;for(let m=0;m<=s;m++)for(let x=0;x<=o;x++){let E=x/o*a,b=m/s*Math.PI*2;p.x=(t+i*Math.cos(b))*Math.cos(E),p.y=(t+i*Math.cos(b))*Math.sin(E),p.z=i*Math.sin(b),h.push(p.x,p.y,p.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),f.subVectors(p,u).normalize(),c.push(f.x,f.y,f.z),d.push(x/o),d.push(m/s)}for(let m=1;m<=s;m++)for(let x=1;x<=o;x++){let E=(o+1)*m+x-1,b=(o+1)*(m-1)+x-1,M=(o+1)*(m-1)+x,_=(o+1)*m+x;l.push(E,b,_),l.push(b,M,_)}this.setIndex(l),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pa extends qt{constructor(t=new jl(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),i=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(i,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let h=new B,c=new B,d=new Ce,u=new B,p=[],f=[],m=[],x=[];E(),this.setIndex(x),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(m,2));function E(){for(let R=0;R<i;R++)b(R);b(a===!1?i:0),_(),M()}function b(R){u=t.getPointAt(R/i,u);let S=l.normals[R],D=l.binormals[R];for(let U=0;U<=o;U++){let O=U/o*Math.PI*2,w=Math.sin(O),Z=-Math.cos(O);c.x=Z*S.x+w*D.x,c.y=Z*S.y+w*D.y,c.z=Z*S.z+w*D.z,c.normalize(),f.push(c.x,c.y,c.z),h.x=u.x+s*c.x,h.y=u.y+s*c.y,h.z=u.z+s*c.z,p.push(h.x,h.y,h.z)}}function M(){for(let R=1;R<=i;R++)for(let S=1;S<=o;S++){let D=(o+1)*(R-1)+(S-1),U=(o+1)*R+(S-1),O=(o+1)*R+S,w=(o+1)*(R-1)+S;x.push(D,U,w),x.push(U,O,w)}}function _(){for(let R=0;R<=i;R++)for(let S=0;S<=o;S++)d.x=R/i,d.y=S/o,m.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new pa(new Zo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _e extends Bn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ln extends _e{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+0.4*i)/(1-0.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function qo(t,i,s){if(!t||!s&&t.constructor===i)return t;if(typeof i.BYTES_PER_ELEMENT==="number")return new i(t);return Array.prototype.slice.call(t)}function n_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function i_(t){function i(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(i),o}function tu(t,i,s){let o=t.length,a=new t.constructor(o);for(let l=0,h=0;h!==o;++l){let c=s[l]*i;for(let d=0;d!==i;++d)a[h++]=t[c+d]}return a}function Ku(t,i,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let h=l[o];if(h===void 0)return;if(Array.isArray(h))do{if(h=l[o],h!==void 0)i.push(l.time),s.push.apply(s,h);l=t[a++]}while(l!==void 0);else if(h.toArray!==void 0)do{if(h=l[o],h!==void 0)i.push(l.time),h.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(h=l[o],h!==void 0)i.push(l.time),s.push(h);l=t[a++]}while(l!==void 0)}class cs{constructor(t,i,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new i.constructor(s),this.sampleValues=i,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,s=this._cachedIndex,o=i[s],a=i[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let h=s+2;;){if(o===void 0){if(t<a)break i;return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===h)break;if(a=o,o=i[++s],t<o)break e}l=i.length;break t}if(!(t>=a)){let h=i[1];if(t<h)s=2,a=h;for(let c=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===c)break;if(o=a,a=i[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let h=s+l>>>1;if(t<i[h])l=h;else s=h+1}if(o=i[s],a=i[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)i[l]=s[a+l];return i}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class $u extends cs{constructor(t,i,s,o){super(t,i,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,i,s){let o=this.parameterPositions,a=t-2,l=t+1,h=o[a],c=o[l];if(h===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,h=2*i-s;break;case 2402:a=o.length-2,h=i+o[a]-o[a+1];break;default:a=t,h=s}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,c=2*s-i;break;case 2402:l=1,c=s+o[1]-o[0];break;default:l=t-1,c=i}let d=(s-i)*0.5,u=this.valueSize;this._weightPrev=d/(i-h),this._weightNext=d/(c-s),this._offsetPrev=a*u,this._offsetNext=l*u}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,c=t*h,d=c-h,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(s-i)/(o-i),E=x*x,b=E*x,M=-f*b+2*f*E-f*x,_=(1+f)*b+(-1.5-2*f)*E+(-0.5+f)*x+1,R=(-1-m)*b+(1.5+m)*E+0.5*x,S=m*b-m*E;for(let D=0;D!==h;++D)a[D]=M*l[u+D]+_*l[d+D]+R*l[c+D]+S*l[p+D];return a}}class Ju extends cs{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,c=t*h,d=c-h,u=(s-i)/(o-i),p=1-u;for(let f=0;f!==h;++f)a[f]=l[d+f]*p+l[c+f]*u;return a}}class Zu extends cs{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class oi{constructor(t,i,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(i,this.TimeBufferType),this.values=qo(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,s;if(i.toJSON!==this.toJSON)s=i.toJSON(t);else{s={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Zu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ju(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $u(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let i;switch(t){case 2300:i=this.InterpolantFactoryMethodDiscrete;break;case 2301:i=this.InterpolantFactoryMethodLinear;break;case 2302:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]+=t}return this}scale(t){if(t!==1){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]*=t}return this}trim(t,i){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>i)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let h=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*h,l*h)}return this}validate(){let t=!0,i=this.getValueSize();if(i-Math.floor(i)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let h=0;h!==a;h++){let c=s[h];if(typeof c==="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,c),t=!1;break}if(l!==null&&l>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,c,l),t=!1;break}l=c}if(o!==void 0){if(n_(o))for(let h=0,c=o.length;h!==c;++h){let d=o[h];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,d),t=!1;break}}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let h=1;h<a;++h){let c=!1,d=t[h],u=t[h+1];if(d!==u&&(h!==1||d!==t[0]))if(!o){let p=h*s,f=p-s,m=p+s;for(let x=0;x!==s;++x){let E=i[p+x];if(E!==i[f+x]||E!==i[m+x]){c=!0;break}}}else c=!0;if(c){if(h!==l){t[l]=t[h];let p=h*s,f=l*s;for(let m=0;m!==s;++m)i[f+m]=i[p+m]}++l}}if(a>0){t[l]=t[a];for(let h=a*s,c=l*s,d=0;d!==s;++d)i[c+d]=i[h+d];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=i.slice(0,l*s);else this.times=t,this.values=i;return this}clone(){let t=this.times.slice(),i=this.values.slice(),o=new this.constructor(this.name,t,i);return o.createInterpolant=this.createInterpolant,o}}oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=2301;class hs extends oi{constructor(t,i,s){super(t,i,s)}}hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=2300;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;class tc extends oi{}tc.prototype.ValueTypeName="color";class Bi extends oi{}Bi.prototype.ValueTypeName="number";class ju extends cs{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,c=(s-i)/(o-i),d=t*h;for(let u=d+h;d!==u;d+=4)Tn.slerpFlat(a,0,l,d-h,l,d,c);return a}}class ki extends oi{InterpolantFactoryMethodLinear(t){return new ju(this.times,this.values,this.getValueSize(),t)}}ki.prototype.ValueTypeName="quaternion";ki.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends oi{constructor(t,i,s){super(t,i,s)}}us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=2300;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;class zi extends oi{}zi.prototype.ValueTypeName="vector";class nc{constructor(t="",i=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=i,this.blendMode=o,this.uuid=Xn(),this.duration<0)this.resetDuration()}static parse(t){let i=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,h=s.length;l!==h;++l)i.push(r_(s[l]).scale(o));let a=new this(t.name,t.duration,i,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let i=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:i,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)i.push(oi.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,i,s,o){let a=i.length,l=[];for(let h=0;h<a;h++){let c=[],d=[];c.push((h+a-1)%a,h,(h+1)%a),d.push(0,1,0);let u=i_(c);if(c=tu(c,1,u),d=tu(d,1,u),!o&&c[0]===0)c.push(a),d.push(d[0]);l.push(new Bi(".morphTargetInfluences["+i[h].name+"]",c,d).scale(1/s))}return new this(t,-1,l)}static findByName(t,i){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===i)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,i,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let h=0,c=t.length;h<c;h++){let d=t[h],u=d.name.match(a);if(u&&u.length>1){let p=u[1],f=o[p];if(!f)o[p]=f=[];f.push(d)}}let l=[];for(let h in o)l.push(this.CreateFromMorphTargetSequence(h,o[h],i,s));return l}static parseAnimation(t,i){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(p,f,m,x,E){if(m.length!==0){let b=[],M=[];if(Ku(m,b,M,x),b.length!==0)E.push(new p(f,b,M))}},o=[],a=t.name||"default",l=t.fps||30,h=t.blendMode,c=t.length||-1,d=t.hierarchy||[];for(let p=0;p<d.length;p++){let f=d[p].keys;if(!f||f.length===0)continue;if(f[0].morphTargets){let m={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let E=0;E<f[x].morphTargets.length;E++)m[f[x].morphTargets[E]]=-1;for(let E in m){let b=[],M=[];for(let _=0;_!==f[x].morphTargets.length;++_){let R=f[x];b.push(R.time),M.push(R.morphTarget===E?1:0)}o.push(new Bi(".morphTargetInfluence["+E+"]",b,M))}c=m.length*l}else{let m=".bones["+i[p].name+"]";s(zi,m+".position",f,"pos",o),s(ki,m+".quaternion",f,"rot",o),s(zi,m+".scale",f,"scl",o)}}if(o.length===0)return null;return new this(a,c,o,h)}resetDuration(){let t=this.tracks,i=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];i=Math.max(i,a.times[a.times.length-1])}return this.duration=i,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let i=0;i<this.tracks.length;i++)t=t&&this.tracks[i].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function s_(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bi;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return tc;case"quaternion":return ki;case"bool":case"boolean":return hs;case"string":return us}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function r_(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let i=s_(t.type);if(t.times===void 0){let s=[],o=[];Ku(t.keys,s,o,"value"),t.times=s,t.values=o}if(i.parse!==void 0)return i.parse(t);else return new i(t.name,t.times,t.values,t.interpolation)}var Ui={enabled:!1,files:{},add:function(t,i){if(this.enabled===!1)return;this.files[t]=i},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Qu{constructor(t,i,s){let o=this,a=!1,l=0,h=0,c=void 0,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(u){if(h++,a===!1){if(o.onStart!==void 0)o.onStart(u,l,h)}a=!0},this.itemEnd=function(u){if(l++,o.onProgress!==void 0)o.onProgress(u,l,h);if(l===h){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(u){if(o.onError!==void 0)o.onError(u)},this.resolveURL=function(u){if(c)return c(u);return u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return d.push(u,p),this},this.removeHandler=function(u){let p=d.indexOf(u);if(p!==-1)d.splice(p,2);return this},this.getHandler=function(u){for(let p=0,f=d.length;p<f;p+=2){let m=d[p],x=d[p+1];if(m.global)m.lastIndex=0;if(m.test(u))return x}return null}}}var o_=new Qu;class Wi{constructor(t){this.manager=t!==void 0?t:o_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let s=this;return new Promise(function(o,a){s.load(t,o,i,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi={};class ed extends Error{constructor(t,i){super(t);this.response=i}}class ma extends Wi{constructor(t){super(t)}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=Ui.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(i)i(a);this.manager.itemEnd(t)},0),a;if(vi[t]!==void 0){vi[t].push({onLoad:i,onProgress:s,onError:o});return}vi[t]=[],vi[t].push({onLoad:i,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),h=this.mimeType,c=this.responseType;fetch(l).then((d)=>{if(d.status===200||d.status===0){if(d.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;let u=vi[t],p=d.body.getReader(),f=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),m=f?parseInt(f):0,x=m!==0,E=0,b=new ReadableStream({start(M){_();function _(){p.read().then(({done:R,value:S})=>{if(R)M.close();else{E+=S.byteLength;let D=new ProgressEvent("progress",{lengthComputable:x,loaded:E,total:m});for(let U=0,O=u.length;U<O;U++){let w=u[U];if(w.onProgress)w.onProgress(D)}M.enqueue(S),_()}},(R)=>{M.error(R)})}}});return new Response(b)}else throw new ed(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then((d)=>{switch(c){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then((u)=>new DOMParser().parseFromString(u,h));case"json":return d.json();default:if(h===void 0)return d.text();else{let p=/charset="?([^;"\s]*)"?/i.exec(h),f=p&&p[1]?p[1].toLowerCase():void 0,m=new TextDecoder(f);return d.arrayBuffer().then((x)=>m.decode(x))}}}).then((d)=>{Ui.add(t,d);let u=vi[t];delete vi[t];for(let p=0,f=u.length;p<f;p++){let m=u[p];if(m.onLoad)m.onLoad(d)}}).catch((d)=>{let u=vi[t];if(u===void 0)throw this.manager.itemError(t),d;delete vi[t];for(let p=0,f=u.length;p<f;p++){let m=u[p];if(m.onError)m.onError(d)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class td extends Wi{constructor(t){super(t)}load(t,i,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=Ui.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l;let h=Or("img");function c(){if(u(),Ui.add(t,this),i)i(this);a.manager.itemEnd(t)}function d(p){if(u(),o)o(p);a.manager.itemError(t),a.manager.itemEnd(t)}function u(){h.removeEventListener("load",c,!1),h.removeEventListener("error",d,!1)}if(h.addEventListener("load",c,!1),h.addEventListener("error",d,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)h.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),h.src=t,h}}class ic extends Wi{constructor(t){super(t)}load(t,i,s,o){let a=new tn,l=new td(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(h){if(a.image=h,a.needsUpdate=!0,i!==void 0)i(a)},s,o),a}}class Jr extends Bt{constructor(t,i=1){super();this.isLight=!0,this.type="Light",this.color=new De(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let i=super.toJSON(t);if(i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0)i.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)i.object.distance=this.distance;if(this.angle!==void 0)i.object.angle=this.angle;if(this.decay!==void 0)i.object.decay=this.decay;if(this.penumbra!==void 0)i.object.penumbra=this.penumbra;if(this.shadow!==void 0)i.object.shadow=this.shadow.toJSON();if(this.target!==void 0)i.object.target=this.target.uuid;return i}}class sc extends Jr{constructor(t,i,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}var Sl=new bt,nu=new B,iu=new B;class ga{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let i=this.camera,s=this.matrix;nu.setFromMatrixPosition(t.matrixWorld),i.position.copy(nu),iu.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(iu),i.updateMatrixWorld(),Sl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nd extends ga{constructor(){super(new ln(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let i=this.camera,s=zs*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||i.far;if(s!==i.fov||o!==i.aspect||a!==i.far)i.fov=s,i.aspect=o,i.far=a,i.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class rc extends Jr{constructor(t,i,s=0,o=Math.PI/3,a=0,l=2){super(t,i);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new nd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var su=new bt,wr=new B,Tl=new B;class id extends ga{constructor(){super(new ln(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new Gt(2,1,1,1),new Gt(0,1,1,1),new Gt(3,1,1,1),new Gt(1,1,1,1),new Gt(3,0,1,1),new Gt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,i=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();wr.setFromMatrixPosition(t.matrixWorld),s.position.copy(wr),Tl.copy(s.position),Tl.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(Tl),s.updateMatrixWorld(),o.makeTranslation(-wr.x,-wr.y,-wr.z),su.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su)}}class ds extends Jr{constructor(t,i,s=0,o=2){super(t,i);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new id}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sd extends ga{constructor(){super(new kr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class qs extends Jr{constructor(t,i){super(t,i);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new sd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let i="";for(let s=0,o=t.length;s<o;s++)i+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(i))}catch(s){return i}}static extractUrlBase(t){let i=t.lastIndexOf("/");if(i===-1)return"./";return t.slice(0,i+1)}static resolveURL(t,i){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(i)&&/^\//.test(t))i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return i+t}}class oc extends Wi{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=Ui.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((d)=>{if(i)i(d);a.manager.itemEnd(t)}).catch((d)=>{if(o)o(d)});return}return setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l}let h={};h.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",h.headers=this.requestHeader;let c=fetch(t,h).then(function(d){return d.blob()}).then(function(d){return createImageBitmap(d,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(d){if(Ui.add(t,d),i)i(d);return a.manager.itemEnd(t),d}).catch(function(d){if(o)o(d);Ui.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});Ui.add(t,c),a.manager.itemStart(t)}}var ac="\\[\\]\\.:\\/",a_=new RegExp("["+ac+"]","g"),lc="[^"+ac+"]",l_="[^"+ac.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",lc),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),f_=new RegExp("^"+c_+h_+u_+d_+"$"),p_=["material","materials","bones","map"];class rd{constructor(t,i,s){let o=s||Wt.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,o)}getValue(t,i){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,i)}setValue(t,i){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].unbind()}}class Wt{constructor(t,i,s){this.path=i,this.parsedPath=s||Wt.parseTrackName(i),this.node=Wt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,s){if(!(t&&t.isAnimationObjectGroup))return new Wt(t,i,s);else return new Wt.Composite(t,i,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(t){let i=f_.exec(t);if(i===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(p_.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(i);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let h=a[l];if(h.name===i||h.uuid===i)return h;let c=s(h.children);if(c)return c}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[i++]=s[o]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=i;if(!t)t=Wt.findNode(this.rootNode,i.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let d=i.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===d){d=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(d!==void 0){if(t[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let l=t[o];if(l===void 0){let d=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+o+" but it wasn't found.",t);return}let h=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)h=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)h=this.Versioning.MatrixWorldNeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}c=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)c=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))c=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Wt.Composite=rd;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function cc(t,i){if(i===mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(i===zr||i===ta){let s=t.getIndex();if(s===null){let h=[],c=t.getAttribute("position");if(c!==void 0){for(let d=0;d<c.count;d++)h.push(d);t.setIndex(h),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(i===zr)for(let h=1;h<=o;h++)a.push(s.getX(0)),a.push(s.getX(h)),a.push(s.getX(h+1));else for(let h=0;h<o;h++)if(h%2===0)a.push(s.getX(h)),a.push(s.getX(h+1)),a.push(s.getX(h+2));else a.push(s.getX(h+2)),a.push(s.getX(h+1)),a.push(s.getX(h));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",i),t}class mc extends Wi{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new fd(i)}),this.register(function(i){return new pd(i)}),this.register(function(i){return new Ed(i)}),this.register(function(i){return new Sd(i)}),this.register(function(i){return new Td(i)}),this.register(function(i){return new gd(i)}),this.register(function(i){return new yd(i)}),this.register(function(i){return new _d(i)}),this.register(function(i){return new xd(i)}),this.register(function(i){return new dd(i)}),this.register(function(i){return new Md(i)}),this.register(function(i){return new md(i)}),this.register(function(i){return new vd(i)}),this.register(function(i){return new bd(i)}),this.register(function(i){return new hd(i)}),this.register(function(i){return new wd(i)}),this.register(function(i){return new Ad(i)})}load(t,i,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let d=fs.extractUrlBase(t);l=fs.resolveURL(d,this.path)}else l=fs.extractUrlBase(t);this.manager.itemStart(t);let h=function(d){if(o)o(d);else console.error(d);a.manager.itemError(t),a.manager.itemEnd(t)},c=new ma(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(d){try{a.parse(d,l,function(u){i(u),a.manager.itemEnd(t)},h)}catch(u){h(u)}},s,h)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,i,s,o){let a,l={},h={},c=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Rd){try{l[Ct.KHR_BINARY_GLTF]=new Cd(t)}catch(p){if(o)o(p);return}a=JSON.parse(l[Ct.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let d=new Dd(a,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let p=this.pluginCallbacks[u](d);if(!p.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");h[p.name]=p,l[p.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let p=a.extensionsUsed[u],f=a.extensionsRequired||[];switch(p){case Ct.KHR_MATERIALS_UNLIT:l[p]=new ud;break;case Ct.KHR_DRACO_MESH_COMPRESSION:l[p]=new Pd(a,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:l[p]=new Id;break;case Ct.KHR_MESH_QUANTIZATION:l[p]=new Ld;break;default:if(f.indexOf(p)>=0&&h[p]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}d.setExtensions(l),d.setPlugins(h),d.parse(s,o)}parseAsync(t,i){let s=this;return new Promise(function(o,a){s.parse(t,i,o,a)})}}function g_(){let t={};return{get:function(i){return t[i]},add:function(i,s){t[i]=s},remove:function(i){delete t[i]},removeAll:function(){t={}}}}var Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class hd{constructor(t){this.parser=t,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,i=this.parser.json.nodes||[];for(let s=0,o=i.length;s<o;s++){let a=i[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let i=this.parser,s="light:"+t,o=i.cache.get(s);if(o)return o;let a=i.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],d,u=new De(16777215);if(c.color!==void 0)u.setRGB(c.color[0],c.color[1],c.color[2],di);let p=c.range!==void 0?c.range:0;switch(c.type){case"directional":d=new qs(u),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new ds(u),d.distance=p;break;case"spot":d=new rc(u),d.distance=p,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,d.angle=c.spot.outerConeAngle,d.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}if(d.position.set(0,0,0),d.decay=2,Si(d,c),c.intensity!==void 0)d.intensity=c.intensity;return d.name=i.createUniqueName(c.name||"light_"+t),o=Promise.resolve(d),i.cache.add(s,o),o}getDependency(t,i){if(t!=="light")return;return this._loadLight(i)}createNodeAttachment(t){let i=this,s=this.parser,a=s.json.nodes[t],h=(a.extensions&&a.extensions[this.name]||{}).light;if(h===void 0)return null;return this._loadLight(h).then(function(c){return s._getNodeRef(i.cache,h,c)})}}class ud{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(t,i,s){let o=[];t.color=new De(1,1,1),t.opacity=1;let a=i.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],di),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,Pn))}return Promise.all(o)}}class dd{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)i.emissiveIntensity=a;return Promise.resolve()}}class fd{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)i.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(i,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)i.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(i,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(i,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let h=l.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new Ce(h,h)}}return Promise.all(a)}}class pd{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class md{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)i.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(i,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)i.iridescenceIOR=l.iridescenceIor;if(i.iridescenceThicknessRange===void 0)i.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)i.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)i.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(i,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class gd{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];i.sheenColor=new De(0,0,0),i.sheenRoughness=0,i.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let h=l.sheenColorFactor;i.sheenColor.setRGB(h[0],h[1],h[2],di)}if(l.sheenRoughnessFactor!==void 0)i.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(i,"sheenColorMap",l.sheenColorTexture,Pn));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(i,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class yd{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)i.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(i,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class _d{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(i,"thicknessMap",l.thicknessTexture));i.attenuationDistance=l.attenuationDistance||1/0;let h=l.attenuationColor||[1,1,1];return i.attenuationColor=new De().setRGB(h[0],h[1],h[2],di),Promise.all(a)}}class xd{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Md{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(i,"specularIntensityMap",l.specularTexture));let h=l.specularColorFactor||[1,1,1];if(i.specularColor=new De().setRGB(h[0],h[1],h[2],di),l.specularColorTexture!==void 0)a.push(s.assignTexture(i,"specularColorMap",l.specularColorTexture,Pn));return Promise.all(a)}}class bd{constructor(t){this.parser=t,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(i,"bumpMap",l.bumpTexture));return Promise.all(a)}}class vd{constructor(t){this.parser=t,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Ln}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)i.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)i.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(i,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class Ed{constructor(t){this.parser=t,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(t){let i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=i.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return i.loadTextureImage(t,a.source,l)}}class Sd{constructor(t){this.parser=t,this.name=Ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],h=o.images[l.source],c=s.textureLoader;if(h.uri){let d=s.options.manager.getHandler(h.uri);if(d!==null)c=d}return this.detectSupport().then(function(d){if(d)return s.loadTextureImage(t,l.source,c);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Td{constructor(t){this.parser=t,this.name=Ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],h=o.images[l.source],c=s.textureLoader;if(h.uri){let d=s.options.manager.getHandler(h.uri);if(d!==null)c=d}return this.detectSupport().then(function(d){if(d)return s.loadTextureImage(t,l.source,c);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class wd{constructor(t){this.name=Ct.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let i=this.parser.json,s=i.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(h){let c=o.byteOffset||0,d=o.byteLength||0,{count:u,byteStride:p}=o,f=new Uint8Array(h,c,d);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(u,p,f,o.mode,o.filter).then(function(m){return m.buffer});else return l.ready.then(function(){let m=new ArrayBuffer(u*p);return l.decodeGltfBuffer(new Uint8Array(m),u,p,f,o.mode,o.filter),m})})}else return null}}class Ad{constructor(t){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let i=this.parser.json,s=i.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=i.meshes[s.mesh];for(let d of o.primitives)if(d.mode!==$n.TRIANGLES&&d.mode!==$n.TRIANGLE_STRIP&&d.mode!==$n.TRIANGLE_FAN&&d.mode!==void 0)return null;let l=s.extensions[this.name].attributes,h=[],c={};for(let d in l)h.push(this.parser.getDependency("accessor",l[d]).then((u)=>(c[d]=u,c[d])));if(h.length<1)return null;return h.push(this.parser.createNodeMesh(t)),Promise.all(h).then((d)=>{let u=d.pop(),p=u.isGroup?u.children:[u],f=d[0].count,m=[];for(let x of p){let E=new bt,b=new B,M=new Tn,_=new B(1,1,1),R=new Ht(x.geometry,x.material,f);for(let S=0;S<f;S++){if(c.TRANSLATION)b.fromBufferAttribute(c.TRANSLATION,S);if(c.ROTATION)M.fromBufferAttribute(c.ROTATION,S);if(c.SCALE)_.fromBufferAttribute(c.SCALE,S);R.setMatrixAt(S,E.compose(b,M,_))}for(let S in c)if(S==="_COLOR_0"){let D=c[S];R.instanceColor=new ks(D.array,D.itemSize,D.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE")x.geometry.setAttribute(S,c[S]);Bt.prototype.copy.call(R,x),this.parser.assignFinalMaterial(R),m.push(R)}if(u.isGroup)return u.clear(),u.add(...m),u;return m[0]})}}var Rd="glTF",Zr=12,od={JSON:1313821514,BIN:5130562};class Cd{constructor(t){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let i=new DataView(t,0,Zr),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==Rd)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-Zr,a=new DataView(t,Zr),l=0;while(l<o){let h=a.getUint32(l,!0);l+=4;let c=a.getUint32(l,!0);if(l+=4,c===od.JSON){let d=new Uint8Array(t,Zr+l,h);this.content=s.decode(d)}else if(c===od.BIN){let d=Zr+l;this.body=t.slice(d,d+h)}l+=h}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Pd{constructor(t,i){if(!i)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,h={},c={},d={};for(let u in l){let p=fc[u]||u.toLowerCase();h[p]=l[u]}for(let u in t.attributes){let p=fc[u]||u.toLowerCase();if(l[u]!==void 0){let f=s.accessors[t.attributes[u]],m=Ks[f.componentType];d[p]=m.name,c[p]=f.normalized===!0}}return i.getDependency("bufferView",a).then(function(u){return new Promise(function(p,f){o.decodeDracoFile(u,function(m){for(let x in m.attributes){let E=m.attributes[x],b=c[x];if(b!==void 0)E.normalized=b}p(m)},h,d,di,f)})})}}class Id{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){if((i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0)return t;if(t=t.clone(),i.texCoord!==void 0)t.channel=i.texCoord;if(i.offset!==void 0)t.offset.fromArray(i.offset);if(i.rotation!==void 0)t.rotation=i.rotation;if(i.scale!==void 0)t.repeat.fromArray(i.scale);return t.needsUpdate=!0,t}}class Ld{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}}class gc extends cs{constructor(t,i,s,o){super(t,i,s,o)}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)i[l]=s[a+l];return i}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,c=h*2,d=h*3,u=o-i,p=(s-i)/u,f=p*p,m=f*p,x=t*d,E=x-d,b=-2*m+3*f,M=m-f,_=1-b,R=M-f+p;for(let S=0;S!==h;S++){let D=l[E+S+h],U=l[E+S+c]*u,O=l[x+S+h],w=l[x+S]*u;a[S]=_*D+R*U+b*O+M*w}return a}}var y_=new Tn;class Fd extends gc{interpolate_(t,i,s,o){let a=super.interpolate_(t,i,s,o);return y_.fromArray(a).normalize().toArray(a),a}}var $n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ad={9728:Pl,9729:ea,9984:uu,9985:fu,9986:du,9987:Il},ld={33071:cu,33648:hu,10497:Ws},hc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},__={CUBICSPLINE:void 0,LINEAR:Ll,STEP:pu},uc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x_(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new _e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:au});return t.DefaultMaterial}function ps(t,i,s){for(let o in s.extensions)if(t[o]===void 0)i.userData.gltfExtensions=i.userData.gltfExtensions||{},i.userData.gltfExtensions[o]=s.extensions[o]}function Si(t,i){if(i.extras!==void 0)if(typeof i.extras==="object")Object.assign(t.userData,i.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+i.extras)}function M_(t,i,s){let o=!1,a=!1,l=!1;for(let u=0,p=i.length;u<p;u++){let f=i[u];if(f.POSITION!==void 0)o=!0;if(f.NORMAL!==void 0)a=!0;if(f.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let h=[],c=[],d=[];for(let u=0,p=i.length;u<p;u++){let f=i[u];if(o){let m=f.POSITION!==void 0?s.getDependency("accessor",f.POSITION):t.attributes.position;h.push(m)}if(a){let m=f.NORMAL!==void 0?s.getDependency("accessor",f.NORMAL):t.attributes.normal;c.push(m)}if(l){let m=f.COLOR_0!==void 0?s.getDependency("accessor",f.COLOR_0):t.attributes.color;d.push(m)}}return Promise.all([Promise.all(h),Promise.all(c),Promise.all(d)]).then(function(u){let p=u[0],f=u[1],m=u[2];if(o)t.morphAttributes.position=p;if(a)t.morphAttributes.normal=f;if(l)t.morphAttributes.color=m;return t.morphTargetsRelative=!0,t})}function b_(t,i){if(t.updateMorphTargets(),i.weights!==void 0)for(let s=0,o=i.weights.length;s<o;s++)t.morphTargetInfluences[s]=i.weights[s];if(i.extras&&Array.isArray(i.extras.targetNames)){let s=i.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function v_(t){let i,s=t.extensions&&t.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(s)i="draco:"+s.bufferView+":"+s.indices+":"+dc(s.attributes);else i=t.indices+":"+dc(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)i+=":"+dc(t.targets[o]);return i}function dc(t){let i="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)i+=s[o]+":"+t[s[o]]+";";return i}function pc(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function E_(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var S_=new bt;class Dd{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new g_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let h=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(h)===!0;let c=h.match(/Version\/(\d+)/);o=s&&c?parseInt(c[1],10):-1,a=h.indexOf("Firefox")>-1,l=a?h.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new ic(this.options.manager);else this.textureLoader=new oc(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ma(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let h={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return ps(a,h,o),Si(h,o),Promise.all(s._invokeAll(function(c){return c.afterRoot&&c.afterRoot(h)})).then(function(){for(let c of h.scenes)c.updateMatrixWorld();t(h)})}).catch(i)}_markDefs(){let t=this.json.nodes||[],i=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=i.length;o<a;o++){let l=i[o].joints;for(let h=0,c=l.length;h<c;h++)t[l[h]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,i){if(i===void 0)return;if(t.refs[i]===void 0)t.refs[i]=t.uses[i]=0;t.refs[i]++}_getNodeRef(t,i,s){if(t.refs[i]<=1)return s;let o=s.clone(),a=(l,h)=>{let c=this.associations.get(l);if(c!=null)this.associations.set(h,c);for(let[d,u]of l.children.entries())a(u,h.children[d])};return a(s,o),o.name+="_instance_"+t.uses[i]++,o}_invokeOne(t){let i=Object.values(this.plugins);i.push(this);for(let s=0;s<i.length;s++){let o=t(i[s]);if(o)return o}return null}_invokeAll(t){let i=Object.values(this.plugins);i.unshift(this);let s=[];for(let o=0;o<i.length;o++){let a=t(i[o]);if(a)s.push(a)}return s}getDependency(t,i){let s=t+":"+i,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(i);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(i)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(i)});break;case"accessor":o=this.loadAccessor(i);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(i)});break;case"buffer":o=this.loadBuffer(i);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(i)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(i)});break;case"skin":o=this.loadSkin(i);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(i)});break;case"camera":o=this.loadCamera(i);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,i)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let i=this.cache.get(t);if(!i){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,i)}return i}loadBuffer(t){let i=this.json.buffers[t],s=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(fs.resolveURL(i.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){let i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(s){let o=i.byteLength||0,a=i.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let i=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=hc[o.type],h=Ks[o.componentType],c=o.normalized===!0,d=new h(o.count*l);return Promise.resolve(new Kt(d,l,c))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let h=l[0],c=hc[o.type],d=Ks[o.componentType],u=d.BYTES_PER_ELEMENT,p=u*c,f=o.byteOffset||0,m=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,x=o.normalized===!0,E,b;if(m&&m!==p){let M=Math.floor(f/m),_="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+M+":"+o.count,R=i.cache.get(_);if(!R)E=new d(h,M*m,o.count*m/u),R=new Vr(E,m/u),i.cache.add(_,R);b=new is(R,c,f%m/u,x)}else{if(h===null)E=new d(o.count*c);else E=new d(h,f,o.count*c);b=new Kt(E,c,x)}if(o.sparse!==void 0){let M=hc.SCALAR,_=Ks[o.sparse.indices.componentType],R=o.sparse.indices.byteOffset||0,S=o.sparse.values.byteOffset||0,D=new _(l[1],R,o.sparse.count*M),U=new d(l[2],S,o.sparse.count*c);if(h!==null)b=new Kt(b.array.slice(),b.itemSize,b.normalized);b.normalized=!1;for(let O=0,w=D.length;O<w;O++){let Z=D[O];if(b.setX(Z,U[O*c]),c>=2)b.setY(Z,U[O*c+1]);if(c>=3)b.setZ(Z,U[O*c+2]);if(c>=4)b.setW(Z,U[O*c+3]);if(c>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=x}return b})}loadTexture(t){let i=this.json,s=this.options,a=i.textures[t].source,l=i.images[a],h=this.textureLoader;if(l.uri){let c=s.manager.getHandler(l.uri);if(c!==null)h=c}return this.loadTextureImage(t,a,h)}loadTextureImage(t,i,s){let o=this,a=this.json,l=a.textures[t],h=a.images[i],c=(h.uri||h.bufferView)+":"+l.sampler;if(this.textureCache[c])return this.textureCache[c];let d=this.loadImageSource(i,s).then(function(u){if(u.flipY=!1,u.name=l.name||h.name||"",u.name===""&&typeof h.uri==="string"&&h.uri.startsWith("data:image/")===!1)u.name=h.uri;let f=(a.samplers||{})[l.sampler]||{};return u.magFilter=ad[f.magFilter]||ea,u.minFilter=ad[f.minFilter]||Il,u.wrapS=ld[f.wrapS]||Ws,u.wrapT=ld[f.wrapT]||Ws,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Pl&&u.minFilter!==ea,o.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=d,d}loadImageSource(t,i){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((p)=>p.clone());let l=o.images[t],h=self.URL||self.webkitURL,c=l.uri||"",d=!1;if(l.bufferView!==void 0)c=s.getDependency("bufferView",l.bufferView).then(function(p){d=!0;let f=new Blob([p],{type:l.mimeType});return c=h.createObjectURL(f),c});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(p){return new Promise(function(f,m){let x=f;if(i.isImageBitmapLoader===!0)x=function(E){let b=new tn(E);b.needsUpdate=!0,f(b)};i.load(fs.resolveURL(p,a.path),x,void 0,m)})}).then(function(p){if(d===!0)h.revokeObjectURL(c);return Si(p,l),p.userData.mimeType=l.mimeType||E_(l.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),p});return this.sourceCache[t]=u,u}assignTexture(t,i,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[Ct.KHR_TEXTURE_TRANSFORM]){let h=s.extensions!==void 0?s.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(h){let c=a.associations.get(l);l=a.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(l,h),a.associations.set(l,c)}}if(o!==void 0)l.colorSpace=o;return t[i]=l,l})}assignFinalMaterial(t){let{geometry:i,material:s}=t,o=i.attributes.tangent===void 0,a=i.attributes.color!==void 0,l=i.attributes.normal===void 0;if(t.isPoints){let h="PointsMaterial:"+s.uuid,c=this.cache.get(h);if(!c)c=new os,Bn.prototype.copy.call(c,s),c.color.copy(s.color),c.map=s.map,c.sizeAttenuation=!1,this.cache.add(h,c);s=c}else if(t.isLine){let h="LineBasicMaterial:"+s.uuid,c=this.cache.get(h);if(!c)c=new aa,Bn.prototype.copy.call(c,s),c.color.copy(s.color),c.map=s.map,this.cache.add(h,c);s=c}if(o||a||l){let h="ClonedMaterial:"+s.uuid+":";if(o)h+="derivative-tangents:";if(a)h+="vertex-colors:";if(l)h+="flat-shading:";let c=this.cache.get(h);if(!c){if(c=s.clone(),a)c.vertexColors=!0;if(l)c.flatShading=!0;if(o){if(c.normalScale)c.normalScale.y*=-1;if(c.clearcoatNormalScale)c.clearcoatNormalScale.y*=-1}this.cache.add(h,c),this.associations.set(c,this.associations.get(s))}s=c}t.material=s}getMaterialType(){return _e}loadMaterial(t){let i=this,s=this.json,o=this.extensions,a=s.materials[t],l,h={},c=a.extensions||{},d=[];if(c[Ct.KHR_MATERIALS_UNLIT]){let p=o[Ct.KHR_MATERIALS_UNLIT];l=p.getMaterialType(),d.push(p.extendParams(h,a,i))}else{let p=a.pbrMetallicRoughness||{};if(h.color=new De(1,1,1),h.opacity=1,Array.isArray(p.baseColorFactor)){let f=p.baseColorFactor;h.color.setRGB(f[0],f[1],f[2],di),h.opacity=f[3]}if(p.baseColorTexture!==void 0)d.push(i.assignTexture(h,"map",p.baseColorTexture,Pn));if(h.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,h.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0)d.push(i.assignTexture(h,"metalnessMap",p.metallicRoughnessTexture)),d.push(i.assignTexture(h,"roughnessMap",p.metallicRoughnessTexture));l=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),d.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,h)})))}if(a.doubleSided===!0)h.side=Cn;let u=a.alphaMode||uc.OPAQUE;if(u===uc.BLEND)h.transparent=!0,h.depthWrite=!1;else if(h.transparent=!1,u===uc.MASK)h.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==Mn){if(d.push(i.assignTexture(h,"normalMap",a.normalTexture)),h.normalScale=new Ce(1,1),a.normalTexture.scale!==void 0){let p=a.normalTexture.scale;h.normalScale.set(p,p)}}if(a.occlusionTexture!==void 0&&l!==Mn){if(d.push(i.assignTexture(h,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)h.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==Mn){let p=a.emissiveFactor;h.emissive=new De().setRGB(p[0],p[1],p[2],di)}if(a.emissiveTexture!==void 0&&l!==Mn)d.push(i.assignTexture(h,"emissiveMap",a.emissiveTexture,Pn));return Promise.all(d).then(function(){let p=new l(h);if(a.name)p.name=a.name;if(Si(p,a),i.associations.set(p,{materials:t}),a.extensions)ps(o,p,a);return p})}createUniqueName(t){let i=Wt.sanitizeNodeName(t||"");if(i in this.nodeNamesUsed)return i+"_"+ ++this.nodeNamesUsed[i];else return this.nodeNamesUsed[i]=0,i}loadGeometries(t){let i=this,s=this.extensions,o=this.primitiveCache;function a(h){return s[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(h,i).then(function(c){return cd(c,h,i)})}let l=[];for(let h=0,c=t.length;h<c;h++){let d=t[h],u=v_(d),p=o[u];if(p)l.push(p.promise);else{let f;if(d.extensions&&d.extensions[Ct.KHR_DRACO_MESH_COMPRESSION])f=a(d);else f=cd(new qt,d,i);o[u]={primitive:d,promise:f},l.push(f)}}return Promise.all(l)}loadMesh(t){let i=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,h=[];for(let c=0,d=l.length;c<d;c++){let u=l[c].material===void 0?x_(this.cache):this.getDependency("material",l[c].material);h.push(u)}return h.push(i.loadGeometries(l)),Promise.all(h).then(function(c){let d=c.slice(0,c.length-1),u=c[c.length-1],p=[];for(let m=0,x=u.length;m<x;m++){let E=u[m],b=l[m],M,_=d[m];if(b.mode===$n.TRIANGLES||b.mode===$n.TRIANGLE_STRIP||b.mode===$n.TRIANGLE_FAN||b.mode===void 0){if(M=a.isSkinnedMesh===!0?new Vl(E,_):new ie(E,_),M.isSkinnedMesh===!0)M.normalizeSkinWeights();if(b.mode===$n.TRIANGLE_STRIP)M.geometry=cc(M.geometry,ta);else if(b.mode===$n.TRIANGLE_FAN)M.geometry=cc(M.geometry,zr)}else if(b.mode===$n.LINES)M=new Yl(E,_);else if(b.mode===$n.LINE_STRIP)M=new Yr(E,_);else if(b.mode===$n.LINE_LOOP)M=new ql(E,_);else if(b.mode===$n.POINTS)M=new as(E,_);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);if(Object.keys(M.geometry.morphAttributes).length>0)b_(M,a);if(M.name=i.createUniqueName(a.name||"mesh_"+t),Si(M,a),b.extensions)ps(o,M,b);i.assignFinalMaterial(M),p.push(M)}for(let m=0,x=p.length;m<x;m++)i.associations.set(p[m],{meshes:t,primitives:m});if(p.length===1){if(a.extensions)ps(o,p[0],a);return p[0]}let f=new Dt;if(a.extensions)ps(o,f,a);i.associations.set(f,{meshes:t});for(let m=0,x=p.length;m<x;m++)f.add(p[m]);return f})}loadCamera(t){let i,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")i=new ln(gu.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")i=new kr(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)i.name=this.createUniqueName(s.name);return Si(i,s),Promise.resolve(i)}loadSkin(t){let i=this.json.skins[t],s=[];for(let o=0,a=i.joints.length;o<a;o++)s.push(this._loadNodeShallow(i.joints[o]));if(i.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",i.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,h=[],c=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];if(p){h.push(p);let f=new bt;if(a!==null)f.fromArray(a.array,d*16);c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[d])}return new oa(h,c)})}loadAnimation(t){let i=this.json,s=this,o=i.animations[t],a=o.name?o.name:"animation_"+t,l=[],h=[],c=[],d=[],u=[];for(let p=0,f=o.channels.length;p<f;p++){let m=o.channels[p],x=o.samplers[m.sampler],E=m.target,b=E.node,M=o.parameters!==void 0?o.parameters[x.input]:x.input,_=o.parameters!==void 0?o.parameters[x.output]:x.output;if(E.node===void 0)continue;l.push(this.getDependency("node",b)),h.push(this.getDependency("accessor",M)),c.push(this.getDependency("accessor",_)),d.push(x),u.push(E)}return Promise.all([Promise.all(l),Promise.all(h),Promise.all(c),Promise.all(d),Promise.all(u)]).then(function(p){let f=p[0],m=p[1],x=p[2],E=p[3],b=p[4],M=[];for(let _=0,R=f.length;_<R;_++){let S=f[_],D=m[_],U=x[_],O=E[_],w=b[_];if(S===void 0)continue;if(S.updateMatrix)S.updateMatrix();let Z=s._createAnimationTracks(S,D,U,O,w);if(Z)for(let y=0;y<Z.length;y++)M.push(Z[y])}return new nc(a,void 0,M)})}createNodeMesh(t){let i=this.json,s=this,o=i.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(h){if(!h.isMesh)return;for(let c=0,d=o.weights.length;c<d;c++)h.morphTargetInfluences[c]=o.weights[c]});return l})}loadNode(t){let i=this.json,s=this,o=i.nodes[t],a=s._loadNodeShallow(t),l=[],h=o.children||[];for(let d=0,u=h.length;d<u;d++)l.push(s.getDependency("node",h[d]));let c=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),c]).then(function(d){let u=d[0],p=d[1],f=d[2];if(f!==null)u.traverse(function(m){if(!m.isSkinnedMesh)return;m.bind(f,S_)});for(let m=0,x=p.length;m<x;m++)u.add(p[m]);return u})}_loadNodeShallow(t){let i=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=i.nodes[t],l=a.name?o.createUniqueName(a.name):"",h=[],c=o._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(t)});if(c)h.push(c);if(a.camera!==void 0)h.push(o.getDependency("camera",a.camera).then(function(d){return o._getNodeRef(o.cameraCache,a.camera,d)}));return o._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(t)}).forEach(function(d){h.push(d)}),this.nodeCache[t]=Promise.all(h).then(function(d){let u;if(a.isBone===!0)u=new ra;else if(d.length>1)u=new Dt;else if(d.length===1)u=d[0];else u=new Bt;if(u!==d[0])for(let p=0,f=d.length;p<f;p++)u.add(d[p]);if(a.name)u.userData.name=a.name,u.name=l;if(Si(u,a),a.extensions)ps(s,u,a);if(a.matrix!==void 0){let p=new bt;p.fromArray(a.matrix),u.applyMatrix4(p)}else{if(a.translation!==void 0)u.position.fromArray(a.translation);if(a.rotation!==void 0)u.quaternion.fromArray(a.rotation);if(a.scale!==void 0)u.scale.fromArray(a.scale)}if(!o.associations.has(u))o.associations.set(u,{});return o.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let i=this.extensions,s=this.json.scenes[t],o=this,a=new Dt;if(s.name)a.name=o.createUniqueName(s.name);if(Si(a,s),s.extensions)ps(i,a,s);let l=s.nodes||[],h=[];for(let c=0,d=l.length;c<d;c++)h.push(o.getDependency("node",l[c]));return Promise.all(h).then(function(c){for(let u=0,p=c.length;u<p;u++)a.add(c[u]);let d=(u)=>{let p=new Map;for(let[f,m]of o.associations)if(f instanceof Bn||f instanceof tn)p.set(f,m);return u.traverse((f)=>{let m=o.associations.get(f);if(m!=null)p.set(f,m)}),p};return o.associations=d(a),a})}_createAnimationTracks(t,i,s,o,a){let l=[],h=t.name?t.name:t.uuid,c=[];if(Vi[a.path]===Vi.weights)t.traverse(function(f){if(f.morphTargetInfluences)c.push(f.name?f.name:f.uuid)});else c.push(h);let d;switch(Vi[a.path]){case Vi.weights:d=Bi;break;case Vi.rotation:d=ki;break;case Vi.position:case Vi.scale:d=zi;break;default:switch(s.itemSize){case 1:d=Bi;break;case 2:case 3:default:d=zi;break}break}let u=o.interpolation!==void 0?__[o.interpolation]:Ll,p=this._getArrayFromAccessor(s);for(let f=0,m=c.length;f<m;f++){let x=new d(c[f]+"."+Vi[a.path],i.array,p,u);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);l.push(x)}return l}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){let s=pc(i.constructor),o=new Float32Array(i.length);for(let a=0,l=i.length;a<l;a++)o[a]=i[a]*s;i=o}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof ki?Fd:gc)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function T_(t,i,s){let o=i.attributes,a=new In;if(o.POSITION!==void 0){let c=s.json.accessors[o.POSITION],{min:d,max:u}=c;if(d!==void 0&&u!==void 0){if(a.set(new B(d[0],d[1],d[2]),new B(u[0],u[1],u[2])),c.normalized){let p=pc(Ks[c.componentType]);a.min.multiplyScalar(p),a.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=i.targets;if(l!==void 0){let c=new B,d=new B;for(let u=0,p=l.length;u<p;u++){let f=l[u];if(f.POSITION!==void 0){let m=s.json.accessors[f.POSITION],{min:x,max:E}=m;if(x!==void 0&&E!==void 0){if(d.setX(Math.max(Math.abs(x[0]),Math.abs(E[0]))),d.setY(Math.max(Math.abs(x[1]),Math.abs(E[1]))),d.setZ(Math.max(Math.abs(x[2]),Math.abs(E[2]))),m.normalized){let b=pc(Ks[m.componentType]);d.multiplyScalar(b)}c.max(d)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(c)}t.boundingBox=a;let h=new qn;a.getCenter(h.center),h.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=h}function cd(t,i,s){let o=i.attributes,a=[];function l(h,c){return s.getDependency("accessor",h).then(function(d){t.setAttribute(c,d)})}for(let h in o){let c=fc[h]||h.toLowerCase();if(c in t.attributes)continue;a.push(l(o[h],c))}if(i.indices!==void 0&&!t.index){let h=s.getDependency("accessor",i.indices).then(function(c){t.setIndex(c)});a.push(h)}if(Pt.workingColorSpace!==di&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Pt.workingColorSpace}" not supported.`);return Si(t,i),T_(t,i,s),Promise.all(a).then(function(){return i.targets!==void 0?M_(t,i.targets,s):t})}class yc extends Wr{constructor(){super();let t=new ke;t.deleteAttribute("uv");let i=new _e({side:Qo}),s=new _e,o=new ds(16777215,900,28,2);o.position.set(0.418,16.199,0.3),this.add(o);let a=new ie(t,i);a.position.set(-0.757,13.219,0.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new ie(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-0.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new ie(t,s);h.position.set(-5.607,-0.754,-0.758),h.rotation.set(0,0.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let c=new ie(t,s);c.position.set(6.167,0.857,7.803),c.rotation.set(0,0.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let d=new ie(t,s);d.position.set(-2.017,0.018,6.124),d.rotation.set(0,0.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let u=new ie(t,s);u.position.set(2.291,-0.756,-2.621),u.rotation.set(0,-0.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new ie(t,s);p.position.set(-2.193,-0.369,-5.547),p.rotation.set(0,0.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let f=new ie(t,$s(50));f.position.set(-16.116,14.37,8.208),f.scale.set(0.1,2.428,2.739),this.add(f);let m=new ie(t,$s(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(0.1,2.425,2.751),this.add(m);let x=new ie(t,$s(17));x.position.set(14.904,12.198,-1.832),x.scale.set(0.15,4.265,6.331),this.add(x);let E=new ie(t,$s(43));E.position.set(-0.462,8.89,14.52),E.scale.set(4.38,5.441,0.088),this.add(E);let b=new ie(t,$s(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,0.1),this.add(b);let M=new ie(t,$s(100));M.position.set(0,20,0),M.scale.set(1,0.1,1),this.add(M)}dispose(){let t=new Set;this.traverse((i)=>{if(i.isMesh)t.add(i.geometry),t.add(i.material)});for(let i of t)i.dispose()}}function $s(t){let i=new Mn;return i.color.setScalar(t),i}var Od="./cone-nkg3wyn5.glb";var Nd="./tyre-ew7dp6ps.glb";var Ud="./tree-pine-wa3pra95.glb";var Hd="./tree-oak-xbv3vqn3.glb";var Bd="./tree-default-1vzz41mn.glb";var zd="./bush-afs7wg3t.glb";var Gd="./rock-cpebq1wq.glb";var kd="./barrier-red-sagyc5bd.glb";var Wd="./barrier-white-z7a6s81z.glb";var Vd="./fence-d380zts6.glb";var Xd="./light-post-124gww23.glb";var U_=(t)=>new URL(t,import.meta.url).href,ya=["classic","twin","diagonal","retro","split","chevron"],Yd={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6",inter:"#43b02a",intermediate:"#43b02a"},H_=new Set;function Fn(t,i,s,o){let l=[],h=[];t.forEach((p)=>{let f=(p.y0+p.y1)/2,m=Math.max(0.01,(p.y1-p.y0)/2);for(let x=0;x<14;x++){let E=x/14*Math.PI*2,b=Math.cos(E),M=Math.sin(E),_=Math.sign(b)*Math.pow(Math.abs(b),0.72)*p.w,R=f+Math.sign(M)*Math.pow(Math.abs(M),0.8)*m;l.push(p.x,R,_)}});for(let p=0;p<t.length-1;p++)for(let f=0;f<14;f++){let m=(f+1)%14,x=p*14+f,E=p*14+m,b=(p+1)*14+f,M=(p+1)*14+m;h.push(x,b,E,E,b,M)}let c=(p,f)=>{let m=l.length/3;l.push(p.x,(p.y0+p.y1)/2,0);let x=t.indexOf(p)*14;for(let E=0;E<14;E++){let b=(E+1)%14;if(f)h.push(m,x+b,x+E);else h.push(m,x+E,x+b)}};c(t[0],!0),c(t[t.length-1],!1);let d=new qt;d.setAttribute("position",new Rt(l,3)),d.setIndex(h),d.computeVertexNormals();let u=new ie(d,i);return u.castShadow=!o,s.add(u),u}var qd=["1950s","1960s","1970s","1980s","1990s","2000s","2014","2022","2026"],pi={frontX:1.78,rearX:-1.72,halfW:0.95,tyreRF:0.35,tyreRR:0.36,tyreWF:0.42,tyreWR:0.5,noseTip:2.78,tailX:-2.82,helmetX:0.02,helmetY:0.94,bodyHalf:0.37,style:"active26",halo:!0,airbox:"modern",sidepod:"sculpted",fw:"active",fwW:1.9,rw:"active",rwW:1.02,rwY:0.98,floor:"ground",tyre:"slick",rim:"cover",fin:!0,barge:!1,beam:!0,drs:!0,exhaust:"modern",mirrors:"modern",openFace:!1,windscreen:!1,rollbar:!1,gills:!0,chimneys:!1},B_={"2026":{...pi},"2022":{...pi,style:"ground22",frontX:1.8,rearX:-1.8,halfW:1,tyreRF:0.36,tyreRR:0.37,tyreWF:0.46,tyreWR:0.55,noseTip:2.82,tailX:-2.9,fw:"modern",fwW:2,rw:"curved",rwW:1.08},"2014":{...pi,style:"hybrid14",halo:!1,frontX:1.75,rearX:-1.55,halfW:0.9,tyreRF:0.33,tyreRR:0.33,tyreWF:0.34,tyreWR:0.4,noseTip:2.72,tailX:-2.78,helmetX:0.1,helmetY:0.9,bodyHalf:0.34,sidepod:"undercut",fw:"complex",fwW:1.65,rw:"tall",rwW:0.78,rwY:1.02,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,gills:!0},"2000s":{...pi,style:"groove00",halo:!1,frontX:1.7,rearX:-1.3,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.38,noseTip:2.66,tailX:-2.62,helmetX:0.15,helmetY:0.88,bodyHalf:0.32,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"narrow",rwW:0.8,rwY:1,floor:"diffuser",tyre:"grooved",rim:"open",fin:!0,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1,chimneys:!0},"1990s":{...pi,style:"raised90",halo:!1,frontX:1.65,rearX:-1.25,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.4,noseTip:2.58,tailX:-2.55,helmetX:0.15,helmetY:0.9,bodyHalf:0.33,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"standard",rwW:0.92,rwY:0.96,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1980s":{...pi,style:"turbo80",halo:!1,frontX:1.6,rearX:-1.2,halfW:0.98,tyreRF:0.33,tyreRR:0.37,tyreWF:0.34,tyreWR:0.52,noseTip:2.5,tailX:-2.42,helmetX:0.1,helmetY:0.92,bodyHalf:0.34,airbox:"small",sidepod:"wide",fw:"simple",fwW:1.7,rw:"big",rwW:1.1,rwY:1,floor:"flat",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"turbo",mirrors:"small",gills:!1},"1970s":{...pi,style:"wedge70",halo:!1,frontX:1.55,rearX:-1.15,halfW:0.92,tyreRF:0.33,tyreRR:0.37,tyreWF:0.32,tyreWR:0.48,noseTip:2.42,tailX:-2.1,helmetX:0.05,helmetY:0.95,bodyHalf:0.32,airbox:"tall",sidepod:"rad",fw:"small",fwW:1.55,rw:"high",rwW:1.05,rwY:1.18,floor:"none",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1960s":{...pi,style:"cigar60",halo:!1,frontX:1.45,rearX:-1,halfW:0.75,tyreRF:0.33,tyreRR:0.35,tyreWF:0.24,tyreWR:0.3,noseTip:2.18,tailX:-1.88,helmetX:-0.15,helmetY:0.92,bodyHalf:0.27,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"lip",rwW:0.7,rwY:0.78,floor:"none",tyre:"tread",rim:"steel",fin:!1,beam:!1,drs:!1,exhaust:"trumpet",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!0,gills:!1},"1950s":{...pi,style:"classic50",halo:!1,frontX:1.5,rearX:-1,halfW:0.72,tyreRF:0.34,tyreRR:0.36,tyreWF:0.19,tyreWR:0.22,noseTip:2.28,tailX:-1.98,helmetX:-0.55,helmetY:1.02,bodyHalf:0.3,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"none",rwW:0,rwY:0,floor:"none",tyre:"tread",rim:"spoke",fin:!1,beam:!1,drs:!1,exhaust:"side",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!1,gills:!1}},zn=new ke(1,1,1),xc=new sn(0.5,0.5,1,10),_c=new ls(1,20,14),Kd=new nn(1,1),$d=new Map,fi=new Map,Jd=new Map;function bn(t,i){let s=$d.get(t);if(!s)s=i(),$d.set(t,s);return s}function Mc(t,i,s,o){let a=Jd.get(t);if(!a){let l=document.createElement("canvas");l.width=i,l.height=s,o(l.getContext("2d")),a=new Gi(l),a.anisotropy=4,a.colorSpace=Pn,Jd.set(t,a)}return a}function z_(t){return Mc(`tyre-${t}`,512,128,(i)=>{i.fillStyle="#1d1d22",i.fillRect(0,0,512,128);for(let o=0;o<2600;o++){let a=22+o*37%26;i.fillStyle=`rgb(${a},${a},${a+4})`,i.fillRect(o*53%512,o*29%128,2,2)}let s=(o)=>(1-o)*128;i.fillStyle="rgba(232,228,218,0.85)",i.font="bold 17px sans-serif",i.textAlign="center";for(let o of[0.07,0.93])for(let a=0;a<4;a++)i.fillText(t==="tread"?"• RACING •":"• SLICK • F1 •",64+a*128,s(o)+6);i.strokeStyle="rgba(232,228,218,0.35)",i.lineWidth=2;for(let o of[0.13,0.87])i.beginPath(),i.moveTo(0,s(o)),i.lineTo(512,s(o)),i.stroke();if(t==="grooved"){i.fillStyle="#0c0c0f";for(let o of[0.455,0.485,0.515,0.545])i.fillRect(0,s(o)-2,512,4)}else if(t==="tread"){i.strokeStyle="#0c0c0f",i.lineWidth=5;for(let o=0;o<24;o++){let a=o*21.333333333333332;i.beginPath(),i.moveTo(a,s(0.58)),i.lineTo(a+11,s(0.5)),i.lineTo(a,s(0.42)),i.stroke()}}else i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(0,s(0.57),512,s(0.43)-s(0.57))})}function G_(t,i,s){return Mc(`roundel-${t}-${i}-${s}`,256,256,(o)=>{o.clearRect(0,0,256,256),o.beginPath(),o.arc(128,128,122,0,7),o.fillStyle=i,o.fill(),o.lineWidth=10,o.strokeStyle=s,o.stroke(),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.font=`900 ${t.length>2?92:138}px sans-serif`,o.fillText(t,128,134)})}function _a(t,i,s,o=!1,a="",l="2026",h="classic"){let c=B_[l]??pi,d=new Dt,u=new Dt;d.add(u);let p=(k,de=0.3)=>{let Te=`p-${k}-${de}-${o}`,z=fi.get(Te);if(!z)z=new Ln({color:new De(k),roughness:de,metalness:0.16,clearcoat:o?0:1,clearcoatRoughness:0.08,envMapIntensity:o?0.35:1.25,transparent:o,opacity:o?0.3:1,depthWrite:!o}),fi.set(Te,z);return z},f=(k,de=0.6)=>{let Te=`f-${k}-${de}-${o}`,z=fi.get(Te);if(!z)z=new _e({color:new De(k),roughness:de,metalness:0.12,envMapIntensity:o?0.35:1,transparent:o,opacity:o?0.3:1,depthWrite:!o}),fi.set(Te,z);return z},m=p(t),x=p(i,0.36),E=p(s,0.4),b=p(`#${new De(t).multiplyScalar(0.52).getHexString()}`,0.42),M=f("#141419",0.55),_=p("#1b1b22",0.34),R=f("#2c2c34",0.42),S=f("#c8ccd4",0.22),D=f("#0a0d14",0.14),U=(k,de,Te,z,re,P,xe,oe=u,Pe=!0)=>{let ye=new ie(zn,xe);return ye.scale.set(k,de,Te),ye.position.set(z,re,P),ye.castShadow=Pe&&!o,oe.add(ye),ye},O=(k,de,Te,z,re,P=1,xe=1,oe=1)=>{let Pe=new ie(_c,re);return Pe.scale.set(k*P,k*xe,k*oe),Pe.position.set(de,Te,z),Pe.castShadow=!o,u.add(Pe),Pe},w=(k,de,Te,z,re=u)=>{let P=new B(...k),xe=new B(...de),oe=xe.clone().sub(P),Pe=oe.length(),ye=new ie(xc,z);return ye.scale.set(Te*2,Pe,Te*2),ye.position.copy(P).add(xe).multiplyScalar(0.5),ye.quaternion.setFromUnitVectors(new B(0,1,0),oe.normalize()),ye.castShadow=!o,re.add(ye),ye},Z=(k,de,Te=0.1,z=0.028)=>{let re=de[0]-k[0],P=de[2]-k[2],xe=Math.hypot(re,P),oe=U(xe,z,Te,(k[0]+de[0])/2,(k[1]+de[1])/2,(k[2]+de[2])/2,M);return oe.rotation.y=-Math.atan2(P,re),oe.rotation.z=Math.atan2(de[1]-k[1],xe),oe},y=(k,de,Te,z,re)=>{let P=bn(k,()=>{let oe=new ha;return de.forEach(([Pe,ye],rt)=>rt===0?oe.moveTo(Pe,ye):oe.lineTo(Pe,ye)),oe.closePath(),new da(oe,{depth:Te,bevelEnabled:!1})}),xe=new ie(P,z);return xe.position.z=re,xe.castShadow=!o,u.add(xe),xe},C=(k,de,Te,z,re,P=0,xe=0)=>{if(!a)return;let oe=`rm-${a}-${i}-${t}-${o}`,Pe=fi.get(oe);if(!Pe)Pe=new _e({map:G_(a,i,t),transparent:!0,roughness:0.4,opacity:o?0.35:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),fi.set(oe,Pe);let ye=new ie(Kd,Pe);ye.scale.set(z,z,1),ye.position.set(k,de,Te),ye.rotation.set(P,re,xe),ye.renderOrder=2,u.add(ye)};if(c.floor!=="none"){let k=c.halfW-0.14,de=y(`floor-${l}`,[[c.frontX+0.35,-0.5],[c.frontX+0.35,0.5],[0.9,k-0.04],[c.rearX-0.1,k],[c.tailX+0.05,k-0.2],[c.tailX+0.05,-(k-0.2)],[c.rearX-0.1,-k],[0.9,-(k-0.04)]],0.045,M,0);if(de.rotation.x=Math.PI/2,de.position.y=0.115,c.floor==="diffuser"||c.floor==="ground"){let Te=U(0.66,0.035,1.15,c.tailX+0.28,0.4,0,M);Te.rotation.z=0.34;let z=c.floor==="ground"?7:5;for(let re=0;re<z;re++){let P=(re/(z-1)-0.5)*1.05,xe=U(0.6,0.3,0.022,c.tailX+0.26,0.25,P,M,u,!1);xe.rotation.z=0.34}for(let re of[-1,1]){let P=U(0.62,0.34,0.03,c.tailX+0.26,0.27,re*0.58,M);P.rotation.z=0.34}}if(c.floor==="ground")for(let Te of[-1,1]){let z=U(1.9,0.025,0.17,-0.55,0.16,Te*(c.halfW-0.1),_);z.rotation.x=Te*0.22;for(let P=0;P<3;P++){let xe=U(0.5,0.13,0.02,0.15-P*0.55,0.13,Te*(c.halfW-0.16),M,u,!1);xe.rotation.y=Te*0.1}let re=U(1.9,0.05,0.02,-0.55,0.21,Te*(c.halfW-0.02),x,u,!1);re.rotation.x=Te*0.22}}let F=c.helmetX;if(c.style==="classic50"){Fn([{x:2.24,w:0.2,y0:0.3,y1:0.66},{x:1.9,w:0.27,y0:0.26,y1:0.74},{x:1.2,w:0.3,y0:0.24,y1:0.78},{x:0.4,w:0.32,y0:0.24,y1:0.8},{x:-0.2,w:0.33,y0:0.24,y1:0.82}],m,u,o),Fn([{x:-0.2,w:0.33,y0:0.24,y1:0.82},{x:-0.95,w:0.3,y0:0.26,y1:0.8},{x:-1.55,w:0.22,y0:0.32,y1:0.7},{x:-1.95,w:0.1,y0:0.4,y1:0.58}],m,u,o);let k=O(0.24,2.26,0.48,0,M,0.28,0.82,0.95);k.castShadow=!1;let de=new ie(bn("grille-ring",()=>new Kn(0.23,0.022,8,28)),S);de.position.set(2.28,0.48,0),de.rotation.y=Math.PI/2,de.scale.set(1,0.84,1),u.add(de),U(0.03,0.34,0.035,2.3,0.48,0,S,u,!1);let Te=U(2.1,0.02,0.16,1.05,0.785,0,x,u,!1);Te.rotation.z=-0.05;for(let z of[-1,1]){for(let re=0;re<5;re++)U(0.16,0.018,0.02,1.55-re*0.24,0.62,z*0.305,b,u,!1);C(-1.25,0.58,z*0.285,0.42,z>0?0:Math.PI)}O(0.05,-1.35,0.76,0,S,1,0.5,1),Fn([{x:-0.78,w:0.13,y0:0.74,y1:0.98},{x:-1.15,w:0.1,y0:0.7,y1:0.88},{x:-1.5,w:0.05,y0:0.64,y1:0.74}],x,u,o)}else if(c.style==="cigar60"){Fn([{x:2.16,w:0.13,y0:0.34,y1:0.58},{x:1.7,w:0.2,y0:0.28,y1:0.66},{x:0.9,w:0.26,y0:0.24,y1:0.74},{x:0.1,w:0.29,y0:0.24,y1:0.78},{x:-0.55,w:0.28,y0:0.26,y1:0.76}],m,u,o),Fn([{x:-0.55,w:0.27,y0:0.28,y1:0.74},{x:-1.25,w:0.22,y0:0.32,y1:0.68},{x:-1.85,w:0.1,y0:0.4,y1:0.56}],m,u,o);let k=U(1.9,0.02,0.13,1.15,0.71,0,x,u,!1);k.rotation.z=-0.09,O(0.13,2.17,0.45,0,M,0.3,0.62,1.15),U(0.62,0.3,0.42,-0.92,0.66,0,R);for(let de of[-1,1]){let Te=U(0.58,0.1,0.13,-0.92,0.82,de*0.16,S);Te.rotation.x=de*0.35;for(let z=0;z<4;z++)w([-1.12+z*0.14,0.8,de*0.07],[-1.16+z*0.14,0.95,de*0.1],0.032,S);C(0.55,0.52,de*0.285,0.4,de>0?0:Math.PI)}}else{let k=c.style==="ground22"||c.style==="active26",de=c.style==="raised90"||c.style==="groove00";if(c.style==="wedge70"||c.style==="turbo80"){Fn([{x:c.noseTip,w:0.34,y0:0.16,y1:0.34},{x:1.9,w:0.36,y0:0.2,y1:0.46},{x:1.25,w:0.34,y0:0.26,y1:0.62},{x:0.8,w:0.32,y0:0.3,y1:0.74}],m,u,o);let z=U(1.7,0.02,0.3,1.62,0.535,0,x,u,!1);z.rotation.z=-0.24,C(2.05,0.44,0,0.34,0,-Math.PI/2-0.24,-Math.PI/2)}else if(c.style==="hybrid14"){Fn([{x:2.7,w:0.07,y0:0.16,y1:0.3},{x:2.3,w:0.1,y0:0.22,y1:0.42},{x:1.8,w:0.15,y0:0.34,y1:0.6},{x:1.25,w:0.2,y0:0.4,y1:0.7},{x:0.8,w:0.27,y0:0.4,y1:0.76}],m,u,o);let z=U(1.85,0.022,0.12,1.62,0.635,0,x,u,!1);z.rotation.z=-0.2,C(1.95,0.545,0,0.26,0,-Math.PI/2-0.2,-Math.PI/2)}else{let z=de?0.42:0.27;Fn([{x:c.noseTip,w:0.085,y0:z-0.07,y1:z+0.07},{x:2.3,w:0.11,y0:z-0.02,y1:z+0.18},{x:1.8,w:0.14,y0:0.34,y1:0.58},{x:1.25,w:0.19,y0:0.38,y1:0.68},{x:0.78,w:0.27,y0:0.4,y1:0.76}],m,u,o);let re=U(1.95,0.024,0.13,1.72,de?0.605:0.585,0,x,u,!1);re.rotation.z=de?-0.16:-0.2;let P=U(1.95,0.02,0.035,1.72,de?0.59:0.57,0.085,b,u,!1);if(P.rotation.z=re.rotation.z,C(2,de?0.575:0.535,0,0.27,0,-Math.PI/2+re.rotation.z,-Math.PI/2),k){for(let oe of[-1,1]){let Pe=U(0.42,0.16,0.02,1.05,0.3,oe*0.3,M,u,!1);Pe.rotation.y=oe*0.4;let ye=U(0.3,0.12,0.02,0.72,0.28,oe*0.38,M,u,!1);ye.rotation.y=oe*-0.3}w([2.05,0.56,0],[2.05,0.72,0],0.012,R),w([2.05,0.72,0],[2.22,0.72,0],0.01,R);let xe=U(0.16,0.07,0.02,1.35,0.72,0,_,u,!1);xe.rotation.z=0.1}}if(Fn([{x:0.95,w:c.bodyHalf-0.07,y0:0.3,y1:0.78},{x:0.45,w:c.bodyHalf-0.01,y0:0.26,y1:0.82},{x:-0.15,w:c.bodyHalf+0.01,y0:0.26,y1:0.84},{x:-0.75,w:c.bodyHalf-0.03,y0:0.3,y1:0.86}],m,u,o),c.sidepod!=="none"){let z=c.sidepod==="wide"?0.56:c.sidepod==="rad"?0.52:0.5,re=c.sidepod==="wide"?0.3:c.sidepod==="rad"?0.28:0.26;for(let P of[-1,1]){let xe=Fn([{x:0.72,w:re-0.06,y0:0.3,y1:0.66},{x:0.25,w:re,y0:0.24,y1:0.72},{x:-0.45,w:re-0.01,y0:0.24,y1:0.74},{x:-1.25,w:re-0.08,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],m,u,o);xe.position.z=P*z;let oe=U(2.3,0.2,0.02,-0.5,0.36,P*(z+re-0.015),b,u,!1);oe.rotation.z=0.02;let Pe=U(1.85,0.075,0.02,-0.38,0.58,P*(z+re-0.005),x,u,!1);Pe.rotation.z=-0.035;let ye=c.sidepod==="sculpted"?0.36:0.3,rt=U(0.1,ye,re*1.25,0.74,0.5,P*z,M);if(rt.rotation.z=-0.08,U(0.05,0.035,re*1.32,0.76,0.5+ye/2,P*z,x,u,!1),U(0.16,0.02,0.03,0.72,0.5,P*z,_,u,!1),c.sidepod==="rad")for(let Le=0;Le<4;Le++)U(0.02,0.02,re*1.2,0.8,0.4+Le*0.07,P*z,S,u,!1);let We=k||c.style==="hybrid14"?5:3;for(let Le=0;Le<We;Le++){let N=U(0.3,0.016,re*1.05,-0.42-Le*0.19,0.735,P*z,M,u,!1);N.rotation.z=0.18}if(c.chimneys){let Le=U(0.3,0.22,0.05,-0.85,0.8,P*(z+0.12),_,u,!1);Le.rotation.z=0.25;let N=U(0.34,0.025,0.3,-1.35,0.72,P*(z+0.1),E,u,!1);N.rotation.z=0.2}if(C(-0.15,0.5,P*(z+re+0.02),0.34,P>0?0:Math.PI),c.barge){let Le=U(0.55,0.3,0.025,0.95,0.42,P*0.7,M);Le.rotation.y=P*0.35;let N=U(0.4,0.22,0.02,0.78,0.38,P*0.6,_,u,!1);N.rotation.y=P*0.5}if(k)U(0.4,0.02,0.22,0.55,0.74,P*(z+0.18),_,u,!1).rotation.set(P*0.15,P*-0.25,0.12)}}if(Fn([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:c.tailX+0.32,w:0.1,y0:0.44,y1:0.7}],m,u,o),c.fin)y(`fin-${l}`,[[-0.72,0.92],[-1.5,1.02],[c.tailX+0.4,0.98],[c.tailX+0.4,0.68],[-1.4,0.8],[-0.72,0.8]],0.035,x,-0.0175);if(c.gills)for(let z of[-1,1])for(let re=0;re<4;re++){let P=U(0.26,0.018,0.02,-1.05-re*0.24,0.8-re*0.03,z*(0.27-re*0.028),M,u,!1);P.rotation.z=0.3}if(c.airbox==="tall")Fn([{x:-0.3,w:0.14,y0:0.84,y1:1.32},{x:-0.58,w:0.16,y0:0.82,y1:1.34},{x:-0.85,w:0.12,y0:0.82,y1:1.18}],x,u,o),O(0.15,-0.28,1.16,0,M,0.35,1.05,0.95);else if(c.airbox==="small")Fn([{x:-0.4,w:0.13,y0:0.84,y1:1.02},{x:-0.7,w:0.14,y0:0.82,y1:1},{x:-0.95,w:0.11,y0:0.82,y1:0.94}],_,u,o),O(0.11,-0.38,0.94,0,M,0.35,0.8,1.1);else if(c.airbox==="modern"){Fn([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],_,u,o),O(0.16,-0.3,1,0,M,0.32,0.78,1.05);let z=new ie(bn("airbox-lip",()=>new Kn(0.155,0.018,8,26)),x);z.position.set(-0.31,1,0),z.rotation.y=Math.PI/2,z.scale.set(1,0.8,1),u.add(z),U(0.2,0.05,0.3,-0.55,1.19,0,x,u,!1);for(let re of[-1,1])U(0.16,0.07,0.07,-0.48,1.08,re*0.24,x,u,!1),w([-0.7,1.1,re*0.1],[-0.78,1.3,re*0.12],0.008,M)}}let ne=U(1.05,0.1,0.52,F+0.16,c.openFace?Math.min(0.8,c.helmetY-0.14):c.helmetY-0.14,0,M);if(ne.rotation.z=0.03,U(0.34,0.24,0.44,F-0.4,c.helmetY-0.12,0,_),c.windscreen){let k=U(0.03,0.2,0.42,F+0.52,c.helmetY-0.02,0,D,u,!1);k.rotation.z=-0.5}if(c.rollbar)w([F-0.42,c.helmetY-0.18,-0.2],[F-0.5,c.helmetY+0.22,0],0.028,S),w([F-0.42,c.helmetY-0.18,0.2],[F-0.5,c.helmetY+0.22,0],0.028,S);let se=c.openFace?f("#e8e2d4",0.8):p(t,0.55);O(0.24,F-0.08,c.helmetY-0.3,0,se,1.25,0.95,1.15);for(let k of[-1,1])O(0.11,F-0.02,c.helmetY-0.2,k*0.24,se,1,0.85,1),w([F-0.02,c.helmetY-0.22,k*0.24],[F+0.42,c.helmetY-0.14,k*0.15],0.055,se);if(!c.openFace){let k=U(0.3,0.16,0.34,F+0.08,c.helmetY-0.26,0,x,u,!1);k.rotation.z=0.35}let ge=O(0.185,F,c.helmetY,0,x,1.12,0.95,0.92);ge.castShadow=!o;let Ee=new ie(bn("helmet-band",()=>new Kn(0.185,0.042,8,22,Math.PI)),m);if(Ee.position.set(F,c.helmetY,0),Ee.scale.set(1.12,0.95,1.7),u.add(Ee),c.openFace){O(0.13,F+0.1,c.helmetY-0.04,0,f("#c89878",0.7),0.85,0.9,0.9);let k=U(0.1,0.07,0.26,F+0.15,c.helmetY+0.03,0,D,u,!1);k.rotation.z=-0.1,U(0.3,0.035,0.34,F-0.02,c.helmetY+0.03,0,M,u,!1)}else{let k=U(0.16,0.09,0.27,F+0.15,c.helmetY+0.03,0,D,u,!1);k.rotation.z=-0.18;let de=U(0.02,0.025,0.24,F+0.2,c.helmetY+0.085,0,f("#dfe8f2",0.25),u,!1);de.rotation.z=-0.18,U(0.14,0.07,0.2,F+0.14,c.helmetY-0.11,0,x,u,!1)}let ce=c.openFace?0.19:0.145,Ae=new ie(bn(`steer-${ce}`,()=>new Kn(ce,c.openFace?0.016:0.024,8,24)),c.openFace?f("#5a3a22",0.6):M);if(Ae.position.set(F+0.5,c.helmetY-0.12,0),Ae.rotation.y=Math.PI/2,Ae.scale.set(1,0.82,1),u.add(Ae),!c.openFace){let k=U(0.05,0.09,0.2,F+0.5,c.helmetY-0.12,0,_,u,!1);k.rotation.z=0.1,U(0.055,0.03,0.1,F+0.52,c.helmetY-0.08,0,x,u,!1)}w([F+0.5,c.helmetY-0.12,0],[F+0.72,c.helmetY-0.24,0],0.028,R);for(let k of[-1,1]){let de=new ie(_c,c.openFace?f("#7a5a3a",0.75):x);de.scale.set(0.055,0.075,0.055),de.position.set(k*ce*0.92,0.03,-0.03),Ae.add(de)}if(c.halo){let k=[new B(-0.52,0.86,-0.3),new B(-0.28,1.02,-0.42),new B(0.22,1.06,-0.44),new B(0.62,1,-0.3),new B(0.78,0.92,0),new B(0.62,1,0.3),new B(0.22,1.06,0.44),new B(-0.28,1.02,0.42),new B(-0.52,0.86,0.3)],de=new ie(bn("halo",()=>new pa(new ca(k),42,0.04,10)),_);de.castShadow=!o,u.add(de);for(let z of[-1,1])y("halo-fairing",[[-0.5,0.9],[-0.26,1.07],[0.24,1.11],[0.6,1.04],[0.58,0.98],[0.22,1.02],[-0.28,0.98],[-0.48,0.86]],0.03,m,z*0.452-0.015);let Te=U(0.3,0.3,0.05,0.86,0.78,0,m);Te.rotation.z=-0.62}for(let k of[-1,1]){let de=c.openFace?0.42:0.6;if(w([F+0.62,c.helmetY-0.14,k*(c.bodyHalf-0.02)],[F+0.7,c.helmetY-0.04,k*de],0.014,M),c.mirrors==="round"){let Te=O(0.055,F+0.7,c.helmetY-0.02,k*(de+0.02),S,0.45,1,1);Te.castShadow=!1}else U(0.05,0.075,0.14,F+0.72,c.helmetY-0.02,k*(de+0.02),m,u,!1),U(0.015,0.06,0.12,F+0.69,c.helmetY-0.02,k*(de+0.02),S,u,!1)}if(c.fw!=="none"){let k=c.noseTip-0.18,de=c.fwW/2,Te=c.fw==="small"||c.fw==="simple"?2:c.fw==="standard"?3:4;for(let z=0;z<Te;z++){let re=c.fwW-z*0.14,P=U(0.5-z*0.07,0.03,re,k-z*0.1,0.09+z*0.075,0,z===0?_:z===Te-1?x:E);P.rotation.z=-0.04+z*0.17}for(let z of[-1,1]){let re=U(0.46,0.025,0.3,k,0.13,z*(de-0.12),_,u,!1);re.rotation.x=z*-0.38,y(`fw-ep-${l}`,[[k-0.34,0.05],[k+0.3,0.05],[k+0.3,0.28],[k-0.05,0.37],[k-0.34,0.29]],0.03,E,z*de-0.015);for(let P=0;P<3;P++){let xe=U(0.3,0.016,0.02,k-0.02,0.16+P*0.07,z*(de+0.012),M,u,!1);xe.rotation.z=0.22}if(Te>=3)U(0.26,0.022,0.32,k-0.12,0.36,z*(de-0.18),_,u,!1).rotation.set(z*0.12,z*-0.2,0.3),U(0.2,0.02,0.16,k+0.05,0.3,z*(de-0.05),x,u,!1).rotation.set(z*0.3,0,0.15);w([k,0.13,z*0.1],[c.noseTip-0.05,0.28,z*0.05],0.022,M)}}let le;if(c.rw==="none"||c.rw==="lip"){if(c.rw==="lip"){let k=U(0.22,0.025,c.rwW,c.tailX+0.08,c.rwY,0,m);k.rotation.z=0.3}le=new ie(zn,M),le.scale.set(0.001,0.001,0.001),le.visible=!1,u.add(le)}else{let k=c.tailX+0.16;if(c.beam)for(let z=0;z<2;z++){let re=U(0.28-z*0.05,0.032,c.rwW*0.92,k+0.02-z*0.07,0.56+z*0.11,0,_);re.rotation.z=0.3+z*0.12}let de=U(0.42,0.04,c.rwW,k,c.rwY-0.08,0,E);de.rotation.z=0.34,le=new ie(bn(`drs-${c.rwW}`,()=>new ke(0.36,0.035,c.rwW)),E),le.position.set(k-0.16,c.rwY+0.04,0),le.rotation.z=0.42,le.castShadow=!o,u.add(le);let Te=new ie(zn,x);if(Te.scale.set(0.02,0.055,c.rwW),Te.position.set(-0.18,0.03,0),le.add(Te),!c.drs){let z=new ie(zn,M);z.scale.set(0.001,0.001,0.001),z.visible=!1,u.add(z),le=z}if(w([k+0.24,0.66,0],[k,c.rwY-0.08,0],0.045,M),c.drs)U(0.2,0.12,0.14,k-0.06,c.rwY-0.02,0,M,u,!1);for(let z of[-1,1]){y(`rw-ep-${l}`,[[k+0.3,c.rwY-0.46],[k-0.32,c.rwY-0.38],[k-0.32,c.rwY+0.16],[k+0.08,c.rwY+0.14],[k+0.3,c.rwY-0.12]],0.03,m,z*(c.rwW/2+0.005)-0.015);for(let P=0;P<3;P++){let xe=U(0.38,0.018,0.02,k-0.1,c.rwY-0.28+P*0.09,z*(c.rwW/2+0.028),M,u,!1);xe.rotation.z=0.25}let re=U(0.5,0.06,0.015,k-0.02,c.rwY+0.08,z*(c.rwW/2+0.025),x,u,!1);if(re.rotation.z=0.06,C(k-0.02,c.rwY-0.08,z*(c.rwW/2+0.034),0.28,z>0?0:Math.PI),c.rw==="high")w([c.rearX-0.55,0.55,z*0.18],[k-0.05,c.rwY-0.1,z*0.3],0.03,R)}}if(c.exhaust==="side")for(let k of[-1,1])w([1.5,0.5,k*0.3],[-0.6,0.44,k*0.36],0.045,S),w([-0.6,0.44,k*0.36],[-1.7,0.5,k*0.24],0.05,S);else if(c.exhaust==="trumpet")for(let k of[-1,1])w([-0.7,0.6,k*0.24],[-1.8,0.52,k*0.2],0.04,S);else{let k=new ie(bn("exhaust",()=>new sn(0.055,0.068,0.24,12)),R);if(k.rotation.z=Math.PI/2,k.position.set(c.tailX+0.24,0.62,0),u.add(k),c.exhaust==="modern"||c.exhaust==="turbo")for(let de of[-1,1]){let Te=new ie(bn("wastegate",()=>new sn(0.026,0.03,0.18,8)),S);Te.rotation.z=Math.PI/2,Te.position.set(c.tailX+0.26,0.56,de*0.11),u.add(Te)}if(c.exhaust==="rear"){let de=k.clone();de.position.z=0.14,k.position.z=-0.14,u.add(de)}}let Ke=new _e({color:"#550000",emissive:new De("#ff0000"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o});if(c.floor!=="none")U(0.06,0.24,0.13,c.tailX+0.02,0.52,0,Ke,u,!1);else O(0.045,c.tailX+0.06,0.55,0,Ke,0.6,1,1);let Re=`tyre-mat-${c.tyre}-${o}`,lt=fi.get(Re);if(!lt)lt=new _e({map:z_(c.tyre),roughness:0.72,metalness:0.02,envMapIntensity:o?0.35:0.7,transparent:o,opacity:o?0.3:1,depthWrite:!o}),fi.set(Re,lt);let xt=f("#8f96a3",0.3),ve=[],be=[],it=[],st=[],Xe=[[c.frontX,-1,!0],[c.frontX,1,!0],[c.rearX,-1,!1],[c.rearX,1,!1]];for(let[k,de,Te]of Xe){let z=Te?c.tyreRF:c.tyreRR,re=Te?c.tyreWF:c.tyreWR,P=re/2,xe=new Dt;xe.position.set(k,z,de*(c.halfW-P));let oe=new Dt;xe.add(oe);let Pe=bn(`tyre-${z}-${re}`,()=>{let pe=[new Ce(z*0.52,-P),new Ce(z*0.86,-P),new Ce(z*0.985,-P*0.82),new Ce(z,-P*0.45),new Ce(z,P*0.45),new Ce(z*0.985,P*0.82),new Ce(z*0.86,P),new Ce(z*0.52,P)];return new qr(pe,40)}),ye=new ie(Pe,lt);ye.rotation.x=Math.PI/2,ye.castShadow=!o,oe.add(ye);let rt=de*(P+0.004);if(c.rim==="spoke"){let pe=new ie(bn(`rimring-${z}`,()=>new Kn(z*0.54,0.028,8,28)),S);pe.position.z=rt,oe.add(pe);for(let ue=0;ue<12;ue++){let Ye=new ie(zn,S);Ye.scale.set(0.012,z*1.04,0.012),Ye.position.z=rt,Ye.rotation.z=ue/12*Math.PI*2,oe.add(Ye)}let Me=new ie(_c,S);Me.scale.set(0.07,0.07,0.05),Me.position.z=rt,oe.add(Me)}else{let pe=new ie(bn(`rim-${z}-${re}`,()=>new sn(z*0.54,z*0.54,re*0.92,28)),c.rim==="cover"?_:xt);if(pe.rotation.x=Math.PI/2,oe.add(pe),c.rim==="cover"){let ue=new ie(bn(`coverring-${z}`,()=>new Kn(z*0.4,0.02,8,32)),x);ue.position.z=rt,oe.add(ue);let Ye=new ie(zn,x);Ye.scale.set(0.07,z*0.95,0.02),Ye.position.z=rt,oe.add(Ye)}else for(let ue=0;ue<5;ue++){let Ye=new ie(zn,c.rim==="steel"?xt:_);Ye.scale.set(0.07,z*1.02,0.035),Ye.position.z=rt,Ye.rotation.z=ue/5*Math.PI*2,oe.add(Ye)}let Me=new ie(bn("hubnut",()=>new sn(0.062,0.062,0.06,6)),x);Me.rotation.x=Math.PI/2,Me.position.z=de*(P+0.02),oe.add(Me)}if(c.tyre!=="tread"){let pe=new _e({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Me=new ie(bn(`ring-${z}`,()=>new Kn(z*0.8,0.018,8,40)),pe);Me.position.z=de*(P+0.002),oe.add(Me),st.push(pe)}let We=new _e({color:"#1a0500",emissive:new De("#ff4400"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Le=new ie(bn("brakedisc",()=>new sn(0.13,0.13,0.05,16)),We);if(Le.rotation.x=Math.PI/2,Le.position.z=de*(P-0.05),xe.add(Le),it.push(We),c.fw!=="none"){let pe=U(Te?0.36:0.28,Te?0.36:0.3,0.14,k+0.05,z+0.02,de*(c.halfW-re-0.06),M);pe.rotation.z=-0.06,U(0.2,0.2,0.03,k+0.22,z+0.04,de*(c.halfW-re-0.06),_,u,!1)}if(u.add(xe),be.push(oe),Te)ve.push(xe);let N=z,A=de*(c.halfW-re+0.04),ee=de*(c.bodyHalf-0.06);if(c.openFace)w([k+0.3,N+0.12,ee],[k,N+0.14,A],0.024,R),w([k-0.3,N+0.12,ee],[k,N+0.14,A],0.024,R),w([k+0.32,N-0.14,ee],[k,N-0.12,A],0.024,R),w([k-0.32,N-0.14,ee],[k,N-0.12,A],0.024,R);else Z([k+0.34,N+0.15,ee],[k+0.04,N+0.17,A]),Z([k-0.34,N+0.15,ee],[k-0.04,N+0.17,A]),Z([k+0.36,N-0.15,ee],[k+0.04,N-0.13,A],0.11,0.032),Z([k-0.36,N-0.15,ee],[k-0.04,N-0.13,A],0.11,0.032),w([k+(Te?0.18:-0.2),N+0.42,de*0.24],[k,N+0.18,A],0.02,R),w([k-0.3,N+0.02,ee],[k-0.06,N,A],0.018,R)}if(h!=="classic"){let k=c.style==="classic50"||c.style==="cigar60",de=c.style==="wedge70"||c.style==="turbo80",Te=c.sidepod==="wide"?0.56:c.sidepod==="rad"?0.52:0.5,z=c.sidepod==="wide"?0.3:c.sidepod==="rad"?0.28:0.26,re=k?0.3:Te+z-0.005,P=c.style==="cigar60"?1.15:k?1.7:2.25,xe=c.style==="cigar60"?-0.32:k?0.05:-0.48,oe=k?0.36:0.3,Pe=k?0.72:0.7,ye=c.style==="hybrid14"?1.5:k?1.1:de?1.62:1.68,rt=c.style==="classic50"?0.78:c.style==="cigar60"?0.71:de?0.535:c.style==="hybrid14"?0.64:0.6,We=k?-0.06:de?-0.24:-0.2,Le=k?1.7:de?1.6:1.55,N=c.style!=="cigar60",A=k?-1.35:-1.38,ee=k?0.72:0.905,pe=k?0.18:0.14,Me=k?0.95:1.3,ue=(ot,ze,Ue,pt,dt,vt,Y,Oe=0,Se=0,we=0)=>{let Qe=U(ot,ze,Ue,pt,dt,vt,Y,u,!1);return Qe.rotation.set(Oe,Se,we),Qe},Ye=(ot,ze,Ue,pt,dt,vt=0,Y=0)=>ue(ot,0.024,ze,ye+Ue,rt+Ue*We+vt,pt,dt,0,Y,We),Ge=(ot,ze,Ue,pt,dt,vt=0,Y=0)=>{if(N)ue(ot,0.024,ze,A+Ue,ee+Ue*pe+vt,pt,dt,0,Y,pe)},Je=(ot,ze,Ue,pt,dt)=>{for(let vt of[-1,1])ue(ot,ze,0.028,Ue,pt,vt*re,dt)},_t=(ot,ze,Ue,pt=0)=>{for(let dt of[-1,1])y(`pat-${ot}`,ze,0.028+pt,Ue,dt*re-0.014-pt/2)},Ne=xe-P/2,nt=xe+P/2;if(h==="twin"){let ot=k?0.115:0.07,ze=k?0.095:0.075;Ye(Le,k?0.09:0.07,0,0,m,0.014),Ge(Me,k?0.09:0.07,0,0,m,0.014);for(let Ue of[-1,1])Ye(Le*0.86,ze,-0.06,Ue*ot,x),Ge(Me,ze,0,Ue*ot,x);Je(P,0.055,xe,k?0.64:0.66,x),Je(P,0.04,xe,k?0.55:0.575,E)}else if(h==="diagonal"){let ot=k?Ne:-1.325,ze=k?nt:0.625;_t(`diag-main-${l}`,[[ot,Pe],[ot+0.45,Pe],[ze-0.35,oe],[ze-0.8,oe]],x),_t(`diag-wing-${l}`,[[ze-0.55,Pe],[ze-0.36,Pe],[ze,oe+0.1],[ze-0.19,oe+0.1]],E);let Ue=k?0.42:de?0.44:0.16;Ye(k||de?0.26:0.22,Ue,0.34,0,x,0.02,0.52),Ye(0.2,Ue*1.08,-0.08,0,E,0.02,0.52),Ge(0.24,k?0.34:0.36,0.05,0,x,0.02,0.52)}else if(h==="retro"){let ot=(oe+Pe)/2;Je(P,0.11,xe,Pe-0.055,x),Je(P,0.07,xe,ot+0.015,E),Je(P,0.11,xe,oe+0.085,x);let ze=k?[0.4,0.44,0.48]:de?[0.5,0.56,0.62]:[0.2,0.24,0.28];Ye(0.16,ze[0],0.44,0,x,0.012),Ye(0.14,ze[1],0.16,0,E,0.012),Ye(0.16,ze[2],-0.14,0,x,0.012),Ge(0.18,k?0.36:0.4,0.1,0,E,0.012),Ge(0.14,k?0.32:0.36,-0.16,0,x,0.012)}else if(h==="split"){Je(P,k?0.32:0.3,xe,k?0.46:0.42,E),Je(P,0.055,xe,k?0.655:0.6,x);let ot=k?0.24:de?0.3:0.11,ze=k?0.12:de?0.15:0.057;Ye(Le*0.88,ot,-0.04,-ze,x,0.002),Ye(Le*0.88,ot,-0.04,ze,E,0.002);let Ue=k?0.2:0.2;Ge(Me,Ue,0,-Ue/2,x,0.002),Ge(Me,Ue,0,Ue/2,E,0.002)}else if(h==="chevron"){let ot=(oe+Pe)/2,ze=k?Ne:-1.3,Ue=k?nt:0.35;_t(`chev-main-${l}`,[[ze,Pe],[Ue,ot],[ze,oe],[ze,oe+0.14],[ze+0.75,ot],[ze,Pe-0.14]],x),_t(`chev-wing-${l}`,[[ze,Pe-0.08],[ze+0.95,ot],[ze,oe+0.08],[ze,oe+0.16],[ze+0.38,ot],[ze,Pe-0.16]],E,0.004);let pt=k?0.66:de?0.6:0.46,dt=k?0.14:0.09,vt=k?0.15:de?0.14:0.075;for(let Y of[-1,1])if(ue(pt,0.024,dt,ye+0.12,rt+0.12*We+0.01,Y*vt,x,Y*0.3,Y*0.52,We),ue(pt*0.8,0.024,dt*0.8,ye-0.34,rt-0.34*We+0.01,Y*vt*0.9,E,Y*0.3,Y*0.52,We),N)ue(pt*0.85,0.024,dt,A+0.05,ee+0.05*pe+0.01,Y*vt*0.95,x,Y*0.34,Y*0.52,pe)}}if(!o){let k=Mc("blob",128,64,(re)=>{let P=re.createRadialGradient(64,32,4,64,32,62);P.addColorStop(0,"rgba(0,0,0,0.5)"),P.addColorStop(0.72,"rgba(0,0,0,0.28)"),P.addColorStop(1,"rgba(0,0,0,0)"),re.fillStyle=P,re.save(),re.translate(64,32),re.scale(1,0.5),re.translate(-64,-32),re.fillRect(0,-32,128,128),re.restore()}),de="blob-mat",Te=fi.get("blob-mat");if(!Te)Te=new Mn({map:k,transparent:!0,depthWrite:!1}),fi.set("blob-mat",Te);let z=new ie(Kd,Te);z.scale.set(c.noseTip-c.tailX+0.5,c.halfW*2+0.45,1),z.rotation.x=-Math.PI/2,z.position.set((c.noseTip+c.tailX)/2,0.012,0),z.renderOrder=1,u.add(z)}return{group:d,proc:u,glbWheels:[],glbSpin:0,colors:{body:t,stripe:i,wing:s,ghost:o},frontWheels:ve,extraFront:ve,extraSpin:be,allWheels:[],steering:Ae,drsFlap:le,brakeGlow:it,rainLight:Ke,compoundRings:st}}function Qt(t,i=1,s=256){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d");t(a,s);let l=new Gi(o);return l.wrapS=l.wrapT=Ws,l.repeat.set(i,i),l.anisotropy=8,l.colorSpace=Pn,l}function Ti(t,i,s,o=0,a=0.08,l){let h=t.length,c=new Float32Array(h*2*3),d=new Float32Array(h*2*2),u=[],p=0;for(let m=0;m<h;m++){let x=t[m],E=t[(m+1)%h],b=t[(m-1+h)%h],M=E[0]-b[0],_=E[1]-b[1],R=Math.hypot(M,_)||1;M/=R,_/=R;let S=-_,D=M,U=x[0]+S*o,O=x[1]+D*o,w=s+(l?l[m]??0:0);c.set([U+S*i,w,O+D*i],m*6),c.set([U-S*i,w,O-D*i],m*6+3),d.set([p*a,1],m*4),d.set([p*a,0],m*4+2),p+=Math.hypot(E[0]-x[0],E[1]-x[1]);let Z=(m+1)%h;u.push(m*2,Z*2,m*2+1,m*2+1,Z*2,Z*2+1)}let f=new qt;return f.setAttribute("position",new Kt(c,3)),f.setAttribute("uv",new Kt(d,2)),f.setIndex(u),f.computeVertexNormals(),f}function Xi(t,i,s,o,a){let l=document.createElement("canvas");l.width=512,l.height=Math.max(64,Math.min(256,Math.round(512*a/o)));let h=l.getContext("2d");h.fillStyle=i,h.fillRect(0,0,l.width,l.height),h.strokeStyle=s,h.lineWidth=Math.max(4,l.height*0.045),h.strokeRect(h.lineWidth,h.lineWidth,l.width-h.lineWidth*2,l.height-h.lineWidth*2),h.fillStyle=s,h.textAlign="center",h.textBaseline="middle";let c=l.height*0.54;h.font=`bold ${c}px sans-serif`;while(h.measureText(t).width>l.width*0.88&&c>12)c*=0.9,h.font=`bold ${c}px sans-serif`;h.fillText(t,l.width/2,l.height/2+c*0.04);let d=new Gi(l);return d.colorSpace=Pn,d.anisotropy=8,new ie(new nn(o,a),new _e({map:d,roughness:0.55}))}function k_(t,i,s){let o=t.length,a=new Float32Array(o*4*3),l=new Float32Array(o*4*2),h=[],c=0;for(let u=0;u<o;u++){let p=t[u],f=t[(u+1)%o],m=t[(u-1+o)%o],x=f[0]-m[0],E=f[1]-m[1],b=Math.hypot(x,E)||1;x/=b,E/=b;let M=-E,_=x,R=i[u]??0,S=s+Math.min(26,R*1.1);a.set([p[0]+M*s,R-0.04,p[1]+_*s],u*12),a.set([p[0]+M*S,-0.12,p[1]+_*S],u*12+3),a.set([p[0]-M*s,R-0.04,p[1]-_*s],u*12+6),a.set([p[0]-M*S,-0.12,p[1]-_*S],u*12+9);let D=c*0.045;l.set([D,1,D,0,D,1,D,0],u*8),c+=Math.hypot(f[0]-p[0],f[1]-p[1]);let U=(u+1)%o;h.push(u*4,U*4,u*4+1,u*4+1,U*4,U*4+1),h.push(u*4+2,u*4+3,U*4+2,u*4+3,U*4+3,U*4+2)}let d=new qt;return d.setAttribute("position",new Kt(a,3)),d.setAttribute("uv",new Kt(l,2)),d.setIndex(h),d.computeVertexNormals(),d}function W_(t,i,s,o,a){let l=t.length,h=[],c=[],d=[],u=0,p=(m)=>{let x=(m%l+l)%l,E=t[x],b=t[(x+1)%l],M=t[(x-1+l)%l],_=b[0]-M[0],R=b[1]-M[1],S=Math.hypot(_,R)||1;return _/=S,R/=S,[E[0]-R*s,i[x]??0,E[1]+_*s]};for(let m=0;m<l;m++){let[x,E,b]=p(m);h.push(x,E-0.05,b,x,E+o,b),c.push(u*0.14,0,u*0.14,1);let M=t[m],_=t[(m+1)%l];u+=Math.hypot(_[0]-M[0],_[1]-M[1]);let R=(m+1)%l,S=m<l*0.055||m>l*0.945;if(a&&S)continue;d.push(m*2,R*2,m*2+1,m*2+1,R*2,R*2+1)}let f=new qt;return f.setAttribute("position",new Rt(h,3)),f.setAttribute("uv",new Rt(c,2)),f.setIndex(d),f.computeVertexNormals(),f}var V_=["#2fbf71","#ffd12e","#e10600"];function Zd(t,i,s,o,a,l){let h=t.length,c=new Float32Array(h*2*3),d=new Float32Array(h*2*3),u=[],p=new De;for(let m=0;m<h;m++){let x=t[m],E=t[(m+1)%h],b=t[(m-1+h)%h],M=E[0]-b[0],_=E[1]-b[1],R=Math.hypot(M,_)||1;M/=R,_/=R;let S=-_,D=M,U=i[m]??0,O=x[0]+S*U,w=x[1]+D*U,Z=(o[m]??0)+0.1,y=s[m]??0,C=l&&y===0?0:a;c.set([O+S*C,Z,w+D*C],m*6),c.set([O-S*C,Z,w-D*C],m*6+3),p.set(V_[y]??"#2fbf71"),d.set([p.r,p.g,p.b],m*6),d.set([p.r,p.g,p.b],m*6+3);let F=(m+1)%h;u.push(m*2,F*2,m*2+1,m*2+1,F*2,F*2+1)}let f=new qt;return f.setAttribute("position",new Kt(c,3)),f.setAttribute("color",new Kt(d,3)),f.setIndex(u),f}var jd=new Tn,Qd=new Tn,ef=new Tn,X_=new B(0,1,0),Y_=new B(0,0,1),q_=new B(1,0,0);function xa(t,i,s,o){jd.setFromAxisAngle(X_,-i),Qd.setFromAxisAngle(Y_,s),ef.setFromAxisAngle(q_,o),t.quaternion.copy(jd).multiply(Qd).multiply(ef)}var K_={day:{bg:"#9fc3e2",fog:[420,2100],hemi:1.28,sun:2.35,sunColor:"#fff2dd",exposure:1.03},sunset:{bg:"#3a2b3d",fog:[300,1550],hemi:0.58,sun:1.65,sunColor:"#ff9a4d",exposure:1.06},night:{bg:"#070a12",fog:[240,1250],hemi:0.32,sun:0.4,sunColor:"#bcd2ff",exposure:1.1}},jt={id:"generic",grassBase:"#3a5c31",grassSpeck:["#446a39","#33552d","#4d753f","#3a6034","#557f45","#2e4f2a"],grassBlade:["rgba(96,140,74,0.5)","rgba(38,66,34,0.55)"],grassWorn:"rgba(122,110,72,0.10)",ground:{dark:[0.74,0.86,0.7],light:[1.06,1.04,0.9],dry:[1.14,1.02,0.72],hill:[0.58,0.76,0.72],meadow:[1.1,1.08,0.78],rock:[0.82,0.8,0.76],dip:[0.66,0.8,0.66],apron:[0.94,1,0.88]},moundAmp:6.5,hillAmp:1,hillStart:0.8,treeDensity:1,pineShare:0.46,oakShare:0.34,treeH:1,treeOff:[30,130],canopy:["#3c6b38","#2f5c33","#4a7a3c","#5d8438","#35663a","#6b8a3c"],glbTint:["#ffffff","#e8f2e2","#d4e6cc","#cfe0c2","#e2ecc8","#f4ecd8","#e8d8b0"],leafDark:"#2f6636",leafGreen:"#478a3e",bushMul:1,rockMul:1,hedge:!0,hedgeCols:["#2e5c30","#356636","#2a522c","#3d7038"],tuftMul:1,tuftTint:["#ffffff","#d8ecc8","#b8d8a0","#e8e0b8","#c8e8c0","#f0e6c8"],patchCols:["#2c4f2a","#5d7a38","#7a7a48","#3a6034","#8a7a52","#6b8a3c","#97855f"],stripCols:["#2c4f2a","#7a9a52","#5d7a38","#a8a468"],skylineMul:1,skylineR:[0.92,1.3],skylineH:[16,58],skylinePalette:["#ffffff","#d8dee8","#c4cddc","#e6ddce","#bcc8d8","#d0d4da"],skylineMinDist:150,skylineGlow:1,hillTreeMul:1,hillTreeCols:["#2c5231","#355e36","#274a30","#3f6b3a"],nearBuildings:null,water:null,landmark:"none",palms:0,cactus:!1,floodCount:28,floodH:15,floodGlow:1,skyTop:"#4f86bd",skyHorizon:"#d7e5f0",fogDay:"#9fc3e2",hemiGround:"#3d4f36",kerb:"#c8102e",runoffTint:"#ffffff",paintedTint:"#ffffff",skirtTint:"#b9c4ae",hoardPalette:["#ffffff","#e8b4b0","#a9c6e8","#f2d492","#a8d8c8","#d8d5cc","#f0c8a0","#b8c4e0"]},Ma={grassBase:"#c2a878",grassSpeck:["#cdb287","#b39a68","#d8c096","#a98f5e","#e2cca4","#9c8455"],grassBlade:["rgba(150,128,84,0.45)","rgba(120,100,62,0.5)"],grassWorn:"rgba(160,138,96,0.16)",ground:{dark:[0.92,0.88,0.78],light:[1.08,1.04,0.92],dry:[1.14,1.06,0.86],hill:[0.98,0.9,0.74],meadow:[1.06,1,0.84],rock:[0.9,0.84,0.74],dip:[0.88,0.84,0.72],apron:[1.02,0.98,0.88]},canopy:["#6b7a42","#5d6e3a","#7a8448","#66743e"],glbTint:["#e8e0c0","#dcd2ac","#efe6c8","#d4c69c"],leafDark:"#55663a",leafGreen:"#6d7f44",hedge:!1,tuftTint:["#e8dcb4","#dcc898","#f0e4c0","#cdb884"],patchCols:["#b39a68","#cdb287","#a98f5e","#d8c096","#9c8455"],stripCols:["#bfa678","#d3ba8a","#a98f5e","#e0c89c"],skirtTint:"#d8c8a4",runoffTint:"#e8d8b0",paintedTint:"#d8e2d8"},Js={grassBase:"#46543e",grassSpeck:["#50604a","#3e4c38","#5a6a50","#46543e","#64745a","#384434"],grassBlade:["rgba(110,128,96,0.45)","rgba(52,64,48,0.5)"],grassWorn:"rgba(110,104,88,0.14)",ground:{dark:[0.8,0.86,0.78],light:[1.02,1.02,0.94],dry:[1.08,1.02,0.86],hill:[0.72,0.8,0.78],meadow:[1.04,1.04,0.9],rock:[0.86,0.86,0.84],dip:[0.74,0.82,0.76],apron:[0.96,1,0.92]},skirtTint:"#a8b09c",paintedTint:"#cfd8dc"},jr={grassBase:"#2f5c2e",grassSpeck:["#3a6e36","#28502a","#47803e","#326233","#528c44","#234826"],grassBlade:["rgba(84,140,70,0.55)","rgba(30,62,32,0.55)"],canopy:["#2e6634","#245c2e","#3a7a3c","#2f6e3a","#478544","#356e34"],leafDark:"#265c30",leafGreen:"#3c7f3a"},$_={generic:{...jt},"generic-dry":{...jt,id:"generic-dry",grassBase:"#5c6636",grassSpeck:["#6b753e","#4e5a30","#7a8448","#5c6636","#8a9252","#46522c"],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],treeDensity:0.75,moundAmp:8,skyTop:"#5a8fc0",skyHorizon:"#e2e2cc",fogDay:"#b4c8d4",hemiGround:"#4c4f34",skirtTint:"#c0c09c"},"generic-lush":{...jt,...jr,id:"generic-lush",treeDensity:1.25,pineShare:0.3,oakShare:0.45,moundAmp:8,fogDay:"#a8c4c8",skyHorizon:"#dcead8"},harbour:{...jt,...Js,id:"harbour",moundAmp:3,hillAmp:0.55,hillStart:0.95,treeDensity:0.32,pineShare:0.2,oakShare:0.5,treeH:0.8,treeOff:[24,70],bushMul:0.4,rockMul:0.3,hedge:!1,tuftMul:0.25,skylineMul:1.5,skylineR:[0.6,0.95],skylineH:[22,62],skylineMinDist:80,skylinePalette:["#f2e4cc","#e8d4b4","#f6ecd8","#e0c8a8","#efe0c4","#dcc4a0"],hillTreeMul:0.35,nearBuildings:{stepM:26,h:[17,40],palette:["#f4e8d0","#ecd8b8","#f8f0dc","#e4cba6","#f0dec0","#e8d0ac"]},water:{color:"#1d6f8a",boats:30},palms:26,floodCount:20,floodH:13,skyTop:"#3f83c4",skyHorizon:"#d8ecf2",fogDay:"#a8cadd",hemiGround:"#44503e",hoardPalette:["#ffffff","#f2d492","#a9c6e8","#e8b4b0","#d8d5cc","#f0c8a0"]},"marina-city":{...jt,...Js,id:"marina-city",moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.45,pineShare:0.1,oakShare:0.55,treeOff:[24,80],bushMul:0.6,rockMul:0.2,hedge:!0,tuftMul:0.4,skylineMul:1.7,skylineR:[0.55,0.95],skylineH:[38,105],skylineMinDist:85,skylinePalette:["#dfe8f2","#c8d6e6","#eef2f6","#b8cadd","#d4e0ee"],skylineGlow:1.9,hillTreeMul:0.15,nearBuildings:{stepM:30,h:[34,86],palette:["#e2eaf2","#ccd9e8","#f0f3f6","#bccfe2","#d8e4f0"]},water:{color:"#175d78",boats:16},palms:34,floodCount:40,floodH:17,floodGlow:1.7,skyTop:"#4a84bc",skyHorizon:"#d4e6ee",fogDay:"#a4c2d4",hemiGround:"#3c4a42",kerb:"#1d7a8c"},"neon-street":{...jt,...Ma,id:"neon-street",moundAmp:3,hillAmp:0.5,hillStart:1,treeDensity:0.22,pineShare:0.15,oakShare:0.4,treeOff:[24,70],bushMul:0.35,rockMul:0.4,tuftMul:0.2,skylineMul:1.6,skylineR:[0.55,0.95],skylineH:[34,95],skylineMinDist:85,skylinePalette:["#e8d8e2","#d4c4dc","#f2e4d4","#c4d2e4","#e6d4c2"],skylineGlow:2.1,hillTreeMul:0.1,nearBuildings:{stepM:30,h:[28,74],palette:["#ecdce4","#d8cce0","#f4e8d8","#ccd8ea","#e8d8c4"]},palms:30,floodCount:40,floodH:17,floodGlow:1.8,skyTop:"#5a8cc0",skyHorizon:"#ecdcc4",fogDay:"#c0c4c8",hemiGround:"#50483a"},street:{...jt,...Js,id:"street",moundAmp:3.5,hillAmp:0.55,hillStart:0.95,treeDensity:0.4,pineShare:0.25,oakShare:0.45,treeOff:[24,80],bushMul:0.5,rockMul:0.3,tuftMul:0.35,skylineMul:1.45,skylineR:[0.6,1],skylineH:[26,72],skylineMinDist:85,skylineGlow:1.4,hillTreeMul:0.25,nearBuildings:{stepM:28,h:[22,58],palette:["#e8e2d4","#d8d4c8","#f0ead8","#ccd4dc","#e2d8c2"]},floodCount:34,floodH:16,floodGlow:1.3,fogDay:"#aebfcc",hemiGround:"#424c40"},"forest-hills":{...jt,...jr,id:"forest-hills",moundAmp:11,hillAmp:1.7,hillStart:0.68,treeDensity:1.55,pineShare:0.72,oakShare:0.16,treeH:1.22,treeOff:[26,150],bushMul:1.2,rockMul:1.3,tuftMul:1.1,skylineMul:0.22,skylineR:[1.15,1.5],skylineH:[12,30],skylineMinDist:220,hillTreeMul:1.7,hillTreeCols:["#22482a","#2c5231","#1e4028","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7cae",skyHorizon:"#cfded2",fogDay:"#9cb8b0",hemiGround:"#2e4630",skirtTint:"#9cb294"},airfield:{...jt,id:"airfield",grassBase:"#4a6638",grassSpeck:["#567442","#3f5a32","#62804a","#4a6638","#6e8c52","#38502c"],moundAmp:1.6,hillAmp:0.22,hillStart:1.15,treeDensity:0.42,pineShare:0.3,oakShare:0.45,treeH:0.85,treeOff:[40,150],bushMul:0.6,rockMul:0.3,hedge:!0,tuftMul:0.8,skylineMul:0.3,skylineR:[1.15,1.5],skylineH:[10,26],skylineMinDist:240,hillTreeMul:0.25,landmark:"hangars",floodCount:22,floodH:14,skyTop:"#5589ba",skyHorizon:"#dde6ea",fogDay:"#aec6d4",hemiGround:"#42523a"},ferris:{...jt,id:"ferris",moundAmp:7,hillAmp:0.9,hillStart:0.85,treeDensity:0.95,pineShare:0.35,oakShare:0.4,treeOff:[28,130],skylineMul:0.55,skylineR:[0.95,1.3],skylineH:[14,38],skylineMinDist:170,hillTreeMul:0.9,landmark:"ferris",skyTop:"#4c88c2",skyHorizon:"#dceaee",fogDay:"#a6c4d8"},park:{...jt,...jr,id:"park",moundAmp:5,hillAmp:0.7,hillStart:0.9,treeDensity:1.35,pineShare:0.18,oakShare:0.62,treeH:1.38,treeOff:[26,140],bushMul:1.1,rockMul:0.5,tuftMul:1.1,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[14,36],skylineMinDist:200,hillTreeMul:1.1,landmark:"banking",skyTop:"#4c86ba",skyHorizon:"#d8e8da",fogDay:"#a2c0b2",hemiGround:"#33492f"},desert:{...jt,...Ma,id:"desert",moundAmp:4.5,hillAmp:0.65,hillStart:0.95,treeDensity:0.14,pineShare:0.1,oakShare:0.3,treeH:0.75,treeOff:[34,140],bushMul:0.35,rockMul:1.6,tuftMul:0.18,skylineMul:0.5,skylineR:[0.95,1.35],skylineH:[14,44],skylineMinDist:190,skylinePalette:["#efe2c8","#e2d2ae","#f6ecd6","#d8c49c"],skylineGlow:1.5,hillTreeMul:0.06,palms:42,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#5d94c6",skyHorizon:"#f0e2c2",fogDay:"#c8c2ac",hemiGround:"#6a5c40",kerb:"#1d8a8c",hoardPalette:["#ffffff","#f2d492","#a8d8c8","#e8b4b0","#d8d5cc","#f0c8a0"]},"desert-marina":{...jt,...Ma,id:"desert-marina",moundAmp:3,hillAmp:0.45,hillStart:1,treeDensity:0.2,pineShare:0.1,oakShare:0.35,treeH:0.8,treeOff:[28,110],bushMul:0.5,rockMul:0.8,tuftMul:0.25,skylineMul:1,skylineR:[0.7,1.1],skylineH:[24,66],skylineMinDist:120,skylinePalette:["#f0e6d2","#dfe6ea","#f6efe0","#ccd8de"],skylineGlow:1.7,hillTreeMul:0.08,nearBuildings:{stepM:42,h:[16,42],palette:["#f2ead8","#e2e8ea","#f8f2e2","#d2dee2"]},water:{color:"#1a6f8c",boats:18},palms:48,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#548fc4",skyHorizon:"#eee4c6",fogDay:"#bcc4b2",hemiGround:"#5f5a42",kerb:"#1d8a8c"},corniche:{...jt,...Ma,...Js,id:"corniche",grassBase:"#8a8a72",grassSpeck:["#97977e","#7a7a64","#a4a48c","#8a8a72","#b0ae96","#6e6e5a"],moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.25,pineShare:0.1,oakShare:0.4,treeOff:[26,90],bushMul:0.4,rockMul:0.4,hedge:!1,tuftMul:0.2,skylineMul:1.35,skylineR:[0.6,1],skylineH:[30,84],skylineMinDist:90,skylineGlow:1.8,hillTreeMul:0.08,nearBuildings:{stepM:34,h:[24,64],palette:["#f0e8d8","#e0dccc","#f6f0e0","#d4dde2"]},water:{color:"#1a7290",boats:12},palms:40,floodCount:42,floodH:18,floodGlow:1.8,skyTop:"#548fc2",skyHorizon:"#ece0c4",fogDay:"#b8c2ba",hemiGround:"#55584a"},dunes:{...jt,id:"dunes",grassBase:"#7a7f52",grassSpeck:["#8a8f5e","#6b7046","#9a9c6c","#7a7f52","#aab078","#5e633e"],grassBlade:["rgba(150,152,104,0.5)","rgba(96,100,64,0.5)"],grassWorn:"rgba(196,178,132,0.22)",ground:{dark:[0.94,0.96,0.8],light:[1.1,1.08,0.9],dry:[1.16,1.1,0.84],hill:[1.04,1.02,0.84],meadow:[1.1,1.08,0.86],rock:[0.98,0.94,0.82],dip:[0.9,0.94,0.8],apron:[1,1.02,0.9]},moundAmp:5.5,hillAmp:0.4,hillStart:1.05,treeDensity:0.38,pineShare:0.62,oakShare:0.15,treeH:0.8,treeOff:[30,120],canopy:["#4a6638","#3e5c32","#567242","#446038"],bushMul:0.7,rockMul:0.3,hedge:!1,tuftMul:0.7,tuftTint:["#e6e0b8","#d8dcae","#f0eac4","#cdd2a0"],patchCols:["#c9b586","#b7a26e","#d8c69a","#8a8f5e","#a89a6c"],stripCols:["#c9b586","#9a9c6c","#d8c69a","#7a7f52"],skylineMul:0.55,skylineR:[0.85,1.2],skylineH:[14,38],skylineMinDist:140,hillTreeMul:0.3,landmark:"dunes",nearBuildings:{stepM:52,h:[10,24],palette:["#f0e6d2","#e4d8c0","#f6efe0","#dccbb0"]},water:{color:"#2a6f8e",boats:8},floodCount:24,floodH:15,skyTop:"#4f88ba",skyHorizon:"#e2e8e2",fogDay:"#b2c4c2",hemiGround:"#565a42",skirtTint:"#c4c09a",runoffTint:"#e4d4a8"},cactus:{...jt,id:"cactus",grassBase:"#6b6e3e",grassSpeck:["#7a7d48","#5c6034","#8a8c54","#6b6e3e","#989a60","#4e5230"],grassBlade:["rgba(150,150,96,0.45)","rgba(84,86,52,0.5)"],grassWorn:"rgba(170,146,100,0.18)",moundAmp:8,hillAmp:0.85,hillStart:0.85,treeDensity:0.45,pineShare:0.2,oakShare:0.55,treeH:0.85,treeOff:[32,140],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],glbTint:["#e4e4c2","#d8dcb2","#ececc8","#ccd2a2"],bushMul:0.7,rockMul:1.5,hedge:!1,tuftMul:0.45,patchCols:["#8a7a52","#a3916b","#6b6e3e","#97855f","#7a7a48"],skylineMul:0.6,skylineR:[0.95,1.3],skylineH:[16,48],skylineMinDist:180,hillTreeMul:0.4,cactus:!0,skyTop:"#5790c2",skyHorizon:"#ece2c4",fogDay:"#b8c4b4",hemiGround:"#54543a",skirtTint:"#bcbc94",runoffTint:"#e0d0a4",paintedTint:"#d8e0ce"},"warm-city":{...jt,...Js,id:"warm-city",moundAmp:4,hillAmp:0.6,hillStart:0.95,treeDensity:0.65,pineShare:0.25,oakShare:0.5,treeOff:[26,100],bushMul:0.7,rockMul:0.4,tuftMul:0.5,skylineMul:1.3,skylineR:[0.62,1],skylineH:[24,68],skylineMinDist:95,skylinePalette:["#f2dfc2","#e6cba4","#f6ead2","#dcb98e","#ecd8b8"],skylineGlow:1.35,hillTreeMul:0.3,nearBuildings:{stepM:32,h:[15,40],palette:["#f4e2c4","#eaccA2","#f8eed6","#e0bc8c","#eed6ae"]},palms:18,floodCount:32,floodH:16,floodGlow:1.25,skyTop:"#4f8abe",skyHorizon:"#f0e2c8",fogDay:"#b4c2bc",hemiGround:"#4c4c3c",hoardPalette:["#ffffff","#f2c492","#e8a8a0","#a8d8c8","#f2d492","#d8d5cc"]},tropical:{...jt,...jr,id:"tropical",moundAmp:9,hillAmp:1.15,hillStart:0.78,treeDensity:1.45,pineShare:0.14,oakShare:0.6,treeH:1.18,treeOff:[26,145],bushMul:1.3,rockMul:0.7,tuftMul:1.15,skylineMul:0.85,skylineR:[0.8,1.2],skylineH:[20,58],skylineMinDist:140,hillTreeMul:1.4,palms:30,skyTop:"#4382bc",skyHorizon:"#d4eadc",fogDay:"#9ec2bc",hemiGround:"#2e4a32"},lakeside:{...jt,id:"lakeside",moundAmp:4.5,hillAmp:0.6,hillStart:0.95,treeDensity:0.95,pineShare:0.28,oakShare:0.5,treeOff:[26,120],bushMul:0.9,rockMul:0.4,skylineMul:1.35,skylineR:[0.62,1],skylineH:[28,80],skylineMinDist:95,skylineGlow:1.45,hillTreeMul:0.45,water:{color:"#226f8c",boats:14},floodCount:30,floodH:16,floodGlow:1.2,skyTop:"#4a86bc",skyHorizon:"#d8eaf0",fogDay:"#a6c2d2",hemiGround:"#3a4c3c"},miami:{...jt,...Js,id:"miami",moundAmp:2.5,hillAmp:0.35,hillStart:1.05,treeDensity:0.4,pineShare:0.08,oakShare:0.5,treeOff:[26,90],bushMul:0.6,rockMul:0.2,tuftMul:0.4,skylineMul:1.5,skylineR:[0.58,0.98],skylineH:[34,92],skylineMinDist:90,skylinePalette:["#f2e8e2","#e2d8dc","#f8f0e8","#d2dde2","#ecdcd2"],skylineGlow:1.7,hillTreeMul:0.12,nearBuildings:{stepM:38,h:[22,62],palette:["#f4eae2","#e6d8da","#faf2e8","#d6e0e4"]},water:{color:"#1e7a96",boats:18},palms:52,floodCount:36,floodH:17,floodGlow:1.5,skyTop:"#4486c2",skyHorizon:"#e2ecdc",fogDay:"#aec6c6",hemiGround:"#44503e",kerb:"#1d9a9c"},mountain:{...jt,...jr,id:"mountain",moundAmp:10,hillAmp:1.9,hillStart:0.62,treeDensity:1.2,pineShare:0.6,oakShare:0.25,treeH:1.15,treeOff:[28,145],bushMul:1,rockMul:1.7,tuftMul:1,skylineMul:0.18,skylineR:[1.2,1.55],skylineH:[10,28],skylineMinDist:240,hillTreeMul:1.8,hillTreeCols:["#264a2e","#2c5231","#214228","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7fb2",skyHorizon:"#d2e0e4",fogDay:"#9eb6c0",hemiGround:"#304636"},coastal:{...jt,id:"coastal",moundAmp:5,hillAmp:0.75,hillStart:0.9,treeDensity:0.8,pineShare:0.4,oakShare:0.4,treeOff:[28,125],skylineMul:0.8,skylineR:[0.8,1.2],skylineH:[18,52],skylineMinDist:140,hillTreeMul:0.7,water:{color:"#24708e",boats:10},palms:14,skyTop:"#4c88bc",skyHorizon:"#dcebf0",fogDay:"#a8c4d0"},"dry-hills":{...jt,id:"dry-hills",grassBase:"#5f6a38",grassSpeck:["#6e7a42","#525e30","#7d8a4c","#5f6a38","#8c9860","#46522a"],moundAmp:9,hillAmp:1.25,hillStart:0.75,treeDensity:0.7,pineShare:0.45,oakShare:0.3,treeOff:[30,140],canopy:["#556e36","#48622e","#637c3e","#708648"],bushMul:0.9,rockMul:1.4,hedge:!1,tuftMul:0.7,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[12,34],skylineMinDist:200,hillTreeMul:0.8,skyTop:"#548cba",skyHorizon:"#e6e4c8",fogDay:"#b2c0b2",hemiGround:"#484e34",skirtTint:"#b4ba92"}};function J_(t,i){let s=`${i??""} ${t}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),o=(...l)=>l.some((h)=>s.includes(h)),a;if(o("mc-1929","monaco"))a="harbour";else if(o("sg-2008","marina bay","singapore"))a="marina-city";else if(o("us-2023","las vegas","vegas"))a="neon-street";else if(o("be-1925","spa","francorchamps","de-1927","nurburgring","de-1932","hockenheim","us-1956","watkins"))a="forest-hills";else if(o("gb-1948","silverstone"))a="airfield";else if(o("jp-1962","suzuka"))a="ferris";else if(o("it-1922","monza"))a="park";else if(o("ae-2009","yas marina","abu dhabi"))a="desert-marina";else if(o("sa-2021","jeddah","corniche"))a="corniche";else if(o("bh-2002","bahrain","qa-2004","losail","qatar"))a="desert";else if(o("nl-1948","zandvoort"))a="dunes";else if(o("us-2012","americas","austin"))a="cactus";else if(o("mx-1962","rodriguez","mexico"))a="warm-city";else if(o("br-1940","interlagos","carlos pace","my-1999","sepang","br-1977","jacarepagua","nelson piquet"))a="tropical";else if(o("us-2022","miami"))a="miami";else if(o("au-1953","albert park","ca-1978","villeneuve","montreal","cn-2004","shanghai"))a="lakeside";else if(o("az-2016","baku","es-2026","madring","madrid"))a="street";else if(o("at-1969","red bull ring","it-1914","mugello","pt-2008","algarve","portimao","za-1961","kyalami"))a="mountain";else if(o("pt-1972","estoril","ru-2014","sochi","tr-2005","istanbul"))a="coastal";else if(o("hu-1986","hungaroring","fr-1969","paul ricard","es-1991","catalunya","barcelona"))a="dry-hills";else if(o("it-1953","imola","enzo e dino"))a="park";else if(o("us-1909","indianapolis"))a="airfield";else if(o("ar-1952","galvez"))a="warm-city";else{let l=0;for(let h=0;h<s.length;h++)l=l*31+s.charCodeAt(h)>>>0;a=["generic","generic-dry","generic-lush"][l%3]}return $_[a]}function Ix(t){let{geom:i,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,h=r(null),c=r(t);return c.current=t,n(()=>{let d=h.current;if(!d)return;let u=c.current.quality??"auto",p=window.matchMedia?.("(pointer: coarse)").matches===!0&&Math.min(window.screen.width,window.screen.height)<=820,f=u==="auto"&&p?"medium":u,m=f==="low"?1:f==="medium"?1.25:f==="high"?2:1.6,x=p?1.5:1.85,E=new Wl({antialias:f!=="low",powerPreference:"high-performance"});E.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),E.shadowMap.enabled=f!=="low",E.shadowMap.type=f==="medium"?ru:ou,E.toneMappingExposure=p?1.12:1,E.toneMapping=lu,E.outputColorSpace=Pn,d.appendChild(E.domElement),E.domElement.style.display="block",E.domElement.style.width="100%",E.domElement.style.height="100%",E.domElement.style.touchAction="none";let b=new Wr,M=new Nr(E);b.environment=M.fromScene(new yc,0.04).texture,b.environmentIntensity=0.5;let _=new ln(54,1.6,0.18,4200),R=new sc(14674175,2764582,1.15);b.add(R);let S=new qs(16773853,2.2);S.castShadow=f!=="low",S.shadow.mapSize.set(f==="medium"?1024:2048,f==="medium"?1024:2048),S.shadow.radius=2.5,S.shadow.bias=-0.0004,S.shadow.normalBias=0.045;let D=f==="medium"?78:105;S.shadow.camera.left=-D,S.shadow.camera.right=D,S.shadow.camera.top=D,S.shadow.camera.bottom=-D,S.shadow.camera.far=420,b.add(S),b.add(S.target);let U=new qs(13623540,0.3);U.position.set(-140,170,-110),b.add(U);let O=new ds(13624575,0,260,1.4);b.add(O);let w=J_(i.name,i.outlineId),Z=1234567;for(let g=0;g<i.name.length;g++)Z=(Z*31+i.name.charCodeAt(g))%2147483648;let y=()=>(Z=(Z*1103515245+12345)%2147483648,Z/2147483648),C=i.pts,F=C.length,ne=(g)=>{let v=C[(g%F+F)%F],T=C[((g+4)%F+F)%F];return Math.atan2(T[1]-v[1],T[0]-v[0])},se=(g,v)=>{let T=(g%F+F)%F,L=C[T],G=ne(T);return[L[0]-Math.sin(G)*v,L[1]+Math.cos(G)*v]},ge=Math.max(1,...i.elevation??[0]),Ee=Math.max(0.16,Math.min(0.62,16/ge)),ce=C.map((g,v)=>(i.elevation?.[v]??0)*Ee),Ae=(g)=>ce[(g%F+F)%F]??0,le=(g)=>{let v=(g%1+1)%1*F,T=Math.floor(v)%F,L=(T+1)%F,G=v-Math.floor(v);return(ce[T]??0)*(1-G)+(ce[L]??0)*G},Ke=(g)=>{let v=Math.floor((g%1+1)%1*F)%F;return i.grade?.[v]??0},Re=(g,v)=>{let T=Ae(g);if(T<=0.05||v<=12.5)return T;let L=12.5+Math.min(26,T*1.1);if(v>=L)return 0;return T*(1-(v-12.5)/(L-12.5))},lt=(g,v)=>{let T=0,L=1/0;for(let G=0;G<F;G+=3){let H=C[G],W=(H[0]-g)**2+(H[1]-v)**2;if(W<L)L=W,T=G}return ce[T]??0},xt=25,ve=new Map;for(let g of C){let v=`${Math.floor(g[0]/xt)},${Math.floor(g[1]/xt)}`,T=ve.get(v)??[];T.push(g),ve.set(v,T)}let be=(g,v,T)=>{let L=T,G=Math.ceil(T/xt),H=Math.floor(g/xt),W=Math.floor(v/xt);for(let q=H-G;q<=H+G;q++)for(let J=W-G;J<=W+G;J++)for(let he of ve.get(`${q},${J}`)??[]){let me=Math.hypot(he[0]-g,he[1]-v);if(me<L)L=me}return L},it=(g,v,T,L,G,H)=>{let W=ne(g),[q,J]=se(g,v),he=Math.cos(W),me=Math.sin(W),Fe=-Math.sin(W),K=Math.cos(W),V=v>=0?1:-1;for(let X=-T;X<=T+0.01;X+=4)for(let fe of[L,(L+G)/2,G]){let Ie=q+he*X+Fe*V*fe,Be=J+me*X+K*V*fe;if(be(Ie,Be,H)<H)return!1}return!0},st=Qt((g,v)=>{g.fillStyle=w.grassBase,g.fillRect(0,0,v,v);for(let T=0;T<4;T++)g.fillStyle=T%2?"rgba(255,255,240,0.045)":"rgba(0,0,0,0.05)",g.fillRect(T*v/4,0,v/4,v);for(let T=0;T<22000;T++)g.fillStyle=w.grassSpeck[T%w.grassSpeck.length],g.fillRect(y()*v,y()*v,2,3);g.lineWidth=1;for(let T=0;T<2600;T++){g.strokeStyle=w.grassBlade[T%2];let L=y()*v,G=y()*v;g.beginPath(),g.moveTo(L,G),g.lineTo(L+(y()-0.5)*3,G-3-y()*4),g.stroke()}for(let T=0;T<26;T++)g.fillStyle=w.grassWorn,g.beginPath(),g.ellipse(y()*v,y()*v,12+y()*30,6+y()*14,y()*3,0,7),g.fill();for(let T=0;T<900;T++)g.fillStyle="rgba(112,96,64,0.22)",g.fillRect(y()*v,y()*v,3,2);g.lineWidth=1;for(let T=0;T<700;T++){g.strokeStyle="rgba(168,152,92,0.32)";let L=y()*v,G=y()*v;g.beginPath(),g.moveTo(L,G),g.lineTo(L+(y()-0.5)*4,G-3-y()*3),g.stroke()}for(let T=0;T<130;T++)g.fillStyle=T%3?"rgba(240,238,220,0.75)":"rgba(232,196,84,0.8)",g.fillRect(y()*v,y()*v,2,2)},150,512),Xe=Qt((g,v)=>{g.fillStyle="#35353e",g.fillRect(0,0,v,v);for(let L=0;L<34000;L++){let G=38+Math.floor(y()*48);g.fillStyle=`rgb(${G},${G},${G+6})`,g.fillRect(y()*v,y()*v,2,2)}for(let L=0;L<1600;L++){let G=105+Math.floor(y()*55);g.fillStyle=`rgba(${G},${G},${G+4},0.7)`,g.fillRect(y()*v,y()*v,2,1)}for(let L=0;L<46;L++)g.fillStyle=L%2?"rgba(16,16,20,0.10)":"rgba(140,140,150,0.06)",g.fillRect(y()*v*0.4,y()*v,v*(0.35+y()*0.6),2+y()*4);for(let[L,G,H]of[[0.24,0.13,0.22],[0.63,0.13,0.22],[0.44,0.12,0.1]]){let W=g.createLinearGradient(0,v*L,0,v*(L+G));W.addColorStop(0,"rgba(8,8,10,0)"),W.addColorStop(0.5,`rgba(8,8,10,${H})`),W.addColorStop(1,"rgba(8,8,10,0)"),g.fillStyle=W,g.fillRect(0,v*L,v,v*G)}g.fillStyle="rgba(12,12,15,0.5)",g.fillRect(v*0.02,0,3,v),g.fillRect(v*0.55,0,2,v);for(let L=0;L<7;L++){let G=y()*v,H=y()*v,W=26+y()*60,q=14+y()*30;g.fillStyle=`rgba(${20+y()*22},${20+y()*22},${26+y()*22},0.35)`,g.fillRect(G,H,W,q),g.strokeStyle="rgba(10,10,13,0.55)",g.lineWidth=2,g.strokeRect(G,H,W,q)}g.strokeStyle="rgba(14,14,17,0.5)",g.lineWidth=1;for(let L=0;L<13;L++){let G=y()*v,H=y()*v;g.beginPath(),g.moveTo(G,H);for(let W=0;W<7;W++)G+=(y()-0.3)*34,H+=(y()-0.5)*30,g.lineTo(G,H);g.stroke()}for(let L=0;L<9;L++)g.fillStyle="rgba(10,10,14,0.16)",g.beginPath(),g.ellipse(y()*v,v*(0.3+y()*0.4),14+y()*36,5+y()*10,0,0,7),g.fill();for(let L=0;L<900;L++){let G=y()>0.5?y()*v*0.07:v*(0.93+y()*0.07);g.fillStyle="rgba(12,12,15,0.65)",g.fillRect(y()*v,G,3,2)}let T=g.createLinearGradient(0,0,0,v);T.addColorStop(0,"rgba(150,138,110,0.20)"),T.addColorStop(0.09,"rgba(150,138,110,0)"),T.addColorStop(0.91,"rgba(150,138,110,0)"),T.addColorStop(1,"rgba(150,138,110,0.20)"),g.fillStyle=T,g.fillRect(0,0,v,v)},1,512),k=Qt((g,v)=>{g.fillStyle="#2e4a3a",g.fillRect(0,0,v,v);for(let L=0;L<9000;L++){let G=34+Math.floor(y()*30);g.fillStyle=`rgb(${G*0.7},${G+18},${G*0.8})`,g.fillRect(y()*v,y()*v,2,2)}let T=v*0.125;for(let L of[!0,!1]){let G=L?0:v-T;for(let H=0;H<4;H++)g.fillStyle=H%2?"rgba(255,255,240,0.07)":"rgba(0,0,0,0.08)",g.fillRect(H*v/4,G,v/4,T);g.fillStyle="rgba(236,232,222,0.9)",g.fillRect(0,L?1:v-5,v,4),g.fillStyle="rgba(8,14,10,0.55)",g.fillRect(0,L?T-3:v-T,v,3),g.fillStyle="rgba(236,232,222,0.28)";for(let H=0;H<4;H++){let W=H*v/4+v*0.06;if(g.beginPath(),L)g.moveTo(W,T-4),g.lineTo(W+16,5),g.lineTo(W+26,5),g.lineTo(W+10,T-4);else g.moveTo(W,v-T+4),g.lineTo(W+16,v-5),g.lineTo(W+26,v-5),g.lineTo(W+10,v-T+4);g.closePath(),g.fill()}for(let H=0;H<42;H++){g.strokeStyle="rgba(12,14,12,0.30)",g.lineWidth=3;let W=y()*v,q=G+y()*T;g.beginPath(),g.moveTo(W,q),g.quadraticCurveTo(W+22,q+(y()-0.5)*8,W+46,q+(y()-0.5)*12),g.stroke()}}}),de=Qt((g,v)=>{for(let T=0;T<4;T++){g.fillStyle=T%2?"#e9e5db":w.kerb,g.fillRect(T*v/4,0,v/4,v),g.fillStyle=`rgba(${T%2?"90,84,70":"70,10,16"},${0.05+y()*0.1})`,g.fillRect(T*v/4,0,v/4,v);for(let L of[!0,!1]){let G=g.createLinearGradient(0,L?0:v,0,L?v*0.09:v*0.91);G.addColorStop(0,"rgba(0,0,0,0.42)"),G.addColorStop(0.35,"rgba(255,255,255,0.16)"),G.addColorStop(1,"rgba(0,0,0,0.18)"),g.fillStyle=G,g.fillRect(T*v/4,L?0:v*0.91,v/4,v*0.09)}g.fillStyle="rgba(20,16,14,0.6)",g.fillRect(T*v/4,0,3,v)}for(let T=0;T<520;T++){let L=y()>0.35?y()>0.5?y()*v*0.08:v*(0.92+y()*0.08):y()*v;g.fillStyle="rgba(15,15,18,0.32)",g.fillRect(y()*v,L,5+y()*16,2)}for(let T=0;T<240;T++){g.fillStyle="rgba(70,66,60,0.5)";let L=y()>0.5?y()*v*0.08:v*(0.92+y()*0.08);g.fillRect(y()*v,L,3,2)}}),Te=Qt((g,v)=>{g.fillStyle="#8a7a5c",g.fillRect(0,0,v,v);for(let T=0;T<11000;T++){g.fillStyle=["#97855f","#7c6c4e","#a3916b","#6d5f45","#b3a37e","#5d5040"][T%6];let L=2+y()*3;g.fillRect(y()*v,y()*v,L,L*0.8)}for(let T of[!0,!1]){let L=T?0:v*0.9;for(let H=0;H<5;H++)g.fillStyle=H%2?"rgba(60,50,36,0.28)":"rgba(210,196,160,0.20)",g.fillRect(0,L+H*v*0.02,v,2);let G=g.createLinearGradient(0,T?0:v,0,T?v*0.1:v*0.9);G.addColorStop(0,"rgba(46,40,30,0.5)"),G.addColorStop(1,"rgba(46,40,30,0)"),g.fillStyle=G,g.fillRect(0,L,v,v*0.1)}for(let T=0;T<260;T++){g.fillStyle="rgba(74,104,58,0.65)";let L=y()>0.5?y()*v*0.1:v*(0.9+y()*0.1);g.fillRect(y()*v,L,3,4)}}),z=C.map((g)=>g[0]),re=C.map((g)=>g[1]),P=(Math.min(...z)+Math.max(...z))/2,xe=(Math.min(...re)+Math.max(...re))/2,oe=Math.max(Math.max(...z)-Math.min(...z),Math.max(...re)-Math.min(...re)),Pe=(g,v,T)=>{let L=Math.cos(g.ang),G=Math.sin(g.ang),H=v-g.cxr,W=T-g.cyr,q=Math.abs(H*L+W*G)-g.hw,J=Math.abs(-H*G+W*L)-g.hd;return Math.hypot(Math.max(q,0),Math.max(J,0))+Math.min(Math.max(q,J),0)},ye=(g,v,T)=>{let L=null,G=-1/0;for(let H of T)for(let W=0;W<24;W++){let q=W/24*Math.PI*2,J={cxr:P+Math.cos(q)*oe*H,cyr:xe+Math.sin(q)*oe*H,ang:q+Math.PI/2,hw:oe*g,hd:oe*v},he=1/0;for(let me of C){let Fe=Pe(J,me[0],me[1]);if(Fe<he)he=Fe;if(he<20)break}if(he>=20)return J;if(he>G)G=he,L=J}return G>=20?L:null},rt=w.water?ye(0.85,0.42,[0.58,0.68,0.8,0.95,1.12]):null,We=w.landmark==="hangars"?ye(0.62,0.045,[0.72,0.88,1.05]):null,Le=(g,v,T=0)=>rt!==null&&Pe(rt,g,v)<T,N=(g,v,T=0)=>We!==null&&Pe(We,g,v)<T,A=(g,v,T)=>{let L=Math.min(1,Math.max(0,(T-g)/(v-g)));return L*L*(3-2*L)},ee=(g,v)=>0.5+0.28*Math.sin(g*0.0085+Math.sin(v*0.0062)*2.1)*Math.cos(v*0.0074+Math.sin(g*0.0051)*1.7)+0.22*Math.sin(g*0.021+v*0.017)*Math.cos(v*0.019-g*0.013),pe=(g,v,T)=>{let L=Math.hypot(g-P,v-xe),G=Math.pow(Math.max(0,ee(g,v)),1.5)*w.moundAmp*A(65,260,T),H=A(oe*w.hillStart,oe*(w.hillStart+0.5),L)*(24+ee(g*0.6+900,v*0.6)*52)*w.hillAmp*A(90,280,T),W=G+H;if(rt){let q=Pe(rt,g,v);if(q<30)W=Math.min(W,-0.8+A(-18,14,q)*2.2)}if(We){let q=Pe(We,g,v);if(q<26)W=Math.min(W,-0.25+A(-4,24,q)*2.4)}return W},Me=(g,v)=>{let T=1/0;for(let L=0;L<F;L+=3){let G=C[L],H=(G[0]-g)**2+(G[1]-v)**2;if(H<T)T=H}return Math.sqrt(T)},ue=f==="low"?72:f==="medium"?96:128,Ye=new nn(oe*2.6,oe*2.6,ue,ue);Ye.rotateX(-Math.PI/2);{let g=Ye.attributes.position,v=new Float32Array(g.count*3),T=w.ground,L=new De(...T.dark),G=new De(...T.light),H=new De(...T.dry),W=new De(...T.hill),q=new De(...T.meadow),J=new De(...T.rock),he=new De(...T.dip),me=new De;for(let Fe=0;Fe<g.count;Fe++){let K=P+g.getX(Fe),V=xe+g.getZ(Fe),X=Me(K,V),fe=pe(K,V,X);g.setY(Fe,fe);let Ie=ee(K*1.7+400,V*1.7);if(me.copy(L).lerp(G,Math.min(1,Math.max(0,Ie))),Ie>0.78)me.lerp(H,(Ie-0.78)*2.2);let Be=ee(K*0.32-700,V*0.32+250);if(Be>0.72)me.lerp(q,Math.min(0.55,(Be-0.72)*1.8));if(Be<0.3&&fe<1.5)me.lerp(he,(0.3-Be)*1.1);if(fe>4)me.lerp(W,Math.min(0.75,(fe-4)/46));if(fe>26)me.lerp(J,Math.min(0.5,(fe-26)/60));if(X<48)me.lerp(new De(...T.apron),0.55);v.set([me.r,me.g,me.b],Fe*3)}Ye.setAttribute("color",new Kt(v,3)),Ye.computeVertexNormals()}let Ge=new ie(Ye,new _e({map:st,bumpMap:st,bumpScale:0.18,roughness:1,vertexColors:!0}));Ge.position.set(P,-0.08,xe),Ge.receiveShadow=!0,b.add(Ge);{let g=Math.round((f==="low"?120:300)*w.hillTreeMul),v=new Ht(new $r(1,1,7),new _e({color:"#ffffff",roughness:1}),g),T=new Bt,L=0;for(let G=0;G<g*4&&L<g;G++){let H=y()*Math.PI*2,W=oe*(0.84+y()*0.36),q=P+Math.cos(H)*W,J=xe+Math.sin(H)*W,he=Me(q,J);if(he<120||Le(q,J,12)||N(q,J,12))continue;let me=(17+y()*19)*w.treeH;T.position.set(q,pe(q,J,he)-0.5+me/2,J),T.scale.set(6+y()*7,me,6+y()*7),T.rotation.set(0,y()*Math.PI,0),T.updateMatrix(),v.setMatrixAt(L,T.matrix),v.setColorAt(L,new De(w.hillTreeCols[L%w.hillTreeCols.length])),L++}v.count=L,b.add(v)}let Je=Qt((g,v)=>{g.fillStyle="#77808e",g.fillRect(0,0,v,v);let T=g.createLinearGradient(0,0,v,0);T.addColorStop(0,"rgba(30,36,48,0.35)"),T.addColorStop(0.5,"rgba(255,255,255,0.10)"),T.addColorStop(1,"rgba(30,36,48,0.28)"),g.fillStyle=T,g.fillRect(0,0,v,v);for(let L=0;L<14;L++)for(let G=0;G<8;G++){let H=y()>0.62;g.fillStyle=H?"#ffd98a":["#2c3646","#39465a","#232c3c"][Math.floor(y()*3)],g.fillRect(10+G*30,10+L*17,19,11)}g.fillStyle="rgba(24,28,38,0.55)",g.fillRect(0,0,v,7)}),_t=new _e({map:Je,roughness:0.92,emissive:new De("#ffd98a"),emissiveMap:Je,emissiveIntensity:0.04});{let g=Math.round((f==="low"?70:120)*w.skylineMul),v=new Ht(new ke(1,1,1),_t,g),T=new Bt,L=w.skylinePalette,G=0;for(let H=0;H<g*6&&G<g;H++){let W=y()*Math.PI*2,q=oe*(w.skylineR[0]+y()*(w.skylineR[1]-w.skylineR[0])),J=P+Math.cos(W)*q,he=xe+Math.sin(W)*q,me=Me(J,he);if(me<w.skylineMinDist||Le(J,he,20)||N(J,he,20))continue;let Fe=w.skylineH[0]+y()*(w.skylineH[1]-w.skylineH[0]);T.position.set(J,pe(J,he,me)+Fe/2-2,he),T.scale.set(18+y()*26,Fe,18+y()*26),T.rotation.set(0,y()*Math.PI,0),T.updateMatrix(),v.setMatrixAt(G,T.matrix),v.setColorAt(G,new De(L[G%L.length])),G++}v.count=G,b.add(v)}let Ne={top:{value:new De("#5f93c4")},horizon:{value:new De("#cfe0ee")}},nt=new ie(new ls(2600,24,14),new si({side:Qo,depthWrite:!1,fog:!1,uniforms:Ne,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));nt.position.set(P,0,xe),b.add(nt);let ot=Qt((g,v)=>{g.clearRect(0,0,v,v);for(let T=0;T<16;T++){let L=v*(0.22+y()*0.56),G=v*(0.56+y()*0.1),H=22+y()*40,W=g.createRadialGradient(L,G,2,L,G,H);W.addColorStop(0,"rgba(168,182,198,0.42)"),W.addColorStop(1,"rgba(168,182,198,0)"),g.fillStyle=W,g.beginPath(),g.arc(L,G,H,0,7),g.fill()}for(let T=0;T<30;T++){let L=v*(0.18+y()*0.64),G=v*(0.34+y()*0.26),H=16+y()*44,W=g.createRadialGradient(L,G-H*0.25,2,L,G,H);W.addColorStop(0,"rgba(255,255,255,0.62)"),W.addColorStop(0.7,"rgba(248,250,252,0.28)"),W.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=W,g.beginPath(),g.arc(L,G,H,0,7),g.fill()}}),ze=[new Xs({map:ot,transparent:!0,opacity:0.6,depthWrite:!1,fog:!1}),new Xs({map:ot,transparent:!0,opacity:0.42,depthWrite:!1,fog:!1})],Ue=f==="low"?28:f==="medium"?36:56;for(let g=0;g<Ue;g++){let v=g%3===0,T=new Xr(ze[v?1:0]),L=y()*Math.PI*2,G=oe*(v?0.55+y()*0.5:0.85+y()*0.85);T.position.set(P+Math.cos(L)*G,(v?170:250)+y()*210,xe+Math.sin(L)*G);let H=v?200+y()*240:380+y()*460;T.scale.set(H,H*(0.24+y()*0.12),1),b.add(T)}let pt=Qt((g,v)=>{g.clearRect(0,0,v,v);let T=g.createRadialGradient(v/2,v/2,2,v/2,v/2,v/2);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(0.14,"rgba(255,246,220,0.95)"),T.addColorStop(0.3,"rgba(255,230,180,0.38)"),T.addColorStop(1,"rgba(255,220,160,0)"),g.fillStyle=T,g.fillRect(0,0,v,v)}),dt=new Xs({map:pt,transparent:!0,opacity:0.95,depthWrite:!1,fog:!1}),vt=new Xr(dt);vt.position.set(P+1250,640,xe+700),vt.scale.set(560,560,1),b.add(vt);let Y=st.clone();Y.repeat.set(1,1),Y.needsUpdate=!0;let Oe=new ie(k_(C,ce,12.5),new _e({map:Y,color:w.skirtTint,roughness:1,side:Cn}));Oe.receiveShadow=!0,b.add(Oe);let Se=new ie(Ti(C,13.6,-0.03,0,0.11,ce),new _e({map:Te,bumpMap:Te,bumpScale:0.25,roughness:1,color:w.runoffTint}));Se.receiveShadow=!0,b.add(Se);let we=new ie(Ti(C,11.1,-0.005,0,0.07,ce),new _e({map:k,bumpMap:k,bumpScale:0.06,roughness:0.94,color:w.paintedTint}));we.receiveShadow=!0,b.add(we);let Qe=new ie(Ti(C,8.55,0.012,0,0.22,ce),new _e({map:de,bumpMap:de,bumpScale:0.08,roughness:0.85}));Qe.receiveShadow=!0,b.add(Qe);let et=new _e({map:Xe,bumpMap:Xe,bumpScale:0.12,roughness:0.96,metalness:0.02}),St=new ie(Ti(C,7.5,0.03,0,0.09,ce),et);St.receiveShadow=!0,b.add(St);let Jt=Qt((g,v)=>{g.fillStyle="#e8e4da",g.fillRect(0,0,v,v);for(let T=0;T<2600;T++)g.fillStyle=["rgba(120,116,104,0.35)","rgba(70,68,62,0.3)","rgba(255,255,250,0.5)"][T%3],g.fillRect(y()*v,y()*v,3,2);for(let T=0;T<26;T++){g.strokeStyle="rgba(18,18,20,0.4)",g.lineWidth=5+y()*6;let L=y()*v;g.beginPath(),g.moveTo(L,-6),g.lineTo(L+(y()-0.5)*60,v+6),g.stroke()}g.fillStyle="rgba(52,52,58,0.55)",g.fillRect(0,0,v,5),g.fillRect(0,v-5,v,5)}),rn=new _e({map:Jt,roughness:0.82});for(let g of[-7.15,7.15]){let v=new ie(Ti(C,0.18,0.055,g,0.05,ce),rn);v.receiveShadow=!0,b.add(v)}let Ot=(g,v)=>Qt((T,L)=>{T.clearRect(0,0,L,L);for(let G=0;G<v;G++){let H=y()*L,W=y()*L,q=Math.max(0,1-Math.abs(W/L-0.5)*2);T.globalAlpha=q*(0.35+y()*0.6),T.fillStyle=g[G%g.length];let J=2+y()*4;T.fillRect(H,W,J,J*0.75)}T.globalAlpha=1}),Jn=Ot(["#8a7a5c","#97855f","#6d5f45","#5d7a44","#7a6c4e"],9000),Gn=Ot(["#101014","#1c1c22","#2a2a30","#8a7c62"],7000),Zs=new _e({map:Jn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1}),ai=Zs.clone();ai.opacity=0.6;let js=new _e({map:Gn,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1});for(let g of[-1,1]){let v=new ie(Ti(C,1.15,0.005,g*13.35,0.11,ce),Zs);v.renderOrder=1,v.receiveShadow=!0,b.add(v);let T=new ie(Ti(C,0.85,0.008,g*11.75,0.09,ce),ai);T.renderOrder=1,T.receiveShadow=!0,b.add(T);let L=new ie(Ti(C,0.34,0.052,g*7.92,0.14,ce),js);L.renderOrder=1,L.receiveShadow=!0,b.add(L)}let Qr=Qt((g,v)=>{g.fillStyle="#b9bcc2",g.fillRect(0,0,v,v);for(let L=0;L<3;L++){let G=26+L*78,H=g.createLinearGradient(0,G,0,G+62);H.addColorStop(0,"#d7dade"),H.addColorStop(0.45,"#9fa3ab"),H.addColorStop(1,"#6f737c"),g.fillStyle=H,g.fillRect(0,G,v,62),g.fillStyle="rgba(30,30,36,0.55)",g.fillRect(0,G+60,v,4)}g.fillStyle="#c8102e",g.fillRect(0,0,v,22),g.fillStyle="#e9e5db";for(let L=0;L<4;L++)g.beginPath(),g.moveTo(L*64+18,22),g.lineTo(L*64+34,0),g.lineTo(L*64+48,0),g.lineTo(L*64+32,22),g.closePath(),g.fill();g.fillStyle="rgba(20,20,24,0.35)";for(let L=0;L<8;L++)g.fillRect(L*32+12,34,7,200);for(let L=0;L<3;L++)for(let G=0;G<8;G++)g.fillStyle="rgba(38,40,46,0.8)",g.beginPath(),g.arc(G*32+16,56+L*78,4,0,7),g.fill(),g.fillStyle="rgba(230,233,238,0.75)",g.beginPath(),g.arc(G*32+15,55+L*78,1.6,0,7),g.fill();g.fillStyle="#e8b93c";for(let L=0;L<2;L++)g.fillRect(L*128+58,118,12,12);for(let L=0;L<30;L++)g.fillStyle=L%3?"rgba(30,30,34,0.28)":"rgba(200,60,50,0.3)",g.fillRect(y()*v,40+y()*190,24+y()*70,3);for(let L=0;L<700;L++)g.fillStyle="rgba(60,58,52,0.18)",g.fillRect(y()*v,y()*v,3,3);let T=g.createLinearGradient(0,v*0.72,0,v);T.addColorStop(0,"rgba(52,48,40,0)"),T.addColorStop(1,"rgba(52,48,40,0.45)"),g.fillStyle=T,g.fillRect(0,v*0.72,v,v*0.28)}),eo=new _e({map:Qr,roughness:0.62,metalness:0.08,side:Cn});for(let g of[-14.3,14.3]){let v=new ie(W_(C,ce,g,1.02,g<0),eo);v.castShadow=!0,v.receiveShadow=!0,b.add(v)}{let g=Qt((K,V)=>{K.fillStyle="#f4f2ec",K.fillRect(0,0,V,V),K.fillStyle="#23232b",K.beginPath(),K.arc(V*0.14,V*0.5,V*0.3,0,7),K.fill(),K.fillStyle="#f4f2ec",K.beginPath(),K.arc(V*0.14,V*0.5,V*0.19,0,7),K.fill(),K.fillStyle="#23232b",K.fillRect(V*0.3,V*0.3,V*0.58,V*0.17),K.fillRect(V*0.3,V*0.56,V*0.4,V*0.13),K.fillStyle="rgba(35,35,43,0.55)",K.fillRect(0,V*0.88,V,V*0.12);for(let X=0;X<500;X++)K.fillStyle="rgba(80,76,66,0.16)",K.fillRect(y()*V,y()*V,3,2)}),T=Math.max(2,Math.round((f==="low"?30:20)/i.total*F)),L=[],H=Math.max(2,Math.round((f==="low"?18:12)/i.total*F)),W=[],q=(K,V)=>V<0&&(K<F*0.06||K>F*0.94);for(let K=0;K<F;K+=T)for(let V of[-1,1]){if(q(K,V))continue;let[X,fe]=se(K,V*15.15),Ie=ne(K),Be=6.5;if(be(X,fe,16)<14.6)continue;if(be(X+Math.cos(Ie)*Be,fe+Math.sin(Ie)*Be,16)<14.35)continue;if(be(X-Math.cos(Ie)*Be,fe-Math.sin(Ie)*Be,16)<14.35)continue;L.push({idx:K,side:V,x:X,y:fe})}for(let K=0;K<F;K+=H)for(let V of[-1,1]){if(q(K,V))continue;let[X,fe]=se(K,V*15.62);if(be(X,fe,16)<14.9)continue;W.push({idx:K,side:V,x:X,y:fe})}let J=new Bt,he=new Ht(new ke(13,1.2,0.12),new _e({map:g,roughness:0.62}),Math.max(1,L.length)),me=w.hoardPalette;L.forEach((K,V)=>{let X=Math.max(Re(K.idx,15.15),Ae(K.idx)-0.55);J.position.set(K.x,X+0.6,K.y),J.rotation.set(0,-ne(K.idx),0),J.scale.set(1,1,1),J.updateMatrix(),he.setMatrixAt(V,J.matrix),he.setColorAt(V,new De(me[(V+(K.side>0?3:0))%me.length]))}),he.count=L.length,he.castShadow=f!=="low",he.receiveShadow=!0,b.add(he);let Fe=new Ht(new ke(0.13,3.2,0.13),new _e({color:"#4a4e58",roughness:0.5,metalness:0.55}),Math.max(1,W.length));W.forEach((K,V)=>{let X=Math.max(Re(K.idx,15.62),Ae(K.idx)-0.6);J.position.set(K.x,X+1.5,K.y),J.rotation.set(0,-ne(K.idx),0),J.scale.set(1,1,1),J.updateMatrix(),Fe.setMatrixAt(V,J.matrix)}),Fe.count=W.length,Fe.castShadow=f!=="low",b.add(Fe)}let li=new Mn({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),ms=new ie(Zd(C,i.lineOffset??[],i.lineZone??[],ce,0.2,!1),li);ms.renderOrder=2,b.add(ms);let gs=new Mn({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),ys=new ie(Zd(C,i.lineOffset??[],i.lineZone??[],ce,0.3,!0),gs);ys.renderOrder=3,b.add(ys);let Qs=new _e({color:"#3a3a44",roughness:0.6}),ba=new _e({color:"#e8e4da",roughness:0.8}),er=[];for(let g=-70;g<=70;g+=2)er.push(se(g,-13.5));let va=[...er,...[...er].reverse()],I=new ie(Ti(va,3.4,Ae(0)+0.02,0,0.06),new _e({map:Xe,roughness:0.95,color:"#b9b9c2"}));I.receiveShadow=!0,b.add(I);let j=C[0],ae=ne(0),te=new Dt,Q=new _e({color:"#2b2e36",roughness:0.65}),He=Qt((g,v)=>{g.fillStyle="#141c26",g.fillRect(0,0,v,v);for(let T=0;T<4;T++)for(let L=0;L<10;L++){let G=y()>0.7,H=6+L*25,W=8+T*62;g.fillStyle=G?"#9a7a42":["#22303f","#2a3c4e","#1d2a38","#31465c"][Math.floor(y()*4)],g.fillRect(H,W,19,50);let q=g.createLinearGradient(H,W,H+19,W+50);if(q.addColorStop(0,"rgba(200,222,244,0.34)"),q.addColorStop(0.45,"rgba(200,222,244,0.04)"),q.addColorStop(1,"rgba(200,222,244,0.16)"),g.fillStyle=q,g.fillRect(H,W,19,50),y()>0.55){g.fillStyle="rgba(226,222,210,0.5)";let J=12+y()*26;for(let he=0;he<J;he+=4)g.fillRect(H+1,W+he,17,2)}if(G)g.fillStyle="rgba(40,30,18,0.55)",g.fillRect(H+2,W+34,15,16),g.beginPath(),g.arc(H+6+y()*8,W+30,3.4,0,7),g.fill()}g.fillStyle="rgba(10,12,16,0.85)";for(let T=0;T<=4;T++)g.fillRect(0,T*62+2,v,5)},6),qe=88;while(qe>44&&!it(0,-9.9,qe,0,0,9))qe-=8;let je=84;while(je>40&&!it(0,-31,je,-8,8,19))je-=8;let ht=new ie(new ke(je*2,10.5,14),Q);ht.position.set(0,5.25,-31),ht.castShadow=!0,te.add(ht),He.repeat.set(9,1);let Mt=new _e({map:He,roughness:0.28,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.15,emissiveMap:He}),Et=new ie(new ke(je*2,4.6,0.25),Mt);Et.position.set(0,7.9,-23.85),te.add(Et);let ut=new ie(new ke(je*2+4,0.35,16),new _e({color:"#454a55",roughness:0.6,metalness:0.25}));ut.position.set(0,10.75,-31),ut.castShadow=!0,te.add(ut);let It=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],Lt=je*2/10;for(let g=0;g<10;g++){let v=-je+(g+0.5)*Lt,T=new ie(new ke(Lt-3,4.9,0.3),new _e({color:"#101216",roughness:0.85}));T.position.set(v,2.45,-23.85),te.add(T);let L=new ie(new ke(Lt-3,1.15,0.34),new _e({color:It[g],roughness:0.5}));L.position.set(v,5.45,-23.85),te.add(L);let G=new ie(new ke(0.14,4.9,0.34),new _e({color:"#3c4048",roughness:0.7}));G.position.set(v,2.45,-23.83),te.add(G);let H=new ie(new ke(Lt-4.5,0.32,0.1),new _e({color:"#3a2c14",emissive:new De("#ffc46b"),emissiveIntensity:1.15}));H.position.set(v,4.45,-23.66),te.add(H);let W=new ie(new ke(2.6,1.5,0.24),new _e({color:"#23262e",roughness:0.8}));W.position.set(v-Lt*0.22,0.78,-23.68),te.add(W);let q=new ie(new ke(0.5,2.1,0.24),new _e({color:"#0c0c0f",roughness:0.95}));q.position.set(v+Lt*0.3,1.08,-23.68),te.add(q);let J=new ie(new ke(0.55,6.1,0.55),new _e({color:"#454a55",roughness:0.6,metalness:0.3}));J.position.set(v-Lt/2,3.05,-23.7),te.add(J);let he=new ie(new ke(Lt-3,0.04,0.28),ba);he.position.set(v,0.07,-16.4),te.add(he)}let Nt=Math.min(19,je*0.55);while(Nt>7&&!it(0,-23.4,Nt,0,0,19))Nt-=3;let pn=Xi("F1 ANALYSIS · PIT LANE","#101014","#f2f0ea",Nt*2,2.1);pn.position.set(0,12.15,-23.4),te.add(pn);let Ut=new ie(new ke(Nt*2,2.1,0.16),new _e({color:"#101014",roughness:0.6}));Ut.position.set(0,12.15,-23.52),te.add(Ut);for(let g of[-Nt*0.7,Nt*0.7]){let v=new ie(new ke(0.24,1.6,0.24),Qs);v.position.set(g,10.9,-23.5),te.add(v)}let ft=new ie(new ke(je*2+4,0.55,0.3),new _e({color:"#59606c",roughness:0.55,metalness:0.3}));ft.position.set(0,11.15,-23.15),te.add(ft);for(let g=0;g<9;g++){let v=new ie(new ke(2.6+y()*2.4,1.1+y()*0.7,2+y()*1.6),new _e({color:["#6a707c","#7c828e","#565c68"][g%3],roughness:0.6,metalness:0.35}));v.position.set(-je*0.85+g/8*je*1.7,11.45,-33+y()*6),v.castShadow=!0,te.add(v)}let kn=new ie(new ke(je*2,0.09,0.09),new _e({color:"#9aa0ac",roughness:0.4,metalness:0.65}));kn.position.set(0,6.35,-23.45),te.add(kn);let Ft=je;while(Ft>30&&!it(0,-20.4,Ft,-3.4,3.4,16.4))Ft-=6;let wn=Qt((g,v)=>{g.fillStyle="#8f8c84",g.fillRect(0,0,v,v);for(let T=0;T<9000;T++){let L=118+Math.floor(y()*44);g.fillStyle=`rgb(${L},${L-3},${L-10})`,g.fillRect(y()*v,y()*v,2,2)}g.fillStyle="rgba(52,50,46,0.65)",g.fillRect(0,0,v,3),g.fillRect(0,0,3,v);for(let T=0;T<16;T++)g.fillStyle="rgba(40,38,34,0.16)",g.beginPath(),g.ellipse(y()*v,y()*v,12+y()*30,5+y()*10,y()*3,0,7),g.fill()},10),ci=new ie(new ke(Ft*2,0.07,6.8),new _e({map:wn,roughness:0.95}));ci.position.set(0,0.035,-20.4),ci.receiveShadow=!0,te.add(ci);let un=qe;while(un>30&&!it(0,-13.5,un,-3.4,3.4,9.8))un-=6;for(let[g,v]of[[-16.75,"#e8e4da"],[-10.35,"#ffd12e"]]){let T=new ie(new ke(un*2,0.045,0.24),new _e({color:v,roughness:0.8}));T.position.set(0,0.06,g),te.add(T)}let mi=Xi("60","#f2f0ea","#16161d",1.5,1.5);if(mi.position.set(-qe*0.82,2.6,-10.6),mi.rotation.y=-Math.PI/2,te.add(mi),it(0,-47,je,-5,5,20)){let g=new ie(new ke(je*2,0.06,11),new _e({map:wn,color:"#9a978e",roughness:0.97}));g.position.set(0,0.03,-47),g.receiveShadow=!0,te.add(g);for(let v=0;v<6;v++){let T=-je*0.78+v/5*je*1.56,L=new Dt,G=new ie(new ke(11.5,3.3,2.7),new _e({color:It[v*2%10],roughness:0.45,metalness:0.15}));G.position.y=2.15,G.castShadow=!0,L.add(G);let H=new ie(new ke(11.54,0.55,2.74),new _e({color:"#f2f0ea",roughness:0.5}));H.position.y=1.15,L.add(H);let W=new ie(new ke(2.4,2.5,2.5),new _e({color:"#22242c",roughness:0.5}));W.position.set(7.1,1.55,0),L.add(W);for(let q of[-4.2,-2.8,5.6,7.6]){let J=new ie(new sn(0.52,0.52,0.3,14),new _e({color:"#101013",roughness:0.95}));J.rotation.x=Math.PI/2,J.position.set(q,0.52,1.32),L.add(J)}L.position.set(T,0,-48.5),te.add(L)}}let Vt=new ie(new ke(qe*2,1.05,0.45),new _e({color:"#cfccc2",roughness:0.85}));Vt.position.set(0,0.52,-9.9),Vt.castShadow=!0,te.add(Vt);let Dn=new ie(new ke(qe*2,0.16,0.55),new _e({color:"#c8102e",roughness:0.6}));Dn.position.set(0,1.12,-9.9),te.add(Dn);for(let g=0;g<=Math.floor(qe/4);g++){let v=new ie(new ke(0.22,2.5,0.22),Qs);v.position.set(-qe+g*8,2.2,-9.9),te.add(v)}let wi=new ie(new ke(qe*2,1.7,0.05),new _e({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Cn}));wi.position.set(0,2.5,-9.9),te.add(wi),te.position.set(j[0],Ae(0),j[1]),te.rotation.y=-ae,b.add(te);let kt=new Dt,gn=new _e({color:"#3a3a44",roughness:0.6}),An=new _e({color:"#22242c",roughness:0.45,metalness:0.55});for(let g of[-15.4,15.4]){for(let T of[-0.55,0.55]){let L=new ie(new ke(0.32,8.6,0.32),An);L.position.set(T,4.3,g),L.castShadow=!0,kt.add(L)}for(let T=0;T<5;T++){let L=new ie(new ke(1.35,0.14,0.14),An);L.position.set(0,1+T*1.7,g),L.rotation.z=T%2?0.7:-0.7,kt.add(L)}let v=new ie(new ke(1.8,0.7,1.4),new _e({color:"#8f8c82",roughness:0.9}));v.position.set(0,0.35,g),kt.add(v)}for(let[g,v]of[[8.35,0],[7.35,0]]){let T=new ie(new ke(0.3,0.3,31.6),An);T.position.set(0,g,v),T.castShadow=!0,kt.add(T)}for(let g=0;g<=12;g++){let v=new ie(new ke(0.13,1.25,0.13),An);v.position.set(0,7.85,-14.4+g*2.4),v.rotation.x=g%2?0.62:-0.62,kt.add(v)}let Yi=document.createElement("canvas");Yi.width=1024,Yi.height=96;{let g=Yi.getContext("2d");g.fillStyle="#101014",g.fillRect(0,0,1024,96),g.fillStyle="#e10600",g.fillRect(0,72,1024,24),g.fillStyle="#f2f0ea",g.font="bold 52px sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText("F1 ANALYSIS",512,38)}let Ea=new Gi(Yi);Ea.colorSpace=Pn,Ea.anisotropy=8;let bc=new ie(new ke(0.18,1.5,16),new _e({color:"#101014",roughness:0.55}));bc.position.set(0.32,7.85,0),kt.add(bc);let vc=new _e({map:Ea,roughness:0.55}),Sa=new ie(new nn(16,1.5),vc);Sa.rotation.y=-Math.PI/2,Sa.position.set(0.225,7.85,0),kt.add(Sa);let Ta=new ie(new nn(16,1.5),vc);Ta.rotation.y=Math.PI/2,Ta.position.set(0.41500000000000004,7.85,0),kt.add(Ta);let Ec=new ie(new ke(0.34,0.85,3.4),new _e({color:"#0c0c10",roughness:0.6}));Ec.position.set(-0.45,6.55,0),kt.add(Ec);for(let g=0;g<5;g++){let v=new ie(new sn(0.21,0.21,0.1,18),new _e({color:"#2a0505",emissive:new De("#ff1a1a"),emissiveIntensity:0.12}));v.rotation.z=Math.PI/2,v.position.set(-0.66,6.55,-1.28+g*0.64),kt.add(v)}{let g=document.createElement("canvas");g.width=128,g.height=512;let v=g.getContext("2d");v.fillStyle="#101014",v.fillRect(0,0,128,512),v.fillStyle="#e10600",v.fillRect(0,0,128,64),v.fillRect(0,448,128,64),v.fillStyle="#f2f0ea",v.font="bold 44px sans-serif",v.textAlign="center",v.save(),v.translate(64,256),v.rotate(-Math.PI/2),v.fillText("F1 ANALYSIS",0,15),v.restore();let T=new Gi(g);T.colorSpace=Pn,T.anisotropy=8;let L=new _e({map:T,roughness:0.6,side:Cn});for(let he of[-15.4,15.4]){let me=new ie(new nn(1.15,4.6),L);me.rotation.y=-Math.PI/2,me.position.set(-0.78,4.35,he),kt.add(me)}let G=document.createElement("canvas");G.width=256,G.height=128;let H=G.getContext("2d");for(let he=0;he<6;he++)for(let me=0;me<12;me++)H.fillStyle=(he+me)%2?"#101014":"#f2f0ea",H.fillRect(me*22,he*22,22,22);let W=new Gi(G);W.colorSpace=Pn;let q=new ie(new nn(3.2,1.6),new _e({map:W,roughness:0.65,side:Cn}));q.rotation.y=-Math.PI/2,q.position.set(-0.1,9.45,0),kt.add(q);let J=new ie(new ke(0.09,1.9,0.09),An);J.position.set(-0.1,9.1,-1.65),kt.add(J)}for(let g=0;g<10;g++)for(let v=0;v<2;v++){let T=new ie(new ke(0.75,0.06,1.5),new _e({color:(g+v)%2?"#101014":"#f2f0ea",roughness:0.8}));T.position.set(-0.38+v*0.76,0.06,-6.75+g*1.5),kt.add(T)}kt.position.set(j[0],Ae(0),j[1]),kt.rotation.y=-ae,b.add(kt);let tf=new _e({color:"#f2f0ea",roughness:0.8});for(let g=0;g<20;g++){let v=Math.floor(g/2),T=g%2===0?-3.2:3.2,L=18+v*16,G=Math.round((1-L/i.total)*F)%F,[H,W]=se(G,T),q=new Dt;for(let[J,he,me,Fe]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let K=new ie(new ke(J,0.045,he),tf);K.position.set(me,0,Fe),q.add(K)}q.position.set(H,Ae(G)+0.065,W),q.rotation.y=-ne(G),b.add(q)}let Sc=Qt((g,v)=>{g.fillStyle="#26262f",g.fillRect(0,0,v,v);let T=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600","#27a79c","#e8e4da","#3a3f4a","#ff87bc","#64c4ff"],L=["#d9a878","#b87f52","#8a5a38","#eec39a"],G=v/14;for(let H=0;H<14;H++){let W=H*G;g.fillStyle=H%2?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.16)",g.fillRect(0,W,v,G);for(let q=4;q<v;q+=11){if(q%128>112)continue;if(y()>0.88)continue;let J=q+(y()-0.5)*3;if(g.fillStyle=T[Math.floor(y()*T.length)],g.fillRect(J-3.4,W+G*0.42,6.8,G*0.52),g.fillStyle=L[Math.floor(y()*L.length)],g.beginPath(),g.arc(J,W+G*0.3,3.1,0,7),g.fill(),y()>0.72)g.fillStyle=T[Math.floor(y()*T.length)],g.fillRect(J-3.4,W+G*0.3-3.4,6.8,2.6)}}for(let H=112;H<v;H+=128)g.fillStyle="rgba(16,16,20,0.75)",g.fillRect(H,0,16,v),g.fillStyle="rgba(210,214,220,0.5)",g.fillRect(H+7,0,2,v)},3,512);Sc.repeat.set(7,1);let nf=Qt((g,v)=>{g.fillStyle="#c9ced6",g.fillRect(0,0,v,v);for(let T=0;T<8;T++){let L=g.createLinearGradient(T*v/8,0,(T+1)*v/8,0);L.addColorStop(0,"rgba(70,76,88,0.4)"),L.addColorStop(0.3,"rgba(255,255,255,0.28)"),L.addColorStop(1,"rgba(70,76,88,0.32)"),g.fillStyle=L,g.fillRect(T*v/8,0,v/8,v)}g.fillStyle="rgba(90,96,108,0.5)";for(let T=0;T<4;T++)g.fillRect(0,T*v/4,v,3)},6),tr=[],to=(g,v,T)=>{for(let L of[T,T*0.8,T*0.62])for(let G of[30,35,40,46])for(let H of[0,0.01,-0.01,0.025,-0.025]){let W=Math.floor(g+H*F),q=v*G;if(!it(W,q,L/2,-6.5,7,19))continue;let J=new Dt,he=new _e({color:"#565a63",roughness:0.9}),me=new _e({map:Sc,roughness:0.95});for(let $e=0;$e<5;$e++){let yt=new ie(new ke(L,1.5,2.7),[he,he,me,he,he,me]);yt.position.set(0,0.95+$e*1.35,-4.5+$e*2.5),yt.castShadow=!0,J.add(yt)}let Fe=new ie(new ke(L,7.8,0.35),he);Fe.position.set(0,3.9,6.6),J.add(Fe);let K=new ie(new ke(L,1.4,0.3),new _e({color:"#c8102e",roughness:0.6}));K.position.set(0,0.7,-6.1),J.add(K);let V=Xi("F1 ANALYSIS","#101014","#f2f0ea",Math.min(L*0.62,30),1.15);V.rotation.y=Math.PI,V.position.set(0,0.72,-6.28),J.add(V);for(let $e of[-L/2,L/2]){let yt=new ie(new ke(0.35,7.6,13),he);yt.position.set($e,3.8,0.4),J.add(yt);let mt=new ie(new ke(2.6,8.6,3.2),new _e({color:"#6a6e78",roughness:0.85}));mt.position.set($e*0.94,4.3,4.6),mt.castShadow=!0,J.add(mt);let Tt=new ie(new ke(0.7,6.8,0.18),new _e({color:"#22303f",roughness:0.3,metalness:0.3,emissive:new De("#ffd98a"),emissiveIntensity:0.22}));Tt.position.set($e*0.94,4.4,2.95),J.add(Tt)}let X=new ie(new ke(L+3,0.28,13.5),new _e({map:nf,roughness:0.5,metalness:0.35}));X.position.set(0,9.4,0.4),X.rotation.x=0.045,X.castShadow=!0,J.add(X);let fe=new ie(new ke(L+3,0.55,0.25),new _e({color:"#16161d",roughness:0.6}));fe.position.set(0,9.15,-6.3),J.add(fe);let Ie=Xi("GRANDSTAND","#e10600","#ffffff",Math.min(L*0.5,24),0.95);Ie.rotation.y=Math.PI,Ie.position.set(0,8.35,-6.32),J.add(Ie);for(let $e of[-L/2+2,-L/4,0,L/4,L/2-2]){let yt=new ie(new ke(0.38,9.4,0.38),gn);yt.position.set($e,4.7,6.2),J.add(yt);let mt=new ie(new ke(0.16,0.16,12.4),gn);mt.position.set($e,8.55,0.2),mt.rotation.x=-0.1,J.add(mt)}let Be=["#e10600","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea"];for(let $e=0;$e<6;$e++){let yt=-L/2+3+$e/5*(L-6),mt=new ie(new sn(0.045,0.045,2.6,6),gn);mt.position.set(yt,10.7,5.6),J.add(mt);let Tt=new ie(new nn(1.7,1),new _e({color:Be[$e],roughness:0.8,side:Cn}));Tt.position.set(yt+0.87,11.45,5.6),Tt.rotation.y=0.35,J.add(Tt)}let[Ve,Ze]=se(W,q);J.position.set(Ve,Re(W,30),Ze),J.rotation.y=-ne(W)+(q>0?0:Math.PI),Tc.add(J),tr.push([Ve,Ze,L/2+9]);return}},Tc=new Dt;b.add(Tc),to(0,1,56),to(Math.floor(F*0.3),1,42),to(Math.floor(F*0.55),-1,42),to(Math.floor(F*0.8),1,42);let no=He.clone();no.repeat.set(3,1),no.needsUpdate=!0;let wc=new _e({map:no,roughness:0.28,metalness:0.35,emissive:new De("#ffd98a"),emissiveMap:no,emissiveIntensity:0.15});{let g=new _e({color:"#454a55",roughness:0.6,metalness:0.25}),v=new _e({color:"#6a707c",roughness:0.6,metalness:0.35}),T=new _e({color:"#22242c",roughness:0.55}),L=[[0.13,-1,"RACE CONTROL"],[0.38,1,"MEDIA CENTRE"],[0.63,-1,"HOSPITALITY"],[0.88,1,"PADDOCK CLUB"]];for(let[G,H,W]of L){let q=Math.floor(G*F)%F,J=!1;for(let he of[H,-H]){if(J)break;if(he<0&&(q<F*0.1||q>F*0.9))continue;for(let me of[36,42,48,55]){let Fe=he*me,[K,V]=se(q,Fe);if(!it(q,Fe,12.5,-6,6,20))continue;if(!tr.every(([Ze,$e,yt])=>Math.hypot(Ze-K,$e-V)>yt+14))continue;let X=new Dt,fe=new ie(new ke(24,7.5,11),[Q,Q,g,Q,Q,wc]);fe.position.y=3.75,fe.castShadow=!0,fe.receiveShadow=!0,X.add(fe);let Ie=new ie(new ke(25,0.35,12),g);Ie.position.y=7.68,Ie.castShadow=!0,X.add(Ie);for(let Ze of[-7,0.5,7.5]){let $e=new ie(new ke(3.2,1.1,2.4),v);$e.position.set(Ze,8.4,1.5-Math.abs(Ze)*0.12),$e.castShadow=!0,X.add($e)}let Be=new ie(new ke(9,0.25,2.4),T);Be.position.set(0,2.7,-6.6),Be.castShadow=!0,X.add(Be);let Ve=Xi(W,"#101014","#f2f0ea",11,1.15);Ve.rotation.y=Math.PI,Ve.position.set(0,6.45,-5.62),X.add(Ve),X.position.set(K,Re(q,me),V),X.rotation.y=-ne(q)+(Fe>0?0:Math.PI),b.add(X),J=!0;break}}}}let nr=f==="low"?0.45:f==="medium"?0.75:1,ct=new Bt,dn={ferrisWheel:null,ferrisR:0,ferrisHubY:0,cabins:[],boats:null,waterTex:null},io=null,ir=(g,v,T)=>tr.every(([L,G,H])=>Math.hypot(L-g,G-v)>H+T),sr=(g,v)=>v<0&&(g<F*0.1||g>F*0.9),so=(g,v,T,L,G)=>{let H=new B(...g),W=new B(...v),q=W.clone().sub(H),J=new ie(xc,L);return J.scale.set(T*2,q.length(),T*2),J.position.copy(H).add(W).multiplyScalar(0.5),J.quaternion.setFromUnitVectors(new B(0,1,0),q.normalize()),J.castShadow=f!=="low",G.add(J),J},ro=(g,v,T)=>{for(let L of g){let G=Math.floor(L*F)%F;for(let H of[1,-1]){if(sr(G,H))continue;for(let W of v){let[q,J]=se(G,H*W);if(be(q,J,T+21)<T+20)continue;if(Le(q,J,T)||N(q,J,T))continue;if(!ir(q,J,T))continue;return{idx:G,x:q,y:J,side:H,offAbs:W}}}}return null},Ai=(g,v,T,L)=>Math.max(Re(g,v),pe(T,L,v))-0.15;if(w.water&&rt){let g=rt,v=Qt((J,he)=>{J.fillStyle="#cfe2e8",J.fillRect(0,0,he,he);for(let me=0;me<240;me++){J.strokeStyle=me%3?"rgba(255,255,255,0.35)":"rgba(90,140,160,0.4)",J.lineWidth=2;let Fe=y()*he,K=y()*he,V=14+y()*42;J.beginPath(),J.moveTo(Fe,K),J.quadraticCurveTo(Fe+V/2,K-3-y()*4,Fe+V,K),J.stroke()}},1,256);v.repeat.set(Math.max(4,g.hw/16),Math.max(3,g.hd/16)),dn.waterTex=v,io=new _e({map:v,color:w.water.color,roughness:0.16,metalness:0.08,transparent:!0,opacity:0.94,emissive:new De(w.water.color),emissiveIntensity:0.06});let T=new ie(new nn(g.hw*2,g.hd*2),io);T.rotation.set(-Math.PI/2,0,0);let L=new Dt;L.add(T),L.position.set(g.cxr,0.1,g.cyr),L.rotation.y=-g.ang,T.receiveShadow=!0,b.add(L);let G=new _e({color:"#9a968c",roughness:0.95}),H=new ie(new ke(g.hw*2,1.1,5),G);H.position.set(0,0.35,g.hd-2.5),H.receiveShadow=!0,L.add(H);let W=new ie(new ke(g.hw*2,0.24,0.7),new _e({color:"#e8e4da",roughness:0.8}));W.position.set(0,0.95,g.hd-0.4),L.add(W);let q=Math.round(w.water.boats*nr);if(q>0){let J=new Dt,he=new Ht(zn,new _e({color:"#ffffff",roughness:0.55}),q),me=new Ht(zn,new _e({color:"#f2f0ea",roughness:0.6}),q),Fe=new Ht(xc,new _e({color:"#6a707c",roughness:0.5,metalness:0.4}),q),K=new nn(1,1);K.translate(0.5,0.5,0);let V=new Ht(K,new _e({color:"#f6f2e8",roughness:0.85,side:Cn}),q),X=["#f2f0ea","#2a5a8c","#c0392f","#e8e4da","#1d4e79","#d8d5cc","#27a79c"],fe=Math.cos(g.ang),Ie=Math.sin(g.ang);for(let Be=0;Be<q;Be++){let Ve=Be<q*0.7,Ze=(y()*2-1)*g.hw*0.92,$e=Ve?g.hd-9-y()*16:(y()*2-1)*g.hd*0.72,yt=g.cxr+Ze*fe-$e*Ie,mt=g.cyr+Ze*Ie+$e*fe,Tt=6.5+y()*8,$t=Ve?-g.ang+(y()-0.5)*0.25:y()*Math.PI*2;ct.position.set(yt,0.55,mt),ct.rotation.set(0,$t,0),ct.scale.set(Tt,1.15,2.4+y()*0.9),ct.updateMatrix(),he.setMatrixAt(Be,ct.matrix),he.setColorAt(Be,new De(X[Be%X.length])),ct.position.y=1.45,ct.scale.set(Tt*0.42,0.95,1.9),ct.updateMatrix(),me.setMatrixAt(Be,ct.matrix);let zt=6+y()*5;ct.position.y=1+zt/2,ct.scale.set(0.16,zt,0.16),ct.updateMatrix(),Fe.setMatrixAt(Be,ct.matrix),ct.position.y=1.2,ct.scale.set(Tt*0.34,zt*0.82,1),ct.updateMatrix(),V.setMatrixAt(Be,ct.matrix)}J.add(he,me,Fe,V),b.add(J),dn.boats=J}}if(w.nearBuildings){let g=w.nearBuildings,v=g.stepM/nr,T=Math.max(2,Math.round(v/i.total*F)),L=[];for(let G=0;G<F;G+=T)for(let H of[-1,1]){if(sr(G,H)||y()>0.82)continue;let W=15+y()*15,q=13+y()*12,J=g.h[0]+y()*(g.h[1]-g.h[0]);for(let he of[27,34,43,54]){let me=H*he,[Fe,K]=se(G,me);if(!it(G,me,W/2,-q/2,q/2,20))continue;if(Le(Fe,K,Math.max(W,q)/2)||N(Fe,K,Math.max(W,q)/2))continue;if(!ir(Fe,K,Math.max(W,q)/2))continue;L.push({x:Fe,y:K,base:Ai(G,he,Fe,K),rotY:-ne(G)+(y()-0.5)*0.12,w:W,h:J,d:q});break}}if(L.length>0){let G=new Ht(zn,_t,L.length),H=new Ht(zn,new _e({color:"#7a766c",roughness:0.9}),L.length);L.forEach((W,q)=>{ct.position.set(W.x,W.base+W.h/2,W.y),ct.rotation.set(0,W.rotY,0),ct.scale.set(W.w,W.h,W.d),ct.updateMatrix(),G.setMatrixAt(q,ct.matrix),G.setColorAt(q,new De(g.palette[q%g.palette.length])),ct.position.y=W.base+W.h+0.5,ct.scale.set(W.w*0.82,1,W.d*0.82),ct.updateMatrix(),H.setMatrixAt(q,ct.matrix)}),G.castShadow=f!=="low",G.receiveShadow=!0,b.add(G,H)}}if(w.landmark==="ferris"){let g=ro([0.2,0.42,0.64,0.84,0.08],[72,88,104,62],34)??ro([0.3,0.55,0.78],[58,70],26);if(g){let v=g.offAbs>=70?25:19,T=v+4.5,L=new Dt,G=new _e({color:"#d8dde4",roughness:0.4,metalness:0.55}),H=new _e({color:"#c8102e",roughness:0.5});for(let X of[-3.2,3.2])so([-v*0.58,0,X],[0,T,0],0.42,G,L),so([v*0.58,0,X],[0,T,0],0.42,G,L),so([-v*0.4,T*0.42,X],[v*0.4,T*0.42,X],0.18,G,L);let W=new ie(new ke(v*1.5,0.7,11),new _e({color:"#8f8c82",roughness:0.95}));W.position.y=0.35,W.receiveShadow=!0,L.add(W);let q=new ie(new ke(5,3,4),H);q.position.set(v*0.62,1.5,5.5),q.castShadow=f!=="low",L.add(q);let J=new Dt;J.position.y=T;let he=new ie(new Kn(v,0.34,8,48),G);he.castShadow=f!=="low",J.add(he);let me=new ie(new Kn(v*0.7,0.2,8,40),G);J.add(me);for(let X=0;X<12;X++){let fe=X/12*Math.PI*2;so([0,0,0],[Math.cos(fe)*v,Math.sin(fe)*v,0],0.13,G,J)}let Fe=new ie(new sn(1.5,1.5,7.6,14),H);Fe.rotation.x=Math.PI/2,J.add(Fe),L.add(J);let K=["#c8102e","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea","#ff87bc","#64c4ff"],V=f==="low"?10:16;for(let X=0;X<V;X++){let fe=new ie(new ke(3.1,2.7,3.1),new _e({color:K[X%K.length],roughness:0.5,emissive:new De("#ffd98a"),emissiveIntensity:0.12}));fe.castShadow=f!=="low",L.add(fe),dn.cabins.push({m:fe,ph:X/V*Math.PI*2})}L.position.set(g.x,Ai(g.idx,g.offAbs,g.x,g.y),g.y),L.rotation.y=g.side>0?-ne(g.idx):Math.PI-ne(g.idx),b.add(L),dn.ferrisWheel=J,dn.ferrisR=v,dn.ferrisHubY=T}}else if(w.landmark==="hangars"){if(We){let G=We,H=Qt((J,he)=>{J.fillStyle="#3c3c44",J.fillRect(0,0,he,he);for(let me=0;me<5000;me++){let Fe=48+Math.floor(y()*36);J.fillStyle=`rgb(${Fe},${Fe},${Fe+5})`,J.fillRect(y()*he,y()*he,2,2)}J.fillStyle="#e8e4da",J.fillRect(0,6,he,5),J.fillRect(0,he-11,he,5);for(let me=8;me<he;me+=42)J.fillRect(me,he/2-3,24,6);for(let me=0;me<6;me++)J.fillRect(10,18+me*36,34,14)},1,256);H.repeat.set(Math.max(3,G.hw/60),1);let W=new ie(new nn(G.hw*2,G.hd*2),new _e({map:H,roughness:0.95}));W.rotation.set(-Math.PI/2,0,0);let q=new Dt;q.add(W),q.position.set(G.cxr,0.06,G.cyr),q.rotation.y=-G.ang,W.receiveShadow=!0,b.add(q)}let g=new _e({color:"#7c828c",roughness:0.75,metalness:0.25}),v=new _e({color:"#5d646e",roughness:0.65,metalness:0.35}),T=new _e({color:"#3a4048",roughness:0.7,metalness:0.3}),L=0;for(let G of[0.16,0.38,0.6,0.82]){if(L>=3)break;let H=ro([G],[118,145,175,98],30);if(!H)continue;let W=new Dt,q=new ie(new ke(36,7,27),g);q.position.y=3.5,q.castShadow=f!=="low",q.receiveShadow=!0,W.add(q);let J=new ie(new sn(13.5,13.5,36,16),v);J.rotation.z=Math.PI/2,J.scale.set(1,1,0.52),J.position.y=6.4,J.castShadow=f!=="low",W.add(J);let he=new ie(new ke(26,6.4,0.4),T);he.position.set(0,3.2,-13.6),W.add(he);for(let me=-2;me<=2;me++){let Fe=new ie(new ke(0.35,6.4,0.5),g);Fe.position.set(me*5.2,3.2,-13.65),W.add(Fe)}if(W.position.set(H.x,Ai(H.idx,H.offAbs,H.x,H.y),H.y),W.rotation.y=-ne(H.idx)+(H.side>0?0:Math.PI),b.add(W),L++,L===1){let me=new Dt,Fe=new ie(new ke(4.2,17,4.2),g);Fe.position.y=8.5,Fe.castShadow=f!=="low",me.add(Fe);let K=new ie(new ke(7.5,3.2,7.5),new _e({color:"#22303f",roughness:0.25,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.3}));K.position.y=18.6,me.add(K);let V=new ie(new ke(8.4,0.5,8.4),v);if(V.position.y=20.4,me.add(V),me.position.set(H.x+30,Ai(H.idx,H.offAbs,H.x,H.y),H.y+14),be(me.position.x,me.position.z,42)>=41&&!Le(me.position.x,me.position.z,8))b.add(me)}}}else if(w.landmark==="banking"){let g=ro([0.24,0.5,0.74,0.05],[125,150,175,110],66);if(g){let v=new Dt,T=new _e({color:"#8a877e",roughness:0.95}),L=new _e({color:"#6e6b62",roughness:0.95}),G=f==="low"?16:26,H=58,W=new Ht(zn,T,G),q=new Ht(zn,new _e({color:"#c8102e",roughness:0.7}),G);for(let J=0;J<G;J++){let he=-1.05+J/(G-1)*2.1,me=Math.sin(he)*58,Fe=(Math.cos(he)-1)*58,K=5.5+Math.cos(he*0.8)*1.6;if(ct.position.set(me,K,Fe),ct.rotation.order="YXZ",ct.rotation.set(0,-he,0.52),ct.scale.set(121.80000000000001/G+0.6,0.85,13.5),ct.updateMatrix(),W.setMatrixAt(J,ct.matrix),ct.position.set(me-Math.cos(he)*5.4,K+3.1,Fe+Math.sin(he)*5.4),ct.scale.set(121.80000000000001/G+0.6,0.7,0.8),ct.updateMatrix(),q.setMatrixAt(J,ct.matrix),J%4===0){let V=new ie(new ke(1.6,K,1.6),L);V.position.set(me,K/2-0.4,Fe),v.add(V)}}ct.rotation.order="XYZ",W.castShadow=f!=="low",W.receiveShadow=!0,v.add(W,q),v.position.set(g.x,Ai(g.idx,g.offAbs,g.x,g.y),g.y),v.rotation.y=-ne(g.idx)+(g.side>0?0:Math.PI),b.add(v)}}else if(w.landmark==="dunes"){let g=Math.round(95*nr),v=new Ht(new ls(1,12,8),new _e({color:"#ffffff",roughness:1}),g),T=0;for(let L=0;L<g*9&&T<g;L++){let G=Math.floor(y()*F),H=y()>0.5?1:-1;if(sr(G,H))continue;let W=34+y()*85,[q,J]=se(G,H*W),he=7+y()*11,me=5+y()*8;if(be(q,J,40)<16.5+Math.max(he,me)*0.8)continue;if(Le(q,J,2)||!ir(q,J,he))continue;let Fe=1.6+y()*3.2;ct.position.set(q,Ai(G,W,q,J)-Fe*0.32,J),ct.rotation.set(0,y()*Math.PI,0),ct.scale.set(he,Fe,me),ct.updateMatrix(),v.setMatrixAt(T,ct.matrix),v.setColorAt(T,new De(["#d8c69a","#cdb586","#e2d0a4","#c4ae7c"][T%4])),T++}v.count=T,v.receiveShadow=!0,b.add(v)}if(w.palms>0){let g=Math.round(w.palms*nr),v=Qt((W,q)=>{W.clearRect(0,0,q,q),W.strokeStyle="#3c7038",W.lineWidth=5,W.beginPath(),W.moveTo(4,q/2),W.lineTo(q-4,q/2),W.stroke(),W.lineWidth=3;for(let J=14;J<q-6;J+=11){let he=34*(1-J/(q*1.5));W.strokeStyle=J%22?"#478544":"#356b34",W.beginPath(),W.moveTo(J,q/2),W.lineTo(J+16,q/2-he),W.stroke(),W.beginPath(),W.moveTo(J,q/2),W.lineTo(J+16,q/2+he),W.stroke()}});v.repeat.set(1,1);let T=new nn(4.4,1.5);T.translate(2.2,0,0);let L=new Ht(new sn(0.16,0.3,1,7),new _e({color:"#8a7256",roughness:1}),g),G=new Ht(T,new _e({map:v,alphaTest:0.35,side:Cn,roughness:1}),g*7),H=0;for(let W=0;W<g*12&&H<g;W++){let q=Math.floor(y()*F),J=y()>0.5?1:-1;if(sr(q,J))continue;let he=23+y()*58,[me,Fe]=se(q,J*he);if(be(me,Fe,21)<20.5||Le(me,Fe,1)||!ir(me,Fe,3))continue;let K=6.5+y()*4.5,V=0.06+y()*0.14,X=y()*Math.PI*2,fe=Ai(q,he,me,Fe);ct.position.set(me,fe+K/2,Fe),ct.rotation.order="YXZ",ct.rotation.set(0,X,V),ct.scale.set(1,K,1),ct.updateMatrix(),L.setMatrixAt(H,ct.matrix);let Ie=me-Math.sin(V)*(K/2)*Math.cos(X)*2*0.5,Be=Fe+Math.sin(V)*(K/2)*Math.sin(X)*2*0.5,Ve=fe+Math.cos(V)*K;for(let Ze=0;Ze<7;Ze++){ct.position.set(Ie,Ve,Be),ct.rotation.set(0,X+Ze/7*Math.PI*2+y()*0.3,-0.38-y()*0.3);let $e=0.85+y()*0.45;ct.scale.set($e,$e,$e),ct.updateMatrix(),G.setMatrixAt(H*7+Ze,ct.matrix)}H++}ct.rotation.order="XYZ",L.count=H,G.count=H*7,L.castShadow=f==="high",b.add(L,G)}if(w.cactus){let g=Math.round(70*nr),v=new _e({color:"#ffffff",roughness:0.9}),T=new Ht(new Ys(0.42,1,3,8),v,g),L=new Ht(new Ys(0.26,1,3,8),v,g*2),G=0;for(let H=0;H<g*12&&G<g;H++){let W=Math.floor(y()*F),q=y()>0.5?1:-1;if(sr(W,q))continue;let J=24+y()*72,[he,me]=se(W,q*J);if(be(he,me,21)<20.5||Le(he,me,1)||!ir(he,me,3))continue;let Fe=2.2+y()*2.6,K=y()*Math.PI*2,V=Ai(W,J,he,me),X=new De(["#3e7038","#478544","#356b34","#528c44"][G%4]);ct.position.set(he,V+Fe/2,me),ct.rotation.set(0,K,0),ct.scale.set(1,Fe/1.84,1),ct.updateMatrix(),T.setMatrixAt(G,ct.matrix),T.setColorAt(G,X);for(let fe=0;fe<2;fe++){let Ie=fe===0?1:-1,Be=he+Math.cos(K)*Ie*0.72,Ve=me-Math.sin(K)*Ie*0.72;ct.position.set(Be,V+Fe*(0.52+fe*0.16),Ve),ct.scale.set(1,Fe*0.42/1.52,1),ct.updateMatrix(),L.setMatrixAt(G*2+fe,ct.matrix),L.setColorAt(G*2+fe,X)}G++}T.count=G,L.count=G*2,T.castShadow=f==="high",b.add(T,L)}let oo=Math.round((f==="low"?150:f==="medium"?240:400)*w.treeDensity),ao=new Ht(new sn(0.2,0.34,2.8,6),new _e({color:"#ffffff",roughness:1}),oo),rr=new Ht(new $r(2.3,7.5,8),new _e({color:"#ffffff",roughness:1}),oo),or=new Ht(new fa(1.85,1),new _e({color:"#ffffff",roughness:1,flatShading:!0}),oo),gt=new Bt,Zn=0,Ac=w.canopy;for(let g=0;g<oo;g++){let v=0,T=0,L=0,G=!1;for(let he=0;he<14&&!G;he++){L=Math.floor(y()*F);let me=(y()>0.5?1:-1)*(w.treeOff[0]+y()*(w.treeOff[1]-w.treeOff[0]));[v,T]=se(L,me),G=be(v,T,21)>=20.5&&!Le(v,T,2)&&!N(v,T,2)}if(!G)continue;let H=(0.7+y()*1.05)*w.treeH,W=Re(L,40),q=y()>w.pineShare;gt.position.set(v,W+1.4*H,T),gt.scale.set(H,H,H),gt.rotation.set(0,y()*Math.PI,(y()-0.5)*0.05),gt.updateMatrix(),ao.setMatrixAt(Zn,gt.matrix),ao.setColorAt(Zn,new De(["#4a3626","#5a4230","#3e2e20"][Zn%3]));let J=new De(Ac[Math.floor(y()*Ac.length)]);gt.position.set(v,W+(q?4.6:6)*H,T),gt.scale.set(H*(q?1.25:1),H*(q?0.62:1),H*(q?1.25:1)),gt.rotation.set(0,y()*Math.PI,0),gt.updateMatrix(),rr.setMatrixAt(Zn,gt.matrix),rr.setColorAt(Zn,J),gt.position.set(v+(y()-0.5)*1.2*H,W+(q?6.1:8.6)*H,T+(y()-0.5)*1.2*H),gt.scale.set(H*(q?0.95:0.55),H*(q?0.8:0.9),H*(q?0.95:0.55)),gt.rotation.set(y()*0.6,y()*Math.PI,y()*0.6),gt.updateMatrix(),or.setMatrixAt(Zn,gt.matrix),or.setColorAt(Zn,J.clone().multiplyScalar(1.18)),Zn++}ao.count=Zn,rr.count=Zn,or.count=Zn,rr.castShadow=f==="high",or.castShadow=f==="high";let ar=new Dt;ar.add(ao),ar.add(rr),ar.add(or),b.add(ar);let Rc=new _e({color:"#2a2a33",emissive:new De("#dfeaff"),emissiveIntensity:0}),Cc=w.floodCount,qi=[];for(let g=0;g<Cc;g++){let v=Math.floor(g/Cc*F),T=g%2?1:-1;for(let L of[T,-T]){let G=!1;for(let H of[19.5,23,27]){let[W,q]=se(v,L*H);if(be(W,q,18)<17.5)continue;qi.push({idx:v,x:W,y:q,side:L}),G=!0;break}if(G)break}}let lo=new Ht(new sn(0.16,0.22,15,6),gn,Math.max(1,qi.length)),wa=new Ht(new ke(2.6,1.1,0.35),Rc,Math.max(1,qi.length));qi.forEach((g,v)=>{gt.position.set(g.x,Re(g.idx,20)+w.floodH/2,g.y),gt.scale.set(1,w.floodH/15,1),gt.rotation.set(0,-ne(g.idx),0),gt.updateMatrix(),lo.setMatrixAt(v,gt.matrix),gt.position.y=Re(g.idx,20)+w.floodH-0.4,gt.scale.set(1,1,1),gt.updateMatrix(),wa.setMatrixAt(v,gt.matrix)}),lo.count=qi.length,wa.count=qi.length,b.add(lo),b.add(wa);let lr=(g,v,T,L="#16161d",G="#f2f0ea")=>{let H=Math.floor(g*F)%F,W=0,q=0,J=!1,he=v;for(let Ve of[v,-v])if([W,q]=se(H,Ve),be(W,q,16)>=15){J=!0,he=Ve;break}if(!J)return;let me=Math.max(Re(H,Math.abs(he)),Ae(H)-0.5),Fe=ne(H),K=-Math.cos(Fe)-Math.sin(Fe)*Math.sign(he)*-0.35,V=-Math.sin(Fe)+Math.cos(Fe)*Math.sign(he)*-0.35,X=Math.atan2(K,V),fe=new Dt;for(let Ve of[-1.15,1.15]){let Ze=new ie(new ke(0.16,3.6,0.16),gn);Ze.position.set(Ve,1.8,-0.14),fe.add(Ze)}let Ie=new ie(new ke(3.5,1.85,0.12),new _e({color:"#22242c",roughness:0.6}));Ie.position.set(0,4.35,-0.07),Ie.castShadow=!0,fe.add(Ie);let Be=Xi(T,L,G,3.4,1.75);Be.position.set(0,4.35,0.01),fe.add(Be),fe.position.set(W,me,q),fe.rotation.y=X,b.add(fe)};lr(0.3333333333333333,15.8,"S2"),lr(0.6666666666666666,15.8,"S3"),lr(0.995,15.8,"S1");let Pc=[...i.corners??[]].sort((g,v)=>g.apexKmh-v.apexKmh).slice(0,6).map((g)=>({i:g.index,sign:g.sign}));for(let g of Pc)for(let[v,T]of[[150,"150"],[100,"100"],[50,"50"]]){let L=Math.round(v/i.total*F);lr(((g.i-L)%F+F)%F/F,-g.sign*15.8,T,"#f2f0ea","#16161d")}if(i.drsZone){let g=-9999;i.drsZone.forEach((v,T)=>{let L=i.drsZone?.[(T-1+F)%F];if(v&&!L&&T-g>F*0.1)g=T,lr(T/F,15.8,"DRS","#0d3d24","#2fbf71")})}let Ic=[];{let g=(K,V,X)=>tr.every(([fe,Ie,Be])=>Math.hypot(fe-K,Ie-V)>Be+X),v=(K,V)=>V<0&&(K<F*0.1||K>F*0.9);[[0.09,1],[0.21,-1],[0.34,1],[0.47,-1],[0.6,1],[0.73,-1],[0.86,1],[0.96,1]].forEach(([K,V],X)=>{let fe=Math.floor(K*F)%F;for(let Ie of[V,-V]){if(v(fe,Ie))continue;let Be=!1;for(let Ve of[19.5,22.5,26]){let Ze=Ie*Ve,[$e,yt]=se(fe,Ze);if(!it(fe,Ze,2.9,-1.4,1.4,16.8))continue;if(!g($e,yt,3))continue;let mt=new Dt,Tt=new ie(new ke(3.1,2.4,2.7),new _e({color:"#7a766c",roughness:0.95}));Tt.position.y=-0.9,mt.add(Tt);let $t=new ie(new ke(2.8,2.35,2.4),new _e({color:"#e6e1d4",roughness:0.85}));$t.position.y=1.18,$t.castShadow=!0,mt.add($t);let zt=new ie(new ke(2.5,0.85,0.14),new _e({color:"#1d2a38",roughness:0.25,metalness:0.35,emissive:new De("#ffd98a"),emissiveIntensity:0.18}));zt.position.set(0,1.62,-1.22),mt.add(zt);let yn=new ie(new ke(3.3,0.22,2.9),new _e({color:"#e8641c",roughness:0.65}));yn.position.y=2.48,yn.castShadow=!0,mt.add(yn);let Xt=Xi(`M${X+1}`,"#16161d","#f47600",1.1,0.62);Xt.rotation.y=Math.PI,Xt.position.set(0,0.72,-1.24),mt.add(Xt);let Nn=new ie(new sn(0.04,0.04,3.4,6),gn);Nn.position.set(1.7,1.7,-0.9),mt.add(Nn);let Rn=new ie(new nn(1.05,0.65),new _e({color:"#f47600",roughness:0.85,side:Cn}));Rn.position.set(2.24,3.05,-0.9),Rn.rotation.y=0.4,mt.add(Rn),mt.position.set($e,Re(fe,Ve),yt),mt.rotation.y=-ne(fe)+(Ze>0?0:Math.PI),b.add(mt),Be=!0;break}if(Be)break}});let L=Qt((K,V)=>{K.fillStyle="#0d1017",K.fillRect(0,0,V,V),K.fillStyle="#e10600",K.fillRect(14,14,74,34),K.fillStyle="#ffffff",K.font="bold 24px sans-serif",K.textAlign="center",K.fillText("LIVE",51,39);let X=["#e10600","#3671c6","#f47600","#27a79c","#ffd12e","#e8e4da","#64c4ff","#ff87bc"];for(let fe=0;fe<8;fe++)K.fillStyle="rgba(255,255,255,0.09)",K.fillRect(14,64+fe*22,118,17),K.fillStyle=X[fe],K.fillRect(14,64+fe*22,7,17),K.fillStyle="rgba(255,255,255,0.75)",K.fillRect(30,70+fe*22,52-fe*4,6);K.strokeStyle="#f2f0ea",K.lineWidth=5,K.beginPath(),K.moveTo(168,196),K.bezierCurveTo(160,120,210,66,238,96),K.bezierCurveTo(262,122,226,150,240,186),K.bezierCurveTo(248,208,196,216,168,196),K.stroke(),K.fillStyle="#e10600",K.beginPath(),K.arc(206,84,7,0,7),K.fill(),K.fillStyle="rgba(255,255,255,0.85)",K.font="bold 19px sans-serif",K.textAlign="left",K.fillText("F1 ANALYSIS",150,36)});for(let[K,V]of[[0.17,1],[0.44,-1],[0.7,1]]){let X=Math.floor(K*F)%F;for(let fe of[V,-V]){if(v(X,fe))continue;let Ie=!1;for(let Be of[27,31,36]){let Ve=fe*Be,[Ze,$e]=se(X,Ve);if(!it(X,Ve,4.8,-0.6,0.6,23))continue;if(!g(Ze,$e,4))continue;let yt=new Dt;for(let yn of[-3.4,3.4]){let Xt=new ie(new ke(0.42,8.6,0.42),gn);Xt.position.set(yn,2.6,0.5),Xt.castShadow=!0,yt.add(Xt)}let mt=new _e({map:L,roughness:0.4,emissive:new De("#ffffff"),emissiveMap:L,emissiveIntensity:0.5});Ic.push(mt);let Tt=new _e({color:"#16181f",roughness:0.6}),$t=new ie(new ke(9.4,5.3,0.4),[Tt,Tt,Tt,Tt,Tt,mt]);$t.position.y=7.4,$t.castShadow=!0,yt.add($t);let zt=Xi("F1 ANALYSIS","#101014","#f2f0ea",6.4,0.85);zt.rotation.y=Math.PI,zt.position.set(0,4.35,-0.24),yt.add(zt),yt.position.set(Ze,Re(X,Be),$e),yt.rotation.y=-ne(X)+(Ve>0?0:Math.PI),b.add(yt),Ie=!0;break}if(Ie)break}}let H=Math.max(2,Math.round((f==="low"?30:20)/i.total*F)),W=[];for(let K=0;K<F;K+=H)for(let V of[-1,1]){if(!w.hedge||v(K,V)||y()>0.62)continue;let[X,fe]=se(K,V*17.6),Ie=ne(K);if(be(X,fe,18)<16.4)continue;if(be(X+Math.cos(Ie)*7.5,fe+Math.sin(Ie)*7.5,18)<15.9)continue;if(be(X-Math.cos(Ie)*7.5,fe-Math.sin(Ie)*7.5,18)<15.9)continue;if(!g(X,fe,-4))continue;W.push({idx:K,x:X,y:fe})}let q=new Ht(new ls(1,10,7),new _e({color:"#ffffff",roughness:1}),Math.max(1,W.length));W.forEach((K,V)=>{gt.position.set(K.x,Re(K.idx,17.6)+0.62,K.y),gt.rotation.set(0,-ne(K.idx),0),gt.scale.set(5.4+y()*2.2,0.95+y()*0.4,1.15+y()*0.4),gt.updateMatrix(),q.setMatrixAt(V,gt.matrix),q.setColorAt(V,new De(w.hedgeCols[V%w.hedgeCols.length]))}),q.count=W.length,q.castShadow=f!=="low",q.receiveShadow=!0,b.add(q);let J=Math.round((f==="low"?85:210)*(w.hedge?1:0.7)),he=new Ht(new Kr(1,18),new _e({color:"#ffffff",roughness:1,transparent:!0,opacity:0.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),J),me=0;for(let K=0;K<J*5&&me<J;K++){let V=Math.floor(y()*F),X=19+y()*52,[fe,Ie]=se(V,(y()>0.5?1:-1)*X),Be=3+y()*6,Ve=2.2+y()*4.5;if(be(fe,Ie,30)<15.4+Math.max(Be,Ve))continue;if(Le(fe,Ie,Math.max(Be,Ve))||N(fe,Ie,Math.max(Be,Ve)))continue;gt.position.set(fe,Re(V,X)+0.05,Ie),gt.rotation.set(-Math.PI/2,0,y()*Math.PI),gt.scale.set(Be,Ve,1),gt.updateMatrix(),he.setMatrixAt(me,gt.matrix),he.setColorAt(me,new De(w.patchCols[me%w.patchCols.length])),me++}he.count=me,he.renderOrder=1,b.add(he);let Fe=Qt((K,V)=>{K.clearRect(0,0,V,V);for(let X=0;X<110;X++){let fe=V*(0.14+y()*0.72),Ie=(y()-0.5)*V*0.34,Be=V*(0.06+y()*0.4);K.strokeStyle=["#3d6b34","#4d7f3e","#5d8a42","#2f5c30","#6b9448"][X%5],K.lineWidth=3,K.beginPath(),K.moveTo(fe,V),K.quadraticCurveTo(fe+Ie*0.3,V*0.6,fe+Ie,Be),K.stroke()}for(let X=0;X<16;X++)K.fillStyle=["#f2ecd8","#e8c854","#e8a8c8"][X%3],K.beginPath(),K.arc(V*(0.16+y()*0.68),V*(0.18+y()*0.42),3.2,0,7),K.fill()});Fe.repeat.set(1,1);{let K=Math.round((f==="low"?500:f==="medium"?550:950)*w.tuftMul),V=new nn(1.15,0.62);V.translate(0,0.31,0);let X=new _e({map:Fe,alphaTest:0.42,side:Cn,roughness:1}),fe=new Ht(V,X,K),Ie=new Ht(V,X,K),Be=w.tuftTint,Ve=0;for(let Ze=0;Ze<K*6&&Ve<K;Ze++){let $e=Math.floor(y()*F),yt=y()>0.5?1:-1;if(v($e,yt))continue;let mt=15.6+y()*20,[Tt,$t]=se($e,yt*mt);if(be(Tt,$t,17)<15.1)continue;if(Le(Tt,$t,1)||N(Tt,$t,1))continue;if(!g(Tt,$t,2))continue;let zt=Math.max(Re($e,mt),pe(Tt,$t,mt))-0.04,yn=0.9+y()*0.8,Xt=y()*Math.PI,Nn=new De(Be[Math.floor(y()*Be.length)]);for(let[Rn,_s]of[[fe,0],[Ie,Math.PI/2]])gt.position.set(Tt,zt,$t),gt.rotation.set(0,Xt+_s,0),gt.scale.set(yn,0.7+y()*0.45,yn),gt.updateMatrix(),Rn.setMatrixAt(Ve,gt.matrix),Rn.setColorAt(Ve,Nn);Ve++}fe.count=Ve,Ie.count=Ve,fe.receiveShadow=!0,Ie.receiveShadow=!0,b.add(fe),b.add(Ie)}{let K=f==="low"?70:130,V=new Ht(new Kr(1,20),new _e({color:"#ffffff",roughness:1,transparent:!0,opacity:0.15,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),K),X=0;for(let fe=0;fe<K*7&&X<K;fe++){let Ie=Math.floor(y()*F),Be=34+y()*72,[Ve,Ze]=se(Ie,(y()>0.5?1:-1)*Be),$e=16+y()*19,yt=3+y()*2.4,mt=be(Ve,Ze,90);if(mt<16+$e/2)continue;if(Le(Ve,Ze,$e/2)||N(Ve,Ze,$e/2))continue;if(!g(Ve,Ze,0))continue;let Tt=Math.max(Re(Ie,Be),pe(Ve,Ze,mt))-0.02;gt.position.set(Ve,Tt+0.05,Ze),gt.rotation.set(-Math.PI/2,0,y()*Math.PI),gt.scale.set($e/2,yt/2,1),gt.updateMatrix(),V.setMatrixAt(X,gt.matrix),V.setColorAt(X,new De(w.stripCols[X%w.stripCols.length])),X++}V.count=X,V.renderOrder=1,b.add(V)}}let Aa=f==="low"?350:f==="medium"?650:1100,co=new Float32Array(Aa*3);for(let g=0;g<Aa;g++)co[g*3]=(y()-0.5)*100,co[g*3+1]=y()*36,co[g*3+2]=(y()-0.5)*100;let Ra=new qt;Ra.setAttribute("position",new Kt(co,3));let ho=new as(Ra,new os({color:"#bcd2e8",size:0.55,transparent:!0,opacity:0.65}));ho.visible=!1,b.add(ho);let cr=260,hi=new Float32Array(cr*3),uo=new Float32Array(cr*3),hr=new Float32Array(cr);hi.fill(-999);let Ca=new qt;Ca.setAttribute("position",new Kt(hi,3));let Pa=new os({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),sf=new as(Ca,Pa);b.add(sf);let Ia=0,Lc=(g,v,T,L,G,H)=>{let W=Ia;Ia=(Ia+1)%cr,hi.set([g,v,T],W*3),uo.set([L,G,H],W*3),hr[W]=0.9},La=240,ur=new Ht(new nn(2.4,0.42),new Mn({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),La);ur.rotation.x=0;let Fa=0,Da=0;for(let g=0;g<La;g++)gt.position.set(0,-10,0),gt.scale.set(1,1,1),gt.rotation.set(-Math.PI/2,0,0),gt.updateMatrix(),ur.setMatrixAt(g,gt.matrix);b.add(ur);let on=_a(c.current.design.body,c.current.design.stripe,c.current.design.wing,!1,c.current.design.number,c.current.design.era??"2026",c.current.design.pattern??"classic");b.add(on.group);let On=null,Ri=new Dt,Fc=[];for(let g=0;g<8;g++){let v=new ie(new Ys(0.26,0.85,3,8),new _e({color:g%2?"#23232c":"#c8102e",roughness:0.8}));v.position.set(-3+g*0.9,0.85,g%2?2.2:-2.2),v.castShadow=!0,Ri.add(v),Fc.push(v);let T=new ie(new sn(0.36,0.36,0.5,14),new _e({color:"#0b0b0d",roughness:0.95}));T.position.set(-3+g*0.9,0.25,g%2?3.1:-3.1),Ri.add(T)}Ri.visible=!1,b.add(Ri);let Oa=new ln(50,3.8,0.3,900),jn=_a("#2e7fd9","#bfe0ff","#1d4e79",!0,c.current.design.number,c.current.design.era??"2026",c.current.design.pattern??"classic");jn.group.visible=!1,b.add(jn.group);let Na=new Map,Ua=!1,Dc=[],rf={leafsDark:{color:w.leafDark,map:null},leafsGreen:{color:w.leafGreen,map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},Oc=(g)=>{let v=g.clone(),T=rf[v.name];if(T?.color)v.color.set(T.color);if(T&&T.map===null)v.map=null;if(T?.emissive)v.emissive.set(T.emissive),v.emissiveIntensity=0,Dc.push(v);if(v.name==="net")v.alphaTest=0.3,v.side=Cn,v.depthWrite=!0;return v.roughness=Math.max(v.roughness,0.85),v.metalness=0,v},Qn=(g,v,T=!1)=>{if(v.length===0)return;g.updateMatrixWorld(!0);let L=new In().setFromObject(g),G=L.getCenter(new B),H=L.getSize(new B);g.traverse((W)=>{let q=W;if(!q.isMesh)return;let J=q.geometry.clone();J.applyMatrix4(q.matrixWorld),J.translate(-G.x,-L.min.y,-G.z);let he=new Ht(J,Oc(q.material),v.length),me=new bt,Fe=new Tn,K=new Yn;if(v.forEach((V,X)=>{if(K.set(0,V.rotY,V.flat?Math.PI/2:0),Fe.setFromEuler(K),me.compose(new B(V.x,V.y,V.z),Fe,new B(V.scale[0]/H.x,V.scale[1]/H.y,V.scale[2]/H.z)),he.setMatrixAt(X,me),V.tint)he.setColorAt(X,new De(V.tint))}),he.castShadow=T,he.receiveShadow=!0,he.instanceMatrix.needsUpdate=!0,he.instanceColor)he.instanceColor.needsUpdate=!0;b.add(he)})},Z_=(g,v,T,L,G,H,W)=>{let q=new In().setFromObject(g),J=q.getCenter(new B),he=q.getSize(new B),me=g.clone(!0);me.traverse((K)=>{let V=K;if(!V.isMesh)return;V.castShadow=!0,V.receiveShadow=!0,V.material=Oc(V.material)});let Fe=new Dt;return me.position.set(-J.x,-q.min.y,-J.z),Fe.add(me),Fe.scale.set(W[0]/he.x,W[1]/he.y,W[2]/he.z),Fe.position.set(T,L,G),Fe.rotation.y=H,v.add(Fe),Fe},Ha=(g,v)=>{if(!tr.every(([W,q,J])=>Math.hypot(W-g,q-v)>J))return!1;let T=g-j[0],L=v-j[1],G=T*Math.cos(ae)+L*Math.sin(ae),H=-T*Math.sin(ae)+L*Math.cos(ae);if(Math.abs(G)<92&&H<-17&&H>-42)return!1;return Math.hypot(T,L)>55},Ba=f==="low",of=new mc,af=async(g)=>(await of.loadAsync(U_(g))).scene;(async()=>{let g=[[Ud,(X)=>Qn(X,v.pine,f==="high")],[Hd,(X)=>Qn(X,v.oak,f==="high")],[Bd,(X)=>Qn(X,v.def,f==="high")],[zd,(X)=>Qn(X,G)],[Gd,(X)=>Qn(X,H)],[Vd,(X)=>Qn(X,W)],[kd,(X)=>Qn(X,he.red)],[Wd,(X)=>Qn(X,he.white)],[Od,(X)=>Qn(X,me)],[Nd,(X)=>Qn(X,Fe)],[Xd,(X)=>{Qn(X,K),lo.visible=!1}]],v={pine:[],oak:[],def:[]},T=Math.round((Ba?150:385)*w.treeDensity),L=0;for(let X=0;X<4400*Math.max(1,w.treeDensity)&&L<T;X++){let fe=Math.floor(y()*F),Ie=y()>0.5?1:-1,[Be,Ve]=se(fe,Ie*(w.treeOff[0]+2+y()*(w.treeOff[1]-w.treeOff[0]))),Ze=2+Math.floor(y()*5);for(let $e=0;$e<Ze&&L<T;$e++){let yt=Be+(y()-0.5)*20,mt=Ve+(y()-0.5)*20;if(be(yt,mt,21)<20||!Ha(yt,mt)||Le(yt,mt,2)||N(yt,mt,2))continue;let Tt=y(),$t=Tt<w.pineShare?"pine":Tt<w.pineShare+w.oakShare?"oak":"def",zt=($t==="pine"?8+y()*6:$t==="oak"?6.5+y()*4.5:7+y()*5)*w.treeH,yn=($t==="pine"?zt*0.36:zt*0.52)*(0.85+y()*0.4);v[$t].push({x:yt,y:Re(fe,34),z:mt,rotY:y()*Math.PI*2,scale:[yn,zt,yn*(0.85+y()*0.3)],tint:w.glbTint[Math.floor(y()*w.glbTint.length)]}),L++}}let G=[];for(let X=0;X<1500&&G.length<(Ba?75:190)*w.bushMul;X++){let fe=Math.floor(y()*F),[Ie,Be]=se(fe,(y()>0.5?1:-1)*(18+y()*30));if(be(Ie,Be,18)<16.5||!Ha(Ie,Be)||Le(Ie,Be,1))continue;let Ve=1+y()*1.3;G.push({x:Ie,y:Re(fe,22),z:Be,rotY:y()*Math.PI*2,scale:[Ve*(1.5+y()*0.7),Ve,Ve*(1.5+y()*0.7)],tint:["#ffffff","#dceccf","#c8deb8","#eef0d8"][Math.floor(y()*4)]})}let H=[];for(let X=0;X<750&&H.length<60*w.rockMul;X++){let fe=Math.floor(y()*F),[Ie,Be]=se(fe,(y()>0.5?1:-1)*(20+y()*48));if(be(Ie,Be,18)<17||!Ha(Ie,Be)||Le(Ie,Be,1))continue;let Ve=0.7+y()*1.2;H.push({x:Ie,y:Re(fe,26),z:Be,rotY:y()*Math.PI*2,scale:[Ve*(2.2+y()*1.2),Ve,Ve*(2.6+y()*1.4)],tint:["#ffffff","#d8d2c6","#c2bcb0","#e6e0d2"][Math.floor(y()*4)]})}let W=[],q=Ba?14:9,J=Math.max(2,Math.round(q/i.total*F));for(let X=0;X<F;X+=J)for(let fe of[-15.5,15.5]){if(fe<0&&(X<F*0.045||X>F*0.955))continue;let[Ie,Be]=se(X,fe),Ve=ne(X),Ze=(q+0.4)/2;if(be(Ie,Be,16)<14.6)continue;if(be(Ie+Math.cos(Ve)*Ze,Be+Math.sin(Ve)*Ze,16)<14.2)continue;if(be(Ie-Math.cos(Ve)*Ze,Be-Math.sin(Ve)*Ze,16)<14.2)continue;W.push({x:Ie,y:Re(X,15.5),z:Be,rotY:-ne(X),scale:[q+0.4,3,0.25]})}let he={red:[],white:[]},me=[],Fe=[];for(let X of Pc){let fe=-X.sign,Ie=Math.max(1,Math.round(4.2/i.total*F)),Be=0;for(let Ve=-9;Ve<=9;Ve++){let Ze=X.i+Ve*Ie,[$e,yt]=se(Ze,fe*12.9);if(be($e,yt,14)>=11.8)he[Be++%2?"white":"red"].push({x:$e,y:Re(Ze,12.9),z:yt,rotY:-ne(Ze),scale:[4.3,0.55,0.45]})}for(let Ve=-1;Ve<=1;Ve++){let Ze=X.i+Ve*Math.max(1,Math.round(7/i.total*F)),[$e,yt]=se(Ze,-fe*9.4);if(be($e,yt,12)>=8.6)me.push({x:$e,y:Re(Ze,9.4),z:yt,rotY:y()*Math.PI,scale:[0.5,0.58,0.5]})}for(let Ve=0;Ve<5;Ve++){let Ze=X.i+(Ve-2)*Math.max(1,Math.round(3.2/i.total*F)),[$e,yt]=se(Ze,fe*14.1);if(be($e,yt,15)<12.6)continue;for(let mt=0;mt<3;mt++)Fe.push({x:$e,y:Re(Ze,14.1)+0.21+mt*0.42,z:yt,rotY:y()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(Ve+mt)%3]})}}let K=qi.map((X)=>({x:X.x,y:Re(X.idx,20),z:X.y,rotY:-ne(X.idx)+(X.side>0?Math.PI:0),scale:[2.4,w.floodH,1.3]})),V=await Promise.allSettled(g.map(async([X,fe])=>{let Ie=await af(X);if(!Ua)fe(Ie)}));if(!Ua&&V.some((X)=>X.status==="fulfilled")){if(v.pine.length+v.oak.length+v.def.length>0)ar.visible=!1;za=""}})();let lf=(g,v)=>{let T=K_[g];b.background=new De(v&&g==="day"?"#5d6b78":T.bg);let L={day:[w.skyTop,w.skyHorizon],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[G,H]=L[g];if(Ne.top.value.set(v&&g==="day"?"#54626e":G),Ne.horizon.value.set(v&&g==="day"?"#93a1ab":H),ze.forEach((q,J)=>{q.opacity=(g==="night"?0.1:v?0.85:0.58)*(J===0?1:0.72),q.color.set(g==="sunset"?"#f0b28a":g==="night"?"#5a6a86":v?"#8b98a3":"#ffffff")}),g==="sunset")vt.position.set(P-1650,190,xe+620),vt.scale.set(760,760,1),dt.color.set("#ff8a3c"),dt.opacity=v?0.12:0.95;else if(g==="night")vt.position.set(P+1150,780,xe-900),vt.scale.set(240,240,1),dt.color.set("#cfe0f4"),dt.opacity=v?0.08:0.85;else vt.position.set(P+1250,640,xe+700),vt.scale.set(560,560,1),dt.color.set("#fff3d0"),dt.opacity=v?0.1:0.95;let W={day:["#dfe8ff",w.hemiGround],sunset:["#8a6474","#33281f"],night:["#2c3d63","#0d1016"]};R.color.set(v&&g==="day"?"#aebac4":W[g][0]),R.groundColor.set(W[g][1]);for(let q of Ic)q.emissiveIntensity=g==="night"?1.15:g==="sunset"?0.8:0.5;et.roughness=v?0.34:0.96,et.metalness=v?0.32:0.02,et.color.set(v?"#8d939e":"#ffffff"),b.fog=new sa(g==="day"&&!v?new De(w.fogDay):b.background,T.fog[0],T.fog[1]),R.intensity=T.hemi*(v?0.8:1),S.intensity=T.sun*(v?0.45:1),S.color.set(T.sunColor),E.toneMappingExposure=T.exposure,b.environmentIntensity=g==="day"?v?0.35:0.55:g==="sunset"?0.4:0.22,Rc.emissiveIntensity=(g==="night"?2.4:g==="sunset"?1.1:w.floodGlow>1.4?0.35:0)*w.floodGlow;for(let q of Dc)q.emissiveIntensity=g==="night"?1.6:g==="sunset"?0.8:0.05;if(Mt.emissiveIntensity=g==="day"?0.15:0.9,wc.emissiveIntensity=g==="day"?0.15:0.85,_t.emissiveIntensity=(g==="night"?0.55:g==="sunset"?0.3:0.04)*w.skylineGlow,U.intensity=g==="day"?v?0.15:0.3:g==="sunset"?0.16:0.07,U.color.set(g==="sunset"?"#e8b48f":"#cfe0f4"),O.intensity=(g==="night"?900:g==="sunset"?350:0)*w.floodGlow,io)io.emissiveIntensity=g==="night"?0.16:g==="sunset"?0.1:0.06},za="",fo=()=>{let g=d.clientWidth||640,v=d.clientHeight||400;E.setSize(g,v,!1),_.aspect=g/v,_.updateProjectionMatrix()};if(fo(),c.current.photoRef)c.current.photoRef.current.capture=()=>{try{return E.render(b,_),E.domElement.toDataURL("image/png")}catch{return null}};let Nc=new ResizeObserver(fo);Nc.observe(d);let Ki=new B(P,60,xe+80),dr=new B(P,1,xe),Ga=0,Uc=performance.now(),Hc="",ka=0,po=0,Wa=0,fr=0,cf=new B,hf=new B,uf=new B,df=new Set,Bc=(g)=>{Ga=requestAnimationFrame(Bc);let v=Math.min(0.05,Math.max(0,(g-Uc)/1000));Uc=g;let T=c.current,L=T.timeOfDay??"day",G=`${L}-${T.rain}`;if(G!==za)za=G,lf(L,T.rain);if(dn.ferrisWheel){dn.ferrisWheel.rotation.z+=v*0.055;let V=dn.ferrisWheel.rotation.z;for(let X of dn.cabins){let fe=V+X.ph;X.m.position.set(Math.cos(fe)*dn.ferrisR,dn.ferrisHubY+Math.sin(fe)*dn.ferrisR-1.9,0)}}if(dn.boats)dn.boats.position.y=Math.sin(g/1400)*0.09;if(dn.waterTex)dn.waterTex.offset.x=g/90000%1,dn.waterTex.offset.y=Math.sin(g/7000)*0.01;if((T.quality??"auto")==="auto"&&v>0){if(ka+=v,po+=1,Wa+=v,Wa>1&&po>12){let V=po/ka;if(V<50&&m>0.85){if(fr=0,m=Math.max(0.85,m-0.15),E.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),fo(),m<=1&&E.shadowMap.enabled)E.shadowMap.enabled=!1,S.castShadow=!1,b.traverse((X)=>{let fe=X.material;if(Array.isArray(fe))fe.forEach((Ie)=>{Ie.needsUpdate=!0});else if(fe)fe.needsUpdate=!0})}else if(V>58&&m<x){if(fr+=1,fr>=2)fr=0,m=Math.min(x,m+0.1),E.setPixelRatio(Math.min(m,window.devicePixelRatio||1)),fo()}else fr=0;ka=0,po=0,Wa=0}}{let V=T.racingLineLevel??"full",X=T.racingLine!==!1;if(ms.visible=X&&V!=="braking",ys.visible=X&&V==="braking",li.vertexColors=V!=="minimal",li.color.set(V==="minimal"?"#f2f0ea":"#ffffff"),li.opacity=V==="minimal"?0.38:0.78,V!==Hc)Hc=V,li.needsUpdate=!0}let H=s.current;if(H){let V=Math.hypot(H.vx,H.vy),X=H.arc!==void 0?le(H.arc):lt(H.x,H.y),fe=Math.atan(Math.max(-0.12,Math.min(0.12,H.grade??Ke(H.arc??0))));on.group.position.set(H.x,X+0.05,H.y),xa(on.group,H.heading,fe,-(H.steer??0)*Math.min(0.05,V*0.0006));for(let at of on.frontWheels)at.rotation.y=-(H.steer??0)*0.42;for(let at of on.extraFront)at.rotation.y=-(H.steer??0)*0.42;for(let at of on.allWheels)at.rotation.y+=V*v/0.36;on.glbSpin+=V*v/0.35;for(let at of on.extraSpin)at.rotation.z=-on.glbSpin;for(let at of on.glbWheels){if(at.front)at.wrap.rotation.y=-(H.steer??0)*0.42;at.node.rotation.x=on.glbSpin}on.steering.rotation.x=-(H.steer??0)*1.9,on.drsFlap.rotation.z=H.drsOpen?0.55:0.08;let Ie=T.brakingRef?.current??!1;for(let at of on.brakeGlow)at.emissiveIntensity+=((Ie&&V>12?2.6:0)-at.emissiveIntensity)*Math.min(1,v*9);on.rainLight.emissiveIntensity=T.rain?Math.sin(g/130)>0?3:0.2:0;let Be=Yd[H.compound??"medium"]??"#ffd12e",Ve=H.tyreTemp??95;for(let at of on.compoundRings)if(at.color.set(Be),Ve>114)at.emissive.set("#ff4400"),at.emissiveIntensity=Math.min(1.6,(Ve-114)*0.08);else if(Ve<82)at.emissive.set("#2255aa"),at.emissiveIntensity=Math.min(0.9,(82-Ve)*0.04);else at.emissiveIntensity=0;let Ze=Math.cos(H.heading),$e=Math.sin(H.heading);if((T.throttleRef?.current??!1)&&V<14||H.offTrack){Pa.color.set(H.offTrack?"#a3916b":"#d8d5cc");for(let at=0;at<2;at++)Lc(H.x-Ze*2+(y()-0.5),X+0.4,H.y-$e*2+(y()-0.5),-Ze*3+(y()-0.5)*2,1.6+y(),-$e*3+(y()-0.5)*2)}else if(T.rain&&V>18){Pa.color.set("#bcd2e8");for(let at=0;at<3;at++)Lc(H.x-Ze*2.4+(y()-0.5)*1.4,X+0.5,H.y-$e*2.4+(y()-0.5)*1.4,-Ze*V*0.22,2.4+y()*2,-$e*V*0.22)}if(Da-=v,Da<=0&&V>16&&(Math.abs(H.steer??0)>0.62||Ie)){Da=0.05;for(let at of[-0.85,0.85]){let mn=Fa;Fa=(Fa+1)%La,gt.position.set(H.x-Ze*1.95-$e*at,X+0.075,H.y-$e*1.95+Ze*at),gt.scale.set(1,1,1),gt.rotation.set(-Math.PI/2,0,H.heading),gt.updateMatrix(),ur.setMatrixAt(mn,gt.matrix)}ur.instanceMatrix.needsUpdate=!0}let mt=H.steer??0,Tt=T.cameraMode==="tv",$t=(Tt?15.5:7.4+V*0.016)*(T.cameraDistance??1),zt=(Tt?6.8:2.3+V*0.005)*(T.cameraHeight??1),yn=Tt?0:-mt*Math.min(1.3,V*0.018),Xt=cf.set(H.x+H.vx*0.06-Ze*$t-$e*yn,X+zt,H.y+H.vy*0.06-$e*$t+Ze*yn);for(let at of[1,0.78,0.58,0.4]){let mn=H.x+(Xt.x-H.x)*at,vn=H.y+(Xt.z-H.y)*at;if(be(mn,vn,20)<=13||at===0.4){Xt.x=mn,Xt.z=vn,Xt.y=X+zt*(0.55+0.45*at);break}}Xt.y=Math.max(Xt.y,lt(Xt.x,Xt.z)+zt*0.8);let Nn=Tt?11:8.5+V*0.11,Rn=Tt?0:mt*Math.min(4,V*0.05),_s=H.x+Ze*Nn-$e*Rn,pr=H.y+$e*Nn+Ze*Rn,mr=hf.set(_s,lt(_s,pr)+0.85,pr);if(Ki.distanceTo(Xt)>18||Ki.distanceTo(uf.set(H.x,X,H.y))<4.2)Ki.copy(Xt),dr.copy(mr);Ki.lerp(Xt,1-Math.exp(-v*(5.2+V*0.05))),_.position.copy(Ki),_.up.set(0,1,0);let Va=(H.offTrack?0.04:0.01)*Math.min(1,V/55);if(Va>0.004&&!T.photoMode&&!Tt)_.position.y+=Math.sin(g/31)*Va,_.position.x+=Math.sin(g/47)*Va*0.6;dr.lerp(mr,1-Math.exp(-v*7.5)),_.lookAt(dr);let zc=d.clientWidth/Math.max(1,d.clientHeight),Gc=Tt?44:zc>1.9?52:zc>1.35?56:64,kc=T.fovEffect===!1?Gc:Gc+Math.min(8,V*0.09);if(Math.abs(_.fov-kc)>0.05)_.fov+=(kc-_.fov)*(1-Math.exp(-v*2.2)),_.updateProjectionMatrix();if((T.cameraMode==="cockpit"||T.cameraMode==="nose"||T.cameraMode==="pod")&&!T.photoMode){let at=T.cameraMode==="nose"?{fwd:2.2,up:0.78,lat:0,lookUp:0.52,fov:60}:T.cameraMode==="pod"?{fwd:-0.55,up:1.66,lat:0,lookUp:0.72,fov:56}:{fwd:0.2,up:1.42,lat:0.14,lookUp:0.78,fov:62},mn=(H.offTrack?0.03:0.008)*Math.min(1,V/50);_.position.set(H.x+Ze*at.fwd-$e*mt*at.lat,X+at.up+Math.sin(g/29)*mn,H.y+$e*at.fwd+Ze*mt*at.lat),_.up.set(0,1,0);let vn=H.x+Ze*45-$e*mt*5,Ci=H.y+$e*45+Ze*mt*5;_.lookAt(vn,lt(vn,Ci)+at.lookUp,Ci),Ki.copy(_.position),dr.set(vn,lt(vn,Ci)+at.lookUp,Ci);let Wc=T.fovEffect===!1?at.fov:at.fov+Math.min(5,V*0.06);if(Math.abs(_.fov-Wc)>0.05)_.fov+=(Wc-_.fov)*(1-Math.exp(-v*2.2)),_.updateProjectionMatrix()}if(T.photoMode&&T.photoRef){let at=T.photoRef.current.orbit,mn=Math.cos(at.el)*Math.cos(at.az)*at.dist,vn=Math.cos(at.el)*Math.sin(at.az)*at.dist,Ci=Math.sin(at.el)*at.dist;if(_.position.set(H.x+mn,X+0.8+Ci,H.y+vn),_.lookAt(H.x,X+0.8,H.y),Ki.copy(_.position),dr.set(H.x,X+0.8,H.y),Math.abs(_.fov-55)>0.05)_.fov=55,_.updateProjectionMatrix()}let ff=T.pitTimerRef?.current??0;if(Ri.visible=ff>0,Ri.visible)Ri.position.set(H.x,X,H.y),Ri.rotation.y=-H.heading,Fc.forEach((at,mn)=>{at.position.y=0.85+Math.abs(Math.sin(g/130+mn*1.3))*0.16});let gi=T.remoteRef?.current;if(gi&&Date.now()-gi.ts<4000){if(!On){let at=ya[[...gi.color].reduce((mn,vn,Ci)=>mn+vn.charCodeAt(0)*(Ci+3),0)%ya.length];On=_a(gi.color,"#f2f0ea","#16161d",!1,"","2026",at),b.add(On.group)}On.group.visible=!0,On.group.position.set(gi.x,lt(gi.x,gi.y)+0.05,gi.y),xa(On.group,gi.h,0,0),On.glbSpin+=v*16;for(let at of On.extraSpin)at.rotation.z=-On.glbSpin;for(let at of On.glbWheels)at.node.rotation.x=On.glbSpin}else if(On)On.group.visible=!1;if(S.position.set(H.x+(L==="sunset"?-140:90),X+(L==="sunset"?42:130),H.y+50),S.target.position.set(H.x,X,H.y),O.position.set(H.x,X+26,H.y),ho.visible=T.rain,T.rain){ho.position.set(H.x,X,H.y);let at=Ra.attributes.position;for(let mn=0;mn<Aa;mn++){let vn=at.getY(mn)-v*48;if(vn<0)vn=36;at.setY(mn,vn)}at.needsUpdate=!0}}let W=!1;for(let V=0;V<cr;V++){if((hr[V]??0)<=0)continue;if(hr[V]=(hr[V]??0)-v,W=!0,(hr[V]??0)<=0){hi.set([-999,-999,-999],V*3);continue}hi[V*3]=(hi[V*3]??0)+(uo[V*3]??0)*v,hi[V*3+1]=(hi[V*3+1]??0)+(uo[V*3+1]??0)*v,hi[V*3+2]=(hi[V*3+2]??0)+(uo[V*3+2]??0)*v}if(W)Ca.attributes.position.needsUpdate=!0;let q=T.safetyCarRef?.current,J=T.showAi?q?[...o.current,q]:o.current:[],he=df;he.clear();for(let V of J){he.add(V.code);let X=Na.get(V.code);if(!X){let zt=V.safetyCar?"2026":T.design.aiMixedEras?qd[[...V.code].reduce((Xt,Nn)=>Xt+Nn.charCodeAt(0),0)%qd.length]:T.design.era??"2026",yn=V.safetyCar?"classic":ya[[...V.code].reduce((Xt,Nn,Rn)=>Xt+Nn.charCodeAt(0)*(Rn+3),0)%ya.length];if(X=_a(V.color,V.safetyCar?"#ff7a00":"#f2f0ea","#16161d",!1,V.safetyCar?"":V.code,zt,yn),V.safetyCar){let Xt=new ie(new ke(0.55,0.16,1.15),new _e({color:"#16161d",roughness:0.6}));Xt.position.set(-0.1,1.18,0),X.group.add(Xt);let Nn=X.group;X.scLightMats=["#ff7a00","#ffd12e"].map((Rn,_s)=>{let pr=new _e({color:Rn,emissive:new De(Rn),emissiveIntensity:2.4,roughness:0.35}),mr=new ie(new ke(0.42,0.2,0.42),pr);return mr.position.set(-0.1,1.34,_s===0?-0.3:0.3),Nn.add(mr),pr})}Na.set(V.code,X),b.add(X.group)}if(V.safetyCar&&X.scLightMats){let zt=Math.sin(g/110)>0;X.scLightMats[0].emissiveIntensity=zt?3.2:0.25,X.scLightMats[1].emissiveIntensity=zt?0.25:3.2}let fe=(V.arc%1+1)%1*F,Ie=Math.floor(fe)%F,Be=(Ie+1)%F,Ve=fe-Math.floor(fe),Ze=C[Ie],$e=C[Be],yt=Math.atan2($e[1]-Ze[1],$e[0]-Ze[0]),mt=-Math.sin(yt),Tt=Math.cos(yt);X.group.visible=!0,X.group.position.set(Ze[0]+($e[0]-Ze[0])*Ve+mt*V.lane,le(V.arc)+0.05,Ze[1]+($e[1]-Ze[1])*Ve+Tt*V.lane),xa(X.group,yt,Math.atan(Math.max(-0.12,Math.min(0.12,Ke(V.arc)))),0),X.glbSpin+=v*16;for(let zt of X.extraSpin)zt.rotation.z=-X.glbSpin;for(let zt of X.glbWheels)zt.node.rotation.x=X.glbSpin;let $t=Yd[V.compound??"medium"]??"#ffd12e";for(let zt of X.compoundRings)zt.color.set($t);X.rainLight.emissiveIntensity=T.rain?Math.sin(g/130+Ie)>0?3:0.2:0}for(let[V,X]of Na)if(!he.has(V))X.group.visible=!1;let me=a.current,Fe=l.current;if(T.showGhost&&me&&Fe!==null&&me.samples.length>1){let V=Fe%me.best,X=0,fe=me.samples.length-1;while(X<fe){let Be=Math.floor((X+fe)/2);if((me.samples[Be]?.t??0)<V)X=Be+1;else fe=Be}let Ie=me.samples[X];if(Ie){jn.group.visible=!0,jn.group.position.set(Ie.x,lt(Ie.x,Ie.y)+0.05,Ie.y),xa(jn.group,Ie.h,0,0),jn.glbSpin+=v*16;for(let Be of jn.extraSpin)Be.rotation.z=-jn.glbSpin;for(let Be of jn.glbWheels)Be.node.rotation.x=jn.glbSpin}}else jn.group.visible=!1;E.render(b,_);let K=s.current;if(K&&T.showMirror&&!T.photoMode&&d.clientWidth>420){let V=Math.cos(K.heading),X=Math.sin(K.heading),fe=K.arc!==void 0?le(K.arc):lt(K.x,K.y);Oa.position.set(K.x+V*0.4,fe+1.45,K.y+X*0.4),Oa.lookAt(K.x-V*60,fe+0.9,K.y-X*60);let{clientWidth:Ie,clientHeight:Be}=d,Ve=Math.min(148,Math.floor(Ie*0.165)),Ze=Math.floor(Ve/3.8),$e=Math.floor((Ie-Ve)/2),yt=Be-Ze-8,mt=on.group.visible;on.group.visible=!1,E.setScissorTest(!0),E.setScissor($e,yt,Ve,Ze),E.setViewport($e,yt,Ve,Ze),E.render(b,Oa),E.setScissorTest(!1),E.setViewport(0,0,Ie,Be),on.group.visible=mt}};return Ga=requestAnimationFrame(Bc),()=>{if(Ua=!0,c.current.photoRef)c.current.photoRef.current.capture=null;H_.clear(),cancelAnimationFrame(Ga),Nc.disconnect(),E.dispose(),b.traverse((g)=>{if(g instanceof ie||g instanceof as||g instanceof Xr){let v=g;v.geometry?.dispose();let T=v.material;if(Array.isArray(T))T.forEach((L)=>L.dispose());else T?.dispose()}}),d.removeChild(E.domElement)}},[i]),e("div",{ref:h,className:"h-full w-full","aria-label":`3D drive view — ${i.name}`,role:"img"})}export{Ix as Drive3D};
