import{n,r,e}from"./main-4h5gm4an.js";var ad=1,ld=2;var cd=0,Oa=1,Un=2;var Ua=2;var hd=4;var Rs=1000,ud=1001,dd=1002,Mc=1003,fd=1004;var pd=1005;var Ha=1006,md=1007;var vc=1008;var gd=2300,bc=2301;var yd=0,Ba=1,po=2;var Hn="srgb",Ti="srgb-linear";class Cs{addEventListener(t,i){if(this._listeners===void 0)this._listeners={};let s=this._listeners;if(s[t]===void 0)s[t]=[];if(s[t].indexOf(i)===-1)s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;let s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;let o=this._listeners[t];if(o!==void 0){let a=o.indexOf(i);if(a!==-1)o.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let s=this._listeners[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,l=o.length;a<l;a++)o[a].call(this,t);t.target=null}}}var Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yh=1234567,no=Math.PI/180,pr=180/Math.PI;function si(){let t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(Ln[t&255]+Ln[t>>8&255]+Ln[t>>16&255]+Ln[t>>24&255]+"-"+Ln[i&255]+Ln[i>>8&255]+"-"+Ln[i>>16&15|64]+Ln[i>>24&255]+"-"+Ln[s&63|128]+Ln[s>>8&255]+"-"+Ln[s>>16&255]+Ln[s>>24&255]+Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]).toLowerCase()}function yn(t,i,s){return Math.max(i,Math.min(s,t))}function Ec(t,i){return(t%i+i)%i}function xp(t,i,s,o,a){return o+(t-i)*(a-o)/(s-i)}function Mp(t,i,s){if(t!==i)return(s-t)/(i-t);else return 0}function io(t,i,s){return(1-s)*t+s*i}function vp(t,i,s,o){return io(t,i,1-Math.exp(-s*o))}function bp(t,i=1){return i-Math.abs(Ec(t,i*2)-i)}function Ep(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*(3-2*t)}function Sp(t,i,s){if(t<=i)return 0;if(t>=s)return 1;return t=(t-i)/(s-i),t*t*t*(t*(t*6-15)+10)}function wp(t,i){return t+Math.floor(Math.random()*(i-t+1))}function Tp(t,i){return t+Math.random()*(i-t)}function Ap(t){return t*(0.5-Math.random())}function Rp(t){if(t!==void 0)Yh=t;let i=Yh+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}function Cp(t){return t*no}function Pp(t){return t*pr}function Ip(t){return(t&t-1)===0&&t!==0}function Lp(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Fp(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Dp(t,i,s,o,a){let{cos:l,sin:c}=Math,h=l(s/2),u=c(s/2),d=l((i+o)/2),f=c((i+o)/2),m=l((i-o)/2),p=c((i-o)/2),x=l((o-i)/2),M=c((o-i)/2);switch(a){case"XYX":t.set(h*f,u*m,u*p,h*d);break;case"YZY":t.set(u*p,h*f,u*m,h*d);break;case"ZXZ":t.set(u*m,u*p,h*f,h*d);break;case"XZX":t.set(h*f,u*M,u*x,h*d);break;case"YXY":t.set(u*x,h*f,u*M,h*d);break;case"ZYZ":t.set(u*M,u*x,h*f,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function mi(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function Jt(t,i){switch(i.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var _d={DEG2RAD:no,RAD2DEG:pr,generateUUID:si,clamp:yn,euclideanModulo:Ec,mapLinear:xp,inverseLerp:Mp,lerp:io,damp:vp,pingpong:bp,smoothstep:Ep,smootherstep:Sp,randInt:wp,randFloat:Tp,randFloatSpread:Ap,seededRandom:Rp,degToRad:Cp,radToDeg:Pp,isPowerOfTwo:Ip,ceilPowerOfTwo:Lp,floorPowerOfTwo:Fp,setQuaternionFromProperEuler:Dp,normalize:Jt,denormalize:mi};class Ce{constructor(t=0,i=0){Ce.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,s=this.y,o=t.elements;return this.x=o[0]*i+o[3]*s+o[6],this.y=o[1]*i+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(yn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let s=Math.cos(i),o=Math.sin(i),a=this.x-t.x,l=this.y-t.y;return this.x=a*s-l*o+t.x,this.y=a*o+l*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(t,i,s,o,a,l,c,h,u){if(It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,c,h,u)}set(t,i,s,o,a,l,c,h,u){let d=this.elements;return d[0]=t,d[1]=o,d[2]=c,d[3]=i,d[4]=a,d[5]=h,d[6]=s,d[7]=l,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],c=s[3],h=s[6],u=s[1],d=s[4],f=s[7],m=s[2],p=s[5],x=s[8],M=o[0],E=o[3],_=o[6],y=o[1],A=o[4],b=o[7],w=o[2],X=o[5],C=o[8];return a[0]=l*M+c*y+h*w,a[3]=l*E+c*A+h*X,a[6]=l*_+c*b+h*C,a[1]=u*M+d*y+f*w,a[4]=u*E+d*A+f*X,a[7]=u*_+d*b+f*C,a[2]=m*M+p*y+x*w,a[5]=m*E+p*A+x*X,a[8]=m*_+p*b+x*C,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return i*l*d-i*c*u-s*a*d+s*c*h+o*a*u-o*l*h}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],f=d*l-c*u,m=c*h-d*a,p=u*a-l*h,x=i*f+s*m+o*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=f*M,t[1]=(o*u-d*s)*M,t[2]=(c*s-o*l)*M,t[3]=m*M,t[4]=(d*i-o*h)*M,t[5]=(o*a-c*i)*M,t[6]=p*M,t[7]=(s*h-u*i)*M,t[8]=(l*i-s*a)*M,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,o,a,l,c){let h=Math.cos(a),u=Math.sin(a);return this.set(s*h,s*u,-s*(h*l+u*c)+l+t,-o*u,o*h,-o*(-u*l+h*c)+c+i,0,0,1),this}scale(t,i){return this.premultiply(Nl.makeScale(t,i)),this}rotate(t){return this.premultiply(Nl.makeRotation(-t)),this}translate(t,i){return this.premultiply(Nl.makeTranslation(t,i)),this}makeTranslation(t,i){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,i,0,0,1);return this}makeRotation(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<9;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Nl=new It;function xd(t){for(let i=t.length-1;i>=0;--i)if(t[i]>=65535)return!0;return!1}function lo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Np(){let t=lo("canvas");return t.style.display="block",t}var qh={};function eo(t){if(t in qh)return;qh[t]=!0,console.warn(t)}function Op(t,i,s){return new Promise(function(o,a){function l(){switch(t.clientWaitSync(i,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(l,s);break;default:o()}}setTimeout(l,s)})}function Up(t){let i=t.elements;i[2]=0.5*i[2]+0.5*i[3],i[6]=0.5*i[6]+0.5*i[7],i[10]=0.5*i[10]+0.5*i[11],i[14]=0.5*i[14]+0.5*i[15]}function Hp(t){let i=t.elements;if(i[11]===-1)i[10]=-i[10]-1,i[14]=-i[14];else i[10]=-i[10],i[14]=-i[14]+1}var Ht={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(t,i,s){if(this.enabled===!1||i===s||!i||!s)return t;if(this.spaces[i].transfer==="srgb")t.r=Oi(t.r),t.g=Oi(t.g),t.b=Oi(t.b);if(this.spaces[i].primaries!==this.spaces[s].primaries)t.applyMatrix3(this.spaces[i].toXYZ),t.applyMatrix3(this.spaces[s].fromXYZ);if(this.spaces[s].transfer==="srgb")t.r=fr(t.r),t.g=fr(t.g),t.b=fr(t.b);return t},fromWorkingColorSpace:function(t,i){return this.convert(t,this.workingColorSpace,i)},toWorkingColorSpace:function(t,i){return this.convert(t,i,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){if(t==="")return"linear";return this.spaces[t].transfer},getLuminanceCoefficients:function(t,i=this.workingColorSpace){return t.fromArray(this.spaces[i].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,i,s){return t.copy(this.spaces[i].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Oi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function fr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Zh=[0.64,0.33,0.3,0.6,0.15,0.06],Kh=[0.2126,0.7152,0.0722],$h=[0.3127,0.329],Jh=new It().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),jh=new It().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);Ht.define({["srgb-linear"]:{primaries:Zh,whitePoint:$h,transfer:"linear",toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:Kh,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Zh,whitePoint:$h,transfer:"srgb",toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:Kh,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var qs;class Md{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{if(qs===void 0)qs=lo("canvas");qs.width=t.width,qs.height=t.height;let s=qs.getContext("2d");if(t instanceof ImageData)s.putImageData(t,0,0);else s.drawImage(t,0,0,t.width,t.height);i=qs}if(i.width>2048||i.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",0.6);else return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=lo("canvas");i.width=t.width,i.height=t.height;let s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let l=0;l<a.length;l++)a[l]=Oi(a[l]/255)*255;return s.putImageData(o,0,0),i}else if(t.data){let i=t.data.slice(0);for(let s=0;s<i.length;s++)if(i instanceof Uint8Array||i instanceof Uint8ClampedArray)i[s]=Math.floor(Oi(i[s]/255)*255);else i[s]=Oi(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Bp=0;class Sc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let l=0,c=o.length;l<c;l++)if(o[l].isDataTexture)a.push(Ol(o[l].image));else a.push(Ol(o[l]))}else a=Ol(o);s.url=a}if(!i)t.images[this.uuid]=s;return s}}function Ol(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Md.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var kp=0;class fn extends Cs{constructor(t=fn.DEFAULT_IMAGE,i=fn.DEFAULT_MAPPING,s=1001,o=1001,a=1006,l=1008,c=1023,h=1009,u=fn.DEFAULT_ANISOTROPY,d=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=si(),this.name="",this.source=new Sc(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t==="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)s.userData=this.userData;if(!i)t.textures[this.uuid]=s;return s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=300;fn.DEFAULT_ANISOTROPY=1;class Vt{constructor(t=0,i=0,s=0,o=1){Vt.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,o){return this.x=t,this.y=i,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=this.w,l=t.elements;return this.x=l[0]*i+l[4]*s+l[8]*o+l[12]*a,this.y=l[1]*i+l[5]*s+l[9]*o+l[13]*a,this.z=l[2]*i+l[6]*s+l[10]*o+l[14]*a,this.w=l[3]*i+l[7]*s+l[11]*o+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);if(i<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/i,this.y=t.y/i,this.z=t.z/i;return this}setAxisAngleFromRotationMatrix(t){let i,s,o,a,l=0.01,c=0.1,h=t.elements,u=h[0],d=h[4],f=h[8],m=h[1],p=h[5],x=h[9],M=h[2],E=h[6],_=h[10];if(Math.abs(d-m)<0.01&&Math.abs(f-M)<0.01&&Math.abs(x-E)<0.01){if(Math.abs(d+m)<0.1&&Math.abs(f+M)<0.1&&Math.abs(x+E)<0.1&&Math.abs(u+p+_-3)<0.1)return this.set(1,0,0,0),this;i=Math.PI;let A=(u+1)/2,b=(p+1)/2,w=(_+1)/2,X=(d+m)/4,C=(f+M)/4,U=(x+E)/4;if(A>b&&A>w)if(A<0.01)s=0,o=0.707106781,a=0.707106781;else s=Math.sqrt(A),o=X/s,a=C/s;else if(b>w)if(b<0.01)s=0.707106781,o=0,a=0.707106781;else o=Math.sqrt(b),s=X/o,a=U/o;else if(w<0.01)s=0.707106781,o=0.707106781,a=0;else a=Math.sqrt(w),s=C/a,o=U/a;return this.set(s,o,a,i),this}let y=Math.sqrt((E-x)*(E-x)+(f-M)*(f-M)+(m-d)*(m-d));if(Math.abs(y)<0.001)y=1;return this.x=(E-x)/y,this.y=(f-M)/y,this.z=(m-d)/y,this.w=Math.acos((u+p+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vd extends Cs{constructor(t=1,i=1,s={}){super();this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Vt(0,0,t,i),this.scissorTest=!1,this.viewport=new Vt(0,0,t,i);let o={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);let a=new fn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];let l=s.count;for(let c=0;c<l;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=t,this.textures[o].image.height=i,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,o=t.textures.length;s<o;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;let i=Object.assign({},t.texture.image);if(this.texture.source=new Sc(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends vd{constructor(t=1,i=1,s={}){super(t,i,s);this.isWebGLRenderTarget=!0}}class wc extends fn{constructor(t=null,i=1,s=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bd extends fn{constructor(t=null,i=1,s=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bn{constructor(t=0,i=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=o}static slerpFlat(t,i,s,o,a,l,c){let h=s[o+0],u=s[o+1],d=s[o+2],f=s[o+3],m=a[l+0],p=a[l+1],x=a[l+2],M=a[l+3];if(c===0){t[i+0]=h,t[i+1]=u,t[i+2]=d,t[i+3]=f;return}if(c===1){t[i+0]=m,t[i+1]=p,t[i+2]=x,t[i+3]=M;return}if(f!==M||h!==m||u!==p||d!==x){let E=1-c,_=h*m+u*p+d*x+f*M,y=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){let w=Math.sqrt(A),X=Math.atan2(w,_*y);E=Math.sin(E*X)/w,c=Math.sin(c*X)/w}let b=c*y;if(h=h*E+m*b,u=u*E+p*b,d=d*E+x*b,f=f*E+M*b,E===1-c){let w=1/Math.sqrt(h*h+u*u+d*d+f*f);h*=w,u*=w,d*=w,f*=w}}t[i]=h,t[i+1]=u,t[i+2]=d,t[i+3]=f}static multiplyQuaternionsFlat(t,i,s,o,a,l){let c=s[o],h=s[o+1],u=s[o+2],d=s[o+3],f=a[l],m=a[l+1],p=a[l+2],x=a[l+3];return t[i]=c*x+d*f+h*p-u*m,t[i+1]=h*x+d*m+u*f-c*p,t[i+2]=u*x+d*p+c*m-h*f,t[i+3]=d*x-c*f-h*m-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,o){return this._x=t,this._y=i,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let{_x:s,_y:o,_z:a,_order:l}=t,{cos:c,sin:h}=Math,u=c(s/2),d=c(o/2),f=c(a/2),m=h(s/2),p=h(o/2),x=h(a/2);switch(l){case"XYZ":this._x=m*d*f+u*p*x,this._y=u*p*f-m*d*x,this._z=u*d*x+m*p*f,this._w=u*d*f-m*p*x;break;case"YXZ":this._x=m*d*f+u*p*x,this._y=u*p*f-m*d*x,this._z=u*d*x-m*p*f,this._w=u*d*f+m*p*x;break;case"ZXY":this._x=m*d*f-u*p*x,this._y=u*p*f+m*d*x,this._z=u*d*x+m*p*f,this._w=u*d*f-m*p*x;break;case"ZYX":this._x=m*d*f-u*p*x,this._y=u*p*f+m*d*x,this._z=u*d*x-m*p*f,this._w=u*d*f+m*p*x;break;case"YZX":this._x=m*d*f+u*p*x,this._y=u*p*f+m*d*x,this._z=u*d*x-m*p*f,this._w=u*d*f-m*p*x;break;case"XZY":this._x=m*d*f-u*p*x,this._y=u*p*f-m*d*x,this._z=u*d*x+m*p*f,this._w=u*d*f+m*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}if(i===!0)this._onChangeCallback();return this}setFromAxisAngle(t,i){let s=i/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10],m=s+c+f;if(m>0){let p=0.5/Math.sqrt(m+1);this._w=0.25/p,this._x=(d-h)*p,this._y=(a-u)*p,this._z=(l-o)*p}else if(s>c&&s>f){let p=2*Math.sqrt(1+s-c-f);this._w=(d-h)/p,this._x=0.25*p,this._y=(o+l)/p,this._z=(a+u)/p}else if(c>f){let p=2*Math.sqrt(1+c-s-f);this._w=(a-u)/p,this._x=(o+l)/p,this._y=0.25*p,this._z=(h+d)/p}else{let p=2*Math.sqrt(1+f-s-c);this._w=(l-o)/p,this._x=(a+u)/p,this._y=(h+d)/p,this._z=0.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;if(s<Number.EPSILON)if(s=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=s;else this._x=0,this._y=-t.z,this._z=t.y,this._w=s;else this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(yn(this.dot(t),-1,1)))}rotateTowards(t,i){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,i/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let{_x:s,_y:o,_z:a,_w:l}=t,{_x:c,_y:h,_z:u,_w:d}=i;return this._x=s*d+l*c+o*u-a*h,this._y=o*d+l*h+a*c-s*u,this._z=a*d+l*u+s*h-o*c,this._w=l*d-s*c-o*h-a*u,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);let s=this._x,o=this._y,a=this._z,l=this._w,c=l*t._w+s*t._x+o*t._y+a*t._z;if(c<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c;else this.copy(t);if(c>=1)return this._w=l,this._x=s,this._y=o,this._z=a,this;let h=1-c*c;if(h<=Number.EPSILON){let p=1-i;return this._w=p*l+i*this._w,this._x=p*s+i*this._x,this._y=p*o+i*this._y,this._z=p*a+i*this._z,this.normalize(),this}let u=Math.sqrt(h),d=Math.atan2(u,c),f=Math.sin((1-i)*d)/u,m=Math.sin(i*d)/u;return this._w=l*f+this._w*m,this._x=s*f+this._x*m,this._y=o*f+this._y*m,this._z=a*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(i),a*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,i=0,s=0){B.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){if(s===void 0)s=this.z;return this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Qh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[3]*s+a[6]*o,this.y=a[1]*i+a[4]*s+a[7]*o,this.z=a[2]*i+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,s=this.y,o=this.z,a=t.elements,l=1/(a[3]*i+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*i+a[4]*s+a[8]*o+a[12])*l,this.y=(a[1]*i+a[5]*s+a[9]*o+a[13])*l,this.z=(a[2]*i+a[6]*s+a[10]*o+a[14])*l,this}applyQuaternion(t){let i=this.x,s=this.y,o=this.z,{x:a,y:l,z:c,w:h}=t,u=2*(l*o-c*s),d=2*(c*i-a*o),f=2*(a*s-l*i);return this.x=i+h*u+l*f-c*d,this.y=s+h*d+c*u-a*f,this.z=o+h*f+a*d-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*i+a[4]*s+a[8]*o,this.y=a[1]*i+a[5]*s+a[9]*o,this.z=a[2]*i+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let{x:s,y:o,z:a}=t,{x:l,y:c,z:h}=i;return this.x=o*h-a*c,this.y=a*l-s*h,this.z=s*c-o*l,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let s=this.dot(t)/i;return Math.acos(yn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return i*i+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){let o=Math.sin(i)*t;return this.x=o*Math.sin(s),this.y=Math.cos(i)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=o,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ul=new B,Qh=new Bn;class zn{constructor(t=new B(1/0,1/0,1/0),i=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(di.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(di.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let s=di.copy(i).multiplyScalar(0.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(i===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++){if(t.isMesh===!0)t.getVertexPosition(l,di);else di.fromBufferAttribute(a,l);di.applyMatrix4(t.matrixWorld),this.expandByPoint(di)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();jo.copy(t.boundingBox)}else{if(s.boundingBox===null)s.computeBoundingBox();jo.copy(s.boundingBox)}jo.applyMatrix4(t.matrixWorld),this.union(jo)}}let o=t.children;for(let a=0,l=o.length;a<l;a++)this.expandByObject(o[a],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;if(t.normal.x>0)i=t.normal.x*this.min.x,s=t.normal.x*this.max.x;else i=t.normal.x*this.max.x,s=t.normal.x*this.min.x;if(t.normal.y>0)i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y;else i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y;if(t.normal.z>0)i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z;else i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z;return i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),Qo.subVectors(this.max,Wr),Zs.subVectors(t.a,Wr),Ks.subVectors(t.b,Wr),$s.subVectors(t.c,Wr),Ji.subVectors(Ks,Zs),ji.subVectors($s,Ks),_s.subVectors(Zs,$s);let i=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-_s.z,_s.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,_s.z,0,-_s.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-_s.y,_s.x,0];if(!Hl(i,Zs,Ks,$s,Qo))return!1;if(i=[1,0,0,0,1,0,0,0,1],!Hl(i,Zs,Ks,$s,Qo))return!1;return ea.crossVectors(Ji,ji),i=[ea.x,ea.y,ea.z],Hl(i,Zs,Ks,$s,Qo)}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(di).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}var Pi=[new B,new B,new B,new B,new B,new B,new B,new B],di=new B,jo=new zn,Zs=new B,Ks=new B,$s=new B,Ji=new B,ji=new B,_s=new B,Wr=new B,Qo=new B,ea=new B,xs=new B;function Hl(t,i,s,o,a){for(let l=0,c=t.length-3;l<=c;l+=3){xs.fromArray(t,l);let h=a.x*Math.abs(xs.x)+a.y*Math.abs(xs.y)+a.z*Math.abs(xs.z),u=i.dot(xs),d=s.dot(xs),f=o.dot(xs);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>h)return!1}return!0}var zp=new zn,Vr=new B,Bl=new B;class oi{constructor(t=new B,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let s=this.center;if(i!==void 0)s.copy(i);else zp.setFromPoints(t).getCenter(s);let o=0;for(let a=0,l=t.length;a<l;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let s=this.center.distanceToSquared(t);if(i.copy(t),s>this.radius*this.radius)i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center);return i}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let i=Vr.lengthSq();if(i>this.radius*this.radius){let s=Math.sqrt(i),o=(s-this.radius)*0.5;this.center.addScaledVector(Vr,o/s),this.radius+=o}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Bl)),this.expandByPoint(Vr.copy(t.center).sub(Bl));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}var Ii=new B,kl=new B,ta=new B,Qi=new B,zl=new B,na=new B,Gl=new B;class mo{constructor(t=new B,i=new B(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let s=i.dot(this.direction);if(s<0)return i.copy(this.origin);return i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=Ii.subVectors(t,this.origin).dot(this.direction);if(i<0)return this.origin.distanceToSquared(t);return Ii.copy(this.origin).addScaledVector(this.direction,i),Ii.distanceToSquared(t)}distanceSqToSegment(t,i,s,o){kl.copy(t).add(i).multiplyScalar(0.5),ta.copy(i).sub(t).normalize(),Qi.copy(this.origin).sub(kl);let a=t.distanceTo(i)*0.5,l=-this.direction.dot(ta),c=Qi.dot(this.direction),h=-Qi.dot(ta),u=Qi.lengthSq(),d=Math.abs(1-l*l),f,m,p,x;if(d>0)if(f=l*h-c,m=l*c-h,x=a*d,f>=0)if(m>=-x)if(m<=x){let M=1/d;f*=M,m*=M,p=f*(f+l*m+2*c)+m*(l*f+m+2*h)+u}else m=a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;else m=-a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;else if(m<=-x)f=Math.max(0,-(-l*a+c)),m=f>0?-a:Math.min(Math.max(-a,-h),a),p=-f*f+m*(m+2*h)+u;else if(m<=x)f=0,m=Math.min(Math.max(-a,-h),a),p=m*(m+2*h)+u;else f=Math.max(0,-(l*a+c)),m=f>0?a:Math.min(Math.max(-a,-h),a),p=-f*f+m*(m+2*h)+u;else m=l>0?-a:a,f=Math.max(0,-(l*m+c)),p=-f*f+m*(m+2*h)+u;if(s)s.copy(this.origin).addScaledVector(this.direction,f);if(o)o.copy(kl).addScaledVector(ta,m);return p}intersectSphere(t,i){Ii.subVectors(t.center,this.origin);let s=Ii.dot(this.direction),o=Ii.dot(Ii)-s*s,a=t.radius*t.radius;if(o>a)return null;let l=Math.sqrt(a-o),c=s-l,h=s+l;if(h<0)return null;if(c<0)return this.at(h,i);return this.at(c,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){let s=this.distanceToPlane(t);if(s===null)return null;return this.at(s,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);if(i===0)return!0;if(t.normal.dot(this.direction)*i<0)return!0;return!1}intersectBox(t,i){let s,o,a,l,c,h,u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,m=this.origin;if(u>=0)s=(t.min.x-m.x)*u,o=(t.max.x-m.x)*u;else s=(t.max.x-m.x)*u,o=(t.min.x-m.x)*u;if(d>=0)a=(t.min.y-m.y)*d,l=(t.max.y-m.y)*d;else a=(t.max.y-m.y)*d,l=(t.min.y-m.y)*d;if(s>l||a>o)return null;if(a>s||isNaN(s))s=a;if(l<o||isNaN(o))o=l;if(f>=0)c=(t.min.z-m.z)*f,h=(t.max.z-m.z)*f;else c=(t.max.z-m.z)*f,h=(t.min.z-m.z)*f;if(s>h||c>o)return null;if(c>s||s!==s)s=c;if(h<o||o!==o)o=h;if(o<0)return null;return this.at(s>=0?s:o,i)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,i,s,o,a){zl.subVectors(i,t),na.subVectors(s,t),Gl.crossVectors(zl,na);let l=this.direction.dot(Gl),c;if(l>0){if(o)return null;c=1}else if(l<0)c=-1,l=-l;else return null;Qi.subVectors(this.origin,t);let h=c*this.direction.dot(na.crossVectors(Qi,na));if(h<0)return null;let u=c*this.direction.dot(zl.cross(Qi));if(u<0)return null;if(h+u>l)return null;let d=-c*Qi.dot(Gl);if(d<0)return null;return this.at(d/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(t,i,s,o,a,l,c,h,u,d,f,m,p,x,M,E){if(Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,i,s,o,a,l,c,h,u,d,f,m,p,x,M,E)}set(t,i,s,o,a,l,c,h,u,d,f,m,p,x,M,E){let _=this.elements;return _[0]=t,_[4]=i,_[8]=s,_[12]=o,_[1]=a,_[5]=l,_[9]=c,_[13]=h,_[2]=u,_[6]=d,_[10]=f,_[14]=m,_[3]=p,_[7]=x,_[11]=M,_[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(t){let i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){let i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,s=t.elements,o=1/Js.setFromMatrixColumn(t,0).length(),a=1/Js.setFromMatrixColumn(t,1).length(),l=1/Js.setFromMatrixColumn(t,2).length();return i[0]=s[0]*o,i[1]=s[1]*o,i[2]=s[2]*o,i[3]=0,i[4]=s[4]*a,i[5]=s[5]*a,i[6]=s[6]*a,i[7]=0,i[8]=s[8]*l,i[9]=s[9]*l,i[10]=s[10]*l,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,{x:s,y:o,z:a}=t,l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o),d=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let m=l*d,p=l*f,x=c*d,M=c*f;i[0]=h*d,i[4]=-h*f,i[8]=u,i[1]=p+x*u,i[5]=m-M*u,i[9]=-c*h,i[2]=M-m*u,i[6]=x+p*u,i[10]=l*h}else if(t.order==="YXZ"){let m=h*d,p=h*f,x=u*d,M=u*f;i[0]=m+M*c,i[4]=x*c-p,i[8]=l*u,i[1]=l*f,i[5]=l*d,i[9]=-c,i[2]=p*c-x,i[6]=M+m*c,i[10]=l*h}else if(t.order==="ZXY"){let m=h*d,p=h*f,x=u*d,M=u*f;i[0]=m-M*c,i[4]=-l*f,i[8]=x+p*c,i[1]=p+x*c,i[5]=l*d,i[9]=M-m*c,i[2]=-l*u,i[6]=c,i[10]=l*h}else if(t.order==="ZYX"){let m=l*d,p=l*f,x=c*d,M=c*f;i[0]=h*d,i[4]=x*u-p,i[8]=m*u+M,i[1]=h*f,i[5]=M*u+m,i[9]=p*u-x,i[2]=-u,i[6]=c*h,i[10]=l*h}else if(t.order==="YZX"){let m=l*h,p=l*u,x=c*h,M=c*u;i[0]=h*d,i[4]=M-m*f,i[8]=x*f+p,i[1]=f,i[5]=l*d,i[9]=-c*d,i[2]=-u*d,i[6]=p*f+x,i[10]=m-M*f}else if(t.order==="XZY"){let m=l*h,p=l*u,x=c*h,M=c*u;i[0]=h*d,i[4]=-f,i[8]=u*d,i[1]=m*f+M,i[5]=l*d,i[9]=p*f-x,i[2]=x*f-p,i[6]=c*d,i[10]=M*f+m}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Wp)}lookAt(t,i,s){let o=this.elements;if($n.subVectors(t,i),$n.lengthSq()===0)$n.z=1;if($n.normalize(),es.crossVectors(s,$n),es.lengthSq()===0){if(Math.abs(s.z)===1)$n.x+=0.0001;else $n.z+=0.0001;$n.normalize(),es.crossVectors(s,$n)}return es.normalize(),ia.crossVectors($n,es),o[0]=es.x,o[4]=ia.x,o[8]=$n.x,o[1]=es.y,o[5]=ia.y,o[9]=$n.y,o[2]=es.z,o[6]=ia.z,o[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let s=t.elements,o=i.elements,a=this.elements,l=s[0],c=s[4],h=s[8],u=s[12],d=s[1],f=s[5],m=s[9],p=s[13],x=s[2],M=s[6],E=s[10],_=s[14],y=s[3],A=s[7],b=s[11],w=s[15],X=o[0],C=o[4],U=o[8],Y=o[12],I=o[1],F=o[5],V=o[9],k=o[13],de=o[2],P=o[6],ue=o[10],K=o[14],_e=o[3],le=o[7],Ve=o[11],We=o[15];return a[0]=l*X+c*I+h*de+u*_e,a[4]=l*C+c*F+h*P+u*le,a[8]=l*U+c*V+h*ue+u*Ve,a[12]=l*Y+c*k+h*K+u*We,a[1]=d*X+f*I+m*de+p*_e,a[5]=d*C+f*F+m*P+p*le,a[9]=d*U+f*V+m*ue+p*Ve,a[13]=d*Y+f*k+m*K+p*We,a[2]=x*X+M*I+E*de+_*_e,a[6]=x*C+M*F+E*P+_*le,a[10]=x*U+M*V+E*ue+_*Ve,a[14]=x*Y+M*k+E*K+_*We,a[3]=y*X+A*I+b*de+w*_e,a[7]=y*C+A*F+b*P+w*le,a[11]=y*U+A*V+b*ue+w*Ve,a[15]=y*Y+A*k+b*K+w*We,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],s=t[4],o=t[8],a=t[12],l=t[1],c=t[5],h=t[9],u=t[13],d=t[2],f=t[6],m=t[10],p=t[14],x=t[3],M=t[7],E=t[11],_=t[15];return x*(+a*h*f-o*u*f-a*c*m+s*u*m+o*c*p-s*h*p)+M*(+i*h*p-i*u*m+a*l*m-o*l*p+o*u*d-a*h*d)+E*(+i*u*f-i*c*p-a*l*f+s*l*p+a*c*d-s*u*d)+_*(-o*c*d-i*h*f+i*c*m+o*l*f-s*l*m+s*h*d)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){let o=this.elements;if(t.isVector3)o[12]=t.x,o[13]=t.y,o[14]=t.z;else o[12]=t,o[13]=i,o[14]=s;return this}invert(){let t=this.elements,i=t[0],s=t[1],o=t[2],a=t[3],l=t[4],c=t[5],h=t[6],u=t[7],d=t[8],f=t[9],m=t[10],p=t[11],x=t[12],M=t[13],E=t[14],_=t[15],y=f*E*u-M*m*u+M*h*p-c*E*p-f*h*_+c*m*_,A=x*m*u-d*E*u-x*h*p+l*E*p+d*h*_-l*m*_,b=d*M*u-x*f*u+x*c*p-l*M*p-d*c*_+l*f*_,w=x*f*h-d*M*h-x*c*m+l*M*m+d*c*E-l*f*E,X=i*y+s*A+o*b+a*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/X;return t[0]=y*C,t[1]=(M*m*a-f*E*a-M*o*p+s*E*p+f*o*_-s*m*_)*C,t[2]=(c*E*a-M*h*a+M*o*u-s*E*u-c*o*_+s*h*_)*C,t[3]=(f*h*a-c*m*a-f*o*u+s*m*u+c*o*p-s*h*p)*C,t[4]=A*C,t[5]=(d*E*a-x*m*a+x*o*p-i*E*p-d*o*_+i*m*_)*C,t[6]=(x*h*a-l*E*a-x*o*u+i*E*u+l*o*_-i*h*_)*C,t[7]=(l*m*a-d*h*a+d*o*u-i*m*u-l*o*p+i*h*p)*C,t[8]=b*C,t[9]=(x*f*a-d*M*a-x*s*p+i*M*p+d*s*_-i*f*_)*C,t[10]=(l*M*a-x*c*a+x*s*u-i*M*u-l*s*_+i*c*_)*C,t[11]=(d*c*a-l*f*a-d*s*u+i*f*u+l*s*p-i*c*p)*C,t[12]=w*C,t[13]=(d*M*o-x*f*o+x*s*m-i*M*m-d*s*E+i*f*E)*C,t[14]=(x*c*o-l*M*o-x*s*h+i*M*h+l*s*E-i*c*E)*C,t[15]=(l*f*o-d*c*o+d*s*h-i*f*h-l*s*m+i*c*m)*C,this}scale(t){let i=this.elements,{x:s,y:o,z:a}=t;return i[0]*=s,i[4]*=o,i[8]*=a,i[1]*=s,i[5]*=o,i[9]*=a,i[2]*=s,i[6]*=o,i[10]*=a,i[3]*=s,i[7]*=o,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,o))}makeTranslation(t,i,s){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1);return this}makeRotationX(t){let i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let s=Math.cos(i),o=Math.sin(i),a=1-s,{x:l,y:c,z:h}=t,u=a*l,d=a*c;return this.set(u*l+s,u*c-o*h,u*h+o*c,0,u*c+o*h,d*c+s,d*h-o*l,0,u*h-o*c,d*h+o*l,a*h*h+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,o,a,l){return this.set(1,s,a,0,t,1,l,0,i,o,1,0,0,0,0,1),this}compose(t,i,s){let o=this.elements,{_x:a,_y:l,_z:c,_w:h}=i,u=a+a,d=l+l,f=c+c,m=a*u,p=a*d,x=a*f,M=l*d,E=l*f,_=c*f,y=h*u,A=h*d,b=h*f,{x:w,y:X,z:C}=s;return o[0]=(1-(M+_))*w,o[1]=(p+b)*w,o[2]=(x-A)*w,o[3]=0,o[4]=(p-b)*X,o[5]=(1-(m+_))*X,o[6]=(E+y)*X,o[7]=0,o[8]=(x+A)*C,o[9]=(E-y)*C,o[10]=(1-(m+M))*C,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,i,s){let o=this.elements,a=Js.set(o[0],o[1],o[2]).length(),l=Js.set(o[4],o[5],o[6]).length(),c=Js.set(o[8],o[9],o[10]).length();if(this.determinant()<0)a=-a;t.x=o[12],t.y=o[13],t.z=o[14],fi.copy(this);let u=1/a,d=1/l,f=1/c;return fi.elements[0]*=u,fi.elements[1]*=u,fi.elements[2]*=u,fi.elements[4]*=d,fi.elements[5]*=d,fi.elements[6]*=d,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,i.setFromRotationMatrix(fi),s.x=a,s.y=l,s.z=c,this}makePerspective(t,i,s,o,a,l,c=2000){let h=this.elements,u=2*a/(i-t),d=2*a/(s-o),f=(i+t)/(i-t),m=(s+o)/(s-o),p,x;if(c===2000)p=-(l+a)/(l-a),x=-2*l*a/(l-a);else if(c===2001)p=-l/(l-a),x=-l*a/(l-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,s,o,a,l,c=2000){let h=this.elements,u=1/(i-t),d=1/(s-o),f=1/(l-a),m=(i+t)*u,p=(s+o)*d,x,M;if(c===2000)x=(l+a)*f,M=-2*f;else if(c===2001)x=a*f,M=-1*f;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*d,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=M,h[14]=-x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,s=t.elements;for(let o=0;o<16;o++)if(i[o]!==s[o])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){let s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}var Js=new B,fi=new Tt,Gp=new B(0,0,0),Wp=new B(1,1,1),es=new B,ia=new B,$n=new B,eu=new Tt,tu=new Bn;class ri{constructor(t=0,i=0,s=0,o=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,o=this._order){return this._x=t,this._y=i,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){let o=t.elements,a=o[0],l=o[4],c=o[8],h=o[1],u=o[5],d=o[9],f=o[2],m=o[6],p=o[10];switch(i){case"XYZ":if(this._y=Math.asin(yn(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(-d,p),this._z=Math.atan2(-l,a);else this._x=Math.atan2(m,u),this._z=0;break;case"YXZ":if(this._x=Math.asin(-yn(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(c,p),this._z=Math.atan2(h,u);else this._y=Math.atan2(-f,a),this._z=0;break;case"ZXY":if(this._x=Math.asin(yn(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(-f,p),this._z=Math.atan2(-l,u);else this._y=0,this._z=Math.atan2(h,a);break;case"ZYX":if(this._y=Math.asin(-yn(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(m,p),this._z=Math.atan2(h,a);else this._x=0,this._z=Math.atan2(-l,u);break;case"YZX":if(this._z=Math.asin(yn(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,a);else this._x=0,this._y=Math.atan2(c,p);break;case"XZY":if(this._z=Math.asin(-yn(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(m,u),this._y=Math.atan2(c,a);else this._x=Math.atan2(-d,p),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}if(this._order=i,s===!0)this._onChangeCallback();return this}setFromQuaternion(t,i,s){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Tc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Vp=0,nu=new B,js=new Bn,Li=new Tt,sa=new B,Xr=new B,Xp=new B,Yp=new Bn,iu=new B(1,0,0),su=new B(0,1,0),ru=new B(0,0,1),ou={type:"added"},qp={type:"removed"},Qs={type:"childadded",child:null},Wl={type:"childremoved",child:null};class Wt extends Cs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();let t=new B,i=new ri,s=new Bn,o=new B(1,1,1);function a(){s.setFromEuler(i,!1)}function l(){i.setFromQuaternion(s,void 0,!1)}i._onChange(a),s._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Tt},normalMatrix:{value:new It}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return js.setFromAxisAngle(t,i),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,i){return js.setFromAxisAngle(t,i),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,i){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,i,s){if(t.isVector3)sa.copy(t);else sa.set(t,i,s);let o=this.parent;if(this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Li.lookAt(Xr,sa,this.up);else Li.lookAt(sa,Xr,this.up);if(this.quaternion.setFromRotationMatrix(Li),o)Li.extractRotation(o.matrixWorld),js.setFromRotationMatrix(Li),this.quaternion.premultiply(js.invert())}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let i=this.children.indexOf(t);if(i!==-1)t.parent=null,this.children.splice(i,1),t.dispatchEvent(qp),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld);return t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,o=this.children.length;s<o;s++){let l=this.children[s].getObjectByProperty(t,i);if(l!==void 0)return l}return}getObjectsByProperty(t,i,s=[]){if(this[t]===i)s.push(this);let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].traverseVisible(t)}traverseAncestors(t){let i=this.parent;if(i!==null)t(i),i.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){let s=this.parent;if(t===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t==="string",s={};if(i)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,this.name!=="")o.name=this.name;if(this.castShadow===!0)o.castShadow=!0;if(this.receiveShadow===!0)o.receiveShadow=!0;if(this.visible===!1)o.visible=!1;if(this.frustumCulled===!1)o.frustumCulled=!1;if(this.renderOrder!==0)o.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1)o.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map((c)=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius};if(this.boundingBox!==null)o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}}function a(c,h){if(c[h.uuid]===void 0)c[h.uuid]=h.toJSON(t);return h.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let f=h[u];a(t.shapes,f)}else a(t.shapes,h)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(a(t.materials,this.material[h]));o.material=c}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];o.animations.push(a(t.animations,h))}}if(i){let c=l(t.geometries),h=l(t.materials),u=l(t.textures),d=l(t.images),f=l(t.shapes),m=l(t.skeletons),p=l(t.animations),x=l(t.nodes);if(c.length>0)s.geometries=c;if(h.length>0)s.materials=h;if(u.length>0)s.textures=u;if(d.length>0)s.images=d;if(f.length>0)s.shapes=f;if(m.length>0)s.skeletons=m;if(p.length>0)s.animations=p;if(x.length>0)s.nodes=x}return s.object=o,s;function l(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}}Wt.DEFAULT_UP=new B(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new B,Fi=new B,Vl=new B,Di=new B,er=new B,tr=new B,au=new B,Xl=new B,Yl=new B,ql=new B,Zl=new Vt,Kl=new Vt,$l=new Vt;class ii{constructor(t=new B,i=new B,s=new B){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,o){o.subVectors(s,i),pi.subVectors(t,i),o.cross(pi);let a=o.lengthSq();if(a>0)return o.multiplyScalar(1/Math.sqrt(a));return o.set(0,0,0)}static getBarycoord(t,i,s,o,a){pi.subVectors(o,i),Fi.subVectors(s,i),Vl.subVectors(t,i);let l=pi.dot(pi),c=pi.dot(Fi),h=pi.dot(Vl),u=Fi.dot(Fi),d=Fi.dot(Vl),f=l*u-c*c;if(f===0)return a.set(0,0,0),null;let m=1/f,p=(u*h-c*d)*m,x=(l*d-c*h)*m;return a.set(1-p-x,x,p)}static containsPoint(t,i,s,o){if(this.getBarycoord(t,i,s,o,Di)===null)return!1;return Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,i,s,o,a,l,c,h){if(this.getBarycoord(t,i,s,o,Di)===null){if(h.x=0,h.y=0,"z"in h)h.z=0;if("w"in h)h.w=0;return null}return h.setScalar(0),h.addScaledVector(a,Di.x),h.addScaledVector(l,Di.y),h.addScaledVector(c,Di.z),h}static getInterpolatedAttribute(t,i,s,o,a,l){return Zl.setScalar(0),Kl.setScalar(0),$l.setScalar(0),Zl.fromBufferAttribute(t,i),Kl.fromBufferAttribute(t,s),$l.fromBufferAttribute(t,o),l.setScalar(0),l.addScaledVector(Zl,a.x),l.addScaledVector(Kl,a.y),l.addScaledVector($l,a.z),l}static isFrontFacing(t,i,s,o){return pi.subVectors(s,i),Fi.subVectors(t,i),pi.cross(Fi).dot(o)<0?!0:!1}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,o){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,i,s,o){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),pi.cross(Fi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ii.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,o,a){return ii.getInterpolation(t,this.a,this.b,this.c,i,s,o,a)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let s=this.a,o=this.b,a=this.c,l,c;er.subVectors(o,s),tr.subVectors(a,s),Xl.subVectors(t,s);let h=er.dot(Xl),u=tr.dot(Xl);if(h<=0&&u<=0)return i.copy(s);Yl.subVectors(t,o);let d=er.dot(Yl),f=tr.dot(Yl);if(d>=0&&f<=d)return i.copy(o);let m=h*f-d*u;if(m<=0&&h>=0&&d<=0)return l=h/(h-d),i.copy(s).addScaledVector(er,l);ql.subVectors(t,a);let p=er.dot(ql),x=tr.dot(ql);if(x>=0&&p<=x)return i.copy(a);let M=p*u-h*x;if(M<=0&&u>=0&&x<=0)return c=u/(u-x),i.copy(s).addScaledVector(tr,c);let E=d*x-p*f;if(E<=0&&f-d>=0&&p-x>=0)return au.subVectors(a,o),c=(f-d)/(f-d+(p-x)),i.copy(o).addScaledVector(au,c);let _=1/(E+M+m);return l=M*_,c=m*_,i.copy(s).addScaledVector(er,l).addScaledVector(tr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Jl(t,i,s){if(s<0)s+=1;if(s>1)s-=1;if(s<0.16666666666666666)return t+(i-t)*6*s;if(s<0.5)return i;if(s<0.6666666666666666)return t+(i-t)*6*(0.6666666666666666-s);return t}class Le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){let o=t;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,i),this}setRGB(t,i,s,o=Ht.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ht.toWorkingColorSpace(this,o),this}setHSL(t,i,s,o=Ht.workingColorSpace){if(t=Ec(t,1),i=yn(i,0,1),s=yn(s,0,1),i===0)this.r=this.g=this.b=s;else{let a=s<=0.5?s*(1+i):s+i-s*i,l=2*s-a;this.r=Jl(l,a,t+0.3333333333333333),this.g=Jl(l,a,t),this.b=Jl(l,a,t-0.3333333333333333)}return Ht.toWorkingColorSpace(this,o),this}setStyle(t,i="srgb"){function s(a){if(a===void 0)return;if(parseFloat(a)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=o[1],c=o[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,i);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,i);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,i);else if(l===6)return this.setHex(parseInt(a,16),i);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i="srgb"){let s=Ed[t.toLowerCase()];if(s!==void 0)this.setHex(s,i);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Ht.fromWorkingColorSpace(Fn.copy(this),t),Math.round(yn(Fn.r*255,0,255))*65536+Math.round(yn(Fn.g*255,0,255))*256+Math.round(yn(Fn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Fn.copy(this),i);let{r:s,g:o,b:a}=Fn,l=Math.max(s,o,a),c=Math.min(s,o,a),h,u,d=(c+l)/2;if(c===l)h=0,u=0;else{let f=l-c;switch(u=d<=0.5?f/(l+c):f/(2-l-c),l){case s:h=(o-a)/f+(o<a?6:0);break;case o:h=(a-s)/f+2;break;case a:h=(s-o)/f+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,i=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Fn.copy(this),i),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t="srgb"){Ht.fromWorkingColorSpace(Fn.copy(this),t);let{r:i,g:s,b:o}=Fn;if(t!=="srgb")return`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,i,s){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+i,ts.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ts),t.getHSL(ra);let s=io(ts.h,ra.h,i),o=io(ts.s,ra.s,i),a=io(ts.l,ra.l,i);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*i+a[3]*s+a[6]*o,this.g=a[1]*i+a[4]*s+a[7]*o,this.b=a[2]*i+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Fn=new Le;Le.NAMES=Ed;var Zp=0;class jn extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=si(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let i in t){let s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}let o=this[i];if(o===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(s);else if(o&&o.isVector3&&(s&&s.isVector3))o.copy(s);else this[i]=s}}toJSON(t){let i=t===void 0||typeof t==="string";if(i)t={textures:{},images:{}};let s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(s.uuid=this.uuid,s.type=this.type,this.name!=="")s.name=this.name;if(this.color&&this.color.isColor)s.color=this.color.getHex();if(this.roughness!==void 0)s.roughness=this.roughness;if(this.metalness!==void 0)s.metalness=this.metalness;if(this.sheen!==void 0)s.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)s.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)s.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)s.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)s.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)s.specular=this.specular.getHex();if(this.specularIntensity!==void 0)s.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)s.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)s.shininess=this.shininess;if(this.clearcoat!==void 0)s.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)s.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)s.dispersion=this.dispersion;if(this.iridescence!==void 0)s.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)s.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)s.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)s.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)s.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)s.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)s.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)s.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)s.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)s.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)s.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)s.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)s.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)s.combine=this.combine}if(this.envMapRotation!==void 0)s.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)s.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)s.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)s.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)s.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)s.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)s.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)s.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)s.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)s.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)s.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)s.size=this.size;if(this.shadowSide!==null)s.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)s.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)s.blending=this.blending;if(this.side!==0)s.side=this.side;if(this.vertexColors===!0)s.vertexColors=!0;if(this.opacity<1)s.opacity=this.opacity;if(this.transparent===!0)s.transparent=!0;if(this.blendSrc!==204)s.blendSrc=this.blendSrc;if(this.blendDst!==205)s.blendDst=this.blendDst;if(this.blendEquation!==100)s.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)s.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)s.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)s.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)s.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)s.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)s.depthFunc=this.depthFunc;if(this.depthTest===!1)s.depthTest=this.depthTest;if(this.depthWrite===!1)s.depthWrite=this.depthWrite;if(this.colorWrite===!1)s.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)s.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)s.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)s.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)s.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)s.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)s.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)s.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)s.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)s.rotation=this.rotation;if(this.polygonOffset===!0)s.polygonOffset=!0;if(this.polygonOffsetFactor!==0)s.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)s.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)s.linewidth=this.linewidth;if(this.dashSize!==void 0)s.dashSize=this.dashSize;if(this.gapSize!==void 0)s.gapSize=this.gapSize;if(this.scale!==void 0)s.scale=this.scale;if(this.dithering===!0)s.dithering=!0;if(this.alphaTest>0)s.alphaTest=this.alphaTest;if(this.alphaHash===!0)s.alphaHash=!0;if(this.alphaToCoverage===!0)s.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)s.premultipliedAlpha=!0;if(this.forceSinglePass===!0)s.forceSinglePass=!0;if(this.wireframe===!0)s.wireframe=!0;if(this.wireframeLinewidth>1)s.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")s.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")s.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)s.flatShading=!0;if(this.visible===!1)s.visible=!1;if(this.toneMapped===!1)s.toneMapped=!1;if(this.fog===!1)s.fog=!1;if(Object.keys(this.userData).length>0)s.userData=this.userData;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}if(i){let a=o(t.textures),l=o(t.images);if(a.length>0)s.textures=a;if(l.length>0)s.images=l}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,s=null;if(i!==null){let o=i.length;s=Array(o);for(let a=0;a!==o;++a)s[a]=i[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vn extends jn{static get type(){return"MeshBasicMaterial"}constructor(t){super();this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var dn=new B,oa=new Ce;class Kt{constructor(t,i,s=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=i.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)oa.fromBufferAttribute(this,i),oa.applyMatrix3(t),this.setXY(i,oa.x,oa.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(t),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(t),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(t),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(t),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];if(this.normalized)s=mi(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Jt(s,this.array);return this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];if(this.normalized)i=mi(i,this.array);return i}setX(t,i){if(this.normalized)i=Jt(i,this.array);return this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];if(this.normalized)i=mi(i,this.array);return i}setY(t,i){if(this.normalized)i=Jt(i,this.array);return this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];if(this.normalized)i=mi(i,this.array);return i}setZ(t,i){if(this.normalized)i=Jt(i,this.array);return this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];if(this.normalized)i=mi(i,this.array);return i}setW(t,i){if(this.normalized)i=Jt(i,this.array);return this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){if(t*=this.itemSize,this.normalized)i=Jt(i,this.array),s=Jt(s,this.array);return this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,o){if(t*=this.itemSize,this.normalized)i=Jt(i,this.array),s=Jt(s,this.array),o=Jt(o,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t*=this.itemSize,this.normalized)i=Jt(i,this.array),s=Jt(s,this.array),o=Jt(o,this.array),a=Jt(a,this.array);return this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Ac extends Kt{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Rc extends Kt{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Dt extends Kt{constructor(t,i,s){super(new Float32Array(t),i,s)}}var Kp=0,ni=new Tt,jl=new Wt,nr=new B,Jn=new zn,Yr=new zn,Tn=new B;class Xt extends Cs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((xd(t))?Rc:Ac)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;if(i!==void 0)i.applyMatrix4(t),i.needsUpdate=!0;let s=this.attributes.normal;if(s!==void 0){let a=new It().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(t),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,i,s){return ni.makeTranslation(t,i,s),this.applyMatrix4(ni),this}scale(t,i,s){return ni.makeScale(t,i,s),this.applyMatrix4(ni),this}lookAt(t){return jl.lookAt(t),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];s.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Dt(s,3))}else{for(let s=0,o=i.count;s<o;s++){let a=t[s];i.setXYZ(s,a.x,a.y,a.z||0)}if(t.length>i.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");i.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new zn;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,o=i.length;s<o;s++){let a=i[s];if(Jn.setFromBufferAttribute(a),this.morphTargetsRelative)Tn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Tn);else this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new oi;let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let s=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),i)for(let a=0,l=i.length;a<l;a++){let c=i[a];if(Yr.setFromBufferAttribute(c),this.morphTargetsRelative)Tn.addVectors(Jn.min,Yr.min),Jn.expandByPoint(Tn),Tn.addVectors(Jn.max,Yr.max),Jn.expandByPoint(Tn);else Jn.expandByPoint(Yr.min),Jn.expandByPoint(Yr.max)}Jn.getCenter(s);let o=0;for(let a=0,l=t.count;a<l;a++)Tn.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(Tn));if(i)for(let a=0,l=i.length;a<l;a++){let c=i[a],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++){if(Tn.fromBufferAttribute(c,u),h)nr.fromBufferAttribute(t,u),Tn.add(nr);o=Math.max(o,s.distanceToSquared(Tn))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:s,normal:o,uv:a}=i;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Kt(new Float32Array(4*s.count),4));let l=this.getAttribute("tangent"),c=[],h=[];for(let U=0;U<s.count;U++)c[U]=new B,h[U]=new B;let u=new B,d=new B,f=new B,m=new Ce,p=new Ce,x=new Ce,M=new B,E=new B;function _(U,Y,I){u.fromBufferAttribute(s,U),d.fromBufferAttribute(s,Y),f.fromBufferAttribute(s,I),m.fromBufferAttribute(a,U),p.fromBufferAttribute(a,Y),x.fromBufferAttribute(a,I),d.sub(u),f.sub(u),p.sub(m),x.sub(m);let F=1/(p.x*x.y-x.x*p.y);if(!isFinite(F))return;M.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),E.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(F),c[U].add(M),c[Y].add(M),c[I].add(M),h[U].add(E),h[Y].add(E),h[I].add(E)}let y=this.groups;if(y.length===0)y=[{start:0,count:t.count}];for(let U=0,Y=y.length;U<Y;++U){let I=y[U],{start:F,count:V}=I;for(let k=F,de=F+V;k<de;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let A=new B,b=new B,w=new B,X=new B;function C(U){w.fromBufferAttribute(o,U),X.copy(w);let Y=c[U];A.copy(Y),A.sub(w.multiplyScalar(w.dot(Y))).normalize(),b.crossVectors(X,Y);let F=b.dot(h[U])<0?-1:1;l.setXYZW(U,A.x,A.y,A.z,F)}for(let U=0,Y=y.length;U<Y;++U){let I=y[U],{start:F,count:V}=I;for(let k=F,de=F+V;k<de;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Kt(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let m=0,p=s.count;m<p;m++)s.setXYZ(m,0,0,0);let o=new B,a=new B,l=new B,c=new B,h=new B,u=new B,d=new B,f=new B;if(t)for(let m=0,p=t.count;m<p;m+=3){let x=t.getX(m+0),M=t.getX(m+1),E=t.getX(m+2);o.fromBufferAttribute(i,x),a.fromBufferAttribute(i,M),l.fromBufferAttribute(i,E),d.subVectors(l,a),f.subVectors(o,a),d.cross(f),c.fromBufferAttribute(s,x),h.fromBufferAttribute(s,M),u.fromBufferAttribute(s,E),c.add(d),h.add(d),u.add(d),s.setXYZ(x,c.x,c.y,c.z),s.setXYZ(M,h.x,h.y,h.z),s.setXYZ(E,u.x,u.y,u.z)}else for(let m=0,p=i.count;m<p;m+=3)o.fromBufferAttribute(i,m+0),a.fromBufferAttribute(i,m+1),l.fromBufferAttribute(i,m+2),d.subVectors(l,a),f.subVectors(o,a),d.cross(f),s.setXYZ(m+0,d.x,d.y,d.z),s.setXYZ(m+1,d.x,d.y,d.z),s.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Tn.fromBufferAttribute(t,i),Tn.normalize(),t.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(c,h){let{array:u,itemSize:d,normalized:f}=c,m=new u.constructor(h.length*d),p=0,x=0;for(let M=0,E=h.length;M<E;M++){if(c.isInterleavedBufferAttribute)p=h[M]*c.data.stride+c.offset;else p=h[M]*d;for(let _=0;_<d;_++)m[x++]=u[p++]}return new Kt(m,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Xt,s=this.index.array,o=this.attributes;for(let c in o){let h=o[c],u=t(h,s);i.setAttribute(c,u)}let a=this.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++){let m=u[d],p=t(m,s);h.push(p)}i.morphAttributes[c]=h}i.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,h=l.length;c<h;c++){let u=l[c];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let h=this.parameters;for(let u in h)if(h[u]!==void 0)t[u]=h[u];return t}t.data={attributes:{}};let i=this.index;if(i!==null)t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)};let s=this.attributes;for(let h in s){let u=s[h];t.data.attributes[h]=u.toJSON(t.data)}let o={},a=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let f=0,m=u.length;f<m;f++){let p=u[f];d.push(p.toJSON(t.data))}if(d.length>0)o[h]=d,a=!0}if(a)t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;if(l.length>0)t.data.groups=JSON.parse(JSON.stringify(l));let c=this.boundingSphere;if(c!==null)t.data.boundingSphere={center:c.center.toArray(),radius:c.radius};return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let s=t.index;if(s!==null)this.setIndex(s.clone(i));let o=t.attributes;for(let u in o){let d=o[u];this.setAttribute(u,d.clone(i))}let a=t.morphAttributes;for(let u in a){let d=[],f=a[u];for(let m=0,p=f.length;m<p;m++)d.push(f[m].clone(i));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,d=l.length;u<d;u++){let f=l[u];this.addGroup(f.start,f.count,f.materialIndex)}let c=t.boundingBox;if(c!==null)this.boundingBox=c.clone();let h=t.boundingSphere;if(h!==null)this.boundingSphere=h.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var lu=new Tt,Ms=new mo,aa=new oi,cu=new B,la=new B,ca=new B,ha=new B,Ql=new B,ua=new B,hu=new B,da=new B;class ne extends Wt{constructor(t=new Xt,i=new vn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){if(super.copy(t,i),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,i){let s=this.geometry,o=s.attributes.position,a=s.morphAttributes.position,l=s.morphTargetsRelative;i.fromBufferAttribute(o,t);let c=this.morphTargetInfluences;if(a&&c){ua.set(0,0,0);for(let h=0,u=a.length;h<u;h++){let d=c[h],f=a[h];if(d===0)continue;if(Ql.fromBufferAttribute(f,t),l)ua.addScaledVector(Ql,d);else ua.addScaledVector(Ql.sub(i),d)}i.add(ua)}return i}raycast(t,i){let s=this.geometry,o=this.material,a=this.matrixWorld;if(o===void 0)return;if(s.boundingSphere===null)s.computeBoundingSphere();if(aa.copy(s.boundingSphere),aa.applyMatrix4(a),Ms.copy(t.ray).recast(t.near),aa.containsPoint(Ms.origin)===!1){if(Ms.intersectSphere(aa,cu)===null)return;if(Ms.origin.distanceToSquared(cu)>(t.far-t.near)**2)return}if(lu.copy(a).invert(),Ms.copy(t.ray).applyMatrix4(lu),s.boundingBox!==null){if(Ms.intersectsBox(s.boundingBox)===!1)return}this._computeIntersections(t,i,Ms)}_computeIntersections(t,i,s){let o,a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,{groups:m,drawRange:p}=a;if(c!==null)if(Array.isArray(l))for(let x=0,M=m.length;x<M;x++){let E=m[x],_=l[E.materialIndex],y=Math.max(E.start,p.start),A=Math.min(c.count,Math.min(E.start+E.count,p.start+p.count));for(let b=y,w=A;b<w;b+=3){let X=c.getX(b),C=c.getX(b+1),U=c.getX(b+2);if(o=fa(this,_,t,s,u,d,f,X,C,U),o)o.faceIndex=Math.floor(b/3),o.face.materialIndex=E.materialIndex,i.push(o)}}else{let x=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let E=x,_=M;E<_;E+=3){let y=c.getX(E),A=c.getX(E+1),b=c.getX(E+2);if(o=fa(this,l,t,s,u,d,f,y,A,b),o)o.faceIndex=Math.floor(E/3),i.push(o)}}else if(h!==void 0)if(Array.isArray(l))for(let x=0,M=m.length;x<M;x++){let E=m[x],_=l[E.materialIndex],y=Math.max(E.start,p.start),A=Math.min(h.count,Math.min(E.start+E.count,p.start+p.count));for(let b=y,w=A;b<w;b+=3){let X=b,C=b+1,U=b+2;if(o=fa(this,_,t,s,u,d,f,X,C,U),o)o.faceIndex=Math.floor(b/3),o.face.materialIndex=E.materialIndex,i.push(o)}}else{let x=Math.max(0,p.start),M=Math.min(h.count,p.start+p.count);for(let E=x,_=M;E<_;E+=3){let y=E,A=E+1,b=E+2;if(o=fa(this,l,t,s,u,d,f,y,A,b),o)o.faceIndex=Math.floor(E/3),i.push(o)}}}}function $p(t,i,s,o,a,l,c,h){let u;if(i.side===1)u=o.intersectTriangle(c,l,a,!0,h);else u=o.intersectTriangle(a,l,c,i.side===0,h);if(u===null)return null;da.copy(h),da.applyMatrix4(t.matrixWorld);let d=s.ray.origin.distanceTo(da);if(d<s.near||d>s.far)return null;return{distance:d,point:da.clone(),object:t}}function fa(t,i,s,o,a,l,c,h,u,d){t.getVertexPosition(h,la),t.getVertexPosition(u,ca),t.getVertexPosition(d,ha);let f=$p(t,i,s,o,la,ca,ha,hu);if(f){let m=new B;if(ii.getBarycoord(hu,la,ca,ha,m),a)f.uv=ii.getInterpolatedAttribute(a,h,u,d,m,new Ce);if(l)f.uv1=ii.getInterpolatedAttribute(l,h,u,d,m,new Ce);if(c){if(f.normal=ii.getInterpolatedAttribute(c,h,u,d,m,new B),f.normal.dot(o.direction)>0)f.normal.multiplyScalar(-1)}let p={a:h,b:u,c:d,normal:new B,materialIndex:0};ii.getNormal(la,ca,ha,p.normal),f.face=p,f.barycoord=m}return f}class Be extends Xt{constructor(t=1,i=1,s=1,o=1,a=1,l=1){super();this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:o,heightSegments:a,depthSegments:l};let c=this;o=Math.floor(o),a=Math.floor(a),l=Math.floor(l);let h=[],u=[],d=[],f=[],m=0,p=0;x("z","y","x",-1,-1,s,i,t,l,a,0),x("z","y","x",1,-1,s,i,-t,l,a,1),x("x","z","y",1,1,t,s,i,o,l,2),x("x","z","y",1,-1,t,s,-i,o,l,3),x("x","y","z",1,-1,t,i,s,o,a,4),x("x","y","z",-1,-1,t,i,-s,o,a,5),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function x(M,E,_,y,A,b,w,X,C,U,Y){let I=b/C,F=w/U,V=b/2,k=w/2,de=X/2,P=C+1,ue=U+1,K=0,_e=0,le=new B;for(let Ve=0;Ve<ue;Ve++){let We=Ve*F-k;for(let nt=0;nt<P;nt++){let yt=nt*I-V;le[M]=yt*y,le[E]=We*A,le[_]=de,u.push(le.x,le.y,le.z),le[M]=0,le[E]=0,le[_]=X>0?1:-1,d.push(le.x,le.y,le.z),f.push(nt/C),f.push(1-Ve/U),K+=1}}for(let Ve=0;Ve<U;Ve++)for(let We=0;We<C;We++){let nt=m+We+P*Ve,yt=m+We+P*(Ve+1),Me=m+(We+1)+P*(Ve+1),Te=m+(We+1)+P*Ve;h.push(nt,yt,Te),h.push(yt,Me,Te),_e+=6}c.addGroup(p,_e,Y),p+=_e,m+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function mr(t){let i={};for(let s in t){i[s]={};for(let o in t[s]){let a=t[s][o];if(a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion))if(a.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),i[s][o]=null;else i[s][o]=a.clone();else if(Array.isArray(a))i[s][o]=a.slice();else i[s][o]=a}}return i}function On(t){let i={};for(let s=0;s<t.length;s++){let o=mr(t[s]);for(let a in o)i[a]=o[a]}return i}function Jp(t){let i=[];for(let s=0;s<t.length;s++)i.push(t[s].clone());return i}function Sd(t){let i=t.getRenderTarget();if(i===null)return t.outputColorSpace;if(i.isXRRenderTarget===!0)return i.texture.colorSpace;return Ht.workingColorSpace}var jp={clone:mr,merge:On},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends jn{static get type(){return"ShaderMaterial"}constructor(t){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let o in this.uniforms){let l=this.uniforms[o].value;if(l&&l.isTexture)i.uniforms[o]={type:"t",value:l.toJSON(t).uuid};else if(l&&l.isColor)i.uniforms[o]={type:"c",value:l.getHex()};else if(l&&l.isVector2)i.uniforms[o]={type:"v2",value:l.toArray()};else if(l&&l.isVector3)i.uniforms[o]={type:"v3",value:l.toArray()};else if(l&&l.isVector4)i.uniforms[o]={type:"v4",value:l.toArray()};else if(l&&l.isMatrix3)i.uniforms[o]={type:"m3",value:l.toArray()};else if(l&&l.isMatrix4)i.uniforms[o]={type:"m4",value:l.toArray()};else i.uniforms[o]={value:l}}if(Object.keys(this.defines).length>0)i.defines=this.defines;i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let s={};for(let o in this.extensions)if(this.extensions[o]===!0)s[o]=!0;if(Object.keys(s).length>0)i.extensions=s;return i}}class Cc extends Wt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=2000}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ns=new B,uu=new Ce,du=new Ce;class _n extends Cc{constructor(t=50,i=1,s=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=0.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(no*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(no*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ns.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,i){return this.getViewBounds(t,uu,du),i.subVectors(du,uu)}setViewOffset(t,i,s,o,a,l){if(this.aspect=t/i,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(no*0.5*this.fov)/this.zoom,s=2*i,o=this.aspect*s,a=-0.5*o,l=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:h,fullHeight:u}=l;a+=l.offsetX*o/h,i-=l.offsetY*s/u,o*=l.width/h,s*=l.height/u}let c=this.filmOffset;if(c!==0)a+=t*c/this.getFilmWidth();this.projectionMatrix.makePerspective(a,a+o,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null)i.object.view=Object.assign({},this.view);return i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}var ir=-90,sr=1;class wd extends Wt{constructor(t,i,s){super();this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new _n(ir,sr,t,i);o.layers=this.layers,this.add(o);let a=new _n(ir,sr,t,i);a.layers=this.layers,this.add(a);let l=new _n(ir,sr,t,i);l.layers=this.layers,this.add(l);let c=new _n(ir,sr,t,i);c.layers=this.layers,this.add(c);let h=new _n(ir,sr,t,i);h.layers=this.layers,this.add(h);let u=new _n(ir,sr,t,i);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[s,o,a,l,c,h]=i;for(let u of i)this.remove(u);if(t===2000)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===2001)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of i)this.add(u),u.updateMatrixWorld()}update(t,i){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[a,l,c,h,u,d]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(i,a),t.setRenderTarget(s,1,o),t.render(i,l),t.setRenderTarget(s,2,o),t.render(i,c),t.setRenderTarget(s,3,o),t.render(i,h),t.setRenderTarget(s,4,o),t.render(i,u),s.texture.generateMipmaps=M,t.setRenderTarget(s,5,o),t.render(i,d),t.setRenderTarget(f,m,p),t.xr.enabled=x,s.texture.needsPMREMUpdate=!0}}class Pc extends fn{constructor(t,i,s,o,a,l,c,h,u,d){t=t!==void 0?t:[],i=i!==void 0?i:301;super(t,i,s,o,a,l,c,h,u,d);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Td extends rs{constructor(t=1,i={}){super(t,t,i);this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Pc(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:1006}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Be(5,5,5),a=new gi({name:"CubemapFromEquirect",uniforms:mr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=i;let l=new ne(o,a),c=i.minFilter;if(i.minFilter===1008)i.minFilter=1006;return new wd(1,10,this).update(t,l),i.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,i,s,o){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(i,s,o);t.setRenderTarget(a)}}var ec=new B,t0=new B,n0=new It;class is{constructor(t=new B(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,o){return this.normal.set(t,i,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){let o=ec.subVectors(s,i).cross(t0.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){let s=t.delta(ec),o=this.normal.dot(s);if(o===0){if(this.distanceToPoint(t.start)===0)return i.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/o;if(a<0||a>1)return null;return i.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let s=i||n0.getNormalMatrix(t),o=this.coplanarPoint(ec).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var vs=new oi,pa=new B;class ka{constructor(t=new is,i=new is,s=new is,o=new is,a=new is,l=new is){this.planes=[t,i,s,o,a,l]}set(t,i,s,o,a,l){let c=this.planes;return c[0].copy(t),c[1].copy(i),c[2].copy(s),c[3].copy(o),c[4].copy(a),c[5].copy(l),this}copy(t){let i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=2000){let s=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],f=o[6],m=o[7],p=o[8],x=o[9],M=o[10],E=o[11],_=o[12],y=o[13],A=o[14],b=o[15];if(s[0].setComponents(h-a,m-u,E-p,b-_).normalize(),s[1].setComponents(h+a,m+u,E+p,b+_).normalize(),s[2].setComponents(h+l,m+d,E+x,b+y).normalize(),s[3].setComponents(h-l,m-d,E-x,b-y).normalize(),s[4].setComponents(h-c,m-f,E-M,b-A).normalize(),i===2000)s[5].setComponents(h+c,m+f,E+M,b+A).normalize();else if(i===2001)s[5].setComponents(c,f,M,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let i=t.geometry;if(i.boundingSphere===null)i.computeBoundingSphere();vs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=0.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let i=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(i[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let i=this.planes;for(let s=0;s<6;s++){let o=i[s];if(pa.x=o.normal.x>0?t.max.x:t.min.x,pa.y=o.normal.y>0?t.max.y:t.min.y,pa.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ad(){let t=null,i=!1,s=null,o=null;function a(l,c){s(l,c),o=t.requestAnimationFrame(a)}return{start:function(){if(i===!0)return;if(s===null)return;o=t.requestAnimationFrame(a),i=!0},stop:function(){t.cancelAnimationFrame(o),i=!1},setAnimationLoop:function(l){s=l},setContext:function(l){t=l}}}function i0(t){let i=new WeakMap;function s(h,u){let{array:d,usage:f}=h,m=d.byteLength,p=t.createBuffer();t.bindBuffer(u,p),t.bufferData(u,d,f),h.onUploadCallback();let x;if(d instanceof Float32Array)x=t.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)x=t.HALF_FLOAT;else x=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=t.SHORT;else if(d instanceof Uint32Array)x=t.UNSIGNED_INT;else if(d instanceof Int32Array)x=t.INT;else if(d instanceof Int8Array)x=t.BYTE;else if(d instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function o(h,u,d){let{array:f,updateRanges:m}=u;if(t.bindBuffer(d,h),m.length===0)t.bufferSubData(d,0,f);else{m.sort((x,M)=>x.start-M.start);let p=0;for(let x=1;x<m.length;x++){let M=m[p],E=m[x];if(E.start<=M.start+M.count+1)M.count=Math.max(M.count,E.start+E.count-M.start);else++p,m[p]=E}m.length=p+1;for(let x=0,M=m.length;x<M;x++){let E=m[x];t.bufferSubData(d,E.start*f.BYTES_PER_ELEMENT,f,E.start,E.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(h){if(h.isInterleavedBufferAttribute)h=h.data;return i.get(h)}function l(h){if(h.isInterleavedBufferAttribute)h=h.data;let u=i.get(h);if(u)t.deleteBuffer(u.buffer),i.delete(h)}function c(h,u){if(h.isInterleavedBufferAttribute)h=h.data;if(h.isGLBufferAttribute){let f=i.get(h);if(!f||f.version<h.version)i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=i.get(h);if(d===void 0)i.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,h,u),d.version=h.version}}return{get:a,remove:l,update:c}}class pn extends Xt{constructor(t=1,i=1,s=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:o};let a=t/2,l=i/2,c=Math.floor(s),h=Math.floor(o),u=c+1,d=h+1,f=t/c,m=i/h,p=[],x=[],M=[],E=[];for(let _=0;_<d;_++){let y=_*m-l;for(let A=0;A<u;A++){let b=A*f-a;x.push(b,-y,0),M.push(0,0,1),E.push(A/c),E.push(1-_/h)}}for(let _=0;_<h;_++)for(let y=0;y<c;y++){let A=y+u*_,b=y+u*(_+1),w=y+1+u*(_+1),X=y+1+u*_;p.push(A,b,X),p.push(b,w,X)}this.setIndex(p),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(M,3)),this.setAttribute("uv",new Dt(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.width,t.height,t.widthSegments,t.heightSegments)}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,R0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`;var sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:o0,alphamap_pars_fragment:a0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:d0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:b0,color_fragment:E0,color_pars_fragment:S0,color_pars_vertex:w0,color_vertex:T0,common:A0,cube_uv_reflection_fragment:R0,defaultnormal_vertex:C0,displacementmap_pars_vertex:P0,displacementmap_vertex:I0,emissivemap_fragment:L0,emissivemap_pars_fragment:F0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:O0,envmap_common_pars_fragment:U0,envmap_pars_fragment:H0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:$0,envmap_vertex:k0,fog_vertex:z0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:V0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:Y0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Z0,lights_pars_begin:K0,lights_toon_fragment:J0,lights_toon_pars_fragment:j0,lights_phong_fragment:Q0,lights_phong_pars_fragment:em,lights_physical_fragment:tm,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:dm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:ym,morphnormal_vertex:_m,morphtarget_pars_vertex:xm,morphtarget_vertex:Mm,normal_fragment_begin:vm,normal_fragment_maps:bm,normal_pars_fragment:Em,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Pm,opaque_fragment:Im,packing:Lm,premultiplied_alpha_fragment:Fm,project_vertex:Dm,dithering_fragment:Nm,dithering_pars_fragment:Om,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:km,shadowmap_vertex:zm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Vm,skinning_vertex:Xm,skinnormal_vertex:Ym,specularmap_fragment:qm,specularmap_pars_fragment:Zm,tonemapping_fragment:Km,tonemapping_pars_fragment:$m,transmission_fragment:Jm,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:ig,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:og,cube_vert:ag,cube_frag:lg,depth_vert:cg,depth_frag:hg,distanceRGBA_vert:ug,distanceRGBA_frag:dg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:yg,meshbasic_frag:_g,meshlambert_vert:xg,meshlambert_frag:Mg,meshmatcap_vert:vg,meshmatcap_frag:bg,meshnormal_vert:Eg,meshnormal_frag:Sg,meshphong_vert:wg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Pg,points_vert:Ig,points_frag:Lg,shadow_vert:Fg,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Og},qe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ce(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},wi={basic:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Le(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:On([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:On([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Le(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:On([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:On([qe.points,qe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:On([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:On([qe.common,qe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:On([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:On([qe.sprite,qe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:On([qe.common,qe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:On([qe.lights,qe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};wi.physical={uniforms:On([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var ma={r:0,b:0,g:0},bs=new ri,Ug=new Tt;function Hg(t,i,s,o,a,l,c){let h=new Le(0),u=l===!0?0:1,d,f,m=null,p=0,x=null;function M(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture)b=(A.backgroundBlurriness>0?s:i).get(b);return b}function E(A){let b=!1,w=M(A);if(w===null)y(h,u);else if(w&&w.isColor)y(w,1),b=!0;let X=t.xr.getEnvironmentBlendMode();if(X==="additive")o.buffers.color.setClear(0,0,0,1,c);else if(X==="alpha-blend")o.buffers.color.setClear(0,0,0,0,c);if(t.autoClear||b)o.buffers.depth.setTest(!0),o.buffers.depth.setMask(!0),o.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function _(A,b){let w=M(b);if(w&&(w.isCubeTexture||w.mapping===306)){if(f===void 0)f=new ne(new Be(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:mr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(X,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f);if(bs.copy(b.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1)bs.y*=-1,bs.z*=-1;if(f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(bs)),f.material.toneMapped=Ht.getTransfer(w.colorSpace)!=="srgb",m!==w||p!==w.version||x!==t.toneMapping)f.material.needsUpdate=!0,m=w,p=w.version,x=t.toneMapping;f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)}else if(w&&w.isTexture){if(d===void 0)d=new ne(new pn(2,2),new gi({name:"BackgroundMaterial",uniforms:mr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d);if(d.material.uniforms.t2D.value=w,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=Ht.getTransfer(w.colorSpace)!=="srgb",w.matrixAutoUpdate===!0)w.updateMatrix();if(d.material.uniforms.uvTransform.value.copy(w.matrix),m!==w||p!==w.version||x!==t.toneMapping)d.material.needsUpdate=!0,m=w,p=w.version,x=t.toneMapping;d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)}}function y(A,b){A.getRGB(ma,Sd(t)),o.buffers.color.setClear(ma.r,ma.g,ma.b,b,c)}return{getClearColor:function(){return h},setClearColor:function(A,b=1){h.set(A),u=b,y(h,u)},getClearAlpha:function(){return u},setClearAlpha:function(A){u=A,y(h,u)},render:E,addToRenderList:_}}function Bg(t,i){let s=t.getParameter(t.MAX_VERTEX_ATTRIBS),o={},a=p(null),l=a,c=!1;function h(F,V,k,de,P){let ue=!1,K=m(de,k,V);if(l!==K)l=K,d(l.object);if(ue=x(F,de,k,P),ue)M(F,de,k,P);if(P!==null)i.update(P,t.ELEMENT_ARRAY_BUFFER);if(ue||c){if(c=!1,w(F,V,k,de),P!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i.get(P).buffer)}}function u(){return t.createVertexArray()}function d(F){return t.bindVertexArray(F)}function f(F){return t.deleteVertexArray(F)}function m(F,V,k){let de=k.wireframe===!0,P=o[F.id];if(P===void 0)P={},o[F.id]=P;let ue=P[V.id];if(ue===void 0)ue={},P[V.id]=ue;let K=ue[de];if(K===void 0)K=p(u()),ue[de]=K;return K}function p(F){let V=[],k=[],de=[];for(let P=0;P<s;P++)V[P]=0,k[P]=0,de[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:k,attributeDivisors:de,object:F,attributes:{},index:null}}function x(F,V,k,de){let P=l.attributes,ue=V.attributes,K=0,_e=k.getAttributes();for(let le in _e)if(_e[le].location>=0){let We=P[le],nt=ue[le];if(nt===void 0){if(le==="instanceMatrix"&&F.instanceMatrix)nt=F.instanceMatrix;if(le==="instanceColor"&&F.instanceColor)nt=F.instanceColor}if(We===void 0)return!0;if(We.attribute!==nt)return!0;if(nt&&We.data!==nt.data)return!0;K++}if(l.attributesNum!==K)return!0;if(l.index!==de)return!0;return!1}function M(F,V,k,de){let P={},ue=V.attributes,K=0,_e=k.getAttributes();for(let le in _e)if(_e[le].location>=0){let We=ue[le];if(We===void 0){if(le==="instanceMatrix"&&F.instanceMatrix)We=F.instanceMatrix;if(le==="instanceColor"&&F.instanceColor)We=F.instanceColor}let nt={};if(nt.attribute=We,We&&We.data)nt.data=We.data;P[le]=nt,K++}l.attributes=P,l.attributesNum=K,l.index=de}function E(){let F=l.newAttributes;for(let V=0,k=F.length;V<k;V++)F[V]=0}function _(F){y(F,0)}function y(F,V){let k=l.newAttributes,de=l.enabledAttributes,P=l.attributeDivisors;if(k[F]=1,de[F]===0)t.enableVertexAttribArray(F),de[F]=1;if(P[F]!==V)t.vertexAttribDivisor(F,V),P[F]=V}function A(){let F=l.newAttributes,V=l.enabledAttributes;for(let k=0,de=V.length;k<de;k++)if(V[k]!==F[k])t.disableVertexAttribArray(k),V[k]=0}function b(F,V,k,de,P,ue,K){if(K===!0)t.vertexAttribIPointer(F,V,k,P,ue);else t.vertexAttribPointer(F,V,k,de,P,ue)}function w(F,V,k,de){E();let P=de.attributes,ue=k.getAttributes(),K=V.defaultAttributeValues;for(let _e in ue){let le=ue[_e];if(le.location>=0){let Ve=P[_e];if(Ve===void 0){if(_e==="instanceMatrix"&&F.instanceMatrix)Ve=F.instanceMatrix;if(_e==="instanceColor"&&F.instanceColor)Ve=F.instanceColor}if(Ve!==void 0){let We=Ve.normalized,nt=Ve.itemSize,yt=i.get(Ve);if(yt===void 0)continue;let{buffer:Me,type:Te,bytesPerElement:ze}=yt,et=Te===t.INT||Te===t.UNSIGNED_INT||Ve.gpuType===1013;if(Ve.isInterleavedBufferAttribute){let Ue=Ve.data,ft=Ue.stride,it=Ve.offset;if(Ue.isInstancedInterleavedBuffer){for(let tt=0;tt<le.locationSize;tt++)y(le.location+tt,Ue.meshPerAttribute);if(F.isInstancedMesh!==!0&&de._maxInstanceCount===void 0)de._maxInstanceCount=Ue.meshPerAttribute*Ue.count}else for(let tt=0;tt<le.locationSize;tt++)_(le.location+tt);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let tt=0;tt<le.locationSize;tt++)b(le.location+tt,nt/le.locationSize,Te,We,ft*ze,(it+nt/le.locationSize*tt)*ze,et)}else{if(Ve.isInstancedBufferAttribute){for(let Ue=0;Ue<le.locationSize;Ue++)y(le.location+Ue,Ve.meshPerAttribute);if(F.isInstancedMesh!==!0&&de._maxInstanceCount===void 0)de._maxInstanceCount=Ve.meshPerAttribute*Ve.count}else for(let Ue=0;Ue<le.locationSize;Ue++)_(le.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let Ue=0;Ue<le.locationSize;Ue++)b(le.location+Ue,nt/le.locationSize,Te,We,nt*ze,nt/le.locationSize*Ue*ze,et)}}else if(K!==void 0){let We=K[_e];if(We!==void 0)switch(We.length){case 2:t.vertexAttrib2fv(le.location,We);break;case 3:t.vertexAttrib3fv(le.location,We);break;case 4:t.vertexAttrib4fv(le.location,We);break;default:t.vertexAttrib1fv(le.location,We)}}}}A()}function X(){Y();for(let F in o){let V=o[F];for(let k in V){let de=V[k];for(let P in de)f(de[P].object),delete de[P];delete V[k]}delete o[F]}}function C(F){if(o[F.id]===void 0)return;let V=o[F.id];for(let k in V){let de=V[k];for(let P in de)f(de[P].object),delete de[P];delete V[k]}delete o[F.id]}function U(F){for(let V in o){let k=o[V];if(k[F.id]===void 0)continue;let de=k[F.id];for(let P in de)f(de[P].object),delete de[P];delete k[F.id]}}function Y(){if(I(),c=!0,l===a)return;l=a,d(l.object)}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:I,dispose:X,releaseStatesOfGeometry:C,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:_,disableUnusedAttributes:A}}function kg(t,i,s){let o;function a(d){o=d}function l(d,f){t.drawArrays(o,d,f),s.update(f,o,1)}function c(d,f,m){if(m===0)return;t.drawArraysInstanced(o,d,f,m),s.update(f,o,m)}function h(d,f,m){if(m===0)return;i.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,d,0,f,0,m);let x=0;for(let M=0;M<m;M++)x+=f[M];s.update(x,o,1)}function u(d,f,m,p){if(m===0)return;let x=i.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<d.length;M++)c(d[M],f[M],p[M]);else{x.multiDrawArraysInstancedWEBGL(o,d,0,f,0,p,0,m);let M=0;for(let E=0;E<m;E++)M+=f[E]*p[E];s.update(M,o,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zg(t,i,s,o){let a;function l(){if(a!==void 0)return a;if(i.has("EXT_texture_filter_anisotropic")===!0){let U=i.get("EXT_texture_filter_anisotropic");a=t.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(U){if(U!==1023&&o.convert(U)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function h(U){let Y=U===1016&&(i.has("EXT_color_buffer_half_float")||i.has("EXT_color_buffer_float"));if(U!==1009&&o.convert(U)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==1015&&!Y)return!1;return!0}function u(U){if(U==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";U="mediump"}if(U==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let d=s.precision!==void 0?s.precision:"highp",f=u(d);if(f!==d)console.warn("THREE.WebGLRenderer:",d,"not supported, using",f,"instead."),d=f;let m=s.logarithmicDepthBuffer===!0,p=s.reverseDepthBuffer===!0&&i.has("EXT_clip_control"),x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),A=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),X=M>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:x,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:X,maxSamples:C}}function Gg(t){let i=this,s=null,o=0,a=!1,l=!1,c=new is,h=new It,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let x=m.length!==0||p||o!==0||a;return a=p,o=m.length,x},this.beginShadows=function(){l=!0,f(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,p){s=f(m,p,0)},this.setState=function(m,p,x){let{clippingPlanes:M,clipIntersection:E,clipShadows:_}=m,y=t.get(m);if(!a||M===null||M.length===0||l&&!_)if(l)f(null);else d();else{let A=l?0:o,b=A*4,w=y.clippingState||null;u.value=w,w=f(M,p,b,x);for(let X=0;X!==b;++X)w[X]=s[X];y.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function d(){if(u.value!==s)u.value=s,u.needsUpdate=o>0;i.numPlanes=o,i.numIntersection=0}function f(m,p,x,M){let E=m!==null?m.length:0,_=null;if(E!==0){if(_=u.value,M!==!0||_===null){let y=x+E*4,A=p.matrixWorldInverse;if(h.getNormalMatrix(A),_===null||_.length<y)_=new Float32Array(y);for(let b=0,w=x;b!==E;++b,w+=4)c.copy(m[b]).applyMatrix4(A,h),c.normal.toArray(_,w),_[w+3]=c.constant}u.value=_,u.needsUpdate=!0}return i.numPlanes=E,i.numIntersection=0,_}}function Wg(t){let i=new WeakMap;function s(c,h){if(h===303)c.mapping=301;else if(h===304)c.mapping=302;return c}function o(c){if(c&&c.isTexture){let h=c.mapping;if(h===303||h===304)if(i.has(c)){let u=i.get(c).texture;return s(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let d=new Td(u.height);return d.fromEquirectangularTexture(t,c),i.set(c,d),c.addEventListener("dispose",a),s(d.texture,c.mapping)}else return null}}return c}function a(c){let h=c.target;h.removeEventListener("dispose",a);let u=i.get(h);if(u!==void 0)i.delete(h),u.dispose()}function l(){i=new WeakMap}return{get:o,dispose:l}}class go extends Cc{constructor(t=-1,i=1,s=1,o=-1,a=0.1,l=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=o,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,o,a,l){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,l=s+t,c=o+i,h=o-i;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,l=a+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);if(i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null)i.object.view=Object.assign({},this.view);return i}}var ur=4,fu=[0.125,0.215,0.35,0.446,0.526,0.582],ws=20,tc=new go,pu=new Le,nc=null,ic=0,sc=0,rc=!1,Ss=(1+Math.sqrt(5))/2,rr=1/Ss,mu=[new B(-Ss,rr,0),new B(Ss,rr,0),new B(-rr,0,Ss),new B(rr,0,Ss),new B(0,Ss,-rr),new B(0,Ss,rr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class co{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=0.1,o=100){nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();if(a.depthBuffer=!0,this._sceneToCubeUV(t,s,o,a),i>0)this._blur(a,0,0,i);return this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,i){if(t.mapping===301||t.mapping===302)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},o=gu(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=gu(t,i,s);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vg(a)),this._blurMaterial=Xg(a,t,i)}return o}_compileMaterial(t){let i=new ne(this._lodPlanes[0],t);this._renderer.compile(i,tc)}_sceneToCubeUV(t,i,s,o){let c=new _n(90,1,i,s),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:f,toneMapping:m}=d;d.getClearColor(pu),d.toneMapping=0,d.autoClear=!1;let p=new vn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),x=new ne(new Be,p),M=!1,E=t.background;if(E){if(E.isColor)p.color.copy(E),t.background=null,M=!0}else p.color.copy(pu),M=!0;for(let _=0;_<6;_++){let y=_%3;if(y===0)c.up.set(0,h[_],0),c.lookAt(u[_],0,0);else if(y===1)c.up.set(0,0,h[_]),c.lookAt(0,u[_],0);else c.up.set(0,h[_],0),c.lookAt(0,0,u[_]);let A=this._cubeSize;if(ga(o,y*A,_>2?A:0,A,A),d.setRenderTarget(o),M)d.render(x,c);d.render(t,c)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=E}_textureToCubeUV(t,i){let s=this._renderer,o=t.mapping===301||t.mapping===302;if(o){if(this._cubemapMaterial===null)this._cubemapMaterial=_u();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=yu();let a=o?this._cubemapMaterial:this._equirectMaterial,l=new ne(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let h=this._cubeSize;ga(i,0,0,3*h,2*h),s.setRenderTarget(i),s.render(l,tc)}_applyPMREM(t){let i=this._renderer,s=i.autoClear;i.autoClear=!1;let o=this._lodPlanes.length;for(let a=1;a<o;a++){let l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=mu[(o-a-1)%mu.length];this._blur(t,a-1,a,l,c)}i.autoClear=s}_blur(t,i,s,o,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,i,s,o,"latitudinal",a),this._halfBlur(l,t,s,s,o,"longitudinal",a)}_halfBlur(t,i,s,o,a,l,c){let h=this._renderer,u=this._blurMaterial;if(l!=="latitudinal"&&l!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new ne(this._lodPlanes[o],u),m=u.uniforms,p=this._sizeLods[s]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*ws-1),M=a/x,E=isFinite(a)?1+Math.floor(d*M):ws;if(E>ws)console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${ws}`);let _=[],y=0;for(let C=0;C<ws;++C){let U=C/M,Y=Math.exp(-U*U/2);if(_.push(Y),C===0)y+=Y;else if(C<E)y+=2*Y}for(let C=0;C<_.length;C++)_[C]=_[C]/y;if(m.envMap.value=t.texture,m.samples.value=E,m.weights.value=_,m.latitudinal.value=l==="latitudinal",c)m.poleAxis.value=c;let{_lodMax:A}=this;m.dTheta.value=x,m.mipInt.value=A-s;let b=this._sizeLods[o],w=3*b*(o>A-ur?o-A+ur:0),X=4*(this._cubeSize-b);ga(i,w,X,3*b,2*b),h.setRenderTarget(i),h.render(f,tc)}}function Vg(t){let i=[],s=[],o=[],a=t,l=t-ur+1+fu.length;for(let c=0;c<l;c++){let h=Math.pow(2,a);s.push(h);let u=1/h;if(c>t-ur)u=fu[c-t+ur-1];else if(c===0)u=0;o.push(u);let d=1/(h-2),f=-d,m=1+d,p=[f,f,m,f,m,m,f,f,m,m,f,m],x=6,M=6,E=3,_=2,y=1,A=new Float32Array(E*M*x),b=new Float32Array(_*M*x),w=new Float32Array(y*M*x);for(let C=0;C<x;C++){let U=C%3*2/3-1,Y=C>2?0:-1,I=[U,Y,0,U+0.6666666666666666,Y,0,U+0.6666666666666666,Y+1,0,U,Y,0,U+0.6666666666666666,Y+1,0,U,Y+1,0];A.set(I,E*M*C),b.set(p,_*M*C);let F=[C,C,C,C,C,C];w.set(F,y*M*C)}let X=new Xt;if(X.setAttribute("position",new Kt(A,E)),X.setAttribute("uv",new Kt(b,_)),X.setAttribute("faceIndex",new Kt(w,y)),i.push(X),a>ur)a--}return{lodPlanes:i,sizeLods:s,sigmas:o}}function gu(t,i,s){let o=new rs(t,i,s);return o.texture.mapping=306,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function ga(t,i,s,o,a){t.viewport.set(i,s,o,a),t.scissor.set(i,s,o,a)}function Xg(t,i,s){let o=new Float32Array(ws),a=new B(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/s,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function yu(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function _u(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ic(){return`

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
	`}function Yg(t){let i=new WeakMap,s=null;function o(h){if(h&&h.isTexture){let u=h.mapping,d=u===303||u===304,f=u===301||u===302;if(d||f){let m=i.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p){if(s===null)s=new co(t);return m=d?s.fromEquirectangular(h,m):s.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),m.texture}else if(m!==void 0)return m.texture;else{let x=h.image;if(d&&x&&x.height>0||f&&x&&a(x)){if(s===null)s=new co(t);return m=d?s.fromEquirectangular(h):s.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),h.addEventListener("dispose",l),m.texture}else return null}}}return h}function a(h){let u=0,d=6;for(let f=0;f<d;f++)if(h[f]!==void 0)u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=i.get(u);if(d!==void 0)i.delete(u),d.dispose()}function c(){if(i=new WeakMap,s!==null)s.dispose(),s=null}return{get:o,dispose:c}}function qg(t){let i={};function s(o){if(i[o]!==void 0)return i[o];let a;switch(o){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(o)}return i[o]=a,a}return{has:function(o){return s(o)!==null},init:function(){s("EXT_color_buffer_float"),s("WEBGL_clip_cull_distance"),s("OES_texture_float_linear"),s("EXT_color_buffer_half_float"),s("WEBGL_multisampled_render_to_texture"),s("WEBGL_render_shared_exponent")},get:function(o){let a=s(o);if(a===null)eo("THREE.WebGLRenderer: "+o+" extension not supported.");return a}}}function Zg(t,i,s,o){let a={},l=new WeakMap;function c(m){let p=m.target;if(p.index!==null)i.remove(p.index);for(let M in p.attributes)i.remove(p.attributes[M]);for(let M in p.morphAttributes){let E=p.morphAttributes[M];for(let _=0,y=E.length;_<y;_++)i.remove(E[_])}p.removeEventListener("dispose",c),delete a[p.id];let x=l.get(p);if(x)i.remove(x),l.delete(p);if(o.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;s.memory.geometries--}function h(m,p){if(a[p.id]===!0)return p;return p.addEventListener("dispose",c),a[p.id]=!0,s.memory.geometries++,p}function u(m){let p=m.attributes;for(let M in p)i.update(p[M],t.ARRAY_BUFFER);let x=m.morphAttributes;for(let M in x){let E=x[M];for(let _=0,y=E.length;_<y;_++)i.update(E[_],t.ARRAY_BUFFER)}}function d(m){let p=[],x=m.index,M=m.attributes.position,E=0;if(x!==null){let A=x.array;E=x.version;for(let b=0,w=A.length;b<w;b+=3){let X=A[b+0],C=A[b+1],U=A[b+2];p.push(X,C,C,U,U,X)}}else if(M!==void 0){let A=M.array;E=M.version;for(let b=0,w=A.length/3-1;b<w;b+=3){let X=b+0,C=b+1,U=b+2;p.push(X,C,C,U,U,X)}}else return;let _=new((xd(p))?Rc:Ac)(p,1);_.version=E;let y=l.get(m);if(y)i.remove(y);l.set(m,_)}function f(m){let p=l.get(m);if(p){let x=m.index;if(x!==null){if(p.version<x.version)d(m)}}else d(m);return l.get(m)}return{get:h,update:u,getWireframeAttribute:f}}function Kg(t,i,s){let o;function a(p){o=p}let l,c;function h(p){l=p.type,c=p.bytesPerElement}function u(p,x){t.drawElements(o,x,l,p*c),s.update(x,o,1)}function d(p,x,M){if(M===0)return;t.drawElementsInstanced(o,x,l,p*c,M),s.update(x,o,M)}function f(p,x,M){if(M===0)return;i.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,x,0,l,p,0,M);let _=0;for(let y=0;y<M;y++)_+=x[y];s.update(_,o,1)}function m(p,x,M,E){if(M===0)return;let _=i.get("WEBGL_multi_draw");if(_===null)for(let y=0;y<p.length;y++)d(p[y]/c,x[y],E[y]);else{_.multiDrawElementsInstancedWEBGL(o,x,0,l,p,0,E,0,M);let y=0;for(let A=0;A<M;A++)y+=x[A]*E[A];s.update(y,o,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function $g(t){let i={geometries:0,textures:0},s={frame:0,calls:0,triangles:0,points:0,lines:0};function o(l,c,h){switch(s.calls++,c){case t.TRIANGLES:s.triangles+=h*(l/3);break;case t.LINES:s.lines+=h*(l/2);break;case t.LINE_STRIP:s.lines+=h*(l-1);break;case t.LINE_LOOP:s.lines+=h*l;break;case t.POINTS:s.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){s.calls=0,s.triangles=0,s.points=0,s.lines=0}return{memory:i,render:s,programs:null,autoReset:!0,reset:a,update:o}}function Jg(t,i,s){let o=new WeakMap,a=new Vt;function l(c,h,u){let d=c.morphTargetInfluences,f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,p=o.get(h);if(p===void 0||p.count!==m){let I=function(){U.dispose(),o.delete(h),h.removeEventListener("dispose",I)};if(p!==void 0)p.texture.dispose();let x=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],b=0;if(x===!0)b=1;if(M===!0)b=2;if(E===!0)b=3;let w=h.attributes.position.count*b,X=1;if(w>i.maxTextureSize)X=Math.ceil(w/i.maxTextureSize),w=i.maxTextureSize;let C=new Float32Array(w*X*4*m),U=new wc(C,w,X,m);U.type=1015,U.needsUpdate=!0;let Y=b*4;for(let F=0;F<m;F++){let V=_[F],k=y[F],de=A[F],P=w*X*4*F;for(let ue=0;ue<V.count;ue++){let K=ue*Y;if(x===!0)a.fromBufferAttribute(V,ue),C[P+K+0]=a.x,C[P+K+1]=a.y,C[P+K+2]=a.z,C[P+K+3]=0;if(M===!0)a.fromBufferAttribute(k,ue),C[P+K+4]=a.x,C[P+K+5]=a.y,C[P+K+6]=a.z,C[P+K+7]=0;if(E===!0)a.fromBufferAttribute(de,ue),C[P+K+8]=a.x,C[P+K+9]=a.y,C[P+K+10]=a.z,C[P+K+11]=de.itemSize===4?a.w:1}}p={count:m,texture:U,size:new Ce(w,X)},o.set(h,p),h.addEventListener("dispose",I)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",c.morphTexture,s);else{let x=0;for(let E=0;E<d.length;E++)x+=d[E];let M=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(t,"morphTargetBaseInfluence",M),u.getUniforms().setValue(t,"morphTargetInfluences",d)}u.getUniforms().setValue(t,"morphTargetsTexture",p.texture,s),u.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:l}}function jg(t,i,s,o){let a=new WeakMap;function l(u){let d=o.render.frame,f=u.geometry,m=i.get(u,f);if(a.get(m)!==d)i.update(m),a.set(m,d);if(u.isInstancedMesh){if(u.hasEventListener("dispose",h)===!1)u.addEventListener("dispose",h);if(a.get(u)!==d){if(s.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)s.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,d)}}if(u.isSkinnedMesh){let p=u.skeleton;if(a.get(p)!==d)p.update(),a.set(p,d)}return m}function c(){a=new WeakMap}function h(u){let d=u.target;if(d.removeEventListener("dispose",h),s.remove(d.instanceMatrix),d.instanceColor!==null)s.remove(d.instanceColor)}return{update:l,dispose:c}}class Lc extends fn{constructor(t,i,s,o,a,l,c,h,u,d=1026){if(d!==1026&&d!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(s===void 0&&d===1026)s=1014;if(s===void 0&&d===1027)s=1020;super(null,o,a,l,c,h,d,s,u);this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=c!==void 0?c:1003,this.minFilter=h!==void 0?h:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);if(this.compareFunction!==null)i.compareFunction=this.compareFunction;return i}}var Rd=new fn,xu=new Lc(1,1),Cd=new wc,Pd=new bd,Id=new Pc,Mu=[],vu=[],bu=new Float32Array(16),Eu=new Float32Array(9),Su=new Float32Array(4);function yr(t,i,s){let o=t[0];if(o<=0||o>0)return t;let a=i*s,l=Mu[a];if(l===void 0)l=new Float32Array(a),Mu[a]=l;if(i!==0){o.toArray(l,0);for(let c=1,h=0;c!==i;++c)h+=s,t[c].toArray(l,h)}return l}function xn(t,i){if(t.length!==i.length)return!1;for(let s=0,o=t.length;s<o;s++)if(t[s]!==i[s])return!1;return!0}function Mn(t,i){for(let s=0,o=i.length;s<o;s++)t[s]=i[s]}function za(t,i){let s=vu[i];if(s===void 0)s=new Int32Array(i),vu[i]=s;for(let o=0;o!==i;++o)s[o]=t.allocateTextureUnit();return s}function Qg(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1f(this.addr,i),s[0]=i}function ey(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2f(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(xn(s,i))return;t.uniform2fv(this.addr,i),Mn(s,i)}}function ty(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3f(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else if(i.r!==void 0){if(s[0]!==i.r||s[1]!==i.g||s[2]!==i.b)t.uniform3f(this.addr,i.r,i.g,i.b),s[0]=i.r,s[1]=i.g,s[2]=i.b}else{if(xn(s,i))return;t.uniform3fv(this.addr,i),Mn(s,i)}}function ny(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4f(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(xn(s,i))return;t.uniform4fv(this.addr,i),Mn(s,i)}}function iy(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(xn(s,i))return;t.uniformMatrix2fv(this.addr,!1,i),Mn(s,i)}else{if(xn(s,o))return;Su.set(o),t.uniformMatrix2fv(this.addr,!1,Su),Mn(s,o)}}function sy(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(xn(s,i))return;t.uniformMatrix3fv(this.addr,!1,i),Mn(s,i)}else{if(xn(s,o))return;Eu.set(o),t.uniformMatrix3fv(this.addr,!1,Eu),Mn(s,o)}}function ry(t,i){let s=this.cache,o=i.elements;if(o===void 0){if(xn(s,i))return;t.uniformMatrix4fv(this.addr,!1,i),Mn(s,i)}else{if(xn(s,o))return;bu.set(o),t.uniformMatrix4fv(this.addr,!1,bu),Mn(s,o)}}function oy(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1i(this.addr,i),s[0]=i}function ay(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2i(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(xn(s,i))return;t.uniform2iv(this.addr,i),Mn(s,i)}}function ly(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3i(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(xn(s,i))return;t.uniform3iv(this.addr,i),Mn(s,i)}}function cy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4i(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(xn(s,i))return;t.uniform4iv(this.addr,i),Mn(s,i)}}function hy(t,i){let s=this.cache;if(s[0]===i)return;t.uniform1ui(this.addr,i),s[0]=i}function uy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y)t.uniform2ui(this.addr,i.x,i.y),s[0]=i.x,s[1]=i.y}else{if(xn(s,i))return;t.uniform2uiv(this.addr,i),Mn(s,i)}}function dy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z)t.uniform3ui(this.addr,i.x,i.y,i.z),s[0]=i.x,s[1]=i.y,s[2]=i.z}else{if(xn(s,i))return;t.uniform3uiv(this.addr,i),Mn(s,i)}}function fy(t,i){let s=this.cache;if(i.x!==void 0){if(s[0]!==i.x||s[1]!==i.y||s[2]!==i.z||s[3]!==i.w)t.uniform4ui(this.addr,i.x,i.y,i.z,i.w),s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=i.w}else{if(xn(s,i))return;t.uniform4uiv(this.addr,i),Mn(s,i)}}function py(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;let l;if(this.type===t.SAMPLER_2D_SHADOW)xu.compareFunction=515,l=xu;else l=Rd;s.setTexture2D(i||l,a)}function my(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture3D(i||Pd,a)}function gy(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTextureCube(i||Id,a)}function yy(t,i,s){let o=this.cache,a=s.allocateTextureUnit();if(o[0]!==a)t.uniform1i(this.addr,a),o[0]=a;s.setTexture2DArray(i||Cd,a)}function _y(t){switch(t){case 5126:return Qg;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return oy;case 35667:case 35671:return ay;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return dy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return yy}}function xy(t,i){t.uniform1fv(this.addr,i)}function My(t,i){let s=yr(i,this.size,2);t.uniform2fv(this.addr,s)}function vy(t,i){let s=yr(i,this.size,3);t.uniform3fv(this.addr,s)}function by(t,i){let s=yr(i,this.size,4);t.uniform4fv(this.addr,s)}function Ey(t,i){let s=yr(i,this.size,4);t.uniformMatrix2fv(this.addr,!1,s)}function Sy(t,i){let s=yr(i,this.size,9);t.uniformMatrix3fv(this.addr,!1,s)}function wy(t,i){let s=yr(i,this.size,16);t.uniformMatrix4fv(this.addr,!1,s)}function Ty(t,i){t.uniform1iv(this.addr,i)}function Ay(t,i){t.uniform2iv(this.addr,i)}function Ry(t,i){t.uniform3iv(this.addr,i)}function Cy(t,i){t.uniform4iv(this.addr,i)}function Py(t,i){t.uniform1uiv(this.addr,i)}function Iy(t,i){t.uniform2uiv(this.addr,i)}function Ly(t,i){t.uniform3uiv(this.addr,i)}function Fy(t,i){t.uniform4uiv(this.addr,i)}function Dy(t,i,s){let o=this.cache,a=i.length,l=za(s,a);if(!xn(o,l))t.uniform1iv(this.addr,l),Mn(o,l);for(let c=0;c!==a;++c)s.setTexture2D(i[c]||Rd,l[c])}function Ny(t,i,s){let o=this.cache,a=i.length,l=za(s,a);if(!xn(o,l))t.uniform1iv(this.addr,l),Mn(o,l);for(let c=0;c!==a;++c)s.setTexture3D(i[c]||Pd,l[c])}function Oy(t,i,s){let o=this.cache,a=i.length,l=za(s,a);if(!xn(o,l))t.uniform1iv(this.addr,l),Mn(o,l);for(let c=0;c!==a;++c)s.setTextureCube(i[c]||Id,l[c])}function Uy(t,i,s){let o=this.cache,a=i.length,l=za(s,a);if(!xn(o,l))t.uniform1iv(this.addr,l),Mn(o,l);for(let c=0;c!==a;++c)s.setTexture2DArray(i[c]||Cd,l[c])}function Hy(t){switch(t){case 5126:return xy;case 35664:return My;case 35665:return vy;case 35666:return by;case 35674:return Ey;case 35675:return Sy;case 35676:return wy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return Uy}}class Ld{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=_y(i.type)}}class Fd{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Hy(i.type)}}class Dd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){let o=this.seq;for(let a=0,l=o.length;a!==l;++a){let c=o[a];c.setValue(t,i[c.id],s)}}}var oc=/(\w+)(\])?(\[|\.)?/g;function wu(t,i){t.seq.push(i),t.map[i.id]=i}function By(t,i,s){let o=t.name,a=o.length;oc.lastIndex=0;while(!0){let l=oc.exec(o),c=oc.lastIndex,h=l[1],u=l[2]==="]",d=l[3];if(u)h=h|0;if(d===void 0||d==="["&&c+2===a){wu(s,d===void 0?new Ld(h,t,i):new Fd(h,t,i));break}else{let m=s.map[h];if(m===void 0)m=new Dd(h),wu(s,m);s=m}}}class so{constructor(t,i){this.seq=[],this.map={};let s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){let a=t.getActiveUniform(i,o),l=t.getUniformLocation(i,a.name);By(a,l,this)}}setValue(t,i,s,o){let a=this.map[i];if(a!==void 0)a.setValue(t,s,o)}setOptional(t,i,s){let o=i[s];if(o!==void 0)this.setValue(t,s,o)}static upload(t,i,s,o){for(let a=0,l=i.length;a!==l;++a){let c=i[a],h=s[c.id];if(h.needsUpdate!==!1)c.setValue(t,h.value,o)}}static seqWithValue(t,i){let s=[];for(let o=0,a=t.length;o!==a;++o){let l=t[o];if(l.id in i)s.push(l)}return s}}function Tu(t,i,s){let o=t.createShader(i);return t.shaderSource(o,s),t.compileShader(o),o}var ky=37297,zy=0;function Gy(t,i){let s=t.split(`
`),o=[],a=Math.max(i-6,0),l=Math.min(i+6,s.length);for(let c=a;c<l;c++){let h=c+1;o.push(`${h===i?">":" "} ${h}: ${s[c]}`)}return o.join(`
`)}var Au=new It;function Wy(t){Ht._getMatrix(Au,Ht.workingColorSpace,t);let i=`mat3( ${Au.elements.map((s)=>s.toFixed(4))} )`;switch(Ht.getTransfer(t)){case"linear":return[i,"LinearTransferOETF"];case"srgb":return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[i,"LinearTransferOETF"]}}function Ru(t,i,s){let o=t.getShaderParameter(i,t.COMPILE_STATUS),a=t.getShaderInfoLog(i).trim();if(o&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return s.toUpperCase()+`

`+a+`

`+Gy(t.getShaderSource(i),c)}else return a}function Vy(t,i){let s=Wy(i);return[`vec4 ${t}( vec4 value ) {`,`	return ${s[1]}( vec4( value.rgb * ${s[0]}, value.a ) );`,"}"].join(`
`)}function Xy(t,i){let s;switch(i){case 1:s="Linear";break;case 2:s="Reinhard";break;case 3:s="Cineon";break;case 4:s="ACESFilmic";break;case 6:s="AgX";break;case 7:s="Neutral";break;case 5:s="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),s="Linear"}return"vec3 "+t+"( vec3 color ) { return "+s+"ToneMapping( color ); }"}var ya=new B;function Yy(){Ht.getLuminanceCoefficients(ya);let t=ya.x.toFixed(4),i=ya.y.toFixed(4),s=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${i}, ${s} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function qy(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function Zy(t){let i=[];for(let s in t){let o=t[s];if(o===!1)continue;i.push("#define "+s+" "+o)}return i.join(`
`)}function Ky(t,i){let s={},o=t.getProgramParameter(i,t.ACTIVE_ATTRIBUTES);for(let a=0;a<o;a++){let l=t.getActiveAttrib(i,a),c=l.name,h=1;if(l.type===t.FLOAT_MAT2)h=2;if(l.type===t.FLOAT_MAT3)h=3;if(l.type===t.FLOAT_MAT4)h=4;s[c]={type:l.type,location:t.getAttribLocation(i,c),locationSize:h}}return s}function to(t){return t!==""}function Cu(t,i){let s=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,s).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function Pu(t,i){return t.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(t){return t.replace($y,jy)}var Jy=new Map;function jy(t,i){let s=Lt[i];if(s===void 0){let o=Jy.get(i);if(o!==void 0)s=Lt[o],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',i,o);else throw Error("Can not resolve #include <"+i+">")}return gc(s)}var Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(t){return t.replace(Qy,e_)}function e_(t,i,s,o){let a="";for(let l=parseInt(i);l<parseInt(s);l++)a+=o.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Lu(t){let i=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return i}function t_(t){let i="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===1)i="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===2)i="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===3)i="SHADOWMAP_TYPE_VSM";return i}function n_(t){let i="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case 301:case 302:i="ENVMAP_TYPE_CUBE";break;case 306:i="ENVMAP_TYPE_CUBE_UV";break}return i}function i_(t){let i="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case 302:i="ENVMAP_MODE_REFRACTION";break}return i}function s_(t){let i="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case 0:i="ENVMAP_BLENDING_MULTIPLY";break;case 1:i="ENVMAP_BLENDING_MIX";break;case 2:i="ENVMAP_BLENDING_ADD";break}return i}function r_(t){let i=t.envMapCubeUVHeight;if(i===null)return null;let s=Math.log2(i)-2,o=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,s),112)),texelHeight:o,maxMip:s}}function o_(t,i,s,o){let a=t.getContext(),{defines:l,vertexShader:c,fragmentShader:h}=s,u=t_(s),d=n_(s),f=i_(s),m=s_(s),p=r_(s),x=qy(s),M=Zy(l),E=a.createProgram(),_,y,A=s.glslVersion?"#version "+s.glslVersion+`
`:"";if(s.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M].filter(to).join(`
`),_.length>0)_+=`
`;if(y=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M].filter(to).join(`
`),y.length>0)y+=`
`}else _=[Lu(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.batchingColor?"#define USE_BATCHING_COLOR":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.instancingMorph?"#define USE_INSTANCING_MORPH":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+f:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&s.flatShading===!1?"#define USE_MORPHNORMALS":"",s.morphColors?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),y=[Lu(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,M,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+d:"",s.envMap?"#define "+f:"",s.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.dispersion?"#define USE_DISPERSION":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&s.flatShading===!1?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor||s.batchingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+u:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==0?"#define TONE_MAPPING":"",s.toneMapping!==0?Lt.tonemapping_pars_fragment:"",s.toneMapping!==0?Xy("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Vy("linearToOutputTexel",s.outputColorSpace),Yy(),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"",`
`].filter(to).join(`
`);if(c=gc(c),c=Cu(c,s),c=Pu(c,s),h=gc(h),h=Cu(h,s),h=Pu(h,s),c=Iu(c),h=Iu(h),s.isRawShaderMaterial!==!0)A=`#version 300 es
`,_=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["#define varying in",s.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y;let b=A+_+c,w=A+y+h,X=Tu(a,a.VERTEX_SHADER,b),C=Tu(a,a.FRAGMENT_SHADER,w);if(a.attachShader(E,X),a.attachShader(E,C),s.index0AttributeName!==void 0)a.bindAttribLocation(E,0,s.index0AttributeName);else if(s.morphTargets===!0)a.bindAttribLocation(E,0,"position");a.linkProgram(E);function U(V){if(t.debug.checkShaderErrors){let k=a.getProgramInfoLog(E).trim(),de=a.getShaderInfoLog(X).trim(),P=a.getShaderInfoLog(C).trim(),ue=!0,K=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(ue=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(a,E,X,C);else{let _e=Ru(a,X,"vertex"),le=Ru(a,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+k+`
`+_e+`
`+le)}else if(k!=="")console.warn("THREE.WebGLProgram: Program Info Log:",k);else if(de===""||P==="")K=!1;if(K)V.diagnostics={runnable:ue,programLog:k,vertexShader:{log:de,prefix:_},fragmentShader:{log:P,prefix:y}}}a.deleteShader(X),a.deleteShader(C),Y=new so(a,E),I=Ky(a,E)}let Y;this.getUniforms=function(){if(Y===void 0)U(this);return Y};let I;this.getAttributes=function(){if(I===void 0)U(this);return I};let F=s.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(F===!1)F=a.getProgramParameter(E,ky);return F},this.destroy=function(){o.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=zy++,this.cacheKey=i,this.usedTimes=1,this.program=E,this.vertexShader=X,this.fragmentShader=C,this}var a_=0;class Nd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:i,fragmentShader:s}=t,o=this._getShaderStage(i),a=this._getShaderStage(s),l=this._getShaderCacheForMaterial(t);if(l.has(o)===!1)l.add(o),o.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(t){let i=this.materialCache.get(t);for(let s of i)if(s.usedTimes--,s.usedTimes===0)this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,s=i.get(t);if(s===void 0)s=new Set,i.set(t,s);return s}_getShaderStage(t){let i=this.shaderCache,s=i.get(t);if(s===void 0)s=new Od(t),i.set(t,s);return s}}class Od{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}}function l_(t,i,s,o,a,l,c){let h=new Tc,u=new Nd,d=new Set,f=[],{logarithmicDepthBuffer:m,vertexTextures:p,precision:x}=a,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(I){if(d.add(I),I===0)return"uv";return`uv${I}`}function _(I,F,V,k,de){let P=k.fog,ue=de.geometry,K=I.isMeshStandardMaterial?k.environment:null,_e=(I.isMeshStandardMaterial?s:i).get(I.envMap||K),le=!!_e&&_e.mapping===306?_e.image.height:null,Ve=M[I.type];if(I.precision!==null){if(x=a.getMaxPrecision(I.precision),x!==I.precision)console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",x,"instead.")}let We=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,nt=We!==void 0?We.length:0,yt=0;if(ue.morphAttributes.position!==void 0)yt=1;if(ue.morphAttributes.normal!==void 0)yt=2;if(ue.morphAttributes.color!==void 0)yt=3;let Me,Te,ze,et;if(Ve){let St=wi[Ve];Me=St.vertexShader,Te=St.fragmentShader}else Me=I.vertexShader,Te=I.fragmentShader,u.update(I),ze=u.getVertexShaderID(I),et=u.getFragmentShaderID(I);let Ue=t.getRenderTarget(),ft=t.state.buffers.depth.getReversed(),it=de.isInstancedMesh===!0,tt=de.isBatchedMesh===!0,Ee=!!I.map,Ne=!!I.matcap,z=!!_e,st=!!I.aoMap,Fe=!!I.lightMap,lt=!!I.bumpMap,Pe=!!I.normalMap,Mt=!!I.displacementMap,ke=!!I.emissiveMap,O=!!I.metalnessMap,R=!!I.roughnessMap,S=I.anisotropy>0,D=I.clearcoat>0,J=I.dispersion>0,W=I.iridescence>0,j=I.sheen>0,ye=I.transmission>0,pe=S&&!!I.anisotropyMap,Se=D&&!!I.clearcoatMap,rt=D&&!!I.clearcoatNormalMap,Re=D&&!!I.clearcoatRoughnessMap,De=W&&!!I.iridescenceMap,Ke=W&&!!I.iridescenceThicknessMap,ht=j&&!!I.sheenColorMap,Xe=j&&!!I.sheenRoughnessMap,ut=!!I.specularMap,gt=!!I.specularColorMap,Rt=!!I.specularIntensityMap,q=ye&&!!I.transmissionMap,Ie=ye&&!!I.thicknessMap,xe=!!I.gradientMap,be=!!I.alphaMap,Ze=I.alphaTest>0,Ge=!!I.alphaHash,Ye=!!I.extensions,ot=0;if(I.toneMapped){if(Ue===null||Ue.isXRRenderTarget===!0)ot=t.toneMapping}let At={shaderID:Ve,shaderType:I.type,shaderName:I.name,vertexShader:Me,fragmentShader:Te,defines:I.defines,customVertexShaderID:ze,customFragmentShaderID:et,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:x,batching:tt,batchingColor:tt&&de._colorsTexture!==null,instancing:it,instancingColor:it&&de.instanceColor!==null,instancingMorph:it&&de.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ue===null?t.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:"srgb-linear",alphaToCoverage:!!I.alphaToCoverage,map:Ee,matcap:Ne,envMap:z,envMapMode:z&&_e.mapping,envMapCubeUVHeight:le,aoMap:st,lightMap:Fe,bumpMap:lt,normalMap:Pe,displacementMap:p&&Mt,emissiveMap:ke,normalMapObjectSpace:Pe&&I.normalMapType===1,normalMapTangentSpace:Pe&&I.normalMapType===0,metalnessMap:O,roughnessMap:R,anisotropy:S,anisotropyMap:pe,clearcoat:D,clearcoatMap:Se,clearcoatNormalMap:rt,clearcoatRoughnessMap:Re,dispersion:J,iridescence:W,iridescenceMap:De,iridescenceThicknessMap:Ke,sheen:j,sheenColorMap:ht,sheenRoughnessMap:Xe,specularMap:ut,specularColorMap:gt,specularIntensityMap:Rt,transmission:ye,transmissionMap:q,thicknessMap:Ie,gradientMap:xe,opaque:I.transparent===!1&&I.blending===1&&I.alphaToCoverage===!1,alphaMap:be,alphaTest:Ze,alphaHash:Ge,combine:I.combine,mapUv:Ee&&E(I.map.channel),aoMapUv:st&&E(I.aoMap.channel),lightMapUv:Fe&&E(I.lightMap.channel),bumpMapUv:lt&&E(I.bumpMap.channel),normalMapUv:Pe&&E(I.normalMap.channel),displacementMapUv:Mt&&E(I.displacementMap.channel),emissiveMapUv:ke&&E(I.emissiveMap.channel),metalnessMapUv:O&&E(I.metalnessMap.channel),roughnessMapUv:R&&E(I.roughnessMap.channel),anisotropyMapUv:pe&&E(I.anisotropyMap.channel),clearcoatMapUv:Se&&E(I.clearcoatMap.channel),clearcoatNormalMapUv:rt&&E(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&E(I.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&E(I.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&E(I.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&E(I.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&E(I.sheenRoughnessMap.channel),specularMapUv:ut&&E(I.specularMap.channel),specularColorMapUv:gt&&E(I.specularColorMap.channel),specularIntensityMapUv:Rt&&E(I.specularIntensityMap.channel),transmissionMapUv:q&&E(I.transmissionMap.channel),thicknessMapUv:Ie&&E(I.thicknessMap.channel),alphaMapUv:be&&E(I.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(Pe||S),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:de.isPoints===!0&&!!ue.attributes.uv&&(Ee||be),fog:!!P,useFog:I.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:ft,skinning:de.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:yt,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbes:F.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:I.dithering,shadowMapEnabled:t.shadowMap.enabled&&V.length>0,shadowMapType:t.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ee&&I.map.isVideoTexture===!0&&Ht.getTransfer(I.map.colorSpace)==="srgb",decodeVideoTextureEmissive:ke&&I.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(I.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===2,flipSided:I.side===1,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Ye&&I.extensions.clipCullDistance===!0&&o.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&I.extensions.multiDraw===!0||tt)&&o.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:o.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return At.vertexUv1s=d.has(1),At.vertexUv2s=d.has(2),At.vertexUv3s=d.has(3),d.clear(),At}function y(I){let F=[];if(I.shaderID)F.push(I.shaderID);else F.push(I.customVertexShaderID),F.push(I.customFragmentShaderID);if(I.defines!==void 0)for(let V in I.defines)F.push(V),F.push(I.defines[V]);if(I.isRawShaderMaterial===!1)A(F,I),b(F,I),F.push(t.outputColorSpace);return F.push(I.customProgramCacheKey),F.join()}function A(I,F){I.push(F.precision),I.push(F.outputColorSpace),I.push(F.envMapMode),I.push(F.envMapCubeUVHeight),I.push(F.mapUv),I.push(F.alphaMapUv),I.push(F.lightMapUv),I.push(F.aoMapUv),I.push(F.bumpMapUv),I.push(F.normalMapUv),I.push(F.displacementMapUv),I.push(F.emissiveMapUv),I.push(F.metalnessMapUv),I.push(F.roughnessMapUv),I.push(F.anisotropyMapUv),I.push(F.clearcoatMapUv),I.push(F.clearcoatNormalMapUv),I.push(F.clearcoatRoughnessMapUv),I.push(F.iridescenceMapUv),I.push(F.iridescenceThicknessMapUv),I.push(F.sheenColorMapUv),I.push(F.sheenRoughnessMapUv),I.push(F.specularMapUv),I.push(F.specularColorMapUv),I.push(F.specularIntensityMapUv),I.push(F.transmissionMapUv),I.push(F.thicknessMapUv),I.push(F.combine),I.push(F.fogExp2),I.push(F.sizeAttenuation),I.push(F.morphTargetsCount),I.push(F.morphAttributeCount),I.push(F.numDirLights),I.push(F.numPointLights),I.push(F.numSpotLights),I.push(F.numSpotLightMaps),I.push(F.numHemiLights),I.push(F.numRectAreaLights),I.push(F.numDirLightShadows),I.push(F.numPointLightShadows),I.push(F.numSpotLightShadows),I.push(F.numSpotLightShadowsWithMaps),I.push(F.numLightProbes),I.push(F.shadowMapType),I.push(F.toneMapping),I.push(F.numClippingPlanes),I.push(F.numClipIntersection),I.push(F.depthPacking)}function b(I,F){if(h.disableAll(),F.supportsVertexTextures)h.enable(0);if(F.instancing)h.enable(1);if(F.instancingColor)h.enable(2);if(F.instancingMorph)h.enable(3);if(F.matcap)h.enable(4);if(F.envMap)h.enable(5);if(F.normalMapObjectSpace)h.enable(6);if(F.normalMapTangentSpace)h.enable(7);if(F.clearcoat)h.enable(8);if(F.iridescence)h.enable(9);if(F.alphaTest)h.enable(10);if(F.vertexColors)h.enable(11);if(F.vertexAlphas)h.enable(12);if(F.vertexUv1s)h.enable(13);if(F.vertexUv2s)h.enable(14);if(F.vertexUv3s)h.enable(15);if(F.vertexTangents)h.enable(16);if(F.anisotropy)h.enable(17);if(F.alphaHash)h.enable(18);if(F.batching)h.enable(19);if(F.dispersion)h.enable(20);if(F.batchingColor)h.enable(21);if(I.push(h.mask),h.disableAll(),F.fog)h.enable(0);if(F.useFog)h.enable(1);if(F.flatShading)h.enable(2);if(F.logarithmicDepthBuffer)h.enable(3);if(F.reverseDepthBuffer)h.enable(4);if(F.skinning)h.enable(5);if(F.morphTargets)h.enable(6);if(F.morphNormals)h.enable(7);if(F.morphColors)h.enable(8);if(F.premultipliedAlpha)h.enable(9);if(F.shadowMapEnabled)h.enable(10);if(F.doubleSided)h.enable(11);if(F.flipSided)h.enable(12);if(F.useDepthPacking)h.enable(13);if(F.dithering)h.enable(14);if(F.transmission)h.enable(15);if(F.sheen)h.enable(16);if(F.opaque)h.enable(17);if(F.pointsUvs)h.enable(18);if(F.decodeVideoTexture)h.enable(19);if(F.decodeVideoTextureEmissive)h.enable(20);if(F.alphaToCoverage)h.enable(21);I.push(h.mask)}function w(I){let F=M[I.type],V;if(F){let k=wi[F];V=jp.clone(k.uniforms)}else V=I.uniforms;return V}function X(I,F){let V;for(let k=0,de=f.length;k<de;k++){let P=f[k];if(P.cacheKey===F){V=P,++V.usedTimes;break}}if(V===void 0)V=new o_(t,F,I,l),f.push(V);return V}function C(I){if(--I.usedTimes===0){let F=f.indexOf(I);f[F]=f[f.length-1],f.pop(),I.destroy()}}function U(I){u.remove(I)}function Y(){u.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:w,acquireProgram:X,releaseProgram:C,releaseShaderCache:U,programs:f,dispose:Y}}function c_(){let t=new WeakMap;function i(c){return t.has(c)}function s(c){let h=t.get(c);if(h===void 0)h={},t.set(c,h);return h}function o(c){t.delete(c)}function a(c,h,u){t.get(c)[h]=u}function l(){t=new WeakMap}return{has:i,get:s,remove:o,update:a,dispose:l}}function h_(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.material.id!==i.material.id)return t.material.id-i.material.id;else if(t.z!==i.z)return t.z-i.z;else return t.id-i.id}function Fu(t,i){if(t.groupOrder!==i.groupOrder)return t.groupOrder-i.groupOrder;else if(t.renderOrder!==i.renderOrder)return t.renderOrder-i.renderOrder;else if(t.z!==i.z)return i.z-t.z;else return t.id-i.id}function Du(){let t=[],i=0,s=[],o=[],a=[];function l(){i=0,s.length=0,o.length=0,a.length=0}function c(m,p,x,M,E,_){let y=t[i];if(y===void 0)y={id:m.id,object:m,geometry:p,material:x,groupOrder:M,renderOrder:m.renderOrder,z:E,group:_},t[i]=y;else y.id=m.id,y.object=m,y.geometry=p,y.material=x,y.groupOrder=M,y.renderOrder=m.renderOrder,y.z=E,y.group=_;return i++,y}function h(m,p,x,M,E,_){let y=c(m,p,x,M,E,_);if(x.transmission>0)o.push(y);else if(x.transparent===!0)a.push(y);else s.push(y)}function u(m,p,x,M,E,_){let y=c(m,p,x,M,E,_);if(x.transmission>0)o.unshift(y);else if(x.transparent===!0)a.unshift(y);else s.unshift(y)}function d(m,p){if(s.length>1)s.sort(m||h_);if(o.length>1)o.sort(p||Fu);if(a.length>1)a.sort(p||Fu)}function f(){for(let m=i,p=t.length;m<p;m++){let x=t[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:s,transmissive:o,transparent:a,init:l,push:h,unshift:u,finish:f,sort:d}}function u_(){let t=new WeakMap;function i(o,a){let l=t.get(o),c;if(l===void 0)c=new Du,t.set(o,[c]);else if(a>=l.length)c=new Du,l.push(c);else c=l[a];return c}function s(){t=new WeakMap}return{get:i,dispose:s}}function d_(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={direction:new B,color:new Le};break;case"SpotLight":s={position:new B,direction:new B,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":s={position:new B,color:new Le,distance:0,decay:0};break;case"HemisphereLight":s={direction:new B,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":s={color:new Le,position:new B,halfWidth:new B,halfHeight:new B};break}return t[i.id]=s,s}}}function f_(){let t={};return{get:function(i){if(t[i.id]!==void 0)return t[i.id];let s;switch(i.type){case"DirectionalLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":s={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1000};break}return t[i.id]=s,s}}}var p_=0;function m_(t,i){return(i.castShadow?2:0)-(t.castShadow?2:0)+(i.map?1:0)-(t.map?1:0)}function g_(t){let i=new d_,s=f_(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)o.probe.push(new B);let a=new B,l=new Tt,c=new Tt;function h(d){let f=0,m=0,p=0;for(let I=0;I<9;I++)o.probe[I].set(0,0,0);let x=0,M=0,E=0,_=0,y=0,A=0,b=0,w=0,X=0,C=0,U=0;d.sort(m_);for(let I=0,F=d.length;I<F;I++){let V=d[I],{color:k,intensity:de,distance:P}=V,ue=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)f+=k.r*de,m+=k.g*de,p+=k.b*de;else if(V.isLightProbe){for(let K=0;K<9;K++)o.probe[K].addScaledVector(V.sh.coefficients[K],de);U++}else if(V.isDirectionalLight){let K=i.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let _e=V.shadow,le=s.get(V);le.shadowIntensity=_e.intensity,le.shadowBias=_e.bias,le.shadowNormalBias=_e.normalBias,le.shadowRadius=_e.radius,le.shadowMapSize=_e.mapSize,o.directionalShadow[x]=le,o.directionalShadowMap[x]=ue,o.directionalShadowMatrix[x]=V.shadow.matrix,A++}o.directional[x]=K,x++}else if(V.isSpotLight){let K=i.get(V);K.position.setFromMatrixPosition(V.matrixWorld),K.color.copy(k).multiplyScalar(de),K.distance=P,K.coneCos=Math.cos(V.angle),K.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),K.decay=V.decay,o.spot[E]=K;let _e=V.shadow;if(V.map){if(o.spotLightMap[X]=V.map,X++,_e.updateMatrices(V),V.castShadow)C++}if(o.spotLightMatrix[E]=_e.matrix,V.castShadow){let le=s.get(V);le.shadowIntensity=_e.intensity,le.shadowBias=_e.bias,le.shadowNormalBias=_e.normalBias,le.shadowRadius=_e.radius,le.shadowMapSize=_e.mapSize,o.spotShadow[E]=le,o.spotShadowMap[E]=ue,w++}E++}else if(V.isRectAreaLight){let K=i.get(V);K.color.copy(k).multiplyScalar(de),K.halfWidth.set(V.width*0.5,0,0),K.halfHeight.set(0,V.height*0.5,0),o.rectArea[_]=K,_++}else if(V.isPointLight){let K=i.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),K.distance=V.distance,K.decay=V.decay,V.castShadow){let _e=V.shadow,le=s.get(V);le.shadowIntensity=_e.intensity,le.shadowBias=_e.bias,le.shadowNormalBias=_e.normalBias,le.shadowRadius=_e.radius,le.shadowMapSize=_e.mapSize,le.shadowCameraNear=_e.camera.near,le.shadowCameraFar=_e.camera.far,o.pointShadow[M]=le,o.pointShadowMap[M]=ue,o.pointShadowMatrix[M]=V.shadow.matrix,b++}o.point[M]=K,M++}else if(V.isHemisphereLight){let K=i.get(V);K.skyColor.copy(V.color).multiplyScalar(de),K.groundColor.copy(V.groundColor).multiplyScalar(de),o.hemi[y]=K,y++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=qe.LTC_FLOAT_1,o.rectAreaLTC2=qe.LTC_FLOAT_2;else o.rectAreaLTC1=qe.LTC_HALF_1,o.rectAreaLTC2=qe.LTC_HALF_2;o.ambient[0]=f,o.ambient[1]=m,o.ambient[2]=p;let Y=o.hash;if(Y.directionalLength!==x||Y.pointLength!==M||Y.spotLength!==E||Y.rectAreaLength!==_||Y.hemiLength!==y||Y.numDirectionalShadows!==A||Y.numPointShadows!==b||Y.numSpotShadows!==w||Y.numSpotMaps!==X||Y.numLightProbes!==U)o.directional.length=x,o.spot.length=E,o.rectArea.length=_,o.point.length=M,o.hemi.length=y,o.directionalShadow.length=A,o.directionalShadowMap.length=A,o.pointShadow.length=b,o.pointShadowMap.length=b,o.spotShadow.length=w,o.spotShadowMap.length=w,o.directionalShadowMatrix.length=A,o.pointShadowMatrix.length=b,o.spotLightMatrix.length=w+X-C,o.spotLightMap.length=X,o.numSpotLightShadowsWithMaps=C,o.numLightProbes=U,Y.directionalLength=x,Y.pointLength=M,Y.spotLength=E,Y.rectAreaLength=_,Y.hemiLength=y,Y.numDirectionalShadows=A,Y.numPointShadows=b,Y.numSpotShadows=w,Y.numSpotMaps=X,Y.numLightProbes=U,o.version=p_++}function u(d,f){let m=0,p=0,x=0,M=0,E=0,_=f.matrixWorldInverse;for(let y=0,A=d.length;y<A;y++){let b=d[y];if(b.isDirectionalLight){let w=o.directional[m];w.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(_),m++}else if(b.isSpotLight){let w=o.spot[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(_),x++}else if(b.isRectAreaLight){let w=o.rectArea[M];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(_),c.identity(),l.copy(b.matrixWorld),l.premultiply(_),c.extractRotation(l),w.halfWidth.set(b.width*0.5,0,0),w.halfHeight.set(0,b.height*0.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),M++}else if(b.isPointLight){let w=o.point[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(_),p++}else if(b.isHemisphereLight){let w=o.hemi[E];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(_),E++}}}return{setup:h,setupView:u,state:o}}function Nu(t){let i=new g_(t),s=[],o=[];function a(f){d.camera=f,s.length=0,o.length=0}function l(f){s.push(f)}function c(f){o.push(f)}function h(){i.setup(s)}function u(f){i.setupView(s,f)}let d={lightsArray:s,shadowsArray:o,camera:null,lights:i,transmissionRenderTarget:{}};return{init:a,state:d,setupLights:h,setupLightsView:u,pushLight:l,pushShadow:c}}function y_(t){let i=new WeakMap;function s(a,l=0){let c=i.get(a),h;if(c===void 0)h=new Nu(t),i.set(a,[h]);else if(l>=c.length)h=new Nu(t),c.push(h);else h=c[l];return h}function o(){i=new WeakMap}return{get:s,dispose:o}}class Ud extends jn{static get type(){return"MeshDepthMaterial"}constructor(t){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hd extends jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function M_(t,i,s){let o=new ka,a=new Ce,l=new Ce,c=new Vt,h=new Ud({depthPacking:3201}),u=new Hd,d={},f=s.maxTextureSize,m={[0]:1,[1]:0,[2]:2},p=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:__,fragmentShader:x_}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let M=new Xt;M.setAttribute("position",new Kt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let E=new ne(M,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(C,U,Y){if(_.enabled===!1)return;if(_.autoUpdate===!1&&_.needsUpdate===!1)return;if(C.length===0)return;let I=t.getRenderTarget(),F=t.getActiveCubeFace(),V=t.getActiveMipmapLevel(),k=t.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let de=y!==3&&this.type===3,P=y===3&&this.type!==3;for(let ue=0,K=C.length;ue<K;ue++){let _e=C[ue],le=_e.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",_e,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;a.copy(le.mapSize);let Ve=le.getFrameExtents();if(a.multiply(Ve),l.copy(le.mapSize),a.x>f||a.y>f){if(a.x>f)l.x=Math.floor(f/Ve.x),a.x=l.x*Ve.x,le.mapSize.x=l.x;if(a.y>f)l.y=Math.floor(f/Ve.y),a.y=l.y*Ve.y,le.mapSize.y=l.y}if(le.map===null||de===!0||P===!0){let nt=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(le.map!==null)le.map.dispose();le.map=new rs(a.x,a.y,nt),le.map.texture.name=_e.name+".shadowMap",le.camera.updateProjectionMatrix()}t.setRenderTarget(le.map),t.clear();let We=le.getViewportCount();for(let nt=0;nt<We;nt++){let yt=le.getViewport(nt);c.set(l.x*yt.x,l.y*yt.y,l.x*yt.z,l.y*yt.w),k.viewport(c),le.updateMatrices(_e,nt),o=le.getFrustum(),w(U,Y,le.camera,_e,this.type)}if(le.isPointLightShadow!==!0&&this.type===3)A(le,Y);le.needsUpdate=!1}y=this.type,_.needsUpdate=!1,t.setRenderTarget(I,F,V)};function A(C,U){let Y=i.update(E);if(p.defines.VSM_SAMPLES!==C.blurSamples)p.defines.VSM_SAMPLES=C.blurSamples,x.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new rs(a.x,a.y);p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(U,null,Y,p,E,null),x.uniforms.shadow_pass.value=C.mapPass.texture,x.uniforms.resolution.value=C.mapSize,x.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(U,null,Y,x,E,null)}function b(C,U,Y,I){let F=null,V=Y.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)F=V;else if(F=Y.isPointLight===!0?u:h,t.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let k=F.uuid,de=U.uuid,P=d[k];if(P===void 0)P={},d[k]=P;let ue=P[de];if(ue===void 0)ue=F.clone(),P[de]=ue,U.addEventListener("dispose",X);F=ue}if(F.visible=U.visible,F.wireframe=U.wireframe,I===3)F.side=U.shadowSide!==null?U.shadowSide:U.side;else F.side=U.shadowSide!==null?U.shadowSide:m[U.side];if(F.alphaMap=U.alphaMap,F.alphaTest=U.alphaTest,F.map=U.map,F.clipShadows=U.clipShadows,F.clippingPlanes=U.clippingPlanes,F.clipIntersection=U.clipIntersection,F.displacementMap=U.displacementMap,F.displacementScale=U.displacementScale,F.displacementBias=U.displacementBias,F.wireframeLinewidth=U.wireframeLinewidth,F.linewidth=U.linewidth,Y.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let k=t.properties.get(F);k.light=Y}return F}function w(C,U,Y,I,F){if(C.visible===!1)return;if(C.layers.test(U.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&F===3)&&(!C.frustumCulled||o.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld);let de=i.update(C),P=C.material;if(Array.isArray(P)){let ue=de.groups;for(let K=0,_e=ue.length;K<_e;K++){let le=ue[K],Ve=P[le.materialIndex];if(Ve&&Ve.visible){let We=b(C,Ve,I,F);C.onBeforeShadow(t,C,U,Y,de,We,le),t.renderBufferDirect(Y,null,de,We,C,le),C.onAfterShadow(t,C,U,Y,de,We,le)}}}else if(P.visible){let ue=b(C,P,I,F);C.onBeforeShadow(t,C,U,Y,de,ue,null),t.renderBufferDirect(Y,null,de,ue,C,null),C.onAfterShadow(t,C,U,Y,de,ue,null)}}}let k=C.children;for(let de=0,P=k.length;de<P;de++)w(k[de],U,Y,I,F)}function X(C){C.target.removeEventListener("dispose",X);for(let Y in d){let I=d[Y],F=C.target.uuid;if(F in I)I[F].dispose(),delete I[F]}}}var v_={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function b_(t,i){function s(){let q=!1,Ie=new Vt,xe=null,be=new Vt(0,0,0,0);return{setMask:function(Ze){if(xe!==Ze&&!q)t.colorMask(Ze,Ze,Ze,Ze),xe=Ze},setLocked:function(Ze){q=Ze},setClear:function(Ze,Ge,Ye,ot,At){if(At===!0)Ze*=ot,Ge*=ot,Ye*=ot;if(Ie.set(Ze,Ge,Ye,ot),be.equals(Ie)===!1)t.clearColor(Ze,Ge,Ye,ot),be.copy(Ie)},reset:function(){q=!1,xe=null,be.set(-1,0,0,0)}}}function o(){let q=!1,Ie=!1,xe=null,be=null,Ze=null;return{setReversed:function(Ge){if(Ie!==Ge){let Ye=i.get("EXT_clip_control");if(Ie)Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT);else Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let ot=Ze;Ze=null,this.setClear(ot)}Ie=Ge},getReversed:function(){return Ie},setTest:function(Ge){if(Ge)Ue(t.DEPTH_TEST);else ft(t.DEPTH_TEST)},setMask:function(Ge){if(xe!==Ge&&!q)t.depthMask(Ge),xe=Ge},setFunc:function(Ge){if(Ie)Ge=v_[Ge];if(be!==Ge){switch(Ge){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=Ge}},setLocked:function(Ge){q=Ge},setClear:function(Ge){if(Ze!==Ge){if(Ie)Ge=1-Ge;t.clearDepth(Ge),Ze=Ge}},reset:function(){q=!1,xe=null,be=null,Ze=null,Ie=!1}}}function a(){let q=!1,Ie=null,xe=null,be=null,Ze=null,Ge=null,Ye=null,ot=null,At=null;return{setTest:function(St){if(!q)if(St)Ue(t.STENCIL_TEST);else ft(t.STENCIL_TEST)},setMask:function(St){if(Ie!==St&&!q)t.stencilMask(St),Ie=St},setFunc:function(St,en,tn){if(xe!==St||be!==en||Ze!==tn)t.stencilFunc(St,en,tn),xe=St,be=en,Ze=tn},setOp:function(St,en,tn){if(Ge!==St||Ye!==en||ot!==tn)t.stencilOp(St,en,tn),Ge=St,Ye=en,ot=tn},setLocked:function(St){q=St},setClear:function(St){if(At!==St)t.clearStencil(St),At=St},reset:function(){q=!1,Ie=null,xe=null,be=null,Ze=null,Ge=null,Ye=null,ot=null,At=null}}}let l=new s,c=new o,h=new a,u=new WeakMap,d=new WeakMap,f={},m={},p=new WeakMap,x=[],M=null,E=!1,_=null,y=null,A=null,b=null,w=null,X=null,C=null,U=new Le(0,0,0),Y=0,I=!1,F=null,V=null,k=null,de=null,P=null,ue=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,_e=0,le=t.getParameter(t.VERSION);if(le.indexOf("WebGL")!==-1)_e=parseFloat(/^WebGL (\d)/.exec(le)[1]),K=_e>=1;else if(le.indexOf("OpenGL ES")!==-1)_e=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),K=_e>=2;let Ve=null,We={},nt=t.getParameter(t.SCISSOR_BOX),yt=t.getParameter(t.VIEWPORT),Me=new Vt().fromArray(nt),Te=new Vt().fromArray(yt);function ze(q,Ie,xe,be){let Ze=new Uint8Array(4),Ge=t.createTexture();t.bindTexture(q,Ge),t.texParameteri(q,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(q,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ye=0;Ye<xe;Ye++)if(q===t.TEXTURE_3D||q===t.TEXTURE_2D_ARRAY)t.texImage3D(Ie,0,t.RGBA,1,1,be,0,t.RGBA,t.UNSIGNED_BYTE,Ze);else t.texImage2D(Ie+Ye,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ze);return Ge}let et={};et[t.TEXTURE_2D]=ze(t.TEXTURE_2D,t.TEXTURE_2D,1),et[t.TEXTURE_CUBE_MAP]=ze(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[t.TEXTURE_2D_ARRAY]=ze(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),et[t.TEXTURE_3D]=ze(t.TEXTURE_3D,t.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Ue(t.DEPTH_TEST),c.setFunc(3),lt(!1),Pe(1),Ue(t.CULL_FACE),st(0);function Ue(q){if(f[q]!==!0)t.enable(q),f[q]=!0}function ft(q){if(f[q]!==!1)t.disable(q),f[q]=!1}function it(q,Ie){if(m[q]!==Ie){if(t.bindFramebuffer(q,Ie),m[q]=Ie,q===t.DRAW_FRAMEBUFFER)m[t.FRAMEBUFFER]=Ie;if(q===t.FRAMEBUFFER)m[t.DRAW_FRAMEBUFFER]=Ie;return!0}return!1}function tt(q,Ie){let xe=x,be=!1;if(q){if(xe=p.get(Ie),xe===void 0)xe=[],p.set(Ie,xe);let Ze=q.textures;if(xe.length!==Ze.length||xe[0]!==t.COLOR_ATTACHMENT0){for(let Ge=0,Ye=Ze.length;Ge<Ye;Ge++)xe[Ge]=t.COLOR_ATTACHMENT0+Ge;xe.length=Ze.length,be=!0}}else if(xe[0]!==t.BACK)xe[0]=t.BACK,be=!0;if(be)t.drawBuffers(xe)}function Ee(q){if(M!==q)return t.useProgram(q),M=q,!0;return!1}let Ne={[100]:t.FUNC_ADD,[101]:t.FUNC_SUBTRACT,[102]:t.FUNC_REVERSE_SUBTRACT};Ne[103]=t.MIN,Ne[104]=t.MAX;let z={[200]:t.ZERO,[201]:t.ONE,[202]:t.SRC_COLOR,[204]:t.SRC_ALPHA,[210]:t.SRC_ALPHA_SATURATE,[208]:t.DST_COLOR,[206]:t.DST_ALPHA,[203]:t.ONE_MINUS_SRC_COLOR,[205]:t.ONE_MINUS_SRC_ALPHA,[209]:t.ONE_MINUS_DST_COLOR,[207]:t.ONE_MINUS_DST_ALPHA,[211]:t.CONSTANT_COLOR,[212]:t.ONE_MINUS_CONSTANT_COLOR,[213]:t.CONSTANT_ALPHA,[214]:t.ONE_MINUS_CONSTANT_ALPHA};function st(q,Ie,xe,be,Ze,Ge,Ye,ot,At,St){if(q===0){if(E===!0)ft(t.BLEND),E=!1;return}if(E===!1)Ue(t.BLEND),E=!0;if(q!==5){if(q!==_||St!==I){if(y!==100||w!==100)t.blendEquation(t.FUNC_ADD),y=100,w=100;if(St)switch(q){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}A=null,b=null,X=null,C=null,U.set(0,0,0),Y=0,_=q,I=St}return}if(Ze=Ze||Ie,Ge=Ge||xe,Ye=Ye||be,Ie!==y||Ze!==w)t.blendEquationSeparate(Ne[Ie],Ne[Ze]),y=Ie,w=Ze;if(xe!==A||be!==b||Ge!==X||Ye!==C)t.blendFuncSeparate(z[xe],z[be],z[Ge],z[Ye]),A=xe,b=be,X=Ge,C=Ye;if(ot.equals(U)===!1||At!==Y)t.blendColor(ot.r,ot.g,ot.b,At),U.copy(ot),Y=At;_=q,I=!1}function Fe(q,Ie){q.side===2?ft(t.CULL_FACE):Ue(t.CULL_FACE);let xe=q.side===1;if(Ie)xe=!xe;lt(xe),q.blending===1&&q.transparent===!1?st(0):st(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),c.setFunc(q.depthFunc),c.setTest(q.depthTest),c.setMask(q.depthWrite),l.setMask(q.colorWrite);let be=q.stencilWrite;if(h.setTest(be),be)h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass);ke(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Ue(t.SAMPLE_ALPHA_TO_COVERAGE):ft(t.SAMPLE_ALPHA_TO_COVERAGE)}function lt(q){if(F!==q){if(q)t.frontFace(t.CW);else t.frontFace(t.CCW);F=q}}function Pe(q){if(q!==0){if(Ue(t.CULL_FACE),q!==V)if(q===1)t.cullFace(t.BACK);else if(q===2)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ft(t.CULL_FACE);V=q}function Mt(q){if(q!==k){if(K)t.lineWidth(q);k=q}}function ke(q,Ie,xe){if(q){if(Ue(t.POLYGON_OFFSET_FILL),de!==Ie||P!==xe)t.polygonOffset(Ie,xe),de=Ie,P=xe}else ft(t.POLYGON_OFFSET_FILL)}function O(q){if(q)Ue(t.SCISSOR_TEST);else ft(t.SCISSOR_TEST)}function R(q){if(q===void 0)q=t.TEXTURE0+ue-1;if(Ve!==q)t.activeTexture(q),Ve=q}function S(q,Ie,xe){if(xe===void 0)if(Ve===null)xe=t.TEXTURE0+ue-1;else xe=Ve;let be=We[xe];if(be===void 0)be={type:void 0,texture:void 0},We[xe]=be;if(be.type!==q||be.texture!==Ie){if(Ve!==xe)t.activeTexture(xe),Ve=xe;t.bindTexture(q,Ie||et[q]),be.type=q,be.texture=Ie}}function D(){let q=We[Ve];if(q!==void 0&&q.type!==void 0)t.bindTexture(q.type,null),q.type=void 0,q.texture=void 0}function J(){try{t.compressedTexImage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function W(){try{t.compressedTexImage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{t.texSubImage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{t.texSubImage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function rt(){try{t.texStorage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Re(){try{t.texStorage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(){try{t.texImage2D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ke(){try{t.texImage3D.apply(t,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ht(q){if(Me.equals(q)===!1)t.scissor(q.x,q.y,q.z,q.w),Me.copy(q)}function Xe(q){if(Te.equals(q)===!1)t.viewport(q.x,q.y,q.z,q.w),Te.copy(q)}function ut(q,Ie){let xe=d.get(Ie);if(xe===void 0)xe=new WeakMap,d.set(Ie,xe);let be=xe.get(q);if(be===void 0)be=t.getUniformBlockIndex(Ie,q.name),xe.set(q,be)}function gt(q,Ie){let be=d.get(Ie).get(q);if(u.get(Ie)!==be)t.uniformBlockBinding(Ie,be,q.__bindingPointIndex),u.set(Ie,be)}function Rt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),c.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},Ve=null,We={},m={},p=new WeakMap,x=[],M=null,E=!1,_=null,y=null,A=null,b=null,w=null,X=null,C=null,U=new Le(0,0,0),Y=0,I=!1,F=null,V=null,k=null,de=null,P=null,Me.set(0,0,t.canvas.width,t.canvas.height),Te.set(0,0,t.canvas.width,t.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:Ue,disable:ft,bindFramebuffer:it,drawBuffers:tt,useProgram:Ee,setBlending:st,setMaterial:Fe,setFlipSided:lt,setCullFace:Pe,setLineWidth:Mt,setPolygonOffset:ke,setScissorTest:O,activeTexture:R,bindTexture:S,unbindTexture:D,compressedTexImage2D:J,compressedTexImage3D:W,texImage2D:De,texImage3D:Ke,updateUBOMapping:ut,uniformBlockBinding:gt,texStorage2D:rt,texStorage3D:Re,texSubImage2D:j,texSubImage3D:ye,compressedTexSubImage2D:pe,compressedTexSubImage3D:Se,scissor:ht,viewport:Xe,reset:Rt}}function Ou(t,i,s,o){let a=E_(o);switch(s){case 1021:return t*i;case 1024:return t*i;case 1025:return t*i*2;case 1028:return t*i/a.components*a.byteLength;case 1029:return t*i/a.components*a.byteLength;case 1030:return t*i*2/a.components*a.byteLength;case 1031:return t*i*2/a.components*a.byteLength;case 1022:return t*i*3/a.components*a.byteLength;case 1023:return t*i*4/a.components*a.byteLength;case 1033:return t*i*4/a.components*a.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(i,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(i,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((i+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((i+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((i+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((i+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((i+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((i+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((i+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((i+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((i+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((i+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((i+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((i+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((i+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((i+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(i/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(i/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(i/4)*16}throw Error(`Unable to determine texture byte length for ${s} format.`)}function E_(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}function S_(t,i,s,o,a,l,c){let h=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ce,f=new WeakMap,m,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function M(R,S){return x?new OffscreenCanvas(R,S):lo("canvas")}function E(R,S,D){let J=1,W=O(R);if(W.width>D||W.height>D)J=D/Math.max(W.width,W.height);if(J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(J*W.width),ye=Math.floor(J*W.height);if(m===void 0)m=M(j,ye);let pe=S?M(j,ye):m;return pe.width=j,pe.height=ye,pe.getContext("2d").drawImage(R,0,0,j,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+j+"x"+ye+")."),pe}else{if("data"in R)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+").");return R}return R}function _(R){return R.generateMipmaps}function y(R){t.generateMipmap(R)}function A(R){if(R.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function b(R,S,D,J,W=!1){if(R!==null){if(t[R]!==void 0)return t[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=S;if(S===t.RED){if(D===t.FLOAT)j=t.R32F;if(D===t.HALF_FLOAT)j=t.R16F;if(D===t.UNSIGNED_BYTE)j=t.R8}if(S===t.RED_INTEGER){if(D===t.UNSIGNED_BYTE)j=t.R8UI;if(D===t.UNSIGNED_SHORT)j=t.R16UI;if(D===t.UNSIGNED_INT)j=t.R32UI;if(D===t.BYTE)j=t.R8I;if(D===t.SHORT)j=t.R16I;if(D===t.INT)j=t.R32I}if(S===t.RG){if(D===t.FLOAT)j=t.RG32F;if(D===t.HALF_FLOAT)j=t.RG16F;if(D===t.UNSIGNED_BYTE)j=t.RG8}if(S===t.RG_INTEGER){if(D===t.UNSIGNED_BYTE)j=t.RG8UI;if(D===t.UNSIGNED_SHORT)j=t.RG16UI;if(D===t.UNSIGNED_INT)j=t.RG32UI;if(D===t.BYTE)j=t.RG8I;if(D===t.SHORT)j=t.RG16I;if(D===t.INT)j=t.RG32I}if(S===t.RGB_INTEGER){if(D===t.UNSIGNED_BYTE)j=t.RGB8UI;if(D===t.UNSIGNED_SHORT)j=t.RGB16UI;if(D===t.UNSIGNED_INT)j=t.RGB32UI;if(D===t.BYTE)j=t.RGB8I;if(D===t.SHORT)j=t.RGB16I;if(D===t.INT)j=t.RGB32I}if(S===t.RGBA_INTEGER){if(D===t.UNSIGNED_BYTE)j=t.RGBA8UI;if(D===t.UNSIGNED_SHORT)j=t.RGBA16UI;if(D===t.UNSIGNED_INT)j=t.RGBA32UI;if(D===t.BYTE)j=t.RGBA8I;if(D===t.SHORT)j=t.RGBA16I;if(D===t.INT)j=t.RGBA32I}if(S===t.RGB){if(D===t.UNSIGNED_INT_5_9_9_9_REV)j=t.RGB9_E5}if(S===t.RGBA){let ye=W?"linear":Ht.getTransfer(J);if(D===t.FLOAT)j=t.RGBA32F;if(D===t.HALF_FLOAT)j=t.RGBA16F;if(D===t.UNSIGNED_BYTE)j=ye==="srgb"?t.SRGB8_ALPHA8:t.RGBA8;if(D===t.UNSIGNED_SHORT_4_4_4_4)j=t.RGBA4;if(D===t.UNSIGNED_SHORT_5_5_5_1)j=t.RGB5_A1}if(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)i.get("EXT_color_buffer_float");return j}function w(R,S){let D;if(R){if(S===null||S===1014||S===1020)D=t.DEPTH24_STENCIL8;else if(S===1015)D=t.DEPTH32F_STENCIL8;else if(S===1012)D=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===1014||S===1020)D=t.DEPTH_COMPONENT24;else if(S===1015)D=t.DEPTH_COMPONENT32F;else if(S===1012)D=t.DEPTH_COMPONENT16;return D}function X(R,S){if(_(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006)return Math.log2(Math.max(S.width,S.height))+1;else if(R.mipmaps!==void 0&&R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return S.mipmaps.length;else return 1}function C(R){let S=R.target;if(S.removeEventListener("dispose",C),Y(S),S.isVideoTexture)f.delete(S)}function U(R){let S=R.target;S.removeEventListener("dispose",U),F(S)}function Y(R){let S=o.get(R);if(S.__webglInit===void 0)return;let D=R.source,J=p.get(D);if(J){let W=J[S.__cacheKey];if(W.usedTimes--,W.usedTimes===0)I(R);if(Object.keys(J).length===0)p.delete(D)}o.remove(R)}function I(R){let S=o.get(R);t.deleteTexture(S.__webglTexture);let D=R.source,J=p.get(D);delete J[S.__cacheKey],c.memory.textures--}function F(R){let S=o.get(R);if(R.depthTexture)R.depthTexture.dispose(),o.remove(R.depthTexture);if(R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let W=0;W<S.__webglFramebuffer[J].length;W++)t.deleteFramebuffer(S.__webglFramebuffer[J][W]);else t.deleteFramebuffer(S.__webglFramebuffer[J]);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)t.deleteFramebuffer(S.__webglFramebuffer[J]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)t.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let J=0;J<S.__webglColorRenderbuffer.length;J++)if(S.__webglColorRenderbuffer[J])t.deleteRenderbuffer(S.__webglColorRenderbuffer[J])}if(S.__webglDepthRenderbuffer)t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let D=R.textures;for(let J=0,W=D.length;J<W;J++){let j=o.get(D[J]);if(j.__webglTexture)t.deleteTexture(j.__webglTexture),c.memory.textures--;o.remove(D[J])}o.remove(R)}let V=0;function k(){V=0}function de(){let R=V;if(R>=a.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures);return V+=1,R}function P(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ue(R,S){let D=o.get(R);if(R.isVideoTexture)Mt(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Te(D,R,S);return}}s.bindTexture(t.TEXTURE_2D,D.__webglTexture,t.TEXTURE0+S)}function K(R,S){let D=o.get(R);if(R.version>0&&D.__version!==R.version){Te(D,R,S);return}s.bindTexture(t.TEXTURE_2D_ARRAY,D.__webglTexture,t.TEXTURE0+S)}function _e(R,S){let D=o.get(R);if(R.version>0&&D.__version!==R.version){Te(D,R,S);return}s.bindTexture(t.TEXTURE_3D,D.__webglTexture,t.TEXTURE0+S)}function le(R,S){let D=o.get(R);if(R.version>0&&D.__version!==R.version){ze(D,R,S);return}s.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+S)}let Ve={[1000]:t.REPEAT,[1001]:t.CLAMP_TO_EDGE,[1002]:t.MIRRORED_REPEAT},We={[1003]:t.NEAREST,[1004]:t.NEAREST_MIPMAP_NEAREST,[1005]:t.NEAREST_MIPMAP_LINEAR,[1006]:t.LINEAR,[1007]:t.LINEAR_MIPMAP_NEAREST,[1008]:t.LINEAR_MIPMAP_LINEAR},nt={[512]:t.NEVER,[519]:t.ALWAYS,[513]:t.LESS,[515]:t.LEQUAL,[514]:t.EQUAL,[518]:t.GEQUAL,[516]:t.GREATER,[517]:t.NOTEQUAL};function yt(R,S){if(S.type===1015&&i.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(R,t.TEXTURE_WRAP_S,Ve[S.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Ve[S.wrapT]),R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texParameteri(R,t.TEXTURE_WRAP_R,Ve[S.wrapR]);if(t.texParameteri(R,t.TEXTURE_MAG_FILTER,We[S.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,We[S.minFilter]),S.compareFunction)t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,nt[S.compareFunction]);if(i.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003)return;if(S.minFilter!==1005&&S.minFilter!==1008)return;if(S.type===1015&&i.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||o.get(S).__currentAnisotropy){let D=i.get("EXT_texture_filter_anisotropic");t.texParameterf(R,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),o.get(S).__currentAnisotropy=S.anisotropy}}}function Me(R,S){let D=!1;if(R.__webglInit===void 0)R.__webglInit=!0,S.addEventListener("dispose",C);let J=S.source,W=p.get(J);if(W===void 0)W={},p.set(J,W);let j=P(S);if(j!==R.__cacheKey){if(W[j]===void 0)W[j]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,D=!0;W[j].usedTimes++;let ye=W[R.__cacheKey];if(ye!==void 0){if(W[R.__cacheKey].usedTimes--,ye.usedTimes===0)I(S)}R.__cacheKey=j,R.__webglTexture=W[j].texture}return D}function Te(R,S,D){let J=t.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)J=t.TEXTURE_2D_ARRAY;if(S.isData3DTexture)J=t.TEXTURE_3D;let W=Me(R,S),j=S.source;s.bindTexture(J,R.__webglTexture,t.TEXTURE0+D);let ye=o.get(j);if(j.version!==ye.__version||W===!0){s.activeTexture(t.TEXTURE0+D);let pe=Ht.getPrimaries(Ht.workingColorSpace),Se=S.colorSpace===""?null:Ht.getPrimaries(S.colorSpace),rt=S.colorSpace===""||pe===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Re=E(S.image,!1,a.maxTextureSize);Re=ke(S,Re);let De=l.convert(S.format,S.colorSpace),Ke=l.convert(S.type),ht=b(S.internalFormat,De,Ke,S.colorSpace,S.isVideoTexture);yt(J,S);let Xe,ut=S.mipmaps,gt=S.isVideoTexture!==!0,Rt=ye.__version===void 0||W===!0,q=j.dataReady,Ie=X(S,Re);if(S.isDepthTexture){if(ht=w(S.format===1027,S.type),Rt)if(gt)s.texStorage2D(t.TEXTURE_2D,1,ht,Re.width,Re.height);else s.texImage2D(t.TEXTURE_2D,0,ht,Re.width,Re.height,0,De,Ke,null)}else if(S.isDataTexture)if(ut.length>0){if(gt&&Rt)s.texStorage2D(t.TEXTURE_2D,Ie,ht,ut[0].width,ut[0].height);for(let xe=0,be=ut.length;xe<be;xe++)if(Xe=ut[xe],gt){if(q)s.texSubImage2D(t.TEXTURE_2D,xe,0,0,Xe.width,Xe.height,De,Ke,Xe.data)}else s.texImage2D(t.TEXTURE_2D,xe,ht,Xe.width,Xe.height,0,De,Ke,Xe.data);S.generateMipmaps=!1}else if(gt){if(Rt)s.texStorage2D(t.TEXTURE_2D,Ie,ht,Re.width,Re.height);if(q)s.texSubImage2D(t.TEXTURE_2D,0,0,0,Re.width,Re.height,De,Ke,Re.data)}else s.texImage2D(t.TEXTURE_2D,0,ht,Re.width,Re.height,0,De,Ke,Re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(gt&&Rt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Ie,ht,ut[0].width,ut[0].height,Re.depth);for(let xe=0,be=ut.length;xe<be;xe++)if(Xe=ut[xe],S.format!==1023)if(De!==null)if(gt){if(q)if(S.layerUpdates.size>0){let Ze=Ou(Xe.width,Xe.height,S.format,S.type);for(let Ge of S.layerUpdates){let Ye=Xe.data.subarray(Ge*Ze/Xe.data.BYTES_PER_ELEMENT,(Ge+1)*Ze/Xe.data.BYTES_PER_ELEMENT);s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,Ge,Xe.width,Xe.height,1,De,Ye)}S.clearLayerUpdates()}else s.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,Xe.width,Xe.height,Re.depth,De,Xe.data)}else s.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xe,ht,Xe.width,Xe.height,Re.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(gt){if(q)s.texSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,Xe.width,Xe.height,Re.depth,De,Ke,Xe.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,xe,ht,Xe.width,Xe.height,Re.depth,0,De,Ke,Xe.data)}else{if(gt&&Rt)s.texStorage2D(t.TEXTURE_2D,Ie,ht,ut[0].width,ut[0].height);for(let xe=0,be=ut.length;xe<be;xe++)if(Xe=ut[xe],S.format!==1023)if(De!==null)if(gt){if(q)s.compressedTexSubImage2D(t.TEXTURE_2D,xe,0,0,Xe.width,Xe.height,De,Xe.data)}else s.compressedTexImage2D(t.TEXTURE_2D,xe,ht,Xe.width,Xe.height,0,Xe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(gt){if(q)s.texSubImage2D(t.TEXTURE_2D,xe,0,0,Xe.width,Xe.height,De,Ke,Xe.data)}else s.texImage2D(t.TEXTURE_2D,xe,ht,Xe.width,Xe.height,0,De,Ke,Xe.data)}else if(S.isDataArrayTexture)if(gt){if(Rt)s.texStorage3D(t.TEXTURE_2D_ARRAY,Ie,ht,Re.width,Re.height,Re.depth);if(q)if(S.layerUpdates.size>0){let xe=Ou(Re.width,Re.height,S.format,S.type);for(let be of S.layerUpdates){let Ze=Re.data.subarray(be*xe/Re.data.BYTES_PER_ELEMENT,(be+1)*xe/Re.data.BYTES_PER_ELEMENT);s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,be,Re.width,Re.height,1,De,Ke,Ze)}S.clearLayerUpdates()}else s.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,De,Ke,Re.data)}else s.texImage3D(t.TEXTURE_2D_ARRAY,0,ht,Re.width,Re.height,Re.depth,0,De,Ke,Re.data);else if(S.isData3DTexture)if(gt){if(Rt)s.texStorage3D(t.TEXTURE_3D,Ie,ht,Re.width,Re.height,Re.depth);if(q)s.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,De,Ke,Re.data)}else s.texImage3D(t.TEXTURE_3D,0,ht,Re.width,Re.height,Re.depth,0,De,Ke,Re.data);else if(S.isFramebufferTexture){if(Rt)if(gt)s.texStorage2D(t.TEXTURE_2D,Ie,ht,Re.width,Re.height);else{let xe=Re.width,be=Re.height;for(let Ze=0;Ze<Ie;Ze++)s.texImage2D(t.TEXTURE_2D,Ze,ht,xe,be,0,De,Ke,null),xe>>=1,be>>=1}}else if(ut.length>0){if(gt&&Rt){let xe=O(ut[0]);s.texStorage2D(t.TEXTURE_2D,Ie,ht,xe.width,xe.height)}for(let xe=0,be=ut.length;xe<be;xe++)if(Xe=ut[xe],gt){if(q)s.texSubImage2D(t.TEXTURE_2D,xe,0,0,De,Ke,Xe)}else s.texImage2D(t.TEXTURE_2D,xe,ht,De,Ke,Xe);S.generateMipmaps=!1}else if(gt){if(Rt){let xe=O(Re);s.texStorage2D(t.TEXTURE_2D,Ie,ht,xe.width,xe.height)}if(q)s.texSubImage2D(t.TEXTURE_2D,0,0,0,De,Ke,Re)}else s.texImage2D(t.TEXTURE_2D,0,ht,De,Ke,Re);if(_(S))y(J);if(ye.__version=j.version,S.onUpdate)S.onUpdate(S)}R.__version=S.version}function ze(R,S,D){if(S.image.length!==6)return;let J=Me(R,S),W=S.source;s.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+D);let j=o.get(W);if(W.version!==j.__version||J===!0){s.activeTexture(t.TEXTURE0+D);let ye=Ht.getPrimaries(Ht.workingColorSpace),pe=S.colorSpace===""?null:Ht.getPrimaries(S.colorSpace),Se=S.colorSpace===""||ye===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let rt=S.isCompressedTexture||S.image[0].isCompressedTexture,Re=S.image[0]&&S.image[0].isDataTexture,De=[];for(let be=0;be<6;be++){if(!rt&&!Re)De[be]=E(S.image[be],!0,a.maxCubemapSize);else De[be]=Re?S.image[be].image:S.image[be];De[be]=ke(S,De[be])}let Ke=De[0],ht=l.convert(S.format,S.colorSpace),Xe=l.convert(S.type),ut=b(S.internalFormat,ht,Xe,S.colorSpace),gt=S.isVideoTexture!==!0,Rt=j.__version===void 0||J===!0,q=W.dataReady,Ie=X(S,Ke);yt(t.TEXTURE_CUBE_MAP,S);let xe;if(rt){if(gt&&Rt)s.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,ut,Ke.width,Ke.height);for(let be=0;be<6;be++){xe=De[be].mipmaps;for(let Ze=0;Ze<xe.length;Ze++){let Ge=xe[Ze];if(S.format!==1023)if(ht!==null)if(gt){if(q)s.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ze,0,0,Ge.width,Ge.height,ht,Ge.data)}else s.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ze,ut,Ge.width,Ge.height,0,Ge.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(gt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ze,0,0,Ge.width,Ge.height,ht,Xe,Ge.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ze,ut,Ge.width,Ge.height,0,ht,Xe,Ge.data)}}}else{if(xe=S.mipmaps,gt&&Rt){if(xe.length>0)Ie++;let be=O(De[0]);s.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,ut,be.width,be.height)}for(let be=0;be<6;be++)if(Re){if(gt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,De[be].width,De[be].height,ht,Xe,De[be].data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ut,De[be].width,De[be].height,0,ht,Xe,De[be].data);for(let Ze=0;Ze<xe.length;Ze++){let Ye=xe[Ze].image[be].image;if(gt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ze+1,0,0,Ye.width,Ye.height,ht,Xe,Ye.data)}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ze+1,ut,Ye.width,Ye.height,0,ht,Xe,Ye.data)}}else{if(gt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ht,Xe,De[be])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ut,ht,Xe,De[be]);for(let Ze=0;Ze<xe.length;Ze++){let Ge=xe[Ze];if(gt){if(q)s.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ze+1,0,0,ht,Xe,Ge.image[be])}else s.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ze+1,ut,ht,Xe,Ge.image[be])}}}if(_(S))y(t.TEXTURE_CUBE_MAP);if(j.__version=W.version,S.onUpdate)S.onUpdate(S)}R.__version=S.version}function et(R,S,D,J,W,j){let ye=l.convert(D.format,D.colorSpace),pe=l.convert(D.type),Se=b(D.internalFormat,ye,pe,D.colorSpace),rt=o.get(S),Re=o.get(D);if(Re.__renderTarget=S,!rt.__hasExternalTextures){let De=Math.max(1,S.width>>j),Ke=Math.max(1,S.height>>j);if(W===t.TEXTURE_3D||W===t.TEXTURE_2D_ARRAY)s.texImage3D(W,j,Se,De,Ke,S.depth,0,ye,pe,null);else s.texImage2D(W,j,Se,De,Ke,0,ye,pe,null)}if(s.bindFramebuffer(t.FRAMEBUFFER,R),Pe(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,J,W,Re.__webglTexture,0,lt(S));else if(W===t.TEXTURE_2D||W>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,J,W,Re.__webglTexture,j);s.bindFramebuffer(t.FRAMEBUFFER,null)}function Ue(R,S,D){if(t.bindRenderbuffer(t.RENDERBUFFER,R),S.depthBuffer){let J=S.depthTexture,W=J&&J.isDepthTexture?J.type:null,j=w(S.stencilBuffer,W),ye=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=lt(S);if(Pe(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pe,j,S.width,S.height);else if(D)t.renderbufferStorageMultisample(t.RENDERBUFFER,pe,j,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,j,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,R)}else{let J=S.textures;for(let W=0;W<J.length;W++){let j=J[W],ye=l.convert(j.format,j.colorSpace),pe=l.convert(j.type),Se=b(j.internalFormat,ye,pe,j.colorSpace),rt=lt(S);if(D&&Pe(S)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,rt,Se,S.width,S.height);else if(Pe(S))h.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,rt,Se,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,Se,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ft(R,S){if(S&&S.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(s.bindFramebuffer(t.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=o.get(S.depthTexture);if(J.__renderTarget=S,!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0;ue(S.depthTexture,0);let W=J.__webglTexture,j=lt(S);if(S.depthTexture.format===1026)if(Pe(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,W,0,j);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,W,0);else if(S.depthTexture.format===1027)if(Pe(S))h.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,W,0,j);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,W,0);else throw Error("Unknown depthTexture format")}function it(R){let S=o.get(R),D=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(J){let W=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",W)};J.addEventListener("dispose",W),S.__depthDisposeCallback=W}S.__boundDepthTexture=J}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(D)throw Error("target.depthTexture not supported in Cube render targets");ft(S.__webglFramebuffer,R)}else if(D){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=t.createRenderbuffer(),Ue(S.__webglDepthbuffer[J],R,!1);else{let W=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[J];t.bindRenderbuffer(t.RENDERBUFFER,j),t.framebufferRenderbuffer(t.FRAMEBUFFER,W,t.RENDERBUFFER,j)}}else if(s.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Ue(S.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,W)}s.bindFramebuffer(t.FRAMEBUFFER,null)}function tt(R,S,D){let J=o.get(R);if(S!==void 0)et(J.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(D!==void 0)it(R)}function Ee(R){let S=R.texture,D=o.get(R),J=o.get(S);R.addEventListener("dispose",U);let W=R.textures,j=R.isWebGLCubeRenderTarget===!0,ye=W.length>1;if(!ye){if(J.__webglTexture===void 0)J.__webglTexture=t.createTexture();J.__version=S.version,c.memory.textures++}if(j){D.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer[pe]=[];for(let Se=0;Se<S.mipmaps.length;Se++)D.__webglFramebuffer[pe][Se]=t.createFramebuffer()}else D.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)D.__webglFramebuffer[pe]=t.createFramebuffer()}else D.__webglFramebuffer=t.createFramebuffer();if(ye)for(let pe=0,Se=W.length;pe<Se;pe++){let rt=o.get(W[pe]);if(rt.__webglTexture===void 0)rt.__webglTexture=t.createTexture(),c.memory.textures++}if(R.samples>0&&Pe(R)===!1){D.__webglMultisampledFramebuffer=t.createFramebuffer(),D.__webglColorRenderbuffer=[],s.bindFramebuffer(t.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let pe=0;pe<W.length;pe++){let Se=W[pe];D.__webglColorRenderbuffer[pe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,D.__webglColorRenderbuffer[pe]);let rt=l.convert(Se.format,Se.colorSpace),Re=l.convert(Se.type),De=b(Se.internalFormat,rt,Re,Se.colorSpace,R.isXRRenderTarget===!0),Ke=lt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ke,De,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,D.__webglColorRenderbuffer[pe])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer)D.__webglDepthRenderbuffer=t.createRenderbuffer(),Ue(D.__webglDepthRenderbuffer,R,!0);s.bindFramebuffer(t.FRAMEBUFFER,null)}}if(j){s.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),yt(t.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)et(D.__webglFramebuffer[pe][Se],R,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Se);else et(D.__webglFramebuffer[pe],R,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);if(_(S))y(t.TEXTURE_CUBE_MAP);s.unbindTexture()}else if(ye){for(let pe=0,Se=W.length;pe<Se;pe++){let rt=W[pe],Re=o.get(rt);if(s.bindTexture(t.TEXTURE_2D,Re.__webglTexture),yt(t.TEXTURE_2D,rt),et(D.__webglFramebuffer,R,rt,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,0),_(rt))y(t.TEXTURE_2D)}s.unbindTexture()}else{let pe=t.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)pe=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(s.bindTexture(pe,J.__webglTexture),yt(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)et(D.__webglFramebuffer[Se],R,S,t.COLOR_ATTACHMENT0,pe,Se);else et(D.__webglFramebuffer,R,S,t.COLOR_ATTACHMENT0,pe,0);if(_(S))y(pe);s.unbindTexture()}if(R.depthBuffer)it(R)}function Ne(R){let S=R.textures;for(let D=0,J=S.length;D<J;D++){let W=S[D];if(_(W)){let j=A(R),ye=o.get(W).__webglTexture;s.bindTexture(j,ye),y(j),s.unbindTexture()}}}let z=[],st=[];function Fe(R){if(R.samples>0){if(Pe(R)===!1){let{textures:S,width:D,height:J}=R,W=t.COLOR_BUFFER_BIT,j=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=o.get(R),pe=S.length>1;if(pe)for(let Se=0;Se<S.length;Se++)s.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),s.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);s.bindFramebuffer(t.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(R.resolveDepthBuffer){if(R.depthBuffer)W|=t.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)W|=t.STENCIL_BUFFER_BIT}if(pe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ye.__webglColorRenderbuffer[Se]);let rt=o.get(S[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,rt,0)}if(t.blitFramebuffer(0,0,D,J,0,0,D,J,W,t.NEAREST),u===!0){if(z.length=0,st.length=0,z.push(t.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.resolveDepthBuffer===!1)z.push(j),st.push(j),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,st);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,z)}}if(s.bindFramebuffer(t.READ_FRAMEBUFFER,null),s.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),pe)for(let Se=0;Se<S.length;Se++){s.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,ye.__webglColorRenderbuffer[Se]);let rt=o.get(S[Se]).__webglTexture;s.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,rt,0)}s.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&u){let S=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function lt(R){return Math.min(a.maxSamples,R.samples)}function Pe(R){let S=o.get(R);return R.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(R){let S=c.render.frame;if(f.get(R)!==S)f.set(R,S),R.update()}function ke(R,S){let{colorSpace:D,format:J,type:W}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return S;if(D!=="srgb-linear"&&D!=="")if(Ht.getTransfer(D)==="srgb"){if(J!==1023||W!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",D);return S}function O(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)d.width=R.naturalWidth||R.width,d.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)d.width=R.displayWidth,d.height=R.displayHeight;else d.width=R.width,d.height=R.height;return d}this.allocateTextureUnit=de,this.resetTextureUnits=k,this.setTexture2D=ue,this.setTexture2DArray=K,this.setTexture3D=_e,this.setTextureCube=le,this.rebindTextures=tt,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Pe}function w_(t,i){function s(o,a=""){let l,c=Ht.getTransfer(a);if(o===1009)return t.UNSIGNED_BYTE;if(o===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(o===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(o===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(o===1010)return t.BYTE;if(o===1011)return t.SHORT;if(o===1012)return t.UNSIGNED_SHORT;if(o===1013)return t.INT;if(o===1014)return t.UNSIGNED_INT;if(o===1015)return t.FLOAT;if(o===1016)return t.HALF_FLOAT;if(o===1021)return t.ALPHA;if(o===1022)return t.RGB;if(o===1023)return t.RGBA;if(o===1024)return t.LUMINANCE;if(o===1025)return t.LUMINANCE_ALPHA;if(o===1026)return t.DEPTH_COMPONENT;if(o===1027)return t.DEPTH_STENCIL;if(o===1028)return t.RED;if(o===1029)return t.RED_INTEGER;if(o===1030)return t.RG;if(o===1031)return t.RG_INTEGER;if(o===1033)return t.RGBA_INTEGER;if(o===33776||o===33777||o===33778||o===33779)if(c==="srgb")if(l=i.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(o===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=i.get("WEBGL_compressed_texture_s3tc"),l!==null){if(o===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===35840||o===35841||o===35842||o===35843)if(l=i.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(o===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===36196||o===37492||o===37496)if(l=i.get("WEBGL_compressed_texture_etc"),l!==null){if(o===36196||o===37492)return c==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(o===37496)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===37808||o===37809||o===37810||o===37811||o===37812||o===37813||o===37814||o===37815||o===37816||o===37817||o===37818||o===37819||o===37820||o===37821)if(l=i.get("WEBGL_compressed_texture_astc"),l!==null){if(o===37808)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===37809)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===37810)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===37811)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===37812)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===37813)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===37814)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===37815)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===37816)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===37817)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===37818)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===37819)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===37820)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===37821)return c==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===36492||o===36494||o===36495)if(l=i.get("EXT_texture_compression_bptc"),l!==null){if(o===36492)return c==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===36283||o===36284||o===36285||o===36286)if(l=i.get("EXT_texture_compression_rgtc"),l!==null){if(o===36492)return l.COMPRESSED_RED_RGTC1_EXT;if(o===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===1020)return t.UNSIGNED_INT_24_8;return t[o]!==void 0?t[o]:null}return{convert:s}}class Bd extends _n{constructor(t=[]){super();this.isArrayCamera=!0,this.cameras=t}}class Ft extends Wt{constructor(){super();this.isGroup=!0,this.type="Group"}}var T_={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,i,s){let o=null,a=null,l=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(u&&t.hand){l=!0;for(let M of t.hand.values()){let E=i.getJointPose(M,s),_=this._getHandJoint(u,M);if(E!==null)_.matrix.fromArray(E.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=E.radius;_.visible=E!==null}let d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],m=d.position.distanceTo(f.position),p=0.02,x=0.005;if(u.inputState.pinching&&m>p+x)u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!u.inputState.pinching&&m<=p-x)u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(h!==null&&t.gripSpace){if(a=i.getPose(t.gripSpace,s),a!==null){if(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity)h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity);else h.hasLinearVelocity=!1;if(a.angularVelocity)h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity);else h.hasAngularVelocity=!1}}if(c!==null){if(o=i.getPose(t.targetRaySpace,s),o===null&&a!==null)o=a;if(o!==null){if(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity)c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity);else c.hasLinearVelocity=!1;if(o.angularVelocity)c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity);else c.hasAngularVelocity=!1;this.dispatchEvent(T_)}}}if(c!==null)c.visible=o!==null;if(h!==null)h.visible=a!==null;if(u!==null)u.visible=l!==null;return this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let s=new Ft;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`;class kd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){let o=new fn,a=t.properties.get(o);if(a.__webglTexture=i.texture,i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)this.depthNear=i.depthNear,this.depthFar=i.depthFar;this.texture=o}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new gi({vertexShader:A_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ne(new pn(20,20),s)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zd extends Cs{constructor(t,i){super();let s=this,o=null,a=1,l=null,c="local-floor",h=1,u=null,d=null,f=null,m=null,p=null,x=null,M=new kd,E=i.getContextAttributes(),_=null,y=null,A=[],b=[],w=new Ce,X=null,C=new _n;C.viewport=new Vt;let U=new _n;U.viewport=new Vt;let Y=[C,U],I=new Bd,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Me){let Te=A[Me];if(Te===void 0)Te=new Ia,A[Me]=Te;return Te.getTargetRaySpace()},this.getControllerGrip=function(Me){let Te=A[Me];if(Te===void 0)Te=new Ia,A[Me]=Te;return Te.getGripSpace()},this.getHand=function(Me){let Te=A[Me];if(Te===void 0)Te=new Ia,A[Me]=Te;return Te.getHandSpace()};function k(Me){let Te=b.indexOf(Me.inputSource);if(Te===-1)return;let ze=A[Te];if(ze!==void 0)ze.update(Me.inputSource,Me.frame,u||l),ze.dispatchEvent({type:Me.type,data:Me.inputSource})}function de(){o.removeEventListener("select",k),o.removeEventListener("selectstart",k),o.removeEventListener("selectend",k),o.removeEventListener("squeeze",k),o.removeEventListener("squeezestart",k),o.removeEventListener("squeezeend",k),o.removeEventListener("end",de),o.removeEventListener("inputsourceschange",P);for(let Me=0;Me<A.length;Me++){let Te=b[Me];if(Te===null)continue;b[Me]=null,A[Me].disconnect(Te)}F=null,V=null,M.reset(),t.setRenderTarget(_),p=null,m=null,f=null,o=null,y=null,yt.stop(),s.isPresenting=!1,t.setPixelRatio(X),t.setSize(w.width,w.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Me){if(a=Me,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Me){if(c=Me,s.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||l},this.setReferenceSpace=function(Me){u=Me},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return o},this.setSession=async function(Me){if(o=Me,o!==null){if(_=t.getRenderTarget(),o.addEventListener("select",k),o.addEventListener("selectstart",k),o.addEventListener("selectend",k),o.addEventListener("squeeze",k),o.addEventListener("squeezestart",k),o.addEventListener("squeezeend",k),o.addEventListener("end",de),o.addEventListener("inputsourceschange",P),E.xrCompatible!==!0)await i.makeXRCompatible();if(X=t.getPixelRatio(),t.getSize(w),o.renderState.layers===void 0){let Te={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(o,i,Te),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new rs(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil})}else{let Te=null,ze=null,et=null;if(E.depth)et=E.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Te=E.stencil?1027:1026,ze=E.stencil?1020:1014;let Ue={colorFormat:i.RGBA8,depthFormat:et,scaleFactor:a};f=new XRWebGLBinding(o,i),m=f.createProjectionLayer(Ue),o.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new rs(m.textureWidth,m.textureHeight,{format:1023,type:1009,depthTexture:new Lc(m.textureWidth,m.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,l=await o.requestReferenceSpace(c),yt.setContext(o),yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function P(Me){for(let Te=0;Te<Me.removed.length;Te++){let ze=Me.removed[Te],et=b.indexOf(ze);if(et>=0)b[et]=null,A[et].disconnect(ze)}for(let Te=0;Te<Me.added.length;Te++){let ze=Me.added[Te],et=b.indexOf(ze);if(et===-1){for(let ft=0;ft<A.length;ft++)if(ft>=b.length){b.push(ze),et=ft;break}else if(b[ft]===null){b[ft]=ze,et=ft;break}if(et===-1)break}let Ue=A[et];if(Ue)Ue.connect(ze)}}let ue=new B,K=new B;function _e(Me,Te,ze){ue.setFromMatrixPosition(Te.matrixWorld),K.setFromMatrixPosition(ze.matrixWorld);let et=ue.distanceTo(K),Ue=Te.projectionMatrix.elements,ft=ze.projectionMatrix.elements,it=Ue[14]/(Ue[10]-1),tt=Ue[14]/(Ue[10]+1),Ee=(Ue[9]+1)/Ue[5],Ne=(Ue[9]-1)/Ue[5],z=(Ue[8]-1)/Ue[0],st=(ft[8]+1)/ft[0],Fe=it*z,lt=it*st,Pe=et/(-z+st),Mt=Pe*-z;if(Te.matrixWorld.decompose(Me.position,Me.quaternion,Me.scale),Me.translateX(Mt),Me.translateZ(Pe),Me.matrixWorld.compose(Me.position,Me.quaternion,Me.scale),Me.matrixWorldInverse.copy(Me.matrixWorld).invert(),Ue[10]===-1)Me.projectionMatrix.copy(Te.projectionMatrix),Me.projectionMatrixInverse.copy(Te.projectionMatrixInverse);else{let ke=it+Pe,O=tt+Pe,R=Fe-Mt,S=lt+(et-Mt),D=Ee*tt/O*ke,J=Ne*tt/O*ke;Me.projectionMatrix.makePerspective(R,S,D,J,ke,O),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert()}}function le(Me,Te){if(Te===null)Me.matrixWorld.copy(Me.matrix);else Me.matrixWorld.multiplyMatrices(Te.matrixWorld,Me.matrix);Me.matrixWorldInverse.copy(Me.matrixWorld).invert()}this.updateCamera=function(Me){if(o===null)return;let{near:Te,far:ze}=Me;if(M.texture!==null){if(M.depthNear>0)Te=M.depthNear;if(M.depthFar>0)ze=M.depthFar}if(I.near=U.near=C.near=Te,I.far=U.far=C.far=ze,F!==I.near||V!==I.far)o.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,V=I.far;C.layers.mask=Me.layers.mask|2,U.layers.mask=Me.layers.mask|4,I.layers.mask=C.layers.mask|U.layers.mask;let et=Me.parent,Ue=I.cameras;le(I,et);for(let ft=0;ft<Ue.length;ft++)le(Ue[ft],et);if(Ue.length===2)_e(I,C,U);else I.projectionMatrix.copy(C.projectionMatrix);Ve(Me,I,et)};function Ve(Me,Te,ze){if(ze===null)Me.matrix.copy(Te.matrixWorld);else Me.matrix.copy(ze.matrixWorld),Me.matrix.invert(),Me.matrix.multiply(Te.matrixWorld);if(Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.updateMatrixWorld(!0),Me.projectionMatrix.copy(Te.projectionMatrix),Me.projectionMatrixInverse.copy(Te.projectionMatrixInverse),Me.isPerspectiveCamera)Me.fov=pr*2*Math.atan(1/Me.projectionMatrix.elements[5]),Me.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(m===null&&p===null)return;return h},this.setFoveation=function(Me){if(h=Me,m!==null)m.fixedFoveation=Me;if(p!==null&&p.fixedFoveation!==void 0)p.fixedFoveation=Me},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(I)};let We=null;function nt(Me,Te){if(d=Te.getViewerPose(u||l),x=Te,d!==null){let ze=d.views;if(p!==null)t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y);let et=!1;if(ze.length!==I.cameras.length)I.cameras.length=0,et=!0;for(let ft=0;ft<ze.length;ft++){let it=ze[ft],tt=null;if(p!==null)tt=p.getViewport(it);else{let Ne=f.getViewSubImage(m,it);if(tt=Ne.viewport,ft===0)t.setRenderTargetTextures(y,Ne.colorTexture,m.ignoreDepthValues?void 0:Ne.depthStencilTexture),t.setRenderTarget(y)}let Ee=Y[ft];if(Ee===void 0)Ee=new _n,Ee.layers.enable(ft),Ee.viewport=new Vt,Y[ft]=Ee;if(Ee.matrix.fromArray(it.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(it.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(tt.x,tt.y,tt.width,tt.height),ft===0)I.matrix.copy(Ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(et===!0)I.cameras.push(Ee)}let Ue=o.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){let ft=f.getDepthInformation(ze[0]);if(ft&&ft.isValid&&ft.texture)M.init(t,ft,o.renderState)}}for(let ze=0;ze<A.length;ze++){let et=b[ze],Ue=A[ze];if(et!==null&&Ue!==void 0)Ue.update(et,Te,u||l)}if(We)We(Me,Te);if(Te.detectedPlanes)s.dispatchEvent({type:"planesdetected",data:Te});x=null}let yt=new Ad;yt.setAnimationLoop(nt),this.setAnimationLoop=function(Me){We=Me},this.dispose=function(){}}}var Es=new ri,C_=new Tt;function P_(t,i){function s(_,y){if(_.matrixAutoUpdate===!0)_.updateMatrix();y.value.copy(_.matrix)}function o(_,y){if(y.color.getRGB(_.fogColor.value,Sd(t)),y.isFog)_.fogNear.value=y.near,_.fogFar.value=y.far;else if(y.isFogExp2)_.fogDensity.value=y.density}function a(_,y,A,b,w){if(y.isMeshBasicMaterial)l(_,y);else if(y.isMeshLambertMaterial)l(_,y);else if(y.isMeshToonMaterial)l(_,y),m(_,y);else if(y.isMeshPhongMaterial)l(_,y),f(_,y);else if(y.isMeshStandardMaterial){if(l(_,y),p(_,y),y.isMeshPhysicalMaterial)x(_,y,w)}else if(y.isMeshMatcapMaterial)l(_,y),M(_,y);else if(y.isMeshDepthMaterial)l(_,y);else if(y.isMeshDistanceMaterial)l(_,y),E(_,y);else if(y.isMeshNormalMaterial)l(_,y);else if(y.isLineBasicMaterial){if(c(_,y),y.isLineDashedMaterial)h(_,y)}else if(y.isPointsMaterial)u(_,y,A,b);else if(y.isSpriteMaterial)d(_,y);else if(y.isShadowMaterial)_.color.value.copy(y.color),_.opacity.value=y.opacity;else if(y.isShaderMaterial)y.uniformsNeedUpdate=!1}function l(_,y){if(_.opacity.value=y.opacity,y.color)_.diffuse.value.copy(y.color);if(y.emissive)_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity);if(y.map)_.map.value=y.map,s(y.map,_.mapTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,s(y.alphaMap,_.alphaMapTransform);if(y.bumpMap){if(_.bumpMap.value=y.bumpMap,s(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===1)_.bumpScale.value*=-1}if(y.normalMap){if(_.normalMap.value=y.normalMap,s(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===1)_.normalScale.value.negate()}if(y.displacementMap)_.displacementMap.value=y.displacementMap,s(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias;if(y.emissiveMap)_.emissiveMap.value=y.emissiveMap,s(y.emissiveMap,_.emissiveMapTransform);if(y.specularMap)_.specularMap.value=y.specularMap,s(y.specularMap,_.specularMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest;let A=i.get(y),{envMap:b,envMapRotation:w}=A;if(b){if(_.envMap.value=b,Es.copy(w),Es.x*=-1,Es.y*=-1,Es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1)Es.y*=-1,Es.z*=-1;_.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(Es)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio}if(y.lightMap)_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,s(y.lightMap,_.lightMapTransform);if(y.aoMap)_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,s(y.aoMap,_.aoMapTransform)}function c(_,y){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map)_.map.value=y.map,s(y.map,_.mapTransform)}function h(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function u(_,y,A,b){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*A,_.scale.value=b*0.5,y.map)_.map.value=y.map,s(y.map,_.uvTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,s(y.alphaMap,_.alphaMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest}function d(_,y){if(_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map)_.map.value=y.map,s(y.map,_.mapTransform);if(y.alphaMap)_.alphaMap.value=y.alphaMap,s(y.alphaMap,_.alphaMapTransform);if(y.alphaTest>0)_.alphaTest.value=y.alphaTest}function f(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,0.0001)}function m(_,y){if(y.gradientMap)_.gradientMap.value=y.gradientMap}function p(_,y){if(_.metalness.value=y.metalness,y.metalnessMap)_.metalnessMap.value=y.metalnessMap,s(y.metalnessMap,_.metalnessMapTransform);if(_.roughness.value=y.roughness,y.roughnessMap)_.roughnessMap.value=y.roughnessMap,s(y.roughnessMap,_.roughnessMapTransform);if(y.envMap)_.envMapIntensity.value=y.envMapIntensity}function x(_,y,A){if(_.ior.value=y.ior,y.sheen>0){if(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap)_.sheenColorMap.value=y.sheenColorMap,s(y.sheenColorMap,_.sheenColorMapTransform);if(y.sheenRoughnessMap)_.sheenRoughnessMap.value=y.sheenRoughnessMap,s(y.sheenRoughnessMap,_.sheenRoughnessMapTransform)}if(y.clearcoat>0){if(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap)_.clearcoatMap.value=y.clearcoatMap,s(y.clearcoatMap,_.clearcoatMapTransform);if(y.clearcoatRoughnessMap)_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,s(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform);if(y.clearcoatNormalMap){if(_.clearcoatNormalMap.value=y.clearcoatNormalMap,s(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===1)_.clearcoatNormalScale.value.negate()}}if(y.dispersion>0)_.dispersion.value=y.dispersion;if(y.iridescence>0){if(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap)_.iridescenceMap.value=y.iridescenceMap,s(y.iridescenceMap,_.iridescenceMapTransform);if(y.iridescenceThicknessMap)_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,s(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform)}if(y.transmission>0){if(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=A.texture,_.transmissionSamplerSize.value.set(A.width,A.height),y.transmissionMap)_.transmissionMap.value=y.transmissionMap,s(y.transmissionMap,_.transmissionMapTransform);if(_.thickness.value=y.thickness,y.thicknessMap)_.thicknessMap.value=y.thicknessMap,s(y.thicknessMap,_.thicknessMapTransform);_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)}if(y.anisotropy>0){if(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap)_.anisotropyMap.value=y.anisotropyMap,s(y.anisotropyMap,_.anisotropyMapTransform)}if(_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap)_.specularColorMap.value=y.specularColorMap,s(y.specularColorMap,_.specularColorMapTransform);if(y.specularIntensityMap)_.specularIntensityMap.value=y.specularIntensityMap,s(y.specularIntensityMap,_.specularIntensityMapTransform)}function M(_,y){if(y.matcap)_.matcap.value=y.matcap}function E(_,y){let A=i.get(y).light;_.referencePosition.value.setFromMatrixPosition(A.matrixWorld),_.nearDistance.value=A.shadow.camera.near,_.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:a}}function I_(t,i,s,o){let a={},l={},c=[],h=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function u(A,b){let w=b.program;o.uniformBlockBinding(A,w)}function d(A,b){let w=a[A.id];if(w===void 0)M(A),w=f(A),a[A.id]=w,A.addEventListener("dispose",_);let X=b.program;o.updateUBOMapping(A,X);let C=i.render.frame;if(l[A.id]!==C)p(A),l[A.id]=C}function f(A){let b=m();A.__bindingPointIndex=b;let w=t.createBuffer(),{__size:X,usage:C}=A;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,X,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,w),w}function m(){for(let A=0;A<h;A++)if(c.indexOf(A)===-1)return c.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){let b=a[A.id],{uniforms:w,__cache:X}=A;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let C=0,U=w.length;C<U;C++){let Y=Array.isArray(w[C])?w[C]:[w[C]];for(let I=0,F=Y.length;I<F;I++){let V=Y[I];if(x(V,C,I,X)===!0){let k=V.__offset,de=Array.isArray(V.value)?V.value:[V.value],P=0;for(let ue=0;ue<de.length;ue++){let K=de[ue],_e=E(K);if(typeof K==="number"||typeof K==="boolean")V.__data[0]=K,t.bufferSubData(t.UNIFORM_BUFFER,k+P,V.__data);else if(K.isMatrix3)V.__data[0]=K.elements[0],V.__data[1]=K.elements[1],V.__data[2]=K.elements[2],V.__data[3]=0,V.__data[4]=K.elements[3],V.__data[5]=K.elements[4],V.__data[6]=K.elements[5],V.__data[7]=0,V.__data[8]=K.elements[6],V.__data[9]=K.elements[7],V.__data[10]=K.elements[8],V.__data[11]=0;else K.toArray(V.__data,P),P+=_e.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,k,V.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function x(A,b,w,X){let C=A.value,U=b+"_"+w;if(X[U]===void 0){if(typeof C==="number"||typeof C==="boolean")X[U]=C;else X[U]=C.clone();return!0}else{let Y=X[U];if(typeof C==="number"||typeof C==="boolean"){if(Y!==C)return X[U]=C,!0}else if(Y.equals(C)===!1)return Y.copy(C),!0}return!1}function M(A){let b=A.uniforms,w=0,X=16;for(let U=0,Y=b.length;U<Y;U++){let I=Array.isArray(b[U])?b[U]:[b[U]];for(let F=0,V=I.length;F<V;F++){let k=I[F],de=Array.isArray(k.value)?k.value:[k.value];for(let P=0,ue=de.length;P<ue;P++){let K=de[P],_e=E(K),le=w%X,Ve=le%_e.boundary,We=le+Ve;if(w+=Ve,We!==0&&X-We<_e.storage)w+=X-We;k.__data=new Float32Array(_e.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=w,w+=_e.storage}}}let C=w%X;if(C>0)w+=X-C;return A.__size=w,A.__cache={},this}function E(A){let b={boundary:0,storage:0};if(typeof A==="number"||typeof A==="boolean")b.boundary=4,b.storage=4;else if(A.isVector2)b.boundary=8,b.storage=8;else if(A.isVector3||A.isColor)b.boundary=16,b.storage=12;else if(A.isVector4)b.boundary=16,b.storage=16;else if(A.isMatrix3)b.boundary=48,b.storage=48;else if(A.isMatrix4)b.boundary=64,b.storage=64;else if(A.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A);return b}function _(A){let b=A.target;b.removeEventListener("dispose",_);let w=c.indexOf(b.__bindingPointIndex);c.splice(w,1),t.deleteBuffer(a[b.id]),delete a[b.id],delete l[b.id]}function y(){for(let A in a)t.deleteBuffer(a[A]);c=[],a={},l={}}return{bind:u,update:d,dispose:y}}class Fc{constructor(t={}){let{canvas:i=Np(),context:s=null,depth:o=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=l;let x=new Uint32Array(4),M=new Int32Array(4),E=null,_=null,y=[],A=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let b=this,w=!1,X=0,C=0,U=null,Y=-1,I=null,F=new Vt,V=new Vt,k=null,de=new Le(0),P=0,{width:ue,height:K}=i,_e=1,le=null,Ve=null,We=new Vt(0,0,ue,K),nt=new Vt(0,0,ue,K),yt=!1,Me=new ka,Te=!1,ze=!1,et=new Tt,Ue=new Tt,ft=new B,it=new Vt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ne(){return U===null?_e:1}let z=s;function st(L,se){return i.getContext(L,se)}try{let L={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in i)i.setAttribute("data-engine","three.js r170");if(i.addEventListener("webglcontextlost",xe,!1),i.addEventListener("webglcontextrestored",be,!1),i.addEventListener("webglcontextcreationerror",Ze,!1),z===null){if(z=st("webgl2",L),z===null)if(st("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Fe,lt,Pe,Mt,ke,O,R,S,D,J,W,j,ye,pe,Se,rt,Re,De,Ke,ht,Xe,ut,gt,Rt;function q(){if(Fe=new qg(z),Fe.init(),ut=new w_(z,Fe),lt=new zg(z,Fe,t,ut),Pe=new b_(z,Fe),lt.reverseDepthBuffer&&m)Pe.buffers.depth.setReversed(!0);Mt=new $g(z),ke=new c_,O=new S_(z,Fe,Pe,ke,lt,ut,Mt),R=new Wg(b),S=new Yg(b),D=new i0(z),gt=new Bg(z,D),J=new Zg(z,D,Mt,gt),W=new jg(z,J,D,Mt),Ke=new Jg(z,lt,O),rt=new Gg(ke),j=new l_(b,R,S,Fe,lt,gt,rt),ye=new P_(b,ke),pe=new u_,Se=new y_(Fe),De=new Hg(b,R,S,Pe,W,p,h),Re=new M_(b,W,lt),Rt=new I_(z,Mt,lt,Pe),ht=new kg(z,Fe,Mt),Xe=new Kg(z,Fe,Mt),Mt.programs=j.programs,b.capabilities=lt,b.extensions=Fe,b.properties=ke,b.renderLists=pe,b.shadowMap=Re,b.state=Pe,b.info=Mt}q();let Ie=new zd(b,z);this.xr=Ie,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let L=Fe.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=Fe.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(L){if(L===void 0)return;_e=L,this.setSize(ue,K,!1)},this.getSize=function(L){return L.set(ue,K)},this.setSize=function(L,se,ce=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ue=L,K=se,i.width=Math.floor(L*_e),i.height=Math.floor(se*_e),ce===!0)i.style.width=L+"px",i.style.height=se+"px";this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(ue*_e,K*_e).floor()},this.setDrawingBufferSize=function(L,se,ce){ue=L,K=se,_e=ce,i.width=Math.floor(L*ce),i.height=Math.floor(se*ce),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(We)},this.setViewport=function(L,se,ce,he){if(L.isVector4)We.set(L.x,L.y,L.z,L.w);else We.set(L,se,ce,he);Pe.viewport(F.copy(We).multiplyScalar(_e).round())},this.getScissor=function(L){return L.copy(nt)},this.setScissor=function(L,se,ce,he){if(L.isVector4)nt.set(L.x,L.y,L.z,L.w);else nt.set(L,se,ce,he);Pe.scissor(V.copy(nt).multiplyScalar(_e).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(L){Pe.setScissorTest(yt=L)},this.setOpaqueSort=function(L){le=L},this.setTransparentSort=function(L){Ve=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(L=!0,se=!0,ce=!0){let he=0;if(L){let ie=!1;if(U!==null){let Oe=U.texture.format;ie=Oe===1033||Oe===1031||Oe===1029}if(ie){let Oe=U.texture.type,$e=Oe===1009||Oe===1014||Oe===1012||Oe===1020||Oe===1017||Oe===1018,pt=De.getClearColor(),at=De.getClearAlpha(),{r:vt,g:je,b:ct}=pt;if($e)x[0]=vt,x[1]=je,x[2]=ct,x[3]=at,z.clearBufferuiv(z.COLOR,0,x);else M[0]=vt,M[1]=je,M[2]=ct,M[3]=at,z.clearBufferiv(z.COLOR,0,M)}else he|=z.COLOR_BUFFER_BIT}if(se)he|=z.DEPTH_BUFFER_BIT;if(ce)he|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);z.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xe,!1),i.removeEventListener("webglcontextrestored",be,!1),i.removeEventListener("webglcontextcreationerror",Ze,!1),pe.dispose(),Se.dispose(),ke.dispose(),R.dispose(),S.dispose(),W.dispose(),gt.dispose(),Rt.dispose(),j.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",tn),Ie.removeEventListener("sessionend",an),Qn.stop()};function xe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let L=Mt.autoReset,se=Re.enabled,ce=Re.autoUpdate,he=Re.needsUpdate,ie=Re.type;q(),Mt.autoReset=L,Re.enabled=se,Re.autoUpdate=ce,Re.needsUpdate=he,Re.type=ie}function Ze(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ge(L){let se=L.target;se.removeEventListener("dispose",Ge),Ye(se)}function Ye(L){ot(L),ke.remove(L)}function ot(L){let se=ke.get(L).programs;if(se!==void 0){if(se.forEach(function(ce){j.releaseProgram(ce)}),L.isShaderMaterial)j.releaseShaderCache(L)}}this.renderBufferDirect=function(L,se,ce,he,ie,Oe){if(se===null)se=tt;let $e=ie.isMesh&&ie.matrixWorld.determinant()<0,pt=al(L,se,ce,he,ie);Pe.setMaterial(he,$e);let at=ce.index,vt=1;if(he.wireframe===!0){if(at=J.getWireframeAttribute(ce),at===void 0)return;vt=2}let je=ce.drawRange,ct=ce.attributes.position,Nt=je.start*vt,Ot=(je.start+je.count)*vt;if(Oe!==null)Nt=Math.max(Nt,Oe.start*vt),Ot=Math.min(Ot,(Oe.start+Oe.count)*vt);if(at!==null)Nt=Math.max(Nt,0),Ot=Math.min(Ot,at.count);else if(ct!==void 0&&ct!==null)Nt=Math.max(Nt,0),Ot=Math.min(Ot,ct.count);let Ct=Ot-Nt;if(Ct<0||Ct===1/0)return;gt.setup(ie,he,pt,ce,at);let En,zt=ht;if(at!==null)En=D.get(at),zt=Xe,zt.setIndex(En);if(ie.isMesh)if(he.wireframe===!0)Pe.setLineWidth(he.wireframeLinewidth*Ne()),zt.setMode(z.LINES);else zt.setMode(z.TRIANGLES);else if(ie.isLine){let _t=he.linewidth;if(_t===void 0)_t=1;if(Pe.setLineWidth(_t*Ne()),ie.isLineSegments)zt.setMode(z.LINES);else if(ie.isLineLoop)zt.setMode(z.LINE_LOOP);else zt.setMode(z.LINE_STRIP)}else if(ie.isPoints)zt.setMode(z.POINTS);else if(ie.isSprite)zt.setMode(z.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)zt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(!Fe.get("WEBGL_multi_draw")){let{_multiDrawStarts:_t,_multiDrawCounts:Xn,_multiDrawCount:Gt}=ie,un=at?D.get(at).bytesPerElement:1,kn=ke.get(he).currentProgram.getUniforms();for(let Cn=0;Cn<Gt;Cn++)kn.setValue(z,"_gl_DrawID",Cn),zt.render(_t[Cn]/un,Xn[Cn])}else zt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)zt.renderInstances(Nt,Ct,ie.count);else if(ce.isInstancedBufferGeometry){let _t=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Xn=Math.min(ce.instanceCount,_t);zt.renderInstances(Nt,Ct,Xn)}else zt.render(Nt,Ct)};function At(L,se,ce){if(L.transparent===!0&&L.side===2&&L.forceSinglePass===!1)L.side=1,L.needsUpdate=!0,ps(L,se,ce),L.side=0,L.needsUpdate=!0,ps(L,se,ce),L.side=2;else ps(L,se,ce)}this.compile=function(L,se,ce=null){if(ce===null)ce=L;if(_=Se.get(ce),_.init(se),A.push(_),ce.traverseVisible(function(ie){if(ie.isLight&&ie.layers.test(se.layers)){if(_.pushLight(ie),ie.castShadow)_.pushShadow(ie)}}),L!==ce)L.traverseVisible(function(ie){if(ie.isLight&&ie.layers.test(se.layers)){if(_.pushLight(ie),ie.castShadow)_.pushShadow(ie)}});_.setupLights();let he=new Set;return L.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Oe=ie.material;if(Oe)if(Array.isArray(Oe))for(let $e=0;$e<Oe.length;$e++){let pt=Oe[$e];At(pt,ce,ie),he.add(pt)}else At(Oe,ce,ie),he.add(Oe)}),A.pop(),_=null,he},this.compileAsync=function(L,se,ce=null){let he=this.compile(L,se,ce);return new Promise((ie)=>{function Oe(){if(he.forEach(function($e){if(ke.get($e).currentProgram.isReady())he.delete($e)}),he.size===0){ie(L);return}setTimeout(Oe,10)}if(Fe.get("KHR_parallel_shader_compile")!==null)Oe();else setTimeout(Oe,10)})};let St=null;function en(L){if(St)St(L)}function tn(){Qn.stop()}function an(){Qn.start()}let Qn=new Ad;if(Qn.setAnimationLoop(en),typeof self<"u")Qn.setContext(self);this.setAnimationLoop=function(L){St=L,Ie.setAnimationLoop(L),L===null?Qn.stop():Qn.start()},Ie.addEventListener("sessionstart",tn),Ie.addEventListener("sessionend",an),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(se.parent===null&&se.matrixWorldAutoUpdate===!0)se.updateMatrixWorld();if(Ie.enabled===!0&&Ie.isPresenting===!0){if(Ie.cameraAutoUpdate===!0)Ie.updateCamera(se);se=Ie.getCamera()}if(L.isScene===!0)L.onBeforeRender(b,L,se,U);if(_=Se.get(L,A.length),_.init(se),A.push(_),Ue.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Me.setFromProjectionMatrix(Ue),ze=this.localClippingEnabled,Te=rt.init(this.clippingPlanes,ze),E=pe.get(L,y.length),E.init(),y.push(E),Ie.enabled===!0&&Ie.isPresenting===!0){let Oe=b.xr.getDepthSensingMesh();if(Oe!==null)fs(Oe,se,-1/0,b.sortObjects)}if(fs(L,se,0,b.sortObjects),E.finish(),b.sortObjects===!0)E.sort(le,Ve);if(Ee=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Ee)De.addToRenderList(E,L);if(this.info.render.frame++,Te===!0)rt.beginShadows();let ce=_.state.shadowsArray;if(Re.render(ce,L,se),Te===!0)rt.endShadows();if(this.info.autoReset===!0)this.info.reset();let he=E.opaque,ie=E.transmissive;if(_.setupLights(),se.isArrayCamera){let Oe=se.cameras;if(ie.length>0)for(let $e=0,pt=Oe.length;$e<pt;$e++){let at=Oe[$e];Gi(he,ie,L,at)}if(Ee)De.render(L);for(let $e=0,pt=Oe.length;$e<pt;$e++){let at=Oe[$e];Us(E,L,at,at.viewport)}}else{if(ie.length>0)Gi(he,ie,L,se);if(Ee)De.render(L);Us(E,L,se)}if(U!==null)O.updateMultisampleRenderTarget(U),O.updateRenderTargetMipmap(U);if(L.isScene===!0)L.onAfterRender(b,L,se);if(gt.resetDefaultState(),Y=-1,I=null,A.pop(),A.length>0){if(_=A[A.length-1],Te===!0)rt.setGlobalState(b.clippingPlanes,_.state.camera)}else _=null;if(y.pop(),y.length>0)E=y[y.length-1];else E=null};function fs(L,se,ce,he){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(se)}else if(L.isLight){if(_.pushLight(L),L.castShadow)_.pushShadow(L)}else if(L.isSprite){if(!L.frustumCulled||Me.intersectsSprite(L)){if(he)it.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ue);let $e=W.update(L),pt=L.material;if(pt.visible)E.push(L,$e,pt,ce,it.z,null)}}else if(L.isMesh||L.isLine||L.isPoints){if(!L.frustumCulled||Me.intersectsObject(L)){let $e=W.update(L),pt=L.material;if(he){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();it.copy(L.boundingSphere.center)}else{if($e.boundingSphere===null)$e.computeBoundingSphere();it.copy($e.boundingSphere.center)}it.applyMatrix4(L.matrixWorld).applyMatrix4(Ue)}if(Array.isArray(pt)){let at=$e.groups;for(let vt=0,je=at.length;vt<je;vt++){let ct=at[vt],Nt=pt[ct.materialIndex];if(Nt&&Nt.visible)E.push(L,$e,Nt,ce,it.z,ct)}}else if(pt.visible)E.push(L,$e,pt,ce,it.z,null)}}}let Oe=L.children;for(let $e=0,pt=Oe.length;$e<pt;$e++)fs(Oe[$e],se,ce,he)}function Us(L,se,ce,he){let{opaque:ie,transmissive:Oe,transparent:$e}=L;if(_.setupLightsView(ce),Te===!0)rt.setGlobalState(b.clippingPlanes,ce);if(he)Pe.viewport(F.copy(he));if(ie.length>0)Hs(ie,se,ce);if(Oe.length>0)Hs(Oe,se,ce);if($e.length>0)Hs($e,se,ce);Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Gi(L,se,ce,he){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[he.id]===void 0)_.state.transmissionRenderTarget[he.id]=new rs(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace});let Oe=_.state.transmissionRenderTarget[he.id],$e=he.viewport||F;Oe.setSize($e.z,$e.w);let pt=b.getRenderTarget();if(b.setRenderTarget(Oe),b.getClearColor(de),P=b.getClearAlpha(),P<1)b.setClearColor(16777215,0.5);if(b.clear(),Ee)De.render(ce);let at=b.toneMapping;b.toneMapping=0;let vt=he.viewport;if(he.viewport!==void 0)he.viewport=void 0;if(_.setupLightsView(he),Te===!0)rt.setGlobalState(b.clippingPlanes,he);if(Hs(L,ce,he),O.updateMultisampleRenderTarget(Oe),O.updateRenderTargetMipmap(Oe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ct=0,Nt=se.length;ct<Nt;ct++){let Ot=se[ct],{object:Ct,geometry:En,material:zt,group:_t}=Ot;if(zt.side===2&&Ct.layers.test(he.layers)){let Xn=zt.side;zt.side=1,zt.needsUpdate=!0,Ro(Ct,ce,he,En,zt,_t),zt.side=Xn,zt.needsUpdate=!0,je=!0}}if(je===!0)O.updateMultisampleRenderTarget(Oe),O.updateRenderTargetMipmap(Oe)}if(b.setRenderTarget(pt),b.setClearColor(de,P),vt!==void 0)he.viewport=vt;b.toneMapping=at}function Hs(L,se,ce){let he=se.isScene===!0?se.overrideMaterial:null;for(let ie=0,Oe=L.length;ie<Oe;ie++){let $e=L[ie],{object:pt,geometry:at}=$e,vt=he===null?$e.material:he,je=$e.group;if(pt.layers.test(ce.layers))Ro(pt,se,ce,at,vt,je)}}function Ro(L,se,ce,he,ie,Oe){if(L.onBeforeRender(b,se,ce,he,ie,Oe),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ie.onBeforeRender(b,se,ce,he,L,Oe),ie.transparent===!0&&ie.side===2&&ie.forceSinglePass===!1)ie.side=1,ie.needsUpdate=!0,b.renderBufferDirect(ce,se,he,ie,L,Oe),ie.side=0,ie.needsUpdate=!0,b.renderBufferDirect(ce,se,he,ie,L,Oe),ie.side=2;else b.renderBufferDirect(ce,se,he,ie,L,Oe);L.onAfterRender(b,se,ce,he,ie,Oe)}function ps(L,se,ce){if(se.isScene!==!0)se=tt;let he=ke.get(L),ie=_.state.lights,Oe=_.state.shadowsArray,$e=ie.state.version,pt=j.getParameters(L,ie.state,Oe,se,ce),at=j.getProgramCacheKey(pt),vt=he.programs;if(he.environment=L.isMeshStandardMaterial?se.environment:null,he.fog=se.fog,he.envMap=(L.isMeshStandardMaterial?S:R).get(L.envMap||he.environment),he.envMapRotation=he.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,vt===void 0)L.addEventListener("dispose",Ge),vt=new Map,he.programs=vt;let je=vt.get(at);if(je!==void 0){if(he.currentProgram===je&&he.lightsStateVersion===$e)return Co(L,pt),je}else pt.uniforms=j.getUniforms(L),L.onBeforeCompile(pt,b),je=j.acquireProgram(pt,at),vt.set(at,je),he.uniforms=pt.uniforms;let ct=he.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)ct.clippingPlanes=rt.uniform;if(Co(L,pt),he.needsLights=ms(L),he.lightsStateVersion=$e,he.needsLights)ct.ambientLightColor.value=ie.state.ambient,ct.lightProbe.value=ie.state.probe,ct.directionalLights.value=ie.state.directional,ct.directionalLightShadows.value=ie.state.directionalShadow,ct.spotLights.value=ie.state.spot,ct.spotLightShadows.value=ie.state.spotShadow,ct.rectAreaLights.value=ie.state.rectArea,ct.ltc_1.value=ie.state.rectAreaLTC1,ct.ltc_2.value=ie.state.rectAreaLTC2,ct.pointLights.value=ie.state.point,ct.pointLightShadows.value=ie.state.pointShadow,ct.hemisphereLights.value=ie.state.hemi,ct.directionalShadowMap.value=ie.state.directionalShadowMap,ct.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ct.spotShadowMap.value=ie.state.spotShadowMap,ct.spotLightMatrix.value=ie.state.spotLightMatrix,ct.spotLightMap.value=ie.state.spotLightMap,ct.pointShadowMap.value=ie.state.pointShadowMap,ct.pointShadowMatrix.value=ie.state.pointShadowMatrix;return he.currentProgram=je,he.uniformsList=null,je}function Sr(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=so.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function Co(L,se){let ce=ke.get(L);ce.outputColorSpace=se.outputColorSpace,ce.batching=se.batching,ce.batchingColor=se.batchingColor,ce.instancing=se.instancing,ce.instancingColor=se.instancingColor,ce.instancingMorph=se.instancingMorph,ce.skinning=se.skinning,ce.morphTargets=se.morphTargets,ce.morphNormals=se.morphNormals,ce.morphColors=se.morphColors,ce.morphTargetsCount=se.morphTargetsCount,ce.numClippingPlanes=se.numClippingPlanes,ce.numIntersection=se.numClipIntersection,ce.vertexAlphas=se.vertexAlphas,ce.vertexTangents=se.vertexTangents,ce.toneMapping=se.toneMapping}function al(L,se,ce,he,ie){if(se.isScene!==!0)se=tt;O.resetTextureUnits();let Oe=se.fog,$e=he.isMeshStandardMaterial?se.environment:null,pt=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:"srgb-linear",at=(he.isMeshStandardMaterial?S:R).get(he.envMap||$e),vt=he.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,je=!!ce.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),ct=!!ce.morphAttributes.position,Nt=!!ce.morphAttributes.normal,Ot=!!ce.morphAttributes.color,Ct=0;if(he.toneMapped){if(U===null||U.isXRRenderTarget===!0)Ct=b.toneMapping}let En=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,zt=En!==void 0?En.length:0,_t=ke.get(he),Xn=_.state.lights;if(Te===!0){if(ze===!0||L!==I){let Pn=L===I&&he.id===Y;rt.setState(he,L,Pn)}}let Gt=!1;if(he.version===_t.__version){if(_t.needsLights&&_t.lightsStateVersion!==Xn.state.version)Gt=!0;else if(_t.outputColorSpace!==pt)Gt=!0;else if(ie.isBatchedMesh&&_t.batching===!1)Gt=!0;else if(!ie.isBatchedMesh&&_t.batching===!0)Gt=!0;else if(ie.isBatchedMesh&&_t.batchingColor===!0&&ie.colorTexture===null)Gt=!0;else if(ie.isBatchedMesh&&_t.batchingColor===!1&&ie.colorTexture!==null)Gt=!0;else if(ie.isInstancedMesh&&_t.instancing===!1)Gt=!0;else if(!ie.isInstancedMesh&&_t.instancing===!0)Gt=!0;else if(ie.isSkinnedMesh&&_t.skinning===!1)Gt=!0;else if(!ie.isSkinnedMesh&&_t.skinning===!0)Gt=!0;else if(ie.isInstancedMesh&&_t.instancingColor===!0&&ie.instanceColor===null)Gt=!0;else if(ie.isInstancedMesh&&_t.instancingColor===!1&&ie.instanceColor!==null)Gt=!0;else if(ie.isInstancedMesh&&_t.instancingMorph===!0&&ie.morphTexture===null)Gt=!0;else if(ie.isInstancedMesh&&_t.instancingMorph===!1&&ie.morphTexture!==null)Gt=!0;else if(_t.envMap!==at)Gt=!0;else if(he.fog===!0&&_t.fog!==Oe)Gt=!0;else if(_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==rt.numPlanes||_t.numIntersection!==rt.numIntersection))Gt=!0;else if(_t.vertexAlphas!==vt)Gt=!0;else if(_t.vertexTangents!==je)Gt=!0;else if(_t.morphTargets!==ct)Gt=!0;else if(_t.morphNormals!==Nt)Gt=!0;else if(_t.morphColors!==Ot)Gt=!0;else if(_t.toneMapping!==Ct)Gt=!0;else if(_t.morphTargetsCount!==zt)Gt=!0}else Gt=!0,_t.__version=he.version;let un=_t.currentProgram;if(Gt===!0)un=ps(he,se,ie);let kn=!1,Cn=!1,Wi=!1,jt=un.getUniforms(),Yn=_t.uniforms;if(Pe.useProgram(un.program))kn=!0,Cn=!0,Wi=!0;if(he.id!==Y)Y=he.id,Cn=!0;if(kn||I!==L){if(Pe.buffers.depth.getReversed())et.copy(L.projectionMatrix),Up(et),Hp(et),jt.setValue(z,"projectionMatrix",et);else jt.setValue(z,"projectionMatrix",L.projectionMatrix);jt.setValue(z,"viewMatrix",L.matrixWorldInverse);let ei=jt.map.cameraPosition;if(ei!==void 0)ei.setValue(z,ft.setFromMatrixPosition(L.matrixWorld));if(lt.logarithmicDepthBuffer)jt.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)jt.setValue(z,"isOrthographic",L.isOrthographicCamera===!0);if(I!==L)I=L,Cn=!0,Wi=!0}if(ie.isSkinnedMesh){jt.setOptional(z,ie,"bindMatrix"),jt.setOptional(z,ie,"bindMatrixInverse");let Pn=ie.skeleton;if(Pn){if(Pn.boneTexture===null)Pn.computeBoneTexture();jt.setValue(z,"boneTexture",Pn.boneTexture,O)}}if(ie.isBatchedMesh){if(jt.setOptional(z,ie,"batchingTexture"),jt.setValue(z,"batchingTexture",ie._matricesTexture,O),jt.setOptional(z,ie,"batchingIdTexture"),jt.setValue(z,"batchingIdTexture",ie._indirectTexture,O),jt.setOptional(z,ie,"batchingColorTexture"),ie._colorsTexture!==null)jt.setValue(z,"batchingColorTexture",ie._colorsTexture,O)}let Mi=ce.morphAttributes;if(Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)Ke.update(ie,ce,un);if(Cn||_t.receiveShadow!==ie.receiveShadow)_t.receiveShadow=ie.receiveShadow,jt.setValue(z,"receiveShadow",ie.receiveShadow);if(he.isMeshGouraudMaterial&&he.envMap!==null)Yn.envMap.value=at,Yn.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1;if(he.isMeshStandardMaterial&&he.envMap===null&&se.environment!==null)Yn.envMapIntensity.value=se.environmentIntensity;if(Cn){if(jt.setValue(z,"toneMappingExposure",b.toneMappingExposure),_t.needsLights)ll(Yn,Wi);if(Oe&&he.fog===!0)ye.refreshFogUniforms(Yn,Oe);ye.refreshMaterialUniforms(Yn,he,_e,K,_.state.transmissionRenderTarget[L.id]),so.upload(z,Sr(_t),Yn,O)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0)so.upload(z,Sr(_t),Yn,O),he.uniformsNeedUpdate=!1;if(he.isSpriteMaterial)jt.setValue(z,"center",ie.center);if(jt.setValue(z,"modelViewMatrix",ie.modelViewMatrix),jt.setValue(z,"normalMatrix",ie.normalMatrix),jt.setValue(z,"modelMatrix",ie.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let Pn=he.uniformsGroups;for(let ei=0,qn=Pn.length;ei<qn;ei++){let Bs=Pn[ei];Rt.update(Bs,un),Rt.bind(Bs,un)}}return un}function ll(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function ms(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}if(this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,se,ce){ke.get(L.texture).__webglTexture=se,ke.get(L.depthTexture).__webglTexture=ce;let he=ke.get(L);if(he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=ce===void 0,!he.__autoAllocateDepthBuffer){if(Fe.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(L,se){let ce=ke.get(L);ce.__webglFramebuffer=se,ce.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(L,se=0,ce=0){U=L,X=se,C=ce;let he=!0,ie=null,Oe=!1,$e=!1;if(L){let at=ke.get(L);if(at.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(z.FRAMEBUFFER,null),he=!1;else if(at.__webglFramebuffer===void 0)O.setupRenderTarget(L);else if(at.__hasExternalTextures)O.rebindTextures(L,ke.get(L.texture).__webglTexture,ke.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ct=L.depthTexture;if(at.__boundDepthTexture!==ct){if(ct!==null&&ke.has(ct)&&(L.width!==ct.image.width||L.height!==ct.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(L)}}let vt=L.texture;if(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)$e=!0;let je=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(je[se]))ie=je[se][ce];else ie=je[se];Oe=!0}else if(L.samples>0&&O.useMultisampledRTT(L)===!1)ie=ke.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(je))ie=je[ce];else ie=je;F.copy(L.viewport),V.copy(L.scissor),k=L.scissorTest}else F.copy(We).multiplyScalar(_e).floor(),V.copy(nt).multiplyScalar(_e).floor(),k=yt;if(Pe.bindFramebuffer(z.FRAMEBUFFER,ie)&&he)Pe.drawBuffers(L,ie);if(Pe.viewport(F),Pe.scissor(V),Pe.setScissorTest(k),Oe){let at=ke.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+se,at.__webglTexture,ce)}else if($e){let at=ke.get(L.texture),vt=se||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,at.__webglTexture,ce||0,vt)}Y=-1},this.readRenderTargetPixels=function(L,se,ce,he,ie,Oe,$e){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&$e!==void 0)pt=pt[$e];if(pt){Pe.bindFramebuffer(z.FRAMEBUFFER,pt);try{let at=L.texture,{format:vt,type:je}=at;if(!lt.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(se>=0&&se<=L.width-he&&(ce>=0&&ce<=L.height-ie))z.readPixels(se,ce,he,ie,ut.convert(vt),ut.convert(je),Oe)}finally{let at=U!==null?ke.get(U).__webglFramebuffer:null;Pe.bindFramebuffer(z.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(L,se,ce,he,ie,Oe,$e){if(!(L&&L.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=ke.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&$e!==void 0)pt=pt[$e];if(pt){let at=L.texture,{format:vt,type:je}=at;if(!lt.textureFormatReadable(vt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(je))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=L.width-he&&(ce>=0&&ce<=L.height-ie)){Pe.bindFramebuffer(z.FRAMEBUFFER,pt);let ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.bufferData(z.PIXEL_PACK_BUFFER,Oe.byteLength,z.STREAM_READ),z.readPixels(se,ce,he,ie,ut.convert(vt),ut.convert(je),0);let Nt=U!==null?ke.get(U).__webglFramebuffer:null;Pe.bindFramebuffer(z.FRAMEBUFFER,Nt);let Ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Op(z,Ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Oe),z.deleteBuffer(ct),z.deleteSync(Ot),Oe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,se=null,ce=0){if(L.isTexture!==!0)eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1];let he=Math.pow(2,-ce),ie=Math.floor(L.image.width*he),Oe=Math.floor(L.image.height*he),$e=se!==null?se.x:0,pt=se!==null?se.y:0;O.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,ce,0,0,$e,pt,ie,Oe),Pe.unbindTexture()},this.copyTextureToTexture=function(L,se,ce=null,he=null,ie=0){if(L.isTexture!==!0)eo("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,L=arguments[1],se=arguments[2],ie=arguments[3]||0,ce=null;let Oe,$e,pt,at,vt,je,ct,Nt,Ot,Ct=L.isCompressedTexture?L.mipmaps[ie]:L.image;if(ce!==null)Oe=ce.max.x-ce.min.x,$e=ce.max.y-ce.min.y,pt=ce.isBox3?ce.max.z-ce.min.z:1,at=ce.min.x,vt=ce.min.y,je=ce.isBox3?ce.min.z:0;else Oe=Ct.width,$e=Ct.height,pt=Ct.depth||1,at=0,vt=0,je=0;if(he!==null)ct=he.x,Nt=he.y,Ot=he.z;else ct=0,Nt=0,Ot=0;let En=ut.convert(se.format),zt=ut.convert(se.type),_t;if(se.isData3DTexture)O.setTexture3D(se,0),_t=z.TEXTURE_3D;else if(se.isDataArrayTexture||se.isCompressedArrayTexture)O.setTexture2DArray(se,0),_t=z.TEXTURE_2D_ARRAY;else O.setTexture2D(se,0),_t=z.TEXTURE_2D;z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,se.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,se.unpackAlignment);let Xn=z.getParameter(z.UNPACK_ROW_LENGTH),Gt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),un=z.getParameter(z.UNPACK_SKIP_PIXELS),kn=z.getParameter(z.UNPACK_SKIP_ROWS),Cn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,at),z.pixelStorei(z.UNPACK_SKIP_ROWS,vt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,je);let Wi=L.isDataArrayTexture||L.isData3DTexture,jt=se.isDataArrayTexture||se.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Yn=ke.get(L),Mi=ke.get(se),Pn=ke.get(Yn.__renderTarget),ei=ke.get(Mi.__renderTarget);Pe.bindFramebuffer(z.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let qn=0;qn<pt;qn++){if(Wi)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(L).__webglTexture,ie,je+qn);if(L.isDepthTexture){if(jt)z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(se).__webglTexture,ie,Ot+qn);z.blitFramebuffer(at,vt,Oe,$e,ct,Nt,Oe,$e,z.DEPTH_BUFFER_BIT,z.NEAREST)}else if(jt)z.copyTexSubImage3D(_t,ie,ct,Nt,Ot+qn,at,vt,Oe,$e);else z.copyTexSubImage2D(_t,ie,ct,Nt,Ot+qn,at,vt,Oe,$e)}Pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(jt)if(L.isDataTexture||L.isData3DTexture)z.texSubImage3D(_t,ie,ct,Nt,Ot,Oe,$e,pt,En,zt,Ct.data);else if(se.isCompressedArrayTexture)z.compressedTexSubImage3D(_t,ie,ct,Nt,Ot,Oe,$e,pt,En,Ct.data);else z.texSubImage3D(_t,ie,ct,Nt,Ot,Oe,$e,pt,En,zt,Ct);else if(L.isDataTexture)z.texSubImage2D(z.TEXTURE_2D,ie,ct,Nt,Oe,$e,En,zt,Ct.data);else if(L.isCompressedTexture)z.compressedTexSubImage2D(z.TEXTURE_2D,ie,ct,Nt,Ct.width,Ct.height,En,Ct.data);else z.texSubImage2D(z.TEXTURE_2D,ie,ct,Nt,Oe,$e,En,zt,Ct);if(z.pixelStorei(z.UNPACK_ROW_LENGTH,Xn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,un),z.pixelStorei(z.UNPACK_SKIP_ROWS,kn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Cn),ie===0&&se.generateMipmaps)z.generateMipmap(_t);Pe.unbindTexture()},this.copyTextureToTexture3D=function(L,se,ce=null,he=null,ie=0){if(L.isTexture!==!0)eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,he=arguments[1]||null,L=arguments[2],se=arguments[3],ie=arguments[4]||0;return eo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,se,ce,he,ie)},this.initRenderTarget=function(L){if(ke.get(L).__webglFramebuffer===void 0)O.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)O.setTextureCube(L,0);else if(L.isData3DTexture)O.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)O.setTexture2DArray(L,0);else O.setTexture2D(L,0);Pe.unbindTexture()},this.resetState=function(){X=0,C=0,U=null,Pe.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ht._getUnpackColorSpace()}}class Ga{constructor(t,i=1,s=1000){this.isFog=!0,this.name="",this.color=new Le(t),this.near=i,this.far=s}clone(){return new Ga(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class yo extends Wt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){if(super.copy(t,i),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);if(this.fog!==null)i.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)i.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)i.object.backgroundIntensity=this.backgroundIntensity;if(i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)i.object.environmentIntensity=this.environmentIntensity;return i.object.environmentRotation=this.environmentRotation.toArray(),i}}class _o{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let o=0,a=this.stride;o<a;o++)this.array[t+o]=i.array[s+o];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=si();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=si();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Nn=new B;class Ts{constructor(t,i,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix4(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyNormalMatrix(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.transformDirection(t),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];if(this.normalized)s=mi(s,this.array);return s}setComponent(t,i,s){if(this.normalized)s=Jt(s,this.array);return this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){if(this.normalized)i=Jt(i,this.array);return this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){if(this.normalized)i=Jt(i,this.array);return this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){if(this.normalized)i=Jt(i,this.array);return this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){if(this.normalized)i=Jt(i,this.array);return this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];if(this.normalized)i=mi(i,this.array);return i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)i=mi(i,this.array);return i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)i=mi(i,this.array);return i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)i=mi(i,this.array);return i}setXY(t,i,s){if(t=t*this.data.stride+this.offset,this.normalized)i=Jt(i,this.array),s=Jt(s,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,o){if(t=t*this.data.stride+this.offset,this.normalized)i=Jt(i,this.array),s=Jt(s,this.array),o=Jt(o,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this}setXYZW(t,i,s,o,a){if(t=t*this.data.stride+this.offset,this.normalized)i=Jt(i,this.array),s=Jt(s,this.array),o=Jt(o,this.array),a=Jt(a,this.array);return this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=o,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return new Kt(new this.array.constructor(i),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new Ts(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let s=0;s<this.count;s++){let o=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[o+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class _r extends jn{static get type(){return"SpriteMaterial"}constructor(t){super();this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var or,qr=new B,ar=new B,lr=new B,cr=new Ce,Zr=new Ce,Gd=new Tt,_a=new B,Kr=new B,xa=new B,Uu=new Ce,ac=new Ce,Hu=new Ce;class xo extends Wt{constructor(t=new _r){super();if(this.isSprite=!0,this.type="Sprite",or===void 0){or=new Xt;let i=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),s=new _o(i,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new Ts(s,3,0,!1)),or.setAttribute("uv",new Ts(s,2,3,!1))}this.geometry=or,this.material=t,this.center=new Ce(0.5,0.5)}raycast(t,i){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(ar.setFromMatrixScale(this.matrixWorld),Gd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)ar.multiplyScalar(-lr.z);let s=this.material.rotation,o,a;if(s!==0)a=Math.cos(s),o=Math.sin(s);let l=this.center;Ma(_a.set(-0.5,-0.5,0),lr,l,ar,o,a),Ma(Kr.set(0.5,-0.5,0),lr,l,ar,o,a),Ma(xa.set(0.5,0.5,0),lr,l,ar,o,a),Uu.set(0,0),ac.set(1,0),Hu.set(1,1);let c=t.ray.intersectTriangle(_a,Kr,xa,!1,qr);if(c===null){if(Ma(Kr.set(-0.5,0.5,0),lr,l,ar,o,a),ac.set(0,1),c=t.ray.intersectTriangle(_a,xa,Kr,!1,qr),c===null)return}let h=t.ray.origin.distanceTo(qr);if(h<t.near||h>t.far)return;i.push({distance:h,point:qr.clone(),uv:ii.getInterpolation(qr,_a,Kr,xa,Uu,ac,Hu,new Ce),face:null,object:this})}copy(t,i){if(super.copy(t,i),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function Ma(t,i,s,o,a,l){if(cr.subVectors(t,s).addScalar(0.5).multiply(o),a!==void 0)Zr.x=l*cr.x-a*cr.y,Zr.y=a*cr.x+l*cr.y;else Zr.copy(cr);t.copy(i),t.x+=Zr.x,t.y+=Zr.y,t.applyMatrix4(Gd)}var Bu=new B,ku=new Vt,zu=new Vt,L_=new B,Gu=new Tt,va=new B,lc=new oi,Wu=new Tt,cc=new mo;class Dc extends ne{constructor(t,i){super(t,i);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Tt,this.bindMatrixInverse=new Tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new zn;this.boundingBox.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,va),this.boundingBox.expandByPoint(va)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new oi;this.boundingSphere.makeEmpty();let i=t.getAttribute("position");for(let s=0;s<i.count;s++)this.getVertexPosition(s,va),this.boundingSphere.expandByPoint(va)}copy(t,i){if(super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}raycast(t,i){let s=this.material,o=this.matrixWorld;if(s===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(lc.copy(this.boundingSphere),lc.applyMatrix4(o),t.ray.intersectsSphere(lc)===!1)return;if(Wu.copy(o).invert(),cc.copy(t.ray).applyMatrix4(Wu),this.boundingBox!==null){if(cc.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,i,cc)}getVertexPosition(t,i){return super.getVertexPosition(t,i),this.applyBoneTransform(t,i),i}bind(t,i){if(this.skeleton=t,i===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld;this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Vt,i=this.geometry.attributes.skinWeight;for(let s=0,o=i.count;s<o;s++){t.fromBufferAttribute(i,s);let a=1/t.manhattanLength();if(a!==1/0)t.multiplyScalar(a);else t.set(1,0,0,0);i.setXYZW(s,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){let s=this.skeleton,o=this.geometry;ku.fromBufferAttribute(o.attributes.skinIndex,t),zu.fromBufferAttribute(o.attributes.skinWeight,t),Bu.copy(i).applyMatrix4(this.bindMatrix),i.set(0,0,0);for(let a=0;a<4;a++){let l=zu.getComponent(a);if(l!==0){let c=ku.getComponent(a);Gu.multiplyMatrices(s.bones[c].matrixWorld,s.boneInverses[c]),i.addScaledVector(L_.copy(Bu).applyMatrix4(Gu),l)}}return i.applyMatrix4(this.bindMatrixInverse)}}class Wa extends Wt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Nc extends fn{constructor(t=null,i=1,s=1,o,a,l,c,h,u=1003,d=1003,f,m){super(null,l,c,h,u,d,o,a,f,m);this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Vu=new Tt,F_=new Tt;class Va{constructor(t=[],i=[]){this.uuid=si(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new Tt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let s=new Tt;if(this.bones[t])s.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(s)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s)s.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s){if(s.parent&&s.parent.isBone)s.matrix.copy(s.parent.matrixWorld).invert(),s.matrix.multiply(s.matrixWorld);else s.matrix.copy(s.matrixWorld);s.matrix.decompose(s.position,s.quaternion,s.scale)}}}update(){let t=this.bones,i=this.boneInverses,s=this.boneMatrices,o=this.boneTexture;for(let a=0,l=t.length;a<l;a++){let c=t[a]?t[a].matrixWorld:F_;Vu.multiplyMatrices(c,i[a]),Vu.toArray(s,a*16)}if(o!==null)o.needsUpdate=!0}clone(){return new Va(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let s=new Nc(i,t,t,1023,1015);return s.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=s,this}getBoneByName(t){for(let i=0,s=this.bones.length;i<s;i++){let o=this.bones[i];if(o.name===t)return o}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(t,i){this.uuid=t.uuid;for(let s=0,o=t.bones.length;s<o;s++){let a=t.bones[s],l=i[a];if(l===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new Wa;this.bones.push(l),this.boneInverses.push(new Tt().fromArray(t.boneInverses[s]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,s=this.boneInverses;for(let o=0,a=i.length;o<a;o++){let l=i[o];t.bones.push(l.uuid);let c=s[o];t.boneInverses.push(c.toArray())}return t}}class gr extends Kt{constructor(t,i,s,o=1){super(t,i,s);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var hr=new Tt,Xu=new Tt,ba=[],Yu=new zn,D_=new Tt,$r=new ne,Jr=new oi;class Bt extends ne{constructor(t,i,s){super(t,i);this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,D_)}computeBoundingBox(){let t=this.geometry,i=this.count;if(this.boundingBox===null)this.boundingBox=new zn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,hr),Yu.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,i=this.count;if(this.boundingSphere===null)this.boundingSphere=new oi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,hr),Jr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Jr)}copy(t,i){if(super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,i){i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let s=i.morphTargetInfluences,o=this.morphTexture.source.data.data,a=s.length+1,l=t*a+1;for(let c=0;c<s.length;c++)s[c]=o[l+c]}raycast(t,i){let s=this.matrixWorld,o=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Jr.copy(this.boundingSphere),Jr.applyMatrix4(s),t.ray.intersectsSphere(Jr)===!1)return;for(let a=0;a<o;a++){this.getMatrixAt(a,hr),Xu.multiplyMatrices(s,hr),$r.matrixWorld=Xu,$r.raycast(t,ba);for(let l=0,c=ba.length;l<c;l++){let h=ba[l];h.instanceId=a,h.object=this,i.push(h)}ba.length=0}}setColorAt(t,i){if(this.instanceColor===null)this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3);i.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,i){i.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,i){let s=i.morphTargetInfluences,o=s.length+1;if(this.morphTexture===null)this.morphTexture=new Nc(new Float32Array(o*this.count),o,this.count,1028,1015);let a=this.morphTexture.source.data.data,l=0;for(let u=0;u<s.length;u++)l+=s[u];let c=this.geometry.morphTargetsRelative?1:1-l,h=o*t;a[h]=c,a.set(s,h+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class Xa extends jn{static get type(){return"LineBasicMaterial"}constructor(t){super();this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var La=new B,Fa=new B,qu=new Tt,jr=new mo,Ea=new oi,hc=new B,Zu=new B;class Mo extends Wt{constructor(t=new Xt,i=new Xa){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[0];for(let o=1,a=i.count;o<a;o++)La.fromBufferAttribute(i,o-1),Fa.fromBufferAttribute(i,o),s[o]=s[o-1],s[o]+=La.distanceTo(Fa);t.setAttribute("lineDistance",new Dt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Line.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(Ea.copy(s.boundingSphere),Ea.applyMatrix4(o),Ea.radius+=a,t.ray.intersectsSphere(Ea)===!1)return;qu.copy(o).invert(),jr.copy(t.ray).applyMatrix4(qu);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=this.isLineSegments?2:1,d=s.index,m=s.attributes.position;if(d!==null){let p=Math.max(0,l.start),x=Math.min(d.count,l.start+l.count);for(let M=p,E=x-1;M<E;M+=u){let _=d.getX(M),y=d.getX(M+1),A=Sa(this,t,jr,h,_,y);if(A)i.push(A)}if(this.isLineLoop){let M=d.getX(x-1),E=d.getX(p),_=Sa(this,t,jr,h,M,E);if(_)i.push(_)}}else{let p=Math.max(0,l.start),x=Math.min(m.count,l.start+l.count);for(let M=p,E=x-1;M<E;M+=u){let _=Sa(this,t,jr,h,M,M+1);if(_)i.push(_)}if(this.isLineLoop){let M=Sa(this,t,jr,h,x-1,p);if(M)i.push(M)}}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Sa(t,i,s,o,a,l){let c=t.geometry.attributes.position;if(La.fromBufferAttribute(c,a),Fa.fromBufferAttribute(c,l),s.distanceSqToSegment(La,Fa,hc,Zu)>o)return;hc.applyMatrix4(t.matrixWorld);let u=i.ray.origin.distanceTo(hc);if(u<i.near||u>i.far)return;return{distance:u,point:Zu.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Ku=new B,$u=new B;class Oc extends Mo{constructor(t,i){super(t,i);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let i=t.attributes.position,s=[];for(let o=0,a=i.count;o<a;o+=2)Ku.fromBufferAttribute(i,o),$u.fromBufferAttribute(i,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Ku.distanceTo($u);t.setAttribute("lineDistance",new Dt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Uc extends Mo{constructor(t,i){super(t,i);this.isLineLoop=!0,this.type="LineLoop"}}class Ui extends jn{static get type(){return"PointsMaterial"}constructor(t){super();this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Ju=new Tt,yc=new mo,wa=new oi,Ta=new B;class Hi extends Wt{constructor(t=new Xt,i=new Ui){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){let s=this.geometry,o=this.matrixWorld,a=t.params.Points.threshold,l=s.drawRange;if(s.boundingSphere===null)s.computeBoundingSphere();if(wa.copy(s.boundingSphere),wa.applyMatrix4(o),wa.radius+=a,t.ray.intersectsSphere(wa)===!1)return;Ju.copy(o).invert(),yc.copy(t.ray).applyMatrix4(Ju);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,u=s.index,f=s.attributes.position;if(u!==null){let m=Math.max(0,l.start),p=Math.min(u.count,l.start+l.count);for(let x=m,M=p;x<M;x++){let E=u.getX(x);Ta.fromBufferAttribute(f,E),ju(Ta,E,h,o,t,i,this)}}else{let m=Math.max(0,l.start),p=Math.min(f.count,l.start+l.count);for(let x=m,M=p;x<M;x++)Ta.fromBufferAttribute(f,x),ju(Ta,x,h,o,t,i,this)}}updateMorphTargets(){let i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){let o=i[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=o.length;a<l;a++){let c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function ju(t,i,s,o,a,l,c){let h=yc.distanceSqToPoint(t);if(h<s){let u=new B;yc.closestPointToPoint(t,u),u.applyMatrix4(o);let d=a.ray.origin.distanceTo(u);if(d<a.near||d>a.far)return;l.push({distance:d,distanceToRay:Math.sqrt(h),point:u,index:i,face:null,faceIndex:null,barycoord:null,object:c})}}class Bi extends fn{constructor(t,i,s,o,a,l,c,h,u){super(t,i,s,o,a,l,c,h,u);this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){let s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){let i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let i=[],s,o=this.getPoint(0),a=0;i.push(0);for(let l=1;l<=t;l++)s=this.getPoint(l/t),a+=s.distanceTo(o),i.push(a),o=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){let s=this.getLengths(),o=0,a=s.length,l;if(i)l=i;else l=t*s[a-1];let c=0,h=a-1,u;while(c<=h)if(o=Math.floor(c+(h-c)/2),u=s[o]-l,u<0)c=o+1;else if(u>0)h=o-1;else{h=o;break}if(o=h,s[o]===l)return o/(a-1);let d=s[o],m=s[o+1]-d,p=(l-d)/m;return(o+p)/(a-1)}getTangent(t,i){let o=t-0.0001,a=t+0.0001;if(o<0)o=0;if(a>1)a=1;let l=this.getPoint(o),c=this.getPoint(a),h=i||(l.isVector2?new Ce:new B);return h.copy(c).sub(l).normalize(),h}getTangentAt(t,i){let s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i){let s=new B,o=[],a=[],l=[],c=new B,h=new Tt;for(let p=0;p<=t;p++){let x=p/t;o[p]=this.getTangentAt(x,new B)}a[0]=new B,l[0]=new B;let u=Number.MAX_VALUE,d=Math.abs(o[0].x),f=Math.abs(o[0].y),m=Math.abs(o[0].z);if(d<=u)u=d,s.set(1,0,0);if(f<=u)u=f,s.set(0,1,0);if(m<=u)s.set(0,0,1);c.crossVectors(o[0],s).normalize(),a[0].crossVectors(o[0],c),l[0].crossVectors(o[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),l[p]=l[p-1].clone(),c.crossVectors(o[p-1],o[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(yn(o[p-1].dot(o[p]),-1,1));a[p].applyMatrix4(h.makeRotationAxis(c,x))}l[p].crossVectors(o[p],a[p])}if(i===!0){let p=Math.acos(yn(a[0].dot(a[t]),-1,1));if(p/=t,o[0].dot(c.crossVectors(a[0],a[t]))>0)p=-p;for(let x=1;x<=t;x++)a[x].applyMatrix4(h.makeRotationAxis(o[x],p*x)),l[x].crossVectors(o[x],a[x])}return{tangents:o,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ya extends yi{constructor(t=0,i=0,s=1,o=1,a=0,l=Math.PI*2,c=!1,h=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=h}getPoint(t,i=new Ce){let s=i,o=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;while(a<0)a+=o;while(a>o)a-=o;if(a<Number.EPSILON)if(l)a=0;else a=o;if(this.aClockwise===!0&&!l)if(a===o)a=-o;else a=a-o;let c=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=h-this.aX,p=u-this.aY;h=m*d-p*f+this.aX,u=m*f+p*d+this.aY}return s.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wd extends Ya{constructor(t,i,s,o,a,l){super(t,i,s,s,o,a,l);this.isArcCurve=!0,this.type="ArcCurve"}}function Hc(){let t=0,i=0,s=0,o=0;function a(l,c,h,u){t=l,i=h,s=-3*l+3*c-2*h-u,o=2*l-2*c+h+u}return{initCatmullRom:function(l,c,h,u,d){a(c,h,d*(h-l),d*(u-c))},initNonuniformCatmullRom:function(l,c,h,u,d,f,m){let p=(c-l)/d-(h-l)/(d+f)+(h-c)/f,x=(h-c)/f-(u-c)/(f+m)+(u-h)/m;p*=f,x*=f,a(c,h,p,x)},calc:function(l){let c=l*l,h=c*l;return t+i*l+s*c+o*h}}}var Aa=new B,uc=new Hc,dc=new Hc,fc=new Hc;class qa extends yi{constructor(t=[],i=!1,s="centripetal",o=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=o}getPoint(t,i=new B){let s=i,o=this.points,a=o.length,l=(a-(this.closed?0:1))*t,c=Math.floor(l),h=l-c;if(this.closed)c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a;else if(h===0&&c===a-1)c=a-2,h=1;let u,d;if(this.closed||c>0)u=o[(c-1)%a];else Aa.subVectors(o[0],o[1]).add(o[0]),u=Aa;let f=o[c%a],m=o[(c+1)%a];if(this.closed||c+2<a)d=o[(c+2)%a];else Aa.subVectors(o[a-1],o[a-2]).add(o[a-1]),d=Aa;if(this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?0.5:0.25,x=Math.pow(u.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(m),p),E=Math.pow(m.distanceToSquared(d),p);if(M<0.0001)M=1;if(x<0.0001)x=M;if(E<0.0001)E=M;uc.initNonuniformCatmullRom(u.x,f.x,m.x,d.x,x,M,E),dc.initNonuniformCatmullRom(u.y,f.y,m.y,d.y,x,M,E),fc.initNonuniformCatmullRom(u.z,f.z,m.z,d.z,x,M,E)}else if(this.curveType==="catmullrom")uc.initCatmullRom(u.x,f.x,m.x,d.x,this.tension),dc.initCatmullRom(u.y,f.y,m.y,d.y,this.tension),fc.initCatmullRom(u.z,f.z,m.z,d.z,this.tension);return s.set(uc.calc(h),dc.calc(h),fc.calc(h)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new B().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Qu(t,i,s,o,a){let l=(o-i)*0.5,c=(a-s)*0.5,h=t*t,u=t*h;return(2*s-2*o+l+c)*u+(-3*s+3*o-2*l-c)*h+l*t+s}function N_(t,i){let s=1-t;return s*s*i}function O_(t,i){return 2*(1-t)*t*i}function U_(t,i){return t*t*i}function ro(t,i,s,o){return N_(t,i)+O_(t,s)+U_(t,o)}function H_(t,i){let s=1-t;return s*s*s*i}function B_(t,i){let s=1-t;return 3*s*s*t*i}function k_(t,i){return 3*(1-t)*t*t*i}function z_(t,i){return t*t*t*i}function oo(t,i,s,o,a){return H_(t,i)+B_(t,s)+k_(t,o)+z_(t,a)}class Bc extends yi{constructor(t=new Ce,i=new Ce,s=new Ce,o=new Ce){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new Ce){let s=i,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(oo(t,o.x,a.x,l.x,c.x),oo(t,o.y,a.y,l.y,c.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vd extends yi{constructor(t=new B,i=new B,s=new B,o=new B){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=o}getPoint(t,i=new B){let s=i,o=this.v0,a=this.v1,l=this.v2,c=this.v3;return s.set(oo(t,o.x,a.x,l.x,c.x),oo(t,o.y,a.y,l.y,c.y),oo(t,o.z,a.z,l.z,c.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kc extends yi{constructor(t=new Ce,i=new Ce){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new Ce){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Ce){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xd extends yi{constructor(t=new B,i=new B){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new B){let s=i;if(t===1)s.copy(this.v2);else s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1);return s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new B){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zc extends yi{constructor(t=new Ce,i=new Ce,s=new Ce){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Ce){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(ro(t,o.x,a.x,l.x),ro(t,o.y,a.y,l.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gc extends yi{constructor(t=new B,i=new B,s=new B){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new B){let s=i,o=this.v0,a=this.v1,l=this.v2;return s.set(ro(t,o.x,a.x,l.x),ro(t,o.y,a.y,l.y),ro(t,o.z,a.z,l.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wc extends yi{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new Ce){let s=i,o=this.points,a=(o.length-1)*t,l=Math.floor(a),c=a-l,h=o[l===0?l:l-1],u=o[l],d=o[l>o.length-2?o.length-1:l+1],f=o[l>o.length-3?o.length-1:l+2];return s.set(Qu(c,h.x,u.x,d.x,f.x),Qu(c,h.y,u.y,d.y,f.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){let o=this.points[i];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){let o=t.points[i];this.points.push(new Ce().fromArray(o))}return this}}var Da=Object.freeze({__proto__:null,ArcCurve:Wd,CatmullRomCurve3:qa,CubicBezierCurve:Bc,CubicBezierCurve3:Vd,EllipseCurve:Ya,LineCurve:kc,LineCurve3:Xd,QuadraticBezierCurve:zc,QuadraticBezierCurve3:Gc,SplineCurve:Wc});class Yd extends yi{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[s](i,t))}return this}getPoint(t,i){let s=t*this.getLength(),o=this.getCurveLengths(),a=0;while(a<o.length){if(o[a]>=s){let l=o[a]-s,c=this.curves[a],h=c.getLength(),u=h===0?0:1-l/h;return c.getPointAt(u,i)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],i=0;for(let s=0,o=this.curves.length;s<o;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){let i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));if(this.autoClose)i.push(i[0]);return i}getPoints(t=12){let i=[],s;for(let o=0,a=this.curves;o<a.length;o++){let l=a[o],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];if(s&&s.equals(d))continue;i.push(d),s=d}}if(this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0]))i.push(i[0]);return i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){let o=this.curves[i];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){let o=t.curves[i];this.curves.push(new Da[o.type]().fromJSON(o))}return this}}class Na extends Yd{constructor(t){super();if(this.type="Path",this.currentPoint=new Ce,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){let s=new kc(this.currentPoint.clone(),new Ce(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,o){let a=new zc(this.currentPoint.clone(),new Ce(t,i),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}bezierCurveTo(t,i,s,o,a,l){let c=new Bc(this.currentPoint.clone(),new Ce(t,i),new Ce(s,o),new Ce(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(t){let i=[this.currentPoint.clone()].concat(t),s=new Wc(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,i+h,s,o,a,l),this}absarc(t,i,s,o,a,l){return this.absellipse(t,i,s,s,o,a,l),this}ellipse(t,i,s,o,a,l,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,i+d,s,o,a,l,c,h),this}absellipse(t,i,s,o,a,l,c,h){let u=new Ya(t,i,s,o,a,l,c,h);if(this.curves.length>0){let f=u.getPoint(0);if(!f.equals(this.currentPoint))this.lineTo(f.x,f.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class vo extends Xt{constructor(t=[new Ce(0,-0.5),new Ce(0.5,0),new Ce(0,0.5)],i=12,s=0,o=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:s,phiLength:o},i=Math.floor(i),o=yn(o,0,Math.PI*2);let a=[],l=[],c=[],h=[],u=[],d=1/i,f=new B,m=new Ce,p=new B,x=new B,M=new B,E=0,_=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:E=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,p.x=_*1,p.y=-E,p.z=_*0,M.copy(p),p.normalize(),h.push(p.x,p.y,p.z);break;case t.length-1:h.push(M.x,M.y,M.z);break;default:E=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,p.x=_*1,p.y=-E,p.z=_*0,x.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),h.push(p.x,p.y,p.z),M.copy(x)}for(let y=0;y<=i;y++){let A=s+y*d*o,b=Math.sin(A),w=Math.cos(A);for(let X=0;X<=t.length-1;X++){f.x=t[X].x*b,f.y=t[X].y,f.z=t[X].x*w,l.push(f.x,f.y,f.z),m.x=y/i,m.y=X/(t.length-1),c.push(m.x,m.y);let C=h[3*X+0]*b,U=h[3*X+1],Y=h[3*X+0]*w;u.push(C,U,Y)}}for(let y=0;y<i;y++)for(let A=0;A<t.length-1;A++){let b=A+y*t.length,w=b,X=b+t.length,C=b+t.length+1,U=b+1;a.push(w,X,U),a.push(C,U,X)}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2)),this.setAttribute("normal",new Dt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.points,t.segments,t.phiStart,t.phiLength)}}class xr extends vo{constructor(t=1,i=1,s=4,o=8){let a=new Na;a.absarc(0,-i/2,t,Math.PI*1.5,0),a.absarc(0,i/2,t,0,Math.PI*0.5);super(a.getPoints(s),o);this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:s,radialSegments:o}}static fromJSON(t){return new xr(t.radius,t.length,t.capSegments,t.radialSegments)}}class bo extends Xt{constructor(t=1,i=32,s=0,o=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:o},i=Math.max(3,i);let a=[],l=[],c=[],h=[],u=new B,d=new Ce;l.push(0,0,0),c.push(0,0,1),h.push(0.5,0.5);for(let f=0,m=3;f<=i;f++,m+=3){let p=s+f/i*o;u.x=t*Math.cos(p),u.y=t*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(l[m]/t+1)/2,d.y=(l[m+1]/t+1)/2,h.push(d.x,d.y)}for(let f=1;f<=i;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rn extends Xt{constructor(t=1,i=1,s=1,o=32,a=1,l=!1,c=0,h=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:o,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};let u=this;o=Math.floor(o),a=Math.floor(a);let d=[],f=[],m=[],p=[],x=0,M=[],E=s/2,_=0;if(y(),l===!1){if(t>0)A(!0);if(i>0)A(!1)}this.setIndex(d),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(m,3)),this.setAttribute("uv",new Dt(p,2));function y(){let b=new B,w=new B,X=0,C=(i-t)/s;for(let U=0;U<=a;U++){let Y=[],I=U/a,F=I*(i-t)+t;for(let V=0;V<=o;V++){let k=V/o,de=k*h+c,P=Math.sin(de),ue=Math.cos(de);w.x=F*P,w.y=-I*s+E,w.z=F*ue,f.push(w.x,w.y,w.z),b.set(P,C,ue).normalize(),m.push(b.x,b.y,b.z),p.push(k,1-I),Y.push(x++)}M.push(Y)}for(let U=0;U<o;U++)for(let Y=0;Y<a;Y++){let I=M[Y][U],F=M[Y+1][U],V=M[Y+1][U+1],k=M[Y][U+1];if(t>0||Y!==0)d.push(I,F,k),X+=3;if(i>0||Y!==a-1)d.push(F,V,k),X+=3}u.addGroup(_,X,0),_+=X}function A(b){let w=x,X=new Ce,C=new B,U=0,Y=b===!0?t:i,I=b===!0?1:-1;for(let V=1;V<=o;V++)f.push(0,E*I,0),m.push(0,I,0),p.push(0.5,0.5),x++;let F=x;for(let V=0;V<=o;V++){let de=V/o*h+c,P=Math.cos(de),ue=Math.sin(de);C.x=Y*ue,C.y=E*I,C.z=Y*P,f.push(C.x,C.y,C.z),m.push(0,I,0),X.x=P*0.5+0.5,X.y=ue*0.5*I+0.5,p.push(X.x,X.y),x++}for(let V=0;V<o;V++){let k=w+V,de=F+V;if(b===!0)d.push(de,de+1,k);else d.push(de+1,de,k);U+=3}u.addGroup(_,U,b===!0?1:2),_+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Za extends rn{constructor(t=1,i=1,s=32,o=1,a=!1,l=0,c=Math.PI*2){super(0,t,i,s,o,a,l,c);this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(t){return new Za(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vc extends Xt{constructor(t=[],i=[],s=1,o=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:o};let a=[],l=[];if(c(o),u(s),d(),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(a.slice(),3)),this.setAttribute("uv",new Dt(l,2)),o===0)this.computeVertexNormals();else this.normalizeNormals();function c(y){let A=new B,b=new B,w=new B;for(let X=0;X<i.length;X+=3)p(i[X+0],A),p(i[X+1],b),p(i[X+2],w),h(A,b,w,y)}function h(y,A,b,w){let X=w+1,C=[];for(let U=0;U<=X;U++){C[U]=[];let Y=y.clone().lerp(b,U/X),I=A.clone().lerp(b,U/X),F=X-U;for(let V=0;V<=F;V++)if(V===0&&U===X)C[U][V]=Y;else C[U][V]=Y.clone().lerp(I,V/F)}for(let U=0;U<X;U++)for(let Y=0;Y<2*(X-U)-1;Y++){let I=Math.floor(Y/2);if(Y%2===0)m(C[U][I+1]),m(C[U+1][I]),m(C[U][I]);else m(C[U][I+1]),m(C[U+1][I+1]),m(C[U+1][I])}}function u(y){let A=new B;for(let b=0;b<a.length;b+=3)A.x=a[b+0],A.y=a[b+1],A.z=a[b+2],A.normalize().multiplyScalar(y),a[b+0]=A.x,a[b+1]=A.y,a[b+2]=A.z}function d(){let y=new B;for(let A=0;A<a.length;A+=3){y.x=a[A+0],y.y=a[A+1],y.z=a[A+2];let b=E(y)/2/Math.PI+0.5,w=_(y)/Math.PI+0.5;l.push(b,1-w)}x(),f()}function f(){for(let y=0;y<l.length;y+=6){let A=l[y+0],b=l[y+2],w=l[y+4],X=Math.max(A,b,w),C=Math.min(A,b,w);if(X>0.9&&C<0.1){if(A<0.2)l[y+0]+=1;if(b<0.2)l[y+2]+=1;if(w<0.2)l[y+4]+=1}}}function m(y){a.push(y.x,y.y,y.z)}function p(y,A){let b=y*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function x(){let y=new B,A=new B,b=new B,w=new B,X=new Ce,C=new Ce,U=new Ce;for(let Y=0,I=0;Y<a.length;Y+=9,I+=6){y.set(a[Y+0],a[Y+1],a[Y+2]),A.set(a[Y+3],a[Y+4],a[Y+5]),b.set(a[Y+6],a[Y+7],a[Y+8]),X.set(l[I+0],l[I+1]),C.set(l[I+2],l[I+3]),U.set(l[I+4],l[I+5]),w.copy(y).add(A).add(b).divideScalar(3);let F=E(w);M(X,I+0,y,F),M(C,I+2,A,F),M(U,I+4,b,F)}}function M(y,A,b,w){if(w<0&&y.x===1)l[A]=y.x-1;if(b.x===0&&b.z===0)l[A]=w/2/Math.PI+0.5}function E(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.vertices,t.indices,t.radius,t.details)}}class Ka extends Na{constructor(t){super(t);this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let i=[];for(let s=0,o=this.holes.length;s<o;s++)i[s]=this.holes[s].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(o.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,s=this.holes.length;i<s;i++){let o=this.holes[i];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){let o=t.holes[i];this.holes.push(new Na().fromJSON(o))}return this}}var G_={triangulate:function(t,i,s=2){let o=i&&i.length,a=o?i[0]*s:t.length,l=qd(t,0,a,s,!0),c=[];if(!l||l.next===l.prev)return c;let h,u,d,f,m,p,x;if(o)l=q_(t,i,l,s);if(t.length>80*s){h=d=t[0],u=f=t[1];for(let M=s;M<a;M+=s){if(m=t[M],p=t[M+1],m<h)h=m;if(p<u)u=p;if(m>d)d=m;if(p>f)f=p}x=Math.max(d-h,f-u),x=x!==0?32767/x:0}return ho(l,c,s,h,u,x,0),c}};function qd(t,i,s,o,a){let l,c;if(a===sx(t,i,s,o)>0)for(l=i;l<s;l+=o)c=ed(l,t[l],t[l+1],c);else for(l=s-o;l>=i;l-=o)c=ed(l,t[l],t[l+1],c);if(c&&$a(c,c.next))fo(c),c=c.next;return c}function As(t,i){if(!t)return t;if(!i)i=t;let s=t,o;do if(o=!1,!s.steiner&&($a(s,s.next)||ln(s.prev,s,s.next)===0)){if(fo(s),s=i=s.prev,s===s.next)break;o=!0}else s=s.next;while(o||s!==i);return i}function ho(t,i,s,o,a,l,c){if(!t)return;if(!c&&l)j_(t,o,a,l);let h=t,u,d;while(t.prev!==t.next){if(u=t.prev,d=t.next,l?V_(t,o,a,l):W_(t)){i.push(u.i/s|0),i.push(t.i/s|0),i.push(d.i/s|0),fo(t),t=d.next,h=d.next;continue}if(t=d,t===h){if(!c)ho(As(t),i,s,o,a,l,1);else if(c===1)t=X_(As(t),i,s),ho(t,i,s,o,a,l,2);else if(c===2)Y_(t,i,s,o,a,l);break}}}function W_(t){let i=t.prev,s=t,o=t.next;if(ln(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,p=a>l?a>c?a:c:l>c?l:c,x=h>u?h>d?h:d:u>d?u:d,M=o.next;while(M!==i){if(M.x>=f&&M.x<=p&&M.y>=m&&M.y<=x&&dr(a,h,l,u,c,d,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function V_(t,i,s,o){let a=t.prev,l=t,c=t.next;if(ln(a,l,c)>=0)return!1;let h=a.x,u=l.x,d=c.x,f=a.y,m=l.y,p=c.y,x=h<u?h<d?h:d:u<d?u:d,M=f<m?f<p?f:p:m<p?m:p,E=h>u?h>d?h:d:u>d?u:d,_=f>m?f>p?f:p:m>p?m:p,y=_c(x,M,i,s,o),A=_c(E,_,i,s,o),{prevZ:b,nextZ:w}=t;while(b&&b.z>=y&&w&&w.z<=A){if(b.x>=x&&b.x<=E&&b.y>=M&&b.y<=_&&b!==a&&b!==c&&dr(h,f,u,m,d,p,b.x,b.y)&&ln(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,w.x>=x&&w.x<=E&&w.y>=M&&w.y<=_&&w!==a&&w!==c&&dr(h,f,u,m,d,p,w.x,w.y)&&ln(w.prev,w,w.next)>=0)return!1;w=w.nextZ}while(b&&b.z>=y){if(b.x>=x&&b.x<=E&&b.y>=M&&b.y<=_&&b!==a&&b!==c&&dr(h,f,u,m,d,p,b.x,b.y)&&ln(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(w&&w.z<=A){if(w.x>=x&&w.x<=E&&w.y>=M&&w.y<=_&&w!==a&&w!==c&&dr(h,f,u,m,d,p,w.x,w.y)&&ln(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function X_(t,i,s){let o=t;do{let a=o.prev,l=o.next.next;if(!$a(a,l)&&Zd(a,o,o.next,l)&&uo(a,l)&&uo(l,a))i.push(a.i/s|0),i.push(o.i/s|0),i.push(l.i/s|0),fo(o),fo(o.next),o=t=l;o=o.next}while(o!==t);return As(o)}function Y_(t,i,s,o,a,l){let c=t;do{let h=c.next.next;while(h!==c.prev){if(c.i!==h.i&&tx(c,h)){let u=Kd(c,h);c=As(c,c.next),u=As(u,u.next),ho(c,i,s,o,a,l,0),ho(u,i,s,o,a,l,0);return}h=h.next}c=c.next}while(c!==t)}function q_(t,i,s,o){let a=[],l,c,h,u,d;for(l=0,c=i.length;l<c;l++){if(h=i[l]*o,u=l<c-1?i[l+1]*o:t.length,d=qd(t,h,u,o,!1),d===d.next)d.steiner=!0;a.push(ex(d))}a.sort(Z_);for(l=0;l<a.length;l++)s=K_(a[l],s);return s}function Z_(t,i){return t.x-i.x}function K_(t,i){let s=$_(t,i);if(!s)return i;let o=Kd(s,t);return As(o,o.next),As(s,s.next)}function $_(t,i){let s=i,o=-1/0,a,{x:l,y:c}=t;do{if(c<=s.y&&c>=s.next.y&&s.next.y!==s.y){let p=s.x+(c-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(p<=l&&p>o){if(o=p,a=s.x<s.next.x?s:s.next,p===l)return a}}s=s.next}while(s!==i);if(!a)return null;let h=a,u=a.x,d=a.y,f=1/0,m;s=a;do{if(l>=s.x&&s.x>=u&&l!==s.x&&dr(c<d?l:o,c,u,d,c<d?o:l,c,s.x,s.y)){if(m=Math.abs(c-s.y)/(l-s.x),uo(s,t)&&(m<f||m===f&&(s.x>a.x||s.x===a.x&&J_(a,s))))a=s,f=m}s=s.next}while(s!==h);return a}function J_(t,i){return ln(t.prev,t,i.prev)<0&&ln(i.next,t,t.next)<0}function j_(t,i,s,o){let a=t;do{if(a.z===0)a.z=_c(a.x,a.y,i,s,o);a.prevZ=a.prev,a.nextZ=a.next,a=a.next}while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,Q_(a)}function Q_(t){let i,s,o,a,l,c,h,u,d=1;do{s=t,t=null,l=null,c=0;while(s){c++,o=s,h=0;for(i=0;i<d;i++)if(h++,o=o.nextZ,!o)break;u=d;while(h>0||u>0&&o){if(h!==0&&(u===0||!o||s.z<=o.z))a=s,s=s.nextZ,h--;else a=o,o=o.nextZ,u--;if(l)l.nextZ=a;else t=a;a.prevZ=l,l=a}s=o}l.nextZ=null,d*=2}while(c>1);return t}function _c(t,i,s,o,a){return t=(t-s)*a|0,i=(i-o)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t|i<<1}function ex(t){let i=t,s=t;do{if(i.x<s.x||i.x===s.x&&i.y<s.y)s=i;i=i.next}while(i!==t);return s}function dr(t,i,s,o,a,l,c,h){return(a-c)*(i-h)>=(t-c)*(l-h)&&(t-c)*(o-h)>=(s-c)*(i-h)&&(s-c)*(l-h)>=(a-c)*(o-h)}function tx(t,i){return t.next.i!==i.i&&t.prev.i!==i.i&&!nx(t,i)&&(uo(t,i)&&uo(i,t)&&ix(t,i)&&(ln(t.prev,t,i.prev)||ln(t,i.prev,i))||$a(t,i)&&ln(t.prev,t,t.next)>0&&ln(i.prev,i,i.next)>0)}function ln(t,i,s){return(i.y-t.y)*(s.x-i.x)-(i.x-t.x)*(s.y-i.y)}function $a(t,i){return t.x===i.x&&t.y===i.y}function Zd(t,i,s,o){let a=Ca(ln(t,i,s)),l=Ca(ln(t,i,o)),c=Ca(ln(s,o,t)),h=Ca(ln(s,o,i));if(a!==l&&c!==h)return!0;if(a===0&&Ra(t,s,i))return!0;if(l===0&&Ra(t,o,i))return!0;if(c===0&&Ra(s,t,o))return!0;if(h===0&&Ra(s,i,o))return!0;return!1}function Ra(t,i,s){return i.x<=Math.max(t.x,s.x)&&i.x>=Math.min(t.x,s.x)&&i.y<=Math.max(t.y,s.y)&&i.y>=Math.min(t.y,s.y)}function Ca(t){return t>0?1:t<0?-1:0}function nx(t,i){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==i.i&&s.next.i!==i.i&&Zd(s,s.next,t,i))return!0;s=s.next}while(s!==t);return!1}function uo(t,i){return ln(t.prev,t,t.next)<0?ln(t,i,t.next)>=0&&ln(t,t.prev,i)>=0:ln(t,i,t.prev)<0||ln(t,t.next,i)<0}function ix(t,i){let s=t,o=!1,a=(t.x+i.x)/2,l=(t.y+i.y)/2;do{if(s.y>l!==s.next.y>l&&s.next.y!==s.y&&a<(s.next.x-s.x)*(l-s.y)/(s.next.y-s.y)+s.x)o=!o;s=s.next}while(s!==t);return o}function Kd(t,i){let s=new xc(t.i,t.x,t.y),o=new xc(i.i,i.x,i.y),a=t.next,l=i.prev;return t.next=i,i.prev=t,s.next=a,a.prev=s,o.next=s,s.prev=o,l.next=o,o.prev=l,o}function ed(t,i,s,o){let a=new xc(t,i,s);if(!o)a.prev=a,a.next=a;else a.next=o.next,a.prev=o,o.next.prev=a,o.next=a;return a}function fo(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function xc(t,i,s){this.i=t,this.x=i,this.y=s,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sx(t,i,s,o){let a=0;for(let l=i,c=s-o;l<s;l+=o)a+=(t[c]-t[l])*(t[l+1]+t[c+1]),c=l;return a}class ao{static area(t){let i=t.length,s=0;for(let o=i-1,a=0;a<i;o=a++)s+=t[o].x*t[a].y-t[a].x*t[o].y;return s*0.5}static isClockWise(t){return ao.area(t)<0}static triangulateShape(t,i){let s=[],o=[],a=[];td(t),nd(s,t);let l=t.length;i.forEach(td);for(let h=0;h<i.length;h++)o.push(l),l+=i[h].length,nd(s,i[h]);let c=G_.triangulate(s,o);for(let h=0;h<c.length;h+=3)a.push(c.slice(h,h+3));return a}}function td(t){let i=t.length;if(i>2&&t[i-1].equals(t[0]))t.pop()}function nd(t,i){for(let s=0;s<i.length;s++)t.push(i[s].x),t.push(i[s].y)}class Ja extends Xt{constructor(t=new Ka([new Ce(0.5,0.5),new Ce(-0.5,0.5),new Ce(-0.5,-0.5),new Ce(0.5,-0.5)]),i={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let s=this,o=[],a=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];l(u)}this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.computeVertexNormals();function l(c){let h=[],u=i.curveSegments!==void 0?i.curveSegments:12,d=i.steps!==void 0?i.steps:1,f=i.depth!==void 0?i.depth:1,m=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:0.2,x=i.bevelSize!==void 0?i.bevelSize:p-0.1,M=i.bevelOffset!==void 0?i.bevelOffset:0,E=i.bevelSegments!==void 0?i.bevelSegments:3,_=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:rx,A,b=!1,w,X,C,U;if(_)A=_.getSpacedPoints(d),b=!0,m=!1,w=_.computeFrenetFrames(d,!1),X=new B,C=new B,U=new B;if(!m)E=0,p=0,x=0,M=0;let Y=c.extractPoints(u),{shape:I,holes:F}=Y;if(!ao.isClockWise(I)){I=I.reverse();for(let Ee=0,Ne=F.length;Ee<Ne;Ee++){let z=F[Ee];if(ao.isClockWise(z))F[Ee]=z.reverse()}}let k=ao.triangulateShape(I,F),de=I;for(let Ee=0,Ne=F.length;Ee<Ne;Ee++){let z=F[Ee];I=I.concat(z)}function P(Ee,Ne,z){if(!Ne)console.error("THREE.ExtrudeGeometry: vec does not exist");return Ee.clone().addScaledVector(Ne,z)}let ue=I.length,K=k.length;function _e(Ee,Ne,z){let st,Fe,lt,Pe=Ee.x-Ne.x,Mt=Ee.y-Ne.y,ke=z.x-Ee.x,O=z.y-Ee.y,R=Pe*Pe+Mt*Mt,S=Pe*O-Mt*ke;if(Math.abs(S)>Number.EPSILON){let D=Math.sqrt(R),J=Math.sqrt(ke*ke+O*O),W=Ne.x-Mt/D,j=Ne.y+Pe/D,ye=z.x-O/J,pe=z.y+ke/J,Se=((ye-W)*O-(pe-j)*ke)/(Pe*O-Mt*ke);st=W+Pe*Se-Ee.x,Fe=j+Mt*Se-Ee.y;let rt=st*st+Fe*Fe;if(rt<=2)return new Ce(st,Fe);else lt=Math.sqrt(rt/2)}else{let D=!1;if(Pe>Number.EPSILON){if(ke>Number.EPSILON)D=!0}else if(Pe<-Number.EPSILON){if(ke<-Number.EPSILON)D=!0}else if(Math.sign(Mt)===Math.sign(O))D=!0;if(D)st=-Mt,Fe=Pe,lt=Math.sqrt(R);else st=Pe,Fe=Mt,lt=Math.sqrt(R/2)}return new Ce(st/lt,Fe/lt)}let le=[];for(let Ee=0,Ne=de.length,z=Ne-1,st=Ee+1;Ee<Ne;Ee++,z++,st++){if(z===Ne)z=0;if(st===Ne)st=0;le[Ee]=_e(de[Ee],de[z],de[st])}let Ve=[],We,nt=le.concat();for(let Ee=0,Ne=F.length;Ee<Ne;Ee++){let z=F[Ee];We=[];for(let st=0,Fe=z.length,lt=Fe-1,Pe=st+1;st<Fe;st++,lt++,Pe++){if(lt===Fe)lt=0;if(Pe===Fe)Pe=0;We[st]=_e(z[st],z[lt],z[Pe])}Ve.push(We),nt=nt.concat(We)}for(let Ee=0;Ee<E;Ee++){let Ne=Ee/E,z=p*Math.cos(Ne*Math.PI/2),st=x*Math.sin(Ne*Math.PI/2)+M;for(let Fe=0,lt=de.length;Fe<lt;Fe++){let Pe=P(de[Fe],le[Fe],st);et(Pe.x,Pe.y,-z)}for(let Fe=0,lt=F.length;Fe<lt;Fe++){let Pe=F[Fe];We=Ve[Fe];for(let Mt=0,ke=Pe.length;Mt<ke;Mt++){let O=P(Pe[Mt],We[Mt],st);et(O.x,O.y,-z)}}}let yt=x+M;for(let Ee=0;Ee<ue;Ee++){let Ne=m?P(I[Ee],nt[Ee],yt):I[Ee];if(!b)et(Ne.x,Ne.y,0);else C.copy(w.normals[0]).multiplyScalar(Ne.x),X.copy(w.binormals[0]).multiplyScalar(Ne.y),U.copy(A[0]).add(C).add(X),et(U.x,U.y,U.z)}for(let Ee=1;Ee<=d;Ee++)for(let Ne=0;Ne<ue;Ne++){let z=m?P(I[Ne],nt[Ne],yt):I[Ne];if(!b)et(z.x,z.y,f/d*Ee);else C.copy(w.normals[Ee]).multiplyScalar(z.x),X.copy(w.binormals[Ee]).multiplyScalar(z.y),U.copy(A[Ee]).add(C).add(X),et(U.x,U.y,U.z)}for(let Ee=E-1;Ee>=0;Ee--){let Ne=Ee/E,z=p*Math.cos(Ne*Math.PI/2),st=x*Math.sin(Ne*Math.PI/2)+M;for(let Fe=0,lt=de.length;Fe<lt;Fe++){let Pe=P(de[Fe],le[Fe],st);et(Pe.x,Pe.y,f+z)}for(let Fe=0,lt=F.length;Fe<lt;Fe++){let Pe=F[Fe];We=Ve[Fe];for(let Mt=0,ke=Pe.length;Mt<ke;Mt++){let O=P(Pe[Mt],We[Mt],st);if(!b)et(O.x,O.y,f+z);else et(O.x,O.y+A[d-1].y,A[d-1].x+z)}}}Me(),Te();function Me(){let Ee=o.length/3;if(m){let Ne=0,z=ue*Ne;for(let st=0;st<K;st++){let Fe=k[st];Ue(Fe[2]+z,Fe[1]+z,Fe[0]+z)}Ne=d+E*2,z=ue*Ne;for(let st=0;st<K;st++){let Fe=k[st];Ue(Fe[0]+z,Fe[1]+z,Fe[2]+z)}}else{for(let Ne=0;Ne<K;Ne++){let z=k[Ne];Ue(z[2],z[1],z[0])}for(let Ne=0;Ne<K;Ne++){let z=k[Ne];Ue(z[0]+ue*d,z[1]+ue*d,z[2]+ue*d)}}s.addGroup(Ee,o.length/3-Ee,0)}function Te(){let Ee=o.length/3,Ne=0;ze(de,Ne),Ne+=de.length;for(let z=0,st=F.length;z<st;z++){let Fe=F[z];ze(Fe,Ne),Ne+=Fe.length}s.addGroup(Ee,o.length/3-Ee,1)}function ze(Ee,Ne){let z=Ee.length;while(--z>=0){let st=z,Fe=z-1;if(Fe<0)Fe=Ee.length-1;for(let lt=0,Pe=d+E*2;lt<Pe;lt++){let Mt=ue*lt,ke=ue*(lt+1),O=Ne+st+Mt,R=Ne+Fe+Mt,S=Ne+Fe+ke,D=Ne+st+ke;ft(O,R,S,D)}}}function et(Ee,Ne,z){h.push(Ee),h.push(Ne),h.push(z)}function Ue(Ee,Ne,z){it(Ee),it(Ne),it(z);let st=o.length/3,Fe=y.generateTopUV(s,o,st-3,st-2,st-1);tt(Fe[0]),tt(Fe[1]),tt(Fe[2])}function ft(Ee,Ne,z,st){it(Ee),it(Ne),it(st),it(Ne),it(z),it(st);let Fe=o.length/3,lt=y.generateSideWallUV(s,o,Fe-6,Fe-3,Fe-2,Fe-1);tt(lt[0]),tt(lt[1]),tt(lt[3]),tt(lt[1]),tt(lt[2]),tt(lt[3])}function it(Ee){o.push(h[Ee*3+0]),o.push(h[Ee*3+1]),o.push(h[Ee*3+2])}function tt(Ee){a.push(Ee.x),a.push(Ee.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,s=this.parameters.options;return ox(i,s,t)}static fromJSON(t,i){let s=[];for(let a=0,l=t.shapes.length;a<l;a++){let c=i[t.shapes[a]];s.push(c)}let o=t.options.extrudePath;if(o!==void 0)t.options.extrudePath=new Da[o.type]().fromJSON(o);return new Ja(s,t.options)}}var rx={generateTopUV:function(t,i,s,o,a){let l=i[s*3],c=i[s*3+1],h=i[o*3],u=i[o*3+1],d=i[a*3],f=i[a*3+1];return[new Ce(l,c),new Ce(h,u),new Ce(d,f)]},generateSideWallUV:function(t,i,s,o,a,l){let c=i[s*3],h=i[s*3+1],u=i[s*3+2],d=i[o*3],f=i[o*3+1],m=i[o*3+2],p=i[a*3],x=i[a*3+1],M=i[a*3+2],E=i[l*3],_=i[l*3+1],y=i[l*3+2];if(Math.abs(h-f)<Math.abs(c-d))return[new Ce(c,1-u),new Ce(d,1-m),new Ce(p,1-M),new Ce(E,1-y)];else return[new Ce(h,1-u),new Ce(f,1-m),new Ce(x,1-M),new Ce(_,1-y)]}};function ox(t,i,s){if(s.shapes=[],Array.isArray(t))for(let o=0,a=t.length;o<a;o++){let l=t[o];s.shapes.push(l.uuid)}else s.shapes.push(t.uuid);if(s.options=Object.assign({},i),i.extrudePath!==void 0)s.options.extrudePath=i.extrudePath.toJSON();return s}class Eo extends Vc{constructor(t=1,i=0){let s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,a,t,i);this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Eo(t.radius,t.detail)}}class ls extends Xt{constructor(t=1,i=32,s=16,o=0,a=Math.PI*2,l=0,c=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:o,phiLength:a,thetaStart:l,thetaLength:c},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));let h=Math.min(l+c,Math.PI),u=0,d=[],f=new B,m=new B,p=[],x=[],M=[],E=[];for(let _=0;_<=s;_++){let y=[],A=_/s,b=0;if(_===0&&l===0)b=0.5/i;else if(_===s&&h===Math.PI)b=-0.5/i;for(let w=0;w<=i;w++){let X=w/i;f.x=-t*Math.cos(o+X*a)*Math.sin(l+A*c),f.y=t*Math.cos(l+A*c),f.z=t*Math.sin(o+X*a)*Math.sin(l+A*c),x.push(f.x,f.y,f.z),m.copy(f).normalize(),M.push(m.x,m.y,m.z),E.push(X+b,1-A),y.push(u++)}d.push(y)}for(let _=0;_<s;_++)for(let y=0;y<i;y++){let A=d[_][y+1],b=d[_][y],w=d[_+1][y],X=d[_+1][y+1];if(_!==0||l>0)p.push(A,b,X);if(_!==s-1||h<Math.PI)p.push(b,w,X)}this.setIndex(p),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(M,3)),this.setAttribute("uv",new Dt(E,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ai extends Xt{constructor(t=1,i=0.4,s=12,o=48,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:o,arc:a},s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=new B,f=new B,m=new B;for(let p=0;p<=s;p++)for(let x=0;x<=o;x++){let M=x/o*a,E=p/s*Math.PI*2;f.x=(t+i*Math.cos(E))*Math.cos(M),f.y=(t+i*Math.cos(E))*Math.sin(M),f.z=i*Math.sin(E),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/o),u.push(p/s)}for(let p=1;p<=s;p++)for(let x=1;x<=o;x++){let M=(o+1)*p+x-1,E=(o+1)*(p-1)+x-1,_=(o+1)*(p-1)+x,y=(o+1)*p+x;l.push(M,E,y),l.push(E,_,y)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ja extends Xt{constructor(t=new Gc(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),i=64,s=1,o=8,a=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:o,closed:a};let l=t.computeFrenetFrames(i,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new B,h=new B,u=new Ce,d=new B,f=[],m=[],p=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(m,3)),this.setAttribute("uv",new Dt(p,2));function M(){for(let A=0;A<i;A++)E(A);E(a===!1?i:0),y(),_()}function E(A){d=t.getPointAt(A/i,d);let b=l.normals[A],w=l.binormals[A];for(let X=0;X<=o;X++){let C=X/o*Math.PI*2,U=Math.sin(C),Y=-Math.cos(C);h.x=Y*b.x+U*w.x,h.y=Y*b.y+U*w.y,h.z=Y*b.z+U*w.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=d.x+s*h.x,c.y=d.y+s*h.y,c.z=d.z+s*h.z,f.push(c.x,c.y,c.z)}}function _(){for(let A=1;A<=i;A++)for(let b=1;b<=o;b++){let w=(o+1)*(A-1)+(b-1),X=(o+1)*A+(b-1),C=(o+1)*A+b,U=(o+1)*(A-1)+b;x.push(w,X,U),x.push(X,C,U)}}function y(){for(let A=0;A<=i;A++)for(let b=0;b<=o;b++)u.x=A/i,u.y=b/o,p.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ja(new Da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class me extends jn{static get type(){return"MeshStandardMaterial"}constructor(t){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gn extends me{static get type(){return"MeshPhysicalMaterial"}constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+0.4*i)/(1-0.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Pa(t,i,s){if(!t||!s&&t.constructor===i)return t;if(typeof i.BYTES_PER_ELEMENT==="number")return new i(t);return Array.prototype.slice.call(t)}function ax(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function lx(t){function i(a,l){return t[a]-t[l]}let s=t.length,o=Array(s);for(let a=0;a!==s;++a)o[a]=a;return o.sort(i),o}function id(t,i,s){let o=t.length,a=new t.constructor(o);for(let l=0,c=0;c!==o;++l){let h=s[l]*i;for(let u=0;u!==i;++u)a[c++]=t[h+u]}return a}function $d(t,i,s,o){let a=1,l=t[0];while(l!==void 0&&l[o]===void 0)l=t[a++];if(l===void 0)return;let c=l[o];if(c===void 0)return;if(Array.isArray(c))do{if(c=l[o],c!==void 0)i.push(l.time),s.push.apply(s,c);l=t[a++]}while(l!==void 0);else if(c.toArray!==void 0)do{if(c=l[o],c!==void 0)i.push(l.time),c.toArray(s,s.length);l=t[a++]}while(l!==void 0);else do{if(c=l[o],c!==void 0)i.push(l.time),s.push(c);l=t[a++]}while(l!==void 0)}class Ps{constructor(t,i,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new i.constructor(s),this.sampleValues=i,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,s=this._cachedIndex,o=i[s],a=i[s-1];n:{e:{let l;t:{i:if(!(t<o)){for(let c=s+2;;){if(o===void 0){if(t<a)break i;return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===c)break;if(a=o,o=i[++s],t<o)break e}l=i.length;break t}if(!(t>=a)){let c=i[1];if(t<c)s=2,a=c;for(let h=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===h)break;if(o=a,a=i[--s-1],t>=a)break e}l=s,s=0;break t}break n}while(s<l){let c=s+l>>>1;if(t<i[c])l=c;else s=c+1}if(o=i[s],a=i[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=i.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let l=0;l!==o;++l)i[l]=s[a+l];return i}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Jd extends Ps{constructor(t,i,s,o){super(t,i,s,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,i,s){let o=this.parameterPositions,a=t-2,l=t+1,c=o[a],h=o[l];if(c===void 0)switch(this.getSettings_().endingStart){case 2401:a=t,c=2*i-s;break;case 2402:a=o.length-2,c=i+o[a]-o[a+1];break;default:a=t,c=s}if(h===void 0)switch(this.getSettings_().endingEnd){case 2401:l=t,h=2*s-i;break;case 2402:l=1,h=s+o[1]-o[0];break;default:l=t-1,h=i}let u=(s-i)*0.5,d=this.valueSize;this._weightPrev=u/(i-c),this._weightNext=u/(h-s),this._offsetPrev=a*d,this._offsetNext=l*d}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,x=(s-i)/(o-i),M=x*x,E=M*x,_=-m*E+2*m*M-m*x,y=(1+m)*E+(-1.5-2*m)*M+(-0.5+m)*x+1,A=(-1-p)*E+(1.5+p)*M+0.5*x,b=p*E-p*M;for(let w=0;w!==c;++w)a[w]=_*l[d+w]+y*l[u+w]+A*l[h+w]+b*l[f+w];return a}}class jd extends Ps{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(s-i)/(o-i),f=1-d;for(let m=0;m!==c;++m)a[m]=l[u+m]*f+l[h+m]*d;return a}}class Qd extends Ps{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}}class _i{constructor(t,i,s,o){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(i,this.TimeBufferType),this.values=Pa(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,s;if(i.toJSON!==this.toJSON)s=i.toJSON(t);else{s={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let o=t.getInterpolation();if(o!==t.DefaultInterpolation)s.interpolation=o}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Qd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let i;switch(t){case 2300:i=this.InterpolantFactoryMethodDiscrete;break;case 2301:i=this.InterpolantFactoryMethodLinear;break;case 2302:i=this.InterpolantFactoryMethodSmooth;break}if(i===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(s);return console.warn("THREE.KeyframeTrack:",s),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]+=t}return this}scale(t){if(t!==1){let i=this.times;for(let s=0,o=i.length;s!==o;++s)i[s]*=t}return this}trim(t,i){let s=this.times,o=s.length,a=0,l=o-1;while(a!==o&&s[a]<t)++a;while(l!==-1&&s[l]>i)--l;if(++l,a!==0||l!==o){if(a>=l)l=Math.max(l,1),a=l-1;let c=this.getValueSize();this.times=s.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let t=!0,i=this.getValueSize();if(i-Math.floor(i)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let s=this.times,o=this.values,a=s.length;if(a===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let l=null;for(let c=0;c!==a;c++){let h=s[c];if(typeof h==="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),t=!1;break}l=h}if(o!==void 0){if(ax(o))for(let c=0,h=o.length;c!==h;++c){let u=o[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===2302,a=t.length-1,l=1;for(let c=1;c<a;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(!o){let f=c*s,m=f-s,p=f+s;for(let x=0;x!==s;++x){let M=i[f+x];if(M!==i[m+x]||M!==i[p+x]){h=!0;break}}}else h=!0;if(h){if(c!==l){t[l]=t[c];let f=c*s,m=l*s;for(let p=0;p!==s;++p)i[m+p]=i[f+p]}++l}}if(a>0){t[l]=t[a];for(let c=a*s,h=l*s,u=0;u!==s;++u)i[h+u]=i[c+u];++l}if(l!==t.length)this.times=t.slice(0,l),this.values=i.slice(0,l*s);else this.times=t,this.values=i;return this}clone(){let t=this.times.slice(),i=this.values.slice(),o=new this.constructor(this.name,t,i);return o.createInterpolant=this.createInterpolant,o}}_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=2301;class Is extends _i{constructor(t,i,s){super(t,i,s)}}Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=2300;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Xc extends _i{}Xc.prototype.ValueTypeName="color";class os extends _i{}os.prototype.ValueTypeName="number";class ef extends Ps{constructor(t,i,s,o){super(t,i,s,o)}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(s-i)/(o-i),u=t*c;for(let d=u+c;u!==d;u+=4)Bn.slerpFlat(a,0,l,u-c,l,u,h);return a}}class cs extends _i{InterpolantFactoryMethodLinear(t){return new ef(this.times,this.values,this.getValueSize(),t)}}cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ls extends _i{constructor(t,i,s){super(t,i,s)}}Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=2300;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class as extends _i{}as.prototype.ValueTypeName="vector";class Yc{constructor(t="",i=-1,s=[],o=2500){if(this.name=t,this.tracks=s,this.duration=i,this.blendMode=o,this.uuid=si(),this.duration<0)this.resetDuration()}static parse(t){let i=[],s=t.tracks,o=1/(t.fps||1);for(let l=0,c=s.length;l!==c;++l)i.push(hx(s[l]).scale(o));let a=new this(t.name,t.duration,i,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let i=[],s=t.tracks,o={name:t.name,duration:t.duration,tracks:i,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,l=s.length;a!==l;++a)i.push(_i.toJSON(s[a]));return o}static CreateFromMorphTargetSequence(t,i,s,o){let a=i.length,l=[];for(let c=0;c<a;c++){let h=[],u=[];h.push((c+a-1)%a,c,(c+1)%a),u.push(0,1,0);let d=lx(h);if(h=id(h,1,d),u=id(u,1,d),!o&&h[0]===0)h.push(a),u.push(u[0]);l.push(new os(".morphTargetInfluences["+i[c].name+"]",h,u).scale(1/s))}return new this(t,-1,l)}static findByName(t,i){let s=t;if(!Array.isArray(t)){let o=t;s=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<s.length;o++)if(s[o].name===i)return s[o];return null}static CreateClipsFromMorphTargetSequences(t,i,s){let o={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=t.length;c<h;c++){let u=t[c],d=u.name.match(a);if(d&&d.length>1){let f=d[1],m=o[f];if(!m)o[f]=m=[];m.push(u)}}let l=[];for(let c in o)l.push(this.CreateFromMorphTargetSequence(c,o[c],i,s));return l}static parseAnimation(t,i){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let s=function(f,m,p,x,M){if(p.length!==0){let E=[],_=[];if($d(p,E,_,x),E.length!==0)M.push(new f(m,E,_))}},o=[],a=t.name||"default",l=t.fps||30,c=t.blendMode,h=t.length||-1,u=t.hierarchy||[];for(let f=0;f<u.length;f++){let m=u[f].keys;if(!m||m.length===0)continue;if(m[0].morphTargets){let p={},x;for(x=0;x<m.length;x++)if(m[x].morphTargets)for(let M=0;M<m[x].morphTargets.length;M++)p[m[x].morphTargets[M]]=-1;for(let M in p){let E=[],_=[];for(let y=0;y!==m[x].morphTargets.length;++y){let A=m[x];E.push(A.time),_.push(A.morphTarget===M?1:0)}o.push(new os(".morphTargetInfluence["+M+"]",E,_))}h=p.length*l}else{let p=".bones["+i[f].name+"]";s(as,p+".position",m,"pos",o),s(cs,p+".quaternion",m,"rot",o),s(as,p+".scale",m,"scl",o)}}if(o.length===0)return null;return new this(a,h,o,c)}resetDuration(){let t=this.tracks,i=0;for(let s=0,o=t.length;s!==o;++s){let a=this.tracks[s];i=Math.max(i,a.times[a.times.length-1])}return this.duration=i,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let i=0;i<this.tracks.length;i++)t=t&&this.tracks[i].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function cx(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return as;case"color":return Xc;case"quaternion":return cs;case"bool":case"boolean":return Is;case"string":return Ls}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function hx(t){if(t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let i=cx(t.type);if(t.times===void 0){let s=[],o=[];$d(t.keys,s,o,"value"),t.times=s,t.values=o}if(i.parse!==void 0)return i.parse(t);else return new i(t.name,t.times,t.values,t.interpolation)}var ss={enabled:!1,files:{},add:function(t,i){if(this.enabled===!1)return;this.files[t]=i},get:function(t){if(this.enabled===!1)return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class tf{constructor(t,i,s){let o=this,a=!1,l=0,c=0,h=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this.itemStart=function(d){if(c++,a===!1){if(o.onStart!==void 0)o.onStart(d,l,c)}a=!0},this.itemEnd=function(d){if(l++,o.onProgress!==void 0)o.onProgress(d,l,c);if(l===c){if(a=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(d){if(o.onError!==void 0)o.onError(d)},this.resolveURL=function(d){if(h)return h(d);return d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,f){return u.push(d,f),this},this.removeHandler=function(d){let f=u.indexOf(d);if(f!==-1)u.splice(f,2);return this},this.getHandler=function(d){for(let f=0,m=u.length;f<m;f+=2){let p=u[f],x=u[f+1];if(p.global)p.lastIndex=0;if(p.test(d))return x}return null}}}var ux=new tf;class hs{constructor(t){this.manager=t!==void 0?t:ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let s=this;return new Promise(function(o,a){s.load(t,o,i,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={};class nf extends Error{constructor(t,i){super(t);this.response=i}}class Qa extends hs{constructor(t){super(t)}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=ss.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{if(i)i(a);this.manager.itemEnd(t)},0),a;if(Ni[t]!==void 0){Ni[t].push({onLoad:i,onProgress:s,onError:o});return}Ni[t]=[],Ni[t].push({onLoad:i,onProgress:s,onError:o});let l=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then((u)=>{if(u.status===200||u.status===0){if(u.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let d=Ni[t],f=u.body.getReader(),m=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),p=m?parseInt(m):0,x=p!==0,M=0,E=new ReadableStream({start(_){y();function y(){f.read().then(({done:A,value:b})=>{if(A)_.close();else{M+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:p});for(let X=0,C=d.length;X<C;X++){let U=d[X];if(U.onProgress)U.onProgress(w)}_.enqueue(b),y()}},(A)=>{_.error(A)})}}});return new Response(E)}else throw new nf(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then((u)=>{switch(h){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((d)=>new DOMParser().parseFromString(d,c));case"json":return u.json();default:if(c===void 0)return u.text();else{let f=/charset="?([^;"\s]*)"?/i.exec(c),m=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(m);return u.arrayBuffer().then((x)=>p.decode(x))}}}).then((u)=>{ss.add(t,u);let d=Ni[t];delete Ni[t];for(let f=0,m=d.length;f<m;f++){let p=d[f];if(p.onLoad)p.onLoad(u)}}).catch((u)=>{let d=Ni[t];if(d===void 0)throw this.manager.itemError(t),u;delete Ni[t];for(let f=0,m=d.length;f<m;f++){let p=d[f];if(p.onError)p.onError(u)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class sf extends hs{constructor(t){super(t)}load(t,i,s,o){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=ss.get(t);if(l!==void 0)return a.manager.itemStart(t),setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l;let c=lo("img");function h(){if(d(),ss.add(t,this),i)i(this);a.manager.itemEnd(t)}function u(f){if(d(),o)o(f);a.manager.itemError(t),a.manager.itemEnd(t)}function d(){c.removeEventListener("load",h,!1),c.removeEventListener("error",u,!1)}if(c.addEventListener("load",h,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)c.crossOrigin=this.crossOrigin}return a.manager.itemStart(t),c.src=t,c}}class qc extends hs{constructor(t){super(t)}load(t,i,s,o){let a=new fn,l=new sf(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(t,function(c){if(a.image=c,a.needsUpdate=!0,i!==void 0)i(a)},s,o),a}}class So extends Wt{constructor(t,i=1){super();this.isLight=!0,this.type="Light",this.color=new Le(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let i=super.toJSON(t);if(i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0)i.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)i.object.distance=this.distance;if(this.angle!==void 0)i.object.angle=this.angle;if(this.decay!==void 0)i.object.decay=this.decay;if(this.penumbra!==void 0)i.object.penumbra=this.penumbra;if(this.shadow!==void 0)i.object.shadow=this.shadow.toJSON();if(this.target!==void 0)i.object.target=this.target.uuid;return i}}class Zc extends So{constructor(t,i,s){super(t,s);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}var pc=new Tt,sd=new B,rd=new B;class el{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let i=this.camera,s=this.matrix;sd.setFromMatrixPosition(t.matrixWorld),i.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(rd),i.updateMatrixWorld(),pc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),s.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),s.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class rf extends el{constructor(){super(new _n(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let i=this.camera,s=pr*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,a=t.distance||i.far;if(s!==i.fov||o!==i.aspect||a!==i.far)i.fov=s,i.aspect=o,i.far=a,i.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Kc extends So{constructor(t,i,s=0,o=Math.PI/3,a=0,l=2){super(t,i);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=s,this.angle=o,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new rf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}var od=new Tt,Qr=new B,mc=new B;class of extends el{constructor(){super(new _n(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,i=0){let s=this.camera,o=this.matrix,a=t.distance||s.far;if(a!==s.far)s.far=a,s.updateProjectionMatrix();Qr.setFromMatrixPosition(t.matrixWorld),s.position.copy(Qr),mc.copy(s.position),mc.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(mc),s.updateMatrixWorld(),o.makeTranslation(-Qr.x,-Qr.y,-Qr.z),od.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(od)}}class Fs extends So{constructor(t,i,s=0,o=2){super(t,i);this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=o,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class af extends el{constructor(){super(new go(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Mr extends So{constructor(t,i){super(t,i);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new af}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ds{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let i="";for(let s=0,o=t.length;s<o;s++)i+=String.fromCharCode(t[s]);try{return decodeURIComponent(escape(i))}catch(s){return i}}static extractUrlBase(t){let i=t.lastIndexOf("/");if(i===-1)return"./";return t.slice(0,i+1)}static resolveURL(t,i){if(typeof t!=="string"||t==="")return"";if(/^https?:\/\//i.test(i)&&/^\//.test(t))i=i.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(t))return t;if(/^data:.*,.*$/i.test(t))return t;if(/^blob:.*$/i.test(t))return t;return i+t}}class $c extends hs{constructor(t){super(t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,i,s,o){if(t===void 0)t="";if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let a=this,l=ss.get(t);if(l!==void 0){if(a.manager.itemStart(t),l.then){l.then((u)=>{if(i)i(u);a.manager.itemEnd(t)}).catch((u)=>{if(o)o(u)});return}return setTimeout(function(){if(i)i(l);a.manager.itemEnd(t)},0),l}let c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;let h=fetch(t,c).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(u){if(ss.add(t,u),i)i(u);return a.manager.itemEnd(t),u}).catch(function(u){if(o)o(u);ss.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});ss.add(t,h),a.manager.itemStart(t)}}var Jc="\\[\\]\\.:\\/",dx=new RegExp("["+Jc+"]","g"),jc="[^"+Jc+"]",fx="[^"+Jc.replace("\\.","")+"]",px=/((?:WC+[\/:])*)/.source.replace("WC",jc),mx=/(WCOD+)?/.source.replace("WCOD",fx),gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),_x=new RegExp("^"+px+mx+gx+yx+"$"),xx=["material","materials","bones","map"];class lf{constructor(t,i,s){let o=s||Zt.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,o)}getValue(t,i){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];if(o!==void 0)o.getValue(t,i)}setValue(t,i){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].unbind()}}class Zt{constructor(t,i,s){this.path=i,this.parsedPath=s||Zt.parseTrackName(i),this.node=Zt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,s){if(!(t&&t.isAnimationObjectGroup))return new Zt(t,i,s);else return new Zt.Composite(t,i,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(t){let i=_x.exec(t);if(i===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);if(xx.indexOf(a)!==-1)s.nodeName=s.nodeName.substring(0,o),s.objectName=a}if(s.propertyName===null||s.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(i);if(s!==void 0)return s}if(t.children){let s=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===i||c.uuid===i)return c;let h=s(c.children);if(h)return h}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[i++]=s[o]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,{objectName:s,propertyName:o,propertyIndex:a}=i;if(!t)t=Zt.findNode(this.rootNode,i.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let u=i.objectIndex;switch(s){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[o];if(l===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+o+" but it wasn't found.",t);return}let c=this.Versioning.None;if(this.targetObject=t,t.needsUpdate!==void 0)c=this.Versioning.NeedsUpdate;else if(t.matrixWorldNeedsUpdate!==void 0)c=this.Versioning.MatrixWorldNeedsUpdate;let h=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[a]!==void 0)a=t.morphTargetDictionary[a]}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else if(l.fromArray!==void 0&&l.toArray!==void 0)h=this.BindingType.HasFromToArray,this.resolvedProperty=l;else if(Array.isArray(l))h=this.BindingType.EntireArray,this.resolvedProperty=l;else this.propertyName=o;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Zt.Composite=lf;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qx=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";function Qc(t,i){if(i===yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(i===po||i===Ba){let s=t.getIndex();if(s===null){let c=[],h=t.getAttribute("position");if(h!==void 0){for(let u=0;u<h.count;u++)c.push(u);t.setIndex(c),s=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let o=s.count-2,a=[];if(i===po)for(let c=1;c<=o;c++)a.push(s.getX(0)),a.push(s.getX(c)),a.push(s.getX(c+1));else for(let c=0;c<o;c++)if(c%2===0)a.push(s.getX(c)),a.push(s.getX(c+1)),a.push(s.getX(c+2));else a.push(s.getX(c+2)),a.push(s.getX(c+1)),a.push(s.getX(c));if(a.length/3!==o)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let l=t.clone();return l.setIndex(a),l.clearGroups(),l}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",i),t}class rh extends hs{constructor(t){super(t);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new gf(i)}),this.register(function(i){return new yf(i)}),this.register(function(i){return new Tf(i)}),this.register(function(i){return new Af(i)}),this.register(function(i){return new Rf(i)}),this.register(function(i){return new xf(i)}),this.register(function(i){return new Mf(i)}),this.register(function(i){return new vf(i)}),this.register(function(i){return new bf(i)}),this.register(function(i){return new mf(i)}),this.register(function(i){return new Ef(i)}),this.register(function(i){return new _f(i)}),this.register(function(i){return new wf(i)}),this.register(function(i){return new Sf(i)}),this.register(function(i){return new ff(i)}),this.register(function(i){return new Cf(i)}),this.register(function(i){return new Pf(i)})}load(t,i,s,o){let a=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let u=Ds.extractUrlBase(t);l=Ds.resolveURL(u,this.path)}else l=Ds.extractUrlBase(t);this.manager.itemStart(t);let c=function(u){if(o)o(u);else console.error(u);a.manager.itemError(t),a.manager.itemEnd(t)},h=new Qa(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(t,function(u){try{a.parse(u,l,function(d){i(d),a.manager.itemEnd(t)},c)}catch(d){c(d)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){if(this.pluginCallbacks.indexOf(t)===-1)this.pluginCallbacks.push(t);return this}unregister(t){if(this.pluginCallbacks.indexOf(t)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1);return this}parse(t,i,s,o){let a,l={},c={},h=new TextDecoder;if(typeof t==="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(h.decode(new Uint8Array(t,0,4))===If){try{l[Ut.KHR_BINARY_GLTF]=new Lf(t)}catch(f){if(o)o(f);return}a=JSON.parse(l[Ut.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){if(o)o(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Uf(a,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let f=this.pluginCallbacks[d](u);if(!f.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");c[f.name]=f,l[f.name]=!0}if(a.extensionsUsed)for(let d=0;d<a.extensionsUsed.length;++d){let f=a.extensionsUsed[d],m=a.extensionsRequired||[];switch(f){case Ut.KHR_MATERIALS_UNLIT:l[f]=new pf;break;case Ut.KHR_DRACO_MESH_COMPRESSION:l[f]=new Ff(a,this.dracoLoader);break;case Ut.KHR_TEXTURE_TRANSFORM:l[f]=new Df;break;case Ut.KHR_MESH_QUANTIZATION:l[f]=new Nf;break;default:if(m.indexOf(f)>=0&&c[f]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}u.setExtensions(l),u.setPlugins(c),u.parse(s,o)}parseAsync(t,i){let s=this;return new Promise(function(o,a){s.parse(t,i,o,a)})}}function vx(){let t={};return{get:function(i){return t[i]},add:function(i,s){t[i]=s},remove:function(i){delete t[i]},removeAll:function(){t={}}}}var Ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ff{constructor(t){this.parser=t,this.name=Ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,i=this.parser.json.nodes||[];for(let s=0,o=i.length;s<o;s++){let a=i[s];if(a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0)t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let i=this.parser,s="light:"+t,o=i.cache.get(s);if(o)return o;let a=i.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],u,d=new Le(16777215);if(h.color!==void 0)d.setRGB(h.color[0],h.color[1],h.color[2],Ti);let f=h.range!==void 0?h.range:0;switch(h.type){case"directional":u=new Mr(d),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Fs(d),u.distance=f;break;case"spot":u=new Kc(d),u.distance=f,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,u.angle=h.spot.outerConeAngle,u.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}if(u.position.set(0,0,0),u.decay=2,ki(u,h),h.intensity!==void 0)u.intensity=h.intensity;return u.name=i.createUniqueName(h.name||"light_"+t),o=Promise.resolve(u),i.cache.add(s,o),o}getDependency(t,i){if(t!=="light")return;return this._loadLight(i)}createNodeAttachment(t){let i=this,s=this.parser,a=s.json.nodes[t],c=(a.extensions&&a.extensions[this.name]||{}).light;if(c===void 0)return null;return this._loadLight(c).then(function(h){return s._getNodeRef(i.cache,c,h)})}}class pf{constructor(){this.name=Ut.KHR_MATERIALS_UNLIT}getMaterialType(){return vn}extendParams(t,i,s){let o=[];t.color=new Le(1,1,1),t.opacity=1;let a=i.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let l=a.baseColorFactor;t.color.setRGB(l[0],l[1],l[2],Ti),t.opacity=l[3]}if(a.baseColorTexture!==void 0)o.push(s.assignTexture(t,"map",a.baseColorTexture,Hn))}return Promise.all(o)}}class mf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name].emissiveStrength;if(a!==void 0)i.emissiveIntensity=a;return Promise.resolve()}}class gf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.clearcoatFactor!==void 0)i.clearcoat=l.clearcoatFactor;if(l.clearcoatTexture!==void 0)a.push(s.assignTexture(i,"clearcoatMap",l.clearcoatTexture));if(l.clearcoatRoughnessFactor!==void 0)i.clearcoatRoughness=l.clearcoatRoughnessFactor;if(l.clearcoatRoughnessTexture!==void 0)a.push(s.assignTexture(i,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture));if(l.clearcoatNormalTexture!==void 0){if(a.push(s.assignTexture(i,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0){let c=l.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new Ce(c,c)}}return Promise.all(a)}}class yf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_DISPERSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class _f{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.iridescenceFactor!==void 0)i.iridescence=l.iridescenceFactor;if(l.iridescenceTexture!==void 0)a.push(s.assignTexture(i,"iridescenceMap",l.iridescenceTexture));if(l.iridescenceIor!==void 0)i.iridescenceIOR=l.iridescenceIor;if(i.iridescenceThicknessRange===void 0)i.iridescenceThicknessRange=[100,400];if(l.iridescenceThicknessMinimum!==void 0)i.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum;if(l.iridescenceThicknessMaximum!==void 0)i.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum;if(l.iridescenceThicknessTexture!==void 0)a.push(s.assignTexture(i,"iridescenceThicknessMap",l.iridescenceThicknessTexture));return Promise.all(a)}}class xf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[];i.sheenColor=new Le(0,0,0),i.sheenRoughness=0,i.sheen=1;let l=o.extensions[this.name];if(l.sheenColorFactor!==void 0){let c=l.sheenColorFactor;i.sheenColor.setRGB(c[0],c[1],c[2],Ti)}if(l.sheenRoughnessFactor!==void 0)i.sheenRoughness=l.sheenRoughnessFactor;if(l.sheenColorTexture!==void 0)a.push(s.assignTexture(i,"sheenColorMap",l.sheenColorTexture,Hn));if(l.sheenRoughnessTexture!==void 0)a.push(s.assignTexture(i,"sheenRoughnessMap",l.sheenRoughnessTexture));return Promise.all(a)}}class Mf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.transmissionFactor!==void 0)i.transmission=l.transmissionFactor;if(l.transmissionTexture!==void 0)a.push(s.assignTexture(i,"transmissionMap",l.transmissionTexture));return Promise.all(a)}}class vf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0)a.push(s.assignTexture(i,"thicknessMap",l.thicknessTexture));i.attenuationDistance=l.attenuationDistance||1/0;let c=l.attenuationColor||[1,1,1];return i.attenuationColor=new Le().setRGB(c[0],c[1],c[2],Ti),Promise.all(a)}}class bf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let o=this.parser.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=o.extensions[this.name];return i.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class Ef{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0)a.push(s.assignTexture(i,"specularIntensityMap",l.specularTexture));let c=l.specularColorFactor||[1,1,1];if(i.specularColor=new Le().setRGB(c[0],c[1],c[2],Ti),l.specularColorTexture!==void 0)a.push(s.assignTexture(i,"specularColorMap",l.specularColorTexture,Hn));return Promise.all(a)}}class Sf{constructor(t){this.parser=t,this.name=Ut.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(i.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0)a.push(s.assignTexture(i,"bumpMap",l.bumpTexture));return Promise.all(a)}}class wf{constructor(t){this.parser=t,this.name=Ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return null;return Gn}extendMaterialParams(t,i){let s=this.parser,o=s.json.materials[t];if(!o.extensions||!o.extensions[this.name])return Promise.resolve();let a=[],l=o.extensions[this.name];if(l.anisotropyStrength!==void 0)i.anisotropy=l.anisotropyStrength;if(l.anisotropyRotation!==void 0)i.anisotropyRotation=l.anisotropyRotation;if(l.anisotropyTexture!==void 0)a.push(s.assignTexture(i,"anisotropyMap",l.anisotropyTexture));return Promise.all(a)}}class Tf{constructor(t){this.parser=t,this.name=Ut.KHR_TEXTURE_BASISU}loadTexture(t){let i=this.parser,s=i.json,o=s.textures[t];if(!o.extensions||!o.extensions[this.name])return null;let a=o.extensions[this.name],l=i.options.ktx2Loader;if(!l)if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return i.loadTextureImage(t,a.source,l)}}class Af{constructor(t){this.parser=t,this.name=Ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Rf{constructor(t){this.parser=t,this.name=Ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let i=this.name,s=this.parser,o=s.json,a=o.textures[t];if(!a.extensions||!a.extensions[i])return null;let l=a.extensions[i],c=o.images[l.source],h=s.textureLoader;if(c.uri){let u=s.options.manager.getHandler(c.uri);if(u!==null)h=u}return this.detectSupport().then(function(u){if(u)return s.loadTextureImage(t,l.source,h);if(o.extensionsRequired&&o.extensionsRequired.indexOf(i)>=0)throw Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){if(!this.isSupported)this.isSupported=new Promise(function(t){let i=new Image;i.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",i.onload=i.onerror=function(){t(i.height===1)}});return this.isSupported}}class Cf{constructor(t){this.name=Ut.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let i=this.parser.json,s=i.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let o=s.extensions[this.name],a=this.parser.getDependency("buffer",o.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported)if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return a.then(function(c){let h=o.byteOffset||0,u=o.byteLength||0,{count:d,byteStride:f}=o,m=new Uint8Array(c,h,u);if(l.decodeGltfBufferAsync)return l.decodeGltfBufferAsync(d,f,m,o.mode,o.filter).then(function(p){return p.buffer});else return l.ready.then(function(){let p=new ArrayBuffer(d*f);return l.decodeGltfBuffer(new Uint8Array(p),d,f,m,o.mode,o.filter),p})})}else return null}}class Pf{constructor(t){this.name=Ut.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let i=this.parser.json,s=i.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let o=i.meshes[s.mesh];for(let u of o.primitives)if(u.mode!==li.TRIANGLES&&u.mode!==li.TRIANGLE_STRIP&&u.mode!==li.TRIANGLE_FAN&&u.mode!==void 0)return null;let l=s.extensions[this.name].attributes,c=[],h={};for(let u in l)c.push(this.parser.getDependency("accessor",l[u]).then((d)=>(h[u]=d,h[u])));if(c.length<1)return null;return c.push(this.parser.createNodeMesh(t)),Promise.all(c).then((u)=>{let d=u.pop(),f=d.isGroup?d.children:[d],m=u[0].count,p=[];for(let x of f){let M=new Tt,E=new B,_=new Bn,y=new B(1,1,1),A=new Bt(x.geometry,x.material,m);for(let b=0;b<m;b++){if(h.TRANSLATION)E.fromBufferAttribute(h.TRANSLATION,b);if(h.ROTATION)_.fromBufferAttribute(h.ROTATION,b);if(h.SCALE)y.fromBufferAttribute(h.SCALE,b);A.setMatrixAt(b,M.compose(E,_,y))}for(let b in h)if(b==="_COLOR_0"){let w=h[b];A.instanceColor=new gr(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE")x.geometry.setAttribute(b,h[b]);Wt.prototype.copy.call(A,x),this.parser.assignFinalMaterial(A),p.push(A)}if(d.isGroup)return d.clear(),d.add(...p),d;return p[0]})}}var If="glTF",wo=12,cf={JSON:1313821514,BIN:5130562};class Lf{constructor(t){this.name=Ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let i=new DataView(t,0,wo),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==If)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-wo,a=new DataView(t,wo),l=0;while(l<o){let c=a.getUint32(l,!0);l+=4;let h=a.getUint32(l,!0);if(l+=4,h===cf.JSON){let u=new Uint8Array(t,wo+l,c);this.content=s.decode(u)}else if(h===cf.BIN){let u=wo+l;this.body=t.slice(u,u+c)}l+=c}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Ff{constructor(t,i){if(!i)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ut.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){let s=this.json,o=this.dracoLoader,a=t.extensions[this.name].bufferView,l=t.extensions[this.name].attributes,c={},h={},u={};for(let d in l){let f=ih[d]||d.toLowerCase();c[f]=l[d]}for(let d in t.attributes){let f=ih[d]||d.toLowerCase();if(l[d]!==void 0){let m=s.accessors[t.attributes[d]],p=vr[m.componentType];u[f]=p.name,h[f]=m.normalized===!0}}return i.getDependency("bufferView",a).then(function(d){return new Promise(function(f,m){o.decodeDracoFile(d,function(p){for(let x in p.attributes){let M=p.attributes[x],E=h[x];if(E!==void 0)M.normalized=E}f(p)},c,u,Ti,m)})})}}class Df{constructor(){this.name=Ut.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){if((i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0)return t;if(t=t.clone(),i.texCoord!==void 0)t.channel=i.texCoord;if(i.offset!==void 0)t.offset.fromArray(i.offset);if(i.rotation!==void 0)t.rotation=i.rotation;if(i.scale!==void 0)t.repeat.fromArray(i.scale);return t.needsUpdate=!0,t}}class Nf{constructor(){this.name=Ut.KHR_MESH_QUANTIZATION}}class oh extends Ps{constructor(t,i,s,o){super(t,i,s,o)}copySampleValue_(t){let i=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o*3+o;for(let l=0;l!==o;l++)i[l]=s[a+l];return i}interpolate_(t,i,s,o){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,u=c*3,d=o-i,f=(s-i)/d,m=f*f,p=m*f,x=t*u,M=x-u,E=-2*p+3*m,_=p-m,y=1-E,A=_-m+f;for(let b=0;b!==c;b++){let w=l[M+b+c],X=l[M+b+h]*d,C=l[x+b+c],U=l[x+b]*d;a[b]=y*w+A*X+E*C+_*U}return a}}var bx=new Bn;class Of extends oh{interpolate_(t,i,s,o){let a=super.interpolate_(t,i,s,o);return bx.fromArray(a).normalize().toArray(a),a}}var li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hf={9728:Mc,9729:Ha,9984:fd,9985:md,9986:pd,9987:vc},uf={33071:ud,33648:dd,10497:Rs},eh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ih={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ex={CUBICSPLINE:void 0,LINEAR:bc,STEP:gd},th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sx(t){if(t.DefaultMaterial===void 0)t.DefaultMaterial=new me({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cd});return t.DefaultMaterial}function Ns(t,i,s){for(let o in s.extensions)if(t[o]===void 0)i.userData.gltfExtensions=i.userData.gltfExtensions||{},i.userData.gltfExtensions[o]=s.extensions[o]}function ki(t,i){if(i.extras!==void 0)if(typeof i.extras==="object")Object.assign(t.userData,i.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+i.extras)}function wx(t,i,s){let o=!1,a=!1,l=!1;for(let d=0,f=i.length;d<f;d++){let m=i[d];if(m.POSITION!==void 0)o=!0;if(m.NORMAL!==void 0)a=!0;if(m.COLOR_0!==void 0)l=!0;if(o&&a&&l)break}if(!o&&!a&&!l)return Promise.resolve(t);let c=[],h=[],u=[];for(let d=0,f=i.length;d<f;d++){let m=i[d];if(o){let p=m.POSITION!==void 0?s.getDependency("accessor",m.POSITION):t.attributes.position;c.push(p)}if(a){let p=m.NORMAL!==void 0?s.getDependency("accessor",m.NORMAL):t.attributes.normal;h.push(p)}if(l){let p=m.COLOR_0!==void 0?s.getDependency("accessor",m.COLOR_0):t.attributes.color;u.push(p)}}return Promise.all([Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let f=d[0],m=d[1],p=d[2];if(o)t.morphAttributes.position=f;if(a)t.morphAttributes.normal=m;if(l)t.morphAttributes.color=p;return t.morphTargetsRelative=!0,t})}function Tx(t,i){if(t.updateMorphTargets(),i.weights!==void 0)for(let s=0,o=i.weights.length;s<o;s++)t.morphTargetInfluences[s]=i.weights[s];if(i.extras&&Array.isArray(i.extras.targetNames)){let s=i.extras.targetNames;if(t.morphTargetInfluences.length===s.length){t.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++)t.morphTargetDictionary[s[o]]=o}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ax(t){let i,s=t.extensions&&t.extensions[Ut.KHR_DRACO_MESH_COMPRESSION];if(s)i="draco:"+s.bufferView+":"+s.indices+":"+nh(s.attributes);else i=t.indices+":"+nh(t.attributes)+":"+t.mode;if(t.targets!==void 0)for(let o=0,a=t.targets.length;o<a;o++)i+=":"+nh(t.targets[o]);return i}function nh(t){let i="",s=Object.keys(t).sort();for(let o=0,a=s.length;o<a;o++)i+=s[o]+":"+t[s[o]]+";";return i}function sh(t){switch(t){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rx(t){if(t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0)return"image/webp";if(t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Cx=new Tt;class Uf{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,o=-1,a=!1,l=-1;if(typeof navigator<"u"){let c=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(c)===!0;let h=c.match(/Version\/(\d+)/);o=s&&h?parseInt(h[1],10):-1,a=c.indexOf("Firefox")>-1,l=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||s&&o<17||a&&l<98)this.textureLoader=new qc(this.options.manager);else this.textureLoader=new $c(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){let s=this,o=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(l){let c={scene:l[0][o.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:o.asset,parser:s,userData:{}};return Ns(a,c,o),ki(c,o),Promise.all(s._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(let h of c.scenes)h.updateMatrixWorld();t(c)})}).catch(i)}_markDefs(){let t=this.json.nodes||[],i=this.json.skins||[],s=this.json.meshes||[];for(let o=0,a=i.length;o<a;o++){let l=i[o].joints;for(let c=0,h=l.length;c<h;c++)t[l[c]].isBone=!0}for(let o=0,a=t.length;o<a;o++){let l=t[o];if(l.mesh!==void 0){if(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0)s[l.mesh].isSkinnedMesh=!0}if(l.camera!==void 0)this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(t,i){if(i===void 0)return;if(t.refs[i]===void 0)t.refs[i]=t.uses[i]=0;t.refs[i]++}_getNodeRef(t,i,s){if(t.refs[i]<=1)return s;let o=s.clone(),a=(l,c)=>{let h=this.associations.get(l);if(h!=null)this.associations.set(c,h);for(let[u,d]of l.children.entries())a(d,c.children[u])};return a(s,o),o.name+="_instance_"+t.uses[i]++,o}_invokeOne(t){let i=Object.values(this.plugins);i.push(this);for(let s=0;s<i.length;s++){let o=t(i[s]);if(o)return o}return null}_invokeAll(t){let i=Object.values(this.plugins);i.unshift(this);let s=[];for(let o=0;o<i.length;o++){let a=t(i[o]);if(a)s.push(a)}return s}getDependency(t,i){let s=t+":"+i,o=this.cache.get(s);if(!o){switch(t){case"scene":o=this.loadScene(i);break;case"node":o=this._invokeOne(function(a){return a.loadNode&&a.loadNode(i)});break;case"mesh":o=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(i)});break;case"accessor":o=this.loadAccessor(i);break;case"bufferView":o=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(i)});break;case"buffer":o=this.loadBuffer(i);break;case"material":o=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(i)});break;case"texture":o=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(i)});break;case"skin":o=this.loadSkin(i);break;case"animation":o=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(i)});break;case"camera":o=this.loadCamera(i);break;default:if(o=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,i)}),!o)throw Error("Unknown type: "+t);break}this.cache.add(s,o)}return o}getDependencies(t){let i=this.cache.get(t);if(!i){let s=this,o=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(o.map(function(a,l){return s.getDependency(t,l)})),this.cache.add(t,i)}return i}loadBuffer(t){let i=this.json.buffers[t],s=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[Ut.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(a,l){s.load(Ds.resolveURL(i.uri,o.path),a,void 0,function(){l(Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){let i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(s){let o=i.byteLength||0,a=i.byteOffset||0;return s.slice(a,a+o)})}loadAccessor(t){let i=this,s=this.json,o=this.json.accessors[t];if(o.bufferView===void 0&&o.sparse===void 0){let l=eh[o.type],c=vr[o.componentType],h=o.normalized===!0,u=new c(o.count*l);return Promise.resolve(new Kt(u,l,h))}let a=[];if(o.bufferView!==void 0)a.push(this.getDependency("bufferView",o.bufferView));else a.push(null);if(o.sparse!==void 0)a.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",o.sparse.values.bufferView));return Promise.all(a).then(function(l){let c=l[0],h=eh[o.type],u=vr[o.componentType],d=u.BYTES_PER_ELEMENT,f=d*h,m=o.byteOffset||0,p=o.bufferView!==void 0?s.bufferViews[o.bufferView].byteStride:void 0,x=o.normalized===!0,M,E;if(p&&p!==f){let _=Math.floor(m/p),y="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+_+":"+o.count,A=i.cache.get(y);if(!A)M=new u(c,_*p,o.count*p/d),A=new _o(M,p/d),i.cache.add(y,A);E=new Ts(A,h,m%p/d,x)}else{if(c===null)M=new u(o.count*h);else M=new u(c,m,o.count*h);E=new Kt(M,h,x)}if(o.sparse!==void 0){let _=eh.SCALAR,y=vr[o.sparse.indices.componentType],A=o.sparse.indices.byteOffset||0,b=o.sparse.values.byteOffset||0,w=new y(l[1],A,o.sparse.count*_),X=new u(l[2],b,o.sparse.count*h);if(c!==null)E=new Kt(E.array.slice(),E.itemSize,E.normalized);E.normalized=!1;for(let C=0,U=w.length;C<U;C++){let Y=w[C];if(E.setX(Y,X[C*h]),h>=2)E.setY(Y,X[C*h+1]);if(h>=3)E.setZ(Y,X[C*h+2]);if(h>=4)E.setW(Y,X[C*h+3]);if(h>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}E.normalized=x}return E})}loadTexture(t){let i=this.json,s=this.options,a=i.textures[t].source,l=i.images[a],c=this.textureLoader;if(l.uri){let h=s.manager.getHandler(l.uri);if(h!==null)c=h}return this.loadTextureImage(t,a,c)}loadTextureImage(t,i,s){let o=this,a=this.json,l=a.textures[t],c=a.images[i],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];let u=this.loadImageSource(i,s).then(function(d){if(d.flipY=!1,d.name=l.name||c.name||"",d.name===""&&typeof c.uri==="string"&&c.uri.startsWith("data:image/")===!1)d.name=c.uri;let m=(a.samplers||{})[l.sampler]||{};return d.magFilter=hf[m.magFilter]||Ha,d.minFilter=hf[m.minFilter]||vc,d.wrapS=uf[m.wrapS]||Rs,d.wrapT=uf[m.wrapT]||Rs,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Mc&&d.minFilter!==Ha,o.associations.set(d,{textures:t}),d}).catch(function(){return null});return this.textureCache[h]=u,u}loadImageSource(t,i){let s=this,o=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then((f)=>f.clone());let l=o.images[t],c=self.URL||self.webkitURL,h=l.uri||"",u=!1;if(l.bufferView!==void 0)h=s.getDependency("bufferView",l.bufferView).then(function(f){u=!0;let m=new Blob([f],{type:l.mimeType});return h=c.createObjectURL(m),h});else if(l.uri===void 0)throw Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(f){return new Promise(function(m,p){let x=m;if(i.isImageBitmapLoader===!0)x=function(M){let E=new fn(M);E.needsUpdate=!0,m(E)};i.load(Ds.resolveURL(f,a.path),x,void 0,p)})}).then(function(f){if(u===!0)c.revokeObjectURL(h);return ki(f,l),f.userData.mimeType=l.mimeType||Rx(l.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),f});return this.sourceCache[t]=d,d}assignTexture(t,i,s,o){let a=this;return this.getDependency("texture",s.index).then(function(l){if(!l)return null;if(s.texCoord!==void 0&&s.texCoord>0)l=l.clone(),l.channel=s.texCoord;if(a.extensions[Ut.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[Ut.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let h=a.associations.get(l);l=a.extensions[Ut.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}if(o!==void 0)l.colorSpace=o;return t[i]=l,l})}assignFinalMaterial(t){let{geometry:i,material:s}=t,o=i.attributes.tangent===void 0,a=i.attributes.color!==void 0,l=i.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Ui,jn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,h.sizeAttenuation=!1,this.cache.add(c,h);s=h}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,h=this.cache.get(c);if(!h)h=new Xa,jn.prototype.copy.call(h,s),h.color.copy(s.color),h.map=s.map,this.cache.add(c,h);s=h}if(o||a||l){let c="ClonedMaterial:"+s.uuid+":";if(o)c+="derivative-tangents:";if(a)c+="vertex-colors:";if(l)c+="flat-shading:";let h=this.cache.get(c);if(!h){if(h=s.clone(),a)h.vertexColors=!0;if(l)h.flatShading=!0;if(o){if(h.normalScale)h.normalScale.y*=-1;if(h.clearcoatNormalScale)h.clearcoatNormalScale.y*=-1}this.cache.add(c,h),this.associations.set(h,this.associations.get(s))}s=h}t.material=s}getMaterialType(){return me}loadMaterial(t){let i=this,s=this.json,o=this.extensions,a=s.materials[t],l,c={},h=a.extensions||{},u=[];if(h[Ut.KHR_MATERIALS_UNLIT]){let f=o[Ut.KHR_MATERIALS_UNLIT];l=f.getMaterialType(),u.push(f.extendParams(c,a,i))}else{let f=a.pbrMetallicRoughness||{};if(c.color=new Le(1,1,1),c.opacity=1,Array.isArray(f.baseColorFactor)){let m=f.baseColorFactor;c.color.setRGB(m[0],m[1],m[2],Ti),c.opacity=m[3]}if(f.baseColorTexture!==void 0)u.push(i.assignTexture(c,"map",f.baseColorTexture,Hn));if(c.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,c.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0)u.push(i.assignTexture(c,"metalnessMap",f.metallicRoughnessTexture)),u.push(i.assignTexture(c,"roughnessMap",f.metallicRoughnessTexture));l=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(t)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(t,c)})))}if(a.doubleSided===!0)c.side=Un;let d=a.alphaMode||th.OPAQUE;if(d===th.BLEND)c.transparent=!0,c.depthWrite=!1;else if(c.transparent=!1,d===th.MASK)c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:0.5;if(a.normalTexture!==void 0&&l!==vn){if(u.push(i.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new Ce(1,1),a.normalTexture.scale!==void 0){let f=a.normalTexture.scale;c.normalScale.set(f,f)}}if(a.occlusionTexture!==void 0&&l!==vn){if(u.push(i.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0)c.aoMapIntensity=a.occlusionTexture.strength}if(a.emissiveFactor!==void 0&&l!==vn){let f=a.emissiveFactor;c.emissive=new Le().setRGB(f[0],f[1],f[2],Ti)}if(a.emissiveTexture!==void 0&&l!==vn)u.push(i.assignTexture(c,"emissiveMap",a.emissiveTexture,Hn));return Promise.all(u).then(function(){let f=new l(c);if(a.name)f.name=a.name;if(ki(f,a),i.associations.set(f,{materials:t}),a.extensions)Ns(o,f,a);return f})}createUniqueName(t){let i=Zt.sanitizeNodeName(t||"");if(i in this.nodeNamesUsed)return i+"_"+ ++this.nodeNamesUsed[i];else return this.nodeNamesUsed[i]=0,i}loadGeometries(t){let i=this,s=this.extensions,o=this.primitiveCache;function a(c){return s[Ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,i).then(function(h){return df(h,c,i)})}let l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c],d=Ax(u),f=o[d];if(f)l.push(f.promise);else{let m;if(u.extensions&&u.extensions[Ut.KHR_DRACO_MESH_COMPRESSION])m=a(u);else m=df(new Xt,u,i);o[d]={primitive:u,promise:m},l.push(m)}}return Promise.all(l)}loadMesh(t){let i=this,s=this.json,o=this.extensions,a=s.meshes[t],l=a.primitives,c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h].material===void 0?Sx(this.cache):this.getDependency("material",l[h].material);c.push(d)}return c.push(i.loadGeometries(l)),Promise.all(c).then(function(h){let u=h.slice(0,h.length-1),d=h[h.length-1],f=[];for(let p=0,x=d.length;p<x;p++){let M=d[p],E=l[p],_,y=u[p];if(E.mode===li.TRIANGLES||E.mode===li.TRIANGLE_STRIP||E.mode===li.TRIANGLE_FAN||E.mode===void 0){if(_=a.isSkinnedMesh===!0?new Dc(M,y):new ne(M,y),_.isSkinnedMesh===!0)_.normalizeSkinWeights();if(E.mode===li.TRIANGLE_STRIP)_.geometry=Qc(_.geometry,Ba);else if(E.mode===li.TRIANGLE_FAN)_.geometry=Qc(_.geometry,po)}else if(E.mode===li.LINES)_=new Oc(M,y);else if(E.mode===li.LINE_STRIP)_=new Mo(M,y);else if(E.mode===li.LINE_LOOP)_=new Uc(M,y);else if(E.mode===li.POINTS)_=new Hi(M,y);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+E.mode);if(Object.keys(_.geometry.morphAttributes).length>0)Tx(_,a);if(_.name=i.createUniqueName(a.name||"mesh_"+t),ki(_,a),E.extensions)Ns(o,_,E);i.assignFinalMaterial(_),f.push(_)}for(let p=0,x=f.length;p<x;p++)i.associations.set(f[p],{meshes:t,primitives:p});if(f.length===1){if(a.extensions)Ns(o,f[0],a);return f[0]}let m=new Ft;if(a.extensions)Ns(o,m,a);i.associations.set(m,{meshes:t});for(let p=0,x=f.length;p<x;p++)m.add(f[p]);return m})}loadCamera(t){let i,s=this.json.cameras[t],o=s[s.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(s.type==="perspective")i=new _n(_d.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2000000);else if(s.type==="orthographic")i=new go(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar);if(s.name)i.name=this.createUniqueName(s.name);return ki(i,s),Promise.resolve(i)}loadSkin(t){let i=this.json.skins[t],s=[];for(let o=0,a=i.joints.length;o<a;o++)s.push(this._loadNodeShallow(i.joints[o]));if(i.inverseBindMatrices!==void 0)s.push(this.getDependency("accessor",i.inverseBindMatrices));else s.push(null);return Promise.all(s).then(function(o){let a=o.pop(),l=o,c=[],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];if(f){c.push(f);let m=new Tt;if(a!==null)m.fromArray(a.array,u*16);h.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[u])}return new Va(c,h)})}loadAnimation(t){let i=this.json,s=this,o=i.animations[t],a=o.name?o.name:"animation_"+t,l=[],c=[],h=[],u=[],d=[];for(let f=0,m=o.channels.length;f<m;f++){let p=o.channels[f],x=o.samplers[p.sampler],M=p.target,E=M.node,_=o.parameters!==void 0?o.parameters[x.input]:x.input,y=o.parameters!==void 0?o.parameters[x.output]:x.output;if(M.node===void 0)continue;l.push(this.getDependency("node",E)),c.push(this.getDependency("accessor",_)),h.push(this.getDependency("accessor",y)),u.push(x),d.push(M)}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u),Promise.all(d)]).then(function(f){let m=f[0],p=f[1],x=f[2],M=f[3],E=f[4],_=[];for(let y=0,A=m.length;y<A;y++){let b=m[y],w=p[y],X=x[y],C=M[y],U=E[y];if(b===void 0)continue;if(b.updateMatrix)b.updateMatrix();let Y=s._createAnimationTracks(b,w,X,C,U);if(Y)for(let I=0;I<Y.length;I++)_.push(Y[I])}return new Yc(a,void 0,_)})}createNodeMesh(t){let i=this.json,s=this,o=i.nodes[t];if(o.mesh===void 0)return null;return s.getDependency("mesh",o.mesh).then(function(a){let l=s._getNodeRef(s.meshCache,o.mesh,a);if(o.weights!==void 0)l.traverse(function(c){if(!c.isMesh)return;for(let h=0,u=o.weights.length;h<u;h++)c.morphTargetInfluences[h]=o.weights[h]});return l})}loadNode(t){let i=this.json,s=this,o=i.nodes[t],a=s._loadNodeShallow(t),l=[],c=o.children||[];for(let u=0,d=c.length;u<d;u++)l.push(s.getDependency("node",c[u]));let h=o.skin===void 0?Promise.resolve(null):s.getDependency("skin",o.skin);return Promise.all([a,Promise.all(l),h]).then(function(u){let d=u[0],f=u[1],m=u[2];if(m!==null)d.traverse(function(p){if(!p.isSkinnedMesh)return;p.bind(m,Cx)});for(let p=0,x=f.length;p<x;p++)d.add(f[p]);return d})}_loadNodeShallow(t){let i=this.json,s=this.extensions,o=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=i.nodes[t],l=a.name?o.createUniqueName(a.name):"",c=[],h=o._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(t)});if(h)c.push(h);if(a.camera!==void 0)c.push(o.getDependency("camera",a.camera).then(function(u){return o._getNodeRef(o.cameraCache,a.camera,u)}));return o._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(t)}).forEach(function(u){c.push(u)}),this.nodeCache[t]=Promise.all(c).then(function(u){let d;if(a.isBone===!0)d=new Wa;else if(u.length>1)d=new Ft;else if(u.length===1)d=u[0];else d=new Wt;if(d!==u[0])for(let f=0,m=u.length;f<m;f++)d.add(u[f]);if(a.name)d.userData.name=a.name,d.name=l;if(ki(d,a),a.extensions)Ns(s,d,a);if(a.matrix!==void 0){let f=new Tt;f.fromArray(a.matrix),d.applyMatrix4(f)}else{if(a.translation!==void 0)d.position.fromArray(a.translation);if(a.rotation!==void 0)d.quaternion.fromArray(a.rotation);if(a.scale!==void 0)d.scale.fromArray(a.scale)}if(!o.associations.has(d))o.associations.set(d,{});return o.associations.get(d).nodes=t,d}),this.nodeCache[t]}loadScene(t){let i=this.extensions,s=this.json.scenes[t],o=this,a=new Ft;if(s.name)a.name=o.createUniqueName(s.name);if(ki(a,s),s.extensions)Ns(i,a,s);let l=s.nodes||[],c=[];for(let h=0,u=l.length;h<u;h++)c.push(o.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let d=0,f=h.length;d<f;d++)a.add(h[d]);let u=(d)=>{let f=new Map;for(let[m,p]of o.associations)if(m instanceof jn||m instanceof fn)f.set(m,p);return d.traverse((m)=>{let p=o.associations.get(m);if(p!=null)f.set(m,p)}),f};return o.associations=u(a),a})}_createAnimationTracks(t,i,s,o,a){let l=[],c=t.name?t.name:t.uuid,h=[];if(us[a.path]===us.weights)t.traverse(function(m){if(m.morphTargetInfluences)h.push(m.name?m.name:m.uuid)});else h.push(c);let u;switch(us[a.path]){case us.weights:u=os;break;case us.rotation:u=cs;break;case us.position:case us.scale:u=as;break;default:switch(s.itemSize){case 1:u=os;break;case 2:case 3:default:u=as;break}break}let d=o.interpolation!==void 0?Ex[o.interpolation]:bc,f=this._getArrayFromAccessor(s);for(let m=0,p=h.length;m<p;m++){let x=new u(h[m]+"."+us[a.path],i.array,f,d);if(o.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);l.push(x)}return l}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){let s=sh(i.constructor),o=new Float32Array(i.length);for(let a=0,l=i.length;a<l;a++)o[a]=i[a]*s;i=o}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){return new(this instanceof cs?Of:oh)(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Px(t,i,s){let o=i.attributes,a=new zn;if(o.POSITION!==void 0){let h=s.json.accessors[o.POSITION],{min:u,max:d}=h;if(u!==void 0&&d!==void 0){if(a.set(new B(u[0],u[1],u[2]),new B(d[0],d[1],d[2])),h.normalized){let f=sh(vr[h.componentType]);a.min.multiplyScalar(f),a.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let l=i.targets;if(l!==void 0){let h=new B,u=new B;for(let d=0,f=l.length;d<f;d++){let m=l[d];if(m.POSITION!==void 0){let p=s.json.accessors[m.POSITION],{min:x,max:M}=p;if(x!==void 0&&M!==void 0){if(u.setX(Math.max(Math.abs(x[0]),Math.abs(M[0]))),u.setY(Math.max(Math.abs(x[1]),Math.abs(M[1]))),u.setZ(Math.max(Math.abs(x[2]),Math.abs(M[2]))),p.normalized){let E=sh(vr[p.componentType]);u.multiplyScalar(E)}h.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(h)}t.boundingBox=a;let c=new oi;a.getCenter(c.center),c.radius=a.min.distanceTo(a.max)/2,t.boundingSphere=c}function df(t,i,s){let o=i.attributes,a=[];function l(c,h){return s.getDependency("accessor",c).then(function(u){t.setAttribute(h,u)})}for(let c in o){let h=ih[c]||c.toLowerCase();if(h in t.attributes)continue;a.push(l(o[c],h))}if(i.indices!==void 0&&!t.index){let c=s.getDependency("accessor",i.indices).then(function(h){t.setIndex(h)});a.push(c)}if(Ht.workingColorSpace!==Ti&&"COLOR_0"in o)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ht.workingColorSpace}" not supported.`);return ki(t,i),Px(t,i,s),Promise.all(a).then(function(){return i.targets!==void 0?wx(t,i.targets,s):t})}class ah extends yo{constructor(){super();let t=new Be;t.deleteAttribute("uv");let i=new me({side:Oa}),s=new me,o=new Fs(16777215,900,28,2);o.position.set(0.418,16.199,0.3),this.add(o);let a=new ne(t,i);a.position.set(-0.757,13.219,0.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new ne(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-0.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new ne(t,s);c.position.set(-5.607,-0.754,-0.758),c.rotation.set(0,0.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new ne(t,s);h.position.set(6.167,0.857,7.803),h.rotation.set(0,0.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new ne(t,s);u.position.set(-2.017,0.018,6.124),u.rotation.set(0,0.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new ne(t,s);d.position.set(2.291,-0.756,-2.621),d.rotation.set(0,-0.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new ne(t,s);f.position.set(-2.193,-0.369,-5.547),f.rotation.set(0,0.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let m=new ne(t,br(50));m.position.set(-16.116,14.37,8.208),m.scale.set(0.1,2.428,2.739),this.add(m);let p=new ne(t,br(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(0.1,2.425,2.751),this.add(p);let x=new ne(t,br(17));x.position.set(14.904,12.198,-1.832),x.scale.set(0.15,4.265,6.331),this.add(x);let M=new ne(t,br(43));M.position.set(-0.462,8.89,14.52),M.scale.set(4.38,5.441,0.088),this.add(M);let E=new ne(t,br(20));E.position.set(3.235,11.486,-12.541),E.scale.set(2.5,2,0.1),this.add(E);let _=new ne(t,br(100));_.position.set(0,20,0),_.scale.set(1,0.1,1),this.add(_)}dispose(){let t=new Set;this.traverse((i)=>{if(i.isMesh)t.add(i.geometry),t.add(i.material)});for(let i of t)i.dispose()}}function br(t){let i=new vn;return i.color.setScalar(t),i}var Hf="./cone-nkg3wyn5.glb";var Bf="./tyre-ew7dp6ps.glb";var kf="./barrier-red-sagyc5bd.glb";var zf="./barrier-white-z7a6s81z.glb";var Gf="./fence-d380zts6.glb";var Wf="./light-post-124gww23.glb";var Ux=(t)=>new URL(t,import.meta.url).href,tl=["classic","twin","diagonal","retro","split","chevron"],Qf={helmet:"#ffd12e",helmetStripe:"#16161d",suit:"#e10600",gloves:"#f2f0ea",pattern:"stripe"},Vf={soft:"#e10600",medium:"#ffd12e",hard:"#f2f0ea",wet:"#3671c6",inter:"#43b02a",intermediate:"#43b02a"},Hx=new Set;function Wn(t,i,s,o){let l=[],c=[],h=[];t.forEach((m)=>{let p=(m.y0+m.y1)/2,x=Math.max(0.01,(m.y1-m.y0)/2);for(let M=0;M<14;M++){let E=M/14*Math.PI*2,_=Math.cos(E),y=Math.sin(E),A=Math.sign(_)*Math.pow(Math.abs(_),0.72)*m.w,b=p+Math.sign(y)*Math.pow(Math.abs(y),0.8)*x;l.push(m.x,b,A),c.push(m.x*0.45,M/14*2)}});for(let m=0;m<t.length-1;m++)for(let p=0;p<14;p++){let x=(p+1)%14,M=m*14+p,E=m*14+x,_=(m+1)*14+p,y=(m+1)*14+x;h.push(M,_,E,E,_,y)}let u=(m,p)=>{let x=l.length/3;l.push(m.x,(m.y0+m.y1)/2,0),c.push(m.x*0.45,0.5);let M=t.indexOf(m)*14;for(let E=0;E<14;E++){let _=(E+1)%14;if(p)h.push(x,M+_,M+E);else h.push(x,M+E,M+_)}};u(t[0],!0),u(t[t.length-1],!1);let d=new Xt;d.setAttribute("position",new Dt(l,3)),d.setAttribute("uv",new Dt(c,2)),d.setIndex(h),d.computeVertexNormals();let f=new ne(d,i);return f.castShadow=!o,s.add(f),f}var Xf=["1950s","1960s","1970s","1980s","1990s","2000s","2014","2022","2026"],xi={frontX:1.78,rearX:-1.72,halfW:0.95,tyreRF:0.35,tyreRR:0.36,tyreWF:0.42,tyreWR:0.5,noseTip:2.78,tailX:-2.82,helmetX:0.02,helmetY:0.94,bodyHalf:0.37,style:"active26",halo:!0,airbox:"modern",sidepod:"sculpted",fw:"active",fwW:1.9,rw:"active",rwW:1.02,rwY:0.98,floor:"ground",tyre:"slick",rim:"cover",fin:!0,barge:!1,beam:!0,drs:!0,exhaust:"modern",mirrors:"modern",openFace:!1,windscreen:!1,rollbar:!1,gills:!0,chimneys:!1},ep={"2026":{...xi},"2022":{...xi,style:"ground22",frontX:1.8,rearX:-1.8,halfW:1,tyreRF:0.36,tyreRR:0.37,tyreWF:0.46,tyreWR:0.55,noseTip:2.82,tailX:-2.9,fw:"modern",fwW:2,rw:"curved",rwW:1.08},"2014":{...xi,style:"hybrid14",halo:!1,frontX:1.75,rearX:-1.55,halfW:0.9,tyreRF:0.33,tyreRR:0.33,tyreWF:0.34,tyreWR:0.4,noseTip:2.72,tailX:-2.78,helmetX:0.1,helmetY:0.9,bodyHalf:0.34,sidepod:"undercut",fw:"complex",fwW:1.65,rw:"tall",rwW:0.78,rwY:1.02,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,gills:!0},"2000s":{...xi,style:"groove00",halo:!1,frontX:1.7,rearX:-1.3,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.38,noseTip:2.66,tailX:-2.62,helmetX:0.15,helmetY:0.88,bodyHalf:0.32,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"narrow",rwW:0.8,rwY:1,floor:"diffuser",tyre:"grooved",rim:"open",fin:!0,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1,chimneys:!0},"1990s":{...xi,style:"raised90",halo:!1,frontX:1.65,rearX:-1.25,halfW:0.9,tyreRF:0.33,tyreRR:0.35,tyreWF:0.32,tyreWR:0.4,noseTip:2.58,tailX:-2.55,helmetX:0.15,helmetY:0.9,bodyHalf:0.33,sidepod:"narrow",fw:"standard",fwW:1.4,rw:"standard",rwW:0.92,rwY:0.96,floor:"diffuser",rim:"open",fin:!1,barge:!0,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1980s":{...xi,style:"turbo80",halo:!1,frontX:1.6,rearX:-1.2,halfW:0.98,tyreRF:0.33,tyreRR:0.37,tyreWF:0.34,tyreWR:0.52,noseTip:2.5,tailX:-2.42,helmetX:0.1,helmetY:0.92,bodyHalf:0.34,airbox:"small",sidepod:"wide",fw:"simple",fwW:1.7,rw:"big",rwW:1.1,rwY:1,floor:"flat",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"turbo",mirrors:"small",gills:!1},"1970s":{...xi,style:"wedge70",halo:!1,frontX:1.55,rearX:-1.15,halfW:0.92,tyreRF:0.33,tyreRR:0.37,tyreWF:0.32,tyreWR:0.48,noseTip:2.42,tailX:-2.1,helmetX:0.05,helmetY:0.95,bodyHalf:0.32,airbox:"tall",sidepod:"rad",fw:"small",fwW:1.55,rw:"high",rwW:1.05,rwY:1.18,floor:"none",rim:"open",fin:!1,beam:!1,drs:!1,exhaust:"rear",mirrors:"small",gills:!1},"1960s":{...xi,style:"cigar60",halo:!1,frontX:1.45,rearX:-1,halfW:0.75,tyreRF:0.33,tyreRR:0.35,tyreWF:0.24,tyreWR:0.3,noseTip:2.18,tailX:-1.88,helmetX:-0.15,helmetY:0.92,bodyHalf:0.27,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"lip",rwW:0.7,rwY:0.78,floor:"none",tyre:"tread",rim:"steel",fin:!1,beam:!1,drs:!1,exhaust:"trumpet",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!0,gills:!1},"1950s":{...xi,style:"classic50",halo:!1,frontX:1.5,rearX:-1,halfW:0.72,tyreRF:0.34,tyreRR:0.36,tyreWF:0.19,tyreWR:0.22,noseTip:2.28,tailX:-1.98,helmetX:-0.55,helmetY:1.02,bodyHalf:0.3,airbox:"none",sidepod:"none",fw:"none",fwW:0,rw:"none",rwW:0,rwY:0,floor:"none",tyre:"tread",rim:"spoke",fin:!1,beam:!1,drs:!1,exhaust:"side",mirrors:"round",openFace:!0,windscreen:!0,rollbar:!1,gills:!1}},Vn=new Be(1,1,1),Ao=new rn(0.5,0.5,1,10),Os=new ls(1,20,14),lh=new pn(1,1),Yf=new Map,Ai=new Map,qf=new Map;function bn(t,i){let s=Yf.get(t);if(!s)s=i(),Yf.set(t,s);return s}function ol(t,i,s,o){let a=qf.get(t);if(!a){let l=document.createElement("canvas");l.width=i,l.height=s,o(l.getContext("2d")),a=new Bi(l),a.anisotropy=4,a.colorSpace=Hn,qf.set(t,a)}return a}function Bx(t){return ol(`tyre-${t}`,512,128,(i)=>{i.fillStyle="#1d1d22",i.fillRect(0,0,512,128);for(let o=0;o<2600;o++){let a=22+o*37%26;i.fillStyle=`rgb(${a},${a},${a+4})`,i.fillRect(o*53%512,o*29%128,2,2)}let s=(o)=>(1-o)*128;i.fillStyle="rgba(232,228,218,0.85)",i.font="bold 17px sans-serif",i.textAlign="center";for(let o of[0.07,0.93])for(let a=0;a<4;a++)i.fillText(t==="tread"?"• RACING •":"• SLICK • F1 •",64+a*128,s(o)+6);i.strokeStyle="rgba(232,228,218,0.35)",i.lineWidth=2;for(let o of[0.13,0.87])i.beginPath(),i.moveTo(0,s(o)),i.lineTo(512,s(o)),i.stroke();if(t==="grooved"){i.fillStyle="#0c0c0f";for(let o of[0.455,0.485,0.515,0.545])i.fillRect(0,s(o)-2,512,4)}else if(t==="tread"){i.strokeStyle="#0c0c0f",i.lineWidth=5;for(let o=0;o<24;o++){let a=o*21.333333333333332;i.beginPath(),i.moveTo(a,s(0.58)),i.lineTo(a+11,s(0.5)),i.lineTo(a,s(0.42)),i.stroke()}}else i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(0,s(0.57),512,s(0.43)-s(0.57))})}function kx(t,i,s){return ol(`roundel-${t}-${i}-${s}`,256,256,(o)=>{o.clearRect(0,0,256,256),o.beginPath(),o.arc(128,128,122,0,7),o.fillStyle=i,o.fill(),o.lineWidth=10,o.strokeStyle=s,o.stroke(),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.font=`900 ${t.length>2?92:138}px sans-serif`,o.fillText(t,128,134)})}function nl(){let t=ol("brick-seams",256,256,(i)=>{i.fillStyle="#f5f5f5",i.fillRect(0,0,256,256);let s=64,o=128;for(let a=0;a<4;a++){let l=a%2?-o/2:0;for(let c=-1;c<3;c++){let h=l+c*o,u=a*s,d=i.createLinearGradient(0,u,0,u+s);d.addColorStop(0,"rgba(255,255,255,0.20)"),d.addColorStop(0.18,"rgba(255,255,255,0)"),d.addColorStop(0.86,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,0.13)"),i.fillStyle=d,i.fillRect(h,u,o,s),i.strokeStyle="rgba(0,0,0,0.20)",i.lineWidth=3,i.strokeRect(h+1.5,u+1.5,o-3,s-3),i.strokeStyle="rgba(255,255,255,0.35)",i.lineWidth=1.5,i.beginPath(),i.moveTo(h+3,u+4),i.lineTo(h+o-3,u+4),i.stroke()}}});return t.wrapS=t.wrapT=Rs,t}var Zf=["stripe","split","band","plain"];function zx(t,i){let s=[...t].reduce((a,l)=>a+l.charCodeAt(0)*7,0),o=["#ffd12e","#f2f0ea","#3671c6","#e10600","#2fbf71","#f47600","#16161d","#9b5de5"];return{helmet:o[s%o.length],helmetStripe:o[(s+3)%o.length],suit:i,gloves:o[(s+5)%o.length],pattern:Zf[s%Zf.length]}}function il(t,i,s,o=!1,a="",l="2026",c="classic",h=Qf){let u=ep[l]??xi,d=new Ft,f=new Ft;d.add(f);let m=(O,R=0.3)=>{let S=`p-${O}-${R}-${o}`,D=Ai.get(S);if(!D)D=new Gn({color:new Le(O),map:nl(),bumpMap:nl(),bumpScale:0.6,roughness:Math.max(0.38,R),metalness:0,clearcoat:o?0:0.35,clearcoatRoughness:0.35,envMapIntensity:o?0.3:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Ai.set(S,D);return D},p=(O,R=0.6)=>{let S=`f-${O}-${R}-${o}`,D=Ai.get(S);if(!D)D=new me({color:new Le(O),map:nl(),bumpMap:nl(),bumpScale:0.6,roughness:Math.min(0.92,R+0.18),metalness:0,envMapIntensity:o?0.3:0.45,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Ai.set(S,D);return D},x=m(t),M=m(i,0.36),E=m(s,0.4),_=m(`#${new Le(t).multiplyScalar(0.52).getHexString()}`,0.42),y=p("#141419",0.55),A=m("#1b1b22",0.34),b=p("#2c2c34",0.42),w=p("#c8ccd4",0.22),X=p("#0a0d14",0.14),C=(O,R,S,D,J,W,j,ye=f,pe=!0)=>{let Se=new ne(Vn,j);return Se.scale.set(O,R,S),Se.position.set(D,J,W),Se.castShadow=pe&&!o,ye.add(Se),Se},U=(O,R,S,D,J,W=1,j=1,ye=1)=>{let pe=new ne(Os,J);return pe.scale.set(O*W,O*j,O*ye),pe.position.set(R,S,D),pe.castShadow=!o,f.add(pe),pe},Y=(O,R,S,D,J=f)=>{let W=new B(...O),j=new B(...R),ye=j.clone().sub(W),pe=ye.length(),Se=new ne(Ao,D);return Se.scale.set(S*2,pe,S*2),Se.position.copy(W).add(j).multiplyScalar(0.5),Se.quaternion.setFromUnitVectors(new B(0,1,0),ye.normalize()),Se.castShadow=!o,J.add(Se),Se},I=(O,R,S=0.1,D=0.028)=>{let J=R[0]-O[0],W=R[2]-O[2],j=Math.hypot(J,W),ye=C(j,D,S,(O[0]+R[0])/2,(O[1]+R[1])/2,(O[2]+R[2])/2,y);return ye.rotation.y=-Math.atan2(W,J),ye.rotation.z=Math.atan2(R[1]-O[1],j),ye},F=(O,R,S,D,J)=>{let W=bn(O,()=>{let ye=new Ka;return R.forEach(([pe,Se],rt)=>rt===0?ye.moveTo(pe,Se):ye.lineTo(pe,Se)),ye.closePath(),new Ja(ye,{depth:S,bevelEnabled:!1})}),j=new ne(W,D);return j.position.z=J,j.castShadow=!o,f.add(j),j},V=(O,R,S,D,J,W=0,j=0)=>{if(!a)return;let ye=`rm-${a}-${i}-${t}-${o}`,pe=Ai.get(ye);if(!pe)pe=new me({map:kx(a,i,t),transparent:!0,roughness:0.4,opacity:o?0.35:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Ai.set(ye,pe);let Se=new ne(lh,pe);Se.scale.set(D,D,1),Se.position.set(O,R,S),Se.rotation.set(W,J,j),Se.renderOrder=2,f.add(Se)};if(u.floor!=="none"){let O=u.halfW-0.14,R=F(`floor-${l}`,[[u.frontX+0.35,-0.5],[u.frontX+0.35,0.5],[0.9,O-0.04],[u.rearX-0.1,O],[u.tailX+0.05,O-0.2],[u.tailX+0.05,-(O-0.2)],[u.rearX-0.1,-O],[0.9,-(O-0.04)]],0.045,y,0);if(R.rotation.x=Math.PI/2,R.position.y=0.115,u.floor==="diffuser"||u.floor==="ground"){let S=C(0.58,0.035,0.98,u.tailX+0.3,0.38,0,y);S.rotation.z=0.34;let D=u.floor==="ground"?5:4;for(let J=0;J<D;J++){let W=(J/(D-1)-0.5)*1.05,j=C(0.52,0.2,0.022,u.tailX+0.28,0.24,W*0.88,y,f,!1);j.rotation.z=0.34}for(let J of[-1,1]){let W=C(0.54,0.24,0.03,u.tailX+0.28,0.26,J*0.5,y);W.rotation.z=0.34}}if(u.floor==="ground")for(let S of[-1,1]){let D=C(1.9,0.025,0.17,-0.55,0.16,S*(u.halfW-0.1),A);D.rotation.x=S*0.22;for(let W=0;W<3;W++){let j=C(0.5,0.13,0.02,0.15-W*0.55,0.13,S*(u.halfW-0.16),y,f,!1);j.rotation.y=S*0.1}let J=C(1.9,0.05,0.02,-0.55,0.21,S*(u.halfW-0.02),M,f,!1);J.rotation.x=S*0.22}}let k=u.helmetX;if(u.style==="classic50"){Wn([{x:2.24,w:0.2,y0:0.3,y1:0.66},{x:1.9,w:0.27,y0:0.26,y1:0.74},{x:1.2,w:0.3,y0:0.24,y1:0.78},{x:0.4,w:0.32,y0:0.24,y1:0.8},{x:-0.2,w:0.33,y0:0.24,y1:0.82}],x,f,o),Wn([{x:-0.2,w:0.33,y0:0.24,y1:0.82},{x:-0.95,w:0.3,y0:0.26,y1:0.8},{x:-1.55,w:0.22,y0:0.32,y1:0.7},{x:-1.95,w:0.1,y0:0.4,y1:0.58}],x,f,o);let O=U(0.24,2.26,0.48,0,y,0.28,0.82,0.95);O.castShadow=!1;let R=new ne(bn("grille-ring",()=>new ai(0.23,0.022,8,28)),w);R.position.set(2.28,0.48,0),R.rotation.y=Math.PI/2,R.scale.set(1,0.84,1),f.add(R),C(0.03,0.34,0.035,2.3,0.48,0,w,f,!1);let S=C(2.1,0.02,0.16,1.05,0.785,0,M,f,!1);S.rotation.z=-0.05;for(let D of[-1,1]){for(let J=0;J<5;J++)C(0.16,0.018,0.02,1.55-J*0.24,0.62,D*0.305,_,f,!1);V(-1.25,0.58,D*0.285,0.42,D>0?0:Math.PI)}U(0.05,-1.35,0.76,0,w,1,0.5,1),Wn([{x:-0.78,w:0.13,y0:0.74,y1:0.98},{x:-1.15,w:0.1,y0:0.7,y1:0.88},{x:-1.5,w:0.05,y0:0.64,y1:0.74}],M,f,o)}else if(u.style==="cigar60"){Wn([{x:2.16,w:0.13,y0:0.34,y1:0.58},{x:1.7,w:0.2,y0:0.28,y1:0.66},{x:0.9,w:0.26,y0:0.24,y1:0.74},{x:0.1,w:0.29,y0:0.24,y1:0.78},{x:-0.55,w:0.28,y0:0.26,y1:0.76}],x,f,o),Wn([{x:-0.55,w:0.27,y0:0.28,y1:0.74},{x:-1.25,w:0.22,y0:0.32,y1:0.68},{x:-1.85,w:0.1,y0:0.4,y1:0.56}],x,f,o);let O=C(1.9,0.02,0.13,1.15,0.71,0,M,f,!1);O.rotation.z=-0.09,U(0.13,2.17,0.45,0,y,0.3,0.62,1.15),C(0.62,0.3,0.42,-0.92,0.66,0,b);for(let R of[-1,1]){let S=C(0.58,0.1,0.13,-0.92,0.82,R*0.16,w);S.rotation.x=R*0.35;for(let D=0;D<4;D++)Y([-1.12+D*0.14,0.8,R*0.07],[-1.16+D*0.14,0.95,R*0.1],0.032,w);V(0.55,0.52,R*0.285,0.4,R>0?0:Math.PI)}}else{let O=u.style==="ground22"||u.style==="active26",R=u.style==="raised90"||u.style==="groove00";if(u.style==="wedge70"||u.style==="turbo80"){Wn([{x:u.noseTip,w:0.34,y0:0.16,y1:0.34},{x:1.9,w:0.36,y0:0.2,y1:0.46},{x:1.25,w:0.34,y0:0.26,y1:0.62},{x:0.8,w:0.32,y0:0.3,y1:0.74}],x,f,o);let D=C(1.7,0.02,0.3,1.62,0.535,0,M,f,!1);D.rotation.z=-0.24,V(2.05,0.44,0,0.34,0,-Math.PI/2-0.24,-Math.PI/2)}else if(u.style==="hybrid14"){Wn([{x:2.7,w:0.07,y0:0.16,y1:0.3},{x:2.3,w:0.1,y0:0.22,y1:0.42},{x:1.8,w:0.15,y0:0.34,y1:0.6},{x:1.25,w:0.2,y0:0.4,y1:0.7},{x:0.8,w:0.27,y0:0.4,y1:0.76}],x,f,o);let D=C(1.85,0.022,0.12,1.62,0.635,0,M,f,!1);D.rotation.z=-0.2,V(1.95,0.545,0,0.26,0,-Math.PI/2-0.2,-Math.PI/2)}else{let D=R?0.42:0.27;Wn([{x:u.noseTip,w:0.085,y0:D-0.07,y1:D+0.07},{x:2.3,w:0.11,y0:D-0.02,y1:D+0.18},{x:1.8,w:0.14,y0:0.34,y1:0.58},{x:1.25,w:0.19,y0:0.38,y1:0.68},{x:0.78,w:0.27,y0:0.4,y1:0.76}],x,f,o);let J=C(1.95,0.024,0.13,1.72,R?0.605:0.585,0,M,f,!1);J.rotation.z=R?-0.16:-0.2;let W=C(1.95,0.02,0.035,1.72,R?0.59:0.57,0.085,_,f,!1);if(W.rotation.z=J.rotation.z,V(2,R?0.575:0.535,0,0.27,0,-Math.PI/2+J.rotation.z,-Math.PI/2),O){for(let ye of[-1,1]){let pe=C(0.42,0.16,0.02,1.05,0.3,ye*0.3,y,f,!1);pe.rotation.y=ye*0.4;let Se=C(0.3,0.12,0.02,0.72,0.28,ye*0.38,y,f,!1);Se.rotation.y=ye*-0.3}Y([2.05,0.56,0],[2.05,0.72,0],0.012,b),Y([2.05,0.72,0],[2.22,0.72,0],0.01,b);let j=C(0.16,0.07,0.02,1.35,0.72,0,A,f,!1);j.rotation.z=0.1}}if(Wn([{x:0.95,w:u.bodyHalf-0.07,y0:0.3,y1:0.78},{x:0.45,w:u.bodyHalf-0.01,y0:0.26,y1:0.82},{x:-0.15,w:u.bodyHalf+0.01,y0:0.26,y1:0.84},{x:-0.75,w:u.bodyHalf-0.03,y0:0.3,y1:0.86}],x,f,o),u.sidepod!=="none"){let D=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5,J=u.sidepod==="wide"?0.3:u.sidepod==="rad"?0.28:0.26;for(let W of[-1,1]){let j=Wn([{x:0.72,w:J-0.06,y0:0.3,y1:0.66},{x:0.25,w:J,y0:0.24,y1:0.72},{x:-0.45,w:J-0.01,y0:0.24,y1:0.74},{x:-1.25,w:J-0.08,y0:0.3,y1:0.7},{x:-1.95,w:0.11,y0:0.38,y1:0.62}],x,f,o);j.position.z=W*D;let ye=C(2.3,0.2,0.02,-0.5,0.36,W*(D+J-0.015),_,f,!1);ye.rotation.z=0.02;let pe=C(1.85,0.075,0.02,-0.38,0.58,W*(D+J-0.005),M,f,!1);pe.rotation.z=-0.035;let Se=u.sidepod==="sculpted"?0.36:0.3,rt=C(0.1,Se,J*1.25,0.74,0.5,W*D,y);if(rt.rotation.z=-0.08,C(0.05,0.035,J*1.32,0.76,0.5+Se/2,W*D,M,f,!1),C(0.16,0.02,0.03,0.72,0.5,W*D,A,f,!1),u.sidepod==="rad")for(let De=0;De<4;De++)C(0.02,0.02,J*1.2,0.8,0.4+De*0.07,W*D,w,f,!1);let Re=O||u.style==="hybrid14"?5:3;for(let De=0;De<Re;De++){let Ke=C(0.3,0.016,J*1.05,-0.42-De*0.19,0.735,W*D,y,f,!1);Ke.rotation.z=0.18}if(u.chimneys){let De=C(0.3,0.22,0.05,-0.85,0.8,W*(D+0.12),A,f,!1);De.rotation.z=0.25;let Ke=C(0.34,0.025,0.3,-1.35,0.72,W*(D+0.1),E,f,!1);Ke.rotation.z=0.2}if(V(-0.15,0.5,W*(D+J+0.02),0.34,W>0?0:Math.PI),u.barge){let De=C(0.55,0.3,0.025,0.95,0.42,W*0.7,y);De.rotation.y=W*0.35;let Ke=C(0.4,0.22,0.02,0.78,0.38,W*0.6,A,f,!1);Ke.rotation.y=W*0.5}if(O)C(0.4,0.02,0.22,0.55,0.74,W*(D+0.18),A,f,!1).rotation.set(W*0.15,W*-0.25,0.12)}}if(Wn([{x:-0.55,w:0.3,y0:0.34,y1:0.98},{x:-1.2,w:0.24,y0:0.36,y1:0.94},{x:-1.9,w:0.16,y0:0.4,y1:0.84},{x:u.tailX+0.32,w:0.1,y0:0.44,y1:0.7}],x,f,o),u.fin)F(`fin-${l}`,[[-0.72,0.92],[-1.5,1.02],[u.tailX+0.4,0.98],[u.tailX+0.4,0.68],[-1.4,0.8],[-0.72,0.8]],0.035,M,-0.0175);if(u.gills)for(let D of[-1,1])for(let J=0;J<4;J++){let W=C(0.26,0.018,0.02,-1.05-J*0.24,0.8-J*0.03,D*(0.27-J*0.028),y,f,!1);W.rotation.z=0.3}if(u.airbox==="tall")Wn([{x:-0.3,w:0.14,y0:0.84,y1:1.32},{x:-0.58,w:0.16,y0:0.82,y1:1.34},{x:-0.85,w:0.12,y0:0.82,y1:1.18}],M,f,o),U(0.15,-0.28,1.16,0,y,0.35,1.05,0.95);else if(u.airbox==="small")Wn([{x:-0.4,w:0.13,y0:0.84,y1:1.02},{x:-0.7,w:0.14,y0:0.82,y1:1},{x:-0.95,w:0.11,y0:0.82,y1:0.94}],A,f,o),U(0.11,-0.38,0.94,0,y,0.35,0.8,1.1);else if(u.airbox==="modern"){Wn([{x:-0.32,w:0.17,y0:0.86,y1:1.14},{x:-0.62,w:0.19,y0:0.84,y1:1.16},{x:-0.95,w:0.15,y0:0.84,y1:1.06}],A,f,o),U(0.16,-0.3,1,0,y,0.32,0.78,1.05);let D=new ne(bn("airbox-lip",()=>new ai(0.155,0.018,8,26)),M);D.position.set(-0.31,1,0),D.rotation.y=Math.PI/2,D.scale.set(1,0.8,1),f.add(D),C(0.2,0.05,0.3,-0.55,1.19,0,M,f,!1);for(let J of[-1,1])C(0.16,0.07,0.07,-0.48,1.08,J*0.24,M,f,!1),Y([-0.7,1.1,J*0.1],[-0.78,1.3,J*0.12],0.008,y)}}let de=C(0.82,0.06,0.44,k+0.08,u.openFace?Math.min(0.8,u.helmetY-0.14):u.helmetY-0.14,0,y);if(de.rotation.z=0.03,C(0.34,0.24,0.44,k-0.4,u.helmetY-0.12,0,A),u.windscreen){let O=C(0.03,0.2,0.42,k+0.52,u.helmetY-0.02,0,X,f,!1);O.rotation.z=-0.5}if(u.rollbar)Y([k-0.42,u.helmetY-0.18,-0.2],[k-0.5,u.helmetY+0.22,0],0.028,w),Y([k-0.42,u.helmetY-0.18,0.2],[k-0.5,u.helmetY+0.22,0],0.028,w);let P=new Ft;f.add(P);let ue=u.openFace?p("#e8e2d4",0.8):m(h.suit,0.62),K=m(h.helmet,0.22),_e=m(h.helmetStripe,0.3),le=p(h.gloves,0.75),Ve=(O,R,S,D,J,W=1,j=1,ye=1)=>{let pe=new ne(Os,J);return pe.scale.set(O*W,O*j,O*ye),pe.position.set(R,S,D),pe.castShadow=!o,P.add(pe),pe};{let O=new ne(bn("brick-torso",()=>new rn(0.19,0.26,0.42,4)),ue);O.position.set(k-0.08,u.helmetY-0.32,0),O.rotation.y=Math.PI/4,O.scale.set(1.15,1,1.35),O.castShadow=!o,P.add(O)}let We=[];for(let O of[-1,1]){let R=new ne(Vn,ue);R.scale.set(0.2,0.16,0.16),R.position.set(k-0.02,u.helmetY-0.2,O*0.25),R.castShadow=!o,P.add(R);let S=[k+0.16,u.helmetY-0.3,O*0.27];Y([k-0.02,u.helmetY-0.22,O*0.24],S,0.052,ue,f);let D=new ne(Ao,ue);if(D.castShadow=!o,f.add(D),We.push({mesh:D,elbow:new B(...S),side:O}),h.pattern!=="plain"&&!u.openFace)Y([k-0.02,u.helmetY-0.18,O*0.25],[S[0],S[1]+0.035,S[2]],0.02,_e,P)}if(!u.openFace){let O=C(0.3,0.16,0.34,k+0.08,u.helmetY-0.26,0,_e,P,!1);O.rotation.z=0.35;for(let R of[-1,1]){let S=C(0.34,0.05,0.07,k+0.02,u.helmetY-0.2,R*0.1,y,P,!1);S.rotation.z=0.5}}let nt=Ve(0.19,k,u.helmetY,0,K,1.12,0.98,0.95);nt.castShadow=!o;{let O=new ne(bn("helmet-stud",()=>new rn(0.062,0.062,0.045,14)),_e);O.position.set(k-0.02,u.helmetY+0.19,0),O.castShadow=!o,P.add(O)}if(h.pattern==="stripe"||h.pattern==="band"){let O=new ne(bn("helmet-band",()=>new ai(0.185,h.pattern==="band"?0.07:0.042,8,22,Math.PI)),_e);O.position.set(k,u.helmetY,0),O.scale.set(1.12,0.95,1.7),P.add(O)}else if(h.pattern==="split"){let O=Ve(0.188,k,u.helmetY+0.004,0.055,_e,1.12,0.95,0.62);O.castShadow=!1}if(u.openFace){Ve(0.13,k+0.1,u.helmetY-0.04,0,p("#c89878",0.7),0.85,0.9,0.9);let O=C(0.1,0.07,0.26,k+0.15,u.helmetY+0.03,0,X,P,!1);O.rotation.z=-0.1,C(0.3,0.035,0.34,k-0.02,u.helmetY+0.03,0,y,P,!1)}else{let O=C(0.16,0.09,0.27,k+0.15,u.helmetY+0.03,0,X,P,!1);O.rotation.z=-0.18;let R=C(0.02,0.025,0.24,k+0.2,u.helmetY+0.085,0,p("#dfe8f2",0.25),P,!1);R.rotation.z=-0.18,C(0.14,0.07,0.2,k+0.14,u.helmetY-0.11,0,K,P,!1)}let yt=u.openFace?0.21:0.205,Me=new B(k+0.42,u.helmetY-0.1,0),Te=new Ft;Te.position.copy(Me),Te.rotation.z=-0.1,f.add(Te);let ze=new ne(bn(`steer-${yt}`,()=>new ai(yt,u.openFace?0.017:0.024,10,28)),u.openFace?p("#5a3a22",0.6):y);ze.rotation.y=Math.PI/2,ze.scale.set(1,0.84,1),ze.castShadow=!o,Te.add(ze);let et=[],Ue=null;if(!u.openFace){C(0.035,0.045,yt*1.72,0,-0.01,0,A,Te,!1),C(0.035,yt*0.95,0.05,0,-yt*0.42,0,A,Te,!1),C(0.05,0.13,0.21,0.005,0.01,0,A,Te,!1);let O=document.createElement("canvas");O.width=256,O.height=160;let R=O.getContext("2d"),S=new Bi(O);S.colorSpace=Hn,S.anisotropy=4,Ue={canvas:O,ctx:R,tex:S,key:""};let D=new ne(lh,new vn({map:S,toneMapped:!1}));D.scale.set(0.21,0.13,1),D.position.set(-0.022,0.012,0),D.rotation.y=-Math.PI/2,Te.add(D);for(let W=0;W<10;W++){let j=W<5?"#2fbf71":W<8?"#ffd12e":"#e10600",ye=new me({color:"#1c1c22",emissive:new Le(j),emissiveIntensity:0.06,roughness:0.4}),pe=new ne(Os,ye);pe.scale.setScalar(0.0115),pe.position.set(-0.038,0.082,(W-4.5)*0.0195),Te.add(pe),et.push(ye)}["#e10600","#ffd12e","#2fbf71","#3671c6","#f47600","#e8e4da"].forEach((W,j)=>{let ye=j%2===0?-1:1,pe=new ne(Os,p(W,0.45));pe.scale.set(0.012,0.012,0.016),pe.position.set(-0.024,0.045-Math.floor(j/2)*0.042,ye*0.128),Te.add(pe)});for(let W of[-1,1]){let j=new ne(Ao,b);j.scale.set(0.034,0.02,0.034),j.rotation.z=Math.PI/2,j.position.set(-0.02,-0.062,W*0.075),Te.add(j)}}else C(0.03,0.035,yt*1.8,0,0,0,p("#5a3a22",0.6),Te,!1),C(0.03,yt*1.5,0.035,0,0,0,p("#5a3a22",0.6),Te,!1);Y([k+0.52,u.helmetY-0.14,0],[k+0.74,u.helmetY-0.26,0],0.028,b);for(let O of[-1,1]){let R=new ne(Os,u.openFace?p("#7a5a3a",0.75):le);R.scale.set(0.05,0.06,0.05),R.position.set(-0.015,0.035,O*yt*0.94),R.castShadow=!o,Te.add(R);let S=new ne(Os,ue);S.scale.set(0.034,0.042,0.036),S.position.set(-0.075,0.02,O*yt*0.9),Te.add(S)}if(u.halo){let O=[new B(-0.52,0.84,-0.32),new B(-0.28,0.99,-0.46),new B(0.22,1.03,-0.48),new B(0.62,0.97,-0.32),new B(0.78,0.9,0),new B(0.62,0.97,0.32),new B(0.22,1.03,0.48),new B(-0.28,0.99,0.46),new B(-0.52,0.84,0.32)],R=new ne(bn("halo",()=>new ja(new qa(O),42,0.024,10)),A);R.castShadow=!o,f.add(R);let S=C(0.38,0.15,0.035,0.86,0.78,0,x);S.rotation.z=-0.62}for(let O of[-1,1]){let R=u.openFace?0.42:0.52;if(Y([k+0.62,u.helmetY-0.14,O*(u.bodyHalf-0.02)],[k+0.7,u.helmetY-0.04,O*R],0.014,y),u.mirrors==="round"){let S=U(0.055,k+0.7,u.helmetY-0.02,O*(R+0.02),w,0.45,1,1);S.castShadow=!1}else C(0.055,0.095,0.175,k+0.72,u.helmetY-0.01,O*(R+0.02),x,f,!1),C(0.016,0.078,0.155,k+0.69,u.helmetY-0.01,O*(R+0.02),p("#a9c4d8",0.08),f,!1)}let ft=new Ft;f.add(ft);let it=null;if(u.fw!=="none"){let O=u.noseTip-0.18,R=u.fwW/2,S=u.fw==="small"||u.fw==="simple"?2:u.fw==="standard"?3:4;for(let D=0;D<S;D++){let J=u.fwW-D*0.14,W=C(0.5-D*0.07,0.03,J,O-D*0.1,0.09+D*0.075,0,D===0?A:D===S-1?M:E,ft);W.rotation.z=-0.04+D*0.17}for(let D of[-1,1]){let J=C(0.46,0.025,0.3,O,0.13,D*(R-0.12),A,ft,!1);if(J.rotation.x=D*-0.38,D===1)it=J;ft.add(F(`fw-ep-${l}`,[[O-0.34,0.05],[O+0.3,0.05],[O+0.3,0.28],[O-0.05,0.37],[O-0.34,0.29]],0.03,E,D*R-0.015));for(let W=0;W<3;W++){let j=C(0.3,0.016,0.02,O-0.02,0.16+W*0.07,D*(R+0.012),y,ft,!1);j.rotation.z=0.22}if(S>=3)C(0.26,0.022,0.32,O-0.12,0.36,D*(R-0.18),A,ft,!1).rotation.set(D*0.12,D*-0.2,0.3),C(0.2,0.02,0.16,O+0.05,0.3,D*(R-0.05),M,ft,!1).rotation.set(D*0.3,0,0.15);Y([O,0.13,D*0.1],[u.noseTip-0.05,0.28,D*0.05],0.022,y)}}let tt;if(u.rw==="none"||u.rw==="lip"){if(u.rw==="lip"){let O=C(0.22,0.025,u.rwW,u.tailX+0.08,u.rwY,0,x);O.rotation.z=0.3}tt=new ne(Vn,y),tt.scale.set(0.001,0.001,0.001),tt.visible=!1,f.add(tt)}else{let O=u.tailX+0.16;if(u.beam)for(let D=0;D<2;D++){let J=C(0.28-D*0.05,0.032,u.rwW*0.92,O+0.02-D*0.07,0.56+D*0.11,0,A);J.rotation.z=0.3+D*0.12}let R=C(0.42,0.04,u.rwW,O,u.rwY-0.08,0,E);R.rotation.z=0.34,tt=new ne(bn(`drs-${u.rwW}`,()=>new Be(0.36,0.035,u.rwW)),E),tt.position.set(O-0.16,u.rwY+0.04,0),tt.rotation.z=0.42,tt.castShadow=!o,f.add(tt);let S=new ne(Vn,M);if(S.scale.set(0.02,0.055,u.rwW),S.position.set(-0.18,0.03,0),tt.add(S),!u.drs){let D=new ne(Vn,y);D.scale.set(0.001,0.001,0.001),D.visible=!1,f.add(D),tt=D}if(Y([O+0.24,0.66,0],[O,u.rwY-0.08,0],0.045,y),u.drs)C(0.2,0.12,0.14,O-0.06,u.rwY-0.02,0,y,f,!1);for(let D of[-1,1]){F(`rw-ep-${l}`,[[O+0.3,u.rwY-0.46],[O-0.32,u.rwY-0.38],[O-0.32,u.rwY+0.16],[O+0.08,u.rwY+0.14],[O+0.3,u.rwY-0.12]],0.03,x,D*(u.rwW/2+0.005)-0.015);for(let W=0;W<3;W++){let j=C(0.38,0.018,0.02,O-0.1,u.rwY-0.28+W*0.09,D*(u.rwW/2+0.028),y,f,!1);j.rotation.z=0.25}let J=C(0.5,0.06,0.015,O-0.02,u.rwY+0.08,D*(u.rwW/2+0.025),M,f,!1);if(J.rotation.z=0.06,V(O-0.02,u.rwY-0.08,D*(u.rwW/2+0.034),0.28,D>0?0:Math.PI),u.rw==="high")Y([u.rearX-0.55,0.55,D*0.18],[O-0.05,u.rwY-0.1,D*0.3],0.03,b)}}if(u.exhaust==="side")for(let O of[-1,1])Y([1.5,0.5,O*0.3],[-0.6,0.44,O*0.36],0.045,w),Y([-0.6,0.44,O*0.36],[-1.7,0.5,O*0.24],0.05,w);else if(u.exhaust==="trumpet")for(let O of[-1,1])Y([-0.7,0.6,O*0.24],[-1.8,0.52,O*0.2],0.04,w);else{let O=new ne(bn("exhaust",()=>new rn(0.055,0.068,0.24,12)),b);if(O.rotation.z=Math.PI/2,O.position.set(u.tailX+0.24,0.62,0),f.add(O),u.exhaust==="modern"||u.exhaust==="turbo")for(let R of[-1,1]){let S=new ne(bn("wastegate",()=>new rn(0.026,0.03,0.18,8)),w);S.rotation.z=Math.PI/2,S.position.set(u.tailX+0.26,0.56,R*0.11),f.add(S)}if(u.exhaust==="rear"){let R=O.clone();R.position.z=0.14,O.position.z=-0.14,f.add(R)}}let Ee=new me({color:"#550000",emissive:new Le("#ff0000"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o});if(u.floor!=="none")C(0.06,0.24,0.13,u.tailX+0.02,0.52,0,Ee,f,!1);else U(0.045,u.tailX+0.06,0.55,0,Ee,0.6,1,1);let Ne=`tyre-mat-${u.tyre}-${o}`,z=Ai.get(Ne);if(!z)z=new me({map:Bx(u.tyre),roughness:0.72,metalness:0.02,envMapIntensity:o?0.35:0.7,transparent:o,opacity:o?0.3:1,depthWrite:!o}),Ai.set(Ne,z);let st=p("#8f96a3",0.3),Fe=[],lt=[],Pe=[],Mt=[],ke=[[u.frontX,-1,!0],[u.frontX,1,!0],[u.rearX,-1,!1],[u.rearX,1,!1]];for(let[O,R,S]of ke){let D=S?u.tyreRF:u.tyreRR,J=S?u.tyreWF:u.tyreWR,W=J/2,j=new Ft;j.position.set(O,D,R*(u.halfW-W));let ye=new Ft;j.add(ye);let pe=bn(`tyre-${D}-${J}`,()=>{let ut=[new Ce(D*0.52,-W),new Ce(D*0.86,-W),new Ce(D*0.985,-W*0.82),new Ce(D,-W*0.45),new Ce(D,W*0.45),new Ce(D*0.985,W*0.82),new Ce(D*0.86,W),new Ce(D*0.52,W)];return new vo(ut,40)}),Se=new ne(pe,z);Se.rotation.x=Math.PI/2,Se.castShadow=!o,ye.add(Se);let rt=R*(W+0.004);if(u.rim==="spoke"){let ut=new ne(bn(`rimring-${D}`,()=>new ai(D*0.54,0.028,8,28)),w);ut.position.z=rt,ye.add(ut);for(let Rt=0;Rt<12;Rt++){let q=new ne(Vn,w);q.scale.set(0.012,D*1.04,0.012),q.position.z=rt,q.rotation.z=Rt/12*Math.PI*2,ye.add(q)}let gt=new ne(Os,w);gt.scale.set(0.07,0.07,0.05),gt.position.z=rt,ye.add(gt)}else{let ut=new ne(bn(`rim-${D}-${J}`,()=>new rn(D*0.54,D*0.54,J*0.92,28)),u.rim==="cover"?A:st);if(ut.rotation.x=Math.PI/2,ye.add(ut),u.rim==="cover"){let Rt=new ne(bn(`coverring-${D}`,()=>new ai(D*0.4,0.02,8,32)),M);Rt.position.z=rt,ye.add(Rt);let q=new ne(Vn,M);q.scale.set(0.07,D*0.95,0.02),q.position.z=rt,ye.add(q)}else for(let Rt=0;Rt<5;Rt++){let q=new ne(Vn,u.rim==="steel"?st:A);q.scale.set(0.07,D*1.02,0.035),q.position.z=rt,q.rotation.z=Rt/5*Math.PI*2,ye.add(q)}let gt=new ne(bn("hubnut",()=>new rn(0.062,0.062,0.06,6)),M);gt.rotation.x=Math.PI/2,gt.position.z=R*(W+0.02),ye.add(gt)}if(u.tyre!=="tread"){let ut=new me({color:"#ffd12e",roughness:0.55,transparent:o,opacity:o?0.3:1,depthWrite:!o}),gt=new ne(bn(`ring-${D}`,()=>new ai(D*0.8,0.018,8,40)),ut);gt.position.z=R*(W+0.002),ye.add(gt),Mt.push(ut)}let Re=new me({color:"#1a0500",emissive:new Le("#ff4400"),emissiveIntensity:0,transparent:o,opacity:o?0.3:1,depthWrite:!o}),De=new ne(bn("brakedisc",()=>new rn(0.13,0.13,0.05,16)),Re);if(De.rotation.x=Math.PI/2,De.position.z=R*(W-0.05),j.add(De),Pe.push(Re),u.fw!=="none"){let ut=C(S?0.36:0.28,S?0.36:0.3,0.14,O+0.05,D+0.02,R*(u.halfW-J-0.06),y);ut.rotation.z=-0.06,C(0.2,0.2,0.03,O+0.22,D+0.04,R*(u.halfW-J-0.06),A,f,!1)}if(f.add(j),lt.push(ye),S)Fe.push(j);let Ke=D,ht=R*(u.halfW-J+0.04),Xe=R*(u.bodyHalf-0.06);if(u.openFace)Y([O+0.3,Ke+0.12,Xe],[O,Ke+0.14,ht],0.024,b),Y([O-0.3,Ke+0.12,Xe],[O,Ke+0.14,ht],0.024,b),Y([O+0.32,Ke-0.14,Xe],[O,Ke-0.12,ht],0.024,b),Y([O-0.32,Ke-0.14,Xe],[O,Ke-0.12,ht],0.024,b);else I([O+0.34,Ke+0.15,Xe],[O+0.04,Ke+0.17,ht]),I([O-0.34,Ke+0.15,Xe],[O-0.04,Ke+0.17,ht]),I([O+0.36,Ke-0.15,Xe],[O+0.04,Ke-0.13,ht],0.11,0.032),I([O-0.36,Ke-0.15,Xe],[O-0.04,Ke-0.13,ht],0.11,0.032),Y([O+(S?0.18:-0.2),Ke+0.42,R*0.24],[O,Ke+0.18,ht],0.02,b),Y([O-0.3,Ke+0.02,Xe],[O-0.06,Ke,ht],0.018,b)}if(c!=="classic"){let O=u.style==="classic50"||u.style==="cigar60",R=u.style==="wedge70"||u.style==="turbo80",S=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5,D=u.sidepod==="wide"?0.3:u.sidepod==="rad"?0.28:0.26,J=O?0.3:S+D-0.005,W=u.style==="cigar60"?1.15:O?1.7:2.25,j=u.style==="cigar60"?-0.32:O?0.05:-0.48,ye=O?0.36:0.3,pe=O?0.72:0.7,Se=u.style==="hybrid14"?1.5:O?1.1:R?1.62:1.68,rt=u.style==="classic50"?0.78:u.style==="cigar60"?0.71:R?0.535:u.style==="hybrid14"?0.64:0.6,Re=O?-0.06:R?-0.24:-0.2,De=O?1.7:R?1.6:1.55,Ke=u.style!=="cigar60",ht=O?-1.35:-1.38,Xe=O?0.72:0.905,ut=O?0.18:0.14,gt=O?0.95:1.3,Rt=(Ye,ot,At,St,en,tn,an,Qn=0,fs=0,Us=0)=>{let Gi=C(Ye,ot,At,St,en,tn,an,f,!1);return Gi.rotation.set(Qn,fs,Us),Gi},q=(Ye,ot,At,St,en,tn=0,an=0)=>Rt(Ye,0.024,ot,Se+At,rt+At*Re+tn,St,en,0,an,Re),Ie=(Ye,ot,At,St,en,tn=0,an=0)=>{if(Ke)Rt(Ye,0.024,ot,ht+At,Xe+At*ut+tn,St,en,0,an,ut)},xe=(Ye,ot,At,St,en)=>{for(let tn of[-1,1])Rt(Ye,ot,0.028,At,St,tn*J,en)},be=(Ye,ot,At,St=0)=>{for(let en of[-1,1])F(`pat-${Ye}`,ot,0.028+St,At,en*J-0.014-St/2)},Ze=j-W/2,Ge=j+W/2;if(c==="twin"){let Ye=O?0.115:0.07,ot=O?0.095:0.075;q(De,O?0.09:0.07,0,0,x,0.014),Ie(gt,O?0.09:0.07,0,0,x,0.014);for(let At of[-1,1])q(De*0.86,ot,-0.06,At*Ye,M),Ie(gt,ot,0,At*Ye,M);xe(W,0.055,j,O?0.64:0.66,M),xe(W,0.04,j,O?0.55:0.575,E)}else if(c==="diagonal"){let Ye=O?Ze:-1.325,ot=O?Ge:0.625;be(`diag-main-${l}`,[[Ye,pe],[Ye+0.45,pe],[ot-0.35,ye],[ot-0.8,ye]],M),be(`diag-wing-${l}`,[[ot-0.55,pe],[ot-0.36,pe],[ot,ye+0.1],[ot-0.19,ye+0.1]],E);let At=O?0.42:R?0.44:0.16;q(O||R?0.26:0.22,At,0.34,0,M,0.02,0.52),q(0.2,At*1.08,-0.08,0,E,0.02,0.52),Ie(0.24,O?0.34:0.36,0.05,0,M,0.02,0.52)}else if(c==="retro"){let Ye=(ye+pe)/2;xe(W,0.11,j,pe-0.055,M),xe(W,0.07,j,Ye+0.015,E),xe(W,0.11,j,ye+0.085,M);let ot=O?[0.4,0.44,0.48]:R?[0.5,0.56,0.62]:[0.2,0.24,0.28];q(0.16,ot[0],0.44,0,M,0.012),q(0.14,ot[1],0.16,0,E,0.012),q(0.16,ot[2],-0.14,0,M,0.012),Ie(0.18,O?0.36:0.4,0.1,0,E,0.012),Ie(0.14,O?0.32:0.36,-0.16,0,M,0.012)}else if(c==="split"){xe(W,O?0.32:0.3,j,O?0.46:0.42,E),xe(W,0.055,j,O?0.655:0.6,M);let Ye=O?0.24:R?0.3:0.11,ot=O?0.12:R?0.15:0.057;q(De*0.88,Ye,-0.04,-ot,M,0.002),q(De*0.88,Ye,-0.04,ot,E,0.002);let At=O?0.2:0.2;Ie(gt,At,0,-At/2,M,0.002),Ie(gt,At,0,At/2,E,0.002)}else if(c==="chevron"){let Ye=(ye+pe)/2,ot=O?Ze:-1.3,At=O?Ge:0.35;be(`chev-main-${l}`,[[ot,pe],[At,Ye],[ot,ye],[ot,ye+0.14],[ot+0.75,Ye],[ot,pe-0.14]],M),be(`chev-wing-${l}`,[[ot,pe-0.08],[ot+0.95,Ye],[ot,ye+0.08],[ot,ye+0.16],[ot+0.38,Ye],[ot,pe-0.16]],E,0.004);let St=O?0.66:R?0.6:0.46,en=O?0.14:0.09,tn=O?0.15:R?0.14:0.075;for(let an of[-1,1])if(Rt(St,0.024,en,Se+0.12,rt+0.12*Re+0.01,an*tn,M,an*0.3,an*0.52,Re),Rt(St*0.8,0.024,en*0.8,Se-0.34,rt-0.34*Re+0.01,an*tn*0.9,E,an*0.3,an*0.52,Re),Ke)Rt(St*0.85,0.024,en,ht+0.05,Xe+0.05*ut+0.01,an*tn*0.95,M,an*0.34,an*0.52,ut)}}if(!o){let O=[],R=(W,j,ye,pe,Se,rt=0.24)=>{for(let Re=W;Re<=j+0.001;Re+=rt)O.push([Re,ye,pe,Se])};if(u.floor!=="none")for(let W of[-1,1])R(u.tailX+0.55,u.frontX+0.1,0.155,W*(u.halfW-0.24),s);if(u.sidepod!=="none"){let W=u.sidepod==="wide"?0.56:u.sidepod==="rad"?0.52:0.5;for(let j of[-1,1])R(-1.15,0.35,0.755,j*W,t),R(-1.15,0.35,0.755,j*(W+0.17),i)}if(u.fw!=="none"){let W=u.noseTip-0.18;for(let j=-u.fwW/2+0.16;j<=u.fwW/2-0.15;j+=0.24)O.push([W,0.135,j,s])}if(u.rw!=="none"&&u.rw!=="lip")for(let W=-u.rwW/2+0.13;W<=u.rwW/2-0.12;W+=0.24)O.push([u.tailX+0.02,u.rwY+0.1,W,i]);let S=u.style==="classic50"?0.8:u.style==="cigar60"?0.72:0.66;for(let W=0;W<5;W++){let j=1.05+W*0.26;O.push([j,S-W*0.055,0,i])}let D=new Bt(bn("brick-stud",()=>new rn(0.052,0.052,0.038,12)),new me({roughness:0.5,metalness:0}),O.length),J=new Wt;O.forEach(([W,j,ye,pe],Se)=>{J.position.set(W,j,ye),J.rotation.set(0,0,0),J.scale.set(1,1,1),J.updateMatrix(),D.setMatrixAt(Se,J.matrix),D.setColorAt(Se,new Le(pe))}),D.castShadow=!0,f.add(D)}if(!o){let O=ol("blob",128,64,(J)=>{let W=J.createRadialGradient(64,32,4,64,32,62);W.addColorStop(0,"rgba(0,0,0,0.5)"),W.addColorStop(0.72,"rgba(0,0,0,0.28)"),W.addColorStop(1,"rgba(0,0,0,0)"),J.fillStyle=W,J.save(),J.translate(64,32),J.scale(1,0.5),J.translate(-64,-32),J.fillRect(0,-32,128,128),J.restore()}),R="blob-mat",S=Ai.get("blob-mat");if(!S)S=new vn({map:O,transparent:!0,depthWrite:!1}),Ai.set("blob-mat",S);let D=new ne(lh,S);D.scale.set(u.noseTip-u.tailX+0.5,u.halfW*2+0.45,1),D.rotation.x=-Math.PI/2,D.position.set((u.noseTip+u.tailX)/2,0.012,0),D.renderOrder=1,f.add(D)}return{group:d,proc:f,glbWheels:[],glbSpin:0,colors:{body:t,stripe:i,wing:s,ghost:o},frontWheels:Fe,extraFront:Fe,extraSpin:lt,allWheels:[],steering:Te,forearms:We,wheelR:yt,wheelCentre:Me,driverBody:P,shiftLights:et,dash:Ue,frontWing:ft,fwFlap:it,drsFlap:tt,brakeGlow:Pe,rainLight:Ee,compoundRings:Mt}}function on(t,i=1,s=256){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d");t(a,s);let l=new Bi(o);return l.wrapS=l.wrapT=Rs,l.repeat.set(i,i),l.anisotropy=8,l.colorSpace=Hn,l}function zi(t,i,s,o=0,a=0.08,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*2),d=[],f=0;for(let p=0;p<c;p++){let x=t[p],M=t[(p+1)%c],E=t[(p-1+c)%c],_=M[0]-E[0],y=M[1]-E[1],A=Math.hypot(_,y)||1;_/=A,y/=A;let b=-y,w=_,X=x[0]+b*o,C=x[1]+w*o,U=s+(l?l[p]??0:0);h.set([X+b*i,U,C+w*i],p*6),h.set([X-b*i,U,C-w*i],p*6+3),u.set([f*a,1],p*4),u.set([f*a,0],p*4+2),f+=Math.hypot(M[0]-x[0],M[1]-x[1]);let Y=(p+1)%c;d.push(p*2,Y*2,p*2+1,p*2+1,Y*2,Y*2+1)}let m=new Xt;return m.setAttribute("position",new Kt(h,3)),m.setAttribute("uv",new Kt(u,2)),m.setIndex(d),m.computeVertexNormals(),m}function ds(t,i,s,o,a){let l=document.createElement("canvas");l.width=512,l.height=Math.max(64,Math.min(256,Math.round(512*a/o)));let c=l.getContext("2d");c.fillStyle=i,c.fillRect(0,0,l.width,l.height),c.strokeStyle=s,c.lineWidth=Math.max(4,l.height*0.045),c.strokeRect(c.lineWidth,c.lineWidth,l.width-c.lineWidth*2,l.height-c.lineWidth*2),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=l.height*0.54;c.font=`bold ${h}px sans-serif`;while(c.measureText(t).width>l.width*0.88&&h>12)h*=0.9,c.font=`bold ${h}px sans-serif`;c.fillText(t,l.width/2,l.height/2+h*0.04);let u=new Bi(l);return u.colorSpace=Hn,u.anisotropy=8,new ne(new pn(o,a),new me({map:u,roughness:0.55}))}function Gx(t,i,s){let o=t.length,a=new Float32Array(o*4*3),l=new Float32Array(o*4*2),c=[],h=0;for(let d=0;d<o;d++){let f=t[d],m=t[(d+1)%o],p=t[(d-1+o)%o],x=m[0]-p[0],M=m[1]-p[1],E=Math.hypot(x,M)||1;x/=E,M/=E;let _=-M,y=x,A=i[d]??0,b=s+Math.min(26,A*1.1);a.set([f[0]+_*s,A-0.04,f[1]+y*s],d*12),a.set([f[0]+_*b,-0.12,f[1]+y*b],d*12+3),a.set([f[0]-_*s,A-0.04,f[1]-y*s],d*12+6),a.set([f[0]-_*b,-0.12,f[1]-y*b],d*12+9);let w=h*0.045;l.set([w,1,w,0,w,1,w,0],d*8),h+=Math.hypot(m[0]-f[0],m[1]-f[1]);let X=(d+1)%o;c.push(d*4,X*4,d*4+1,d*4+1,X*4,X*4+1),c.push(d*4+2,d*4+3,X*4+2,d*4+3,X*4+3,X*4+2)}let u=new Xt;return u.setAttribute("position",new Kt(a,3)),u.setAttribute("uv",new Kt(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function Wx(t,i,s,o,a){let l=t.length,c=[],h=[],u=[],d=0,f=(p)=>{let x=(p%l+l)%l,M=t[x],E=t[(x+1)%l],_=t[(x-1+l)%l],y=E[0]-_[0],A=E[1]-_[1],b=Math.hypot(y,A)||1;return y/=b,A/=b,[M[0]-A*s,i[x]??0,M[1]+y*s]};for(let p=0;p<l;p++){let[x,M,E]=f(p);c.push(x,M-0.05,E,x,M+o,E),h.push(d*0.14,0,d*0.14,1);let _=t[p],y=t[(p+1)%l];d+=Math.hypot(y[0]-_[0],y[1]-_[1]);let A=(p+1)%l,b=p<l*0.055||p>l*0.945;if(a&&b)continue;u.push(p*2,A*2,p*2+1,p*2+1,A*2,A*2+1)}let m=new Xt;return m.setAttribute("position",new Dt(c,3)),m.setAttribute("uv",new Dt(h,2)),m.setIndex(u),m.computeVertexNormals(),m}var Vx=["#2fbf71","#ffd12e","#e10600"];function Kf(t,i,s,o,a,l){let c=t.length,h=new Float32Array(c*2*3),u=new Float32Array(c*2*3),d=[],f=new Le;for(let p=0;p<c;p++){let x=t[p],M=t[(p+1)%c],E=t[(p-1+c)%c],_=M[0]-E[0],y=M[1]-E[1],A=Math.hypot(_,y)||1;_/=A,y/=A;let b=-y,w=_,X=i[p]??0,C=x[0]+b*X,U=x[1]+w*X,Y=(o[p]??0)+0.1,I=s[p]??0,F=l&&I===0?0:a;h.set([C+b*F,Y,U+w*F],p*6),h.set([C-b*F,Y,U-w*F],p*6+3),f.set(Vx[I]??"#2fbf71"),u.set([f.r,f.g,f.b],p*6),u.set([f.r,f.g,f.b],p*6+3);let V=(p+1)%c;d.push(p*2,V*2,p*2+1,p*2+1,V*2,V*2+1)}let m=new Xt;return m.setAttribute("position",new Kt(h,3)),m.setAttribute("color",new Kt(u,3)),m.setIndex(d),m}var $f=new Bn,Jf=new Bn,jf=new Bn,Xx=new B(0,1,0),Yx=new B(0,0,1),qx=new B(1,0,0);function sl(t,i,s,o){$f.setFromAxisAngle(Xx,-i),Jf.setFromAxisAngle(Yx,s),jf.setFromAxisAngle(qx,o),t.quaternion.copy($f).multiply(Jf).multiply(jf)}var Zx={day:{bg:"#7fb2dd",fog:[420,2100],hemi:1.12,sun:2.6,sunColor:"#fff2dd",exposure:1.08},sunset:{bg:"#3a2b3d",fog:[300,1550],hemi:0.58,sun:1.65,sunColor:"#ff9a4d",exposure:1.06},night:{bg:"#070a12",fog:[240,1250],hemi:0.32,sun:0.4,sunColor:"#bcd2ff",exposure:1.1}},cn={id:"generic",grassBase:"#3a5c31",grassSpeck:["#446a39","#33552d","#4d753f","#3a6034","#557f45","#2e4f2a"],grassBlade:["rgba(96,140,74,0.5)","rgba(38,66,34,0.55)"],grassWorn:"rgba(122,110,72,0.10)",ground:{dark:[0.74,0.86,0.7],light:[1.06,1.04,0.9],dry:[1.14,1.02,0.72],hill:[0.58,0.76,0.72],meadow:[1.1,1.08,0.78],rock:[0.82,0.8,0.76],dip:[0.66,0.8,0.66],apron:[0.94,1,0.88]},moundAmp:6.5,hillAmp:1,hillStart:0.8,treeDensity:1,pineShare:0.46,oakShare:0.34,treeH:1,treeOff:[30,130],canopy:["#3c6b38","#2f5c33","#4a7a3c","#5d8438","#35663a","#6b8a3c"],glbTint:["#ffffff","#e8f2e2","#d4e6cc","#cfe0c2","#e2ecc8","#f4ecd8","#e8d8b0"],leafDark:"#2f6636",leafGreen:"#478a3e",bushMul:1,rockMul:1,hedge:!0,hedgeCols:["#2e5c30","#356636","#2a522c","#3d7038"],tuftMul:1,tuftTint:["#ffffff","#d8ecc8","#b8d8a0","#e8e0b8","#c8e8c0","#f0e6c8"],patchCols:["#2c4f2a","#5d7a38","#7a7a48","#3a6034","#8a7a52","#6b8a3c","#97855f"],stripCols:["#2c4f2a","#7a9a52","#5d7a38","#a8a468"],skylineMul:1,skylineR:[0.92,1.3],skylineH:[16,58],skylinePalette:["#ffffff","#d8dee8","#c4cddc","#e6ddce","#bcc8d8","#d0d4da"],skylineMinDist:150,skylineGlow:1,hillTreeMul:1,hillTreeCols:["#2c5231","#355e36","#274a30","#3f6b3a"],nearBuildings:null,water:null,landmark:"none",palms:0,cactus:!1,floodCount:28,floodH:15,floodGlow:1,skyTop:"#4f86bd",skyHorizon:"#d7e5f0",fogDay:"#9fc3e2",hemiGround:"#3d4f36",kerb:"#c8102e",runoffTint:"#ffffff",paintedTint:"#ffffff",skirtTint:"#b9c4ae",hoardPalette:["#ffffff","#e8b4b0","#a9c6e8","#f2d492","#a8d8c8","#d8d5cc","#f0c8a0","#b8c4e0"]},rl={grassBase:"#c2a878",grassSpeck:["#cdb287","#b39a68","#d8c096","#a98f5e","#e2cca4","#9c8455"],grassBlade:["rgba(150,128,84,0.45)","rgba(120,100,62,0.5)"],grassWorn:"rgba(160,138,96,0.16)",ground:{dark:[0.92,0.88,0.78],light:[1.08,1.04,0.92],dry:[1.14,1.06,0.86],hill:[0.98,0.9,0.74],meadow:[1.06,1,0.84],rock:[0.9,0.84,0.74],dip:[0.88,0.84,0.72],apron:[1.02,0.98,0.88]},canopy:["#6b7a42","#5d6e3a","#7a8448","#66743e"],glbTint:["#e8e0c0","#dcd2ac","#efe6c8","#d4c69c"],leafDark:"#55663a",leafGreen:"#6d7f44",hedge:!1,tuftTint:["#e8dcb4","#dcc898","#f0e4c0","#cdb884"],patchCols:["#b39a68","#cdb287","#a98f5e","#d8c096","#9c8455"],stripCols:["#bfa678","#d3ba8a","#a98f5e","#e0c89c"],skirtTint:"#d8c8a4",runoffTint:"#e8d8b0",paintedTint:"#d8e2d8"},Er={grassBase:"#46543e",grassSpeck:["#50604a","#3e4c38","#5a6a50","#46543e","#64745a","#384434"],grassBlade:["rgba(110,128,96,0.45)","rgba(52,64,48,0.5)"],grassWorn:"rgba(110,104,88,0.14)",ground:{dark:[0.8,0.86,0.78],light:[1.02,1.02,0.94],dry:[1.08,1.02,0.86],hill:[0.72,0.8,0.78],meadow:[1.04,1.04,0.9],rock:[0.86,0.86,0.84],dip:[0.74,0.82,0.76],apron:[0.96,1,0.92]},skirtTint:"#a8b09c",paintedTint:"#cfd8dc"},To={grassBase:"#2f5c2e",grassSpeck:["#3a6e36","#28502a","#47803e","#326233","#528c44","#234826"],grassBlade:["rgba(84,140,70,0.55)","rgba(30,62,32,0.55)"],canopy:["#2e6634","#245c2e","#3a7a3c","#2f6e3a","#478544","#356e34"],leafDark:"#265c30",leafGreen:"#3c7f3a"},Kx={generic:{...cn},"generic-dry":{...cn,id:"generic-dry",grassBase:"#5c6636",grassSpeck:["#6b753e","#4e5a30","#7a8448","#5c6636","#8a9252","#46522c"],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],treeDensity:0.75,moundAmp:8,skyTop:"#5a8fc0",skyHorizon:"#e2e2cc",fogDay:"#b4c8d4",hemiGround:"#4c4f34",skirtTint:"#c0c09c"},"generic-lush":{...cn,...To,id:"generic-lush",treeDensity:1.25,pineShare:0.3,oakShare:0.45,moundAmp:8,fogDay:"#a8c4c8",skyHorizon:"#dcead8"},harbour:{...cn,...Er,id:"harbour",moundAmp:3,hillAmp:0.55,hillStart:0.95,treeDensity:0.32,pineShare:0.2,oakShare:0.5,treeH:0.8,treeOff:[24,70],bushMul:0.4,rockMul:0.3,hedge:!1,tuftMul:0.25,skylineMul:1.5,skylineR:[0.6,0.95],skylineH:[22,62],skylineMinDist:80,skylinePalette:["#f2e4cc","#e8d4b4","#f6ecd8","#e0c8a8","#efe0c4","#dcc4a0"],hillTreeMul:0.35,nearBuildings:{stepM:26,h:[17,40],palette:["#f4e8d0","#ecd8b8","#f8f0dc","#e4cba6","#f0dec0","#e8d0ac"]},water:{color:"#1d6f8a",boats:30},palms:26,floodCount:20,floodH:13,skyTop:"#3f83c4",skyHorizon:"#d8ecf2",fogDay:"#a8cadd",hemiGround:"#44503e",hoardPalette:["#ffffff","#f2d492","#a9c6e8","#e8b4b0","#d8d5cc","#f0c8a0"]},"marina-city":{...cn,...Er,id:"marina-city",moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.45,pineShare:0.1,oakShare:0.55,treeOff:[24,80],bushMul:0.6,rockMul:0.2,hedge:!0,tuftMul:0.4,skylineMul:1.7,skylineR:[0.55,0.95],skylineH:[38,105],skylineMinDist:85,skylinePalette:["#dfe8f2","#c8d6e6","#eef2f6","#b8cadd","#d4e0ee"],skylineGlow:1.9,hillTreeMul:0.15,nearBuildings:{stepM:30,h:[34,86],palette:["#e2eaf2","#ccd9e8","#f0f3f6","#bccfe2","#d8e4f0"]},water:{color:"#175d78",boats:16},palms:34,floodCount:40,floodH:17,floodGlow:1.7,skyTop:"#4a84bc",skyHorizon:"#d4e6ee",fogDay:"#a4c2d4",hemiGround:"#3c4a42",kerb:"#1d7a8c"},"neon-street":{...cn,...rl,id:"neon-street",moundAmp:3,hillAmp:0.5,hillStart:1,treeDensity:0.22,pineShare:0.15,oakShare:0.4,treeOff:[24,70],bushMul:0.35,rockMul:0.4,tuftMul:0.2,skylineMul:1.6,skylineR:[0.55,0.95],skylineH:[34,95],skylineMinDist:85,skylinePalette:["#e8d8e2","#d4c4dc","#f2e4d4","#c4d2e4","#e6d4c2"],skylineGlow:2.1,hillTreeMul:0.1,nearBuildings:{stepM:30,h:[28,74],palette:["#ecdce4","#d8cce0","#f4e8d8","#ccd8ea","#e8d8c4"]},palms:30,floodCount:40,floodH:17,floodGlow:1.8,skyTop:"#5a8cc0",skyHorizon:"#ecdcc4",fogDay:"#c0c4c8",hemiGround:"#50483a"},street:{...cn,...Er,id:"street",moundAmp:3.5,hillAmp:0.55,hillStart:0.95,treeDensity:0.4,pineShare:0.25,oakShare:0.45,treeOff:[24,80],bushMul:0.5,rockMul:0.3,tuftMul:0.35,skylineMul:1.45,skylineR:[0.6,1],skylineH:[26,72],skylineMinDist:85,skylineGlow:1.4,hillTreeMul:0.25,nearBuildings:{stepM:28,h:[22,58],palette:["#e8e2d4","#d8d4c8","#f0ead8","#ccd4dc","#e2d8c2"]},floodCount:34,floodH:16,floodGlow:1.3,fogDay:"#aebfcc",hemiGround:"#424c40"},"forest-hills":{...cn,...To,id:"forest-hills",moundAmp:11,hillAmp:1.7,hillStart:0.68,treeDensity:1.55,pineShare:0.72,oakShare:0.16,treeH:1.22,treeOff:[26,150],bushMul:1.2,rockMul:1.3,tuftMul:1.1,skylineMul:0.22,skylineR:[1.15,1.5],skylineH:[12,30],skylineMinDist:220,hillTreeMul:1.7,hillTreeCols:["#22482a","#2c5231","#1e4028","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7cae",skyHorizon:"#cfded2",fogDay:"#9cb8b0",hemiGround:"#2e4630",skirtTint:"#9cb294"},airfield:{...cn,id:"airfield",grassBase:"#4a6638",grassSpeck:["#567442","#3f5a32","#62804a","#4a6638","#6e8c52","#38502c"],moundAmp:1.6,hillAmp:0.22,hillStart:1.15,treeDensity:0.42,pineShare:0.3,oakShare:0.45,treeH:0.85,treeOff:[40,150],bushMul:0.6,rockMul:0.3,hedge:!0,tuftMul:0.8,skylineMul:0.3,skylineR:[1.15,1.5],skylineH:[10,26],skylineMinDist:240,hillTreeMul:0.25,landmark:"hangars",floodCount:22,floodH:14,skyTop:"#5589ba",skyHorizon:"#dde6ea",fogDay:"#aec6d4",hemiGround:"#42523a"},ferris:{...cn,id:"ferris",moundAmp:7,hillAmp:0.9,hillStart:0.85,treeDensity:0.95,pineShare:0.35,oakShare:0.4,treeOff:[28,130],skylineMul:0.55,skylineR:[0.95,1.3],skylineH:[14,38],skylineMinDist:170,hillTreeMul:0.9,landmark:"ferris",skyTop:"#4c88c2",skyHorizon:"#dceaee",fogDay:"#a6c4d8"},park:{...cn,...To,id:"park",moundAmp:5,hillAmp:0.7,hillStart:0.9,treeDensity:1.35,pineShare:0.18,oakShare:0.62,treeH:1.38,treeOff:[26,140],bushMul:1.1,rockMul:0.5,tuftMul:1.1,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[14,36],skylineMinDist:200,hillTreeMul:1.1,landmark:"banking",skyTop:"#4c86ba",skyHorizon:"#d8e8da",fogDay:"#a2c0b2",hemiGround:"#33492f"},desert:{...cn,...rl,id:"desert",moundAmp:4.5,hillAmp:0.65,hillStart:0.95,treeDensity:0.14,pineShare:0.1,oakShare:0.3,treeH:0.75,treeOff:[34,140],bushMul:0.35,rockMul:1.6,tuftMul:0.18,skylineMul:0.5,skylineR:[0.95,1.35],skylineH:[14,44],skylineMinDist:190,skylinePalette:["#efe2c8","#e2d2ae","#f6ecd6","#d8c49c"],skylineGlow:1.5,hillTreeMul:0.06,palms:42,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#5d94c6",skyHorizon:"#f0e2c2",fogDay:"#c8c2ac",hemiGround:"#6a5c40",kerb:"#1d8a8c",hoardPalette:["#ffffff","#f2d492","#a8d8c8","#e8b4b0","#d8d5cc","#f0c8a0"]},"desert-marina":{...cn,...rl,id:"desert-marina",moundAmp:3,hillAmp:0.45,hillStart:1,treeDensity:0.2,pineShare:0.1,oakShare:0.35,treeH:0.8,treeOff:[28,110],bushMul:0.5,rockMul:0.8,tuftMul:0.25,skylineMul:1,skylineR:[0.7,1.1],skylineH:[24,66],skylineMinDist:120,skylinePalette:["#f0e6d2","#dfe6ea","#f6efe0","#ccd8de"],skylineGlow:1.7,hillTreeMul:0.08,nearBuildings:{stepM:42,h:[16,42],palette:["#f2ead8","#e2e8ea","#f8f2e2","#d2dee2"]},water:{color:"#1a6f8c",boats:18},palms:48,floodCount:42,floodH:19,floodGlow:1.8,skyTop:"#548fc4",skyHorizon:"#eee4c6",fogDay:"#bcc4b2",hemiGround:"#5f5a42",kerb:"#1d8a8c"},corniche:{...cn,...rl,...Er,id:"corniche",grassBase:"#8a8a72",grassSpeck:["#97977e","#7a7a64","#a4a48c","#8a8a72","#b0ae96","#6e6e5a"],moundAmp:2.5,hillAmp:0.4,hillStart:1,treeDensity:0.25,pineShare:0.1,oakShare:0.4,treeOff:[26,90],bushMul:0.4,rockMul:0.4,hedge:!1,tuftMul:0.2,skylineMul:1.35,skylineR:[0.6,1],skylineH:[30,84],skylineMinDist:90,skylineGlow:1.8,hillTreeMul:0.08,nearBuildings:{stepM:34,h:[24,64],palette:["#f0e8d8","#e0dccc","#f6f0e0","#d4dde2"]},water:{color:"#1a7290",boats:12},palms:40,floodCount:42,floodH:18,floodGlow:1.8,skyTop:"#548fc2",skyHorizon:"#ece0c4",fogDay:"#b8c2ba",hemiGround:"#55584a"},dunes:{...cn,id:"dunes",grassBase:"#7a7f52",grassSpeck:["#8a8f5e","#6b7046","#9a9c6c","#7a7f52","#aab078","#5e633e"],grassBlade:["rgba(150,152,104,0.5)","rgba(96,100,64,0.5)"],grassWorn:"rgba(196,178,132,0.22)",ground:{dark:[0.94,0.96,0.8],light:[1.1,1.08,0.9],dry:[1.16,1.1,0.84],hill:[1.04,1.02,0.84],meadow:[1.1,1.08,0.86],rock:[0.98,0.94,0.82],dip:[0.9,0.94,0.8],apron:[1,1.02,0.9]},moundAmp:5.5,hillAmp:0.4,hillStart:1.05,treeDensity:0.38,pineShare:0.62,oakShare:0.15,treeH:0.8,treeOff:[30,120],canopy:["#4a6638","#3e5c32","#567242","#446038"],bushMul:0.7,rockMul:0.3,hedge:!1,tuftMul:0.7,tuftTint:["#e6e0b8","#d8dcae","#f0eac4","#cdd2a0"],patchCols:["#c9b586","#b7a26e","#d8c69a","#8a8f5e","#a89a6c"],stripCols:["#c9b586","#9a9c6c","#d8c69a","#7a7f52"],skylineMul:0.55,skylineR:[0.85,1.2],skylineH:[14,38],skylineMinDist:140,hillTreeMul:0.3,landmark:"dunes",nearBuildings:{stepM:52,h:[10,24],palette:["#f0e6d2","#e4d8c0","#f6efe0","#dccbb0"]},water:{color:"#2a6f8e",boats:8},floodCount:24,floodH:15,skyTop:"#4f88ba",skyHorizon:"#e2e8e2",fogDay:"#b2c4c2",hemiGround:"#565a42",skirtTint:"#c4c09a",runoffTint:"#e4d4a8"},cactus:{...cn,id:"cactus",grassBase:"#6b6e3e",grassSpeck:["#7a7d48","#5c6034","#8a8c54","#6b6e3e","#989a60","#4e5230"],grassBlade:["rgba(150,150,96,0.45)","rgba(84,86,52,0.5)"],grassWorn:"rgba(170,146,100,0.18)",moundAmp:8,hillAmp:0.85,hillStart:0.85,treeDensity:0.45,pineShare:0.2,oakShare:0.55,treeH:0.85,treeOff:[32,140],canopy:["#5d7038","#4e6332","#6b7f3e","#7a8a44"],glbTint:["#e4e4c2","#d8dcb2","#ececc8","#ccd2a2"],bushMul:0.7,rockMul:1.5,hedge:!1,tuftMul:0.45,patchCols:["#8a7a52","#a3916b","#6b6e3e","#97855f","#7a7a48"],skylineMul:0.6,skylineR:[0.95,1.3],skylineH:[16,48],skylineMinDist:180,hillTreeMul:0.4,cactus:!0,skyTop:"#5790c2",skyHorizon:"#ece2c4",fogDay:"#b8c4b4",hemiGround:"#54543a",skirtTint:"#bcbc94",runoffTint:"#e0d0a4",paintedTint:"#d8e0ce"},"warm-city":{...cn,...Er,id:"warm-city",moundAmp:4,hillAmp:0.6,hillStart:0.95,treeDensity:0.65,pineShare:0.25,oakShare:0.5,treeOff:[26,100],bushMul:0.7,rockMul:0.4,tuftMul:0.5,skylineMul:1.3,skylineR:[0.62,1],skylineH:[24,68],skylineMinDist:95,skylinePalette:["#f2dfc2","#e6cba4","#f6ead2","#dcb98e","#ecd8b8"],skylineGlow:1.35,hillTreeMul:0.3,nearBuildings:{stepM:32,h:[15,40],palette:["#f4e2c4","#eaccA2","#f8eed6","#e0bc8c","#eed6ae"]},palms:18,floodCount:32,floodH:16,floodGlow:1.25,skyTop:"#4f8abe",skyHorizon:"#f0e2c8",fogDay:"#b4c2bc",hemiGround:"#4c4c3c",hoardPalette:["#ffffff","#f2c492","#e8a8a0","#a8d8c8","#f2d492","#d8d5cc"]},tropical:{...cn,...To,id:"tropical",moundAmp:9,hillAmp:1.15,hillStart:0.78,treeDensity:1.45,pineShare:0.14,oakShare:0.6,treeH:1.18,treeOff:[26,145],bushMul:1.3,rockMul:0.7,tuftMul:1.15,skylineMul:0.85,skylineR:[0.8,1.2],skylineH:[20,58],skylineMinDist:140,hillTreeMul:1.4,palms:30,skyTop:"#4382bc",skyHorizon:"#d4eadc",fogDay:"#9ec2bc",hemiGround:"#2e4a32"},lakeside:{...cn,id:"lakeside",moundAmp:4.5,hillAmp:0.6,hillStart:0.95,treeDensity:0.95,pineShare:0.28,oakShare:0.5,treeOff:[26,120],bushMul:0.9,rockMul:0.4,skylineMul:1.35,skylineR:[0.62,1],skylineH:[28,80],skylineMinDist:95,skylineGlow:1.45,hillTreeMul:0.45,water:{color:"#226f8c",boats:14},floodCount:30,floodH:16,floodGlow:1.2,skyTop:"#4a86bc",skyHorizon:"#d8eaf0",fogDay:"#a6c2d2",hemiGround:"#3a4c3c"},miami:{...cn,...Er,id:"miami",moundAmp:2.5,hillAmp:0.35,hillStart:1.05,treeDensity:0.4,pineShare:0.08,oakShare:0.5,treeOff:[26,90],bushMul:0.6,rockMul:0.2,tuftMul:0.4,skylineMul:1.5,skylineR:[0.58,0.98],skylineH:[34,92],skylineMinDist:90,skylinePalette:["#f2e8e2","#e2d8dc","#f8f0e8","#d2dde2","#ecdcd2"],skylineGlow:1.7,hillTreeMul:0.12,nearBuildings:{stepM:38,h:[22,62],palette:["#f4eae2","#e6d8da","#faf2e8","#d6e0e4"]},water:{color:"#1e7a96",boats:18},palms:52,floodCount:36,floodH:17,floodGlow:1.5,skyTop:"#4486c2",skyHorizon:"#e2ecdc",fogDay:"#aec6c6",hemiGround:"#44503e",kerb:"#1d9a9c"},mountain:{...cn,...To,id:"mountain",moundAmp:10,hillAmp:1.9,hillStart:0.62,treeDensity:1.2,pineShare:0.6,oakShare:0.25,treeH:1.15,treeOff:[28,145],bushMul:1,rockMul:1.7,tuftMul:1,skylineMul:0.18,skylineR:[1.2,1.55],skylineH:[10,28],skylineMinDist:240,hillTreeMul:1.8,hillTreeCols:["#264a2e","#2c5231","#214228","#355e36"],floodCount:20,floodH:14,skyTop:"#4a7fb2",skyHorizon:"#d2e0e4",fogDay:"#9eb6c0",hemiGround:"#304636"},coastal:{...cn,id:"coastal",moundAmp:5,hillAmp:0.75,hillStart:0.9,treeDensity:0.8,pineShare:0.4,oakShare:0.4,treeOff:[28,125],skylineMul:0.8,skylineR:[0.8,1.2],skylineH:[18,52],skylineMinDist:140,hillTreeMul:0.7,water:{color:"#24708e",boats:10},palms:14,skyTop:"#4c88bc",skyHorizon:"#dcebf0",fogDay:"#a8c4d0"},"dry-hills":{...cn,id:"dry-hills",grassBase:"#5f6a38",grassSpeck:["#6e7a42","#525e30","#7d8a4c","#5f6a38","#8c9860","#46522a"],moundAmp:9,hillAmp:1.25,hillStart:0.75,treeDensity:0.7,pineShare:0.45,oakShare:0.3,treeOff:[30,140],canopy:["#556e36","#48622e","#637c3e","#708648"],bushMul:0.9,rockMul:1.4,hedge:!1,tuftMul:0.7,skylineMul:0.35,skylineR:[1.05,1.4],skylineH:[12,34],skylineMinDist:200,hillTreeMul:0.8,skyTop:"#548cba",skyHorizon:"#e6e4c8",fogDay:"#b2c0b2",hemiGround:"#484e34",skirtTint:"#b4ba92"}};function $x(t,i){let s=`${i??""} ${t}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""),o=(...l)=>l.some((c)=>s.includes(c)),a;if(o("mc-1929","monaco"))a="harbour";else if(o("sg-2008","marina bay","singapore"))a="marina-city";else if(o("us-2023","las vegas","vegas"))a="neon-street";else if(o("be-1925","spa","francorchamps","de-1927","nurburgring","de-1932","hockenheim","us-1956","watkins"))a="forest-hills";else if(o("gb-1948","silverstone"))a="airfield";else if(o("jp-1962","suzuka"))a="ferris";else if(o("it-1922","monza"))a="park";else if(o("ae-2009","yas marina","abu dhabi"))a="desert-marina";else if(o("sa-2021","jeddah","corniche"))a="corniche";else if(o("bh-2002","bahrain","qa-2004","losail","qatar"))a="desert";else if(o("nl-1948","zandvoort"))a="dunes";else if(o("us-2012","americas","austin"))a="cactus";else if(o("mx-1962","rodriguez","mexico"))a="warm-city";else if(o("br-1940","interlagos","carlos pace","my-1999","sepang","br-1977","jacarepagua","nelson piquet"))a="tropical";else if(o("us-2022","miami"))a="miami";else if(o("au-1953","albert park","ca-1978","villeneuve","montreal","cn-2004","shanghai"))a="lakeside";else if(o("az-2016","baku","es-2026","madring","madrid"))a="street";else if(o("at-1969","red bull ring","it-1914","mugello","pt-2008","algarve","portimao","za-1961","kyalami"))a="mountain";else if(o("pt-1972","estoril","ru-2014","sochi","tr-2005","istanbul"))a="coastal";else if(o("hu-1986","hungaroring","fr-1969","paul ricard","es-1991","catalunya","barcelona"))a="dry-hills";else if(o("it-1953","imola","enzo e dino"))a="park";else if(o("us-1909","indianapolis"))a="airfield";else if(o("ar-1952","galvez"))a="warm-city";else{let l=0;for(let c=0;c<s.length;c++)l=l*31+s.charCodeAt(c)>>>0;a=["generic","generic-dry","generic-lush"][l%3]}return Kx[a]}function b1(t){let{geom:i,carRef:s,aiRef:o,ghostRef:a,lapClockRef:l}=t,c=r(null),h=r(t);return h.current=t,n(()=>{let u=c.current;if(!u)return;let d=h.current.quality??"auto",f=window.matchMedia?.("(pointer: coarse)").matches===!0&&Math.min(window.screen.width,window.screen.height)<=820,m=h.current.batterySaver??f,p=d==="auto"&&f?"medium":d,x=p!=="low"&&(!m||d==="high"),M=p==="high"&&!m&&!f?2048:p==="medium"&&!f?1024:512,E=m||f?p==="high"&&!m?1.25:1:p==="low"?1:p==="medium"?1.25:p==="high"?2:1.6,_=E,y=f||m?_:1.85,A=m?0.25:f?0.5:1,b=new Fc({antialias:p!=="low"&&!m,powerPreference:m?"low-power":"high-performance"});b.setPixelRatio(Math.min(E,window.devicePixelRatio||1)),b.shadowMap.enabled=x,b.shadowMap.type=M>=2048?ld:ad,b.toneMappingExposure=f?1.12:1,b.toneMapping=hd,b.outputColorSpace=Hn,u.appendChild(b.domElement),b.domElement.style.display="block",b.domElement.style.width="100%",b.domElement.style.height="100%",b.domElement.style.touchAction="none";let w=new yo,X=new co(b);w.environment=X.fromScene(new ah,0.04).texture,w.environmentIntensity=0.5;let C=new _n(54,1.6,0.18,4200),U=new Zc(14674175,2764582,1.15);w.add(U);let Y=new Mr(16773853,2.2);Y.castShadow=x,Y.shadow.mapSize.set(M,M),Y.shadow.radius=2.5,Y.shadow.bias=-0.0004,Y.shadow.normalBias=0.045;let I=M<=512?62:p==="medium"?78:105;Y.shadow.camera.left=-I,Y.shadow.camera.right=I,Y.shadow.camera.top=I,Y.shadow.camera.bottom=-I,Y.shadow.camera.far=420,w.add(Y),w.add(Y.target);let F=new Mr(13623540,0.3);F.position.set(-140,170,-110),w.add(F);let V=new Fs(13624575,0,260,1.4);w.add(V);let k=$x(i.name,i.outlineId),de=1234567;for(let g=0;g<i.name.length;g++)de=(de*31+i.name.charCodeAt(g))%2147483648;let P=()=>(de=(de*1103515245+12345)%2147483648,de/2147483648),ue=i.pts,K=ue.length,_e=(g)=>{let v=ue[(g%K+K)%K],T=ue[((g+4)%K+K)%K];return Math.atan2(T[1]-v[1],T[0]-v[0])},le=(g,v)=>{let T=(g%K+K)%K,N=ue[T],H=_e(T);return[N[0]-Math.sin(H)*v,N[1]+Math.cos(H)*v]},Ve=Math.max(1,...i.elevation??[0]),We=Math.max(0.16,Math.min(0.62,16/Ve)),nt=ue.map((g,v)=>(i.elevation?.[v]??0)*We),yt=(g)=>nt[(g%K+K)%K]??0,Me=(g)=>{let v=(g%1+1)%1*K,T=Math.floor(v)%K,N=(T+1)%K,H=v-Math.floor(v);return(nt[T]??0)*(1-H)+(nt[N]??0)*H},Te=(g)=>{let v=Math.floor((g%1+1)%1*K)%K;return i.grade?.[v]??0},ze=(g,v)=>{let T=yt(g);if(T<=0.05||v<=12.5)return T;let N=12.5+Math.min(26,T*1.1);if(v>=N)return 0;return T*(1-(v-12.5)/(N-12.5))},et=(g,v)=>{let T=0,N=1/0;for(let H=0;H<K;H+=3){let Q=ue[H],Z=(Q[0]-g)**2+(Q[1]-v)**2;if(Z<N)N=Z,T=H}return nt[T]??0},Ue=25,ft=new Map;for(let g of ue){let v=`${Math.floor(g[0]/Ue)},${Math.floor(g[1]/Ue)}`,T=ft.get(v)??[];T.push(g),ft.set(v,T)}let it=(g,v,T)=>{let N=T,H=Math.ceil(T/Ue),Q=Math.floor(g/Ue),Z=Math.floor(v/Ue);for(let te=Q-H;te<=Q+H;te++)for(let G=Z-H;G<=Z+H;G++)for(let re of ft.get(`${te},${G}`)??[]){let fe=Math.hypot(re[0]-g,re[1]-v);if(fe<N)N=fe}return N},tt=(g,v,T,N,H,Q)=>{let Z=_e(g),[te,G]=le(g,v),re=Math.cos(Z),fe=Math.sin(Z),Ae=-Math.sin(Z),ee=Math.cos(Z),ae=v>=0?1:-1;for(let ge=-T;ge<=T+0.01;ge+=4)for(let we of[N,(N+H)/2,H]){let Qe=te+re*ge+Ae*ae*we,Je=G+fe*ge+ee*ae*we;if(it(Qe,Je,Q)<Q)return!1}return!0},Ee=on((g,v)=>{g.fillStyle=k.grassBase,g.fillRect(0,0,v,v);for(let T=0;T<8;T++)g.fillStyle=T%2?"rgba(255,255,235,0.055)":"rgba(0,40,10,0.06)",g.fillRect(T*v/8,0,v/8,v);for(let T=0;T<26000;T++){let N=P()*v,H=P()*v,Q=2+P()*5;g.strokeStyle=["rgba(20,70,25,0.5)","rgba(70,140,55,0.45)","rgba(130,175,80,0.35)","rgba(165,160,90,0.28)"][T%4],g.lineWidth=1,g.beginPath(),g.moveTo(N,H),g.lineTo(N+(P()-0.5)*2,H-Q),g.stroke()}for(let T=0;T<900;T++)g.fillStyle="rgba(90,70,40,0.18)",g.fillRect(P()*v,P()*v,2,1.5)},150,512),Ne=on((g,v)=>{g.fillStyle="#33363c",g.fillRect(0,0,v,v);for(let T=0;T<70;T++)g.fillStyle=T%2?"rgba(255,255,255,0.028)":"rgba(0,0,0,0.05)",g.beginPath(),g.ellipse(P()*v,P()*v,30+P()*90,14+P()*40,P()*3,0,7),g.fill();for(let T=0;T<30000;T++)g.fillStyle=["rgba(210,214,220,0.10)","rgba(140,146,155,0.12)","rgba(12,13,16,0.22)","rgba(95,98,105,0.14)"][T%4],g.fillRect(P()*v,P()*v,1.6,1.3);for(let T of[0.24,0.63]){let N=g.createLinearGradient(0,v*T,0,v*(T+0.14));N.addColorStop(0,"rgba(5,5,7,0)"),N.addColorStop(0.5,"rgba(5,5,7,0.34)"),N.addColorStop(1,"rgba(5,5,7,0)"),g.fillStyle=N,g.fillRect(0,v*T,v,v*0.14)}g.strokeStyle="rgba(10,10,12,0.55)",g.lineWidth=3;for(let T of[0.08,0.5,0.92])g.beginPath(),g.moveTo(0,v*T),g.lineTo(v,v*T+(P()-0.5)*8),g.stroke();g.lineWidth=1.4,g.strokeStyle="rgba(15,15,18,0.5)";for(let T=0;T<14;T++){let N=P()*v,H=P()*v;g.beginPath(),g.moveTo(N,H);for(let Q=0;Q<6;Q++)N+=(P()-0.3)*36,H+=(P()-0.5)*22,g.lineTo(N,H);g.stroke()}},1,512),z=on((g,v)=>{g.fillStyle="#2e6b3e",g.fillRect(0,0,v,v);for(let N=0;N<16000;N++)g.fillStyle=["rgba(255,255,255,0.07)","rgba(0,0,0,0.14)","rgba(190,200,180,0.10)"][N%3],g.fillRect(P()*v,P()*v,2,1.6);let T=v*0.125;for(let N of[!0,!1]){let H=N?0:v-T;for(let Q=0;Q<22;Q++){g.strokeStyle="rgba(15,15,17,0.35)",g.lineWidth=3+P()*5;let Z=P()*v;g.beginPath(),g.moveTo(Z,H),g.lineTo(Z+(P()-0.5)*70,H+T),g.stroke()}g.fillStyle="rgba(240,238,228,0.95)",g.fillRect(0,N?1:v-5,v,4),g.fillStyle="rgba(8,14,10,0.5)",g.fillRect(0,N?T-3:v-T,v,3)}}),st=on((g,v)=>{for(let T=0;T<4;T++)g.fillStyle=T%2?"#e9e5da":k.kerb,g.fillRect(T*v/4,0,v/4,v),g.fillStyle="rgba(255,255,255,0.12)",g.fillRect(T*v/4,0,v/4,v*0.05),g.fillRect(T*v/4,v*0.95,v/4,v*0.05),g.fillStyle="rgba(20,16,14,0.55)",g.fillRect(T*v/4,0,4,v);for(let T=0;T<9000;T++)g.fillStyle=["rgba(60,55,48,0.22)","rgba(255,255,255,0.16)","rgba(20,18,16,0.28)"][T%3],g.fillRect(P()*v,P()*v,2.4,1.8);for(let T=0;T<30;T++){g.strokeStyle="rgba(18,17,18,0.42)",g.lineWidth=4+P()*7;let N=P()*v;g.beginPath(),g.moveTo(N,P()>0.5?0:v),g.lineTo(N+(P()-0.5)*90,v/2+(P()-0.5)*v*0.5),g.stroke()}}),Fe=on((g,v)=>{g.fillStyle="#a68f66",g.fillRect(0,0,v,v);for(let T=0;T<15000;T++){let N=P()*v,H=P()*v,Q=1.4+P()*3.2;g.fillStyle=["#c9b183","#b39b6e","#8f7a54","#d8c49a","#77644a"][T%5],g.beginPath(),g.ellipse(N,H,Q,Q*0.72,P()*3,0,7),g.fill(),g.fillStyle="rgba(255,250,230,0.25)",g.fillRect(N-Q*0.4,H-Q*0.5,Q*0.7,1.2)}}),lt=on((g,v)=>{g.fillStyle="#cfc9ba",g.fillRect(0,0,v,v);for(let T=0;T<12000;T++)g.fillStyle=["rgba(90,84,70,0.14)","rgba(255,255,250,0.16)","rgba(60,56,48,0.10)"][T%3],g.fillRect(P()*v,P()*v,2,1.6);g.strokeStyle="rgba(80,74,62,0.55)",g.lineWidth=3;for(let T=0;T<=4;T++)g.beginPath(),g.moveTo(T*v/4,0),g.lineTo(T*v/4,v),g.stroke(),g.beginPath(),g.moveTo(0,T*v/4),g.lineTo(v,T*v/4),g.stroke();for(let T=0;T<26;T++){let N=P()*v,H=g.createLinearGradient(0,0,0,v);H.addColorStop(0,"rgba(70,64,52,0.20)"),H.addColorStop(1,"rgba(70,64,52,0)"),g.fillStyle=H,g.fillRect(N,0,3+P()*7,v*(0.3+P()*0.7))}},1,512),Pe=ue.map((g)=>g[0]),Mt=ue.map((g)=>g[1]),ke=(Math.min(...Pe)+Math.max(...Pe))/2,O=(Math.min(...Mt)+Math.max(...Mt))/2,R=Math.max(Math.max(...Pe)-Math.min(...Pe),Math.max(...Mt)-Math.min(...Mt)),S=(g,v,T)=>{let N=Math.cos(g.ang),H=Math.sin(g.ang),Q=v-g.cxr,Z=T-g.cyr,te=Math.abs(Q*N+Z*H)-g.hw,G=Math.abs(-Q*H+Z*N)-g.hd;return Math.hypot(Math.max(te,0),Math.max(G,0))+Math.min(Math.max(te,G),0)},D=(g,v,T)=>{let N=null,H=-1/0;for(let Q of T)for(let Z=0;Z<24;Z++){let te=Z/24*Math.PI*2,G={cxr:ke+Math.cos(te)*R*Q,cyr:O+Math.sin(te)*R*Q,ang:te+Math.PI/2,hw:R*g,hd:R*v},re=1/0;for(let fe of ue){let Ae=S(G,fe[0],fe[1]);if(Ae<re)re=Ae;if(re<20)break}if(re>=20)return G;if(re>H)H=re,N=G}return H>=20?N:null},J=k.water?D(0.85,0.42,[0.58,0.68,0.8,0.95,1.12]):null,W=k.landmark==="hangars"?D(0.62,0.045,[0.72,0.88,1.05]):null,j=(g,v,T=0)=>J!==null&&S(J,g,v)<T,ye=(g,v,T=0)=>W!==null&&S(W,g,v)<T,pe=(g,v,T)=>{let N=Math.min(1,Math.max(0,(T-g)/(v-g)));return N*N*(3-2*N)},Se=(g,v)=>0.5+0.28*Math.sin(g*0.0085+Math.sin(v*0.0062)*2.1)*Math.cos(v*0.0074+Math.sin(g*0.0051)*1.7)+0.22*Math.sin(g*0.021+v*0.017)*Math.cos(v*0.019-g*0.013),rt=(g,v,T)=>{let N=Math.hypot(g-ke,v-O),H=Math.pow(Math.max(0,Se(g,v)),1.5)*k.moundAmp*pe(65,260,T),Q=pe(R*k.hillStart,R*(k.hillStart+0.5),N)*(24+Se(g*0.6+900,v*0.6)*52)*k.hillAmp*pe(90,280,T),Z=H+Q;if(J){let te=S(J,g,v);if(te<30)Z=Math.min(Z,-0.8+pe(-18,14,te)*2.2)}if(W){let te=S(W,g,v);if(te<26)Z=Math.min(Z,-0.25+pe(-4,24,te)*2.4)}return Z},Re=(g,v)=>{let T=1/0;for(let N=0;N<K;N+=3){let H=ue[N],Q=(H[0]-g)**2+(H[1]-v)**2;if(Q<T)T=Q}return Math.sqrt(T)},De=p==="low"?72:p==="medium"?96:128,Ke=new pn(R*2.6,R*2.6,De,De);Ke.rotateX(-Math.PI/2);{let g=Ke.attributes.position,v=new Float32Array(g.count*3),T=k.ground,N=new Le(...T.dark),H=new Le(...T.light),Q=new Le(...T.dry),Z=new Le(...T.hill),te=new Le(...T.meadow),G=new Le(...T.rock),re=new Le(...T.dip),fe=new Le;for(let Ae=0;Ae<g.count;Ae++){let ee=ke+g.getX(Ae),ae=O+g.getZ(Ae),ge=Re(ee,ae),we=rt(ee,ae,ge);g.setY(Ae,we);let Qe=Se(ee*1.7+400,ae*1.7);if(fe.copy(N).lerp(H,Math.min(1,Math.max(0,Qe))),Qe>0.78)fe.lerp(Q,(Qe-0.78)*2.2);let Je=Se(ee*0.32-700,ae*0.32+250);if(Je>0.72)fe.lerp(te,Math.min(0.55,(Je-0.72)*1.8));if(Je<0.3&&we<1.5)fe.lerp(re,(0.3-Je)*1.1);if(we>4)fe.lerp(Z,Math.min(0.75,(we-4)/46));if(we>26)fe.lerp(G,Math.min(0.5,(we-26)/60));if(ge<48)fe.lerp(new Le(...T.apron),0.55);v.set([fe.r,fe.g,fe.b],Ae*3)}Ke.setAttribute("color",new Kt(v,3)),Ke.computeVertexNormals()}let ht=new ne(Ke,new me({map:Ee,bumpMap:Ee,bumpScale:0.18,roughness:1,vertexColors:!0}));ht.position.set(ke,-0.08,O),ht.receiveShadow=!0,w.add(ht);{let g=Math.round((p==="low"?120:300)*k.hillTreeMul),v=new Bt(new rn(0.45,1,1,8),new me({color:"#ffffff",roughness:1}),g),T=new Wt,N=0;for(let H=0;H<g*4&&N<g;H++){let Q=P()*Math.PI*2,Z=R*(0.84+P()*0.36),te=ke+Math.cos(Q)*Z,G=O+Math.sin(Q)*Z,re=Re(te,G);if(re<120||j(te,G,12)||ye(te,G,12))continue;let fe=(17+P()*19)*k.treeH;T.position.set(te,rt(te,G,re)-0.5+fe/2,G),T.scale.set(6+P()*7,fe,6+P()*7),T.rotation.set(0,P()*Math.PI,0),T.updateMatrix(),v.setMatrixAt(N,T.matrix),v.setColorAt(N,new Le(k.hillTreeCols[N%k.hillTreeCols.length])),N++}v.count=N,w.add(v)}let Xe=on((g,v)=>{g.fillStyle="#c7c0b2",g.fillRect(0,0,v,v);for(let T=0;T<5000;T++)g.fillStyle="rgba(90,82,68,0.12)",g.fillRect(P()*v,P()*v,2,1.6);g.fillStyle="rgba(80,72,60,0.4)";for(let T=0;T<=12;T++)g.fillRect(0,T*v/12,v,2);for(let T=0;T<12;T++)for(let N=0;N<8;N++){let H=12+N*30,Q=12+T*20;g.fillStyle="#e8e2d4",g.fillRect(H-2,Q-2,18,15);let Z=P()>0.92;g.fillStyle=Z?"#e8c88a":["#5a7086","#4c6276","#667c90","#546a7e"][Math.floor(P()*4)],g.fillRect(H,Q,14,11),g.fillStyle="rgba(255,255,255,0.28)",g.fillRect(H,Q,14,3),g.fillStyle="rgba(30,40,52,0.5)",g.fillRect(H+6,Q,2,11)}g.fillStyle="rgba(70,64,54,0.8)",g.fillRect(0,0,v,8),g.fillStyle="rgba(255,255,255,0.25)",g.fillRect(0,8,v,3)}),ut=new me({map:Xe,roughness:0.92,emissive:new Le("#ffd98a"),emissiveMap:Xe,emissiveIntensity:0.01});{let g=Math.round((p==="low"?70:120)*k.skylineMul),v=new Bt(new Be(1,1,1),ut,g),T=new Wt,N=k.skylinePalette,H=0;for(let Q=0;Q<g*6&&H<g;Q++){let Z=P()*Math.PI*2,te=R*(k.skylineR[0]+P()*(k.skylineR[1]-k.skylineR[0])),G=ke+Math.cos(Z)*te,re=O+Math.sin(Z)*te,fe=Re(G,re);if(fe<k.skylineMinDist||j(G,re,20)||ye(G,re,20))continue;let Ae=k.skylineH[0]+P()*(k.skylineH[1]-k.skylineH[0]);T.position.set(G,rt(G,re,fe)+Ae/2-2,re),T.scale.set(18+P()*26,Ae,18+P()*26),T.rotation.set(0,P()*Math.PI,0),T.updateMatrix(),v.setMatrixAt(H,T.matrix),v.setColorAt(H,new Le(N[H%N.length])),H++}v.count=H,w.add(v)}let gt={top:{value:new Le("#5f93c4")},horizon:{value:new Le("#cfe0ee")}},Rt=new ne(new ls(2600,24,14),new gi({side:Oa,depthWrite:!1,fog:!1,uniforms:gt,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 horizon; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(horizon, top, pow(h, 0.72)), 1.0); }"}));Rt.position.set(ke,0,O),w.add(Rt);let q=on((g,v)=>{g.clearRect(0,0,v,v);for(let T=0;T<16;T++){let N=v*(0.22+P()*0.56),H=v*(0.56+P()*0.1),Q=22+P()*40,Z=g.createRadialGradient(N,H,2,N,H,Q);Z.addColorStop(0,"rgba(168,182,198,0.42)"),Z.addColorStop(1,"rgba(168,182,198,0)"),g.fillStyle=Z,g.beginPath(),g.arc(N,H,Q,0,7),g.fill()}for(let T=0;T<30;T++){let N=v*(0.18+P()*0.64),H=v*(0.34+P()*0.26),Q=16+P()*44,Z=g.createRadialGradient(N,H-Q*0.25,2,N,H,Q);Z.addColorStop(0,"rgba(255,255,255,0.62)"),Z.addColorStop(0.7,"rgba(248,250,252,0.28)"),Z.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=Z,g.beginPath(),g.arc(N,H,Q,0,7),g.fill()}}),Ie=[new _r({map:q,transparent:!0,opacity:0.6,depthWrite:!1,fog:!1}),new _r({map:q,transparent:!0,opacity:0.42,depthWrite:!1,fog:!1})],xe=new Ft;w.add(xe);let be=Math.round((p==="low"?28:p==="medium"?36:56)*(m?0.6:1));for(let g=0;g<be;g++){let v=g%3===0,T=new xo(Ie[v?1:0]),N=P()*Math.PI*2,H=R*(v?0.55+P()*0.5:0.85+P()*0.85);T.position.set(ke+Math.cos(N)*H,(v?170:250)+P()*210,O+Math.sin(N)*H);let Q=v?200+P()*240:380+P()*460;T.scale.set(Q,Q*(0.24+P()*0.12),1),xe.add(T)}let Ze=on((g,v)=>{g.clearRect(0,0,v,v);let T=g.createRadialGradient(v/2,v/2,2,v/2,v/2,v/2);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(0.14,"rgba(255,246,220,0.95)"),T.addColorStop(0.3,"rgba(255,230,180,0.38)"),T.addColorStop(1,"rgba(255,220,160,0)"),g.fillStyle=T,g.fillRect(0,0,v,v)}),Ge=new _r({map:Ze,transparent:!0,opacity:0.95,depthWrite:!1,fog:!1}),Ye=new xo(Ge);Ye.position.set(ke+1250,640,O+700),Ye.scale.set(560,560,1),w.add(Ye);let ot=Ee.clone();ot.repeat.set(1,1),ot.needsUpdate=!0;let At=new ne(Gx(ue,nt,12.5),new me({map:ot,color:k.skirtTint,roughness:1,side:Un}));At.receiveShadow=!0,w.add(At);let St=new ne(zi(ue,13.6,-0.03,0,0.11,nt),new me({map:Fe,bumpMap:Fe,bumpScale:0.25,roughness:1,color:k.runoffTint}));St.receiveShadow=!0,w.add(St);let en=new ne(zi(ue,11.1,-0.005,0,0.07,nt),new me({map:z,bumpMap:z,bumpScale:0.06,roughness:0.94,color:k.paintedTint}));en.receiveShadow=!0,w.add(en);let tn=new ne(zi(ue,8.55,0.012,0,0.22,nt),new me({map:st,bumpMap:st,bumpScale:0.08,roughness:0.85}));tn.receiveShadow=!0,w.add(tn);let an=new me({map:Ne,bumpMap:Ne,bumpScale:0.12,roughness:0.96,metalness:0.02}),Qn=new ne(zi(ue,7.5,0.03,0,0.09,nt),an);Qn.receiveShadow=!0,w.add(Qn);let fs=on((g,v)=>{g.fillStyle="#e8e4da",g.fillRect(0,0,v,v);for(let T=0;T<2600;T++)g.fillStyle=["rgba(120,116,104,0.35)","rgba(70,68,62,0.3)","rgba(255,255,250,0.5)"][T%3],g.fillRect(P()*v,P()*v,3,2);for(let T=0;T<26;T++){g.strokeStyle="rgba(18,18,20,0.4)",g.lineWidth=5+P()*6;let N=P()*v;g.beginPath(),g.moveTo(N,-6),g.lineTo(N+(P()-0.5)*60,v+6),g.stroke()}g.fillStyle="rgba(52,52,58,0.55)",g.fillRect(0,0,v,5),g.fillRect(0,v-5,v,5)}),Us=new me({map:fs,roughness:0.82});for(let g of[-7.15,7.15]){let v=new ne(zi(ue,0.18,0.055,g,0.05,nt),Us);v.receiveShadow=!0,w.add(v)}let Gi=(g,v)=>on((T,N)=>{T.clearRect(0,0,N,N);for(let H=0;H<v;H++){let Q=P()*N,Z=P()*N,te=Math.max(0,1-Math.abs(Z/N-0.5)*2);T.globalAlpha=te*(0.35+P()*0.6),T.fillStyle=g[H%g.length];let G=2+P()*4;T.fillRect(Q,Z,G,G*0.75)}T.globalAlpha=1}),Hs=Gi(["#8a7a5c","#97855f","#6d5f45","#5d7a44","#7a6c4e"],9000),Ro=Gi(["#101014","#1c1c22","#2a2a30","#8a7c62"],7000),ps=new me({map:Hs,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1}),Sr=ps.clone();Sr.opacity=0.6;let Co=new me({map:Ro,transparent:!0,opacity:0.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,roughness:1});for(let g of[-1,1]){let v=new ne(zi(ue,1.15,0.005,g*13.35,0.11,nt),ps);v.renderOrder=1,v.receiveShadow=!0,w.add(v);let T=new ne(zi(ue,0.85,0.008,g*11.75,0.09,nt),Sr);T.renderOrder=1,T.receiveShadow=!0,w.add(T);let N=new ne(zi(ue,0.34,0.052,g*7.92,0.14,nt),Co);N.renderOrder=1,N.receiveShadow=!0,w.add(N)}let al=on((g,v)=>{g.fillStyle="#9aa1a9",g.fillRect(0,0,v,v);for(let T=0;T<3;T++){let N=v*(0.14+T*0.3),H=g.createLinearGradient(0,N,0,N+v*0.24);H.addColorStop(0,"#c8ced6"),H.addColorStop(0.45,"#8d959f"),H.addColorStop(0.72,"#6e767f"),H.addColorStop(1,"#aab1ba"),g.fillStyle=H,g.fillRect(0,N,v,v*0.24),g.fillStyle="rgba(30,34,40,0.55)",g.fillRect(0,N+v*0.24,v,3)}for(let T=0;T<8;T++)g.fillStyle="#565d66",g.beginPath(),g.arc((T+0.5)*v/8,v*0.5,5,0,7),g.fill(),g.fillStyle="rgba(255,255,255,0.5)",g.fillRect((T+0.5)*v/8-3,v*0.5-3,6,2);for(let T=0;T<4000;T++)g.fillStyle=["rgba(60,64,70,0.20)","rgba(230,235,240,0.18)","rgba(120,90,60,0.14)"][T%3],g.fillRect(P()*v,P()*v,2.4,1.6);for(let T=0;T<4;T++)g.fillStyle=T%2?"#e9e5da":"#c8102e",g.fillRect(T*v/4,0,v/4,v*0.09)}),ll=new me({map:al,roughness:0.42,metalness:0.72,side:Un});for(let g of[-14.3,14.3]){let v=new ne(Wx(ue,nt,g,1.02,g<0),ll);v.castShadow=!0,v.receiveShadow=!0,w.add(v)}{let g=on((ee,ae)=>{ee.fillStyle="#f4f2ec",ee.fillRect(0,0,ae,ae),ee.fillStyle="#23232b",ee.beginPath(),ee.arc(ae*0.14,ae*0.5,ae*0.3,0,7),ee.fill(),ee.fillStyle="#f4f2ec",ee.beginPath(),ee.arc(ae*0.14,ae*0.5,ae*0.19,0,7),ee.fill(),ee.fillStyle="#23232b",ee.fillRect(ae*0.3,ae*0.3,ae*0.58,ae*0.17),ee.fillRect(ae*0.3,ae*0.56,ae*0.4,ae*0.13),ee.fillStyle="rgba(35,35,43,0.55)",ee.fillRect(0,ae*0.88,ae,ae*0.12);for(let ge=0;ge<500;ge++)ee.fillStyle="rgba(80,76,66,0.16)",ee.fillRect(P()*ae,P()*ae,3,2)}),T=Math.max(2,Math.round((p==="low"?30:20)/i.total*K)),N=[],Q=Math.max(2,Math.round((p==="low"?18:12)/i.total*K)),Z=[],te=(ee,ae)=>ae<0&&(ee<K*0.06||ee>K*0.94);for(let ee=0;ee<K;ee+=T)for(let ae of[-1,1]){if(te(ee,ae))continue;let[ge,we]=le(ee,ae*15.15),Qe=_e(ee),Je=6.5;if(it(ge,we,16)<14.6)continue;if(it(ge+Math.cos(Qe)*Je,we+Math.sin(Qe)*Je,16)<14.35)continue;if(it(ge-Math.cos(Qe)*Je,we-Math.sin(Qe)*Je,16)<14.35)continue;N.push({idx:ee,side:ae,x:ge,y:we})}for(let ee=0;ee<K;ee+=Q)for(let ae of[-1,1]){if(te(ee,ae))continue;let[ge,we]=le(ee,ae*15.62);if(it(ge,we,16)<14.9)continue;Z.push({idx:ee,side:ae,x:ge,y:we})}let G=new Wt,re=new Bt(new Be(13,1.2,0.12),new me({map:g,roughness:0.62}),Math.max(1,N.length)),fe=k.hoardPalette;N.forEach((ee,ae)=>{let ge=Math.max(ze(ee.idx,15.15),yt(ee.idx)-0.55);G.position.set(ee.x,ge+0.6,ee.y),G.rotation.set(0,-_e(ee.idx),0),G.scale.set(1,1,1),G.updateMatrix(),re.setMatrixAt(ae,G.matrix),re.setColorAt(ae,new Le(fe[(ae+(ee.side>0?3:0))%fe.length]))}),re.count=N.length,re.castShadow=p!=="low",re.receiveShadow=!0,w.add(re);let Ae=new Bt(new Be(0.13,3.2,0.13),new me({color:"#4a4e58",roughness:0.5,metalness:0.55}),Math.max(1,Z.length));Z.forEach((ee,ae)=>{let ge=Math.max(ze(ee.idx,15.62),yt(ee.idx)-0.6);G.position.set(ee.x,ge+1.5,ee.y),G.rotation.set(0,-_e(ee.idx),0),G.scale.set(1,1,1),G.updateMatrix(),Ae.setMatrixAt(ae,G.matrix)}),Ae.count=Z.length,Ae.castShadow=p!=="low",w.add(Ae)}let ms=new vn({vertexColors:!0,transparent:!0,opacity:0.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),L=new ne(Kf(ue,i.lineOffset??[],i.lineZone??[],nt,0.2,!1),ms);L.renderOrder=2,w.add(L);let se=new vn({vertexColors:!0,transparent:!0,opacity:0.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),ce=new ne(Kf(ue,i.lineOffset??[],i.lineZone??[],nt,0.3,!0),se);ce.renderOrder=3,w.add(ce);let he=new me({color:"#3a3a44",roughness:0.6}),ie=new me({color:"#e8e4da",roughness:0.8}),Oe=[];for(let g=-70;g<=70;g+=2)Oe.push(le(g,-13.5));let $e=[...Oe,...[...Oe].reverse()],pt=new ne(zi($e,3.4,yt(0)+0.02,0,0.06),new me({map:Ne,roughness:0.95,color:"#b9b9c2"}));pt.receiveShadow=!0,w.add(pt);let at=ue[0],vt=_e(0),je=new Ft,ct=new me({color:"#ddd6c6",map:(()=>{let g=lt.clone();return g.repeat.set(10,1),g.needsUpdate=!0,g})(),roughness:0.88}),Nt=on((g,v)=>{g.fillStyle="#ddd6c6",g.fillRect(0,0,v,v);for(let T=0;T<4;T++)for(let N=0;N<10;N++){let H=6+N*25,Q=8+T*62;g.fillStyle="#f4f0e6",g.fillRect(H-2,Q-2,23,54),g.fillStyle=P()>0.88?"#e8c88a":["#5a7a96","#4c6a86","#67849e"][Math.floor(P()*3)],g.fillRect(H,Q,19,50),g.fillStyle="rgba(255,255,255,0.35)",g.fillRect(H,Q,19,9),g.fillStyle="rgba(30,44,58,0.55)",g.fillRect(H+8,Q,3,50),g.fillRect(H,Q+24,19,3)}g.fillStyle="rgba(90,82,68,0.6)";for(let T=0;T<=4;T++)g.fillRect(0,T*62+2,v,4)},6),Ot=88;while(Ot>44&&!tt(0,-9.9,Ot,0,0,9))Ot-=8;let Ct=84;while(Ct>40&&!tt(0,-31,Ct,-8,8,19))Ct-=8;let En=new ne(new Be(Ct*2,10.5,14),ct);En.position.set(0,5.25,-31),En.castShadow=!0,je.add(En),Nt.repeat.set(9,1);let zt=new me({map:Nt,roughness:0.28,metalness:0.35,emissive:new Le("#ffd98a"),emissiveIntensity:0.15,emissiveMap:Nt}),_t=new ne(new Be(Ct*2,4.6,0.25),zt);_t.position.set(0,7.9,-23.85),je.add(_t);let Xn=new ne(new Be(Ct*2+4,0.35,16),new me({color:"#454a55",roughness:0.6,metalness:0.25}));Xn.position.set(0,10.75,-31),Xn.castShadow=!0,je.add(Xn);let Gt=["#c8102e","#3671c6","#f47600","#27a79c","#e80020","#2293d1","#b6babd","#52e252","#64c4ff","#ff87bc"],un=Ct*2/10;for(let g=0;g<10;g++){let v=-Ct+(g+0.5)*un,T=new ne(new Be(un-3,4.9,0.3),new me({color:"#101216",roughness:0.85}));T.position.set(v,2.45,-23.85),je.add(T);let N=new ne(new Be(un-3,1.15,0.34),new me({color:Gt[g],roughness:0.5}));N.position.set(v,5.45,-23.85),je.add(N);let H=new ne(new Be(0.14,4.9,0.34),new me({color:"#3c4048",roughness:0.7}));H.position.set(v,2.45,-23.83),je.add(H);let Q=new ne(new Be(un-4.5,0.32,0.1),new me({color:"#3a2c14",emissive:new Le("#ffc46b"),emissiveIntensity:1.15}));Q.position.set(v,4.45,-23.66),je.add(Q);let Z=new ne(new Be(2.6,1.5,0.24),new me({color:"#23262e",roughness:0.8}));Z.position.set(v-un*0.22,0.78,-23.68),je.add(Z);let te=new ne(new Be(0.5,2.1,0.24),new me({color:"#0c0c0f",roughness:0.95}));te.position.set(v+un*0.3,1.08,-23.68),je.add(te);let G=new ne(new Be(0.55,6.1,0.55),new me({color:"#454a55",roughness:0.6,metalness:0.3}));G.position.set(v-un/2,3.05,-23.7),je.add(G);let re=new ne(new Be(un-3,0.04,0.28),ie);re.position.set(v,0.07,-16.4),je.add(re)}let kn=Math.min(19,Ct*0.55);while(kn>7&&!tt(0,-23.4,kn,0,0,19))kn-=3;let Cn=ds("F1 ANALYSIS · PIT LANE","#101014","#f2f0ea",kn*2,2.1);Cn.position.set(0,12.15,-23.4),je.add(Cn);let Wi=new ne(new Be(kn*2,2.1,0.16),new me({color:"#101014",roughness:0.6}));Wi.position.set(0,12.15,-23.52),je.add(Wi);for(let g of[-kn*0.7,kn*0.7]){let v=new ne(new Be(0.24,1.6,0.24),he);v.position.set(g,10.9,-23.5),je.add(v)}let jt=new ne(new Be(Ct*2+4,0.55,0.3),new me({color:"#59606c",roughness:0.55,metalness:0.3}));jt.position.set(0,11.15,-23.15),je.add(jt);for(let g=0;g<9;g++){let v=new ne(new Be(2.6+P()*2.4,1.1+P()*0.7,2+P()*1.6),new me({color:["#6a707c","#7c828e","#565c68"][g%3],roughness:0.6,metalness:0.35}));v.position.set(-Ct*0.85+g/8*Ct*1.7,11.45,-33+P()*6),v.castShadow=!0,je.add(v)}let Yn=new ne(new Be(Ct*2,0.09,0.09),new me({color:"#9aa0ac",roughness:0.4,metalness:0.65}));Yn.position.set(0,6.35,-23.45),je.add(Yn);let Mi=Ct;while(Mi>30&&!tt(0,-20.4,Mi,-3.4,3.4,16.4))Mi-=6;let Pn=on((g,v)=>{g.fillStyle="#8f8c84",g.fillRect(0,0,v,v);for(let T=0;T<9000;T++){let N=118+Math.floor(P()*44);g.fillStyle=`rgb(${N},${N-3},${N-10})`,g.fillRect(P()*v,P()*v,2,2)}g.fillStyle="rgba(52,50,46,0.65)",g.fillRect(0,0,v,3),g.fillRect(0,0,3,v);for(let T=0;T<16;T++)g.fillStyle="rgba(40,38,34,0.16)",g.beginPath(),g.ellipse(P()*v,P()*v,12+P()*30,5+P()*10,P()*3,0,7),g.fill()},10),ei=new ne(new Be(Mi*2,0.07,6.8),new me({map:Pn,roughness:0.95}));ei.position.set(0,0.035,-20.4),ei.receiveShadow=!0,je.add(ei);let qn=Ot;while(qn>30&&!tt(0,-13.5,qn,-3.4,3.4,9.8))qn-=6;for(let[g,v]of[[-16.75,"#e8e4da"],[-10.35,"#ffd12e"]]){let T=new ne(new Be(qn*2,0.045,0.24),new me({color:v,roughness:0.8}));T.position.set(0,0.06,g),je.add(T)}let Bs=ds("60","#f2f0ea","#16161d",1.5,1.5);if(Bs.position.set(-Ot*0.82,2.6,-10.6),Bs.rotation.y=-Math.PI/2,je.add(Bs),tt(0,-47,Ct,-5,5,20)){let g=new ne(new Be(Ct*2,0.06,11),new me({map:Pn,color:"#9a978e",roughness:0.97}));g.position.set(0,0.03,-47),g.receiveShadow=!0,je.add(g);for(let v=0;v<6;v++){let T=-Ct*0.78+v/5*Ct*1.56,N=new Ft,H=new ne(new Be(11.5,3.3,2.7),new me({color:Gt[v*2%10],roughness:0.45,metalness:0.15}));H.position.y=2.15,H.castShadow=!0,N.add(H);let Q=new ne(new Be(11.54,0.55,2.74),new me({color:"#f2f0ea",roughness:0.5}));Q.position.y=1.15,N.add(Q);let Z=new ne(new Be(2.4,2.5,2.5),new me({color:"#22242c",roughness:0.5}));Z.position.set(7.1,1.55,0),N.add(Z);for(let te of[-4.2,-2.8,5.6,7.6]){let G=new ne(new rn(0.52,0.52,0.3,14),new me({color:"#101013",roughness:0.95}));G.rotation.x=Math.PI/2,G.position.set(te,0.52,1.32),N.add(G)}N.position.set(T,0,-48.5),je.add(N)}}let cl=new ne(new Be(Ot*2,1.05,0.45),new me({color:"#cfccc2",roughness:0.85}));cl.position.set(0,0.52,-9.9),cl.castShadow=!0,je.add(cl);let ch=new ne(new Be(Ot*2,0.16,0.55),new me({color:"#c8102e",roughness:0.6}));ch.position.set(0,1.12,-9.9),je.add(ch);for(let g=0;g<=Math.floor(Ot/4);g++){let v=new ne(new Be(0.22,2.5,0.22),he);v.position.set(-Ot+g*8,2.2,-9.9),je.add(v)}let hh=new ne(new Be(Ot*2,1.7,0.05),new me({color:"#9aa0ac",roughness:0.5,metalness:0.6,transparent:!0,opacity:0.32,side:Un}));hh.position.set(0,2.5,-9.9),je.add(hh),je.position.set(at[0],yt(0),at[1]),je.rotation.y=-vt,w.add(je);let An=new Ft,gs=new me({color:"#3a3a44",roughness:0.6}),wr=new me({color:"#22242c",roughness:0.45,metalness:0.55});for(let g of[-15.4,15.4]){for(let T of[-0.55,0.55]){let N=new ne(new Be(0.32,8.6,0.32),wr);N.position.set(T,4.3,g),N.castShadow=!0,An.add(N)}for(let T=0;T<5;T++){let N=new ne(new Be(1.35,0.14,0.14),wr);N.position.set(0,1+T*1.7,g),N.rotation.z=T%2?0.7:-0.7,An.add(N)}let v=new ne(new Be(1.8,0.7,1.4),new me({color:"#8f8c82",roughness:0.9}));v.position.set(0,0.35,g),An.add(v)}for(let[g,v]of[[8.35,0],[7.35,0]]){let T=new ne(new Be(0.3,0.3,31.6),wr);T.position.set(0,g,v),T.castShadow=!0,An.add(T)}for(let g=0;g<=12;g++){let v=new ne(new Be(0.13,1.25,0.13),wr);v.position.set(0,7.85,-14.4+g*2.4),v.rotation.x=g%2?0.62:-0.62,An.add(v)}let Po=document.createElement("canvas");Po.width=1024,Po.height=96;{let g=Po.getContext("2d");g.fillStyle="#101014",g.fillRect(0,0,1024,96),g.fillStyle="#e10600",g.fillRect(0,72,1024,24),g.fillStyle="#f2f0ea",g.font="bold 52px sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText("F1 ANALYSIS",512,38)}let hl=new Bi(Po);hl.colorSpace=Hn,hl.anisotropy=8;let uh=new ne(new Be(0.18,1.5,16),new me({color:"#101014",roughness:0.55}));uh.position.set(0.32,7.85,0),An.add(uh);let dh=new me({map:hl,roughness:0.55}),ul=new ne(new pn(16,1.5),dh);ul.rotation.y=-Math.PI/2,ul.position.set(0.225,7.85,0),An.add(ul);let dl=new ne(new pn(16,1.5),dh);dl.rotation.y=Math.PI/2,dl.position.set(0.41500000000000004,7.85,0),An.add(dl);let fh=new ne(new Be(0.34,0.85,3.4),new me({color:"#0c0c10",roughness:0.6}));fh.position.set(-0.45,6.55,0),An.add(fh);for(let g=0;g<5;g++){let v=new ne(new rn(0.21,0.21,0.1,18),new me({color:"#2a0505",emissive:new Le("#ff1a1a"),emissiveIntensity:0.12}));v.rotation.z=Math.PI/2,v.position.set(-0.66,6.55,-1.28+g*0.64),An.add(v)}{let g=document.createElement("canvas");g.width=128,g.height=512;let v=g.getContext("2d");v.fillStyle="#101014",v.fillRect(0,0,128,512),v.fillStyle="#e10600",v.fillRect(0,0,128,64),v.fillRect(0,448,128,64),v.fillStyle="#f2f0ea",v.font="bold 44px sans-serif",v.textAlign="center",v.save(),v.translate(64,256),v.rotate(-Math.PI/2),v.fillText("F1 ANALYSIS",0,15),v.restore();let T=new Bi(g);T.colorSpace=Hn,T.anisotropy=8;let N=new me({map:T,roughness:0.6,side:Un});for(let re of[-15.4,15.4]){let fe=new ne(new pn(1.15,4.6),N);fe.rotation.y=-Math.PI/2,fe.position.set(-0.78,4.35,re),An.add(fe)}let H=document.createElement("canvas");H.width=256,H.height=128;let Q=H.getContext("2d");for(let re=0;re<6;re++)for(let fe=0;fe<12;fe++)Q.fillStyle=(re+fe)%2?"#101014":"#f2f0ea",Q.fillRect(fe*22,re*22,22,22);let Z=new Bi(H);Z.colorSpace=Hn;let te=new ne(new pn(3.2,1.6),new me({map:Z,roughness:0.65,side:Un}));te.rotation.y=-Math.PI/2,te.position.set(-0.1,9.45,0),An.add(te);let G=new ne(new Be(0.09,1.9,0.09),wr);G.position.set(-0.1,9.1,-1.65),An.add(G)}for(let g=0;g<10;g++)for(let v=0;v<2;v++){let T=new ne(new Be(0.75,0.06,1.5),new me({color:(g+v)%2?"#101014":"#f2f0ea",roughness:0.8}));T.position.set(-0.38+v*0.76,0.06,-6.75+g*1.5),An.add(T)}An.position.set(at[0],yt(0),at[1]),An.rotation.y=-vt,w.add(An);let tp=new me({color:"#f2f0ea",roughness:0.8});for(let g=0;g<20;g++){let v=Math.floor(g/2),T=g%2===0?-3.2:3.2,N=18+v*16,H=Math.round((1-N/i.total)*K)%K,[Q,Z]=le(H,T),te=new Ft;for(let[G,re,fe,Ae]of[[6.4,0.22,0,-1.35],[6.4,0.22,0,1.35],[0.22,2.9,-3.1,0],[0.22,2.9,3.1,0]]){let ee=new ne(new Be(G,0.045,re),tp);ee.position.set(fe,0,Ae),te.add(ee)}te.position.set(Q,yt(H)+0.065,Z),te.rotation.y=-_e(H),w.add(te)}let ph=on((g,v)=>{let T=["#3671c6","#c8102e","#3671c6","#f2f0ea"],N=["#e8e4da","#c8102e","#3671c6","#ffd12e","#f47600","#27a79c","#ff87bc","#64c4ff","#2fbf71"],H=v/14;for(let Q=0;Q<14;Q++){let Z=Q*H;g.fillStyle=T[Q%T.length],g.fillRect(0,Z,v,H),g.fillStyle="rgba(0,0,0,0.18)",g.fillRect(0,Z+H-4,v,4);for(let te=6;te<v;te+=13){if(te%128>112)continue;if(P()>0.9)continue;g.fillStyle=N[Math.floor(P()*N.length)],g.beginPath(),g.ellipse(te,Z+H*0.72,4.6,H*0.34,0,Math.PI,0),g.fill(),g.fillRect(te-4.2,Z+H*0.62,8.4,H*0.36),g.fillStyle=["#e8b98a","#c98d5f","#8a5a3b","#f0c8a0"][Math.floor(P()*4)],g.beginPath(),g.arc(te,Z+H*0.34,3.4,0,7),g.fill(),g.fillStyle=["#2a2118","#4a3421","#111111","#6b5636"][Math.floor(P()*4)],g.beginPath(),g.arc(te,Z+H*0.3,3.4,Math.PI,0),g.fill(),g.fillStyle=N[Math.floor(P()*N.length)],g.fillRect(te-3.8,Z+H*0.3-4,7.6,3)}}for(let Q=112;Q<v;Q+=128){g.fillStyle="#d8d2c4",g.fillRect(Q,0,16,v),g.fillStyle="rgba(0,0,0,0.25)";for(let Z=0;Z<v;Z+=18)g.fillRect(Q,Z,16,3)}},3,512);ph.repeat.set(7,1);let np=on((g,v)=>{g.fillStyle="#d9d5ca",g.fillRect(0,0,v,v);for(let T=0;T<v;T+=16){let N=g.createLinearGradient(T,0,T+16,0);N.addColorStop(0,"rgba(70,72,76,0.42)"),N.addColorStop(0.4,"rgba(255,255,255,0.34)"),N.addColorStop(1,"rgba(70,72,76,0.30)"),g.fillStyle=N,g.fillRect(T,0,16,v)}g.fillStyle="rgba(80,78,70,0.5)";for(let T=0;T<=v;T+=64)g.fillRect(0,T,v,3);for(let T=0;T<5000;T++)g.fillStyle="rgba(100,92,76,0.16)",g.fillRect(P()*v,P()*v,2.4,1.6)},6),Tr=[],Io=(g,v,T)=>{for(let N of[T,T*0.8,T*0.62])for(let H of[30,35,40,46])for(let Q of[0,0.01,-0.01,0.025,-0.025]){let Z=Math.floor(g+Q*K),te=v*H;if(!tt(Z,te,N/2,-6.5,7,19))continue;let G=new Ft,re=new me({color:"#d5cfbf",map:(()=>{let ve=Pn.clone();return ve.repeat.set(7,1),ve.needsUpdate=!0,ve})(),roughness:0.9}),fe=new me({map:ph,roughness:0.95});for(let ve=0;ve<5;ve++){let Et=new ne(new Be(N,1.5,2.7),[re,re,fe,re,re,fe]);Et.position.set(0,0.95+ve*1.35,-4.5+ve*2.5),Et.castShadow=!0,G.add(Et)}let Ae=new ne(new Be(N,7.8,0.35),re);Ae.position.set(0,3.9,6.6),G.add(Ae);let ee=new ne(new Be(N,1.4,0.3),new me({color:"#c8102e",roughness:0.6}));ee.position.set(0,0.7,-6.1),G.add(ee);let ae=ds("F1 ANALYSIS","#101014","#f2f0ea",Math.min(N*0.62,30),1.15);ae.rotation.y=Math.PI,ae.position.set(0,0.72,-6.28),G.add(ae);for(let ve of[-N/2,N/2]){let Et=new ne(new Be(0.35,7.6,13),re);Et.position.set(ve,3.8,0.4),G.add(Et);let xt=new ne(new Be(2.6,8.6,3.2),new me({color:"#6a6e78",roughness:0.85}));xt.position.set(ve*0.94,4.3,4.6),xt.castShadow=!0,G.add(xt);let bt=new ne(new Be(0.7,6.8,0.18),new me({color:"#22303f",roughness:0.3,metalness:0.3,emissive:new Le("#ffd98a"),emissiveIntensity:0.22}));bt.position.set(ve*0.94,4.4,2.95),G.add(bt)}let ge=new ne(new Be(N+3,0.28,13.5),new me({map:np,roughness:0.5,metalness:0.35}));ge.position.set(0,9.4,0.4),ge.rotation.x=0.045,ge.castShadow=!0,G.add(ge);let we=new ne(new Be(N+3,0.55,0.25),new me({color:"#16161d",roughness:0.6}));we.position.set(0,9.15,-6.3),G.add(we);let Qe=ds("GRANDSTAND","#e10600","#ffffff",Math.min(N*0.5,24),0.95);Qe.rotation.y=Math.PI,Qe.position.set(0,8.35,-6.32),G.add(Qe);for(let ve of[-N/2+2,-N/4,0,N/4,N/2-2]){let Et=new ne(new Be(0.38,9.4,0.38),gs);Et.position.set(ve,4.7,6.2),G.add(Et);let xt=new ne(new Be(0.16,0.16,12.4),gs);xt.position.set(ve,8.55,0.2),xt.rotation.x=-0.1,G.add(xt)}let Je=["#e10600","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea"];for(let ve=0;ve<6;ve++){let Et=-N/2+3+ve/5*(N-6),xt=new ne(new rn(0.045,0.045,2.6,6),gs);xt.position.set(Et,10.7,5.6),G.add(xt);let bt=new ne(new pn(1.7,1),new me({color:Je[ve],roughness:0.8,side:Un}));bt.position.set(Et+0.87,11.45,5.6),bt.rotation.y=0.35,G.add(bt)}let[wt,oe]=le(Z,te);G.position.set(wt,ze(Z,30),oe),G.rotation.y=-_e(Z)+(te>0?0:Math.PI),mh.add(G),Tr.push([wt,oe,N/2+9]);return}},mh=new Ft;w.add(mh),Io(0,1,56),Io(Math.floor(K*0.3),1,42),Io(Math.floor(K*0.55),-1,42),Io(Math.floor(K*0.8),1,42);let Lo=Nt.clone();Lo.repeat.set(3,1),Lo.needsUpdate=!0;let gh=new me({map:Lo,roughness:0.28,metalness:0.35,emissive:new Le("#ffd98a"),emissiveMap:Lo,emissiveIntensity:0.15});{let g=new me({color:"#454a55",roughness:0.6,metalness:0.25}),v=new me({color:"#6a707c",roughness:0.6,metalness:0.35}),T=new me({color:"#22242c",roughness:0.55}),N=[[0.13,-1,"RACE CONTROL"],[0.38,1,"MEDIA CENTRE"],[0.63,-1,"HOSPITALITY"],[0.88,1,"PADDOCK CLUB"]];for(let[H,Q,Z]of N){let te=Math.floor(H*K)%K,G=!1;for(let re of[Q,-Q]){if(G)break;if(re<0&&(te<K*0.1||te>K*0.9))continue;for(let fe of[36,42,48,55]){let Ae=re*fe,[ee,ae]=le(te,Ae);if(!tt(te,Ae,12.5,-6,6,20))continue;if(!Tr.every(([oe,ve,Et])=>Math.hypot(oe-ee,ve-ae)>Et+14))continue;let ge=new Ft,we=new ne(new Be(24,7.5,11),[ct,ct,g,ct,ct,gh]);we.position.y=3.75,we.castShadow=!0,we.receiveShadow=!0,ge.add(we);let Qe=new ne(new Be(25,0.35,12),g);Qe.position.y=7.68,Qe.castShadow=!0,ge.add(Qe);for(let oe of[-7,0.5,7.5]){let ve=new ne(new Be(3.2,1.1,2.4),v);ve.position.set(oe,8.4,1.5-Math.abs(oe)*0.12),ve.castShadow=!0,ge.add(ve)}let Je=new ne(new Be(9,0.25,2.4),T);Je.position.set(0,2.7,-6.6),Je.castShadow=!0,ge.add(Je);let wt=ds(Z,"#101014","#f2f0ea",11,1.15);wt.rotation.y=Math.PI,wt.position.set(0,6.45,-5.62),ge.add(wt),ge.position.set(ee,ze(te,fe),ae),ge.rotation.y=-_e(te)+(Ae>0?0:Math.PI),w.add(ge),G=!0;break}}}}let Ar=p==="low"?0.45:p==="medium"?0.75:1,dt=new Wt,Sn={ferrisWheel:null,ferrisR:0,ferrisHubY:0,cabins:[],boats:null,waterTex:null},Fo=null,Rr=(g,v,T)=>Tr.every(([N,H,Q])=>Math.hypot(N-g,H-v)>Q+T),Cr=(g,v)=>v<0&&(g<K*0.1||g>K*0.9),Do=(g,v,T,N,H)=>{let Q=new B(...g),Z=new B(...v),te=Z.clone().sub(Q),G=new ne(Ao,N);return G.scale.set(T*2,te.length(),T*2),G.position.copy(Q).add(Z).multiplyScalar(0.5),G.quaternion.setFromUnitVectors(new B(0,1,0),te.normalize()),G.castShadow=p!=="low",H.add(G),G},No=(g,v,T)=>{for(let N of g){let H=Math.floor(N*K)%K;for(let Q of[1,-1]){if(Cr(H,Q))continue;for(let Z of v){let[te,G]=le(H,Q*Z);if(it(te,G,T+21)<T+20)continue;if(j(te,G,T)||ye(te,G,T))continue;if(!Rr(te,G,T))continue;return{idx:H,x:te,y:G,side:Q,offAbs:Z}}}}return null},Vi=(g,v,T,N)=>Math.max(ze(g,v),rt(T,N,v))-0.15;if(k.water&&J){let g=J,v=on((G,re)=>{G.fillStyle="#cfe2e8",G.fillRect(0,0,re,re);for(let fe=0;fe<240;fe++){G.strokeStyle=fe%3?"rgba(255,255,255,0.35)":"rgba(90,140,160,0.4)",G.lineWidth=2;let Ae=P()*re,ee=P()*re,ae=14+P()*42;G.beginPath(),G.moveTo(Ae,ee),G.quadraticCurveTo(Ae+ae/2,ee-3-P()*4,Ae+ae,ee),G.stroke()}},1,256);v.repeat.set(Math.max(4,g.hw/16),Math.max(3,g.hd/16)),Sn.waterTex=v,Fo=new me({map:v,color:k.water.color,roughness:0.16,metalness:0.08,transparent:!0,opacity:0.94,emissive:new Le(k.water.color),emissiveIntensity:0.06});let T=new ne(new pn(g.hw*2,g.hd*2),Fo);T.rotation.set(-Math.PI/2,0,0);let N=new Ft;N.add(T),N.position.set(g.cxr,0.1,g.cyr),N.rotation.y=-g.ang,T.receiveShadow=!0,w.add(N);let H=new me({color:"#9a968c",roughness:0.95}),Q=new ne(new Be(g.hw*2,1.1,5),H);Q.position.set(0,0.35,g.hd-2.5),Q.receiveShadow=!0,N.add(Q);let Z=new ne(new Be(g.hw*2,0.24,0.7),new me({color:"#e8e4da",roughness:0.8}));Z.position.set(0,0.95,g.hd-0.4),N.add(Z);let te=Math.round(k.water.boats*Ar);if(te>0){let G=new Ft,re=new Bt(Vn,new me({color:"#ffffff",roughness:0.55}),te),fe=new Bt(Vn,new me({color:"#f2f0ea",roughness:0.6}),te),Ae=new Bt(Ao,new me({color:"#6a707c",roughness:0.5,metalness:0.4}),te),ee=new pn(1,1);ee.translate(0.5,0.5,0);let ae=new Bt(ee,new me({color:"#f6f2e8",roughness:0.85,side:Un}),te),ge=["#f2f0ea","#2a5a8c","#c0392f","#e8e4da","#1d4e79","#d8d5cc","#27a79c"],we=Math.cos(g.ang),Qe=Math.sin(g.ang);for(let Je=0;Je<te;Je++){let wt=Je<te*0.7,oe=(P()*2-1)*g.hw*0.92,ve=wt?g.hd-9-P()*16:(P()*2-1)*g.hd*0.72,Et=g.cxr+oe*we-ve*Qe,xt=g.cyr+oe*Qe+ve*we,bt=6.5+P()*8,Qt=wt?-g.ang+(P()-0.5)*0.25:P()*Math.PI*2;dt.position.set(Et,0.55,xt),dt.rotation.set(0,Qt,0),dt.scale.set(bt,1.15,2.4+P()*0.9),dt.updateMatrix(),re.setMatrixAt(Je,dt.matrix),re.setColorAt(Je,new Le(ge[Je%ge.length])),dt.position.y=1.45,dt.scale.set(bt*0.42,0.95,1.9),dt.updateMatrix(),fe.setMatrixAt(Je,dt.matrix);let $t=6+P()*5;dt.position.y=1+$t/2,dt.scale.set(0.16,$t,0.16),dt.updateMatrix(),Ae.setMatrixAt(Je,dt.matrix),dt.position.y=1.2,dt.scale.set(bt*0.34,$t*0.82,1),dt.updateMatrix(),ae.setMatrixAt(Je,dt.matrix)}G.add(re,fe,Ae,ae),w.add(G),Sn.boats=G}}if(k.nearBuildings){let g=k.nearBuildings,v=g.stepM/Ar,T=Math.max(2,Math.round(v/i.total*K)),N=[];for(let H=0;H<K;H+=T)for(let Q of[-1,1]){if(Cr(H,Q)||P()>0.82)continue;let Z=15+P()*15,te=13+P()*12,G=(g.h[0]+P()*(g.h[1]-g.h[0]))*0.62;for(let re of[42,50,60,72]){let fe=Q*re,[Ae,ee]=le(H,fe);if(!tt(H,fe,Z/2,-te/2,te/2,20))continue;if(j(Ae,ee,Math.max(Z,te)/2)||ye(Ae,ee,Math.max(Z,te)/2))continue;if(!Rr(Ae,ee,Math.max(Z,te)/2))continue;N.push({x:Ae,y:ee,base:Vi(H,re,Ae,ee),rotY:-_e(H)+(P()-0.5)*0.12,w:Z,h:G,d:te});break}}if(N.length>0){let H=new Bt(Vn,ut,N.length),Q=new Bt(Vn,new me({color:"#7a766c",roughness:0.9}),N.length);N.forEach((Z,te)=>{dt.position.set(Z.x,Z.base+Z.h/2,Z.y),dt.rotation.set(0,Z.rotY,0),dt.scale.set(Z.w,Z.h,Z.d),dt.updateMatrix(),H.setMatrixAt(te,dt.matrix),H.setColorAt(te,new Le(g.palette[te%g.palette.length])),dt.position.y=Z.base+Z.h+0.5,dt.scale.set(Z.w*0.82,1,Z.d*0.82),dt.updateMatrix(),Q.setMatrixAt(te,dt.matrix)}),H.castShadow=p!=="low",H.receiveShadow=!0,w.add(H,Q)}}if(k.landmark==="ferris"){let g=No([0.2,0.42,0.64,0.84,0.08],[72,88,104,62],34)??No([0.3,0.55,0.78],[58,70],26);if(g){let v=g.offAbs>=70?25:19,T=v+4.5,N=new Ft,H=new me({color:"#d8dde4",roughness:0.4,metalness:0.55}),Q=new me({color:"#c8102e",roughness:0.5});for(let ge of[-3.2,3.2])Do([-v*0.58,0,ge],[0,T,0],0.42,H,N),Do([v*0.58,0,ge],[0,T,0],0.42,H,N),Do([-v*0.4,T*0.42,ge],[v*0.4,T*0.42,ge],0.18,H,N);let Z=new ne(new Be(v*1.5,0.7,11),new me({color:"#8f8c82",roughness:0.95}));Z.position.y=0.35,Z.receiveShadow=!0,N.add(Z);let te=new ne(new Be(5,3,4),Q);te.position.set(v*0.62,1.5,5.5),te.castShadow=p!=="low",N.add(te);let G=new Ft;G.position.y=T;let re=new ne(new ai(v,0.34,8,48),H);re.castShadow=p!=="low",G.add(re);let fe=new ne(new ai(v*0.7,0.2,8,40),H);G.add(fe);for(let ge=0;ge<12;ge++){let we=ge/12*Math.PI*2;Do([0,0,0],[Math.cos(we)*v,Math.sin(we)*v,0],0.13,H,G)}let Ae=new ne(new rn(1.5,1.5,7.6,14),Q);Ae.rotation.x=Math.PI/2,G.add(Ae),N.add(G);let ee=["#c8102e","#3671c6","#ffd12e","#27a79c","#f47600","#f2f0ea","#ff87bc","#64c4ff"],ae=p==="low"?10:16;for(let ge=0;ge<ae;ge++){let we=new ne(new Be(3.1,2.7,3.1),new me({color:ee[ge%ee.length],roughness:0.5,emissive:new Le("#ffd98a"),emissiveIntensity:0.12}));we.castShadow=p!=="low",N.add(we),Sn.cabins.push({m:we,ph:ge/ae*Math.PI*2})}N.position.set(g.x,Vi(g.idx,g.offAbs,g.x,g.y),g.y),N.rotation.y=g.side>0?-_e(g.idx):Math.PI-_e(g.idx),w.add(N),Sn.ferrisWheel=G,Sn.ferrisR=v,Sn.ferrisHubY=T}}else if(k.landmark==="hangars"){if(W){let H=W,Q=on((G,re)=>{G.fillStyle="#3c3c44",G.fillRect(0,0,re,re);for(let fe=0;fe<5000;fe++){let Ae=48+Math.floor(P()*36);G.fillStyle=`rgb(${Ae},${Ae},${Ae+5})`,G.fillRect(P()*re,P()*re,2,2)}G.fillStyle="#e8e4da",G.fillRect(0,6,re,5),G.fillRect(0,re-11,re,5);for(let fe=8;fe<re;fe+=42)G.fillRect(fe,re/2-3,24,6);for(let fe=0;fe<6;fe++)G.fillRect(10,18+fe*36,34,14)},1,256);Q.repeat.set(Math.max(3,H.hw/60),1);let Z=new ne(new pn(H.hw*2,H.hd*2),new me({map:Q,roughness:0.95}));Z.rotation.set(-Math.PI/2,0,0);let te=new Ft;te.add(Z),te.position.set(H.cxr,0.06,H.cyr),te.rotation.y=-H.ang,Z.receiveShadow=!0,w.add(te)}let g=new me({color:"#7c828c",roughness:0.75,metalness:0.25}),v=new me({color:"#5d646e",roughness:0.65,metalness:0.35}),T=new me({color:"#3a4048",roughness:0.7,metalness:0.3}),N=0;for(let H of[0.16,0.38,0.6,0.82]){if(N>=3)break;let Q=No([H],[118,145,175,98],30);if(!Q)continue;let Z=new Ft,te=new ne(new Be(36,7,27),g);te.position.y=3.5,te.castShadow=p!=="low",te.receiveShadow=!0,Z.add(te);let G=new ne(new rn(13.5,13.5,36,16),v);G.rotation.z=Math.PI/2,G.scale.set(1,1,0.52),G.position.y=6.4,G.castShadow=p!=="low",Z.add(G);let re=new ne(new Be(26,6.4,0.4),T);re.position.set(0,3.2,-13.6),Z.add(re);for(let fe=-2;fe<=2;fe++){let Ae=new ne(new Be(0.35,6.4,0.5),g);Ae.position.set(fe*5.2,3.2,-13.65),Z.add(Ae)}if(Z.position.set(Q.x,Vi(Q.idx,Q.offAbs,Q.x,Q.y),Q.y),Z.rotation.y=-_e(Q.idx)+(Q.side>0?0:Math.PI),w.add(Z),N++,N===1){let fe=new Ft,Ae=new ne(new Be(4.2,17,4.2),g);Ae.position.y=8.5,Ae.castShadow=p!=="low",fe.add(Ae);let ee=new ne(new Be(7.5,3.2,7.5),new me({color:"#22303f",roughness:0.25,metalness:0.35,emissive:new Le("#ffd98a"),emissiveIntensity:0.3}));ee.position.y=18.6,fe.add(ee);let ae=new ne(new Be(8.4,0.5,8.4),v);if(ae.position.y=20.4,fe.add(ae),fe.position.set(Q.x+30,Vi(Q.idx,Q.offAbs,Q.x,Q.y),Q.y+14),it(fe.position.x,fe.position.z,42)>=41&&!j(fe.position.x,fe.position.z,8))w.add(fe)}}}else if(k.landmark==="banking"){let g=No([0.24,0.5,0.74,0.05],[125,150,175,110],66);if(g){let v=new Ft,T=new me({color:"#8a877e",roughness:0.95}),N=new me({color:"#6e6b62",roughness:0.95}),H=p==="low"?16:26,Q=58,Z=new Bt(Vn,T,H),te=new Bt(Vn,new me({color:"#c8102e",roughness:0.7}),H);for(let G=0;G<H;G++){let re=-1.05+G/(H-1)*2.1,fe=Math.sin(re)*58,Ae=(Math.cos(re)-1)*58,ee=5.5+Math.cos(re*0.8)*1.6;if(dt.position.set(fe,ee,Ae),dt.rotation.order="YXZ",dt.rotation.set(0,-re,0.52),dt.scale.set(121.80000000000001/H+0.6,0.85,13.5),dt.updateMatrix(),Z.setMatrixAt(G,dt.matrix),dt.position.set(fe-Math.cos(re)*5.4,ee+3.1,Ae+Math.sin(re)*5.4),dt.scale.set(121.80000000000001/H+0.6,0.7,0.8),dt.updateMatrix(),te.setMatrixAt(G,dt.matrix),G%4===0){let ae=new ne(new Be(1.6,ee,1.6),N);ae.position.set(fe,ee/2-0.4,Ae),v.add(ae)}}dt.rotation.order="XYZ",Z.castShadow=p!=="low",Z.receiveShadow=!0,v.add(Z,te),v.position.set(g.x,Vi(g.idx,g.offAbs,g.x,g.y),g.y),v.rotation.y=-_e(g.idx)+(g.side>0?0:Math.PI),w.add(v)}}else if(k.landmark==="dunes"){let g=Math.round(95*Ar),v=new Bt(new ls(1,12,8),new me({color:"#ffffff",roughness:1}),g),T=0;for(let N=0;N<g*9&&T<g;N++){let H=Math.floor(P()*K),Q=P()>0.5?1:-1;if(Cr(H,Q))continue;let Z=34+P()*85,[te,G]=le(H,Q*Z),re=7+P()*11,fe=5+P()*8;if(it(te,G,40)<16.5+Math.max(re,fe)*0.8)continue;if(j(te,G,2)||!Rr(te,G,re))continue;let Ae=1.6+P()*3.2;dt.position.set(te,Vi(H,Z,te,G)-Ae*0.32,G),dt.rotation.set(0,P()*Math.PI,0),dt.scale.set(re,Ae,fe),dt.updateMatrix(),v.setMatrixAt(T,dt.matrix),v.setColorAt(T,new Le(["#d8c69a","#cdb586","#e2d0a4","#c4ae7c"][T%4])),T++}v.count=T,v.receiveShadow=!0,w.add(v)}if(k.palms>0){let g=Math.round(k.palms*Ar),v=on((Z,te)=>{Z.clearRect(0,0,te,te),Z.strokeStyle="#3c7038",Z.lineWidth=5,Z.beginPath(),Z.moveTo(4,te/2),Z.lineTo(te-4,te/2),Z.stroke(),Z.lineWidth=3;for(let G=14;G<te-6;G+=11){let re=34*(1-G/(te*1.5));Z.strokeStyle=G%22?"#478544":"#356b34",Z.beginPath(),Z.moveTo(G,te/2),Z.lineTo(G+16,te/2-re),Z.stroke(),Z.beginPath(),Z.moveTo(G,te/2),Z.lineTo(G+16,te/2+re),Z.stroke()}});v.repeat.set(1,1);let T=new pn(4.4,1.5);T.translate(2.2,0,0);let N=new Bt(new rn(0.16,0.3,1,7),new me({color:"#8a7256",roughness:1}),g),H=new Bt(T,new me({map:v,alphaTest:0.35,side:Un,roughness:1}),g*7),Q=0;for(let Z=0;Z<g*12&&Q<g;Z++){let te=Math.floor(P()*K),G=P()>0.5?1:-1;if(Cr(te,G))continue;let re=23+P()*58,[fe,Ae]=le(te,G*re);if(it(fe,Ae,21)<20.5||j(fe,Ae,1)||!Rr(fe,Ae,3))continue;let ee=6.5+P()*4.5,ae=0.06+P()*0.14,ge=P()*Math.PI*2,we=Vi(te,re,fe,Ae);dt.position.set(fe,we+ee/2,Ae),dt.rotation.order="YXZ",dt.rotation.set(0,ge,ae),dt.scale.set(1,ee,1),dt.updateMatrix(),N.setMatrixAt(Q,dt.matrix);let Qe=fe-Math.sin(ae)*(ee/2)*Math.cos(ge)*2*0.5,Je=Ae+Math.sin(ae)*(ee/2)*Math.sin(ge)*2*0.5,wt=we+Math.cos(ae)*ee;for(let oe=0;oe<7;oe++){dt.position.set(Qe,wt,Je),dt.rotation.set(0,ge+oe/7*Math.PI*2+P()*0.3,-0.38-P()*0.3);let ve=0.85+P()*0.45;dt.scale.set(ve,ve,ve),dt.updateMatrix(),H.setMatrixAt(Q*7+oe,dt.matrix)}Q++}dt.rotation.order="XYZ",N.count=Q,H.count=Q*7,N.castShadow=p==="high",w.add(N,H)}if(k.cactus){let g=Math.round(70*Ar),v=new me({color:"#ffffff",roughness:0.9}),T=new Bt(new xr(0.42,1,3,8),v,g),N=new Bt(new xr(0.26,1,3,8),v,g*2),H=0;for(let Q=0;Q<g*12&&H<g;Q++){let Z=Math.floor(P()*K),te=P()>0.5?1:-1;if(Cr(Z,te))continue;let G=24+P()*72,[re,fe]=le(Z,te*G);if(it(re,fe,21)<20.5||j(re,fe,1)||!Rr(re,fe,3))continue;let Ae=2.2+P()*2.6,ee=P()*Math.PI*2,ae=Vi(Z,G,re,fe),ge=new Le(["#3e7038","#478544","#356b34","#528c44"][H%4]);dt.position.set(re,ae+Ae/2,fe),dt.rotation.set(0,ee,0),dt.scale.set(1,Ae/1.84,1),dt.updateMatrix(),T.setMatrixAt(H,dt.matrix),T.setColorAt(H,ge);for(let we=0;we<2;we++){let Qe=we===0?1:-1,Je=re+Math.cos(ee)*Qe*0.72,wt=fe-Math.sin(ee)*Qe*0.72;dt.position.set(Je,ae+Ae*(0.52+we*0.16),wt),dt.scale.set(1,Ae*0.42/1.52,1),dt.updateMatrix(),N.setMatrixAt(H*2+we,dt.matrix),N.setColorAt(H*2+we,ge)}H++}T.count=H,N.count=H*2,T.castShadow=p==="high",w.add(T,N)}let Oo=Math.round((p==="low"?170:p==="medium"?300:430)*k.treeDensity*(m?0.55:1)),ip=on((g,v)=>{g.fillStyle="#6b4a2e",g.fillRect(0,0,v,v);for(let T=0;T<260;T++){let N=P()*v;g.strokeStyle=["rgba(40,26,14,0.65)","rgba(140,102,64,0.55)","rgba(90,62,36,0.6)"][T%3],g.lineWidth=1.5+P()*3,g.beginPath(),g.moveTo(N,0),g.bezierCurveTo(N+(P()-0.5)*22,v*0.33,N+(P()-0.5)*22,v*0.66,N+(P()-0.5)*14,v),g.stroke()}},2,256),yh=on((g,v)=>{g.fillStyle="#ffffff",g.fillRect(0,0,v,v);for(let T=0;T<22000;T++)g.fillStyle=["rgba(18,55,22,0.55)","rgba(45,105,42,0.5)","rgba(95,155,70,0.42)","rgba(150,190,105,0.32)"][T%4],g.beginPath(),g.ellipse(P()*v,P()*v,2.6,1.5,P()*3,0,7),g.fill()},3,512),fl=new Eo(2.15,1);{let g=fl.attributes.position,v=new B;for(let T=0;T<g.count;T++){v.fromBufferAttribute(g,T);let N=1+(Math.sin(v.x*4.1+v.y*3.3)+Math.cos(v.z*4.7))*0.09;v.multiplyScalar(N),g.setXYZ(T,v.x,v.y,v.z)}fl.computeVertexNormals()}let Uo=new Bt(new rn(0.16,0.34,3.2,7),new me({color:"#ffffff",map:ip,roughness:1}),Oo),Pr=new Bt(fl,new me({color:"#ffffff",map:yh,roughness:1,flatShading:!0}),Oo),Ir=new Bt(new Eo(1.45,1),new me({color:"#ffffff",map:yh,roughness:1,flatShading:!0}),Oo),mt=new Wt,ci=0,_h=k.canopy;for(let g=0;g<Oo;g++){let v=0,T=0,N=0,H=!1;for(let ee=0;ee<14&&!H;ee++){N=Math.floor(P()*K);let ae=(P()>0.5?1:-1)*(k.treeOff[0]+8+P()*Math.max(10,k.treeOff[1]-k.treeOff[0]));[v,T]=le(N,ae),H=it(v,T,24)>=23&&!j(v,T,2)&&!ye(v,T,2)}if(!H)continue;let Q=(0.75+P()*0.8)*k.treeH,Z=ze(N,40),te=P()>k.pineShare,G=P()*Math.PI;mt.position.set(v,Z+1.5*Q,T),mt.scale.set(Q,Q,Q),mt.rotation.set(0,G,0),mt.updateMatrix(),Uo.setMatrixAt(ci,mt.matrix),Uo.setColorAt(ci,new Le(["#7a4a28","#8a5a30","#6b3f22"][ci%3]));let re=new Le(_h[Math.floor(P()*_h.length)]),fe=te?1.3:1;mt.position.set(v,Z+4.6*Q,T),mt.scale.set(Q*fe,Q*(te?0.82:1),Q*fe),mt.updateMatrix(),Pr.setMatrixAt(ci,mt.matrix),Pr.setColorAt(ci,re);let Ae=Z+(te?6.9:7.7)*Q;mt.position.set(v,Ae,T),mt.scale.set(Q*fe*0.92,Q*(te?0.8:1),Q*fe*0.92),mt.updateMatrix(),Ir.setMatrixAt(ci,mt.matrix),Ir.setColorAt(ci,re.clone().multiplyScalar(1.16)),ci++}Uo.count=ci,Pr.count=ci,Ir.count=ci,Pr.castShadow=p!=="low",Ir.castShadow=p!=="low";let Ho=new Ft;Ho.add(Uo),Ho.add(Pr),Ho.add(Ir),w.add(Ho);let xh=new me({color:"#2a2a33",emissive:new Le("#dfeaff"),emissiveIntensity:0}),Mh=k.floodCount,ti=[];for(let g=0;g<Mh;g++){let v=Math.floor(g/Mh*K),T=g%2?1:-1;for(let N of[T,-T]){let H=!1;for(let Q of[19.5,23,27]){let[Z,te]=le(v,N*Q);if(it(Z,te,18)<17.5)continue;ti.push({idx:v,x:Z,y:te,side:N}),H=!0;break}if(H)break}}let Bo=new Bt(new rn(0.16,0.22,15,6),gs,Math.max(1,ti.length)),pl=new Bt(new Be(2.6,1.1,0.35),xh,Math.max(1,ti.length));ti.forEach((g,v)=>{mt.position.set(g.x,ze(g.idx,20)+k.floodH/2,g.y),mt.scale.set(1,k.floodH/15,1),mt.rotation.set(0,-_e(g.idx),0),mt.updateMatrix(),Bo.setMatrixAt(v,mt.matrix),mt.position.y=ze(g.idx,20)+k.floodH-0.4,mt.scale.set(1,1,1),mt.updateMatrix(),pl.setMatrixAt(v,mt.matrix)}),Bo.count=ti.length,pl.count=ti.length,w.add(Bo),w.add(pl);let vh=new vn({color:"#bcd8ff",transparent:!0,opacity:0,blending:Ua,depthWrite:!1}),ko=new Bt(new ls(2.6,12,8),vh,Math.max(1,ti.length)),bh=new vn({color:"#9fc4ee",transparent:!0,opacity:0,blending:Ua,depthWrite:!1,side:Un}),zo=new Bt(new Za(11,1,14,1,!0),bh,Math.max(1,ti.length));ti.forEach((g,v)=>{let T=ze(g.idx,20);mt.position.set(g.x,T+k.floodH-0.4,g.y),mt.scale.set(1.5,0.62,1.5),mt.rotation.set(0,0,0),mt.updateMatrix(),ko.setMatrixAt(v,mt.matrix),mt.position.set(g.x,T+k.floodH/2,g.y),mt.scale.set(1,k.floodH,1),mt.updateMatrix(),zo.setMatrixAt(v,mt.matrix)}),ko.count=ti.length,zo.count=ti.length,ko.renderOrder=5,zo.renderOrder=4,w.add(ko),w.add(zo);let Lr=(g,v,T,N="#16161d",H="#f2f0ea")=>{let Q=Math.floor(g*K)%K,Z=0,te=0,G=!1,re=v;for(let wt of[v,-v])if([Z,te]=le(Q,wt),it(Z,te,16)>=15){G=!0,re=wt;break}if(!G)return;let fe=Math.max(ze(Q,Math.abs(re)),yt(Q)-0.5),Ae=_e(Q),ee=-Math.cos(Ae)-Math.sin(Ae)*Math.sign(re)*-0.35,ae=-Math.sin(Ae)+Math.cos(Ae)*Math.sign(re)*-0.35,ge=Math.atan2(ee,ae),we=new Ft;for(let wt of[-1.15,1.15]){let oe=new ne(new Be(0.16,3.6,0.16),gs);oe.position.set(wt,1.8,-0.14),we.add(oe)}let Qe=new ne(new Be(3.5,1.85,0.12),new me({color:"#22242c",roughness:0.6}));Qe.position.set(0,4.35,-0.07),Qe.castShadow=!0,we.add(Qe);let Je=ds(T,N,H,3.4,1.75);Je.position.set(0,4.35,0.01),we.add(Je),we.position.set(Z,fe,te),we.rotation.y=ge,w.add(we)};Lr(0.3333333333333333,15.8,"S2"),Lr(0.6666666666666666,15.8,"S3"),Lr(0.995,15.8,"S1");let Eh=[...i.corners??[]].sort((g,v)=>g.apexKmh-v.apexKmh).slice(0,6).map((g)=>({i:g.index,sign:g.sign}));for(let g of Eh)for(let[v,T]of[[150,"150"],[100,"100"],[50,"50"]]){let N=Math.round(v/i.total*K);Lr(((g.i-N)%K+K)%K/K,-g.sign*15.8,T,"#f2f0ea","#16161d")}if(i.drsZone){let g=-9999;i.drsZone.forEach((v,T)=>{let N=i.drsZone?.[(T-1+K)%K];if(v&&!N&&T-g>K*0.1)g=T,Lr(T/K,15.8,"DRS","#0d3d24","#2fbf71")})}let Sh=[];{let g=(ee,ae,ge)=>Tr.every(([we,Qe,Je])=>Math.hypot(we-ee,Qe-ae)>Je+ge),v=(ee,ae)=>ae<0&&(ee<K*0.1||ee>K*0.9);[[0.09,1],[0.21,-1],[0.34,1],[0.47,-1],[0.6,1],[0.73,-1],[0.86,1],[0.96,1]].forEach(([ee,ae],ge)=>{let we=Math.floor(ee*K)%K;for(let Qe of[ae,-ae]){if(v(we,Qe))continue;let Je=!1;for(let wt of[19.5,22.5,26]){let oe=Qe*wt,[ve,Et]=le(we,oe);if(!tt(we,oe,2.9,-1.4,1.4,16.8))continue;if(!g(ve,Et,3))continue;let xt=new Ft,bt=new ne(new Be(3.1,2.4,2.7),new me({color:"#7a766c",roughness:0.95}));bt.position.y=-0.9,xt.add(bt);let Qt=new ne(new Be(2.8,2.35,2.4),new me({color:"#e6e1d4",roughness:0.85}));Qt.position.y=1.18,Qt.castShadow=!0,xt.add(Qt);let $t=new ne(new Be(2.5,0.85,0.14),new me({color:"#1d2a38",roughness:0.25,metalness:0.35,emissive:new Le("#ffd98a"),emissiveIntensity:0.18}));$t.position.set(0,1.62,-1.22),xt.add($t);let mn=new ne(new Be(3.3,0.22,2.9),new me({color:"#e8641c",roughness:0.65}));mn.position.y=2.48,mn.castShadow=!0,xt.add(mn);let gn=ds(`M${ge+1}`,"#16161d","#f47600",1.1,0.62);gn.rotation.y=Math.PI,gn.position.set(0,0.72,-1.24),xt.add(gn);let Kn=new ne(new rn(0.04,0.04,3.4,6),gs);Kn.position.set(1.7,1.7,-0.9),xt.add(Kn);let Yt=new ne(new pn(1.05,0.65),new me({color:"#f47600",roughness:0.85,side:Un}));Yt.position.set(2.24,3.05,-0.9),Yt.rotation.y=0.4,xt.add(Yt),xt.position.set(ve,ze(we,wt),Et),xt.rotation.y=-_e(we)+(oe>0?0:Math.PI),w.add(xt),Je=!0;break}if(Je)break}});let N=on((ee,ae)=>{ee.fillStyle="#0d1017",ee.fillRect(0,0,ae,ae),ee.fillStyle="#e10600",ee.fillRect(14,14,74,34),ee.fillStyle="#ffffff",ee.font="bold 24px sans-serif",ee.textAlign="center",ee.fillText("LIVE",51,39);let ge=["#e10600","#3671c6","#f47600","#27a79c","#ffd12e","#e8e4da","#64c4ff","#ff87bc"];for(let we=0;we<8;we++)ee.fillStyle="rgba(255,255,255,0.09)",ee.fillRect(14,64+we*22,118,17),ee.fillStyle=ge[we],ee.fillRect(14,64+we*22,7,17),ee.fillStyle="rgba(255,255,255,0.75)",ee.fillRect(30,70+we*22,52-we*4,6);ee.strokeStyle="#f2f0ea",ee.lineWidth=5,ee.beginPath(),ee.moveTo(168,196),ee.bezierCurveTo(160,120,210,66,238,96),ee.bezierCurveTo(262,122,226,150,240,186),ee.bezierCurveTo(248,208,196,216,168,196),ee.stroke(),ee.fillStyle="#e10600",ee.beginPath(),ee.arc(206,84,7,0,7),ee.fill(),ee.fillStyle="rgba(255,255,255,0.85)",ee.font="bold 19px sans-serif",ee.textAlign="left",ee.fillText("F1 ANALYSIS",150,36)});for(let[ee,ae]of[[0.17,1],[0.44,-1],[0.7,1]]){let ge=Math.floor(ee*K)%K;for(let we of[ae,-ae]){if(v(ge,we))continue;let Qe=!1;for(let Je of[27,31,36]){let wt=we*Je,[oe,ve]=le(ge,wt);if(!tt(ge,wt,4.8,-0.6,0.6,23))continue;if(!g(oe,ve,4))continue;let Et=new Ft;for(let mn of[-3.4,3.4]){let gn=new ne(new Be(0.42,8.6,0.42),gs);gn.position.set(mn,2.6,0.5),gn.castShadow=!0,Et.add(gn)}let xt=new me({map:N,roughness:0.4,emissive:new Le("#ffffff"),emissiveMap:N,emissiveIntensity:0.5});Sh.push(xt);let bt=new me({color:"#16181f",roughness:0.6}),Qt=new ne(new Be(9.4,5.3,0.4),[bt,bt,bt,bt,bt,xt]);Qt.position.y=7.4,Qt.castShadow=!0,Et.add(Qt);let $t=ds("F1 ANALYSIS","#101014","#f2f0ea",6.4,0.85);$t.rotation.y=Math.PI,$t.position.set(0,4.35,-0.24),Et.add($t),Et.position.set(oe,ze(ge,Je),ve),Et.rotation.y=-_e(ge)+(wt>0?0:Math.PI),w.add(Et),Qe=!0;break}if(Qe)break}}let Q=Math.max(2,Math.round((p==="low"?30:20)/i.total*K)),Z=[];for(let ee=0;ee<K;ee+=Q)for(let ae of[-1,1]){if(!k.hedge||v(ee,ae)||P()>0.62)continue;let[ge,we]=le(ee,ae*17.6),Qe=_e(ee);if(it(ge,we,18)<16.4)continue;if(it(ge+Math.cos(Qe)*7.5,we+Math.sin(Qe)*7.5,18)<15.9)continue;if(it(ge-Math.cos(Qe)*7.5,we-Math.sin(Qe)*7.5,18)<15.9)continue;if(!g(ge,we,-4))continue;Z.push({idx:ee,x:ge,y:we})}let te=new Bt(new ls(1,10,7),new me({color:"#ffffff",roughness:1}),Math.max(1,Z.length));Z.forEach((ee,ae)=>{mt.position.set(ee.x,ze(ee.idx,17.6)+0.62,ee.y),mt.rotation.set(0,-_e(ee.idx),0),mt.scale.set(5.4+P()*2.2,0.95+P()*0.4,1.15+P()*0.4),mt.updateMatrix(),te.setMatrixAt(ae,mt.matrix),te.setColorAt(ae,new Le(k.hedgeCols[ae%k.hedgeCols.length]))}),te.count=Z.length,te.castShadow=p!=="low",te.receiveShadow=!0,w.add(te);let G=Math.round((p==="low"?85:210)*(k.hedge?1:0.7)),re=new Bt(new bo(1,18),new me({color:"#ffffff",roughness:1,transparent:!0,opacity:0.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),G),fe=0;for(let ee=0;ee<G*5&&fe<G;ee++){let ae=Math.floor(P()*K),ge=19+P()*52,[we,Qe]=le(ae,(P()>0.5?1:-1)*ge),Je=3+P()*6,wt=2.2+P()*4.5;if(it(we,Qe,30)<15.4+Math.max(Je,wt))continue;if(j(we,Qe,Math.max(Je,wt))||ye(we,Qe,Math.max(Je,wt)))continue;mt.position.set(we,ze(ae,ge)+0.05,Qe),mt.rotation.set(-Math.PI/2,0,P()*Math.PI),mt.scale.set(Je,wt,1),mt.updateMatrix(),re.setMatrixAt(fe,mt.matrix),re.setColorAt(fe,new Le(k.patchCols[fe%k.patchCols.length])),fe++}re.count=fe,re.renderOrder=1,w.add(re);let Ae=on((ee,ae)=>{ee.clearRect(0,0,ae,ae);for(let ge=0;ge<110;ge++){let we=ae*(0.14+P()*0.72),Qe=(P()-0.5)*ae*0.34,Je=ae*(0.06+P()*0.4);ee.strokeStyle=["#3d6b34","#4d7f3e","#5d8a42","#2f5c30","#6b9448"][ge%5],ee.lineWidth=3,ee.beginPath(),ee.moveTo(we,ae),ee.quadraticCurveTo(we+Qe*0.3,ae*0.6,we+Qe,Je),ee.stroke()}for(let ge=0;ge<16;ge++)ee.fillStyle=["#f2ecd8","#e8c854","#e8a8c8"][ge%3],ee.beginPath(),ee.arc(ae*(0.16+P()*0.68),ae*(0.18+P()*0.42),3.2,0,7),ee.fill()});Ae.repeat.set(1,1);{let ee=Math.round((p==="low"?500:p==="medium"?550:950)*k.tuftMul*(m?0.4:1)),ae=new pn(1.15,0.62);ae.translate(0,0.31,0);let ge=new me({map:Ae,alphaTest:0.42,side:Un,roughness:1}),we=new Bt(ae,ge,ee),Qe=new Bt(ae,ge,ee),Je=k.tuftTint,wt=0;for(let oe=0;oe<ee*6&&wt<ee;oe++){let ve=Math.floor(P()*K),Et=P()>0.5?1:-1;if(v(ve,Et))continue;let xt=15.6+P()*20,[bt,Qt]=le(ve,Et*xt);if(it(bt,Qt,17)<15.1)continue;if(j(bt,Qt,1)||ye(bt,Qt,1))continue;if(!g(bt,Qt,2))continue;let $t=Math.max(ze(ve,xt),rt(bt,Qt,xt))-0.04,mn=0.9+P()*0.8,gn=P()*Math.PI,Kn=new Le(Je[Math.floor(P()*Je.length)]);for(let[Yt,nn]of[[we,0],[Qe,Math.PI/2]])mt.position.set(bt,$t,Qt),mt.rotation.set(0,gn+nn,0),mt.scale.set(mn,0.7+P()*0.45,mn),mt.updateMatrix(),Yt.setMatrixAt(wt,mt.matrix),Yt.setColorAt(wt,Kn);wt++}we.count=wt,Qe.count=wt,we.receiveShadow=!0,Qe.receiveShadow=!0,w.add(we),w.add(Qe)}{let ee=p==="low"?70:130,ae=new Bt(new bo(1,20),new me({color:"#ffffff",roughness:1,transparent:!0,opacity:0.15,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),ee),ge=0;for(let we=0;we<ee*7&&ge<ee;we++){let Qe=Math.floor(P()*K),Je=34+P()*72,[wt,oe]=le(Qe,(P()>0.5?1:-1)*Je),ve=16+P()*19,Et=3+P()*2.4,xt=it(wt,oe,90);if(xt<16+ve/2)continue;if(j(wt,oe,ve/2)||ye(wt,oe,ve/2))continue;if(!g(wt,oe,0))continue;let bt=Math.max(ze(Qe,Je),rt(wt,oe,xt))-0.02;mt.position.set(wt,bt+0.05,oe),mt.rotation.set(-Math.PI/2,0,P()*Math.PI),mt.scale.set(ve/2,Et/2,1),mt.updateMatrix(),ae.setMatrixAt(ge,mt.matrix),ae.setColorAt(ge,new Le(k.stripCols[ge%k.stripCols.length])),ge++}ae.count=ge,ae.renderOrder=1,w.add(ae)}}let ml=Math.round((p==="low"?350:p==="medium"?650:1100)*A),Go=new Float32Array(ml*3);for(let g=0;g<ml;g++)Go[g*3]=(P()-0.5)*100,Go[g*3+1]=P()*36,Go[g*3+2]=(P()-0.5)*100;let gl=new Xt;gl.setAttribute("position",new Kt(Go,3));let Wo=new Hi(gl,new Ui({color:"#bcd2e8",size:0.32,transparent:!0,opacity:0.5}));Wo.visible=!1,w.add(Wo);let Fr=Math.round(260*A),vi=new Float32Array(Fr*3),Vo=new Float32Array(Fr*3),Dr=new Float32Array(Fr);vi.fill(-999);let yl=new Xt;yl.setAttribute("position",new Kt(vi,3));let _l=new Ui({color:"#c9c5ba",size:1.5,transparent:!0,opacity:0.4,depthWrite:!1}),sp=new Hi(yl,_l);w.add(sp);let Nr=Math.round(160*A),bi=new Float32Array(Nr*3),ks=new Float32Array(Nr*3),Or=new Float32Array(Nr);bi.fill(-999);let xl=new Xt;xl.setAttribute("position",new Kt(bi,3));let rp=new Hi(xl,new Ui({color:"#ffb347",size:0.16,transparent:!0,opacity:0.95,depthWrite:!1,blending:Ua}));w.add(rp);let Ml=0,op=(g,v,T,N,H,Q)=>{let Z=Ml;Ml=(Ml+1)%Nr,bi.set([g,v,T],Z*3),ks.set([N,H,Q],Z*3),Or[Z]=0.45+Math.random()*0.3},Ur=Math.round(420*A),Ei=new Float32Array(Ur*3),Si=new Float32Array(Ur*3),Hr=new Float32Array(Ur);Ei.fill(-999);let vl=new Xt;vl.setAttribute("position",new Kt(Ei,3));let ap=new Ui({color:"#d7e6f2",size:2.7,transparent:!0,opacity:0.26,depthWrite:!1}),wh=new Hi(vl,ap);wh.renderOrder=3,w.add(wh);let bl=0,Th=(g,v,T,N,H,Q)=>{let Z=bl;bl=(bl+1)%Ur,Ei.set([g,v,T],Z*3),Si.set([N,H,Q],Z*3),Hr[Z]=0.8+Math.random()*0.7},El=0,Ah=(g,v,T,N,H,Q)=>{let Z=El;El=(El+1)%Fr,vi.set([g,v,T],Z*3),Vo.set([N,H,Q],Z*3),Dr[Z]=0.9},Sl=240,zs=new Bt(new pn(2.4,0.42),new vn({color:"#0a0a0c",transparent:!0,opacity:0.55,depthWrite:!1}),Sl);zs.rotation.x=0;let wl=0,Tl=0;for(let g=0;g<Sl;g++)mt.position.set(0,-10,0),mt.scale.set(1,1,1),mt.rotation.set(-Math.PI/2,0,0),mt.updateMatrix(),zs.setMatrixAt(g,mt.matrix);w.add(zs);let kt=il(h.current.design.body,h.current.design.stripe,h.current.design.wing,!1,h.current.design.number,h.current.design.era??"2026",h.current.design.pattern??"classic",h.current.design.driver??Qf);w.add(kt.group);let Zn=null,Xi=new Ft,Rh=[];for(let g=0;g<8;g++){let v=new ne(new xr(0.26,0.85,3,8),new me({color:g%2?"#23232c":"#c8102e",roughness:0.8}));v.position.set(-3+g*0.9,0.85,g%2?2.2:-2.2),v.castShadow=!0,Xi.add(v),Rh.push(v);let T=new ne(new rn(0.36,0.36,0.5,14),new me({color:"#0b0b0d",roughness:0.95}));T.position.set(-3+g*0.9,0.25,g%2?3.1:-3.1),Xi.add(T)}Xi.visible=!1,w.add(Xi);let Al=new _n(50,3.8,0.3,900),hi=il("#2e7fd9","#bfe0ff","#1d4e79",!0,h.current.design.number,h.current.design.era??"2026",h.current.design.pattern??"classic");hi.group.visible=!1,w.add(hi.group);let Rl=new Map,Cl=!1,Ch=[],lp={leafsDark:{color:k.leafDark,map:null},leafsGreen:{color:k.leafGreen,map:null},woodBark:{color:"#5a4030"},woodBarkDark:{color:"#4a3428"},grass:{color:"#3d7a38"},dirt:{color:"#7a756c"},grey:{color:"#bcc1c9"},_defaultMat:{color:"#d8d5cc"},road:{color:"#3a3a44"},glass:{color:"#5d7d99"},red:{color:"#c0392f"},tankco:{color:"#16161d",map:null},pylon:{color:"#ffd98a",emissive:"#ffca66"}},Ph=(g)=>{let v=g.clone(),T=lp[v.name];if(T?.color)v.color.set(T.color);if(T&&T.map===null)v.map=null;if(T?.emissive)v.emissive.set(T.emissive),v.emissiveIntensity=0,Ch.push(v);if(v.name==="net")v.alphaTest=0.3,v.side=Un,v.depthWrite=!0;return v.roughness=Math.max(v.roughness,0.85),v.metalness=0,v},Gs=(g,v,T=!1)=>{if(v.length===0)return;g.updateMatrixWorld(!0);let N=new zn().setFromObject(g),H=N.getCenter(new B),Q=N.getSize(new B);g.traverse((Z)=>{let te=Z;if(!te.isMesh)return;let G=te.geometry.clone();G.applyMatrix4(te.matrixWorld),G.translate(-H.x,-N.min.y,-H.z);let re=new Bt(G,Ph(te.material),v.length),fe=new Tt,Ae=new Bn,ee=new ri;if(v.forEach((ae,ge)=>{if(ee.set(0,ae.rotY,ae.flat?Math.PI/2:0),Ae.setFromEuler(ee),fe.compose(new B(ae.x,ae.y,ae.z),Ae,new B(ae.scale[0]/Q.x,ae.scale[1]/Q.y,ae.scale[2]/Q.z)),re.setMatrixAt(ge,fe),ae.tint)re.setColorAt(ge,new Le(ae.tint))}),re.castShadow=T,re.receiveShadow=!0,re.instanceMatrix.needsUpdate=!0,re.instanceColor)re.instanceColor.needsUpdate=!0;w.add(re)})},Jx=(g,v,T,N,H,Q,Z)=>{let te=new zn().setFromObject(g),G=te.getCenter(new B),re=te.getSize(new B),fe=g.clone(!0);fe.traverse((ee)=>{let ae=ee;if(!ae.isMesh)return;ae.castShadow=!0,ae.receiveShadow=!0,ae.material=Ph(ae.material)});let Ae=new Ft;return fe.position.set(-G.x,-te.min.y,-G.z),Ae.add(fe),Ae.scale.set(Z[0]/re.x,Z[1]/re.y,Z[2]/re.z),Ae.position.set(T,N,H),Ae.rotation.y=Q,v.add(Ae),Ae},jx=(g,v)=>{if(!Tr.every(([Z,te,G])=>Math.hypot(Z-g,te-v)>G))return!1;let T=g-at[0],N=v-at[1],H=T*Math.cos(vt)+N*Math.sin(vt),Q=-T*Math.sin(vt)+N*Math.cos(vt);if(Math.abs(H)<92&&Q<-17&&Q>-42)return!1;return Math.hypot(T,N)>55},cp=p==="low",hp=new rh,up=async(g)=>(await hp.loadAsync(Ux(g))).scene;(async()=>{let g=[[Gf,(re)=>Gs(re,v)],[kf,(re)=>Gs(re,H.red)],[zf,(re)=>Gs(re,H.white)],[Hf,(re)=>Gs(re,Q)],[Bf,(re)=>Gs(re,Z)],[Wf,(re)=>{Gs(re,te),Bo.visible=!1}]],v=[],T=cp?14:9,N=Math.max(2,Math.round(T/i.total*K));for(let re=0;re<K;re+=N)for(let fe of[-15.5,15.5]){if(fe<0&&(re<K*0.045||re>K*0.955))continue;let[Ae,ee]=le(re,fe),ae=_e(re),ge=(T+0.4)/2;if(it(Ae,ee,16)<14.6)continue;if(it(Ae+Math.cos(ae)*ge,ee+Math.sin(ae)*ge,16)<14.2)continue;if(it(Ae-Math.cos(ae)*ge,ee-Math.sin(ae)*ge,16)<14.2)continue;v.push({x:Ae,y:ze(re,15.5),z:ee,rotY:-_e(re),scale:[T+0.4,3,0.25]})}let H={red:[],white:[]},Q=[],Z=[];for(let re of Eh){let fe=-re.sign,Ae=Math.max(1,Math.round(4.2/i.total*K)),ee=0;for(let ae=-9;ae<=9;ae++){let ge=re.i+ae*Ae,[we,Qe]=le(ge,fe*12.9);if(it(we,Qe,14)>=11.8)H[ee++%2?"white":"red"].push({x:we,y:ze(ge,12.9),z:Qe,rotY:-_e(ge),scale:[4.3,0.55,0.45]})}for(let ae=-1;ae<=1;ae++){let ge=re.i+ae*Math.max(1,Math.round(7/i.total*K)),[we,Qe]=le(ge,-fe*9.4);if(it(we,Qe,12)>=8.6)Q.push({x:we,y:ze(ge,9.4),z:Qe,rotY:P()*Math.PI,scale:[0.5,0.58,0.5]})}for(let ae=0;ae<5;ae++){let ge=re.i+(ae-2)*Math.max(1,Math.round(3.2/i.total*K)),[we,Qe]=le(ge,fe*14.1);if(it(we,Qe,15)<12.6)continue;for(let Je=0;Je<3;Je++)Z.push({x:we,y:ze(ge,14.1)+0.21+Je*0.42,z:Qe,rotY:P()*Math.PI,scale:[0.42,0.72,0.72],flat:!0,tint:["#c0392f","#e8e4da","#23232b"][(ae+Je)%3]})}}let te=ti.map((re)=>({x:re.x,y:ze(re.idx,20),z:re.y,rotY:-_e(re.idx)+(re.side>0?Math.PI:0),scale:[2.4,k.floodH,1.3]})),G=await Promise.allSettled(g.map(async([re,fe])=>{let Ae=await up(re);if(!Cl)fe(Ae)}));if(!Cl&&G.some((re)=>re.status==="fulfilled"))Pl=""})();let dp=(g,v)=>{let T=Zx[g];w.background=new Le(v&&g==="day"?"#5d6b78":T.bg);let N={day:[k.skyTop,k.skyHorizon],sunset:["#2e2440","#e88a4e"],night:["#04060d","#131c2c"]},[H,Q]=N[g];if(gt.top.value.set(v&&g==="day"?"#54626e":H),gt.horizon.value.set(v&&g==="day"?"#93a1ab":Q),g==="day"&&!v)gt.top.value.lerp(new Le("#4a7fb5"),0.35),gt.horizon.value.lerp(new Le("#d7e5ef"),0.45);if(Ie.forEach((te,G)=>{te.opacity=(g==="night"?0.1:v?0.85:0.4)*(G===0?1:0.72),te.color.set(g==="sunset"?"#f0b28a":g==="night"?"#5a6a86":v?"#8b98a3":"#ffffff")}),g==="sunset")Ye.position.set(ke-1650,190,O+620),Ye.scale.set(760,760,1),Ge.color.set("#ff8a3c"),Ge.opacity=v?0.12:0.95;else if(g==="night")Ye.position.set(ke+1150,780,O-900),Ye.scale.set(240,240,1),Ge.color.set("#cfe0f4"),Ge.opacity=v?0.08:0.85;else Ye.position.set(ke+1250,640,O+700),Ye.scale.set(560,560,1),Ge.color.set("#fff3d0"),Ge.opacity=v?0.1:0.95;let Z={day:["#dfe8ff",k.hemiGround],sunset:["#8a6474","#33281f"],night:["#2c3d63","#0d1016"]};U.color.set(v&&g==="day"?"#aebac4":Z[g][0]),U.groundColor.set(Z[g][1]);for(let te of Sh)te.emissiveIntensity=g==="night"?1.15:g==="sunset"?0.8:0.5;an.roughness=v?g==="night"?0.16:0.34:g==="night"?0.55:0.96,an.metalness=v?0.42:g==="night"?0.18:0.02,an.color.set(v?"#8d939e":"#ffffff"),w.fog=new Ga(g==="day"&&!v?new Le(k.fogDay):w.background,v?T.fog[0]*0.45:T.fog[0],v?T.fog[1]*0.52:T.fog[1]),U.intensity=T.hemi*(v?0.8:1),Y.intensity=T.sun*(v?0.45:1),Y.color.set(T.sunColor),b.toneMappingExposure=T.exposure,w.environmentIntensity=g==="day"?v?0.3:0.35:g==="sunset"?0.4:v?0.55:0.45,xh.emissiveIntensity=(g==="night"?2.4:g==="sunset"?1.1:k.floodGlow>1.4?0.35:0)*k.floodGlow;for(let te of Ch)te.emissiveIntensity=g==="night"?1.6:g==="sunset"?0.8:0.05;if(zt.emissiveIntensity=g==="day"?0.15:0.9,gh.emissiveIntensity=g==="day"?0.15:0.85,ut.emissiveIntensity=(g==="night"?0.5:g==="sunset"?0.22:0.01)*k.skylineGlow,F.intensity=g==="day"?v?0.15:0.3:g==="sunset"?0.16:0.07,F.color.set(g==="sunset"?"#e8b48f":"#cfe0f4"),V.intensity=(g==="night"?850:g==="sunset"?380:0)*k.floodGlow,vh.opacity=(g==="night"?0.22:g==="sunset"?0.12:0)*Math.min(1.4,k.floodGlow),bh.opacity=(g==="night"?0.03:g==="sunset"?0.016:0)*Math.min(1.4,k.floodGlow),Fo)Fo.emissiveIntensity=g==="night"?0.16:g==="sunset"?0.1:0.06},Pl="",Il=()=>{let g=u.clientWidth||640,v=u.clientHeight||400;b.setSize(g,v,!1),C.aspect=g/v,C.updateProjectionMatrix()};if(Il(),h.current.photoRef)h.current.photoRef.current.capture=()=>{try{return b.render(w,C),b.domElement.toDataURL("image/png")}catch{return null}};let Ih=new ResizeObserver(Il);Ih.observe(u);let ys=new B(ke,60,O+80),In={x:0,y:0,heading:0,init:!1},Br=new B(ke,1,O),Xo=0,Lh=0,Yo=performance.now(),Fh="",Ll=0,qo=0,Fl=0,kr=0,Ws=0,Zo=0,Dh="",Yi=0,Vs=1,Ko=1,$o=0,Nh=(g)=>{Yi=g;let v=[_,Math.max(0.8,_-0.15),Math.max(0.7,_-0.3),Math.max(0.62,_-0.45)];E=Math.min(y,v[g]??_),b.setPixelRatio(Math.min(E,window.devicePixelRatio||1)),Il();let T=x&&g<2;if(b.shadowMap.enabled!==T)b.shadowMap.enabled=T,Y.castShadow=T,w.traverse((N)=>{let H=N.material;if(Array.isArray(H))H.forEach((Q)=>{Q.needsUpdate=!0});else if(H)H.needsUpdate=!0});Vs=[1,0.75,0.5,0.3][g]??1,Ko=g===0?1:g===1?2:0,xe.visible=g<3,zs.visible=g<3},fp=new B,pp=new B,mp=new B,gp=new Set,Dl=(g)=>{let v=h.current;if(document.hidden||v.paused&&!v.photoMode){Yo=g,Lh=window.setTimeout(()=>{Xo=requestAnimationFrame(Dl)},200);return}Xo=requestAnimationFrame(Dl);let T=v.fpsCap??(m?30:60);if(!v.photoMode&&g-Yo<1000/T-2)return;let N=Math.min(0.05,Math.max(0,(g-Yo)/1000));Yo=g,Zo+=1;let H=v,Q=H.timeOfDay??"day",Z=`${Q}-${H.rain}`;if(Z!==Pl)Pl=Z,dp(Q,H.rain);if(Sn.ferrisWheel){Sn.ferrisWheel.rotation.z+=N*0.055;let oe=Sn.ferrisWheel.rotation.z;for(let ve of Sn.cabins){let Et=oe+ve.ph;ve.m.position.set(Math.cos(Et)*Sn.ferrisR,Sn.ferrisHubY+Math.sin(Et)*Sn.ferrisR-1.9,0)}}if(Sn.boats)Sn.boats.position.y=Math.sin(g/1400)*0.09;if(Sn.waterTex)Sn.waterTex.offset.x=g/90000%1,Sn.waterTex.offset.y=Math.sin(g/7000)*0.01;if(((H.quality??"auto")==="auto"||m||f)&&N>0&&!H.photoMode){if(Ll+=N,qo+=1,Fl+=N,Fl>1&&qo>8){let oe=qo/Ll,ve=H.fpsCap??(m?30:60),Et=oe<ve*0.62;if(oe<ve*0.82){if(Ws=Et?2:Ws+1,kr=0,Ws>=2&&Yi<3&&g-$o>3000)Ws=0,$o=g,Nh(Yi+1)}else if(oe>ve*0.97&&!f&&!m&&Yi>0){if(Ws=0,kr+=1,kr>=6&&g-$o>6000)kr=0,$o=g,Nh(Yi-1)}else Ws=0,kr=0;Ll=0,qo=0,Fl=0}}{let oe=H.racingLineLevel??"full",ve=H.racingLine!==!1;if(L.visible=ve&&oe!=="braking",ce.visible=ve&&oe==="braking",ms.vertexColors=oe!=="minimal",ms.color.set(oe==="minimal"?"#f2f0ea":"#ffffff"),ms.opacity=oe==="minimal"?0.38:0.78,oe!==Fh)Fh=oe,ms.needsUpdate=!0}let G=s.current;if(G){let oe=Math.hypot(G.vx,G.vy),ve=G.arc!==void 0?Me(G.arc):et(G.x,G.y),Et=Math.atan(Math.max(-0.12,Math.min(0.12,G.grade??Te(G.arc??0))));if(!In.init||Math.hypot(G.x-In.x,G.y-In.y)>6)In.x=G.x,In.y=G.y,In.heading=G.heading,In.init=!0;else{let He=1-Math.exp(-N*34);In.x+=(G.x+G.vx*0.018-In.x)*He,In.y+=(G.y+G.vy*0.018-In.y)*He;let Pt=G.heading-In.heading;while(Pt>Math.PI)Pt-=2*Math.PI;while(Pt<-Math.PI)Pt+=2*Math.PI;In.heading+=Pt*He}let{x:xt,y:bt,heading:Qt}=In;kt.group.position.set(xt,ve+0.05,bt),sl(kt.group,Qt,Et,-(G.steer??0)*Math.min(0.05,oe*0.0006));for(let He of kt.frontWheels)He.rotation.y=-(G.steer??0)*0.42;for(let He of kt.extraFront)He.rotation.y=-(G.steer??0)*0.42;for(let He of kt.allWheels)He.rotation.y+=oe*N/0.36;kt.glbSpin+=oe*N/0.35;for(let He of kt.extraSpin)He.rotation.z=-kt.glbSpin;for(let He of kt.glbWheels){if(He.front)He.wrap.rotation.y=-(G.steer??0)*0.42;He.node.rotation.x=kt.glbSpin}let $t=-(G.steer??0)*1.15;kt.steering.rotation.x=$t;for(let He of kt.forearms){let qt=He.side*kt.wheelR*0.94,sn=new B(kt.wheelCentre.x-0.06,kt.wheelCentre.y+0.035*Math.cos($t)-qt*Math.sin($t),0.035*Math.sin($t)+qt*Math.cos($t)),Xs=sn.clone().sub(He.elbow),Ki=Math.max(0.05,Xs.length());He.mesh.scale.set(0.056,Ki,0.056),He.mesh.position.copy(He.elbow).add(sn).multiplyScalar(0.5),He.mesh.quaternion.setFromUnitVectors(new B(0,1,0),Xs.normalize())}kt.driverBody.visible=H.cameraMode!=="cockpit"||Boolean(H.photoMode);{let He=H.dashRef?.current,Pt=Math.round(oe*3.6),qt=He?.gear??"N",sn=He?.rpm??0,Xs=He?.redline??13600,Ki=Math.max(0,Math.min(1,sn/Math.max(1,Xs)));if(kt.shiftLights.forEach(($i,Ys)=>{let hn=Ki>0.52+Ys*0.048;$i.emissiveIntensity+=((hn?2.6:0.06)-$i.emissiveIntensity)*Math.min(1,N*18)}),kt.dash){let $i=`${qt}|${Pt}|${Math.round(Ki*20)}|${He?.drs?1:0}`,Ys=!(m||Yi>=1)||Zo%3===0||qt!==Dh;if($i!==kt.dash.key&&Ys){Dh=qt,kt.dash.key=$i;let hn=kt.dash.ctx;hn.fillStyle="#0a0c12",hn.fillRect(0,0,256,160);for(let Ci=0;Ci<10;Ci++)hn.fillStyle=Ki>0.52+Ci*0.048?Ci<5?"#2fbf71":Ci<8?"#ffd12e":"#e10600":"#23232c",hn.fillRect(14+Ci*23.4,10,19,13);if(hn.textAlign="center",hn.fillStyle="#f2f0ea",hn.font="900 84px sans-serif",hn.fillText(qt,82,118),hn.font="800 44px sans-serif",hn.fillText(String(Pt),182,96),hn.font="700 19px sans-serif",hn.fillStyle="#9b978c",hn.fillText("km/h",182,122),He?.drs)hn.fillStyle="#2fbf71",hn.font="900 24px sans-serif",hn.fillText("DRS",182,150);kt.dash.tex.needsUpdate=!0}}}{let He=Math.max(0,Math.min(100,G.damage??0)),Pt=He/100;if(kt.frontWing.rotation.x=Pt*0.16,kt.frontWing.position.y=-Pt*0.07,kt.fwFlap)kt.fwFlap.rotation.x=-0.38+(He>25?Math.sin(g/47)*0.14*Pt+Pt*0.5:0)}kt.drsFlap.rotation.z=G.drsOpen?0.55:0.08;let mn=H.brakingRef?.current??!1;for(let He of kt.brakeGlow)He.emissiveIntensity+=((mn&&oe>12?2.6:0)-He.emissiveIntensity)*Math.min(1,N*9);kt.rainLight.emissiveIntensity=H.rain?Math.sin(g/130)>0?3:0.2:0;let gn=Vf[G.compound??"medium"]??"#ffd12e",Kn=G.tyreTemp??95;for(let He of kt.compoundRings)if(He.color.set(gn),Kn>114)He.emissive.set("#ff4400"),He.emissiveIntensity=Math.min(1.6,(Kn-114)*0.08);else if(Kn<82)He.emissive.set("#2255aa"),He.emissiveIntensity=Math.min(0.9,(82-Kn)*0.04);else He.emissiveIntensity=0;let Yt=Math.cos(Qt),nn=Math.sin(Qt);if((H.throttleRef?.current??!1)&&oe<14||G.offTrack){_l.color.set(G.offTrack?"#a3916b":"#d8d5cc");for(let He=0;He<Math.max(1,Math.round(2*Vs));He++)Ah(G.x-Yt*2+(P()-0.5),ve+0.4,G.y-nn*2+(P()-0.5),-Yt*3+(P()-0.5)*2,1.6+P(),-nn*3+(P()-0.5)*2)}if((G.damage??0)>32&&oe>6){_l.color.set("#5a5a60");let He=Math.max(1,Math.round(((G.damage??0)>65?3:2)*Vs));for(let Pt=0;Pt<He;Pt++)Ah(G.x+Yt*2.2+(P()-0.5)*0.5,ve+0.45,G.y+nn*2.2+(P()-0.5)*0.5,-Yt*oe*0.16+(P()-0.5),1.8+P()*1.4,-nn*oe*0.16+(P()-0.5))}if((G.damage??0)>48&&oe>16)for(let He=0;He<Math.max(1,Math.round(3*Vs));He++){let Pt=P()>0.35?1:-1;op(G.x+Yt*2.55-nn*Pt*0.92,ve+0.1,G.y+nn*2.55+Yt*Pt*0.92,-Yt*(6+P()*9)+(P()-0.5)*3,1+P()*2.6,-nn*(6+P()*9)+(P()-0.5)*3)}if(H.rain&&oe>14){let He=Math.max(1,Math.round((oe>45?7:oe>28?5:3)*Vs));for(let Pt=0;Pt<He;Pt++){let qt=Pt%2===0?-0.85:0.85;Th(G.x-Yt*2.1-nn*qt+(P()-0.5)*0.4,ve+0.35+P()*0.3,G.y-nn*2.1+Yt*qt+(P()-0.5)*0.4,-Yt*oe*(0.3+P()*0.22)+(P()-0.5)*2.4,3.2+P()*oe*0.075,-nn*oe*(0.3+P()*0.22)+(P()-0.5)*2.4)}}if(Tl-=N,Tl<=0&&oe>16&&(Math.abs(G.steer??0)>0.62||mn)){Tl=0.05;for(let He of[-0.85,0.85]){let Pt=wl;wl=(wl+1)%Sl,mt.position.set(G.x-Yt*1.95-nn*He,ve+0.075,G.y-nn*1.95+Yt*He),mt.scale.set(1,1,1),mt.rotation.set(-Math.PI/2,0,G.heading),mt.updateMatrix(),zs.setMatrixAt(Pt,mt.matrix)}zs.instanceMatrix.needsUpdate=!0}let ui=G.steer??0,Rn=H.cameraMode==="tv",qi=(Rn?15.5:5.7+oe*0.013)*(H.cameraDistance??1),Zi=(Rn?6.8:1.95+oe*0.005)*(H.cameraHeight??1),Jo=Rn?0:-ui*Math.min(0.8,oe*0.012),Dn=fp.set(xt+G.vx*0.06-Yt*qi-nn*Jo,ve+Zi,bt+G.vy*0.06-nn*qi+Yt*Jo);for(let He of[1,0.78,0.58,0.4]){let Pt=xt+(Dn.x-xt)*He,qt=bt+(Dn.z-bt)*He;if(it(Pt,qt,20)<=13||He===0.4){Dn.x=Pt,Dn.z=qt,Dn.y=ve+Zi*(0.55+0.45*He);break}}Dn.y=Math.max(Dn.y,et(Dn.x,Dn.z)+Zi*0.8);let zr=Rn?11:6.5+oe*0.07,Oh=Rn?0:ui*Math.min(2.6,oe*0.034),Uh=xt+Yt*zr-nn*Oh,Hh=bt+nn*zr+Yt*Oh,Bh=pp.set(Uh,et(Uh,Hh)+0.85,Hh);if(ys.distanceTo(Dn)>18||ys.distanceTo(mp.set(xt,ve,bt))<4.2)ys.copy(Dn),Br.copy(Bh);ys.lerp(Dn,1-Math.exp(-N*(4.6+oe*0.032))),C.position.copy(ys),C.up.set(0,1,0);let kh=H.cameraShake??1,yp=H.brakingRef?.current??!1,Gr=kh*(0.004*Math.min(1,oe/60)+(G.offTrack?0.035*Math.min(1,oe/40):0)+(yp&&oe>25?0.01:0));if(Gr>0.0015&&!H.photoMode&&!Rn&&H.cameraMode!=="cockpit")C.position.y+=(Math.sin(g/31)+Math.sin(g/17.3)*0.55)*Gr*0.66,C.position.x+=Math.sin(g/47)*Gr*0.5,C.position.z+=Math.sin(g/53)*Gr*0.4;Br.lerp(Bh,1-Math.exp(-N*6.2)),C.lookAt(Br);let zh=u.clientWidth/Math.max(1,u.clientHeight),Gh=Rn?44:zh>1.9?52:zh>1.35?56:64,Wh=H.fovEffect===!1?Gh:Gh+Math.min(6,oe*0.07);if(Math.abs(C.fov-Wh)>0.05)C.fov+=(Wh-C.fov)*(1-Math.exp(-N*2.2)),C.updateProjectionMatrix();if((H.cameraMode==="cockpit"||H.cameraMode==="nose"||H.cameraMode==="pod")&&!H.photoMode){let He=u.clientWidth/Math.max(1,u.clientHeight),Pt=He<=1.35,qt=ep[H.design.era??"2026"]??xi,sn=H.cameraMode==="nose"?Pt?{fwd:qt.frontX-1.83,up:qt.helmetY+0.38,lat:0,latSteer:0,lookFwd:8,lookUp:0,lookLat:0,lookSteer:0.9,fov:70}:{fwd:qt.frontX-1.23,up:qt.helmetY+0.18,lat:0,latSteer:0,lookFwd:8.5,lookUp:0.05,lookLat:0,lookSteer:0.9,fov:58}:H.cameraMode==="pod"?{fwd:qt.helmetX-0.52,up:qt.helmetY+0.18,lat:qt.halfW+(Pt?-0.07:0.05),latSteer:0,lookFwd:7,lookUp:0.25,lookLat:Pt?0.35:0.3,lookSteer:0.9,fov:Pt?66:58}:{fwd:-0.4,up:1.34,lat:0,latSteer:0.03,lookFwd:16,lookUp:1.34+(He>1.9?-1.9:He>1.35?-1.8:-1.5),lookLat:0,lookSteer:4.2,fov:He>1.9?52:He>1.35?56:64},Xs=Gr*(H.cameraMode==="cockpit"?1.5:1),Ki=sn.lat+ui*sn.latSteer;C.position.set(xt+Yt*sn.fwd-nn*Ki,ve+sn.up+(Math.sin(g/29)+Math.sin(g/16.7)*0.5)*Xs*0.7,bt+nn*sn.fwd+Yt*Ki);let $i=H.cameraMode==="cockpit"?ui*Math.min(0.045,oe*0.0007)*kh:0;C.up.set(-nn*$i,1,Yt*$i).normalize();let Ys=sn.lookLat+ui*sn.lookSteer,hn=xt+Yt*sn.lookFwd-nn*Ys,Ci=bt+nn*sn.lookFwd+Yt*Ys,Vh=ve+sn.lookUp;C.lookAt(hn,Vh,Ci),ys.copy(C.position),Br.set(hn,Vh,Ci);let Xh=H.fovEffect===!1?sn.fov:sn.fov+Math.min(5,oe*0.06);if(Math.abs(C.fov-Xh)>0.05)C.fov+=(Xh-C.fov)*(1-Math.exp(-N*2.2)),C.updateProjectionMatrix()}if(H.photoMode&&H.photoRef){let He=H.photoRef.current.orbit,Pt=Math.cos(He.el)*Math.cos(He.az)*He.dist,qt=Math.cos(He.el)*Math.sin(He.az)*He.dist,sn=Math.sin(He.el)*He.dist;if(C.position.set(G.x+Pt,ve+0.8+sn,G.y+qt),C.lookAt(G.x,ve+0.8,G.y),ys.copy(C.position),Br.set(G.x,ve+0.8,G.y),Math.abs(C.fov-55)>0.05)C.fov=55,C.updateProjectionMatrix()}let _p=H.pitTimerRef?.current??0;if(Xi.visible=_p>0,Xi.visible)Xi.position.set(G.x,ve,G.y),Xi.rotation.y=-G.heading,Rh.forEach((He,Pt)=>{He.position.y=0.85+Math.abs(Math.sin(g/130+Pt*1.3))*0.16});let Ri=H.remoteRef?.current;if(Ri&&Date.now()-Ri.ts<4000){if(!Zn){let He=tl[[...Ri.color].reduce((Pt,qt,sn)=>Pt+qt.charCodeAt(0)*(sn+3),0)%tl.length];Zn=il(Ri.color,"#f2f0ea","#16161d",!1,"","2026",He),w.add(Zn.group)}Zn.group.visible=!0,Zn.group.position.set(Ri.x,et(Ri.x,Ri.y)+0.05,Ri.y),sl(Zn.group,Ri.h,0,0),Zn.glbSpin+=N*16;for(let He of Zn.extraSpin)He.rotation.z=-Zn.glbSpin;for(let He of Zn.glbWheels)He.node.rotation.x=Zn.glbSpin}else if(Zn)Zn.group.visible=!1;if(Y.position.set(G.x+(Q==="sunset"?-140:90),ve+(Q==="sunset"?42:130),G.y+50),Y.target.position.set(G.x,ve,G.y),V.position.set(G.x,ve+26,G.y),Wo.visible=H.rain,H.rain&&(Yi<2||Zo%2===0)){Wo.position.set(G.x,ve,G.y);let He=gl.attributes.position,Pt=N*(Yi>=2?2:1);for(let qt=0;qt<ml;qt++){let sn=He.getY(qt)-Pt*48;if(sn<0)sn=36;He.setY(qt,sn)}He.needsUpdate=!0}}let re=!1;for(let oe=0;oe<Fr;oe++){if((Dr[oe]??0)<=0)continue;if(Dr[oe]=(Dr[oe]??0)-N,re=!0,(Dr[oe]??0)<=0){vi.set([-999,-999,-999],oe*3);continue}vi[oe*3]=(vi[oe*3]??0)+(Vo[oe*3]??0)*N,vi[oe*3+1]=(vi[oe*3+1]??0)+(Vo[oe*3+1]??0)*N,vi[oe*3+2]=(vi[oe*3+2]??0)+(Vo[oe*3+2]??0)*N}if(re)yl.attributes.position.needsUpdate=!0;let fe=!1;for(let oe=0;oe<Nr;oe++){if((Or[oe]??0)<=0)continue;if(fe=!0,Or[oe]=(Or[oe]??0)-N,(Or[oe]??0)<=0){bi.set([-999,-999,-999],oe*3);continue}ks[oe*3+1]=(ks[oe*3+1]??0)-13*N,bi[oe*3]=(bi[oe*3]??0)+(ks[oe*3]??0)*N,bi[oe*3+1]=Math.max(0.03,(bi[oe*3+1]??0)+(ks[oe*3+1]??0)*N),bi[oe*3+2]=(bi[oe*3+2]??0)+(ks[oe*3+2]??0)*N}if(fe)xl.attributes.position.needsUpdate=!0;let Ae=!1;for(let oe=0;oe<Ur;oe++){if((Hr[oe]??0)<=0)continue;if(Ae=!0,Hr[oe]=(Hr[oe]??0)-N,(Hr[oe]??0)<=0){Ei.set([-999,-999,-999],oe*3);continue}Si[oe*3+1]=(Si[oe*3+1]??0)-5.5*N,Si[oe*3]=(Si[oe*3]??0)*(1-N*0.9),Si[oe*3+2]=(Si[oe*3+2]??0)*(1-N*0.9),Ei[oe*3]=(Ei[oe*3]??0)+(Si[oe*3]??0)*N,Ei[oe*3+1]=Math.max(0.15,(Ei[oe*3+1]??0)+(Si[oe*3+1]??0)*N),Ei[oe*3+2]=(Ei[oe*3+2]??0)+(Si[oe*3+2]??0)*N}if(Ae)vl.attributes.position.needsUpdate=!0;let ee=H.safetyCarRef?.current,ae=H.showAi?ee?[...o.current,ee]:o.current:[],ge=gp;ge.clear();for(let oe of ae){ge.add(oe.code);let ve=Rl.get(oe.code);if(!ve){let wn=oe.safetyCar?"2026":H.design.aiMixedEras?Xf[[...oe.code].reduce((Rn,qi)=>Rn+qi.charCodeAt(0),0)%Xf.length]:H.design.era??"2026",ui=oe.safetyCar?"classic":tl[[...oe.code].reduce((Rn,qi,Zi)=>Rn+qi.charCodeAt(0)*(Zi+3),0)%tl.length];if(ve=il(oe.color,oe.safetyCar?"#ff7a00":"#f2f0ea","#16161d",!1,oe.safetyCar?"":oe.code,wn,ui,zx(oe.code,oe.color)),oe.safetyCar){let Rn=new ne(new Be(0.55,0.16,1.15),new me({color:"#16161d",roughness:0.6}));Rn.position.set(-0.1,1.18,0),ve.group.add(Rn);let qi=ve.group;ve.scLightMats=["#ff7a00","#ffd12e"].map((Zi,Jo)=>{let Dn=new me({color:Zi,emissive:new Le(Zi),emissiveIntensity:2.4,roughness:0.35}),zr=new ne(new Be(0.42,0.2,0.42),Dn);return zr.position.set(-0.1,1.34,Jo===0?-0.3:0.3),qi.add(zr),Dn})}Rl.set(oe.code,ve),w.add(ve.group)}if(oe.safetyCar&&ve.scLightMats){let wn=Math.sin(g/110)>0;ve.scLightMats[0].emissiveIntensity=wn?3.2:0.25,ve.scLightMats[1].emissiveIntensity=wn?0.25:3.2}let Et=(oe.arc%1+1)%1*K,xt=Math.floor(Et)%K,bt=(xt+1)%K,Qt=Et-Math.floor(Et),$t=ue[xt],mn=ue[bt],gn=Math.atan2(mn[1]-$t[1],mn[0]-$t[0]),Kn=-Math.sin(gn),Yt=Math.cos(gn);ve.group.visible=!0,ve.group.position.set($t[0]+(mn[0]-$t[0])*Qt+Kn*oe.lane,Me(oe.arc)+0.05,$t[1]+(mn[1]-$t[1])*Qt+Yt*oe.lane),sl(ve.group,gn,Math.atan(Math.max(-0.12,Math.min(0.12,Te(oe.arc)))),0),ve.glbSpin+=N*16;for(let wn of ve.extraSpin)wn.rotation.z=-ve.glbSpin;for(let wn of ve.glbWheels)wn.node.rotation.x=ve.glbSpin;if(ve.drsFlap.rotation.z+=((oe.drsOpen?0.55:0.08)-ve.drsFlap.rotation.z)*Math.min(1,N*8),H.rain&&G&&Math.hypot(ve.group.position.x-G.x,ve.group.position.z-G.y)<95){let wn=gn;for(let ui=0;ui<Math.max(1,Math.round(3*Vs));ui++){let Rn=ui%2===0?-0.85:0.85;Th(ve.group.position.x-Math.cos(wn)*2.1+Math.sin(wn)*Rn,ve.group.position.y+0.4,ve.group.position.z-Math.sin(wn)*2.1-Math.cos(wn)*Rn,-Math.cos(wn)*13+(P()-0.5)*2.4,3.6+P()*3.4,-Math.sin(wn)*13+(P()-0.5)*2.4)}}let nn=Vf[oe.compound??"medium"]??"#ffd12e";for(let wn of ve.compoundRings)wn.color.set(nn);ve.rainLight.emissiveIntensity=H.rain?Math.sin(g/130+xt)>0?3:0.2:0}for(let[oe,ve]of Rl)if(!ge.has(oe))ve.group.visible=!1;let we=a.current,Qe=l.current;if(H.showGhost&&we&&Qe!==null&&we.samples.length>1){let oe=Qe%we.best,ve=0,Et=we.samples.length-1;while(ve<Et){let bt=Math.floor((ve+Et)/2);if((we.samples[bt]?.t??0)<oe)ve=bt+1;else Et=bt}let xt=we.samples[ve];if(xt){hi.group.visible=!0,hi.group.position.set(xt.x,et(xt.x,xt.y)+0.05,xt.y),sl(hi.group,xt.h,0,0),hi.glbSpin+=N*16;for(let bt of hi.extraSpin)bt.rotation.z=-hi.glbSpin;for(let bt of hi.glbWheels)bt.node.rotation.x=hi.glbSpin}}else hi.group.visible=!1;b.render(w,C);let Je=s.current,wt=Ko>0&&Zo%(m?Math.max(2,Ko):Ko)===0;if(Je&&H.showMirror&&wt&&!H.photoMode&&u.clientWidth>420){let oe=Math.cos(Je.heading),ve=Math.sin(Je.heading),Et=Je.arc!==void 0?Me(Je.arc):et(Je.x,Je.y);Al.position.set(Je.x+oe*0.4,Et+1.45,Je.y+ve*0.4),Al.lookAt(Je.x-oe*60,Et+0.9,Je.y-ve*60);let{clientWidth:xt,clientHeight:bt}=u,Qt=Math.min(112,Math.floor(xt*0.13)),$t=Math.floor(Qt/3.8),mn=Math.floor((xt-Qt)/2),gn=bt-$t-12,Kn=kt.group.visible;kt.group.visible=!1,b.setScissorTest(!0),b.setScissor(mn,gn,Qt,$t),b.setViewport(mn,gn,Qt,$t),b.render(w,Al),b.setScissorTest(!1),b.setViewport(0,0,xt,bt),kt.group.visible=Kn}};return Xo=requestAnimationFrame(Dl),()=>{if(Cl=!0,h.current.photoRef)h.current.photoRef.current.capture=null;Hx.clear(),cancelAnimationFrame(Xo),window.clearTimeout(Lh),Ih.disconnect(),b.dispose(),w.traverse((g)=>{if(g instanceof ne||g instanceof Hi||g instanceof xo){let v=g;v.geometry?.dispose();let T=v.material;if(Array.isArray(T))T.forEach((N)=>N.dispose());else T?.dispose()}}),u.removeChild(b.domElement)}},[i]),e("div",{ref:c,className:"h-full w-full","aria-label":`3D drive view — ${i.name}`,role:"img"})}export{b1 as Drive3D};
